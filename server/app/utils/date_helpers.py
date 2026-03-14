import datetime


def format_range_date():
    current_date = datetime.datetime.now()
    end_date = current_date - datetime.timedelta(days=6)
    return current_date.strftime('%Y-%m-%d'), end_date.strftime('%Y-%m-%d')
   

def transform_date(date_str):
    date_obj = datetime.datetime.strptime(date_str, '%Y-%m-%dT%H:%M:%S.%f%z')
    return date_obj.strftime('%d-%m')




