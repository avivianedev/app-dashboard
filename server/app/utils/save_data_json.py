from fileinput import filename
import json
from pathlib import Path
from app.config.config import CACHE_DIR


def save_to_json_file(data: dict, filename: str = "telephony_cache.json" ) -> None:
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    file_path = CACHE_DIR / filename
    with open(file_path, "w") as f:
        json.dump(data, f, indent=4)

