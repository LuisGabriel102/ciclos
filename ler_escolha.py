# -*- coding: utf-8 -*-
# Lê as escolhas enviadas pela página luisgabriel102.github.io/ciclos (o ntfy.sh guarda 12 h)
# e guarda tudo em escolhas.json, aqui na pasta. Uso: python -I ler_escolha.py
import sys; sys.stdout.reconfigure(encoding="utf-8")
import json, os, urllib.request

PASTA = os.path.dirname(os.path.abspath(__file__))
ARQ = os.path.join(PASTA, 'escolhas.json')
URL = 'https://ntfy.sh/ciclos-625ee9a540a14b25/json?poll=1&since=all'

banco = json.load(open(ARQ, encoding='utf-8')) if os.path.exists(ARQ) else []
vistos = {e['t'] for e in banco}
req = urllib.request.Request(URL, headers={'User-Agent': 'leitor-escolhas'})
for linha in urllib.request.urlopen(req, timeout=30).read().decode('utf-8').splitlines():
    m = json.loads(linha)
    if m.get('event') != 'message':
        continue
    try:
        d = json.loads(m['message'])
    except Exception:
        continue
    if d.get('t') not in vistos:
        banco.append(d); vistos.add(d.get('t'))
banco.sort(key=lambda e: e['t'])
json.dump(banco, open(ARQ, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for e in banco:
    print(e.get('tipo'), '| eliminar:', e.get('eliminar'), '| manter:', e.get('manter'), '| escolhidas:', e.get('escolhidas'), '| comentário:', e.get('comentario'))
if not banco:
    print('nenhuma escolha recebida ainda')
