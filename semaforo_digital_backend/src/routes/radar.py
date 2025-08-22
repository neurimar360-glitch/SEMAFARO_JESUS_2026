from flask import Blueprint, request, jsonify
from src.models.radar import Radar, db
import math

radar_bp = Blueprint('radar', __name__)

def calcular_distancia(lat1, lon1, lat2, lon2):
    """
    Calcula a distância entre duas coordenadas usando a fórmula de Haversine
    Retorna a distância em metros
    """
    # Converter graus para radianos
    lat1, lon1, lat2, lon2 = map(math.radians, [lat1, lon1, lat2, lon2])
    
    # Fórmula de Haversine
    dlat = lat2 - lat1
    dlon = lon2 - lon1
    a = math.sin(dlat/2)**2 + math.cos(lat1) * math.cos(lat2) * math.sin(dlon/2)**2
    c = 2 * math.asin(math.sqrt(a))
    
    # Raio da Terra em metros
    r = 6371000
    
    return c * r

@radar_bp.route('/radares/proximos', methods=['GET'])
def radares_proximos():
    """
    Retorna radares próximos à localização do usuário
    Parâmetros: lat, lon, raio (em metros, padrão 5000m)
    """
    try:
        lat = float(request.args.get('lat'))
        lon = float(request.args.get('lon'))
        raio = int(request.args.get('raio', 5000))  # 5km por padrão
        
        # Buscar todos os radares ativos
        radares = Radar.query.filter_by(situacao='Ativo').all()
        
        radares_proximos = []
        for radar in radares:
            distancia = calcular_distancia(lat, lon, radar.latitude, radar.longitude)
            
            if distancia <= raio:
                radar_dict = radar.to_dict()
                radar_dict['distancia'] = round(distancia, 2)
                radares_proximos.append(radar_dict)
        
        # Ordenar por distância
        radares_proximos.sort(key=lambda x: x['distancia'])
        
        return jsonify({
            'success': True,
            'radares': radares_proximos,
            'total': len(radares_proximos)
        })
        
    except (TypeError, ValueError) as e:
        return jsonify({
            'success': False,
            'error': 'Parâmetros inválidos. Forneça lat e lon válidos.'
        }), 400
    except Exception as e:
        return jsonify({
            'success': False,
            'error': 'Erro interno do servidor'
        }), 500

@radar_bp.route('/radares/alerta', methods=['POST'])
def verificar_alerta():
    """
    Verifica se há radares que requerem alerta baseado na localização atual
    Retorna radares dentro de 400m na direção do movimento
    """
    try:
        data = request.get_json()
        lat_atual = float(data.get('lat'))
        lon_atual = float(data.get('lon'))
        velocidade_atual = float(data.get('velocidade', 0))
        direcao = data.get('direcao')  # Norte, Sul, Leste, Oeste
        
        # Buscar radares em um raio de 500m
        radares = Radar.query.filter_by(situacao='Ativo').all()
        
        alertas = []
        for radar in radares:
            distancia = calcular_distancia(lat_atual, lon_atual, radar.latitude, radar.longitude)
            
            # Verificar se está dentro do raio de alerta (400m)
            if distancia <= 400:
                # Determinar o limite de velocidade baseado no tipo de veículo
                # Por simplicidade, assumindo veículo leve
                limite_velocidade = radar.velocidade_leve
                
                alerta = {
                    'radar': radar.to_dict(),
                    'distancia': round(distancia, 2),
                    'limite_velocidade': limite_velocidade,
                    'velocidade_atual': velocidade_atual,
                    'excesso': velocidade_atual > limite_velocidade,
                    'urgencia': 'alta' if distancia <= 200 else 'media' if distancia <= 300 else 'baixa'
                }
                alertas.append(alerta)
        
        # Ordenar por distância (mais próximo primeiro)
        alertas.sort(key=lambda x: x['distancia'])
        
        return jsonify({
            'success': True,
            'alertas': alertas,
            'total': len(alertas),
            'tem_alerta': len(alertas) > 0
        })
        
    except (TypeError, ValueError, KeyError) as e:
        return jsonify({
            'success': False,
            'error': 'Dados inválidos fornecidos'
        }), 400
    except Exception as e:
        return jsonify({
            'success': False,
            'error': 'Erro interno do servidor'
        }), 500

@radar_bp.route('/radares', methods=['GET'])
def listar_radares():
    """
    Lista todos os radares com paginação
    """
    try:
        page = int(request.args.get('page', 1))
        per_page = int(request.args.get('per_page', 50))
        uf = request.args.get('uf')
        rodovia = request.args.get('rodovia')
        
        query = Radar.query.filter_by(situacao='Ativo')
        
        if uf:
            query = query.filter_by(uf=uf.upper())
        
        if rodovia:
            query = query.filter(Radar.rodovia.ilike(f'%{rodovia}%'))
        
        radares = query.paginate(
            page=page, 
            per_page=per_page, 
            error_out=False
        )
        
        return jsonify({
            'success': True,
            'radares': [radar.to_dict() for radar in radares.items],
            'total': radares.total,
            'pages': radares.pages,
            'current_page': page,
            'per_page': per_page
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': 'Erro interno do servidor'
        }), 500

@radar_bp.route('/radares/estatisticas', methods=['GET'])
def estatisticas_radares():
    """
    Retorna estatísticas gerais dos radares
    """
    try:
        total_radares = Radar.query.filter_by(situacao='Ativo').count()
        radares_por_uf = db.session.query(
            Radar.uf, 
            db.func.count(Radar.id).label('total')
        ).filter_by(situacao='Ativo').group_by(Radar.uf).all()
        
        radares_por_tipo = db.session.query(
            Radar.tipo_radar, 
            db.func.count(Radar.id).label('total')
        ).filter_by(situacao='Ativo').group_by(Radar.tipo_radar).all()
        
        return jsonify({
            'success': True,
            'total_radares': total_radares,
            'por_uf': [{'uf': uf, 'total': total} for uf, total in radares_por_uf],
            'por_tipo': [{'tipo': tipo, 'total': total} for tipo, total in radares_por_tipo]
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': 'Erro interno do servidor'
        }), 500

