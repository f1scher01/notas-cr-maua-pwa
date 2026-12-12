// ================= utilidades =================
const N = v => { const n = parseFloat(String(v).replace(',','.')); return isNaN(n)?0:n; };
const filled = v => v!==null && v!==undefined && String(v).trim()!=='';
// PSub SUBSTITUI: lançada, vale ela no lugar das provas que cobre (mesmo se for menor); em branco, vale a prova original.
const subst = (o,s) => filled(s) ? N(s) : N(o);
const clamp = x => Math.max(0, Math.min(10, x));
const fmt = x => (Math.round(x*100)/100).toFixed(2).replace('.',',');

// ================= 1º ANO (2025) =================
const YEAR1 = [
  {cod:'EFB403', nome:'Algoritmos e Programação',            ch:80},
  {cod:'EFB105', nome:'Cálculo Diferencial e Integral I',    ch:160},
  {cod:'EFB302', nome:'Desenho',                             ch:80},
  {cod:'EFB207', nome:'Física I',                            ch:160},
  {cod:'EFB605', nome:'Fundamentos de Engenharia',           ch:80},
  {cod:'PAE116', nome:'Projetos e Atividades Especiais',     ch:160, conceito:true},
  {cod:'EFB502', nome:'Química Geral',                        ch:160},
  {cod:'EFB110', nome:'Vetores, Curvas e Superfícies',       ch:80}
];

// ================= 2º ANO (2026) =================
// Ordem de prioridade oficial do portal Canvas IMT: Cálculo II, Física II, ResMat, MecGeral, MatComp, IPM, MCM, Estatística
const DISCIPLINAS = [
  {
    cod: 'EFB109',
    nome: 'Cálculo Diferencial e Integral II',
    ch: 80,
    criterio: {
      resolucao: 'Critério CEPE 16/2024',
      mf: 'MF = 0,8·MP + 0,2·MT',
      mp: '(2·P₁ + 2·P₂ + 3·P₃ + 3·P₄) / 10',
      mt: 'Média Aritmética (T₁..T₄)',
      ps: 'PSub₁ substitui P₁ e P₂ · PSub₂ substitui P₃ e P₄',
      obs: null
    },
    campos: [
      [{id:'P1',l:'P1'},{id:'P2',l:'P2'},{id:'P3',l:'P3'},{id:'P4',l:'P4'}],
      [{id:'PS1',l:'PSub1 (P1 e P2)',sub:1},{id:'PS2',l:'PSub2 (P3 e P4)',sub:1}],
      [{id:'T1',l:'T1'},{id:'T2',l:'T2'},{id:'T3',l:'T3'},{id:'T4',l:'T4'}]
    ],
    compute: g => {
      const p1 = subst(g.P1, g.PS1), p2 = subst(g.P2, g.PS1), p3 = subst(g.P3, g.PS2), p4 = subst(g.P4, g.PS2);
      const mp = (2*p1 + 2*p2 + 3*p3 + 3*p4) / 10;
      const mt = (N(g.T1) + N(g.T2) + N(g.T3) + N(g.T4)) / 4;
      const mf = 0.8 * mp + 0.2 * mt;
      return { mf, partials: [['MP', mp], ['MT', mt], ['MF', mf]] };
    }
  },
  {
    cod: 'EFB206',
    nome: 'Física II',
    ch: 160,
    criterio: {
      resolucao: 'Critério CEPE 16/2024',
      mf: 'MF = 0,6·MP + 0,4·MT',
      mp: '0,4·P₁ + 0,6·P₂ do boletim (Pᵢ = 0,8·prova + 0,2·provinha do lab, ou digite a Pᵢ do boletim pronta)',
      mt: '0,5·MT₁ + 0,5·MT₂ (Lab 80% + Projeto 20%)',
      ps: 'PSub substitui P₁ e P₂ do boletim (com PSub, MP = PSub)',
      obs: null
    },
    campos: [
      [{id:'Pi1',l:'P1 · prova (semana)'},{id:'Te1',l:'P1 · provinha lab'}],
      [{id:'Pi2',l:'P2 · prova (semana)'},{id:'Te2',l:'P2 · provinha lab'}],
      [{id:'B1',l:'ou P1 do boletim',opt:1},{id:'B2',l:'ou P2 do boletim',opt:1}],
      [{id:'Psub',l:'PSub (P1 e P2 do boletim)',sub:1}],
      [{id:'MAt1',l:'Média lab 1º sem'},{id:'Proj1',l:'Projeto 1'}],
      [{id:'MAt2',l:'Média lab 2º sem'},{id:'Proj2',l:'Projeto 2'}]
    ],
    compute: g => {
      // P1 e P2 do boletim; a PSub substitui as duas inteiras (prova + provinha)
      // se a P1/P2 do boletim foi digitada pronta, vale ela; senão 0,8·prova + 0,2·provinha
      const b1 = filled(g.B1) ? N(g.B1) : 0.8 * N(g.Pi1) + 0.2 * N(g.Te1);
      const b2 = filled(g.B2) ? N(g.B2) : 0.8 * N(g.Pi2) + 0.2 * N(g.Te2);
      const mp1 = subst(b1, g.Psub);
      const mp2 = subst(b2, g.Psub);
      const mp = 0.4 * mp1 + 0.6 * mp2;
      const mt1 = 0.8 * N(g.MAt1) + 0.2 * N(g.Proj1);
      const mt2 = 0.8 * N(g.MAt2) + 0.2 * N(g.Proj2);
      const mt = 0.5 * mt1 + 0.5 * mt2;
      const mf = 0.6 * mp + 0.4 * mt;
      return { mf, partials: [['P1 bol.', mp1], ['P2 bol.', mp2], ['MP', mp], ['MT', mt], ['MF', mf]] };
    }
  },
  {
    cod: 'ETM101',
    nome: 'Resistência dos Materiais',
    ch: 160,
    criterio: {
      resolucao: 'Critério CEPE 16/2024',
      mf: 'MF = 0,6·MP + 0,4·MT',
      mp: '(2·P₁ + 2·P₂ + 3·P₃ + 3·P₄) / 10',
      mt: '0,2·T₁ + 0,1·T₂ + 0,1·T₃ + 0,3·T₄ + 0,3·T₅',
      ps: 'PSub₁ substitui P₁ e P₂ · PSub₂ substitui P₃ e P₄',
      obs: null
    },
    campos: [
      [{id:'P1',l:'P1'},{id:'P2',l:'P2'},{id:'P3',l:'P3'},{id:'P4',l:'P4'}],
      [{id:'PS1',l:'PSub1 (P1 e P2)',sub:1},{id:'PS2',l:'PSub2 (P3 e P4)',sub:1}],
      [{id:'T1',l:'T1 (20%)'},{id:'T2',l:'T2 (10%)'},{id:'T3',l:'T3 (10%)'}],
      [{id:'T4',l:'T4 (30%)'},{id:'T5',l:'T5 (30%)'}]
    ],
    compute: g => {
      const p1 = subst(g.P1, g.PS1), p2 = subst(g.P2, g.PS1), p3 = subst(g.P3, g.PS2), p4 = subst(g.P4, g.PS2);
      const mp = (2*p1 + 2*p2 + 3*p3 + 3*p4) / 10;
      const mt = 0.2*N(g.T1) + 0.1*N(g.T2) + 0.1*N(g.T3) + 0.3*N(g.T4) + 0.3*N(g.T5);
      const mf = 0.6 * mp + 0.4 * mt;
      return { mf, partials: [['MP', mp], ['MT', mt], ['MF', mf]] };
    }
  },
  {
    cod: 'EFB204',
    nome: 'Mecânica Geral',
    ch: 80,
    criterio: {
      resolucao: 'Critério CEPE 16/2024',
      mf: 'MF = 0,7·MP + 0,3·MT',
      mp: '(2·P₁ + 3·P₂) / 5',
      mt: 'Média Aritmética (T₁, T₂)',
      ps: 'PSub substitui P₁ e P₂',
      obs: null
    },
    campos: [
      [{id:'P1',l:'P1'},{id:'P2',l:'P2'}],
      [{id:'PS',l:'PSub (P1 e P2)',sub:1}],
      [{id:'T1',l:'T1'},{id:'T2',l:'T2'}]
    ],
    compute: g => {
      const p1 = subst(g.P1, g.PS), p2 = subst(g.P2, g.PS);
      const mp = (2*p1 + 3*p2) / 5;
      const mt = (N(g.T1) + N(g.T2)) / 2;
      const mf = 0.7 * mp + 0.3 * mt;
      return { mf, partials: [['MP', mp], ['MT', mt], ['MF', mf]] };
    }
  },
  {
    cod: 'EFB108',
    nome: 'Matemática Computacional',
    ch: 80,
    criterio: {
      resolucao: 'Avaliação Prática Contínua',
      mf: 'MF = 0,4·T₁ + 0,6·T₂',
      mp: null,
      mt: 'T₁ (1º Bimestre - 40%) · T₂ (2º Bimestre - 60%)',
      ps: null,
      obs: '100% trabalhos práticos computacionais (sem provas teóricas)'
    },
    campos: [
      [{id:'T1',l:'T1 (1º sem)'},{id:'T2',l:'T2 (2º sem)'}]
    ],
    compute: g => {
      const mf = 0.4 * N(g.T1) + 0.6 * N(g.T2);
      return { mf, partials: [['MF', mf]] };
    }
  },
  {
    cod: 'ETM302',
    nome: 'Introdução a Projeto e Manufatura',
    ch: 160,
    criterio: {
      resolucao: 'Resolução C4/2015 (kp=4, kt=6)',
      mf: 'MF = 0,4·MP + 0,6·MT',
      mp: '(2·P₁ + 3·P₂) / 5',
      mt: '(T₁ + T₂ + 2·T₃ + 2·T₄ + T₅ + T₆) / 8',
      ps: 'PSub substitui P₁ e P₂',
      obs: 'T₄ = Projeto Integrador · T₆ = Extensão Universitária'
    },
    campos: [
      [{id:'P1',l:'P1'},{id:'P2',l:'P2'}],
      [{id:'PS',l:'PSub (P1 e P2)',sub:1}],
      [{id:'T1',l:'T1 (K1)'},{id:'T2',l:'T2 (K1)'},{id:'T3',l:'T3 (K2)'}],
      [{id:'T4',l:'T4 (K2)'},{id:'T5',l:'T5 (K1)'},{id:'T6',l:'T6 (K1)'}]
    ],
    compute: g => {
      const p1 = subst(g.P1, g.PS), p2 = subst(g.P2, g.PS);
      const mp = (2*p1 + 3*p2) / 5;
      const mt = (N(g.T1) + N(g.T2) + 2*N(g.T3) + 2*N(g.T4) + N(g.T5) + N(g.T6)) / 8;
      const mf = 0.4 * mp + 0.6 * mt;
      return { mf, partials: [['MP', mp], ['MT', mt], ['MF', mf]] };
    }
  },
  {
    cod: 'EMC213',
    nome: 'Materiais de Construção Mecânica I',
    ch: 80,
    criterio: {
      resolucao: 'Resolução C4/2015 (kp=3, kt=2)',
      mf: 'MF = 0,6·MP + 0,4·MT',
      mp: '(2·P₁ + 3·P₂) / 5',
      mt: 'Média Aritmética (T₁..T₅) · Pesos iguais',
      ps: 'PSub substitui P₁ e P₂',
      obs: 'T₃ = Projeto Integrador Extensionista'
    },
    campos: [
      [{id:'P1',l:'P1'},{id:'P2',l:'P2'}],
      [{id:'PS',l:'PSub (P1 e P2)',sub:1}],
      [{id:'T1',l:'T1'},{id:'T2',l:'T2'},{id:'T3',l:'T3'}],
      [{id:'T4',l:'T4'},{id:'T5',l:'T5'}]
    ],
    compute: g => {
      const p1 = subst(g.P1, g.PS), p2 = subst(g.P2, g.PS);
      const mp = (2*p1 + 3*p2) / 5;
      const mt = (N(g.T1) + N(g.T2) + N(g.T3) + N(g.T4) + N(g.T5)) / 5;
      const mf = 0.6 * mp + 0.4 * mt;
      return { mf, partials: [['MP', mp], ['MT', mt], ['MF', mf]] };
    }
  },
  {
    cod: 'EFB803',
    nome: 'Estatística',
    ch: 80,
    criterio: {
      resolucao: 'Critério CEPE 16/2024',
      mf: 'MF = 0,6·MP + 0,4·MT',
      mp: '(2·P₁ + 3·P₂) / 5',
      mt: '(3·T₁ + 2·T₂) / 5',
      ps: 'PSub substitui P₁ e P₂ · Trabalhos sem substitutiva',
      obs: null
    },
    campos: [
      [{id:'P1',l:'P1'},{id:'P2',l:'P2'}],
      [{id:'PS',l:'PSub (P1 e P2)',sub:1}],
      [{id:'T1',l:'T1'},{id:'T2',l:'T2'}]
    ],
    compute: g => {
      const p1 = subst(g.P1, g.PS), p2 = subst(g.P2, g.PS);
      const mp = (2*p1 + 3*p2) / 5;
      const mt = (3*N(g.T1) + 2*N(g.T2)) / 5;
      const mf = 0.6 * mp + 0.4 * mt;
      return { mf, partials: [['MP', mp], ['MT', mt], ['MF', mf]] };
    }
  }
];
const TOTAL_CH2 = DISCIPLINAS.reduce((s,d)=>s+d.ch,0); // 880h

// ================= RENDER 2º ANO =================
const grid = document.getElementById('grid');
DISCIPLINAS.forEach((d,di)=>{
  const card=document.createElement('div');card.className='card';
  const c = d.criterio;
  
  let h=`<div class="top"><span class="code">${d.cod}</span><span class="ch">${d.ch}h</span></div>
    <h3>${d.nome}</h3>
    
    <div class="acad-spec">
      <div class="acad-header">
        <span class="acad-title">🏛️ ${c.resolucao}</span>
        <span class="acad-mf">${c.mf}</span>
      </div>
      <div class="acad-body">
        ${c.mp ? `
          <div class="acad-row">
            <span class="acad-pill mp">Provas</span>
            <span class="acad-formula"><b>MP:</b> ${c.mp}</span>
          </div>` : ''}
        ${c.mt ? `
          <div class="acad-row">
            <span class="acad-pill mt">Trabalhos</span>
            <span class="acad-formula"><b>MT:</b> ${c.mt}</span>
          </div>` : ''}
        ${c.ps ? `
          <div class="acad-row">
            <span class="acad-pill ps">Sub</span>
            <span class="acad-formula"><b>PS:</b> ${c.ps}</span>
          </div>` : ''}
        ${c.obs ? `
          <div class="acad-row">
            <span class="acad-pill obs">Regime</span>
            <span class="acad-formula">${c.obs}</span>
          </div>` : ''}
      </div>
    </div>`;

  d.campos.forEach(linha=>{
    const cls=linha.length===1?'one':(linha.length===3?'three':'');
    h+=`<div class="row ${cls}">`;
    linha.forEach(f=>{h+=`<div class="fld ${f.sub||f.opt?'sub':''}"><label>${f.l}</label>
      <input type="text" inputmode="decimal" autocomplete="off" maxlength="6" data-d="${di}" data-f="${f.id}" placeholder="—" aria-label="${d.cod} ${f.l}"></div>`;});
    h+=`</div>`;
  });
  h+=`<div class="row one"><div class="fld sub"><label>MF oficial do boletim (quando sair, passa a valer)</label>
      <input type="text" inputmode="decimal" autocomplete="off" maxlength="6" data-d="${di}" data-f="MFO" placeholder="—" aria-label="${d.cod} MF oficial"></div></div>`;
  h+=`<div class="result"><div class="partials" id="part-${di}"></div><div class="need" id="need-${di}"></div>
    <div class="mf"><span class="val" id="mf-${di}">—</span><span class="badge none" id="badge-${di}">sem nota</span></div></div>`;
  h+=`<div class="card-mon-shortcut" data-goto-mon="${d.cod}">
        <span>📅 Ver plantão de monitoria</span>
        <span>→</span>
      </div>`;
  card.innerHTML=h;grid.appendChild(card);
});

// ================= RENDER 1º ANO =================
const y1=document.getElementById('y1list');
let y1h=`<div class="y1row head"><span>Código</span><span>Disciplina</span><span>CH</span><span>Nota final</span></div>`;
YEAR1.forEach((d,i)=>{
  const inp = d.conceito
    ? `<select data-y1="${i}"><option value="">—</option><option value="AP">Aprovado</option><option value="RE">Reprovado</option></select>`
    : `<input type="text" inputmode="decimal" autocomplete="off" maxlength="6" data-y1="${i}" placeholder="—" aria-label="${d.nome}">`;
  y1h+=`<div class="y1row">
    <span class="cd nmcell">${d.cod}</span>
    <span class="nm nmcell">${d.nome}${d.conceito?' <span class="chc">(conceito · fora do CR)</span>':''}</span>
    <span class="chc"><span class="lblm">CH</span>${d.ch}h</span>
    <span><span class="lblm">Nota final</span>${inp}</span></div>`;
});
y1.innerHTML=y1h;

// ================= MEU CR: ARMAZENAMENTO LOCAL (POR APARELHO) =================
// As notas ficam só no localStorage deste navegador. Sem servidor, sem conta, sem rede.
// Tudo que vem do armazenamento (ou de um backup) é validado e entra na tela só por .value.
const KEY = 'meucr.v1';
const CH1_PADRAO = YEAR1.filter(d => !d.conceito).reduce((s, d) => s + d.ch, 0); // 800 h
const RX_NOTA = /^\d{0,2}([.,]\d{0,3})?$/;
const notaValida = v => typeof v === 'string' && v.length <= 6 && RX_NOTA.test(v) && N(v) <= 10;
const chValida = v => typeof v === 'string' && /^\d{0,5}$/.test(v);
const CAMPOS = {};
DISCIPLINAS.forEach(d => { CAMPOS[d.cod] = new Set(d.campos.flat().map(f => f.id).concat('MFO')); });
const $id = id => document.getElementById(id);

function estadoVazio() { return { v: 1, y2: {}, y1: {}, cr: { cr1: '', ch1: '', meta: '' }, t: 0 }; }

function sanear(obj) {
  const out = estadoVazio();
  if (!obj || typeof obj !== 'object' || obj.v !== 1) return out;
  if (obj.y2 && typeof obj.y2 === 'object') DISCIPLINAS.forEach(d => {
    const src = obj.y2[d.cod]; if (!src || typeof src !== 'object') return;
    const dst = {};
    CAMPOS[d.cod].forEach(f => { if (src[f] !== '' && notaValida(src[f])) dst[f] = src[f]; });
    if (Object.keys(dst).length) out.y2[d.cod] = dst;
  });
  if (obj.y1 && typeof obj.y1 === 'object') YEAR1.forEach(d => {
    const v = obj.y1[d.cod];
    if (d.conceito ? (v === 'AP' || v === 'RE') : (v !== '' && notaValida(v))) out.y1[d.cod] = v;
  });
  if (obj.cr && typeof obj.cr === 'object') {
    if (notaValida(obj.cr.cr1)) out.cr.cr1 = obj.cr.cr1;
    if (chValida(obj.cr.ch1)) out.cr.ch1 = obj.cr.ch1;
    if (notaValida(obj.cr.meta)) out.cr.meta = obj.cr.meta;
  }
  if (typeof obj.t === 'number' && isFinite(obj.t)) out.t = obj.t;
  return out;
}

let armazenamentoOK = true, ultimoSalvo = null, pronto = false;
const assinatura = s => JSON.stringify({ y2: s.y2, y1: s.y1, cr: s.cr });

function lerEstado() {
  try { const raw = localStorage.getItem(KEY); return raw ? sanear(JSON.parse(raw)) : estadoVazio(); }
  catch (e) { if (!(e instanceof SyntaxError)) armazenamentoOK = false; return estadoVazio(); }
}

function gravarEstado(estado) {
  const sig = assinatura(estado);
  if (sig === ultimoSalvo) return; // nada mudou: não regrava (evita laço entre abas)
  try { estado.t = Date.now(); localStorage.setItem(KEY, JSON.stringify(estado)); armazenamentoOK = true; ultimoSalvo = sig; }
  catch (e) { armazenamentoOK = false; }
  statusSalvo();
}

function colherEstado() {
  const s = estadoVazio();
  document.querySelectorAll('input[data-d]').forEach(i => {
    const v = i.value.trim(), d = DISCIPLINAS[+i.dataset.d];
    if (!d || v === '' || !notaValida(v)) return;
    (s.y2[d.cod] = s.y2[d.cod] || {})[i.dataset.f] = v;
  });
  document.querySelectorAll('[data-y1]').forEach(i => {
    const v = i.value.trim(), d = YEAR1[+i.dataset.y1];
    if (!d || v === '') return;
    if (d.conceito ? (v === 'AP' || v === 'RE') : notaValida(v)) s.y1[d.cod] = v;
  });
  const cr1 = $id('cr1').value.trim(), ch1 = $id('ch1').value.trim(), meta = $id('meta').value.trim();
  s.cr.cr1 = notaValida(cr1) ? cr1 : '';
  s.cr.ch1 = chValida(ch1) ? ch1 : '';
  s.cr.meta = notaValida(meta) ? meta : '';
  return s;
}

function aplicarEstado(s) {
  document.querySelectorAll('input[data-d]').forEach(i => {
    const d = DISCIPLINAS[+i.dataset.d];
    i.value = (d && s.y2[d.cod] && s.y2[d.cod][i.dataset.f]) || '';
  });
  document.querySelectorAll('[data-y1]').forEach(i => { const d = YEAR1[+i.dataset.y1]; i.value = (d && s.y1[d.cod]) || ''; });
  $id('cr1').value = s.cr.cr1; $id('ch1').value = s.cr.ch1; $id('meta').value = s.cr.meta;
  marcarInvalidos();
  recalc();
}

function statusSalvo() {
  const st = $id('saveState'); if (!st) return;
  if (!armazenamentoOK) {
    st.className = 'save bad';
    st.textContent = 'Este navegador não deixou salvar (aba anônima?). As notas somem ao fechar.';
    return;
  }
  const s = lerEstado();
  st.className = 'save ok';
  st.textContent = s.t
    ? 'Salvo neste aparelho · ' + new Date(s.t).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
    : 'Salva neste aparelho a cada nota digitada';
}

function marcarInvalidos() {
  document.querySelectorAll('input[data-d], input[data-y1], #cr1, #meta').forEach(i => {
    const v = i.value.trim(); i.classList.toggle('inv', v !== '' && !notaValida(v));
  });
  const ch = $id('ch1'); ch.classList.toggle('inv', ch.value.trim() !== '' && !chValida(ch.value.trim()));
}

// ================= CÁLCULO GERAL =================
function coletar(di) {
  const g = {};
  document.querySelectorAll(`input[data-d="${di}"]`).forEach(i => { const v = i.value.trim(); if (v !== '' && notaValida(v)) g[i.dataset.f] = v; });
  return g;
}

// nota que a PSub em branco precisa ter para a MF chegar no alvo (a MF é linear na PSub)
function psNecessaria(d, g, f, alvo) {
  const a = d.compute(Object.assign({}, g, { [f]: '0' })).mf;
  const b = d.compute(Object.assign({}, g, { [f]: '10' })).mf;
  if (b - a < 1e-9) return null;
  return (alvo - a) / (b - a) * 10;
}

function linhaTexto(pai, rotulo, valor) {
  const sp = document.createElement('span');
  sp.append(rotulo);
  const b = document.createElement('b'); b.textContent = valor; sp.append(b);
  pai.append(sp);
}

function recalc() {
  let soma2 = 0, ch2 = 0, okCount = 0, comNota = 0, oficiais = 0;

  DISCIPLINAS.forEach((d, di) => {
    const g = coletar(di);
    const has = Object.keys(g).length > 0;
    const { mf, partials } = d.compute(g);
    // MF oficial vale enquanto nenhuma PSub foi lançada; lançou PSub, a MF volta a ser calculada com ela
    const subs = d.campos.flat().filter(f => f.sub);
    const temPS = subs.some(f => filled(g[f.id]));
    const temNotas = Object.keys(g).some(k => k !== 'MFO');
    const ofc = filled(g.MFO) && !temPS;
    const mfEl = $id('mf-' + di), badge = $id('badge-' + di), part = $id('part-' + di), need = $id('need-' + di);
    part.replaceChildren(); need.replaceChildren();
    if (!has) { mfEl.textContent = '—'; badge.className = 'badge none'; badge.textContent = 'sem nota'; return; }

    const v = ofc ? clamp(N(g.MFO)) : clamp(Math.round(mf * 1e9) / 1e9);
    comNota++; if (ofc) oficiais++;
    mfEl.textContent = fmt(v);
    if (temNotas) partials.slice(0, -1).forEach(([l, x]) => linhaTexto(part, l + ': ', fmt(clamp(x))));
    if (ofc && temNotas) linhaTexto(part, 'calculada: ', fmt(clamp(mf)));
    if (filled(g.MFO) && temPS) linhaTexto(part, 'boletim antes da PSub: ', fmt(clamp(N(g.MFO))));
    if (ofc) {
      const av = document.createElement('div');
      av.textContent = subs.length
        ? 'Usando a MF oficial. Lance a PSub e a MF passa a ser calculada com ela.'
        : 'Usando a MF oficial do boletim.';
      need.append(av);
    }

    if (temNotas) subs.filter(f => !filled(g[f.id])).forEach(f => {
      const linha = document.createElement('div');
      const b = document.createElement('b'); b.textContent = f.l.replace(/ \(.*\)$/, '');
      if (v >= 6 - 1e-9) {
        // já fecha sem esta PSub: mostra a partir de quanto ela sobe a MF
        const y = psNecessaria(d, g, f.id, v);
        if (y === null || y > 10) return;
        linha.append(b, y <= 0 ? ' sobe a MF com qualquer nota' : ' só sobe a MF acima de ' + fmt(y));
      } else {
        const x = psNecessaria(d, g, f.id, 6);
        if (x === null) return;
        linha.append(b, ' para fechar com 6,0: ' + (x <= 0 ? 'qualquer nota' : x > 10 ? 'não alcança' : fmt(x)));
      }
      need.append(linha);
    });

    if (v >= 6 - 1e-9) { badge.className = 'badge ok'; badge.textContent = ofc ? '✓ Aprovado (oficial)' : '✓ ≥ 6,0'; okCount++; }
    else { badge.className = 'badge bad'; badge.textContent = ofc ? 'Reprovado (oficial)' : 'Abaixo de 6,0'; }
    soma2 += v * d.ch; ch2 += d.ch;
  });
  const cr2 = ch2 > 0 ? soma2 / ch2 : null;

  // ---- 1º ano: CR digitado (se houver) ou calculado pelas notas ----
  let soma1 = 0, ch1 = 0, origem1 = '';
  const crDireto = $id('cr1').value.trim();
  if (crDireto !== '' && notaValida(crDireto)) {
    const chTxt = $id('ch1').value.trim();
    ch1 = chTxt !== '' && chValida(chTxt) && parseInt(chTxt, 10) > 0 ? parseInt(chTxt, 10) : CH1_PADRAO;
    soma1 = N(crDireto) * ch1; origem1 = `digitado · ${ch1}h`;
  } else {
    YEAR1.forEach((d, i) => {
      if (d.conceito) return;
      const el = document.querySelector(`[data-y1="${i}"]`);
      const v = el ? el.value.trim() : '';
      if (v !== '' && notaValida(v)) { soma1 += N(v) * d.ch; ch1 += d.ch; }
    });
    if (ch1) origem1 = `pelas notas · ${ch1}h`;
  }
  const cr1 = ch1 > 0 ? soma1 / ch1 : null;
  const crAcum = (ch1 + ch2) > 0 ? (soma1 + soma2) / (ch1 + ch2) : null;
  const mediaAnos = (cr1 !== null && cr2 !== null) ? (cr1 + cr2) / 2 : null;
  const metaTxt = $id('meta').value.trim();
  const meta = metaTxt !== '' && notaValida(metaTxt) ? N(metaTxt) : null;

  // ---- KPIs ----
  set('kpiCR1', cr1 !== null ? fmt(cr1) : '—');
  set('kpiCR1cap', cr1 !== null ? origem1 : 'digite na aba CR');
  set('kpiM2', cr2 !== null ? fmt(cr2) : '—');
  set('kpiM2cap', cr2 !== null ? `${ch2}h de ${TOTAL_CH2}h${oficiais ? ` · ${oficiais} oficial(is)` : ''}` : 'ponderado por CH');
  set('kpiMed', mediaAnos !== null ? fmt(mediaAnos) : '—');
  const capMed = $id('kpiMedcap');
  if (mediaAnos !== null && meta !== null) {
    const ok = mediaAnos >= meta - 1e-9;
    capMed.textContent = ok ? `✓ meta ${fmt(meta)} batida` : `faltam ${fmt(meta - mediaAnos)} p/ ${fmt(meta)}`;
    capMed.className = 'cap ' + (ok ? 'okc' : 'badc');
  } else { capMed.textContent = '(CR 1º + CR 2º) ÷ 2'; capMed.className = 'cap'; }
  set('kpiCRa', crAcum !== null ? fmt(crAcum) : '—');

  // ---- painel CR ----
  set('crBox1', cr1 !== null ? fmt(cr1) : '—'); bar('barCR1', cr1);
  set('crBox2', cr2 !== null ? fmt(cr2) : '—'); bar('barCR2', cr2);
  set('crBoxM', mediaAnos !== null ? fmt(mediaAnos) : '—'); bar('barCRm', mediaAnos);
  set('crBoxA', crAcum !== null ? fmt(crAcum) : '—'); bar('barCRa', crAcum);
  set('crBox1cap', cr1 !== null ? origem1 : 'digite acima ou preencha a aba 1º Ano');
  set('crBox2cap', cr2 !== null ? `${okCount}/${comNota} matérias ≥ 6,0 · ${ch2}h lançadas` : 'preencha a aba 2º Ano');

  const steps = $id('crSteps'); steps.replaceChildren();
  const linha = (a, b) => {
    const st = document.createElement('div'); st.className = 'st';
    const sp = document.createElement('span'); sp.textContent = a;
    const bb = document.createElement('b'); bb.textContent = b;
    st.append(sp, bb); steps.append(st);
  };
  if (mediaAnos !== null) linha(`(${fmt(cr1)} + ${fmt(cr2)}) ÷ 2`, fmt(mediaAnos));
  if (meta !== null && cr1 !== null) linha(`CR do 2º ano necessário p/ média ${fmt(meta)}`, fmt(2 * meta - cr1));
  if (!steps.childElementCount) linha('Preencha o CR do 1º ano e as notas do 2º', '—');

  if (pronto) gravarEstado(colherEstado());
}
function set(id,v){const el=document.getElementById(id);if(el)el.textContent=v;}
function bar(id,v){const el=document.getElementById(id);if(el)el.style.width=(v!==null?clamp(v)*10:0)+'%';}

document.addEventListener('input', e => {
  if (e.target && e.target.id === 'monSearch') return;
  marcarInvalidos(); recalc();
});
document.addEventListener('change', e => {
  if (e.target && (e.target.id === 'importFile' || e.target.id === 'monSearch')) return;
  recalc();
});
// outra aba deste aparelho mudou as notas → esta acompanha
window.addEventListener('storage', e => {
  if (e.key !== KEY) return;
  const s = lerEstado(); ultimoSalvo = assinatura(s); aplicarEstado(s); statusSalvo();
});


// ================= BASE COMPLETA DE MONITORIAS (CANVAS IMT) =================
// Ordem de prioridade oficial do portal Canvas IMT: Cálculo II, Física II, ResMat, MecGeral, MatComp, IPM, MCM, Estatística
const MONITORIAS = [
  {
    cod: 'EFB109',
    nome: 'Cálculo Diferencial e Integral II',
    ch: 80,
    responsavel: 'Monitor Enzo',
    teamsLink: 'https://teams.microsoft.com/l/team/19%3Abpt30Dk6V8pcKeJG0bRqa-9NhumgIdEcw4Fzi8CrnjY1%40thread.tacv2/conversations?groupId=ca42acdc-9c4a-40d8-8a3f-41de51bda94c&tenantId=c49e1939-4b53-4738-bb64-41fb2990e41c',
    obs: 'Atendimentos presenciais com resolução de listas e dúvidas teóricas nas salas U23 e U29. Canal de monitoria no Microsoft Teams disponível para suporte aos alunos.',
    horarios: [
      { dia: 'seg', diaNome: 'Segunda-feira', horario: '09h00 às 11h00', tipo: 'presencial', local: 'Sala U23' },
      { dia: 'qua', diaNome: 'Quarta-feira', horario: '09h00 às 11h00', tipo: 'presencial', local: 'Sala U29' }
    ]
  },
  {
    cod: 'EFB206',
    nome: 'Física II',
    ch: 160,
    responsavel: 'Monitores Sidney, Breno e Guilherme',
    obs: 'Plantão centralizado sempre na Sala H331 (Bloco H). Abrange dúvidas de teoria, listas de exercícios e preparação para as práticas de laboratório.',
    horarios: [
      { dia: 'seg', diaNome: 'Segunda-feira', horario: '09h30 às 13h00', tipo: 'presencial', local: 'Sala H331 (Sidney)' },
      { dia: 'seg', diaNome: 'Segunda-feira', horario: '15h00 às 18h00', tipo: 'presencial', local: 'Sala H331 (Breno)' },
      { dia: 'ter', diaNome: 'Terça-feira', horario: '11h20 às 13h00', tipo: 'presencial', local: 'Sala H331 (Breno)' },
      { dia: 'qua', diaNome: 'Quarta-feira', horario: '11h20 às 13h00', tipo: 'presencial', local: 'Sala H331 (Sidney)' },
      { dia: 'sex', diaNome: 'Sexta-feira', horario: '18h30 às 20h00', tipo: 'presencial', local: 'Sala H331 (Guilherme)' }
    ]
  },
  {
    cod: 'ETM101',
    nome: 'Resistência dos Materiais',
    ch: 160,
    responsavel: 'Monitor Rafael',
    obs: 'Atendimentos presenciais de 3 horas contínuas todas as quintas na Sala R.01 para esclarecimento de diagramas de esforço, tensões e deformações.',
    horarios: [
      { dia: 'qui', diaNome: 'Quinta-feira', horario: '09h00 às 12h00', tipo: 'presencial', local: 'Sala R.01 (Bloco R)' }
    ]
  },
  {
    cod: 'EFB204',
    nome: 'Mecânica Geral',
    ch: 80,
    responsavel: 'Equipe de Monitores de Mecânica Geral',
    obs: 'Atendimento híbrido: sessões online no início da semana via Microsoft Teams (link no canal da disciplina) e plantões presenciais na Sala H336 nas quartas e sextas.',
    horarios: [
      { dia: 'seg', diaNome: 'Segunda-feira', horario: '11h20 às 13h00', tipo: 'online', local: 'Online (Teams)' },
      { dia: 'ter', diaNome: 'Terça-feira', horario: '11h20 às 13h00', tipo: 'online', local: 'Online (Teams)' },
      { dia: 'qua', diaNome: 'Quarta-feira', horario: '16h40 às 18h30', tipo: 'presencial', local: 'Sala H336' },
      { dia: 'sex', diaNome: 'Sexta-feira', horario: '09h30 às 11h10', tipo: 'presencial', local: 'Sala H336' },
      { dia: 'sex', diaNome: 'Sexta-feira', horario: '11h20 às 13h00', tipo: 'presencial', local: 'Sala H336' }
    ]
  },
  {
    cod: 'EFB108',
    nome: 'Matemática Computacional',
    ch: 80,
    responsavel: 'Profª Drª Lilian Victorino',
    obs: 'Plantão docente de esclarecimento e orientação para os trabalhos computacionais (T1 e T2) e métodos numéricos. Atendimento híbrido presencial no Bloco G02 e online via Microsoft Teams (link no canal da disciplina).',
    horarios: [
      { dia: 'qui', diaNome: 'Quinta-feira', horario: '10h30 às 11h30', tipo: 'online', local: 'Bloco G02 · Sala 12 / Teams' }
    ]
  },
  {
    cod: 'ETM302',
    nome: 'Introdução a Projeto e Manufatura',
    ch: 160,
    responsavel: 'Monitora Maria Luiza',
    obs: 'Ampla disponibilidade semanal distribuída entre as salas C4, C5 e Q6 para acompanhamento de modelagem CAD, usinagem e projeto de redutor.',
    horarios: [
      { dia: 'seg', diaNome: 'Segunda-feira', horario: '11h20 às 14h20', tipo: 'presencial', local: 'Sala C4' },
      { dia: 'ter', diaNome: 'Terça-feira', horario: '13h30 às 15h00', tipo: 'presencial', local: 'Sala C5' },
      { dia: 'ter', diaNome: 'Terça-feira', horario: '16h50 às 19h50', tipo: 'presencial', local: 'Sala C4' },
      { dia: 'qui', diaNome: 'Quinta-feira', horario: '13h30 às 15h00', tipo: 'presencial', local: 'Sala C4' },
      { dia: 'qui', diaNome: 'Quinta-feira', horario: '16h50 às 19h50', tipo: 'presencial', local: 'Sala Q6' }
    ]
  },
  {
    cod: 'EMC213',
    nome: 'Materiais de Construção Mecânica I',
    ch: 80,
    responsavel: 'Monitoria de Materiais Metálicos e Ensaios',
    obs: 'Apoio aos estudos de diagramas de fase, tratamentos térmicos, ensaios mecânicos e ao projeto integrador extensionista (T3) na Sala U19.',
    horarios: [
      { dia: 'seg', diaNome: 'Segunda-feira', horario: '11h30 às 14h30', tipo: 'presencial', local: 'Sala U19 (Bloco U)' },
      { dia: 'qua', diaNome: 'Quarta-feira', horario: '18h30 às 19h30', tipo: 'presencial', local: 'Sala U19 (Bloco U)' }
    ]
  },
  {
    cod: 'EFB803',
    nome: 'Estatística',
    ch: 80,
    responsavel: 'Monitor Pedro',
    obs: 'Atendimento presencial na Sala J309 e sessão remota às sextas-feiras à noite pelo Microsoft Teams (link no canal da disciplina).',
    horarios: [
      { dia: 'qua', diaNome: 'Quarta-feira', horario: '14h00 às 15h00', tipo: 'presencial', local: 'Sala J309 (Bloco J)' },
      { dia: 'sex', diaNome: 'Sexta-feira', horario: '18h00 às 19h00', tipo: 'online', local: 'Online (Teams)' }
    ]
  }
];

const DIAS_SEMANA = [
  { id: 'seg', nome: 'Segunda-feira', idx: 1 },
  { id: 'ter', nome: 'Terça-feira', idx: 2 },
  { id: 'qua', nome: 'Quarta-feira', idx: 3 },
  { id: 'qui', nome: 'Quinta-feira', idx: 4 },
  { id: 'sex', nome: 'Sexta-feira', idx: 5 }
];

let monFiltroDia = 'todos';
let monViewMode = 'timeline'; // 'timeline' ou 'cards'
let monSearchQuery = '';

// ================= MOTOR DE BUSCA INTELIGENTE (SEM ACENTO E COM SIGLAS) =================
// Remove acentuação, caracteres especiais e normaliza espaços
function normalizeSearchText(str) {
  if (!str) return '';
  return String(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Dicionário acadêmico de siglas, abreviações e termos populares da Mauá
const SEARCH_ALIASES = {
  'EFB109': [
    'calc', 'cal', 'calculo', 'calculo 2', 'calculo ii', 'cdi', 'cdi2', 'cdi 2',
    'integral', 'derivada', 'limites', 'series', 'enzo', 'teams', 'online', 'u23', 'u29'
  ],
  'EFB206': [
    'fis', 'fisica', 'fisica 2', 'fisica ii', 'laboratorio', 'lab', 'eletromagnetismo',
    'optica', 'h331', 'sidney', 'breno', 'guilherme', 'presencial'
  ],
  'ETM101': [
    'resmat', 'res mat', 'res', 'resmat1', 'resistencia', 'resistencia dos materiais',
    'tensao', 'deformacao', 'torcao', 'flexao', 'r01', 'r 01', 'caio', 'santos', 'rafael', 'presencial'
  ],
  'EFB204': [
    'mec', 'mecanica', 'mecanica geral', 'mec geral', 'estatica', 'cinematica',
    'dinamica', 'h336', 'teams', 'online', 'hibrido'
  ],
  'EFB108': [
    'matcomp', 'mat comp', 'comp', 'matematica computacional', 'metodos numericos',
    'programacao', 'python', 'lilian', 'victorino', 'g02', 'bloco g', 'trabalhos'
  ],
  'ETM302': [
    'ipm', 'projeto e manufatura', 'manufatura', 'projeto', 'cad', 'solidworks',
    'redutor', 'usinagem', 'torno', 'c4', 'c5', 'q6', 'maria luiza', 'rito'
  ],
  'EMC213': [
    'mcm', 'mcm1', 'mcm 1', 'materiais', 'materiais de construcao mecanica',
    'metalicos', 'ensaios', 'tracao', 'dureza', 'diagrama de fases', 'u19', 'extensao'
  ],
  'EFB803': [
    'est', 'estat', 'estatistica', 'probabilidade', 'prob', 'distribuicao',
    'pedro', 'bevilacqua', 'j309', 'bloco j', 'teams', 'online', 'noturno'
  ]
};

// Validador inteligente de busca: suporta múltiplos termos, sem acento e siglas
function matchesSearch(m, slot = null) {
  const qNorm = normalizeSearchText(monSearchQuery);
  if (!qNorm) return true;

  const tokens = qNorm.split(' ').filter(Boolean);
  if (tokens.length === 0) return true;

  const aliases = SEARCH_ALIASES[m.cod] || [];
  const parts = [
    m.cod,
    m.nome,
    m.responsavel,
    m.obs,
    ...aliases
  ];

  if (slot) {
    parts.push(slot.diaNome, slot.horario, slot.local, slot.tipo);
  } else {
    m.horarios.forEach(h => {
      parts.push(h.diaNome, h.horario, h.local, h.tipo);
    });
  }

  const corpus = normalizeSearchText(parts.join(' '));

  return tokens.every(token => corpus.includes(token));
}

// ================= TEMPO E FUSO HORÁRIO OFICIAL (SÃO PAULO / BRASÍLIA UTC-3) =================
// Garante precisão absoluta do dia e horário de São Paulo independente do fuso do dispositivo do aluno
function getSaoPauloNow() {
  const now = new Date();
  const spDate = new Date(now.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));
  const dayIdx = spDate.getDay(); // 0 dom, 1 seg, 2 ter, 3 qua, 4 qui, 5 sex, 6 sab
  const diaMap = { 1: 'seg', 2: 'ter', 3: 'qua', 4: 'qui', 5: 'sex' };
  const diaNomeMap = { 
    0: 'Domingo', 
    1: 'Segunda-feira', 
    2: 'Terça-feira', 
    3: 'Quarta-feira', 
    4: 'Quinta-feira', 
    5: 'Sexta-feira', 
    6: 'Sábado' 
  };
  const hours = spDate.getHours();
  const minutes = spDate.getMinutes();
  const timeFormatted = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  const dateFormatted = spDate.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'America/Sao_Paulo' });

  return {
    spDate,
    dayIdx,
    diaId: diaMap[dayIdx] || null,
    diaNome: diaNomeMap[dayIdx] || 'Hoje',
    timeFormatted,
    dateFormatted,
    hours,
    minutes
  };
}

// ================= RENDERIZADOR DE MONITORIAS =================
function renderMonitorias() {
  const container = document.getElementById('monContainer');
  if (!container) return;
  container.innerHTML = '';

  if (monViewMode === 'timeline') {
    // ---- VISÃO AGENDA SEMANAL ----
    const wrap = document.createElement('div');
    wrap.className = 'timeline-wrap';

    const diasParaExibir = monFiltroDia === 'todos' 
      ? DIAS_SEMANA 
      : DIAS_SEMANA.filter(d => d.id === monFiltroDia);

    const spNow = getSaoPauloNow();
    const hojeIdx = spNow.dayIdx;
    let totalSlotsEncontrados = 0;

    diasParaExibir.forEach(d => {
      const slotsDoDia = [];
      MONITORIAS.forEach(m => {
        m.horarios.forEach(h => {
          if (h.dia === d.id) {
            if (matchesSearch(m, h)) {
              slotsDoDia.push({ ...h, materia: m.nome, cod: m.cod, resp: m.responsavel });
            }
          }
        });
      });

      if (slotsDoDia.length === 0) return;
      totalSlotsEncontrados += slotsDoDia.length;

      const isToday = (hojeIdx === d.idx);
      const sec = document.createElement('div');
      sec.className = 'day-section';
      sec.innerHTML = `
        <div class="day-header">
          <div class="day-title">
            <span>📅 ${d.nome}</span>
            ${isToday ? '<span class="day-badge today">● HOJE</span>' : ''}
          </div>
          <span class="day-badge">${slotsDoDia.length} atendimento${slotsDoDia.length>1?'s':''}</span>
        </div>
        <div class="day-slots">
          ${slotsDoDia.map(s => `
            <div class="slot-card">
              <div class="slot-time">
                <span>⏰ ${s.horario}</span>
                <span class="slot-room ${s.tipo}">${s.local}</span>
              </div>
              <div class="slot-subject">${s.cod} · ${s.materia}</div>
              <div class="slot-person">👤 ${s.resp}</div>
              <div class="slot-footer">
                <span style="color:var(--dim);font-size:.7rem">${s.tipo==='online'?'💻 Sessão Remota no Teams':'📍 Presencial no Campus Mauá'}</span>
                <div style="display:flex;align-items:center;gap:6px">
                  ${s.link ? `<a href="${s.link}" target="_blank" rel="noopener noreferrer" class="btn-teams">🚀 Entrar no Teams ↗</a>` : ''}
                  <button type="button" class="slot-btn" data-copy-slot="${s.cod} - ${s.materia}: ${s.diaNome}, ${s.horario} (${s.local}) ${s.link ? 'Link: ' + s.link : ''}">📋 Copiar</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
      wrap.appendChild(sec);
    });

    if (totalSlotsEncontrados === 0) {
      container.innerHTML = `<div class="note" style="text-align:center;padding:32px">
        Nenhum plantão encontrado para a busca "<b>${monSearchQuery}</b>".
        <div style="margin-top:8px;font-size:.8rem;color:var(--dim)">Dica: você pode buscar por siglas como <b>CALC</b>, <b>FIS</b>, <b>RESMAT</b>, <b>MEC</b>, <b>MATCOMP</b>, <b>IPM</b>, <b>MCM</b>, <b>EST</b>, salas ou monitores.</div>
      </div>`;
    } else {
      container.appendChild(wrap);
    }

  } else {
    // ---- VISÃO POR MATÉRIA (CARDS DETALHADOS) ----
    const grid = document.createElement('div');
    grid.className = 'mon-grid';

    let count = 0;
    MONITORIAS.forEach(m => {
      const slots = m.horarios.filter(h => {
        const matchesDay = (monFiltroDia === 'todos' || h.dia === monFiltroDia);
        const matchesQ = matchesSearch(m, h);
        return matchesDay && matchesQ;
      });

      const matchesCard = matchesSearch(m);
      if (slots.length === 0 && (monSearchQuery.trim() || monFiltroDia !== 'todos')) {
        if (!matchesCard || monFiltroDia !== 'todos') return;
      }
      count++;

      const card = document.createElement('div');
      card.className = 'mon-card';
      card.id = 'mon-card-' + m.cod;

      const scheduleText = `${m.cod} - ${m.nome}\n${m.responsavel}\n` + 
        m.horarios.map(h => `• ${h.diaNome}: ${h.horario} (${h.local})${h.link ? ' - Link Teams: ' + h.link : ''}`).join('\n');

      card.innerHTML = `
        <div class="mon-top">
          <span class="code">${m.cod}</span>
          <span class="ch">${m.ch}h</span>
        </div>
        <h3>${m.nome}</h3>
        <div class="mon-resp"><b>Responsável:</b> ${m.responsavel}</div>
        
        <div class="mon-slots-list">
          ${(slots.length > 0 ? slots : m.horarios).map(s => `
            <div class="mon-slot-row">
              <div>
                <span class="mon-day">${s.diaNome}</span>
                <span class="mon-time" style="color:var(--muted);margin-left:6px">${s.horario}</span>
              </div>
              <div style="display:flex;align-items:center;gap:6px">
                <span class="slot-room ${s.tipo}">${s.local}</span>
                ${s.link ? `<a href="${s.link}" target="_blank" rel="noopener noreferrer" class="btn-teams">Entrar ↗</a>` : ''}
              </div>
            </div>
          `).join('')}
        </div>

        <div class="mon-obs">${m.obs}</div>

        <div class="mon-actions">
          <button type="button" class="btn-copy" data-copy-text="${encodeURIComponent(scheduleText)}">
            📋 Copiar Horários
          </button>
          ${m.teamsLink ? `
            <a href="${m.teamsLink}" target="_blank" rel="noopener noreferrer" class="btn-teams-primary">
              <span>💻</span> Acessar Teams da Matéria ↗
            </a>
          ` : ''}
        </div>
      `;
      grid.appendChild(card);
    });

    if (count === 0) {
      container.innerHTML = `<div class="note" style="text-align:center;padding:32px">
        Nenhuma matéria encontrada para a busca "<b>${monSearchQuery}</b>".
        <div style="margin-top:8px;font-size:.8rem;color:var(--dim)">Dica: você pode buscar por siglas como <b>CALC</b>, <b>FIS</b>, <b>RESMAT</b>, <b>MEC</b>, <b>MATCOMP</b>, <b>IPM</b>, <b>MCM</b>, <b>EST</b>.</div>
      </div>`;
    } else {
      container.appendChild(grid);
    }
  }
}

// ================= ATUALIZADOR DO HERO LIVE (HOJE NA MAUÁ) =================
function updateLiveHero() {
  const sp = getSaoPauloNow();
  const elDay = document.getElementById('todayDayName');
  const elClock = document.getElementById('todayLiveClock');
  const elTitle = document.getElementById('todayHeroTitle');
  const elSub = document.getElementById('todayHeroSub');
  const elCount = document.getElementById('statTodayCount');

  if (elDay) elDay.textContent = `Plantão de ${sp.diaNome}`;
  if (elClock) elClock.textContent = `• ${sp.timeFormatted} (Brasília)`;

  if (sp.diaId) {
    let slotsHoje = 0;
    const materiasHoje = [];
    MONITORIAS.forEach(m => {
      m.horarios.forEach(h => {
        if (h.dia === sp.diaId) {
          slotsHoje++;
          if (!materiasHoje.includes(m.cod)) materiasHoje.push(m.cod);
        }
      });
    });

    if (elCount) elCount.textContent = slotsHoje;
    if (elTitle) elTitle.textContent = `${slotsHoje} plantão${slotsHoje > 1 ? 'ões' : ''} ativo${slotsHoje > 1 ? 's' : ''} hoje na Mauá`;
    if (elSub) elSub.textContent = `Atendimentos em: ${materiasHoje.join(', ')}. Horário oficial de Brasília (${sp.timeFormatted}).`;
  } else {
    if (elCount) elCount.textContent = '0';
    if (elTitle) elTitle.textContent = 'Fim de semana · Próximas monitorias na Segunda-feira';
    if (elSub) elSub.textContent = 'Segunda começam as monitorias às 09h00 (Cálculo II na Sala U23).';
  }
}

// ================= CONTROLES E EVENTOS DE MONITORIA =================
// Filtro por dia
document.querySelectorAll('#monDayChips .chip').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#monDayChips .chip').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    monFiltroDia = btn.dataset.dia;
    renderMonitorias();
  });
});

// Alternador de visão (Timeline vs Cards)
const btnTimeline = document.getElementById('btnViewTimeline');
const btnCards = document.getElementById('btnViewCards');

if (btnTimeline && btnCards) {
  btnTimeline.addEventListener('click', () => {
    btnTimeline.classList.add('active');
    btnCards.classList.remove('active');
    monViewMode = 'timeline';
    renderMonitorias();
  });
  btnCards.addEventListener('click', () => {
    btnCards.classList.add('active');
    btnTimeline.classList.remove('active');
    monViewMode = 'cards';
    renderMonitorias();
  });
}

// Busca instantânea com suporte a ESC e botão limpar do navegador
const searchInput = document.getElementById('monSearch');
if (searchInput) {
  const onSearchChange = e => {
    monSearchQuery = e.target.value;
    renderMonitorias();
  };
  searchInput.addEventListener('input', onSearchChange);
  searchInput.addEventListener('search', onSearchChange);
  searchInput.addEventListener('keyup', e => {
    if (e.key === 'Escape') {
      searchInput.value = '';
      monSearchQuery = '';
      renderMonitorias();
    }
  });
}

// Copiar texto para área de transferência
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-copy-text]');
  if (btn) {
    const text = decodeURIComponent(btn.dataset.copyText);
    navigator.clipboard.writeText(text).then(() => {
      showToast('📋 Horários copiados para a área de transferência!');
    }).catch(() => {
      showToast('Erro ao copiar.');
    });
    return;
  }
  const btnSlot = e.target.closest('[data-copy-slot]');
  if (btnSlot) {
    navigator.clipboard.writeText(btnSlot.dataset.copySlot).then(() => {
      showToast('📋 Horário copiado com sucesso!');
    });
  }
});

// ================= SISTEMA DE NAVEGAÇÃO DE ABAS & MOBILE DOCK =================
function switchTab(tabId) {
  // desativa abas desktop e itens do dock
  document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
  document.querySelectorAll('.dock-item').forEach(x => x.classList.remove('active'));
  document.querySelectorAll('.panel').forEach(x => x.classList.remove('active'));

  // ativa aba desktop
  const tabEl = document.querySelector(`.tab[data-tab="${tabId}"]`);
  if (tabEl) tabEl.classList.add('active');

  // ativa item dock
  const dockEl = document.querySelector(`.dock-item[data-tab="${tabId}"]`);
  if (dockEl) dockEl.classList.add('active');

  // ativa painel
  const panelEl = document.getElementById('panel-' + tabId);
  if (panelEl) panelEl.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Click nas abas desktop
document.querySelectorAll('.tab').forEach(t => {
  t.addEventListener('click', () => switchTab(t.dataset.tab));
});

// Click no mobile dock
document.querySelectorAll('.dock-item').forEach(d => {
  d.addEventListener('click', () => switchTab(d.dataset.tab));
});

// Atalho do card de notas para a monitoria
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-goto-mon]');
  if (!btn) return;
  const cod = btn.dataset.gotoMon;

  // muda para a visão de matérias para localizar o card
  monViewMode = 'cards';
  if (btnCards && btnTimeline) {
    btnCards.classList.add('active');
    btnTimeline.classList.remove('active');
  }
  monFiltroDia = 'todos';
  document.querySelectorAll('#monDayChips .chip').forEach(c => c.classList.remove('active'));
  const allChip = document.querySelector('#monDayChips .chip[data-dia="todos"]');
  if (allChip) allChip.classList.add('active');
  monSearchQuery = '';
  if (searchInput) searchInput.value = '';

  switchTab('monitorias');
  renderMonitorias();

  setTimeout(() => {
    const target = document.getElementById('mon-card-' + cod);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      target.classList.add('highlight');
      setTimeout(() => target.classList.remove('highlight'), 2000);
    }
  }, 120);
});

// ================= TOAST FEEDBACK =================
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// ================= PWA INSTALLATION & SYNC =================
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredPrompt = e;
  const btnPrompt = document.getElementById('installBrowserPrompt');
  if (btnPrompt) btnPrompt.style.display = 'block';
});

const installModal = document.getElementById('installModal');
const btnInstall = document.getElementById('btnInstall');
const closeInstall = document.getElementById('closeInstallModal');
const btnDoInstall = document.getElementById('btnDoInstall');

if (btnInstall && installModal) {
  btnInstall.addEventListener('click', () => {
    installModal.classList.add('open');
  });
}
if (closeInstall && installModal) {
  closeInstall.addEventListener('click', () => {
    installModal.classList.remove('open');
  });
}
if (installModal) {
  installModal.addEventListener('click', e => {
    if (e.target === installModal) installModal.classList.remove('open');
  });
}
if (btnDoInstall) {
  btnDoInstall.addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        showToast('App instalado com sucesso! 🎉');
      }
      deferredPrompt = null;
      installModal.classList.remove('open');
    }
  });
}

// Sincronizar / Limpar Cache
const btnSync = document.getElementById('btnSync');
if (btnSync) {
  btnSync.addEventListener('click', async () => {
    showToast('🔄 Atualizando e recarregando app...');
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => caches.delete(k)));
    }
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      for (let r of regs) await r.update();
    }
    setTimeout(() => {
      window.location.reload(true);
    }, 600);
  });
}

// ---- ações dos botões de notas (apagar pede 2 toques) ----
const armado = {};
function confirmarDuplo(btn, acao) {
  const k = btn.dataset.act;
  if (armado[k]) {
    clearTimeout(armado[k]); armado[k] = null;
    btn.textContent = btn.dataset.txt; btn.classList.remove('warnbtn'); acao(); return;
  }
  btn.dataset.txt = btn.textContent; btn.textContent = 'Toque de novo para confirmar'; btn.classList.add('warnbtn');
  armado[k] = setTimeout(() => { armado[k] = null; btn.textContent = btn.dataset.txt; btn.classList.remove('warnbtn'); }, 3500);
}
function limpar2(){document.querySelectorAll('input[data-d]').forEach(i=>i.value='');marcarInvalidos();recalc();showToast('Notas do 2º ano apagadas.');}
function limpar1(){document.querySelectorAll('[data-y1]').forEach(i=>i.value='');marcarInvalidos();recalc();showToast('Notas do 1º ano apagadas.');}
function apagarTudo(){try{localStorage.removeItem(KEY);}catch(e){} aplicarEstado(estadoVazio()); showToast('Tudo apagado deste aparelho.');}

function exportarBackup() {
  const s = colherEstado(); s.t = Date.now();
  const blob = new Blob([JSON.stringify(s, null, 1)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const d = new Date(), p = n => String(n).padStart(2, '0');
  const a = document.createElement('a');
  a.href = url; a.download = `meu-cr-backup-${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}.json`;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  showToast('Backup baixado. Use para restaurar em outro aparelho.');
}
const importFile = document.getElementById('importFile');
if (importFile) importFile.addEventListener('change', e => {
  const f = e.target.files && e.target.files[0]; e.target.value = '';
  if (!f) return;
  if (f.size > 100000) { showToast('Esse arquivo não é um backup do Meu CR.'); return; }
  const r = new FileReader();
  r.onload = () => {
    let obj; try { obj = JSON.parse(String(r.result)); } catch (err) { showToast('Esse arquivo não é um backup válido.'); return; }
    if (!obj || obj.v !== 1) { showToast('Esse arquivo não é um backup do Meu CR.'); return; }
    aplicarEstado(sanear(obj)); showToast('Backup restaurado e salvo neste aparelho.');
  };
  r.readAsText(f);
});

const ACTIONS = {
  limpar2: b => confirmarDuplo(b, limpar2),
  limpar1: b => confirmarDuplo(b, limpar1),
  apagar:  b => confirmarDuplo(b, apagarTudo),
  exportar: () => exportarBackup(),
  importar: () => { if (importFile) importFile.click(); }
};
document.querySelectorAll('[data-act]').forEach(b=>b.addEventListener('click',()=>{const fn=ACTIONS[b.dataset.act];if(fn)fn(b);}));

function iniciarArmazenamento() {
  const s0 = lerEstado();
  ultimoSalvo = assinatura(s0);
  aplicarEstado(s0);
  pronto = true;
  statusSalvo();
  // pede ao navegador para não apagar os dados sozinho
  if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persisted().then(p => p || navigator.storage.persist()).then(p => {
      set('persistInfo', p ? 'Armazenamento protegido pelo navegador ✓'
        : 'Dica: instale o app na tela inicial para o navegador nunca limpar suas notas.');
    }).catch(() => {});
  }
}


// Inicialização
iniciarArmazenamento();
renderMonitorias();
updateLiveHero();

// Atualiza o relógio oficial e status de monitoria a cada 30 segundos
if (typeof setInterval === 'function') {
  setInterval(updateLiveHero, 30000);
}

// Service Worker (Auto-claim e Auto-refresh quando houver nova versão)
if('serviceWorker' in navigator){
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!refreshing) {
      refreshing = true;
      window.location.reload();
    }
  });

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').then(reg => {
      reg.update().catch(() => {});
    }).catch(() => {});
  });
}
