from datetime import datetime, timezone
from config.database import db

class Bill(db.Model):
    __tablename__ = "bills"
    id         = db.Column(db.Integer, primary_key=True)
    user_id    = db.Column(db.Integer, db.ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    name       = db.Column(db.String(120), nullable=False)
    amount     = db.Column(db.Numeric(12,2), nullable=False)
    due_date   = db.Column(db.Date, nullable=False)
    frequency  = db.Column(db.Enum("monthly","weekly","quarterly","yearly","one-time"), default="monthly")
    auto_pay   = db.Column(db.Boolean, default=False)
    status     = db.Column(db.Enum("upcoming","due","paid","overdue"), default="upcoming")
    icon       = db.Column(db.String(10), default="📋")
    category   = db.Column(db.String(80), default="Utilities")
    card_id    = db.Column(db.Integer, db.ForeignKey("payment_cards.id", ondelete="SET NULL"), nullable=True)
    notes      = db.Column(db.Text, nullable=True)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    def to_dict(self):
        return {"id": self.id, "name": self.name, "amount": float(self.amount),
                "due_date": self.due_date.isoformat(), "frequency": self.frequency,
                "auto_pay": self.auto_pay, "status": self.status,
                "icon": self.icon, "category": self.category,
                "card_id": self.card_id, "notes": self.notes,
                "created_at": self.created_at.isoformat()}
