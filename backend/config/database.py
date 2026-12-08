from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate

# SQLAlchemy database instance
db = SQLAlchemy()

# Flask-Migrate instance for database migrations
migrate = Migrate()