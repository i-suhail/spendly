from datetime import datetime, timezone
from config.database import db

class PaymentCard(db.Model):
    __tablename__ = "payment_cards"
    id           = db.Column(db.Integer, primary_key=True)
    user_id      = db.Column(db.Integer, db.ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    card_type    = db.Column(db.Enum("visa","mastercard","amex","rupay","other"), default="visa")
    last_four    = db.Column(db.String(4), nullable=False)
    cardholder   = db.Column(db.String(120), nullable=False)
    expiry_month = db.Column(db.SmallInteger, nullable=False)
    expiry_year  = db.Column(db.SmallInteger, nullable=False)
    bank_name    = db.Column(db.String(80), nullable=True)
    credit_limit = db.Column(db.Numeric(12,2), nullable=True)
    is_default   = db.Column(db.Boolean, default=False)
    is_active    = db.Column(db.Boolean, default=True)
    created_at   = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    def to_dict(self):
        return {"id": self.id, "card_type": self.card_type, "last_four": self.last_four,
                "cardholder": self.cardholder,
                "expiry": f"{self.expiry_month:02d}/{str(self.expiry_year)[-2:]}",
                "bank_name": self.bank_name,
                "credit_limit": float(self.credit_limit) if self.credit_limit else None,
                "is_default": self.is_default, "is_active": self.is_active,
                "created_at": self.created_at.isoformat()}


class PaymentOrder(db.Model):
    __tablename__ = "payment_orders"
    id                 = db.Column(db.Integer, primary_key=True)
    user_id            = db.Column(db.Integer, db.ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    gateway            = db.Column(db.Enum("razorpay","stripe"), nullable=False)
    gateway_order_id   = db.Column(db.String(255), unique=True, nullable=False)
    gateway_payment_id = db.Column(db.String(255), nullable=True)
    amount             = db.Column(db.Numeric(12,2), nullable=False)
    currency           = db.Column(db.String(10), default="INR")
    status             = db.Column(db.Enum("created","attempted","paid","failed","refunded"), default="created")
    description        = db.Column(db.String(255), nullable=True)
    created_at         = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    def to_dict(self):
        return {"id": self.id, "gateway": self.gateway,
                "gateway_order_id": self.gateway_order_id,
                "gateway_payment_id": self.gateway_payment_id,
                "amount": float(self.amount), "currency": self.currency,
                "status": self.status, "description": self.description,
                "created_at": self.created_at.isoformat()}
