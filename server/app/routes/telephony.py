from venv import logger

from flask import Blueprint, jsonify
from app.services.telephony_service import telephony_data
import json
from app.config.config import CACHE_DIR

telephony_bp = Blueprint('telephony', __name__)

@telephony_bp.route('/api/telephony', methods=['GET']) # type: ignore
def get_telephony_data():
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    filename = "telephony_cache.json"
    file_path = CACHE_DIR / filename
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
            if isinstance(data, dict) and "error" in data:
                return jsonify({"error": data["error"]}), 400 # type: ignore
    except (FileNotFoundError, json.JSONDecodeError):
        return {"error": "Ainda sem dados de telefonia"}, 404

    return jsonify(data), 200
    