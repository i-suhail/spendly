from datetime import datetime, timezone
from config.database import db

class Transaction(db.Model):
    __tablename__ = "transactions"
    id             = db.Column(db.Integer, primary_key=True)
    user_id        = db.Column(db.Integer, db.ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    type           = db.Column(db.Enum("income","expense","transfer"), nullable=False)
    amount         = db.Column(db.Numeric(12,2), nullable=False)
    description    = db.Column(db.String(255), nullable=False)
    category       = db.Column(db.String(80), nullable=False)
    payment_method = db.Column(db.String(80), default="cash")
    status         = db.Column(db.Enum("completed","pending","failed"), default="completed")
    note           = db.Column(db.Text, nullable=True)
    date           = db.Column(db.Date, nullable=False, default=lambda: datetime.now(timezone.utc).date())
    card_id        = db.Column(db.Integer, db.ForeignKey("payment_cards.id", ondelete="SET NULL"), nullable=True)
    created_at     = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    def to_dict(self):
        return {"id": self.id, "type": self.type, "amount": float(self.amount),
                "description": self.description, "category": self.category,
                "payment_method": self.payment_method, "status": self.status,
                "note": self.note, "date": self.date.isoformat(),
                "card_id": self.card_id, "created_at": self.created_at.isoformat()}
