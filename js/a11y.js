'use strict';
/* Lumina — Central de Acessibilidade
   Recursos: perfis, tamanho de texto, espaçamentos, fonte para dislexia, contraste, filtros de daltonismo,
   modo calmo (autismo/TDAH), leitura em voz alta, comandos de voz, Libras (VLibras), prévia braille,
   guia e máscara de leitura, cursor grande, clique por permanência, controle pela cabeça (câmera). */
(()=>{
const $=s=>document.querySelector(s);const ic=L.ic;const H=document.documentElement;
const DEF={fs:1,lh:1.6,ls:0,ws:0,contraste:'',filtro:'',f:{}};
let A=structuredClone(DEF);try{A=Object.assign(A,JSON.parse(localStorage.getItem('lumina.a11y')||'{}'))}catch(e){}
const salvar=()=>{try{localStorage.setItem('lumina.a11y',JSON.stringify(A))}catch(e){}};

const PI={
 a11y:'<circle cx="12" cy="4.5" r="2"/><path d="M5 8.5l7 1.5 7-1.5M12 10v5m0 0-3 6m3-6 3 6"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',
 eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12"/><circle cx="12" cy="12" r="3"/>',
 text:'<path d="M4 7V5h16v2M9 19h6M12 5v14"/>',
 ear:'<path d="M6 9a6 6 0 0 1 12 0c0 4-4 5-4 9a3 3 0 0 1-6 0M10 9a2 2 0 1 1 4 0"/>',
 hand:'<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6m0-1V3.5a1.5 1.5 0 0 1 3 0V11m0-6a1.5 1.5 0 0 1 3 0v8m0-4a1.5 1.5 0 0 1 3 0v5a7 7 0 0 1-7 7h-1a7 7 0 0 1-5.6-2.8L3 14.5a1.5 1.5 0 0 1 2.3-1.9L8 15"/>',
 brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
 vol:'<path d="M11 5 6 9H3v6h3l5 4zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 face:'<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/><path d="M8.5 15a4 4 0 0 0 7 0"/>',
 braille:'<circle cx="8" cy="5" r="1.6" fill="currentColor"/><circle cx="8" cy="12" r="1.6" fill="currentColor"/><circle cx="16" cy="5" r="1.6" fill="currentColor"/><circle cx="16" cy="19" r="1.6" fill="currentColor"/><circle cx="8" cy="19" r="1.6"/><circle cx="16" cy="12" r="1.6"/>',
 libras:'<path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V10m0-5.5a1.5 1.5 0 0 1 3 0V10m0-3.5a1.5 1.5 0 0 1 3 0V13a7 7 0 0 1-7 7 6 6 0 0 1-5-3l-2-4a1.5 1.5 0 0 1 2.6-1.5L7 14"/><path d="M19 3c1 1 1.5 2 1.5 3.5M21.5 1.5c1.5 1.5 2 3 2 5"/>',
 contrast:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18" fill="currentColor"/>',
 link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
 cursor:'<path d="M4 2l16 9-7 2-3 7z"/>',
 ruler:'<path d="M2 10h20v4H2zM6 10v2M10 10v3M14 10v2M18 10v3"/>',
 mask:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 10h20M2 14h20"/>',
 pause:'<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
 img:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="m3 3 18 18"/>',
 big:'<rect x="3" y="7" width="18" height="10" rx="3"/><path d="M8 12h8"/>',
 timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
 flash:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
 head:'<path d="M3 12h4M17 12h4M12 3v4M12 17v4"/><circle cx="12" cy="12" r="3"/>',
 reset:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>',
 palette:'<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.3" fill="currentColor"/><circle cx="12" cy="7" r="1.3" fill="currentColor"/><circle cx="16" cy="10" r="1.3" fill="currentColor"/><path d="M12 21a2 2 0 0 1 0-4h2a3 3 0 0 0 3-3"/>',
 align:'<path d="M4 6h16M4 10h10M4 14h16M4 18h10"/>',
 h:'<path d="M6 4v16M18 4v16M6 12h12"/>'
};
const I=(n)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PI[n]||''}</svg>`;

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
  tdah:{t:'TDAH',i:'brain',set:{f:{calm:1,mask:1,motion:1}}},
  surdez:{t:'Surdez',i:'ear',set:{f:{libras:1,visual:1}}},
  motora:{t:'Mobilidade nas mãos',i:'hand',set:{f:{big:1,dwell:1,voice:1}}},
  epilepsia:{t:'Epilepsia',i:'pause',set:{filtro:'sat-low',f:{motion:1,noimg:1}}},
  idosa:{t:'Pessoa idosa',i:'eye',set:{fs:1.25,lh:1.8,f:{big:1,legible:1,links:1}}}
};

/* ---------- interface ---------- */
const fab=document.createElement('button');fab.className='a11y-fab';fab.setAttribute('aria-label','Abrir central de acessibilidade');fab.setAttribute('aria-expanded','false');fab.setAttribute('aria-controls','a11y-panel');fab.innerHTML=I('a11y');
const pan=document.createElement('aside');pan.className='a11y-panel';pan.id='a11y-panel';pan.setAttribute('role','dialog');pan.setAttribute('aria-modal','false');pan.setAttribute('aria-labelledby','a11y-t');pan.hidden=true;
const status=document.createElement('div');status.className='a11y-status';status.setAttribute('aria-live','polite');
document.body.append(fab,pan,status);

function painel(){
  const tog=k=>`<button class="a-tog" data-a="${k}" aria-pressed="${!!A.f[k]}">${I(T[k].i)}<span>${T[k].t}</span><small>${T[k].d}</small></button>`;
  const step=(k,t,min,max,st,fmt)=>`<div class="a-row"><span id="l-${k}">${t}</span><div class="stepper" role="group" aria-labelledby="l-${k}"><button data-step="${k}" data-d="-${st}" aria-label="Diminuir ${t}">−</button><output>${fmt(A[k])}</output><button data-step="${k}" data-d="${st}" aria-label="Aumentar ${t}">+</button></div></div>`;
  pan.innerHTML=`<div class="a11y-head">${I('a11y')}<h2 id="a11y-t">Acessibilidade</h2><button data-areset aria-label="Restaurar padrão" title="Restaurar padrão">${I('reset')}</button><button data-aclose aria-label="Fechar central de acessibilidade">${I('x')}</button></div>
  <div class="a11y-body">
  <p class="a11y-note">Atalho: Alt + A abre esta central. As escolhas ficam salvas neste aparelho.</p>
  <h3>Perfis rápidos</h3><div class="prof">${Object.entries(PERFIS).map(([k,p])=>`<button class="a-tog" data-perfil="${k}" aria-pressed="${A.perfil===k}">${I(p.i)}<span>${p.t}</span></button>`).join('')}</div>
  <h3>Texto e leitura</h3>
  ${step('fs','Tamanho do texto',.8,2.2,.1,v=>Math.round(v*100)+'%')}
  ${step('lh','Altura da linha',1.2,2.6,.2,v=>v.toFixed(1))}
  ${step('ls','Espaço entre letras',0,.3,.05,v=>Math.round(v*100)+'%')}
  ${step('ws','Espaço entre palavras',0,.5,.1,v=>Math.round(v*100)+'%')}
  <div class="prof" style="margin-top:10px">${['dys','legible','left','headings','guide','mask'].map(tog).join('')}</div>
  <h3>Visão e cores</h3>
  <div class="a-row"><span>Tema</span><div class="stepper"><button data-tema="light" aria-label="Tema claro">☀</button><button data-tema="dark" aria-label="Tema escuro">☾</button></div></div>
  <div class="prof" style="margin-top:8px">
   <button class="a-tog" data-contraste aria-pressed="${A.contraste==='high'}">${I('contrast')}<span>Alto contraste</span><small>Preto, branco e amarelo</small></button>
   ${tog('links')}${tog('cursor')}${tog('noimg')}</div>
  <div class="a-row"><span>Filtro de cor</span></div>
  <div class="prof">${[['','Nenhum'],['protan','Protanopia'],['deutan','Deuteranopia'],['tritan','Tritanopia'],['gray','Tons de cinza'],['invert','Inverter cores'],['sat-low','Cores suaves']].map(([v,t])=>`<button class="a-tog" style="min-height:0" data-filtro="${v}" aria-pressed="${A.filtro===v}">${I('palette')}<span>${t}</span></button>`).join('')}</div>
  <h3>Cegueira e leitores de tela</h3>
  <div class="prof">${tog('tts')}${tog('braille')}</div>
  <button class="btn" data-ler style="margin-top:10px">${I('vol')} Ler esta página em voz alta</button>
  <div class="a-row"><span>Velocidade da voz</span><div class="stepper"><button data-rate="-0.2" aria-label="Mais devagar">−</button><output id="rate-o">${(A.rate||1).toFixed(1)}x</output><button data-rate="0.2" aria-label="Mais rápido">+</button></div></div>
  <p class="a11y-note">A Lumina é compatível com TalkBack, VoiceOver e NVDA. Para usar uma linha braille física, conecte-a ao leitor de tela do aparelho: o navegador não acessa a linha braille diretamente, o leitor de tela faz isso. A prévia em braille mostra o texto em braille na tela (Grau 1, português).</p>
  <h3>Surdez e deficiência auditiva</h3>
  <div class="prof">${tog('libras')}${tog('visual')}</div>
  <p class="a11y-note">O VLibras é a tradução oficial e gratuita do Governo Federal para Libras. Toque na mão azul que aparece no canto e depois em um texto. Nenhum conteúdo da Lumina depende de áudio. O Ligue 180 também atende por WhatsApp, por escrito.</p>
  <h3>Neurodivergência (autismo, TDAH)</h3>
  <div class="prof">${tog('calm')}${tog('motion')}</div>
  <h3>Mobilidade e coordenação motora</h3>
  <div class="prof">${tog('big')}${tog('dwell')}${tog('voice')}${tog('face')}</div>
  <p class="a11y-note"><b>Controle pela cabeça:</b> usa a câmera frontal. A imagem é processada só no seu aparelho e nunca é enviada nem gravada. Mova a cabeça para levar o círculo amarelo até o botão e abra a boca para clicar (ou espere, se o clique por permanência estiver ligado). Encoste o círculo na borda de cima ou de baixo para rolar a página.</p>
  <p class="a11y-note"><b>Comandos de voz:</b> diga "início", "agir agora", "meus casos", "verificar", "vigilância", "proteção", "ajuda", "ajustes", "descer", "subir", "voltar", "ler página", "parar", "aumentar letra", "diminuir letra", "clicar em" + o nome do botão, ou "saída rápida". Funciona no Chrome e no Edge.</p>
  </div>`;
}
function abrir(v){pan.hidden=false;requestAnimationFrame(()=>pan.classList.toggle('open',v));fab.setAttribute('aria-expanded',v);if(v){painel();pan.querySelector('[data-aclose]').focus()}else{setTimeout(()=>{if(!pan.classList.contains('open'))pan.hidden=true},400);fab.focus()}}
fab.onclick=()=>abrir(!pan.classList.contains('open'));
addEventListener('keydown',e=>{if(e.altKey&&(e.key==='a'||e.key==='A')){e.preventDefault();abrir(!pan.classList.contains('open'))}if(e.key==='Escape'&&pan.classList.contains('open')){e.stopImmediatePropagation();abrir(false)}},true);

pan.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if('aclose' in d)return abrir(false);
  if('areset' in d){Object.keys(A.f).forEach(k=>A.f[k]&&desligar(k));A=structuredClone(DEF);aplicar();salvar();painel();anunciar('Padrão restaurado');return}
  if(d.a){A.f[d.a]?desligar(d.a):ligar(d.a);A.perfil=null}
  if(d.perfil){const p=PERFIS[d.perfil];Object.keys(A.f).forEach(k=>A.f[k]&&desligar(k));const keep={rate:A.rate};A=Object.assign(structuredClone(DEF),keep,structuredClone(p.set));A.f={};A.perfil=d.perfil;Object.keys(p.set.f||{}).forEach(ligar);anunciar('Perfil '+p.t+' ativado')}
  if(d.step){const lim={fs:[.8,2.2],lh:[1.2,2.6],ls:[0,.3],ws:[0,.5]}[d.step];A[d.step]=Math.min(lim[1],Math.max(lim[0],+(A[d.step]+ +d.d).toFixed(2)))}
  if('contraste' in d)A.contraste=A.contraste==='high'?'':'high';
  if(d.filtro!==undefined)A.filtro=d.filtro;
  if(d.tema)L.tema(d.tema);
  if(d.rate){A.rate=Math.min(2,Math.max(.6,+((A.rate||1)+ +d.rate).toFixed(1)))}
  if('ler' in d){lerPagina();return}
  aplicar();salvar();const st=pan.querySelector('.a11y-body').scrollTop;painel();pan.querySelector('.a11y-body').scrollTop=st;
  const same=pan.querySelector(Object.entries(d).map(([k,v])=>`[data-${k.replace(/[A-Z]/g,m=>'-'+m.toLowerCase())}="${v}"]`).join(''));same?.focus();
});

function ligar(k){A.f[k]=1;T[k].on?.()}
function desligar(k){delete A.f[k];T[k].off?.()}
function aplicar(){
  const st=H.style;st.setProperty('--fs',A.fs);st.setProperty('--lh',A.lh);st.setProperty('--ls',A.ls+'em');st.setProperty('--ws',A.ws+'em');
  if(A.contraste)H.dataset.contrast=A.contraste;else delete H.dataset.contrast;
  for(const k in T)if(T[k].cls)H.classList.toggle(T[k].cls,!!A.f[k]);
  ['gray','invert','sat-low','protan','deutan','tritan'].forEach(f=>H.classList.toggle('a-'+f,A.filtro===f));
  if(A.f.dys&&!document.getElementById('font-dys')){const l=document.createElement('link');l.id='font-dys';l.rel='stylesheet';l.href='https://fonts.cdnfonts.com/css/opendyslexic';document.head.append(l)}
  const ativos=Object.keys(A.f).length+(A.fs!==1?1:0)+(A.contraste?1:0)+(A.filtro?1:0);
  fab.style.boxShadow=ativos?'0 0 0 4px #fbbf24, 0 14px 30px -8px rgba(29,78,216,.7)':'';
  fab.setAttribute('aria-label',`Abrir central de acessibilidade${ativos?`, ${ativos} recurso(s) ativo(s)`:''}`);
  status.innerHTML=[A.f.voice&&'<span>🎙 Ouvindo comandos</span>',A.f.face&&'<span>🙂 Controle pela cabeça</span>'].filter(Boolean).join('');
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
function lerPagina(){const m=$('#app');falar(m.innerText,null)}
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
const ROTAS={'início':'inicio','inicio':'inicio','agir':'agir','atacada':'agir','casos':'casos','verificar':'verificar','confiar':'verificar','vigilância':'vigilancia','vigiada':'vigilancia','proteção':'protecao','blindagem':'protecao','treino':'treino','encontro':'encontro','ajuda':'ajuda','ajustes':'config','configura':'config'};
function comando(t){
  if(/sa[ií]da r[aá]pida|^sair$|socorro sair/.test(t))return L.sair();
  if(/^(ler|leia)( a)? p[aá]gina|ler tudo/.test(t))return lerPagina();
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

/* ---------- VLibras ---------- */
function vlibras(on){
  let w=document.querySelector('[vw]');
  if(!on){if(w)w.style.display='none';return}
  if(w){w.style.display='';return}
  w=document.createElement('div');w.setAttribute('vw','');w.className='enabled';w.innerHTML='<div vw-access-button class="active"></div><div vw-plugin-wrapper><div class="vw-plugin-top-wrapper"></div></div>';document.body.append(w);
  const s=document.createElement('script');s.src='https://vlibras.gov.br/app/vlibras-plugin.js';
  s.onload=()=>{try{new window.VLibras.Widget('https://vlibras.gov.br/app');if(document.readyState==='complete'&&typeof window.onload==='function')window.onload();L.toast('VLibras pronto: toque na mão azul.')}catch(e){L.toast('Não foi possível iniciar o VLibras.')}};
  s.onerror=()=>L.toast('VLibras precisa de internet para carregar.');document.body.append(s);
}

/* ---------- alertas visuais ---------- */
document.addEventListener('lumina:alert',()=>{{const f=document.createElement('div');f.className='flash';document.body.append(f);setTimeout(()=>f.remove(),3200)}if(A.f.tts)falar('Atenção. O tempo do check-in acabou. Está tudo bem?')});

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
