import datetime

def format_range_date():
    current_date = datetime.datetime.now()
    end_date = current_date - datetime.timedelta(days=7)

    return current_date.strftime('%Y-%m-%d'), end_date.strftime('%Y-%m-%d')
   




