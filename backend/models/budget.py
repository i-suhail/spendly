from datetime import datetime, timezone
from config.database import db

class Budget(db.Model):
    __tablename__ = "budgets"
    id         = db.Column(db.Integer, primary_key=True)
    user_id    = db.Column(db.Integer, db.ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    category   = db.Column(db.String(80), nullable=False)
    limit      = db.Column(db.Numeric(12,2), nullable=False)
    period     = db.Column(db.Enum("monthly","weekly","yearly"), default="monthly")
    icon       = db.Column(db.String(10), default="💰")
    color      = db.Column(db.String(20), default="#7c6aff")
    is_active  = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    def to_dict(self, spent=0.0):
        lim = float(self.limit)
        return {"id": self.id, "category": self.category, "limit": lim,
                "spent": spent, "remaining": max(0.0, lim - spent),
                "percent": round(min(100, spent/lim*100) if lim else 0, 1),
                "period": self.period, "icon": self.icon, "color": self.color,
                "is_active": self.is_active, "created_at": self.created_at.isoformat()}
