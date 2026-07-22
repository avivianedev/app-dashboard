def calculate_abandonment_total(abandoned):
    total = 0
    for a in abandoned:
        total = total + int(a)
    return total

def calculate_abandonment_percent(total, received):    
    return (total / int(received)) * 100