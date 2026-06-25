from tarfile import NUL

import requests
from requests.auth import HTTPBasicAuth
from dotenv import load_dotenv
import os

from app.utils.date_helpers import month_start_date, transform_date

load_dotenv()

API_ITSM_USER = os.getenv("API_ITSM_USER")
API_ITSM_TOKEN = os.getenv("API_ITSM_TOKEN")

if not (API_ITSM_USER and API_ITSM_TOKEN):
    raise ValueError('Erro credenciais da API')


basic = HTTPBasicAuth(API_ITSM_USER, API_ITSM_TOKEN)

def get_daily_incidents():
    try:        
        url = "https://suaempresa.topdesk.net/tas/api/incidents"               
        current_date_response = month_start_date()      

        query_params = {
           'creation_date_start': current_date_response,            
           'pageSize' : 5000,            
       }        
        
        r = requests.get(url, params=query_params, auth=basic, timeout=10)
        r.raise_for_status()
        response = r.json()
        resultados = [
    {       "numero": ticket.get("number"), 
            "status": ticket.get("processingStatus").get("name"),
            "data_criacao" : transform_date(ticket.get('creationDate')),
            "data_encerramento" : transform_date(ticket.get('completedDate') if ticket.get('completedDate') else None),
            "criador_ficha" : (ticket.get('creator') or {} ).get("name"),
            "fila_responsavel" : (ticket.get('operatorGroup') or {}).get("name"),
            "categoria" : (ticket.get('category') or {}).get("name"),
            "subcategoria" : (ticket.get('subcategory') or {}).get("name"),
            "solicitante" : (ticket.get('caller') or {}).get('dynamicName'),
            "origem": (ticket.get('entryType') or {}).get("name")        
     }
    for ticket in response]     
        
        return resultados
    
    except requests.exceptions.HTTPError as http_err:
        print(f"Erro HTTP: {http_err}")
        return {"error": "Falha na autenticação ou URL inválida"}
        
    except requests.exceptions.ConnectionError:
        print("Erro de Conexão: O servidor está offline?")
        return {"error": "Não foi possível conectar ao TOPdesk"}

    except Exception as err:
        print(f"Erro inesperado: {err}")
        return {"error": "Ocorreu um erro interno no servidor"}
