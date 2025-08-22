from flask_sqlalchemy import SQLAlchemy
from datetime import datetime, timedelta
from src.models.user import db

class Assinatura(db.Model):
    __tablename__ = 'assinaturas'
    
    id = db.Column(db.Integer, primary_key=True)
    usuario_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    status = db.Column(db.String(20), nullable=False, default='ativo')  # ativo, cancelado, vencido
    data_inicio = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
    data_vencimento = db.Column(db.DateTime, nullable=False)
    valor = db.Column(db.Float, nullable=False, default=2.00)
    metodo_pagamento = db.Column(db.String(50), nullable=True)
    transaction_id = db.Column(db.String(100), nullable=True)
    
    # Relacionamento com User
    usuario = db.relationship('User', backref=db.backref('assinaturas', lazy=True))
    
    def __init__(self, usuario_id, **kwargs):
        super(Assinatura, self).__init__(**kwargs)
        self.usuario_id = usuario_id
        if not self.data_vencimento:
            self.data_vencimento = datetime.utcnow() + timedelta(days=30)
    
    def __repr__(self):
        return f'<Assinatura {self.usuario_id} - {self.status}>'
    
    def is_ativa(self):
        return self.status == 'ativo' and self.data_vencimento > datetime.utcnow()
    
    def dias_restantes(self):
        if self.data_vencimento > datetime.utcnow():
            return (self.data_vencimento - datetime.utcnow()).days
        return 0
    
    def renovar(self):
        """Renova a assinatura por mais 30 dias"""
        self.data_vencimento = datetime.utcnow() + timedelta(days=30)
        self.status = 'ativo'
    
    def cancelar(self):
        """Cancela a assinatura"""
        self.status = 'cancelado'
    
    def to_dict(self):
        return {
            'id': self.id,
            'usuario_id': self.usuario_id,
            'status': self.status,
            'data_inicio': self.data_inicio.isoformat() if self.data_inicio else None,
            'data_vencimento': self.data_vencimento.isoformat() if self.data_vencimento else None,
            'valor': self.valor,
            'metodo_pagamento': self.metodo_pagamento,
            'dias_restantes': self.dias_restantes(),
            'is_ativa': self.is_ativa()
        }

