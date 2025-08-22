from flask_sqlalchemy import SQLAlchemy
from src.models.user import db

class Radar(db.Model):
    __tablename__ = 'radares'
    
    id = db.Column(db.Integer, primary_key=True)
    concessionaria = db.Column(db.String(100), nullable=False)
    tipo_radar = db.Column(db.String(50), nullable=False)
    rodovia = db.Column(db.String(20), nullable=False)
    uf = db.Column(db.String(2), nullable=False)
    km = db.Column(db.Float, nullable=False)
    municipio = db.Column(db.String(100), nullable=False)
    tipo_pista = db.Column(db.String(50), nullable=False)
    sentido = db.Column(db.String(20), nullable=False)
    situacao = db.Column(db.String(20), nullable=False)
    latitude = db.Column(db.Float, nullable=False)
    longitude = db.Column(db.Float, nullable=False)
    velocidade_leve = db.Column(db.Integer, nullable=False)
    velocidade_pesado = db.Column(db.Integer, nullable=False)
    
    def __repr__(self):
        return f'<Radar {self.rodovia} KM {self.km}>'
    
    def to_dict(self):
        return {
            'id': self.id,
            'concessionaria': self.concessionaria,
            'tipo_radar': self.tipo_radar,
            'rodovia': self.rodovia,
            'uf': self.uf,
            'km': self.km,
            'municipio': self.municipio,
            'tipo_pista': self.tipo_pista,
            'sentido': self.sentido,
            'situacao': self.situacao,
            'latitude': self.latitude,
            'longitude': self.longitude,
            'velocidade_leve': self.velocidade_leve,
            'velocidade_pesado': self.velocidade_pesado
        }

