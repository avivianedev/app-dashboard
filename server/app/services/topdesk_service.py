import requests
from requests.auth import HTTPBasicAuth
from dotenv import load_dotenv
import os

from app.utils.date_helpers import format_range_date

load_dotenv()

USER_API = os.getenv("USER") or ''
SECRET_KEY = os.getenv("SECRET_KEY") or ''
basic = HTTPBasicAuth(USER_API, SECRET_KEY)

def get_incidents():
    try:        
        url = "https://suaempresa.topdesk.net/tas/api/incidents"
        data_range = format_range_date()         

        query_params = {
            'creation_date_start': data_range[1],
            'creation_date_end' :data_range[0],
            'pageSize' : 2700
        }

        r = requests.get(url, params=query_params, auth=basic, timeout=10)

        r.raise_for_status()
        return r.json()   
    
    except requests.exceptions.HTTPError as http_err:
        print(f"Erro HTTP: {http_err}")
        return {"error": "Falha na autenticação ou URL inválida"}
        
    except requests.exceptions.ConnectionError:
        print("Erro de Conexão: O servidor está offline?")
        return {"error": "Não foi possível conectar ao TOPdesk"}

    except Exception as err:
        print(f"Erro inesperado: {err}")
        return {"error": "Ocorreu um erro interno no servidor"}




