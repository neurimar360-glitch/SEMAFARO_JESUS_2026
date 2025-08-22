from flask import Blueprint, request, jsonify
from src.models.assinatura import Assinatura, db
from src.models.user import User
from datetime import datetime, timedelta
import uuid
import hashlib

assinatura_bp = Blueprint('assinatura', __name__)

def gerar_transaction_id():
    """Gera um ID único para a transação"""
    return str(uuid.uuid4())

def simular_pagamento(metodo, valor, dados_pagamento):
    """
    Simula o processamento de pagamento
    Em produção, aqui seria integrado com Mercado Pago, PagSeguro, etc.
    """
    # Simulação simples - sempre aprova pagamentos válidos
    if metodo in ['cartao', 'pix', 'boleto'] and valor > 0:
        return {
            'success': True,
            'transaction_id': gerar_transaction_id(),
            'status': 'aprovado',
            'message': 'Pagamento processado com sucesso'
        }
    else:
        return {
            'success': False,
            'transaction_id': None,
            'status': 'rejeitado',
            'message': 'Dados de pagamento inválidos'
        }

@assinatura_bp.route('/assinatura/status/<int:usuario_id>', methods=['GET'])
def status_assinatura(usuario_id):
    """
    Retorna o status da assinatura do usuário
    """
    try:
        usuario = User.query.get(usuario_id)
        if not usuario:
            return jsonify({
                'success': False,
                'error': 'Usuário não encontrado'
            }), 404
        
        # Buscar assinatura ativa mais recente
        assinatura = Assinatura.query.filter_by(
            usuario_id=usuario_id
        ).order_by(Assinatura.data_inicio.desc()).first()
        
        if not assinatura:
            return jsonify({
                'success': True,
                'tem_assinatura': False,
                'status': 'sem_assinatura',
                'message': 'Usuário não possui assinatura'
            })
        
        return jsonify({
            'success': True,
            'tem_assinatura': True,
            'assinatura': assinatura.to_dict()
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': 'Erro interno do servidor'
        }), 500

@assinatura_bp.route('/assinatura/criar', methods=['POST'])
def criar_assinatura():
    """
    Cria uma nova assinatura para o usuário
    """
    try:
        data = request.get_json()
        usuario_id = data.get('usuario_id')
        metodo_pagamento = data.get('metodo_pagamento')
        dados_pagamento = data.get('dados_pagamento', {})
        
        if not usuario_id or not metodo_pagamento:
            return jsonify({
                'success': False,
                'error': 'usuario_id e metodo_pagamento são obrigatórios'
            }), 400
        
        # Verificar se usuário existe
        usuario = User.query.get(usuario_id)
        if not usuario:
            return jsonify({
                'success': False,
                'error': 'Usuário não encontrado'
            }), 404
        
        # Verificar se já tem assinatura ativa
        assinatura_ativa = Assinatura.query.filter_by(
            usuario_id=usuario_id,
            status='ativo'
        ).filter(Assinatura.data_vencimento > datetime.utcnow()).first()
        
        if assinatura_ativa:
            return jsonify({
                'success': False,
                'error': 'Usuário já possui assinatura ativa'
            }), 400
        
        # Processar pagamento
        resultado_pagamento = simular_pagamento(metodo_pagamento, 2.00, dados_pagamento)
        
        if not resultado_pagamento['success']:
            return jsonify({
                'success': False,
                'error': resultado_pagamento['message']
            }), 400
        
        # Criar nova assinatura
        nova_assinatura = Assinatura(
            usuario_id=usuario_id,
            metodo_pagamento=metodo_pagamento,
            transaction_id=resultado_pagamento['transaction_id']
        )
        
        db.session.add(nova_assinatura)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Assinatura criada com sucesso',
            'assinatura': nova_assinatura.to_dict(),
            'pagamento': {
                'transaction_id': resultado_pagamento['transaction_id'],
                'status': resultado_pagamento['status']
            }
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': 'Erro interno do servidor'
        }), 500

@assinatura_bp.route('/assinatura/renovar', methods=['POST'])
def renovar_assinatura():
    """
    Renova uma assinatura existente
    """
    try:
        data = request.get_json()
        usuario_id = data.get('usuario_id')
        metodo_pagamento = data.get('metodo_pagamento')
        dados_pagamento = data.get('dados_pagamento', {})
        
        if not usuario_id or not metodo_pagamento:
            return jsonify({
                'success': False,
                'error': 'usuario_id e metodo_pagamento são obrigatórios'
            }), 400
        
        # Buscar assinatura mais recente do usuário
        assinatura = Assinatura.query.filter_by(
            usuario_id=usuario_id
        ).order_by(Assinatura.data_inicio.desc()).first()
        
        if not assinatura:
            return jsonify({
                'success': False,
                'error': 'Usuário não possui assinatura para renovar'
            }), 404
        
        # Processar pagamento
        resultado_pagamento = simular_pagamento(metodo_pagamento, 2.00, dados_pagamento)
        
        if not resultado_pagamento['success']:
            return jsonify({
                'success': False,
                'error': resultado_pagamento['message']
            }), 400
        
        # Renovar assinatura
        assinatura.renovar()
        assinatura.metodo_pagamento = metodo_pagamento
        assinatura.transaction_id = resultado_pagamento['transaction_id']
        
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Assinatura renovada com sucesso',
            'assinatura': assinatura.to_dict(),
            'pagamento': {
                'transaction_id': resultado_pagamento['transaction_id'],
                'status': resultado_pagamento['status']
            }
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': 'Erro interno do servidor'
        }), 500

@assinatura_bp.route('/assinatura/cancelar', methods=['POST'])
def cancelar_assinatura():
    """
    Cancela uma assinatura
    """
    try:
        data = request.get_json()
        usuario_id = data.get('usuario_id')
        
        if not usuario_id:
            return jsonify({
                'success': False,
                'error': 'usuario_id é obrigatório'
            }), 400
        
        # Buscar assinatura ativa
        assinatura = Assinatura.query.filter_by(
            usuario_id=usuario_id,
            status='ativo'
        ).first()
        
        if not assinatura:
            return jsonify({
                'success': False,
                'error': 'Usuário não possui assinatura ativa para cancelar'
            }), 404
        
        # Cancelar assinatura
        assinatura.cancelar()
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Assinatura cancelada com sucesso',
            'assinatura': assinatura.to_dict()
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': 'Erro interno do servidor'
        }), 500

@assinatura_bp.route('/assinatura/historico/<int:usuario_id>', methods=['GET'])
def historico_assinaturas(usuario_id):
    """
    Retorna o histórico de assinaturas do usuário
    """
    try:
        usuario = User.query.get(usuario_id)
        if not usuario:
            return jsonify({
                'success': False,
                'error': 'Usuário não encontrado'
            }), 404
        
        assinaturas = Assinatura.query.filter_by(
            usuario_id=usuario_id
        ).order_by(Assinatura.data_inicio.desc()).all()
        
        return jsonify({
            'success': True,
            'historico': [assinatura.to_dict() for assinatura in assinaturas],
            'total': len(assinaturas)
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': 'Erro interno do servidor'
        }), 500

@assinatura_bp.route('/pagamento/metodos', methods=['GET'])
def metodos_pagamento():
    """
    Retorna os métodos de pagamento disponíveis
    """
    return jsonify({
        'success': True,
        'metodos': [
            {
                'id': 'cartao',
                'nome': 'Cartão de Crédito',
                'descricao': 'Visa, Mastercard, Elo',
                'taxa': 0,
                'disponivel': True
            },
            {
                'id': 'pix',
                'nome': 'PIX',
                'descricao': 'Pagamento instantâneo',
                'taxa': 0,
                'disponivel': True
            },
            {
                'id': 'boleto',
                'nome': 'Boleto Bancário',
                'descricao': 'Vencimento em 3 dias úteis',
                'taxa': 0,
                'disponivel': True
            }
        ]
    })

@assinatura_bp.route('/pagamento/simular', methods=['POST'])
def simular_pagamento_endpoint():
    """
    Simula um pagamento sem criar assinatura (para testes)
    """
    try:
        data = request.get_json()
        metodo = data.get('metodo_pagamento')
        valor = float(data.get('valor', 2.00))
        dados_pagamento = data.get('dados_pagamento', {})
        
        resultado = simular_pagamento(metodo, valor, dados_pagamento)
        
        return jsonify({
            'success': True,
            'simulacao': resultado
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': 'Erro na simulação de pagamento'
        }), 500

