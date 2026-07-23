import os
from dotenv import load_dotenv
from flask import Flask
from flask_cors import CORS
from app.routes.tickets import tickets_bp
from app.routes.telephony import telephony_bp
from app.scheduler import init_scheduler


load_dotenv()

debug=os.getenv('FLASK_DEBUG', 'false').lower() == 'true'
allowed_origin = os.getenv('ALLOWED_ORIGIN')
if not allowed_origin:
    raise ValueError("...Sem ALLOWED_ORIGIN")


app = Flask(__name__)
CORS(app, origins=[allowed_origin])

app.register_blueprint(tickets_bp)
app.register_blueprint(telephony_bp)

@app.route('/')
def health_check():
    return {"status": "Server is running"}, 200


if __name__ == '__main__':
    if not debug or os.environ.get("WERKZEUG_RUN_MAIN") == "true":
        init_scheduler()
    app.run(debug = debug, port=5000)