from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.triggers.cron import CronTrigger
import time

from app.services.telephony_service import telephony_data
from app.utils.logger import get_logger

logger = get_logger('scheduler')

def run_telephony_job():
    telephony_data("C6")    

def init_scheduler():   

    trigger= CronTrigger(
    day_of_week='mon-fri',  
    hour='8-20',            
    minute='*/10'  
    )
    try:
        scheduler  = BackgroundScheduler()
        scheduler.add_job(run_telephony_job, trigger=trigger, )
        scheduler.start()
        logger.info("Tarefa iniciada")

    except Exception as e:
        logger.exception(f"Falha ao iniciar o agendador: {e}")   

    