from dotenv import load_dotenv
from flask import Flask
from flask_cors import CORS

from app.routes.tickets import tickets_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(tickets_bp)

@app.route('/')
def health_check():
    return {"status": "Server is running"}, 200


if __name__ == '__main__':
    app.run(debug=True, port=5000)