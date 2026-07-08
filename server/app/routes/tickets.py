from flask import Blueprint, jsonify
from app.services.topdesk_service import get_daily_incidents,get_operatorChangeActivities, get_tickets_by_type


tickets_bp = Blueprint('tickets', __name__) 


@tickets_bp.route('/api/tickets', methods=['GET']) # type: ignore
def get_tickets():
    data = get_daily_incidents()

    if isinstance(data, dict) and "error" in data:
        return jsonify({"error": data["error"]}), 400
    
    return jsonify(data),200


@tickets_bp.route('/api/operatorChangeActivities', methods=['GET']) # type: ignore
def get_changeActivities():
    data = get_operatorChangeActivities()

    if isinstance(data, dict) and "error" in data:
        return jsonify({"error": data["error"]}), 400
    
    return jsonify(data),200

@tickets_bp.route('/api/tickets/types', methods=['GET']) 
def get_ticket_types():
    data = get_tickets_by_type()
    if isinstance(data, dict) and "error" in data:
        return jsonify({"error": data["error"]}), 400
    
    return jsonify(data),200


