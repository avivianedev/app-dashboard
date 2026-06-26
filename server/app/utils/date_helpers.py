import datetime
from zoneinfo import ZoneInfo 


fuso_horario = ZoneInfo("America/Sao_Paulo") 

def format_range_date():
    current_date = datetime.datetime.now()
    end_date = current_date - datetime.timedelta(days=6)
    return current_date.strftime('%Y-%m-%d'), end_date.strftime('%Y-%m-%d')
   

def transform_date(date_str):         
    try:
        date_obj = datetime.datetime.strptime(date_str, '%Y-%m-%dT%H:%M:%S.%f%z',)
        data_formatada = date_obj.astimezone(fuso_horario)
        return data_formatada.strftime('%d/%m/%Y %H:%M:%S')

    except Exception as e:
        print('Erro ao tranformar data', e)
    

def transform_today_date():   
    try:        
        today = datetime.datetime.now()    
        return today.strftime('%Y-%m-%d' )

    except Exception as e:
        print('Erro ao tranformar data', e) 


def month_start_date():
    today = datetime.datetime.now().replace(day=1)    
    return today.strftime('%Y-%m-%d' )
