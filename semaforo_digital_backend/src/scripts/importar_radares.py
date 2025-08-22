#!/usr/bin/env python3
"""
Script para importar dados de radares do arquivo CSV da ANTT
"""
import os
import sys
import csv
import pandas as pd

# Adicionar o diretório raiz ao path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.dirname(__file__))))

from src.models.radar import Radar, db
from src.main import app

def importar_radares_csv(arquivo_csv):
    """
    Importa dados de radares do arquivo CSV da ANTT
    """
    try:
        # Ler o arquivo CSV
        df = pd.read_csv(arquivo_csv, sep=';', encoding='utf-8')
        
        print(f"Lendo arquivo: {arquivo_csv}")
        print(f"Total de registros: {len(df)}")
        
        # Limpar dados existentes (opcional)
        with app.app_context():
            print("Limpando dados existentes...")
            Radar.query.delete()
            db.session.commit()
            
            importados = 0
            erros = 0
            
            for index, row in df.iterrows():
                try:
                    # Criar novo radar
                    radar = Radar(
                        concessionaria=str(row['concessionaria']).strip(),
                        tipo_radar=str(row['tipo_de_radar']).strip(),
                        rodovia=str(row['rodovia']).strip(),
                        uf=str(row['uf']).strip(),
                        km=float(str(row['km_m']).replace(',', '.')),
                        municipio=str(row['municipio']).strip(),
                        tipo_pista=str(row['tipo_pista']).strip(),
                        sentido=str(row['sentido']).strip(),
                        situacao=str(row['situacao']).strip(),
                        latitude=float(str(row['latitude']).replace(',', '.')),
                        longitude=float(str(row['longitude']).replace(',', '.')),
                        velocidade_leve=int(row['velocidade_leve']),
                        velocidade_pesado=int(row['velocidade_pesado'])
                    )
                    
                    db.session.add(radar)
                    importados += 1
                    
                    # Commit a cada 100 registros
                    if importados % 100 == 0:
                        db.session.commit()
                        print(f"Importados: {importados} registros...")
                        
                except Exception as e:
                    erros += 1
                    print(f"Erro na linha {index + 1}: {e}")
                    continue
            
            # Commit final
            db.session.commit()
            
            print(f"\nImportação concluída!")
            print(f"Registros importados: {importados}")
            print(f"Erros: {erros}")
            
            # Verificar dados importados
            total_db = Radar.query.count()
            print(f"Total de radares no banco: {total_db}")
            
    except Exception as e:
        print(f"Erro geral na importação: {e}")
        return False
    
    return True

def main():
    """Função principal"""
    arquivo_csv = "/home/ubuntu/dados_radares_utf8.csv"
    
    if not os.path.exists(arquivo_csv):
        print(f"Arquivo não encontrado: {arquivo_csv}")
        return
    
    print("Iniciando importação de dados de radares...")
    sucesso = importar_radares_csv(arquivo_csv)
    
    if sucesso:
        print("Importação realizada com sucesso!")
    else:
        print("Falha na importação!")

if __name__ == "__main__":
    main()

