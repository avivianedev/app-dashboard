from operator import eq
from app.services.topdesk_service import get_incidents
from app.utils.date_helpers import transform_date


registro = [{'name': '', 'inc': 0, 'req': 0}]
datas = []

def count_tickets():    
    tickets = get_incidents()
    grouped = {}  

    for t in tickets:        
        is_incident = t['callType']['name'] == 'Incidente' # type: ignore          
        creation_date = transform_date(t['creationDate']) # type: ignore       
        if creation_date not in grouped:
            grouped[creation_date] = {
                'name': creation_date,
                'inc': 0,
                'req': 0
            }  

        
        if is_incident:
            grouped[creation_date]['inc'] += 1
        else:
            grouped[creation_date]['req'] += 1    
     
    list(grouped.values())
    result = sorted(grouped.values(), key=lambda x: x['name']) 
    return result# type: ignore
        
       
               
   
       
        






if __name__ == "__main__":
    result = count_tickets()
    print('Resultado:', result)
    