from pathlib import Path

BASE_DIR = Path(__file__).resolve().parents[2]  
CACHE_DIR = BASE_DIR / "cache"

REPORTS = {
    "A6": {
        "report_selection":  [1, 6],             
        "groups_dac":  [0],           
        "columns":    ['18','27'],          
    },
    "C6": {
        "report_selection": [2, 5],
        "groups_dac":  [1,3],        
        "columns":    ['16','17', '45','46','47','48','49','50'],         
    },
    

}