from email.mime import text
import math
import os
from datetime import date
import time
from time import sleep
from dotenv import load_dotenv
from selenium import webdriver
from selenium.webdriver.firefox.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select
from selenium.webdriver.support.wait import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.common.exceptions import WebDriverException, TimeoutException
from app.utils.date_helpers import generate_formatted_date, generate_date_today
from app.core.base_engine import BaseAutomationEngine
from app.utils.logger import get_logger
from app.config.config import REPORTS
from dotenv import load_dotenv
from selenium.webdriver.remote.webdriver import WebDriver
from typing import Optional

from app.utils.save_data_json import save_to_json_file


load_dotenv()

data = date.today()
logger = get_logger('verisys')

class VerisysSeleniumEngine(BaseAutomationEngine):
    def __init__(self):   
        self.USERNAME = os.getenv('USER')
        self.PASSWORD = os.getenv('PASSWORD')         
        self.driver: Optional[WebDriver] = None
        
       
    def get_driver(self):          
        URL = os.getenv('URL')        
        options = Options()
        options.add_argument("--headless")
        options.add_argument("--width=1920")
        options.add_argument("--height=1080")
            
        if not URL:
            logger.error("Variável de ambiente URL não definida.")
            raise RuntimeError("Variável de ambiente URL não definida.") 
            
            
        list_urls = URL.split(',')    

        for url in list_urls:
            url = url.strip() 
            self.driver = webdriver.Firefox(options=options)
            self.driver.implicitly_wait(2)
            try:     
                logger.info(f"Tentando conexão com: {url}")
                self.driver.get(url)
                logger.info(f'Conexão realizada com: {url}')
                return self.driver
            
            except Exception as e:
                logger.exception(f"Falha ao conectar ao driver. Erro: {e}")   
                self.driver.quit()   
                continue  
        return None       
    
    def authentication(self,): 
        assert self.driver is not None 
        try:              
            wait = WebDriverWait(self.driver, 10)  # type: ignore
            user_field = wait.until(EC.element_to_be_clickable((By.NAME, 'txt_user')))
            user_field.clear()
            user_field.send_keys(self.USERNAME) # type: ignore

            pass_field = wait.until(EC.element_to_be_clickable((By.NAME, 'txt_pass')))
            pass_field.clear()
            pass_field.send_keys(self.PASSWORD) # type: ignore

            login_button = wait.until(EC.element_to_be_clickable((By.NAME, 'cmd_login')))
            login_button.click()

        except Exception as e:
            logger.error('Falha na autenticação. Erro: ', e)              
        


    def select_report(self, options):  
        wait = WebDriverWait(self.driver, 20) # type: ignore
        
        try:
            assert self.driver is not None
            old_rel = self.driver.find_element(By.ID, "CPH_ddl_tipos")
            Select(self.driver.find_element(By.ID, "CPH_ddl_tipos")).select_by_index(options[0])
            wait.until(EC.staleness_of(old_rel))

            select_type =  wait.until(
                    EC.presence_of_element_located((By.ID, 'CPH_ddl_relatorios'))
            )
            Select(select_type).select_by_index(options[1])

            select_data_initial = self.driver.find_element(By.NAME, 'ctl00$CPH$f_data_multipla_inicial')
            select_data_initial.clear()
            range_date = generate_date_today()
            select_data_initial.send_keys(generate_formatted_date(range_date[0], '"%d%m%Y"'))
        

            select_data_end = self.driver.find_element(By.NAME, 'ctl00$CPH$f_data_multiplo_final')
            select_data_end.clear()
            select_data_end.send_keys(generate_formatted_date(range_date[1], '"%d%m%Y"'))     
                            
        except Exception as e:
            logger.error(f'Erro ao selecionar os campos do relatório. Erro {e}',)           

    def select_groups(self, group_dac):
        assert self.driver is not None
        wait = WebDriverWait(self.driver, 20)    # type: ignore
        try:
            for el in group_dac:
                group = wait.until(EC.element_to_be_clickable((
                By.XPATH, 
                f"//input[@type='image' and contains(@onclick, 'Adicionar${el}')]"
                )))
                self.driver.execute_script("arguments[0].scrollIntoView({block:'center'});", group)
                group.click()       

            wait.until(EC.staleness_of(group)) # type: ignore

        except Exception as e:
            logger.exception(f'Erro ao selecionar o Grupo Dac do relatório. Erro {e}',)


    def select_options_report(self, list_options):
        assert self.driver is not None
        wait = WebDriverWait(self.driver, 30)
        try:
            option_box = wait.until(EC.element_to_be_clickable((By.ID, 'CPH_cb_colunas')))
            option_box.click()
            wait.until(EC.staleness_of(option_box))
        
            for op in list_options:
                element_id = f'CPH_cbl_colunas_{op}'            
                element = wait.until(EC.presence_of_element_located((By.ID, f'{element_id}')))
                element.click()       
                
            button = wait.until(EC.element_to_be_clickable((By.ID, 'CPH_cmd_gerar')))
            button.click()
            
            wait.until(EC.number_of_windows_to_be(2))            
            novas_janelas = self.driver.window_handles
            self.driver.switch_to.window(novas_janelas[-1])         
                                            
            index_received = 8
            index_abandoned = 15, 16, 17, 18
            index_avg_wait_time = 19
            index_avg_handle_time = 20
            
            column_by_field = {
                "received": index_received,
                "abandoned": index_abandoned,
                "avg_wait_time": index_avg_wait_time,
                "avg_handle_time": index_avg_handle_time,
            } 

            result = {}

            for field, index in column_by_field.items():
                
                if isinstance(index, tuple):
                    values = []
                    for i in index:
                        xpath = f"//td[div[normalize-space(text())='Total']]/../td[{i}]/div"
                        element = self._find_element_in_report_frame(xpath)
                        values.append(int(element.text.strip()))
                    result["abandoned"] = sum(values)

                else:                   
                    xpath = f"//td[div[normalize-space(text())='Total']]/../td[{index}]/div"
                    element = self._find_element_in_report_frame(xpath)
                    if field == "received": 
                        result[field] = (int(element.text.strip()))
                    else:
                        result[field] = element.text.strip()          
                                               
            result["updated_at"] = time.time()
            return result
           
        except Exception as e:
            logger.exception(f'Erro ao selecionar as colunas do relatório. Erro {e}',)

    def _find_element_in_report_frame(self, xpath, tentativas=5, timeout=15):
        start = time.time() 
        last_error = None
        assert self.driver is not None
        for tentativa in range(1, tentativas + 1):
            decorrido = round(time.time() - start, 1) 
            try:
                self.driver.switch_to.default_content()

                iframes = self.driver.find_elements(By.XPATH, "//iframe")
                logger.info(
                    f"[{decorrido}s] Tentativa {tentativa}: {len(iframes)} iframe(s) "
                    f"| srcs={[f.get_attribute('src') for f in iframes]}"
                )

                wait = WebDriverWait(self.driver, timeout) # type: ignore                
                elemento = wait.until(EC.presence_of_element_located((By.XPATH, xpath)))
                logger.info(f"[{decorrido}s] Tentativa {tentativa}: elemento encontrado")
                return elemento

            except (WebDriverException, TimeoutException) as e:
                last_error = e
                logger.warning(f"[{decorrido}s] Tentativa {tentativa}/{tentativas} falhou: {e}")               

                sleep(2)
        raise last_error # type: ignore

    def run_report(self, config): 
            driver = self.get_driver()
            if not driver:
                logger.error("[ERROR] Não foi possível iniciar o driver. Abortando.")
                return None
            try:      
                self.authentication() 
                self.select_report(config["report_selection"])
                self.select_groups(config["groups_dac"])
                response = self.select_options_report(config['columns'])
                logger.info('Automação Selenium executada com sucesso')
                return response
            except Exception as e:
                logger.exception(f"[ERROR] run_report falhou: {e}")
                return None
            
    def close(self,):
        if self.driver:            
            self.driver.quit()
            logger.info('Driver finalizado!')               




def telephony_data(report_key : str):    
    config = REPORTS.get(report_key)   
    assert config is not None, f"Relatório '{report_key}' não encontrado em REPORTS"  

    engine = VerisysSeleniumEngine()    
    try:
        report_data = engine.run_report(config)   
        if report_data:
            save_to_json_file(report_data)
            return report_data
        else:
            logger.error("Error: Falha ao gerar relatório.")
            return None     
       
    finally:
        engine.close()


if __name__ == "__main__":
    telephony_data("C6")