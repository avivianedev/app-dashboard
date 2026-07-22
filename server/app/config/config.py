from pathlib import Path

BASE_DIR = Path(__file__).resolve().parents[2]  
CACHE_DIR = BASE_DIR / "cache"

REPORTS = {
    "A6": {
        "report_selection":  [1, 6],             
        "groups_dac":  [0],           
        "columns":    ['18','27'],  
        "src"  : r"C:\Users\usuario\Downloads\Agente_SupervisaoAgenteDac.xlsx",
        "dst" : r"C:\Users\usuario\OneDrive - EMPRESA\Support Center - PBI\Estrutura de Dados\TELEFONIA\A6"
    },
    "C6": {
        "report_selection": [2, 5],
        "groups_dac":  [1,3],        
        "columns":    ['16','17', '45','46','47','48','49','50'],   
        "src"  : r"C:\Users\usuario\Downloads\Chamada_GrupoDac.xlsx",
        "dst" : r"C:\Users\usuario\OneDrive - EMPRESA\DASHBOARD\Telefonia\2026\C6"
        
    },
    

}