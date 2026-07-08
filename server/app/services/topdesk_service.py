from datetime import date
import datetime
from tarfile import NUL
import time
from urllib import response

import requests
from requests.auth import HTTPBasicAuth
from dotenv import load_dotenv
import os

from app.utils.date_helpers import month_start_date, transform_date, transform_today_date

load_dotenv()

API_ITSM_USER = os.getenv("API_ITSM_USER")
API_ITSM_TOKEN = os.getenv("API_ITSM_TOKEN")

if not (API_ITSM_USER and API_ITSM_TOKEN):
    raise ValueError('Erro credenciais da API')


basic = HTTPBasicAuth(API_ITSM_USER, API_ITSM_TOKEN)

def get_daily_incidents():
    try:          
        url = "https://suaempresa.topdesk.net/tas/api/incidents"               
        current_date = transform_today_date()
        
        query_params = {
           'creation_date_start': current_date,     
           'pageSize' : 5000,            
       }        
        
        r = requests.get(url, params=query_params, auth=basic, timeout=10)
        r.raise_for_status()
        response = r.json()
        resultados = [
    {       "number": ticket.get("number"), 
            "status": ticket.get("processingStatus").get("name"),
            "creationDate" : (ticket.get('creationDate')),
            "completedDate":(ticket.get('completedDate')) if ticket.get('completedDate') else None,
            "createdBy" : (ticket.get('creator') or {} ).get("name"),
            "operatorGroup" : (ticket.get('operatorGroup') or {}).get("name"),
            "operator" : (ticket.get('operator') or {}).get("name"),
            "category" : (ticket.get('category') or {}).get("name"),
            "subcategory" : (ticket.get('subcategory') or {}).get("name"),
            "requester" : (ticket.get('caller') or {}).get('dynamicName'),
            "origin": (ticket.get('entryType') or {}).get("name"),
            "callType": (ticket.get('callType') or {}).get("name"),    
            "sla_target" : (ticket.get('sla') or {}).get('targetDate') if ticket.get('targetDate') else None
           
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


def get_monthly_incidents():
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
    {       "number": ticket.get("number"), 
            "status": ticket.get("processingStatus").get("name"),
            "creationDate" : transform_date(ticket.get('creationDate')),
            "completedDate": transform_date(ticket.get('completedDate')) if ticket.get('completedDate') else None,
            "createdBy" : (ticket.get('creator') or {} ).get("name"),
            "operatorGroup" : (ticket.get('operatorGroup') or {}).get("name"),
            "operator" : (ticket.get('operator') or {}).get("name"),
            "category" : (ticket.get('category') or {}).get("name"),
            "subcategory" : (ticket.get('subcategory') or {}).get("name"),
            "requester" : (ticket.get('caller') or {}).get('dynamicName'),
            "origin": (ticket.get('entryType') or {}).get("name")        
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



def get_operatorChangeActivities():
    try:
        url = "https://suaempresa.topdesk.net/tas/api/operatorChangeActivities"
        current_date = f'{transform_today_date()}T00:00:00Z' 

        query_params = {
           'query': f'startDate=ge={current_date}',            
           'pageSize' : 5000,            
        }  

       
        r = requests.get(url, params=query_params, auth=basic, timeout=10)  
        r.raise_for_status()
        response = r.json()    
        
        resultados = [
    {       "number": ticket.get("number"), 
            "status": ticket.get("processingStatus"),
            "creationDate" : ticket.get('creationDate'),
            "completedDate":ticket.get('finalDate') if ticket.get('finalDate') else None,            
            "operatorGroup" : (ticket.get('assignee') or {}).get("groupName"),
            "operator" : (ticket.get('assignee') or {}).get("name"),
            "category" : ticket.get('briefDescription'),     
            
     }
    for ticket in response["results"]]   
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
    
def get_operatorChanges():
    try:
        url = "https://suaempresa.topdesk.net/tas/api/operatorChanges/"
        current_date = f'{transform_today_date()}T00:00:00Z' 

        query_params = {
           'query': f'creationDate=ge={current_date}',            
           'pageSize' : 5000,            
        }  

       
        r = requests.get(url, params=query_params, auth=basic, timeout=10)  
        r.raise_for_status()
        response = r.json()    
        
        resultados = [
    {       "number": ticket.get("number"), 
            "status": ticket.get("processingStatus"),
            "creationDate" : ticket.get('creationDate'),
            "completedDate":ticket.get('finalDate') if ticket.get('finalDate') else None,            
            "operatorGroup" : (ticket.get('assignee') or {}).get("groupName"),
            "operator" : (ticket.get('assignee') or {}).get("name"),
            "category" : ticket.get('briefDescription'),     
            
     }
    for ticket in response["results"]]   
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

def get_tickets_by_type():
    operatorChangeActivities = get_operatorChangeActivities()
    operatorChange = get_operatorChanges()
    incidents = get_daily_incidents()


    return {
        "operatorChangeActivities" : len(operatorChangeActivities),
        "operatorChange" : len(operatorChange),
        "incidents" : len([t for t in incidents if t['callType'] == "Incidente"]), # type: ignore
        "request": len([t for t in incidents if t["callType"] == "Solicitação"]), # type: ignore

    }