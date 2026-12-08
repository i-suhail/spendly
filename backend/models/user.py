from datetime import datetime, timezone
from config.database import db

class User(db.Model):
    __tablename__ = "users"
    id         = db.Column(db.Integer, primary_key=True)
    name       = db.Column(db.String(120), nullable=False)
    email      = db.Column(db.String(255), unique=True, nullable=False, index=True)
    password   = db.Column(db.String(255), nullable=False)
    currency   = db.Column(db.String(10), default="INR")
    plan       = db.Column(db.String(20), default="free")
    is_active  = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc),
                           onupdate=lambda: datetime.now(timezone.utc))

    transactions = db.relationship("Transaction", backref="user", lazy="dynamic", cascade="all,delete-orphan")
    budgets      = db.relationship("Budget",      backref="user", lazy="dynamic", cascade="all,delete-orphan")
    bills        = db.relationship("Bill",        backref="user", lazy="dynamic", cascade="all,delete-orphan")
    cards        = db.relationship("PaymentCard", backref="user", lazy="dynamic", cascade="all,delete-orphan")

    def to_dict(self):
        return {"id": self.id, "name": self.name, "email": self.email,
                "currency": self.currency, "plan": self.plan,
                "created_at": self.created_at.isoformat()}
