const NOVAS = [
  { id:'lunar', nome:'Cavaleiro Lunar', fam:'🌕 Rennala', a:[12,12,11,13,10,16,7,7], estilo:'Espada + escudo + cajado: o cavaleiro-mago',
    kit:'Espada longa, escudo médio e cajado; 1 feitiço de lâmina lunar.', visual:'armadura dos cavaleiros de Caria', op:'Feito para o seu estilo. Eu escolheria com certeza.', selo:'seu estilo' },
  { id:'monge', nome:'Monge da Chama', fam:'🔥 Rykard', a:[12,13,11,12,10,7,16,7], estilo:'Fé e fogo: a "piromancia"',
    kit:'Martelo ou punhos, selo sagrado; encantamentos de fogo.', visual:'traje dos Monges do Fogo', op:'Liga com o Monge desertor e o Yura na Távola.' },
  { id:'dragao', nome:'Caçador de Dragões', fam:'🐉 Bayle (v2) / ⭐ Radahn', a:[15,8,13,16,11,7,10,8], estilo:'Lança pesada e muita resistência',
    kit:'Lança pesada e escudo grande; bênçãos de dragão.', visual:'armadura do Cavaleiro Draconiano', op:'Liga com o santuário do dragão na ilha.' },
  { id:'sangue', nome:'Cavaleiro de Sangue', fam:'🩸 Mohg', a:[11,12,10,10,14,8,7,16], estilo:'Arcano e sangramento',
    kit:'Espada curva e selo; magia de sangue.', visual:'nobres de sangue de Mohgwyn', op:'Sem o Bandido, ninguém usa Arcano: esta classe cobre isso.' },
  { id:'luanegra', nome:'Feiticeiro da Lua Negra', fam:'🌙 Ranni', a:[10,15,9,8,12,16,10,8], estilo:'Feitiços de gelo e da lua',
    kit:'Cajado, adaga e feitiços de frio.', visual:'traje da Bruxa da Neve (o da Ranni)', op:'Escolhido por você no lugar do Astrólogo.', selo:'já escolhida' },
  { id:'jubavermelha', nome:'Cavaleiro Juba Vermelha', fam:'⭐ Radahn', a:[15,9,12,15,12,7,9,9], estilo:'Força, arco grande e gravidade',
    kit:'Espada grande, arco grande e escudo.', visual:'cavaleiros do exército do Radahn', op:'Força com tiro de longe. Concorre com o Caçador de Dragões.' },
  { id:'escarlate', nome:'Cavaleiro Escarlate', fam:'🌸 Malenia', a:[12,10,12,10,16,7,13,8], estilo:'Destreza, lança e podridão escarlate',
    kit:'Lança ou foice e escudo; 1 encantamento de podridão.', visual:'Cavaleiros da Podridão Limpa (os da Malenia)', op:'Rápido e bonito; destreza com um toque de Fé.' },
  { id:'facanegra', nome:'Assassino da Faca Negra', fam:'🌙 Ranni', a:[10,11,10,8,16,10,8,15], estilo:'Furtividade, adagas e esquiva',
    kit:'Duas adagas e um arco curto; passos silenciosos.', visual:'as Facas Negras (as assassinas da Ranni)', op:'Estilo totalmente novo: atacar pelas costas e sumir.' },
  { id:'sabujo', nome:'Cavaleiro Sabujo', fam:'🌸 Malenia', a:[12,10,13,11,16,9,8,9], estilo:'Destreza selvagem com garras',
    kit:'Garras e uma espada curva; esquiva rápida.', visual:'Cavaleiros Sabujos', op:'Muito ágil; ocupa o lugar do Guerreiro que saiu.' },
  { id:'leyndell', nome:'Guardião de Leyndell', fam:'🪓 Morgott', a:[16,9,14,14,10,7,11,7], estilo:'Defesa, escudo grande e lança',
    kit:'Lança, escudo grande; muita vida.', visual:'cavaleiros da capital, Leyndell', op:'Para jogar de tanque. Aguenta muita pancada.' },
];
const SALVO_N = 'ciclos-novas-v1';
let novas = JSON.parse(localStorage.getItem(SALVO_N) || '{}');
novas.luanegra = true;
function desenharNovas() {
  const g = document.getElementById('gradeNovas'); g.innerHTML = '';
  for (const c of NOVAS) {
    const max = Math.max(...c.a);
    const d = document.createElement('div');
    d.className = 'classe' + (novas[c.id] ? ' manter' : '');
    d.innerHTML = (c.selo ? `<span class="selo">⭐ ${c.selo}</span>` : '') +
      `<img class="foto" src="img/novas/${c.id}.png" alt="${c.nome}" loading="lazy" data-zoom="img/novas/${c.id}.png">` +
      `<div class="topo"><span class="nome">${c.nome}</span><span class="nivel">${c.fam}</span></div>` +
      `<div class="estilo">${c.estilo}</div>` +
      c.a.map((v, i) => `<div class="atr"><span>${ATR[i]}</span><div class="barra"><i class="${v === max ? 'alto' : ''}" style="width:${(v / 16) * 100}%"></i></div><span class="num">${v}</span></div>`).join('') +
      `<div class="equip">🎒 ${c.kit}</div><div class="equip">👁️ Visual: ${c.visual}</div>` +
      `<div class="opiniao">💬 ${c.op}</div>` +
      `<div class="botoes"><button class="b-manter ${novas[c.id] ? 'on' : ''}" data-id="${c.id}">✨ Quero esta</button></div>`;
    g.appendChild(d);
  }
  g.querySelectorAll('.foto').forEach(f => f.onclick = () => { const z = document.getElementById('zoom'); z.querySelector('img').src = f.dataset.zoom; z.style.display = 'flex'; });
  g.querySelectorAll('button').forEach(b => b.onclick = () => { novas[b.dataset.id] = !novas[b.dataset.id]; if (!novas[b.dataset.id]) delete novas[b.dataset.id]; desenharNovas(); });
  const q = NOVAS.filter(c => novas[c.id]);
  document.getElementById('contNovas').innerHTML = `Escolhidas: <b>${q.length}</b> de 5 vagas (o Feiticeiro da Lua Negra já conta)` + (q.length ? ' — ' + q.map(c => c.nome).join(', ') : '');
  document.getElementById('enviarNovas').disabled = q.length !== 5;
  localStorage.setItem(SALVO_N, JSON.stringify(novas));
}
document.getElementById('enviarNovas').onclick = async () => {
  const st = document.getElementById('statusNovas');
  const dados = { tipo:'novas', t:Date.now(), escolhidas: NOVAS.filter(c => novas[c.id]).map(c => c.nome), comentario: document.getElementById('comNovas').value.trim() };
  st.textContent = 'Enviando...';
  try { const r = await fetch(TOPICO, { method:'POST', body: JSON.stringify(dados) }); if (!r.ok) throw new Error('HTTP ' + r.status);
    st.innerHTML = '✅ <b>Enviado!</b> ' + dados.escolhidas.join(', ');
  } catch (e) { st.textContent = '⚠️ Não consegui enviar (' + e.message + '). Me diga no chat: ' + dados.escolhidas.join(', '); }
};
desenharNovas();
