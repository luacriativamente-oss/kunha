'use strict';
/* Kunhã — Central de Acessibilidade
   Recursos: perfis, tamanho de texto, espaçamentos, fonte para dislexia, contraste, filtros de daltonismo,
   modo calmo (autismo/TDAH), leitura em voz alta, comandos de voz, Libras (VLibras), prévia braille,
   guia e máscara de leitura, cursor grande, clique por permanência, controle pela cabeça (câmera). */
(()=>{
const $=s=>document.querySelector(s);const ic=L.ic;const H=document.documentElement;
const DEF={fs:1,lh:1.6,ls:0,ws:0,contraste:'',filtro:'',f:{}};
/* A acessibilidade começa desligada toda vez que o app abre. O que a pessoa liga vale até fechar o app
   (sessionStorage). Só fica guardado para as próximas vezes se ela marcar "Manter ligado quando eu abrir de novo"
   (A.lembrar, em localStorage). Escolhas antigas sem essa marca são descartadas. */
let A=structuredClone(DEF);
try{const fixo=JSON.parse(localStorage.getItem('lumina.a11y')||'null');
  if(fixo&&fixo.lembrar)A=Object.assign(A,fixo);
  else{localStorage.removeItem('lumina.a11y');A=Object.assign(A,JSON.parse(sessionStorage.getItem('lumina.a11y')||'{}'))}}catch(e){}
const salvar=()=>{try{const j=JSON.stringify(A);if(A.lembrar){localStorage.setItem('lumina.a11y',j);sessionStorage.removeItem('lumina.a11y')}else{sessionStorage.setItem('lumina.a11y',j);localStorage.removeItem('lumina.a11y')}}catch(e){}};

/* Ícones: Lucide (ISC). Símbolo internacional de acessibilidade e cela braille desenhados no mesmo traço. */
const PI={
 a11y:'<circle cx="12" cy="12" r="10.25"/><circle cx="12" cy="6.6" r="1.35" fill="currentColor" stroke="none"/><path d="M7.2 9.4c1.6.55 3.2.85 4.8.85s3.2-.3 4.8-.85"/><path d="M12 10.3v3.4"/><path d="m9.4 18.3 2.6-4.6 2.6 4.6"/>',
 pin:'<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
 braille:'<circle cx="8.5" cy="5" r="1.6" fill="currentColor"/><circle cx="8.5" cy="12" r="1.6" fill="currentColor"/><circle cx="15.5" cy="5" r="1.6" fill="currentColor"/><circle cx="15.5" cy="19" r="1.6" fill="currentColor"/><circle cx="8.5" cy="19" r="1.6"/><circle cx="15.5" cy="12" r="1.6"/>',
 x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
 eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
 text:'<path d="M12 4v16"/><path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"/><path d="M9 20h6"/>',
 ear:'<path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"/>',
 hand:'<path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
 brain:'<path d="M12 18V5"/><path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"/><path d="M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294"/><path d="M17.996 5.125a4 4 0 0 1 2.526 5.77"/><path d="M18 18a4 4 0 0 0 2-7.465"/><path d="M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517"/><path d="M6 18a4 4 0 0 1-2-7.465"/><path d="M6.004 5.125a4 4 0 0 0-2.526 5.77"/>',
 vol:'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
 mic:'<path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>',
 face:'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01"/><path d="M15 9h.01"/>',
 contrast:'<circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12z"/>',
 link:'<path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13"/><path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11"/><path d="m9 15 6-6"/>',
 cursor:'<path d="M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z"/>',
 ruler:'<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
 mask:'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',
 pause:'<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>',
 img:'<line x1="2" x2="22" y1="2" y2="22"/><path d="M10.41 10.41a2 2 0 1 1-2.83-2.83"/><line x1="13.5" x2="6" y1="13.5" y2="21"/><line x1="18" x2="21" y1="12" y2="15"/><path d="M3.59 3.59A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59"/><path d="M21 15V5a2 2 0 0 0-2-2H9"/>',
 big:'<path d="M22 14a8 8 0 0 1-8 8"/><path d="M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2"/><path d="M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1"/><path d="M10 9.5V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v10"/><path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
 timer:'<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
 flash:'<path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"/>',
 head:'<path d="M12 2v20"/><path d="m15 19-3 3-3-3"/><path d="m19 9 3 3-3 3"/><path d="M2 12h20"/><path d="m5 9-3 3 3 3"/><path d="m9 5 3-3 3 3"/>',
 reset:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
 palette:'<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',
 align:'<path d="M21 5H3"/><path d="M15 12H3"/><path d="M17 19H3"/>',
 h:'<path d="M18 20V4"/><path d="M6 12h12"/><path d="M6 20V4"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
 moon:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
 libras:'<path d="M11 12h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 14"/><path d="m7 18 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/><path d="m2 13 6 6"/>',
 focus:'<circle cx="12" cy="12" r="3"/><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/>'
};
const I=(n)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PI[n]||''}</svg>`;

/* ---------- recursos (toggles) ---------- */
const T={
  dys:{t:'Fonte para dislexia',d:'OpenDyslexic, letras com base pesada',i:'text',cls:'a-dys'},
  legible:{t:'Fonte hiperlegível',d:'Atkinson Hyperlegible, para baixa visão',i:'text',cls:'a-legible'},
  links:{t:'Destacar links e botões',d:'Sublinha tudo que é clicável',i:'link',cls:'a-links'},
  headings:{t:'Destacar títulos',d:'Mostra a estrutura da página',i:'h',cls:'a-headings'},
  left:{t:'Alinhar à esquerda',d:'Texto sempre alinhado',i:'align',cls:'a-left'},
  cursor:{t:'Cursor grande',d:'Ponteiro do mouse ampliado',i:'cursor',cls:'a-cursor'},
  big:{t:'Alvos grandes',d:'Botões maiores para tocar',i:'big',cls:'a-big'},
  motion:{t:'Parar animações',d:'Sem movimento na tela',i:'pause',cls:'a-motion'},
  noimg:{t:'Ocultar imagens',d:'Remove fundos e imagens',i:'img',cls:'a-noimg'},
  calm:{t:'Modo calmo',d:'Menos informação, cores suaves, uma coluna',i:'brain',cls:'a-calm'},
  guide:{t:'Guia de leitura',d:'Régua que acompanha o cursor',i:'ruler',on:()=>guia(true),off:()=>guia(false)},
  mask:{t:'Máscara de leitura',d:'Escurece tudo menos a linha',i:'mask',on:()=>mascara(true),off:()=>mascara(false)},
  tts:{t:'Ler ao tocar',d:'Lê em voz alta o que você toca ou foca',i:'vol',on:()=>{},off:()=>speechSynthesis.cancel()},
  voice:{t:'Comandos de voz',d:'Navegue falando: "ajuda", "descer", "clicar em…"',i:'mic',on:()=>voz(true),off:()=>voz(false)},
  libras:{t:'Libras (VLibras)',d:'Avatar oficial do governo traduz o texto',i:'libras',on:()=>vlibras(true),off:()=>vlibras(false)},
  visual:{t:'Alertas visuais',d:'Tela pisca e vibra em vez de som',i:'flash'},
  braille:{t:'Prévia em braille',d:'Mostra o texto focado em braille',i:'braille',on:()=>braille(true),off:()=>braille(false)},
  dwell:{t:'Clique por permanência',d:'Pare sobre um botão e ele é clicado',i:'timer',on:()=>dwell(true),off:()=>dwell(false)},
  face:{t:'Controle pela cabeça',d:'Mova a cabeça para apontar, abra a boca para clicar',i:'face',on:()=>face(true),off:()=>face(false)}
};
const PERFIS={
  baixa:{t:'Baixa visão',i:'eye',set:{fs:1.4,f:{legible:1,links:1,cursor:1,big:1}}},
  cego:{t:'Cegueira',i:'braille',set:{f:{tts:1,braille:1,links:1,headings:1}}},
  dislexia:{t:'Dislexia',i:'text',set:{fs:1.15,lh:2,ls:.05,ws:.12,f:{dys:1,left:1,guide:1}}},
  autismo:{t:'Autismo / TEA',i:'brain',set:{f:{calm:1,motion:1,noimg:1}}},
  tdah:{t:'TDAH',i:'focus',set:{f:{calm:1,mask:1,motion:1}}},
  surdez:{t:'Surdez',i:'ear',set:{f:{libras:1,visual:1}}},
  motora:{t:'Mobilidade nas mãos',i:'hand',set:{f:{big:1,dwell:1,voice:1}}},
  epilepsia:{t:'Epilepsia',i:'pause',set:{filtro:'sat-low',f:{motion:1,noimg:1}}},
  idosa:{t:'Pessoa idosa',i:'eye',set:{fs:1.25,lh:1.8,f:{big:1,legible:1,links:1}}}
};

/* ---------- interface ---------- */
const fab=document.createElement('button');fab.className='a11y-fab';fab.setAttribute('aria-label','Abrir central de acessibilidade');fab.setAttribute('aria-expanded','false');fab.setAttribute('aria-controls','a11y-panel');fab.innerHTML=I('a11y');
const pan=document.createElement('aside');pan.className='a11y-panel';pan.id='a11y-panel';pan.setAttribute('role','dialog');pan.setAttribute('aria-modal','false');pan.setAttribute('aria-labelledby','a11y-t');pan.hidden=true;
const status=document.createElement('div');status.className='a11y-status';status.setAttribute('aria-live','polite');
/* O botão fica no topo, ao lado do tema e da engrenagem. Sem topo (outras páginas), fica flutuando. */
const topo=document.querySelector('header.top'),tema=document.getElementById('tema');
if(topo){fab.classList.add('no-topo');topo.insertBefore(fab,tema||null)}
document.body.append(...(topo?[]:[fab]),pan,status);
// Faixa que aparece enquanto houver algum recurso ligado: deixa claro como voltar ao jeito normal.
const faixa=document.createElement('div');faixa.className='a11y-faixa';faixa.hidden=true;faixa.setAttribute('role','region');faixa.setAttribute('aria-label','Acessibilidade ligada');
faixa.innerHTML=`<span>${I('a11y')} Acessibilidade ligada</span><button type="button" data-normal>${I('reset')} Voltar ao normal</button>`;
faixa.querySelector('[data-normal]').onclick=()=>voltarNormal();
if(topo)topo.after(faixa);else document.body.prepend(faixa);

let mais=false;
function painel(){
  const tog=k=>`<button class="a-tog" data-a="${k}" aria-pressed="${!!A.f[k]}">${I(T[k].i)}<span>${T[k].t}</span><small>${T[k].d}</small></button>`;
  const step=(k,t,min,max,st,fmt)=>`<div class="a-row"><span id="l-${k}">${t}</span><div class="stepper" role="group" aria-labelledby="l-${k}"><button data-step="${k}" data-d="-${st}" aria-label="Diminuir ${t}">−</button><output>${fmt(A[k])}</output><button data-step="${k}" data-d="${st}" aria-label="Aumentar ${t}">+</button></div></div>`;
  pan.innerHTML=`<div class="a11y-head">${I('a11y')}<h2 id="a11y-t">Acessibilidade</h2><button data-areset aria-label="Voltar ao padrão" title="Voltar ao padrão">${I('reset')}</button><button data-aclose aria-label="Fechar acessibilidade">${I('x')}</button></div>
  <div class="a11y-body">
  <div class="a-first">
  <div class="a-row a-big-row"><span id="l-fs">${I('text')} Letra maior</span><div class="stepper" role="group" aria-labelledby="l-fs"><button data-step="fs" data-d="-0.1" aria-label="Letra menor">−</button><output>${Math.round(A.fs*100)}%</output><button data-step="fs" data-d="0.1" aria-label="Letra maior">+</button></div></div>
  <button class="a-main" data-ler>${I('vol')}<span>Ouvir a tela</span></button>
  <button class="a-main" data-contraste aria-pressed="${A.contraste==='high'}">${I('contrast')}<span>Mais contraste</span></button>
  <button class="a-tog a-lembrar" data-lembrar aria-pressed="${!!A.lembrar}">${I('pin')}<span>Manter ligado quando eu abrir de novo</span><small>${A.lembrar?'Ligado: o que você escolher aqui continua ligado da próxima vez.':'Desligado: toda vez que abrir, a Kunhã começa normal.'}</small></button>
  </div>
  <details class="a-more" ${mais?'open':''}><summary>Mais opções</summary>
  <p class="a11y-note">Atalho: Alt + A abre esta tela. O que você liga vale até fechar o app. Para continuar ligado da próxima vez, marque "Manter ligado quando eu abrir de novo".</p>
  <h3>Perfis prontos</h3><div class="prof">${Object.entries(PERFIS).map(([k,p])=>`<button class="a-tog" data-perfil="${k}" aria-pressed="${A.perfil===k}">${I(p.i)}<span>${p.t}</span></button>`).join('')}</div>
  <h3>Texto e leitura</h3>
  ${step('lh','Altura da linha',1.2,2.6,.2,v=>v.toFixed(1))}
  ${step('ls','Espaço entre letras',0,.3,.05,v=>Math.round(v*100)+'%')}
  ${step('ws','Espaço entre palavras',0,.5,.1,v=>Math.round(v*100)+'%')}
  <div class="prof" style="margin-top:10px">${['dys','legible','left','headings','guide','mask'].map(tog).join('')}</div>
  <h3>Visão e cores</h3>
  <div class="a-row"><span>Tema</span><div class="stepper"><button data-tema="light" aria-label="Tema claro">${I('sun')}</button><button data-tema="dark" aria-label="Tema escuro">${I('moon')}</button></div></div>
  <div class="prof" style="margin-top:8px">${tog('links')}${tog('cursor')}${tog('noimg')}</div>
  <div class="a-row"><span>Filtro de cor</span></div>
  <div class="prof">${[['','Nenhum'],['protan','Protanopia'],['deutan','Deuteranopia'],['tritan','Tritanopia'],['gray','Tons de cinza'],['invert','Inverter cores'],['sat-low','Cores suaves']].map(([v,t])=>`<button class="a-tog" style="min-height:0" data-filtro="${v}" aria-pressed="${A.filtro===v}">${I('palette')}<span>${t}</span></button>`).join('')}</div>
  <h3>Cegueira e leitores de tela</h3>
  <div class="prof">${tog('tts')}${tog('braille')}</div>
  <div class="a-row"><span>Velocidade da voz</span><div class="stepper"><button data-rate="-0.2" aria-label="Mais devagar">−</button><output id="rate-o">${(A.rate||1).toFixed(1)}x</output><button data-rate="0.2" aria-label="Mais rápido">+</button></div></div>
  <p class="a11y-note">A Kunhã funciona com TalkBack, VoiceOver e NVDA. Para usar uma linha braille, conecte-a ao leitor de tela do celular. A prévia em braille mostra o texto em braille na tela.</p>
  <h3>Surdez e deficiência auditiva</h3>
  <div class="prof">${tog('libras')}${tog('visual')}</div>
  <p class="a11y-note">O VLibras traduz o texto para Libras. É grátis e do Governo Federal. Toque na mão azul no canto e depois em um texto. Nada na Kunhã depende de som. O Ligue 180 também atende por WhatsApp, por escrito.</p>
  <h3>Autismo e TDAH</h3>
  <div class="prof">${tog('calm')}${tog('motion')}</div>
  <h3>Movimento das mãos</h3>
  <div class="prof">${tog('big')}${tog('dwell')}${tog('voice')}${tog('face')}</div>
  <p class="a11y-note"><b>Controle pela cabeça:</b> usa a câmera da frente. A imagem fica só no seu celular. Mova a cabeça para levar o círculo até o botão e abra a boca para clicar.</p>
  <p class="a11y-note"><b>Comandos de voz:</b> diga "início", "socorro", "me atacaram", "meus registros", "quem é ele", "estão me vigiando", "me proteger", "ajuda", "configurações", "descer", "subir", "voltar", "ouvir a tela", "parar", "letra maior", "letra menor", "clicar em" e o nome do botão, ou "sair rápido". Funciona no Chrome e no Edge.</p>
  </details>
  </div>${ativos()?`<button class="a-normal" data-areset>${I('reset')}<span>Voltar ao normal<small>Desliga tudo o que foi ligado aqui</small></span></button>`:''}`;
  pan.querySelector('.a-more').addEventListener('toggle',e=>{mais=e.target.open});
}
function abrir(v){pan.hidden=false;requestAnimationFrame(()=>pan.classList.toggle('open',v));fab.setAttribute('aria-expanded',v);if(v){painel();pan.querySelector('[data-aclose]').focus()}else{setTimeout(()=>{if(!pan.classList.contains('open'))pan.hidden=true},400);fab.focus()}}
fab.onclick=()=>abrir(!pan.classList.contains('open'));
addEventListener('keydown',e=>{if(e.altKey&&(e.key==='a'||e.key==='A')){e.preventDefault();abrir(!pan.classList.contains('open'))}if(e.key==='Escape'&&pan.classList.contains('open')){e.stopImmediatePropagation();abrir(false)}},true);

pan.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if('aclose' in d)return abrir(false);
  if('areset' in d)return voltarNormal();
  if('lembrar' in d){A.lembrar=!A.lembrar;anunciar(A.lembrar?'Vai continuar ligado da próxima vez.':'Da próxima vez, a Kunhã abre normal.')}
  if(d.a){A.f[d.a]?desligar(d.a):ligar(d.a);A.perfil=null}
  if(d.perfil){const p=PERFIS[d.perfil];Object.keys(A.f).forEach(k=>A.f[k]&&desligar(k));const keep={rate:A.rate};A=Object.assign(structuredClone(DEF),keep,structuredClone(p.set));A.f={};A.perfil=d.perfil;Object.keys(p.set.f||{}).forEach(ligar);anunciar('Perfil '+p.t+' ativado')}
  if(d.step){const lim={fs:[.8,2.2],lh:[1.2,2.6],ls:[0,.3],ws:[0,.5]}[d.step];A[d.step]=Math.min(lim[1],Math.max(lim[0],+(A[d.step]+ +d.d).toFixed(2)))}
  if('contraste' in d)A.contraste=A.contraste==='high'?'':'high';
  if(d.filtro!==undefined)A.filtro=d.filtro;
  if(d.tema)L.tema(d.tema);
  if(d.rate){A.rate=Math.min(2,Math.max(.6,+((A.rate||1)+ +d.rate).toFixed(1)))}
  if('ler' in d){abrir(false);lerPagina();return}
  aplicar();salvar();const st=pan.querySelector('.a11y-body').scrollTop;painel();pan.querySelector('.a11y-body').scrollTop=st;
  const same=pan.querySelector(Object.entries(d).map(([k,v])=>`[data-${k.replace(/[A-Z]/g,m=>'-'+m.toLowerCase())}="${v}"]`).join(''));same?.focus();
});

function ligar(k){A.f[k]=1;T[k].on?.()}
function desligar(k){delete A.f[k];T[k].off?.()}
function ativos(){return Object.keys(A.f).length+(A.fs!==1?1:0)+(A.lh!==DEF.lh?1:0)+(A.ls?1:0)+(A.ws?1:0)+(A.contraste?1:0)+(A.filtro?1:0)}
/* Voltar ao normal: desliga tudo, fecha a central e volta o app ao jeito de sempre. Se o Libras estava ligado, o app recarrega. */
function voltarNormal(){Object.keys(A.f).forEach(k=>A.f[k]&&desligar(k));const keep={rate:A.rate};A=Object.assign(structuredClone(DEF),keep);aplicar();salvar();try{speechSynthesis.cancel()}catch(e){}if(pan.classList.contains('open'))abrir(false);L.toast('Pronto: o app voltou ao normal.')}
function aplicar(){
  const st=H.style;st.setProperty('--fs',A.fs);H.classList.toggle('fs-grande',A.fs>=1.6);st.setProperty('--lh',A.lh);st.setProperty('--ls',A.ls+'em');st.setProperty('--ws',A.ws+'em');
  if(A.contraste)H.dataset.contrast=A.contraste;else delete H.dataset.contrast;
  for(const k in T)if(T[k].cls)H.classList.toggle(T[k].cls,!!A.f[k]);
  ['gray','invert','sat-low','protan','deutan','tritan'].forEach(f=>H.classList.toggle('a-'+f,A.filtro===f));
  if(A.f.dys&&!document.getElementById('font-dys')){const l=document.createElement('link');l.id='font-dys';l.rel='stylesheet';l.href='https://fonts.cdnfonts.com/css/opendyslexic';document.head.append(l)}
  const n=ativos();faixa.hidden=!n;
  fab.style.boxShadow=n?'0 0 0 3px var(--bg), 0 0 0 5px var(--a11y), 0 10px 26px -10px rgba(20,40,120,.65)':'';
  fab.setAttribute('aria-label',`Abrir central de acessibilidade${n?`, ${n} recurso(s) ativo(s)`:''}`);
  status.innerHTML=[A.f.voice&&`<span>${I('mic')} Ouvindo comandos</span>`,A.f.face&&`<span>${I('face')} Controle pela cabeça</span>`].filter(Boolean).join('');
}
function anunciar(m){L.toast(m);if(A.f.tts)falar(m)}

/* ---------- voz (síntese) ---------- */
let vozPt=null;const pegarVoz=()=>{const v=speechSynthesis.getVoices();vozPt=v.find(x=>x.lang==='pt-BR'&&/Google|Luciana|Francisca|Maria/i.test(x.name))||v.find(x=>x.lang==='pt-BR')||v.find(x=>x.lang.startsWith('pt'))};
if('speechSynthesis' in window){pegarVoz();speechSynthesis.onvoiceschanged=pegarVoz}
function falar(txt,el){if(!('speechSynthesis' in window)||!txt)return;speechSynthesis.cancel();
  const parts=txt.replace(/\s+/g,' ').match(/[^.!?;:]{1,220}[.!?;:]?/g)||[txt];
  document.querySelectorAll('.read-hl').forEach(x=>x.classList.remove('read-hl'));if(el)el.classList.add('read-hl');
  parts.forEach((p,i)=>{const u=new SpeechSynthesisUtterance(p);u.lang='pt-BR';if(vozPt)u.voice=vozPt;u.rate=A.rate||1;if(i===parts.length-1)u.onend=()=>el?.classList.remove('read-hl');speechSynthesis.speak(u)})}
L.falar=falar;
function lerPagina(b){if(b?.classList?.contains('on')){speechSynthesis.cancel();marcarOuvir(false);return}const v=$('#app .view')||$('#app');const c=v.cloneNode(true);c.querySelectorAll('.ouvir-row,[hidden],svg,.sr-skip,[data-nao-ler]').forEach(x=>x.remove());
  // leitura natural: cada título, item e botão vira uma frase com pausa
  c.querySelectorAll('h1,h2,h3,legend,summary,li,p,.label,.eyebrow,.acts b,.acts small,.ap-txt,button,a,.ap-big').forEach(x=>{const t=x.textContent.trim();if(t&&!/[.!?:;]$/.test(t))x.append('.');x.append(' ')});
  falar(c.textContent.replace(/\s+/g,' ').trim(),null);marcarOuvir(true)}
function marcarOuvir(on){document.querySelectorAll('[data-ouvir]').forEach(b=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.querySelector('span').textContent=on?'Parar de ouvir':'Ouvir esta tela'});if(on){const t=setInterval(()=>{if(!speechSynthesis.speaking&&!speechSynthesis.pending){clearInterval(t);marcarOuvir(false)}},500)}}
L.lerPagina=lerPagina;
const nomeAcessivel=el=>(el.getAttribute('aria-label')||el.innerText||el.value||el.placeholder||el.alt||'').trim();
document.addEventListener('focusin',e=>{if(A.f.tts){const el=e.target;let t=nomeAcessivel(el);if(el.labels?.[0])t=el.labels[0].innerText+'. '+t;if(t)falar(t.slice(0,300))}});
document.addEventListener('click',e=>{if(!A.f.tts)return;const el=e.target;if(el.closest('button,a,input,select,textarea,label,summary'))return;const bloco=el.closest('p,h1,h2,h3,li,dd,dt,.card,pre,small,b,span');if(bloco)falar(bloco.innerText.slice(0,1500),bloco)});

/* ---------- comandos de voz ---------- */
let rec=null,recOn=false;
function voz(on){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!on){recOn=false;try{rec?.stop()}catch(e){}aplicar();return}
  if(!SR){L.toast('Comandos de voz não são suportados neste navegador. Use o Chrome ou o Edge.');delete A.f.voice;salvar();setTimeout(painel,0);return}
  rec=new SR();rec.lang='pt-BR';rec.continuous=true;rec.interimResults=false;recOn=true;
  rec.onresult=e=>{const t=e.results[e.results.length-1][0].transcript.trim().toLowerCase();legenda('“'+t+'”');comando(t)};
  rec.onend=()=>{if(recOn)setTimeout(()=>{try{rec.start()}catch(e){}},300)};
  rec.onerror=e=>{if(e.error==='not-allowed'){recOn=false;delete A.f.voice;salvar();aplicar();L.toast('Permita o uso do microfone para os comandos de voz.')}};
  try{rec.start()}catch(e){}aplicar();
}
function legenda(t){let c=$('.voice-cap');if(!c){c=document.createElement('div');c.className='voice-cap';c.setAttribute('aria-live','polite');document.body.append(c)}c.textContent=t;clearTimeout(legenda.t);legenda.t=setTimeout(()=>c.remove(),2500)}
// Ordem importa: as frases mais específicas vêm antes. Inclui os nomes antigos para quem já se acostumou.
const ROTAS={'advogada':'ajuda','advogado':'ajuda','psicóloga':'ajuda','psicólogo':'ajuda','comunidade':'comunidade','conversar':'comunidade','é golpe':'confere','isso é golpe':'confere','conferir golpe':'confere','fique por dentro':'radar','radar':'radar','notícias':'radar','celular sem medo':'aprender','aprender':'aprender','aulas':'aprender','aula':'aprender','pessoas de confiança':'confianca','pessoa de confiança':'confianca','contatos':'confianca','pedir socorro':'sos','socorro':'sos','sos':'sos','perigo':'sos','início':'inicio','inicio':'inicio',
 'me atacaram':'agir','atacaram':'agir','atacada':'agir','agir':'agir',
 'meus registros':'casos','registros':'casos','casos':'casos',
 'antes do match':'match','golpe do amor':'match','match':'match','quem é ele':'match','quem e ele':'match','saber quem':'match','verificar':'match','confiar':'match',
 'vou me encontrar':'encontro','encontrar com ele':'encontro','encontro':'encontro','estou bem':'encontro',
 'estão me vigiando':'vigilancia','estao me vigiando':'vigilancia','vigiando':'vigilancia','vigiada':'vigilancia','vigilância':'vigilancia','programa espião':'vigilancia','espião':'vigilancia',
 'treino':'treino','golpe':'treino','me proteger':'protecao','proteger':'protecao','proteção':'protecao','blindagem':'protecao',
 'ajuda':'ajuda','configurações':'config','configuracoes':'config','configura':'config','ajustes':'config'};
function comando(t){
  if(/sa[ií]da r[aá]pida|sair r[aá]pido|^sair$/.test(t))return L.sair();
  if(/^(ler|leia)( a)? (p[aá]gina|tela)|ler tudo|ouvir( a| esta)? tela/.test(t))return lerPagina();
  if(/^parar|^pare|sil[eê]ncio/.test(t))return speechSynthesis.cancel();
  if(/desce|rolar para baixo|abaixo/.test(t))return scrollBy({top:innerHeight*.7,behavior:'smooth'});
  if(/sobe|subir|rolar para cima|acima/.test(t))return scrollBy({top:-innerHeight*.7,behavior:'smooth'});
  if(/^voltar/.test(t))return history.back();
  if(/aumentar (a )?letra|aumentar texto|letra maior/.test(t)){A.fs=Math.min(2.2,+(A.fs+.1).toFixed(2));aplicar();salvar();return}
  if(/diminuir (a )?letra|diminuir texto|letra menor/.test(t)){A.fs=Math.max(.8,+(A.fs-.1).toFixed(2));aplicar();salvar();return}
  if(/acessibilidade/.test(t))return abrir(true);
  if(/ligar (para )?(190|polícia)/.test(t))return location.href='tel:190';
  if(/ligar (para )?180/.test(t))return location.href='tel:180';
  const m=t.match(/^(clicar|clique|tocar|toque|abrir|selecionar)( em| no| na)? (.+)/);
  if(m){const alvo=norm(m[3]);const els=[...document.querySelectorAll('button,a,summary,label.opt,[role=button]')].filter(e=>e.offsetParent!==null);
    const el=els.find(e=>norm(nomeAcessivel(e))===alvo)||els.find(e=>norm(nomeAcessivel(e)).includes(alvo));
    if(el){el.focus();el.click();return}legenda('Não encontrei "'+m[3]+'"');return}
  for(const k in ROTAS)if(t.includes(k))return L.ir(ROTAS[k]);
  legenda('Comando não reconhecido');
}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^\w\s]/g,'').replace(/\s+/g,' ').trim();

/* ---------- VLibras ----------
   O plugin novo (vlibras.gov.br, 7.x) cria #vlibras-access-wrapper (a mão azul) e #vlibras-app-root (o avatar),
   e guarda em localStorage['@vlibras-widget'] se a janela estava aberta, para reabrir sozinha.
   Com a janela aberta, ele toma todo toque em texto para traduzir e cancela a ação normal.
   Por isso: a Kunhã sempre começa com o avatar fechado; o topo, o menu, o Sair rápido e a central de
   acessibilidade continuam funcionando com o tradutor aberto; e desligar remove tudo de verdade. */
const VL_KEY='@vlibras-widget';
function vlFechadoNoInicio(){try{const v=JSON.parse(localStorage.getItem(VL_KEY)||'null');if(v&&v.state&&v.state.isOpen){v.state.isOpen=false;localStorage.setItem(VL_KEY,JSON.stringify(v))}}catch(e){try{localStorage.removeItem(VL_KEY)}catch(_){}}}
const VL_LIVRE='header.top, #nav, #sair, .a11y-panel, .a11y-fab, .toast';
// o VLibras ignora cliques marcados com __vlibrasSyntheticClick; marcamos antes dele (window vem antes de body)
addEventListener('click',e=>{if(A.f.libras&&e.target.closest?.(VL_LIVRE))e.__vlibrasSyntheticClick=true},true);
function vlibras(on){
  const elems=()=>document.querySelectorAll('#vlibras-access-wrapper, #vlibras-app-root, [vw], script[src*="vlibras"]');
  if(!on){
    if(!window.VLibras)return;
    try{localStorage.removeItem(VL_KEY)}catch(e){}
    elems().forEach(e=>e.remove());
    // o plugin deixa escutas presas na página: recarrega depois de salvar a escolha
    setTimeout(()=>location.reload(),60);return}
  const mao=document.getElementById('vlibras-access-wrapper');
  if(mao){mao.style.display='';return}
  vlFechadoNoInicio();
  const s=document.createElement('script');s.src='https://vlibras.gov.br/app/vlibras-plugin.js';
  s.onload=()=>{try{new window.VLibras.Widget('https://vlibras.gov.br/app');L.toast('Libras ligado: toque na mão azul. Para fechar o avatar, toque no X dele.')}catch(e){L.toast('Não foi possível iniciar o VLibras.')}};
  s.onerror=()=>L.toast('VLibras precisa de internet para carregar.');document.body.append(s);
}

/* ---------- alertas visuais ---------- */
document.addEventListener('lumina:alert',()=>{{const f=document.createElement('div');f.className='flash';document.body.append(f);setTimeout(()=>f.remove(),3200)}if(A.f.tts)falar('Atenção. O tempo para avisar que está bem acabou. Está tudo bem?')});

/* ---------- braille (Grau 1, português) ---------- */
const BR={a:'⠁',b:'⠃',c:'⠉',d:'⠙',e:'⠑',f:'⠋',g:'⠛',h:'⠓',i:'⠊',j:'⠚',k:'⠅',l:'⠇',m:'⠍',n:'⠝',o:'⠕',p:'⠏',q:'⠟',r:'⠗',s:'⠎',t:'⠞',u:'⠥',v:'⠧',w:'⠺',x:'⠭',y:'⠽',z:'⠵',
 'á':'⠷','é':'⠿','í':'⠌','ó':'⠬','ú':'⠾','à':'⠫','â':'⠡','ê':'⠣','ô':'⠹','ã':'⠜','õ':'⠪','ç':'⠯','ü':'⠳',
 ',':'⠂',';':'⠆',':':'⠒','.':'⠄','?':'⠢','!':'⠖','-':'⠤','(':'⠣⠄',')':'⠠⠜','"':'⠦','/':'⠠⠂',' ':' ','@':'⠜','\n':' '};
const DIG={'1':'⠁','2':'⠃','3':'⠉','4':'⠙','5':'⠑','6':'⠋','7':'⠛','8':'⠓','9':'⠊','0':'⠚'};
function paraBraille(s){let o='',num=false;for(const ch of s){if(DIG[ch]){if(!num){o+='⠼';num=true}o+=DIG[ch];continue}if(num&&(ch===','||ch==='.')){o+=ch===','?'⠂':'⠄';continue}num=false;const lo=ch.toLowerCase();if(lo!==ch&&BR[lo])o+='⠨';o+=BR[lo]??''}return o}
L.braille=paraBraille;
let bar=null;
function braille(on){H.classList.toggle('a-braille-on',on);if(!on){bar?.remove();bar=null;return}bar=document.createElement('div');bar.className='braille-bar';bar.setAttribute('aria-hidden','true');bar.innerHTML='<div class="tx">Toque ou foque um texto para ver em braille</div><div class="bt"></div>';document.body.append(bar)}
function mostrarBraille(el){if(!bar||!el||pan.contains(el))return;const t=nomeAcessivel(el).slice(0,140);if(!t)return;bar.querySelector('.tx').textContent=t;bar.querySelector('.bt').textContent=paraBraille(t)}
document.addEventListener('focusin',e=>A.f.braille&&mostrarBraille(e.target));
document.addEventListener('mouseover',e=>{if(!A.f.braille)return;const el=e.target.closest('button,a,p,h1,h2,h3,li,label,b,small,dd');if(el)mostrarBraille(el)});

/* ---------- guia e máscara ---------- */
let guiaEl=null,mT=null,mB=null,ptrY=innerHeight/2,ptrX=innerWidth/2;
function guia(on){if(on&&!guiaEl){guiaEl=document.createElement('div');guiaEl.className='guide';document.body.append(guiaEl);moverLeitura()}if(!on){guiaEl?.remove();guiaEl=null}}
function mascara(on){if(on&&!mT){mT=document.createElement('div');mT.className='mask-t';mB=document.createElement('div');mB.className='mask-b';document.body.append(mT,mB);moverLeitura()}if(!on){mT?.remove();mB?.remove();mT=mB=null}}
function moverLeitura(){if(guiaEl)guiaEl.style.top=ptrY+'px';if(mT){mT.style.height=Math.max(0,ptrY-50)+'px';mB.style.height=Math.max(0,innerHeight-ptrY-50)+'px'}}
addEventListener('pointermove',e=>{ptrX=e.clientX;ptrY=e.clientY;moverLeitura();if(A.f.dwell&&!faceOn)dwellAt(ptrX,ptrY)},{passive:true});
addEventListener('touchmove',e=>{ptrY=e.touches[0].clientY;moverLeitura()},{passive:true});

/* ---------- clique por permanência ---------- */
let dwEl=null,dwT0=0,dwRing=null,dwRaf=null;const DW_MS=1300;
function dwell(on){if(!on){dwRing?.remove();dwRing=null;dwEl=null;cancelAnimationFrame(dwRaf)}}
function alvoEm(x,y){const el=document.elementFromPoint(x,y);return el?.closest('button,a,summary,label,input,select,textarea,[role=button]')}
function dwellAt(x,y){const el=alvoEm(x,y);
  if(el!==dwEl){dwEl=el;dwT0=performance.now();if(dwEl&&dwEl._dwelled){dwEl=null}}
  if(!dwEl){dwRing?.remove();dwRing=null;return}
  if(!dwRing){dwRing=document.createElement('div');dwRing.className='dwell';document.body.append(dwRing)}
  dwRing.style.left=x+'px';dwRing.style.top=y+'px';
  cancelAnimationFrame(dwRaf);const loop=()=>{if(!dwEl||!dwRing)return;const p=Math.min(100,(performance.now()-dwT0)/DW_MS*100);dwRing.style.setProperty('--d',p);
    if(p>=100){const el=dwEl;clicar(el);el._dwelled=true;setTimeout(()=>el._dwelled=false,1500);dwEl=null;dwRing.remove();dwRing=null;return}dwRaf=requestAnimationFrame(loop)};dwRaf=requestAnimationFrame(loop);
}
function clicar(el){if(!el)return;if(/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)&&!/checkbox|radio|submit|file/.test(el.type)){el.focus();return}el.focus?.();el.click()}

/* ---------- controle pela cabeça (MediaPipe Face Landmarker, local) ---------- */
let faceOn=false,video=null,landmarker=null,raf=null,cur=null,box=null,stream=null,base=null,sx=innerWidth/2,sy=innerHeight/2,boca=false,lastClick=0;
async function face(on){
  if(!on){faceOn=false;cancelAnimationFrame(raf);stream?.getTracks().forEach(t=>t.stop());box?.remove();cur?.remove();box=cur=null;aplicar();return}
  if(!navigator.mediaDevices?.getUserMedia){L.toast('Este navegador não permite usar a câmera.');delete A.f.face;salvar();return}
  box=document.createElement('div');box.id='face-box';box.innerHTML='<video id="face-video" playsinline muted></video><div>Carregando… <button style="float:right;background:#3b82f6;border:0;color:#fff;border-radius:6px;padding:2px 6px" id="face-cal">Centralizar</button></div>';document.body.append(box);
  cur=document.createElement('div');cur.className='vcursor';document.body.append(cur);
  box.querySelector('#face-cal').onclick=()=>{base=null;L.toast('Olhe para o centro da tela')};
  try{
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:320,height:240}});
    video=box.querySelector('video');video.srcObject=stream;await video.play();
    if(!landmarker){
      const v=await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs');
      const fs=await v.FilesetResolver.forVisionTasks('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm');
      landmarker=await v.FaceLandmarker.createFromOptions(fs,{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',delegate:'GPU'},runningMode:'VIDEO',numFaces:1,outputFaceBlendshapes:true});
    }
    box.querySelector('div').firstChild.textContent='Abra a boca para clicar ';faceOn=true;base=null;aplicar();loopFace();
  }catch(e){console.warn(e);L.toast(e.name==='NotAllowedError'?'Permita o uso da câmera para o controle pela cabeça.':'Não foi possível iniciar o controle pela cabeça (precisa de internet no primeiro uso).');face(false);delete A.f.face;salvar();aplicar()}
}
function loopFace(){if(!faceOn)return;
  if(video.readyState>=2){const r=landmarker.detectForVideo(video,performance.now());const lm=r.faceLandmarks?.[0];
    if(lm){const n=lm[1];if(!base)base={x:n.x,y:n.y};
      const g=Math.max(innerWidth,innerHeight)*4.2;
      const tx=innerWidth/2-(n.x-base.x)*g, ty=innerHeight/2+(n.y-base.y)*g*1.15;
      sx+=(Math.min(innerWidth-4,Math.max(4,tx))-sx)*.28;sy+=(Math.min(innerHeight-4,Math.max(4,ty))-sy)*.28;
      cur.style.left=sx+'px';cur.style.top=sy+'px';ptrX=sx;ptrY=sy;moverLeitura();
      if(sy<70)scrollBy(0,-14);else if(sy>innerHeight-70)scrollBy(0,14);
      const bs=r.faceBlendshapes?.[0]?.categories||[];const jaw=bs.find(c=>c.categoryName==='jawOpen')?.score||0;
      if(jaw>.45&&!boca&&performance.now()-lastClick>700){boca=true;lastClick=performance.now();cur.classList.add('click');setTimeout(()=>cur?.classList.remove('click'),200);const el=alvoEm(sx,sy);clicar(el)}
      if(jaw<.2)boca=false;
      if(A.f.dwell)dwellAt(sx,sy);
    }}
  raf=requestAnimationFrame(loopFace);
}

/* ---------- reaplicar após cada tela ---------- */
document.addEventListener('lumina:render',()=>{if(A.f.braille&&bar)bar.querySelector('.bt').textContent=''});

/* iniciar: recursos que não exigem gesto do usuário são reativados; câmera e microfone pedem novo toque */
aplicar();
for(const k of Object.keys(A.f)){if(k==='face'||k==='voice'){delete A.f[k];continue}T[k]?.on?.()}
salvar();
})();
