from flask import Blueprint, jsonify
from app.services.topdesk_service import get_daily_incidents


tickets_bp = Blueprint('tickets', __name__) 


@tickets_bp.route('/api/tickets', methods=['GET']) # type: ignore
def get_tickets():
    data = get_daily_incidents()

    if isinstance(data, dict) and "error" in data:
        return jsonify({"error": data["error"]}), 400
    
    return jsonify(data),200


@tickets_bp.route('/api/tickets/metrics', methods=['GET']) # type: ignore
def get_ticket_metrics():
    from app.utils.ticket_metrics import count_tickets
    data = count_tickets()

    if "error" in data:
        return jsonify({"error": data["error"]}), 400 # type: ignore
    
    return jsonify(data),200