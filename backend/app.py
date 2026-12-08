from flask import Flask
from flask_cors import CORS

from config.settings import Config
from config.database import db, migrate

from routes.auth import auth_bp
from routes.transactions import transactions_bp
from routes.budgets import budgets_bp
from routes.bills import bills_bp
from routes.payments import payments_bp
from routes.dashboard import dashboard_bp
from routes.health import health_bp

from middleware.error_handlers import register_error_handlers


def create_app(config_class=Config):

    app = Flask(__name__)

    app.config.from_object(config_class)

    CORS(
        app,
        resources={r"/api/*": {"origins": "*"}},
        supports_credentials=True
    )

    db.init_app(app)

    migrate.init_app(app, db)

    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(transactions_bp, url_prefix="/api/transactions")
    app.register_blueprint(budgets_bp, url_prefix="/api/budgets")
    app.register_blueprint(bills_bp, url_prefix="/api/bills")
    app.register_blueprint(payments_bp, url_prefix="/api/payments")
    app.register_blueprint(dashboard_bp, url_prefix="/api/dashboard")
    app.register_blueprint(health_bp, url_prefix="/api/health")

    register_error_handlers(app)

    return app


app = create_app()

if __name__ == "__main__":

    with app.app_context():
        db.create_all()
        print("✅ Tables created / verified")

    print("🚀 Spendly API running at http://localhost:5000")

    app.run(debug=True, host="0.0.0.0", port=5000)