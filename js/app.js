'use strict';
/* Kunhã — núcleo: estado, armazenamento cifrado, rotas e módulos */
(()=>{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dt=t=>t?new Date(t).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}):'-';
const local=t=>{const d=new Date(t-new Date(t).getTimezoneOffset()*6e4);return d.toISOString().slice(0,16)};
const enc=encodeURIComponent;
const ext=(href,txt,cls='btn sec')=>`<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${txt} ${ic('ext')}</a>`;

/* ---------- ícones ---------- */
/* Ícones: Lucide (lucide.dev), licença ISC. Traço 1,5 px em grade de 24 px. */
const P={
 home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 bolt:'<path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"/>',
 folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
 search:'<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
 radar:'<path d="M19.07 4.93A10 10 0 0 0 6.99 3.34"/><path d="M4 6h.01"/><path d="M2.29 9.62a10 10 0 1 0 19.02-1.27"/><path d="M16.24 7.76a6 6 0 1 0-8.01 8.91"/><path d="M12 18h.01"/><path d="M17.99 11.66a6 6 0 0 1-2.22 5.01"/><circle cx="12" cy="12" r="2"/><path d="m13.41 10.59 5.66-5.66"/>',
 shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
 life:'<circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/><circle cx="12" cy="12" r="4"/>',
 phone:'<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
 exit:'<path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
 moon:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
 heart:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',
 lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
 file:'<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
 clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
 copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
 down:'<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
 trash:'<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
 ext:'<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
 users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
 building:'<path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/>',
 id:'<path d="M13 19a4 4 0 0 0-8 0"/><path d="M16 10h2"/><path d="M16 14h2"/><circle cx="9" cy="12" r="3"/><rect x="2" y="5" width="20" height="14" rx="2"/>',
 image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
 ring:'<path d="M10.5 3 8 9l4 13 4-13-2.5-6"/><path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"/><path d="M2 9h20"/>',
 gavel:'<path d="m14 13-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381"/><path d="m16 16 6-6"/><path d="m21.5 10.5-8-8"/><path d="m8 8 6-6"/><path d="m8.5 7.5 8 8"/>',
 map:'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
 gear:'<path d="M14 17H5"/><path d="M19 7h-9"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
 grid:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
 brain:'<path d="M12 18V5"/><path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"/><path d="M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294"/><path d="M17.996 5.125a4 4 0 0 1 2.526 5.77"/><path d="M18 18a4 4 0 0 0 2-7.465"/><path d="M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517"/><path d="M6 18a4 4 0 0 1-2-7.465"/><path d="M6.004 5.125a4 4 0 0 0-2.526 5.77"/>',
 check:'<path d="M20 6 9 17l-5-5"/>',
 plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',
 chat:'<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
 wifi:'<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
 print:'<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
 arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
 chev:'<path d="m9 18 6-6-6-6"/>',
 alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
 x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
 left:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>'
};
const ic=(n,c='')=>`<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n]||''}</svg>`;
L.ic=ic;

/* ---------- estado e armazenamento ---------- */
const BASE={casos:[],check:[],guardar:false,pin:false,vig:{r:{},itens:{},ultimo:null},saida:'tempo',proxy:'',contato:{nome:'',tel:''},golpes:{}};
let S=structuredClone(BASE), KEY=null, locked=false, F={}, passo=1, consent=false, checkin=null, deferredInstall=null;
const b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))), unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function derive(pin,salt){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:250000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
let SALT=null;
async function salvar(){
  try{
    if(!S.guardar){localStorage.removeItem('lumina');localStorage.removeItem('lumina.enc');return}
    if(S.pin&&KEY){const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},KEY,new TextEncoder().encode(JSON.stringify(S)));
      localStorage.setItem('lumina.enc',JSON.stringify({s:b64(SALT),i:b64(iv),c:b64(ct)}));localStorage.removeItem('lumina')}
    else{localStorage.setItem('lumina',JSON.stringify(S));localStorage.removeItem('lumina.enc')}
  }catch(e){console.warn(e)}
}
async function desbloquear(pin){
  const o=JSON.parse(localStorage.getItem('lumina.enc'));SALT=unb64(o.s);const k=await derive(pin,SALT);
  const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(o.i)},k,unb64(o.c));
  S=Object.assign(structuredClone(BASE),JSON.parse(new TextDecoder().decode(pt)));KEY=k;locked=false;
}
async function definirPin(pin){SALT=crypto.getRandomValues(new Uint8Array(16));KEY=await derive(pin,SALT);S.pin=true;S.guardar=true;await salvar()}
try{
  if(localStorage.getItem('lumina.enc'))locked=true;
  else{const s=localStorage.getItem('lumina');if(s)S=Object.assign(structuredClone(BASE),JSON.parse(s))}
}catch(e){}

async function sha(buf){try{const h=await crypto.subtle.digest('SHA-256',buf);return [...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('')}catch(e){return 'indisponível neste navegador'}}
function toast(m,ms=2600){const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),ms)}
L.toast=toast;
async function copiar(txt,b){try{await navigator.clipboard.writeText(txt);toast('Copiado');if(b)b.innerHTML=ic('check')+' Copiado'}catch(e){toast('Não foi possível copiar. Selecione o texto e copie manualmente.')}}
function baixar(nome,data){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/plain;charset=utf-8'}));a.download=nome;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}

/* ---------- rotas ---------- */
const NAV=[['inicio','Início','home'],['agir','Agir agora','bolt'],['casos','Meus casos','folder'],['verificar','Verificar','search'],['vigilancia','Vigilância','radar'],['protecao','Proteção','shield'],['ajuda','Ajuda','life'],['config','Ajustes','gear']];
const MOBILE=['inicio','casos','verificar','vigilancia','ajuda'];
let rota='inicio',arg='';
function lerRota(){const h=location.hash.replace(/^#\/?/,'').split('/');rota=h[0]||'inicio';arg=decodeURIComponent(h[1]||'');if(!V[rota])rota='inicio'}
function ir(r){if(location.hash==='#/'+r)render();else location.hash='#/'+r}
L.ir=ir;
function navHTML(){
  return `<a class="brand nav-brand" href="#/inicio" aria-label="Kunhã, início"><span class="word">Kunh<em>ã</em></span><span class="mark" aria-hidden="true"></span></a>`+NAV.map(([k,t,i])=>{
    const on=rota===k||(k==='casos'&&rota==='caso')||(k==='agir'&&rota==='agir');
    return `<a href="#/${k}" class="${on?'on':''} ${MOBILE.includes(k)?'':'desk'}" ${on?'aria-current="page"':''}>${ic(i)}<span>${t}</span></a>`}).join('')+`<p class="nav-foot">Tudo o que você registra fica neste aparelho.</p>`;
}
const deskCss=document.createElement('style');deskCss.textContent='@media (max-width:959px){.nav a.desk{display:none}}';document.head.append(deskCss);

function render(){
  lerRota();
  const app=$('#app');
  app.innerHTML=`<div class="view">${locked&&rota!=='sos'?V.lock():V[rota]()}</div>`;
  $('#nav').innerHTML=navHTML();$('#nav').hidden=locked&&rota!=='sos';
  document.title=locked?'Kunhã':(TITULOS[rota]||'Kunhã')+' · Kunhã';
  document.documentElement.classList.remove('scrolled');
  tick();
  const h=app.querySelector('h1');if(h&&render.foco){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}
  render.foco=true;
  document.dispatchEvent(new CustomEvent('lumina:render'));
}
const TITULOS={inicio:'Início',agir:'Agir agora',casos:'Meus casos',caso:'Caso',verificar:'Verificar antes de confiar',vigilancia:'Estou sendo vigiada?',protecao:'Proteção',ajuda:'Ajuda',config:'Ajustes',encontro:'Encontro seguro',treino:'Treino antigolpe'};
addEventListener('hashchange',()=>{render();scrollTo(0,0)});

/* ---------- notificação e dossiê ---------- */
const caso=()=>S.casos.find(c=>String(c.id)===arg);
function notificacao(c){const t=L.TIPOS[c.tipo];return `NOTIFICAÇÃO DE VIOLÊNCIA CONTRA A MULHER EM AMBIENTE DIGITAL
Decreto nº 12.976/2026

À plataforma ${c.plataforma},

1. NOTIFICANTE
Nome: ${c.nome}
Contato: ${c.contato}
Legitimidade: ${c.qualidade}

2. CONTEÚDO A SER INDISPONIBILIZADO
Endereço (link): ${c.link}
Perfil responsável (se conhecido): ${c.perfil||'não identificado'}
Publicado ou recebido em: ${dt(c.quando)}

3. POR QUE É ILÍCITO
Tipo indicado: ${t.n}.
Relato: ${c.relato}

4. PEDIDO
Solicito a indisponibilização do conteúdo no prazo de referência de ${t.h} horas contadas desta notificação (${t.b}).${c.tipo==='intimo'?' Solicito também a marcação digital para impedir o reenvio do mesmo conteúdo (art. 7º, § 4º).':' Caso entendam por manter o conteúdo, solicito o fundamento e o meio de contestação.'}
Solicito ainda a preservação dos registros que permitam identificar autoria e materialidade, e a confirmação de recebimento com número de protocolo.

5. EVIDÊNCIAS GUARDADAS PELA NOTIFICANTE
${c.arquivos?.length?c.arquivos.map(a=>`- ${a.nome} | SHA-256: ${a.hash}`).join('\n'):'- nenhum arquivo anexado'}

Data: ${dt(Date.now())}
Assinatura: ______________________`}
async function dossie(c){const corpo=`DOSSIÊ DO CASO · KUNHÃ
Gerado em ${dt(Date.now())}

LINHA DO TEMPO
Fato: ${dt(c.quando)}
Registro na Kunhã: ${dt(c.criado)}
Notificação enviada: ${c.enviado?dt(c.enviado):'ainda não'}
Protocolo: ${c.protocolo||'-'}
Situação: ${c.status||'em acompanhamento'}${c.simulado?' (datas alteradas pelo modo demonstração)':''}
${(c.registros||[]).map(r=>`\n${dt(r.data)} · ${r.desc}${r.link?' · '+r.link:''}`).join('')}

${notificacao(c)}

OBSERVAÇÃO
O código SHA-256 ajuda a mostrar que um arquivo não foi alterado depois do registro. Não prova autoria nem garante aceitação como prova. Para reforçar a prova, considere a ata notarial em cartório.`;
return corpo+`\n\nCÓDIGO DE INTEGRIDADE DESTE DOSSIÊ (texto acima)\nSHA-256: ${await sha(new TextEncoder().encode(corpo))}`}

/* ---------- utilidades jurídicas e documentos ---------- */
function cpfValido(v){const c=v.replace(/\D/g,'');if(c.length!==11||/^(\d)\1+$/.test(c))return false;
  const d=n=>{let s=0;for(let i=0;i<n;i++)s+=+c[i]*(n+1-i);const r=s*10%11;return r===10?0:r};return d(9)===+c[9]&&d(10)===+c[10]}
function cnjParse(v){const d=v.replace(/\D/g,'');if(d.length!==20)return {erro:'O número do processo tem 20 dígitos (formato NNNNNNN-DD.AAAA.J.TR.OOOO).'};
  const n=d.slice(0,7),dv=d.slice(7,9),ano=d.slice(9,13),j=d.slice(13,14),tr=d.slice(14,16),o=d.slice(16,20);
  const calc=String(98n-(BigInt(n+ano+j+tr+o+'00')%97n)).padStart(2,'0');
  const fmt=`${n}-${dv}.${ano}.${j}.${tr}.${o}`;
  if(calc!==dv)return {erro:`Dígito verificador não confere (esperado ${calc}). Confira se digitou o número certo.`,fmt};
  let alias=null,nome='';
  if(j==='8'){alias=L.TJ_POR_CODIGO[tr];nome='Justiça Estadual'}
  else if(j==='4'){alias='trf'+(+tr);nome='Justiça Federal'}
  else if(j==='5'){alias='trt'+(+tr);nome='Justiça do Trabalho'}
  else if(j==='6'){const uf=Object.entries(L.TJ_POR_CODIGO).find(([k])=>k===tr);alias=uf?'tre-'+(uf[1]==='tjdft'?'dft':uf[1].slice(2)):null;nome='Justiça Eleitoral'}
  else if(j==='3'){alias='stj';nome='Superior Tribunal de Justiça'}
  else if(j==='9'){alias={'13':'tjmmg','21':'tjmrs','26':'tjmsp'}[tr];nome='Justiça Militar Estadual'}
  if(!alias)return {erro:'Este segmento da Justiça não está disponível na API pública do DataJud.',fmt};
  return {digits:d,fmt,alias,nome};
}
async function datajud(p){
  const proxy=(S.proxy||L_CFG().datajudProxy||(/^https?:$/.test(location.protocol)?location.origin:'')).replace(/\/$/,'');
  if(!proxy)throw new Error('SEM_PROXY');
  const r=await fetch(`${proxy}/datajud/${p.alias}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({numero:p.digits})});
  if(r.status===404||r.status===405)throw new Error('SEM_PROXY');if(!r.ok)throw new Error('HTTP '+r.status);return r.json();
}
const L_CFG=()=>window.LUMINA_CONFIG||{};
function procHTML(j,p,demo){
  const hits=j?.hits?.hits||[];
  if(!hits.length)return `<div class="card warn"><b>Nenhum processo público com esse número no ${p.alias.toUpperCase()}.</b><p class="mut">Processos em segredo de justiça (comuns em violência doméstica) não aparecem na API pública. Isso não significa que o processo não existe.</p></div>`;
  return hits.map(h=>{const s=h._source||{};const mov=(s.movimentos||[]).slice().sort((a,b)=>(b.dataHora||'').localeCompare(a.dataHora||'')).slice(0,6);
   return `<article class="rec"><div class="rh"><span>DataJud · Conselho Nacional de Justiça</span>${demo?'<span class="stamp">EXEMPLO</span>':'<span class="chip live">Dados oficiais</span>'}</div><div class="rb">
   <h3>${esc(s.classe?.nome||'Classe não informada')}</h3>${demo?'<p class="mut" style="margin:6px 0 0">Dados fictícios, só para mostrar como o resultado aparece.</p>':''}
   <dl class="kv"><div class="wide"><dt>Processo</dt><dd style="font-variant-numeric:tabular-nums">${esc(p.fmt)}</dd></div><div><dt>Tribunal</dt><dd>${esc(s.tribunal||p.alias.toUpperCase())} · ${esc(s.grau||'')}</dd></div><div><dt>Ajuizado em</dt><dd>${s.dataAjuizamento?esc(new Date(s.dataAjuizamento).toLocaleDateString('pt-BR')):'-'}</dd></div><div><dt>Órgão julgador</dt><dd>${esc(s.orgaoJulgador?.nome||'-')}</dd></div><div><dt>Assuntos</dt><dd>${esc((s.assuntos||[]).flat().map(a=>a?.nome).filter(Boolean).join(', ')||'-')}</dd></div><div><dt>Sigilo</dt><dd>${s.nivelSigilo?'nível '+esc(s.nivelSigilo):'público'}</dd></div><div><dt>Atualizado</dt><dd>${esc(s.dataHoraUltimaAtualizacao?new Date(s.dataHoraUltimaAtualizacao).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}):'-')}</dd></div></dl>
   ${mov.length?`<div class="mv"><span class="label" style="margin:8px 0 0">Últimas movimentações</span><ul class="list">${mov.map(m=>`<li><span class="mut">${m.dataHora?esc(new Date(m.dataHora).toLocaleDateString('pt-BR')):''}</span><span>${esc(m.nome)}</span></li>`).join('')}</ul></div>`:''}
   <p class="mut" style="margin:10px 0 0;font-size:.85rem">A API pública do CNJ não informa o nome das partes. Para ver quem são as partes, abra o processo no site do tribunal.</p></div></article>`}).join('')+`<p class="note">${ic('alert')}<span>Nome igual pode ser outra pessoa, e não encontrar nada não significa que é seguro.</span></p>`;
}
const PROC_DEMO={hits:{hits:[{_source:{classe:{nome:'Ação Penal · Procedimento Sumário'},tribunal:'TJMA',grau:'1º grau',orgaoJulgador:{nome:'2ª Vara Criminal de São Luís (fictícia)'},dataAjuizamento:'2024-03-14T12:00:00',assuntos:[{nome:'Ameaça (art. 147 do Código Penal)'}],nivelSigilo:0,dataHoraUltimaAtualizacao:'2025-10-02T15:40:00',movimentos:[{dataHora:'2025-10-02T15:40:00',nome:'Audiência de instrução designada'},{dataHora:'2024-06-11T10:00:00',nome:'Denúncia recebida'},{dataHora:'2024-03-14T12:00:00',nome:'Distribuído'}]}}]}};

/* ---------- telas ---------- */
const V={};
V.lock=()=>`<div class="lock"><div class="brand" aria-hidden="true"><span class="word">Kunh<em>ã</em></span><span class="mark"></span></div><h1>Bem-vinda de <em>volta.</em></h1><p class="mut">Seus dados estão protegidos por PIN e criptografia neste aparelho.</p>
<form id="f-unlock"><label for="pin" class="sr">PIN</label><input id="pin" name="pin" class="pin" type="password" inputmode="numeric" autocomplete="off" required minlength="4" maxlength="12"><p id="pin-erro" class="mut" style="color:var(--acc)" hidden>PIN incorreto.</p><button class="btn">${ic('lock')} Desbloquear</button></form>
<a class="btn danger" href="#/sos" style="margin-bottom:10px">SOS · pedir socorro</a><button class="btn sec" data-act="semdados">Entrar sem meus dados</button><button class="btn ghost" data-act="esqueci">Esqueci o PIN (apagar tudo)</button></div>`;

V.inicio=()=>{const ativos=S.casos.filter(c=>c.status!=='conteúdo removido').length,n=S.check.length;
const dias=S.vig.ultimo?Math.floor((Date.now()-S.vig.ultimo)/864e5):null;
const mod=[
 ['vigilancia','radar','Estou sendo vigiada?','Celular, contas e rastreadores'],
 ['verificar','search','Antes de confiar nele','Processos e mandados em fontes oficiais'],
 ['encontro','map','Encontro seguro','Plano e check-in com alerta'],
 ['protecao','shield','Blindagem digital','Missões curtas para suas contas'],
 ['treino','brain','Treino antigolpe','Conversas simuladas'],
 ['casos','folder','Meus casos',S.casos.length?`${S.casos.length} registrado(s)`:'Nenhum caso ainda'],
 ['ajuda','life','Rede de apoio','190, 180, Disque 100']];
return `<span class="eyebrow">Proteção digital para mulheres</span>
<h1>Você não está sozinha. <em>Respire.</em></h1>
<p class="lead">A gente mostra o próximo passo, um de cada vez. Tudo fica no seu aparelho.</p>
<a class="sos-bar" href="#/sos"><span class="dot" aria-hidden="true">SOS</span><span><b>Corro perigo agora</b><small>Envia SMS com sua localização para quem você confia</small></span>${ic('arrow')}</a>
<button class="tile hero" data-go="agir"><span class="k">Agir agora</span><b>Estou sendo atacada agora</b><small>Guardar a prova, notificar a plataforma e contar o prazo legal de remoção.</small><span class="go" aria-hidden="true">${ic('arrow')}</span></button>
<nav class="lines" aria-label="Telefones de emergência"><a href="tel:190"><i aria-hidden="true"></i><span><b>190</b><span>Polícia</span></span></a><a href="tel:180" aria-label="180, Central de Atendimento à Mulher"><i aria-hidden="true"></i><span><b>180</b><span>Mulher</span></span></a><a href="https://wa.me/556196100180" target="_blank" rel="noopener noreferrer" aria-label="180 por WhatsApp"><i aria-hidden="true"></i><span><b>180</b><span>WhatsApp</span></span></a></nav>
<div class="sh"><h2>O que mais você pode fazer</h2></div>
<ul class="mods">${mod.map(([k,i,t,d])=>`<li><button data-go="${k}">${ic(i)}<span><b>${t}</b><small>${d}</small>${k==='casos'&&ativos?`<span class="meta">${ativos} em aberto</span>`:''}</span></button></li>`).join('')}</ul>
<div class="section" data-extra><div class="sh" style="margin-top:0"><h2>Seu painel</h2></div>
<div class="digest"><div><span class="k">Blindagem</span><span class="v">${n}<span class="mut" style="font-size:.9rem;letter-spacing:0">/${L.CHECK.length}</span></span><span class="s">proteções ativas</span></div>
<div><span class="k">Celular</span><span class="v">${dias===null?'—':dias+'d'}</span><span class="s">${dias===null?'nunca verificado':dias>30?'verifique de novo':'verificado'}</span></div>
<div><span class="k">Privacidade</span><span class="v">${S.pin?'Cifrado':S.guardar?'Local':'Off'}</span><span class="s">${S.pin?'com PIN':S.guardar?'sem PIN':'nada é salvo'} · <a href="#/config">ajustar</a></span></div></div></div>
${!S.casos.length?`<button class="btn ghost" data-act="demo" style="margin-top:18px">Carregar caso fictício para demonstração</button>`:''}`};

/* Agir agora — assistente em 4 passos */
V.agir=()=>{if(!F.arquivos)F={arquivos:[]};const tr=`<div class="step"><div class="trail" aria-label="Passo ${passo} de 4">${[1,2,3,4].map(i=>`<i class="${i<=passo?'on':''}"></i>`).join('')}</div><span class="mut" aria-hidden="true">${passo} de 4</span></div>`;
if(passo===1)return tr+`<h1>Primeiro, <em>sua segurança.</em></h1><p class="lead">Você está em perigo físico agora?</p>
<button class="btn big danger" data-risco="1">Sim, ou tenho medo de que aconteça</button><button class="btn sec big" data-risco="0">Não no momento, posso continuar</button>
<button class="btn ghost" data-act="menor" style="margin-top:14px">A pessoa nas imagens tem menos de 18 anos</button>`;
const aviso=F.risco?`<div class="card alert" style="margin-top:18px"><b>Sua segurança vem antes do registro.</b><div class="sos"><a href="tel:190">${ic('phone')} Ligar 190</a><a class="alt" href="tel:180">${ic('phone')} Ligue 180</a></div><span class="mut">Avise alguém de confiança. Você pode continuar o registro depois.</span></div>`:'';
if(passo===2)return tr+aviso+`<h1>O que está acontecendo?</h1><p class="lead">Escolha o que mais se parece com o seu caso. Cada tipo tem um prazo na lei para a plataforma remover.</p><form id="f-agir"><div class="tipos-head" aria-hidden="true"><span>Tipo de violência</span><span>Prazo legal</span></div>${Object.entries(L.TIPOS).map(([k,t])=>`<label class="opt tipo"><input type="radio" name="tipo" value="${k}" required ${F.tipo===k?'checked':''}><span class="t">${t.n}<span class="sr">. Prazo de referência: ${t.h} horas</span></span><b class="h" aria-hidden="true">${t.h}<small>h</small></b></label>`).join('')}<button class="btn" style="margin-top:16px">Continuar ${ic('arrow')}</button></form>`;
if(passo===3)return tr+`<h1>Guarde a prova</h1><p class="lead">Não apague o original. Registre a conversa inteira, inclusive suas respostas.</p>${L.PASSOS_TIPO[F.tipo]?`<div class="card glow"><span class="label">Para este caso</span><ol class="steps">${L.PASSOS_TIPO[F.tipo].map(p=>`<li>${p}</li>`).join('')}</ol></div>`:''}
<form id="f-agir" style="margin-top:8px">
<label for="plataforma">Plataforma</label><input id="plataforma" name="plataforma" required placeholder="Instagram, WhatsApp, X, TikTok..." value="${esc(F.plataforma)}">
<label for="link">Link ou identificação do conteúdo</label><input id="link" name="link" required placeholder="https://... ou número e data da mensagem" value="${esc(F.link)}">
<label for="perfil">Perfil ou número de quem agrediu (se souber)</label><input id="perfil" name="perfil" value="${esc(F.perfil)}">
<label for="quando">Data e hora do fato</label><input id="quando" name="quando" type="datetime-local" required value="${esc(F.quando||local(Date.now()))}">
<label for="relato">O que aconteceu</label><textarea id="relato" name="relato" rows="4" required>${esc(F.relato)}</textarea>
<label for="arq">Prints, áudios ou vídeos</label><input id="arq" type="file" multiple><div id="lista">${listaArq(F.arquivos)}</div>
<p class="note">${ic('lock')}<span>O arquivo não é enviado nem copiado. A Kunhã calcula no seu aparelho o código de integridade (SHA-256). Guarde o arquivo original.</span></p><button class="btn">Continuar</button></form>`;
return tr+`<h1>Quem está notificando?</h1><p class="lead">Estes dados entram no texto da notificação. Nada é enviado por nós.</p><form id="f-agir"><label for="nome">Nome completo</label><input id="nome" name="nome" required autocomplete="name" value="${esc(F.nome)}"><label for="contato">E-mail ou telefone seguro</label><input id="contato" name="contato" required value="${esc(F.contato)}">
<label for="qualidade">Você é</label><select id="qualidade" name="qualidade"><option>a própria vítima</option><option>representante legitimado da vítima</option>${F.tipo==='intimo'?'':'<option>terceira pessoa que presenciou</option>'}</select><button class="btn" style="margin-top:24px">${ic('file')} Gerar notificação</button></form>`};
V.menor=()=>`<a href="#/agir" class="back">${ic('left')} Voltar</a><h1>Não salve nem envie a imagem</h1><div class="card alert">Quando a imagem envolve alguém com menos de 18 anos, guardar ou repassar o arquivo é crime, mesmo para denunciar. A Kunhã não coleta esse tipo de arquivo.</div>
<h2>O que fazer agora</h2><ul class="list"><li>${ic('phone','')}<span>Disque 100 recebe denúncias, 24 horas.</span></li><li>${ic('users')}<span>Procure um adulto de confiança, a polícia ou o Conselho Tutelar.</span></li><li>${ic('wifi')}<span>Denuncie o link na SaferNet: new.safernet.org.br/denuncie</span></li></ul>
<div class="sos"><a href="tel:100">${ic('phone')} Disque 100</a></div>${ext('https://new.safernet.org.br/denuncie','Denunciar na SaferNet')}`;
V.menor.hidden=true;
function listaArq(a){return (a||[]).map(x=>`<div class="file"><b>${esc(x.nome)}</b><div class="hash">SHA-256 ${esc(x.hash)}</div></div>`).join('')}

V.casos=()=>`<span class="eyebrow">Seus registros</span><h1>Meus casos</h1>${!S.guardar?`<div class="card warn">Os casos estão só na memória. Para não perder ao fechar, ative "Guardar neste aparelho" em <a href="#/config">Ajustes</a>.</div>`:''}
${S.casos.length?`<ul class="index cases" style="margin-top:26px">${S.casos.map(c=>`<li><button data-go="caso/${c.id}"><span class="n">${ic('file')}</span><span><b>${esc(L.TIPOS[c.tipo].n)}</b><small>${esc(c.plataforma)} · ${dt(c.criado)}</small><span class="chip ${c.status==='conteúdo removido'?'ok':c.enviado?'':'bad'}" style="margin-top:8px">${esc(c.status||(c.enviado?'notificação enviada':'a enviar'))}</span></span>${ic('chev')}</button></li>`).join('')}</ul>
<button class="btn ghost" data-act="tudo" style="margin-top:24px">Apagar todos os dados</button>`:`<div class="empty"><p class="lead" style="margin-bottom:18px">Nenhum caso registrado. Quando você registrar um ataque, ele aparece aqui com o prazo e a linha do tempo.</p><button class="btn" data-go="agir">${ic('plus')} Registrar um caso</button></div>`}`;

V.caso=()=>{const c=caso();if(!c)return `<h1>Caso não encontrado</h1><button class="btn" data-go="casos">Voltar</button>`;const t=L.TIPOS[c.tipo];
const fim=c.enviado?c.enviado+t.h*36e5:0;
return `<a href="#/casos" class="back">${ic('left')} Meus casos</a>
<p class="label" style="margin:6px 0 4px">${c.enviado?`Notificação enviada · ${hora(c.enviado)}${c.protocolo?' · protocolo '+esc(c.protocolo):''}`:'Notificação ainda não enviada'}</p>
<h1 class="h-case">${esc(t.n)}</h1><p class="mut">${esc(c.plataforma)} · registrado em ${dt(c.criado)}</p>
${c.risco?`<div class="card alert">Você indicou risco físico. <b>190</b> em emergência, <b>180</b> para orientação.</div>`:''}
${c.enviado?`<section class="timer" id="rel" aria-label="Prazo legal de remoção">
 <div class="tt"><span>A plataforma tem até ${hora(fim)}</span><b>Prazo ${t.h}h</b></div>
 <div class="clock" id="clock" role="timer" aria-live="off" aria-atomic="true">--:--</div>
 <p id="msg"></p>
 <div class="segs" id="segs" aria-hidden="true">${'<i></i>'.repeat(24)}</div>
 <div class="sc" aria-hidden="true"><span>Enviada ${hora(c.enviado)}</span><span>${t.b.replace(' do Decreto nº',' · Dec.').replace(/\s*\(.*\)$/,'')}</span></div></section>`
:`<section class="timer" aria-label="Prazo legal de remoção"><div class="tt"><span>Prazo legal de remoção</span><b>Ainda não começou</b></div><div class="clock" aria-hidden="true">${t.h}<small>horas</small></div><p>contam a partir do envio da notificação. Envie e informe o horário no passo 2.</p></section>`}
<p class="mut" style="margin-top:10px;font-size:.84rem">${t.b}. O enquadramento é indicativo e deve ser confirmado.</p>
<nav class="tabs" aria-label="Seções do caso"><button data-act="secao" data-sec="s1">Notificação</button><button data-act="secao" data-sec="s2">Prazo</button><button data-act="secao" data-sec="s3">Linha do tempo</button><button data-act="secao" data-sec="s4">Dossiê</button></nav>
<div class="digest" style="margin-top:16px"><div><span class="k">Prazo de referência</span><span class="v">${t.h}h</span></div><div><span class="k">Provas</span><span class="v">${(c.arquivos||[]).length}</span><span class="s">com SHA-256</span></div><div><span class="k">Linha do tempo</span><span class="v">${(c.registros||[]).length}</span><span class="s">anotação(ões)</span></div></div>
<h2 id="s1"><span class="num">1</span>Envie a notificação</h2><p class="mut">Cole no canal oficial de denúncia da plataforma. A Kunhã não envia nada por você.</p><pre id="texto">${esc(notificacao(c))}</pre>
<div class="row"><button class="btn" data-act="copiar">${ic('copy')} Copiar notificação</button><button class="btn sec" data-act="partilhar">${ic('share')} Compartilhar</button></div>
<h2 id="s2"><span class="num">2</span>Acompanhe o prazo</h2>${c.enviado?relogio(c):`<form id="f-envio" class="card glow"><p class="mut">Informe quando enviou para começar a contar o prazo legal.</p><div class="row"><div><label for="env">Quando você enviou</label><input id="env" name="env" type="datetime-local" required value="${local(Date.now())}"></div><div><label for="prot">Protocolo (se houver)</label><input id="prot" name="prot"></div></div><button class="btn" style="margin-top:14px">${ic('clock')} Iniciar contagem</button></form>`}
<h2 id="s3"><span class="num">3</span>Linha do tempo</h2>${(c.registros||[]).length?`<ul class="list timeline">${c.registros.map(r=>`<li><span class="mut" style="min-width:112px;font-variant-numeric:tabular-nums">${dt(r.data)}</span><span>${esc(r.desc)}${r.link?`<br><span class="hash">${esc(r.link)}</span>`:''}</span></li>`).join('')}</ul>`:'<p class="mut">Anote cada novo episódio: nova mensagem, repostagem, resposta da plataforma.</p>'}
<form id="f-reg" class="card glow" style="margin-top:14px"><div class="row"><div><label for="rd" style="margin-top:0">Quando</label><input id="rd" name="data" type="datetime-local" required value="${local(Date.now())}"></div><div><label for="rl" style="margin-top:0">Link (opcional)</label><input id="rl" name="link"></div></div><label for="rx">O que aconteceu</label><input id="rx" name="desc" required><button class="btn sec" style="margin-top:14px">${ic('plus')} Adicionar à linha do tempo</button></form>
<h2 id="s4"><span class="num">4</span>Dossiê</h2><p class="mut">Tudo o que está acima, num só documento com código de integridade.</p><button class="btn" data-act="dossie">${ic('down')} Baixar dossiê</button><div class="row"><button class="btn sec" data-act="verdossie">${ic('file')} Ver como texto</button><button class="btn sec" data-act="imprimir">${ic('print')} Imprimir ou PDF</button></div><pre id="dtexto" hidden></pre>
<button class="btn ghost" data-act="apagar" style="margin-top:28px">${ic('trash')} Apagar este caso</button>`};
function hora(t){const d=new Date(t),hoje=new Date();return d.toDateString()===hoje.toDateString()?d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}):dt(t)}
function relogio(c){return `<p class="mut">Enviada em ${dt(c.enviado)}${c.protocolo?' · protocolo '+esc(c.protocolo):''}${c.status?' · <b>'+esc(c.status)+'</b>':''}</p>
<div class="row"><button class="btn sec" data-st="conteúdo removido">${ic('check')} O conteúdo saiu do ar</button><button class="btn sec" data-st="plataforma justificou manter">A plataforma vai manter</button></div>
<button class="btn ghost" data-act="pular">Modo demonstração: simular prazo vencido</button>
<div id="proximos" class="card alert" hidden><b>Próximos passos</b><ol class="steps"><li>Faça um novo print mostrando que o conteúdo continua no ar, com data e hora.</li><li>Baixe o dossiê.</li><li>Ligue 180 para orientação.</li><li>Registre ocorrência na delegacia (da mulher, se houver) ou na delegacia virtual do seu estado.</li><li>Procure a Defensoria Pública ou uma advogada. Pergunte sobre medida protetiva.</li></ol></div>`}

/* Verificar antes de confiar */
V.verificar=()=>{
if(!consent)return `<span class="eyebrow">Antes de confiar</span><h1>Conheça antes <em>de se entregar.</em></h1><p class="lead">Consulte fontes públicas oficiais sobre alguém com quem você está se relacionando: processos, mandados de prisão, empresa, emprego público e fotos.</p>
<div class="facts"><div><b>Nada fica salvo</b><p>As buscas não entram no histórico do app nem nos seus casos.</p></div><div><b>Fontes oficiais</b><p>CNJ (DataJud e BNMP), Receita Federal via BrasilAPI, Portal da Transparência, tribunais.</p></div><div><b>Sem vereditos</b><p>Nome igual pode ser outra pessoa. Você decide com informação.</p></div></div>
<form id="f-consent" class="card" style="margin-top:28px"><label class="opt" style="background:none;border:0;padding:0;margin:0;box-shadow:none"><input type="checkbox" required name="ok"><span>Vou usar estas consultas só para a minha segurança. Não vou expor, divulgar nem perseguir ninguém. Entendo que expor dados de terceiros pode ser crime.</span></label><button class="btn" style="margin-top:18px">Entendi, quero verificar</button></form>`;
return `<span class="eyebrow">Antes de confiar</span><h1>Verificação em fontes públicas</h1>
<div class="card warn"><b>Não encontrar nada não significa que é seguro.</b> <span class="mut">Muitos agressores nunca foram denunciados, e processos de violência doméstica costumam correr em segredo de justiça. Se algo assusta você, isso já basta para pedir ajuda.</span></div>

<h2>Processo pelo número <span class="chip live">DataJud · CNJ</span></h2>
<form id="f-proc"><p class="mut">Ele disse que "o processo já acabou"? Viu um número de processo? Consulte direto na base oficial do Conselho Nacional de Justiça.</p><label for="np">Número do processo (CNJ)</label><input id="np" name="np" required placeholder="0000000-00.0000.0.00.0000" inputmode="numeric"><button class="btn" style="margin-top:12px">${ic('search')} Consultar no CNJ</button><button type="button" class="btn ghost" data-act="proc-demo">Ver um exemplo de resultado</button><div id="r-proc" aria-live="polite"></div></form>

<h2>Processos e registros pelo nome</h2>
<form id="f-nome"><p class="mut">A API pública do CNJ não permite busca por nome (protege as partes). A Kunhã abre as consultas públicas oficiais já preenchidas.</p><div class="row"><div><label for="nm">Nome completo</label><input id="nm" name="nm" required></div><div style="flex:0 1 110px"><label for="uf">Estado</label><select id="uf" name="uf">${L.UFS.map(u=>`<option ${u==='MA'?'selected':''}>${u}</option>`).join('')}</select></div></div><button class="btn sec" style="margin-top:12px">Montar consultas</button><div id="r-nome"></div></form>

<h2>Mandado de prisão em aberto</h2><p class="mut">Banco Nacional de Medidas Penais e Prisões (BNMP), do CNJ. Pesquisa pública por nome ou CPF.</p><div class="linkrow"><a href="https://portalbnmp.cnj.jus.br/#/pesquisa-peca" target="_blank" rel="noopener noreferrer">Consultar no BNMP ${ic('ext')}</a></div>

<h2>Ele é casado?</h2><p class="mut">Não existe consulta pública gratuita de estado civil no Brasil. O caminho oficial é a certidão de casamento ou de nascimento atualizada, pedida no Registro Civil (é paga e exige dados como nome dos pais ou cartório). União estável pode não constar. Proclamas (editais de casamento) mostram intenção de casar e são publicados pelos cartórios: use a busca pelo nome acima.</p><div class="linkrow"><a href="https://registrocivil.org.br/" target="_blank" rel="noopener noreferrer">Pedir certidão no Registro Civil ${ic('ext')}</a></div>

<h2>A empresa que ele diz ter <span class="chip live">BrasilAPI · Receita</span></h2>
<form id="f-cnpj"><div class="row"><div><label for="cn">CNPJ</label><input id="cn" name="cn" required inputmode="numeric" placeholder="00.000.000/0000-00"></div><div><label for="cs">Nome dele (para conferir no quadro de sócios)</label><input id="cs" name="cs"></div></div><button class="btn sec" style="margin-top:12px">${ic('search')} Consultar CNPJ</button><div id="r-cnpj" aria-live="polite"></div></form>

<div class="grid g2 section">
<form id="f-cpf" class="card"><h3>CPF existe?</h3><p class="mut">Confere no seu aparelho se o número é matematicamente válido. Um CPF inválido é sinal de mentira. Nada é enviado.</p><label for="cp">CPF</label><input id="cp" name="cp" required inputmode="numeric"><button class="btn sec" style="margin-top:12px">Validar</button><div id="r-cpf" aria-live="polite"></div></form>
<form id="f-ddd" class="card"><h3>De onde é esse telefone?</h3><p class="mut">Ele diz que mora em uma cidade, mas o DDD é de outra? Confira o estado do DDD.</p><label for="dd">DDD ou telefone</label><input id="dd" name="dd" required inputmode="numeric" placeholder="(98) 9...."><button class="btn sec" style="margin-top:12px">Consultar DDD</button><div id="r-ddd" aria-live="polite"></div></form>
</div>

<h2>As fotos dele são reais?</h2><p class="mut">Perfis falsos usam fotos de outras pessoas. Faça a busca reversa da imagem: se a mesma foto aparece com outro nome, é golpe. A imagem só é enviada ao serviço que você escolher.</p><div class="linkrow"><a href="https://lens.google.com/" target="_blank" rel="noopener noreferrer">Google Lens ${ic('ext')}</a><a href="https://tineye.com/" target="_blank" rel="noopener noreferrer">TinEye ${ic('ext')}</a><a href="https://www.bing.com/visualsearch" target="_blank" rel="noopener noreferrer">Bing Visual ${ic('ext')}</a></div>

<h2>Cadastro Nacional de condenados</h2><p class="mut">Criado pela Lei nº 15.409/2026, reúne condenações definitivas por violência contra a mulher. A forma de consulta pela população ainda depende de regulamentação. Acompanhe pelo CNJ e pelo Ministério das Mulheres.</p><div class="linkrow"><a href="https://www.gov.br/mulheres/pt-br" target="_blank" rel="noopener noreferrer">Ministério das Mulheres ${ic('ext')}</a></div>
<button class="btn" data-go="encontro" style="margin-top:36px">${ic('map')} Montar plano de encontro seguro</button>`};

/* Encontro seguro + check-in */
V.encontro=()=>`<span class="eyebrow">Encontro seguro</span><h1>Vá. Mas <em>alguém sabe onde.</em></h1><p class="lead">Um plano enviado para quem você confia e um check-in que dispara um alerta se você não confirmar que está bem.</p>
<div class="grid g2 wide"><div><h2 style="margin-top:8px">Antes de ir</h2><div class="checks">${['Encontrar em local público e movimentado','Ir e voltar por conta própria','Combinar uma palavra de alerta com alguém','Bateria carregada e localização ligada','Não enviar dinheiro, nem imagens íntimas','Fiz a verificação em fontes públicas'].map(t=>`<label class="opt"><input type="checkbox"><span>${t}</span></label>`).join('')}</div></div>
<form id="f-plano"><h2 style="margin-top:8px">Plano para quem você confia</h2><label for="pc">Com quem vai se encontrar</label><input id="pc" name="pc" placeholder="Nome e perfil/telefone dele"><label for="pl">Onde</label><input id="pl" name="pl"><label for="ph">Quando</label><input id="ph" name="ph" type="datetime-local" value="${local(Date.now()+36e5)}">
<label for="ct">Telefone da pessoa de confiança</label><input id="ct" name="ct" inputmode="tel" value="${esc(S.contato.tel)}" placeholder="(98) 99999-9999"><div class="checks"><label class="opt"><input type="checkbox" name="loc" checked><span>Incluir minha localização atual</span></label></div>
<button class="btn" name="via" value="wa">${ic('chat')} Enviar pelo WhatsApp</button><div class="row"><button class="btn sec" name="via" value="sms">SMS</button><button class="btn sec" name="via" value="share">${ic('share')} Outro app</button></div></form></div>
<h2>Check-in de segurança</h2>
<div class="card glow" id="ck">${checkin?`<span class="label" style="text-align:center">Confirme antes do fim</span><div class="clock" id="ck-clock">--:--</div><p class="mut" style="text-align:center">Se você não confirmar até o fim, a Kunhã dispara um alerta na tela com atalho para avisar sua pessoa de confiança e ligar 190.</p><div class="row"><button class="btn" data-act="ck-ok">${ic('check')} Estou bem</button><button class="btn danger" data-act="ck-alerta">Pedir ajuda agora</button></div>`:
`<p>Em quanto tempo você quer confirmar que está bem?</p><div class="seg" role="group" aria-label="Tempo do check-in">${[30,60,90,120,180].map(m=>`<button data-ck="${m}">${m<60?m+' min':m/60+' h'}</button>`).join('')}</div><p class="mut" style="margin-top:12px">Deixe esta aba aberta. Ative notificações para ser avisada mesmo com a tela em outro app.</p>`}</div>`;

/* Vigilância */
const marca=(v,ok='Verificado',bad='Suspeito')=>v==='ok'?`<span class="st ok" role="img" aria-label="${ok}">${ic('check')}</span>`:v==='achei'?`<span class="st bad" role="img" aria-label="${bad}">!</span>`:`<span class="st" role="img" aria-label="Pendente"></span>`;
V.vigilancia=()=>{const etapa=arg||'inicio';const r=S.vig.r;
if(etapa==='inicio')return `<span class="eyebrow">Diagnóstico de vigilância</span><h1>Estou sendo <em>vigiada?</em></h1><p class="lead">Apps espiões (stalkerware), contas compartilhadas e rastreadores escondidos são as formas mais comuns de controle. Vamos investigar juntas, em três etapas.</p>
<div class="card alert"><b>Antes de começar.</b> <span class="mut">Se alguém está vigiando você, remover o espião ou trocar senhas pode alertar essa pessoa e aumentar o risco. Faça o diagnóstico, registre o que encontrar e planeje com apoio (Ligue 180) antes de remover qualquer coisa. Se possível, use um aparelho que essa pessoa nunca teve em mãos.</span></div>
<ul class="index section">
<li><button data-go="vigilancia/sinais"><span class="n">01</span><span><b>Sinais de alerta</b><small>12 perguntas para medir o risco.${Object.keys(r).length?' '+Object.keys(r).length+' respondidas.':''}</small></span>${ic('chev')}</button></li>
<li><button data-go="vigilancia/varredura"><span class="n">02</span><span><b>Varredura guiada</b><small>Verificação item por item no seu Android ou iPhone e nas suas contas.</small></span>${ic('chev')}</button></li>
<li><button data-go="vigilancia/raiox"><span class="n">03</span><span><b>Raio-X automático</b><small>O que este navegador consegue detectar sozinho sobre este aparelho.</small></span>${ic('chev')}</button></li></ul>
<div class="section"><h3>Por que a Kunhã não "escaneia" o celular sozinha?</h3><p class="mut">Nenhum site ou app de navegador tem permissão para ler os outros apps do celular. Isso é uma proteção do Android e do iPhone. Por isso a varredura guiada mostra onde olhar, e o Raio-X faz as verificações que o navegador permite. Para uma análise técnica, organizações especializadas usam ferramentas como o TinyCheck e o MVT (Mobile Verification Toolkit).</p></div>`;
if(etapa==='sinais'){const sc=L.SINAIS.reduce((a,s,i)=>a+(r[i]==='s'?s.w:r[i]==='n'?0:r[i]==='?'?s.w/2:0),0),resp=Object.keys(r).length;
 const nivel=sc>=8?['alto','acc','Risco alto. Há vários sinais de vigilância. Faça a varredura guiada e converse com o Ligue 180 antes de mexer em qualquer coisa.']:sc>=4?['médio','warn','Alguns sinais merecem atenção. Siga para a varredura guiada.']:['baixo','ok','Poucos sinais por enquanto. Faça a varredura mesmo assim, ela leva poucos minutos.'];
 return `<a href="#/vigilancia" class="back">${ic('left')} Diagnóstico</a><h1>Sinais de alerta</h1><div class="card glow split"><div class="ring" style="--p:${Math.min(100,sc/20*100)};${resp?`--ring-c:var(--${nivel[1]==='acc'?'acc':nivel[1]==='warn'?'warn':'ink'})`:''}" data-v="${Math.round(sc)}"></div><div><b>Nível de risco: ${resp?nivel[0]:'responda as perguntas'}</b><p class="mut">${resp?nivel[2]:'Responda com sinceridade. As respostas ficam só no seu aparelho.'}</p>${resp?`<button class="btn inline" data-go="vigilancia/varredura">Ir para a varredura ${ic('arrow')}</button>`:''}</div></div>
 <div class="qs">${L.SINAIS.map((s,i)=>`<fieldset class="q"><legend class="sr">${esc(s.q)}</legend><p><span class="n">${String(i+1).padStart(2,'0')}</span>${esc(s.q)}</p><div class="seg">${[['s','Sim'],['n','Não'],['?','Não sei']].map(([v,t])=>`<button data-sinal="${i}" data-v="${v}" class="${r[i]===v?'on':''}" aria-pressed="${r[i]===v}">${t}</button>`).join('')}</div></fieldset>`).join('')}</div>`}
if(etapa==='varredura'){const so=S.vig.so||detectarSO();const lista=[...L.VARREDURA[so]||[],...L.VARREDURA.contas];const it=S.vig.itens;const achados=lista.filter(x=>it[x.t]==='achei');const feitos=lista.filter(x=>it[x.t]).length;
 return `<a href="#/vigilancia" class="back">${ic('left')} Diagnóstico</a><h1>Varredura guiada</h1><p class="mut">Detectamos: <b>${so==='ios'?'iPhone (iOS)':'Android'}</b>. Troque se estiver verificando outro aparelho.</p>
 <div class="seg" style="margin:12px 0 24px"><button data-so="android" class="${so==='android'?'on':''}">Android</button><button data-so="ios" class="${so==='ios'?'on':''}">iPhone</button></div>
 <div class="progress"><div class="step"><div class="trail">${lista.map(x=>`<i class="${it[x.t]?'on':''}"></i>`).join('')}</div><span class="mut">${feitos} de ${lista.length}</span></div>${achados.length?`<p style="color:var(--acc);font-weight:600;margin:0">${achados.length} item(ns) suspeito(s) encontrado(s)</p>`:'<p class="mut" style="margin:0">Abra cada item, confira no aparelho e marque o resultado.</p>'}</div>
 <div class="section" style="margin-top:22px">${lista.map(x=>`<details><summary><span class="sum">${marca(it[x.t])}<span>${esc(x.t)}</span>${x.risco==='alto'?`<span class="chip bad">risco alto</span>`:''}</span></summary><div><p>${esc(x.d)}</p>${x.link?ext(x.link,'Abrir a página certa','btn sec inline'):''}<div class="row" style="margin-top:8px"><button class="btn sec" data-item="${esc(x.t)}" data-v="ok">${ic('check')} Está tudo certo</button><button class="btn sec" data-item="${esc(x.t)}" data-v="achei">${ic('alert')} Encontrei algo estranho</button></div></div></details>`).join('')}</div>
 ${achados.length?`<div class="card alert" style="margin-top:24px"><b>Você encontrou sinais. E agora?</b><ol class="steps"><li><b>Não remova ainda.</b> Tire print do que encontrou (de outro aparelho, se puder) e registre como caso.</li><li>Ligue 180 ou procure a rede de apoio para montar um plano de segurança.</li><li>Use um aparelho seguro para conversas sensíveis.</li><li>Quando for seguro: troque as senhas a partir de um aparelho limpo, ative duas etapas e considere restaurar o celular de fábrica.</li><li>O stalkerware pode configurar crime de invasão de dispositivo (art. 154-A do Código Penal) e violência psicológica.</li></ol><button class="btn" data-act="vig-caso">${ic('folder')} Registrar como caso</button></div>`:''}`}
if(etapa==='raiox')return `<a href="#/vigilancia" class="back">${ic('left')} Diagnóstico</a><h1>Raio-X automático</h1><p class="mut">Verificações reais que o navegador permite fazer neste aparelho. Nada é enviado.</p><div id="raiox" class="xray"><p class="mut">Analisando…</p></div>`;
return '';};
function detectarSO(){const u=navigator.userAgent;return /iPhone|iPad|iPod|Macintosh.*Mobile/.test(u)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)?'ios':'android'}
async function raiox(){
  const el=$('#raiox');if(!el)return;const out=[];const u=navigator.userAgent;
  const so=/Android/.test(u)?'Android '+(u.match(/Android ([\d.]+)/)||[])[1]:/iPhone|iPad/.test(u)?'iOS '+((u.match(/OS ([\d_]+)/)||[])[1]||'').replace(/_/g,'.'):/Windows/.test(u)?'Windows':/Mac/.test(u)?'macOS':'Outro';
  out.push(['Sistema',so,'Mantenha o sistema atualizado: atualizações fecham falhas usadas por espiões.','']);
  let modelo='';try{if(navigator.userAgentData?.getHighEntropyValues){const h=await navigator.userAgentData.getHighEntropyValues(['model','platformVersion']);modelo=h.model||''}}catch(e){}
  if(modelo)out.push(['Modelo',modelo,'Confira se é mesmo o seu aparelho.','']);
  for(const [n,t] of [['geolocation','Localização'],['camera','Câmera'],['microphone','Microfone'],['notifications','Notificações']]){
    try{const p=await navigator.permissions.query({name:n});out.push([t+' para este site',{granted:'permitido',denied:'bloqueado',prompt:'pergunta antes'}[p.state]||p.state,'Revise também as permissões de cada app nas configurações do celular.',p.state==='granted'?'warn':'ok'])}catch(e){}
  }
  try{const d=await navigator.mediaDevices?.enumerateDevices();if(d)out.push(['Câmeras e microfones visíveis',`${d.filter(x=>x.kind==='videoinput').length} câmera(s), ${d.filter(x=>x.kind==='audioinput').length} microfone(s)`,'Se aparecer mais do que o aparelho tem, pode haver dispositivo virtual instalado.',''])}catch(e){}
  out.push(['App instalado',matchMedia('(display-mode: standalone)').matches?'sim, modo app':'não, aberto no navegador','Instalada, a Kunhã abre sem barra de endereço e funciona sem internet.','']);
  try{const e=await navigator.storage?.estimate();if(e)out.push(['Armazenamento deste site',(e.usage/1024).toFixed(0)+' KB','É o que a Kunhã guardou aqui. Você pode apagar em Ajustes.',''])}catch(e){}
  try{const b=await navigator.getBattery?.();if(b)out.push(['Bateria',Math.round(b.level*100)+'%'+(b.charging?' carregando':''),'Bateria que acaba rápido com o aparelho parado é sinal de alerta, não prova.',''])}catch(e){}
  const c=navigator.connection;if(c)out.push(['Conexão',(c.effectiveType||'')+(c.saveData?' · economia de dados':''),'Consumo de dados alto sem explicação também é sinal de alerta.','']);
  out.push(['Navegação privada','não detectável com certeza','Use aba anônima ao pesquisar ajuda num aparelho compartilhado. Ela não esconde nada de um app espião.','']);
  el.innerHTML=out.map(([t,v,d,s])=>`<div class="xr"><span class="k">${esc(t)}</span><div class="v">${s==='warn'?marca('achei','','Atenção')+' ':s==='ok'?marca('ok','Em ordem')+' ':''}${esc(v)}</div><p class="mut">${esc(d)}</p></div>`).join('');
}

/* Proteção: blindagem + treino */
V.protecao=()=>{const n=S.check.length;return `<span class="eyebrow">Blindagem digital</span><h1>Proteja-se <em>antes.</em></h1><p class="lead">Doze missões curtas para fechar as portas mais usadas por quem vigia ou ataca.</p>
<div class="card glow split"><div class="ring" style="--p:${n/L.CHECK.length*100}" data-v="${n}/${L.CHECK.length}"></div><div><span class="label" style="margin-bottom:4px">${n<L.CHECK.length?'Próxima missão':'Check-up completo'}</span><p style="margin:0;font-weight:500">${n<L.CHECK.length?esc(L.CHECK.find((_,i)=>!S.check.includes(i))):'Revise daqui a três meses ou sempre que terminar um relacionamento.'}</p></div></div>
<div class="checks section" style="margin-top:20px">${L.CHECK.map((x,i)=>`<label class="opt"><input type="checkbox" data-ck2="${i}" ${S.check.includes(i)?'checked':''}><span>${x}</span></label>`).join('')}</div>
<button class="btn sec" data-go="treino" style="margin-top:24px">${ic('brain')} Fazer o treino antigolpe</button>`};
V.treino=()=>`<span class="eyebrow">Treino · conversas fictícias</span><h1>O que você <em>faria?</em></h1><p class="lead">Quatro conversas simuladas. Escolha uma resposta e veja os sinais de alerta.</p>${L.GOLPES.map((g,i)=>{const r=S.golpes[i];return `<section class="drill"><span class="label">${String(i+1).padStart(2,'0')} · ${esc(g.t)}</span>${g.msgs.map(m=>`<div class="chat">${esc(m)}</div>`).join('')}<div class="row" style="margin-top:12px">${g.ops.map((o,j)=>`<button class="btn sec" data-golpe="${i}" data-v="${j}" ${r!==undefined?'disabled':''}>${esc(o)}</button>`).join('')}</div>${r!==undefined?`<div class="res" style="border-color:var(--${r===g.certo?'ok':'acc'})"><b>${r===g.certo?'Boa escolha.':'Vale parar um pouco.'}</b> ${esc(g.sinais)} Cair num golpe nunca é culpa da vítima.</div>`:''}</section>`}).join('')}
${Object.keys(S.golpes).length?`<button class="btn sec" data-act="golpes-reset">Refazer o treino</button>`:''}`;

/* Ajuda */
V.ajuda=()=>`<span class="eyebrow">Rede de apoio</span><h1>Ajuda <em>agora.</em></h1><p class="lead">Atendimento gratuito, a qualquer hora. Você não precisa ter certeza de nada para ligar.</p><a class="sos-bar" href="#/sos"><span class="dot" aria-hidden="true">SOS</span><span><b>Corro perigo agora</b><small>SMS com sua localização para seus contatos</small></span>${ic('arrow')}</a>
<ul class="help">${L.AJUDA.map(a=>`<li class="${a.cor==='acc'?'urgent':''}"><div><h3>${esc(a.nome)}</h3><p class="mut">${esc(a.info)}</p></div>${a.tel?`<a class="btn ${a.cor==='acc'?'danger':'sec'} inline" href="tel:${a.tel}">${ic('phone')} Ligar ${a.tel}</a>`:a.wa?`<a class="btn sec inline" href="https://wa.me/${a.wa}" target="_blank" rel="noopener noreferrer">${ic('chat')} Abrir WhatsApp</a>`:ext(a.url,'Acessar','btn sec inline')}</li>`).join('')}</ul>
<h2>Onde mais procurar</h2><ul class="list"><li>${ic('building')}<span><b>Delegacia da Mulher (DEAM)</b> ou delegacia virtual do seu estado, para registrar ocorrência e pedir medida protetiva.</span></li><li>${ic('gavel')}<span><b>Defensoria Pública</b>: orientação jurídica gratuita.</span></li><li>${ic('users')}<span><b>Casa da Mulher Brasileira</b> e Centros de Referência, onde houver.</span></li><li>${ic('file')}<span><b>Ata notarial</b> em cartório deixa a prova digital mais forte.</span></li></ul>
<div class="card glow section"><h3>Cuide de você</h3><p class="mut">Peça a alguém de confiança para ler as mensagens e ajudar no registro. Você não precisa fazer isso sozinha.</p></div>`;

/* Ajustes */
V.config=()=>`<span class="eyebrow">Privacidade e ajustes</span><h1>Ajustes</h1>
<h2>Seus dados</h2><div class="checks"><label class="opt"><input type="checkbox" id="guardar" ${S.guardar?'checked':''}><span><b>Guardar neste aparelho</b><br><span class="mut">Deixe desmarcado se outra pessoa usa ou vigia seu celular. Sem isso, tudo some ao fechar.</span></span></label></div>
${S.pin?`<p class="note">${ic('lock')}<span>Protegido com PIN e criptografia AES-256.</span></p><button class="btn sec" data-act="tirarpin">Remover PIN</button>`:`<form id="f-pin" class="card glow" style="margin-top:12px"><label for="np1" style="margin-top:0">Criar PIN (4 a 12 dígitos) para cifrar seus dados</label><input id="np1" name="pin" type="password" inputmode="numeric" minlength="4" maxlength="12" pattern="[0-9]{4,12}" required autocomplete="new-password"><button class="btn" style="margin-top:12px">${ic('lock')} Ativar PIN</button></form>`}
<button class="btn sec destr" data-act="tudo" style="margin-top:12px">${ic('trash')} Apagar todos os dados agora</button>
<h2>Saída rápida</h2><p class="mut">Toque em Saída rápida, no topo da tela, ou aperte Esc duas vezes. Escolha o que aparece no lugar:</p><div class="seg"><button data-saida="tempo" class="${S.saida==='tempo'?'on':''}">Previsão do tempo</button><button data-saida="disfarce" class="${S.saida==='disfarce'?'on':''}">Lista de compras</button></div><p class="mut" style="margin-top:12px;font-size:.86rem">A previsão do tempo substitui a página no histórico da aba. A lista de compras mantém o app aberto por trás (toque 3 vezes no título para voltar).</p>
<h2>Pessoa de confiança</h2><p class="mut">Para o botão SOS, cadastre até 5 contatos em <a href="#/sos">SOS · emergência</a>.</p><form id="f-contato"><div class="row"><div><label for="cnm">Nome</label><input id="cnm" name="nome" value="${esc(S.contato.nome)}"></div><div><label for="ctel">Telefone</label><input id="ctel" name="tel" inputmode="tel" value="${esc(S.contato.tel)}"></div></div><button class="btn sec" style="margin-top:12px">Salvar</button></form>
<h2>Integração com o CNJ (DataJud)</h2><form id="f-proxy"><p class="mut">A consulta de processos usa a API Pública do DataJud por meio de um proxy (ver pasta worker/ do projeto).</p><label for="px">Endereço do proxy</label><input id="px" name="px" type="url" placeholder="https://kunha-datajud.seu-usuario.workers.dev" value="${esc(S.proxy||L_CFG().datajudProxy)}"><button class="btn sec" style="margin-top:12px">Salvar e testar</button><div id="r-proxy"></div></form>
<h2>Aplicativo</h2>${deferredInstall?`<button class="btn" data-act="instalar">${ic('down')} Instalar a Kunhã</button>`:`<p class="mut">Para instalar: no Android (Chrome), menu ⋮ > Instalar app. No iPhone (Safari), Compartilhar > Adicionar à Tela de Início.</p>`}<p class="mut">Depois do primeiro acesso, funciona sem internet. O ícone e o nome são discretos.</p>
<h2>Sobre</h2><p class="mut">Projeto independente, sem vínculo com órgãos públicos. Não substitui orientação jurídica. Base legal citada: Decreto nº 12.976/2026, Lei nº 15.409/2026, Lei Maria da Penha e Código Penal. Inspirado em guias de segurança digital da Chayn, PEN America e Coalition Against Stalkerware, com texto próprio.</p>`;

/* ---------- relógios ---------- */
function tick(){
  if(rota==='caso'){const c=caso(),el=$('#clock');if(c&&c.enviado&&el){
    const tot=L.TIPOS[c.tipo].h*36e5,r=c.enviado+tot-Date.now(),rel=$('#rel'),segs=$$('#segs i'),p=n=>String(n).padStart(2,'0');
    if(c.status==='conteúdo removido'){el.textContent='Resolvido';el.setAttribute('aria-label','Prazo encerrado: conteúdo removido');rel?.classList.add('done');$('#msg').textContent='O conteúdo saiu do ar. Guarde o dossiê mesmo assim.';$('#proximos').hidden=true}
    else{const s=Math.abs(Math.floor(r/1000)),hh=Math.floor(s/3600),mm=Math.floor(s/60)%60,ss=s%60;
      el.innerHTML=(r<0?'+':'')+p(hh)+':'+p(mm)+'<small>:'+p(ss)+'</small>';
      el.setAttribute('aria-label',(r<0?'Prazo vencido há ':'Faltam ')+hh+' hora(s) e '+mm+' minuto(s)');
      rel?.classList.toggle('late',r<0);
      const on=Math.min(24,Math.floor((1-Math.max(0,r)/tot)*24));segs.forEach((x,i)=>{x.className=i<on?'on':i===on&&r>0?'now':''});
      $('#msg').textContent=r<0?'Prazo de referência vencido. Veja os próximos passos.':'restam para a plataforma remover o conteúdo';$('#proximos').hidden=!(r<0||c.status)}}}
  if(checkin){const r=checkin.fim-Date.now(),el=$('#ck-clock');
    if(el){const s=Math.max(0,Math.floor(r/1000));el.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
    if(r<=0&&!checkin.disparado){checkin.disparado=true;alertaCheckin()}}
}
setInterval(tick,1000);
function alertaCheckin(){
  navigator.vibrate?.([400,200,400,200,800]);document.dispatchEvent(new CustomEvent('lumina:alert'));
  try{if(Notification.permission==='granted')navigator.serviceWorker?.ready.then(r=>r.showNotification('Kunhã',{body:'Está tudo bem? Confirme seu check-in.',icon:'icons/icon-192.png',tag:'checkin',requireInteraction:true}))}catch(e){}
  if(rota!=='encontro')ir('encontro');setTimeout(()=>{const ck=$('#ck');if(ck)ck.innerHTML=`<h3 style="color:var(--acc)">Está tudo bem?</h3><p>O tempo do check-in acabou.</p><div class="row"><button class="btn" data-act="ck-ok">${ic('check')} Estou bem</button><button class="btn danger" data-act="ck-alerta">Avisar minha pessoa de confiança</button></div><div class="sos"><a href="tel:190">${ic('phone')} Ligar 190</a></div>`},100);
}
async function posicao(){return new Promise(res=>{if(!navigator.geolocation)return res('');navigator.geolocation.getCurrentPosition(p=>res(`https://maps.google.com/?q=${p.coords.latitude.toFixed(5)},${p.coords.longitude.toFixed(5)}`),()=>res(''),{timeout:8000,enableHighAccuracy:true})})}
async function enviarMsg(txt,via,tel){
  const t=(tel||'').replace(/\D/g,'');
  if(via==='share'&&navigator.share){try{await navigator.share({text:txt});return}catch(e){return}}
  if(via==='sms'){location.href=`sms:${t}${/iPhone|iPad/.test(navigator.userAgent)?'&':'?'}body=${enc(txt)}`;return}
  window.open(`https://wa.me/${t?(t.length<=11?'55'+t:t):''}?text=${enc(txt)}`,'_blank','noopener');
}

/* ---------- eventos ---------- */
const A={
  demo:async()=>{const id=Date.now();S.casos.unshift({id,criado:id,tipo:'intimo',risco:false,plataforma:'Rede Exemplo (fictícia)',link:'https://exemplo.test/post/123',perfil:'@perfil_ficticio',quando:local(id-36e5),relato:'Caso fictício: montagem íntima falsa publicada sem consentimento.',arquivos:[{nome:'print-ficticio.png',hash:await sha(new TextEncoder().encode('demo'))}],registros:[{data:id-30*6e4,desc:'Amiga avisou que a montagem estava circulando',link:''}],nome:'Maria Exemplo',contato:'maria@exemplo.test',qualidade:'a própria vítima'});await salvar();ir('caso/'+id)},
  menor:()=>{location.hash='#/menor'},
  'proc-demo':()=>{const el=$('#r-proc');if(el)el.innerHTML=procHTML(PROC_DEMO,{fmt:'0801234-56.2024.8.10.0001 (fictício)',alias:'tjma'},true)},
  secao:b=>{const h=document.getElementById(b.dataset.sec);if(h){h.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('a-motion')?'auto':'smooth',block:'start'});h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}},
  copiar:b=>copiar($('#texto').textContent,b),
  partilhar:async()=>{const t=$('#texto').textContent;if(navigator.share){try{await navigator.share({title:'Notificação',text:t})}catch(e){}}else copiar(t)},
  pular:async()=>{const c=caso();c.enviado=Date.now()-L.TIPOS[c.tipo].h*36e5-60000;c.simulado=true;delete c.status;await salvar();render()},
  verdossie:async()=>{const p=$('#dtexto');p.textContent=await dossie(caso());p.hidden=false;p.scrollIntoView({behavior:'smooth'})},
  dossie:async b=>{const data=await dossie(caso());try{const dl=window.claude?await window.claude.use?.('downloads'):null;if(dl)await dl.save({filename:'dossie-kunha.txt',data});else baixar('dossie-kunha.txt',data)}catch(e){b.textContent='Download não concluído. Use "Ver como texto".'}},
  imprimir:async()=>{const p=$('#dtexto');p.textContent=await dossie(caso());p.hidden=false;print()},
  apagar:b=>confirma(b,async()=>{S.casos=S.casos.filter(x=>x!==caso());await salvar();ir('casos')}),
  tudo:b=>confirma(b,()=>{S=structuredClone(BASE);KEY=null;try{localStorage.removeItem('lumina');localStorage.removeItem('lumina.enc')}catch(e){}caches?.keys().then(k=>k.forEach(n=>n.includes('dados')&&caches.delete(n)));toast('Tudo apagado deste aparelho.');ir('inicio')}),
  semdados:()=>{locked=false;S=structuredClone(BASE);render()},
  esqueci:b=>confirma(b,()=>{localStorage.removeItem('lumina.enc');locked=false;S=structuredClone(BASE);render()}),
  tirarpin:async()=>{S.pin=false;KEY=null;await salvar();toast('PIN removido');render()},
  instalar:async()=>{if(deferredInstall){deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;render()}},
  'ck-ok':()=>{checkin=null;toast('Que bom! Check-in encerrado.');render()},
  'ck-alerta':async()=>{if(L.sos&&L.sos.dados().contatos.length){ir('sos');return setTimeout(()=>L.sos.disparar(),200)}const loc=await posicao();enviarMsg(`ALERTA: preciso de ajuda. ${S.contato.nome?S.contato.nome+', ':''}me ligue agora.${loc?' Minha localização: '+loc:''}`,'wa',S.contato.tel)},
  'golpes-reset':async()=>{S.golpes={};await salvar();render()},
  'vig-caso':()=>{F={arquivos:[],tipo:'perseguicao',risco:false,plataforma:'Celular / contas',link:'Aparelho próprio',relato:'Encontrei sinais de monitoramento no meu celular: '+Object.entries(S.vig.itens).filter(([,v])=>v==='achei').map(([k])=>k).join('; ')+'.'};passo=3;ir('agir')}
};
function confirma(b,fn){if(b.dataset.ok){fn()}else{b.dataset.ok=1;b.textContent='Toque de novo para confirmar. Não dá para desfazer.'}}

document.addEventListener('click',async e=>{
  const b=e.target.closest('button,[data-go]');if(!b)return;const d=b.dataset;
  if(b.id==='sair')return sair();
  if(b.id==='tema')return tema();
  if(d.go){e.preventDefault();if(d.go==='agir'){passo=1;F={arquivos:[]}}return ir(d.go)}
  if(d.act&&A[d.act])return A[d.act](b);
  if(d.risco!==undefined){F.risco=d.risco==='1';passo=2;return render()}
  if(d.st){const c=caso();c.status=d.st;await salvar();return render()}
  if(d.sinal!==undefined){S.vig.r[d.sinal]=d.v;await salvar();const y=scrollY;render.foco=false;render();scrollTo(0,y);return}
  if(d.item){S.vig.itens[d.item]=d.v;S.vig.ultimo=Date.now();await salvar();const y=scrollY;render.foco=false;render();scrollTo(0,y);toast(d.v==='ok'?'Marcado como verificado':'Anotado como suspeito');return}
  if(d.so){S.vig.so=d.so;await salvar();render.foco=false;return render()}
  if(d.saida){S.saida=d.saida;await salvar();render.foco=false;return render()}
  if(d.golpe!==undefined){S.golpes[d.golpe]=+d.v;await salvar();const y=scrollY;render.foco=false;render();scrollTo(0,y);return}
  if(d.ck){checkin={fim:Date.now()+(+d.ck)*6e4};try{if('Notification' in window&&Notification.permission==='default')await Notification.requestPermission()}catch(x){}toast('Check-in iniciado');render.foco=false;return render()}
});
document.addEventListener('change',async e=>{const t=e.target;
  if(t.id==='guardar'){S.guardar=t.checked;if(!t.checked){S.pin=false;KEY=null}await salvar();toast(t.checked?'Seus dados serão guardados neste aparelho.':'Nada será guardado.');render.foco=false;render()}
  if(t.dataset.ck2!==undefined){const i=+t.dataset.ck2;S.check=t.checked?[...new Set([...S.check,i])]:S.check.filter(x=>x!==i);await salvar();const y=scrollY;render.foco=false;render();scrollTo(0,y)}
  if(t.id==='arq'){for(const f of t.files)F.arquivos.push({nome:f.name,tamanho:f.size,hash:await sha(await f.arrayBuffer())});const l=$('#lista');if(l)l.innerHTML=listaArq(F.arquivos)}
});
document.addEventListener('submit',async e=>{e.preventDefault();const f=e.target,v=Object.fromEntries(new FormData(f)),btn=e.submitter;
  const res=(id,h)=>{const el=$('#'+id);if(el)el.innerHTML=h};
  switch(f.id){
  case 'f-unlock':try{await desbloquear(v.pin);render()}catch(x){$('#pin-erro').hidden=false;$('#pin').value=''}break;
  case 'f-agir':Object.assign(F,v);if(passo<4){passo++;render();scrollTo(0,0)}else{const id=Date.now();S.casos.unshift({...F,id,criado:id,registros:[]});F={};passo=1;await salvar();ir('caso/'+id)}break;
  case 'f-envio':{const c=caso();c.enviado=new Date(v.env).getTime();c.protocolo=v.prot;delete c.simulado;await salvar();render();break}
  case 'f-reg':{const c=caso();(c.registros=c.registros||[]).push({data:new Date(v.data).getTime(),desc:v.desc,link:v.link});c.registros.sort((a,b)=>a.data-b.data);await salvar();render.foco=false;render();break}
  case 'f-consent':consent=true;render();scrollTo(0,0);break;
  case 'f-proc':{const p=cnjParse(v.np);if(p.erro){res('r-proc',`<div class="card alert" style="margin-top:12px">${esc(p.erro)}</div>`);break}
    res('r-proc',`<p class="mut" style="margin-top:12px">Consultando ${esc(p.nome)} · ${esc(p.alias.toUpperCase())} no DataJud…</p>`);
    try{const j=await datajud(p);res('r-proc',procHTML(j,p))}catch(x){
      const site=p.alias.startsWith('tj')?`https://www.${p.alias}.jus.br`:p.alias.startsWith('trf')?`https://www.${p.alias}.jus.br`:p.alias.startsWith('trt')?`https://www.${p.alias}.jus.br`:'https://www.cnj.jus.br';
      res('r-proc',`<div class="card warn" style="margin-top:12px"><b>${x.message==='SEM_PROXY'?'A consulta automática ainda não foi ativada neste aparelho.':'O CNJ não respondeu agora.'}</b><p class="mut">Número válido: <b>${esc(p.fmt)}</b> · ${esc(p.nome)} (${esc(p.alias.toUpperCase())}). ${x.message==='SEM_PROXY'?'Configure o proxy do DataJud em Ajustes.':'Tente de novo em instantes.'} Enquanto isso, consulte direto no site do tribunal.</p>${ext(site,'Abrir site do '+p.alias.toUpperCase())}</div>`)}
    break}
  case 'f-nome':{const n=v.nm.trim(),q=enc(n),qq=enc('"'+n+'"'),tj=L.tjDaUF(v.uf);
    res('r-nome',`<ul class="index" style="margin-top:22px">
    ${[['Tribunal de Justiça · '+v.uf,`https://www.${tj}.jus.br`,'Consulta processual pública do estado (procure "Consulta processual" no site).'],
       ['Escavador',`https://www.escavador.com/busca?q=${qq}`,'Agrega diários oficiais e processos públicos.'],
       ['Jusbrasil',`https://www.jusbrasil.com.br/busca?q=${qq}`,'Processos, diários oficiais e jurisprudência.'],
       ['Mandados de prisão (BNMP/CNJ)','https://portalbnmp.cnj.jus.br/#/pesquisa-peca','Pesquise pelo nome completo.'],
       ['Portal da Transparência',`https://portaldatransparencia.gov.br/busca?termo=${q}`,'Ele diz que é servidor público federal? Confira aqui.'],
       ['Proclamas de casamento',`https://www.google.com/search?q=${qq}+proclamas`,'Editais de casamento publicados por cartórios e diários.'],
       ['Notícias',`https://www.google.com/search?tbm=nws&q=${qq}`,'Reportagens que citam o nome.']]
     .map(([t,u,d],i)=>`<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer"><span class="n">${String(i+1).padStart(2,'0')}</span><span><b>${esc(t)}</b><small>${esc(d)}</small></span>${ic('ext')}</a></li>`).join('')}</ul>
    <p class="mut" style="margin-top:10px">Nome igual não é a mesma pessoa. Confira data de nascimento, cidade e nome da mãe antes de qualquer conclusão.</p>`);break}
  case 'f-cnpj':{const c=v.cn.replace(/\D/g,'');if(c.length!==14){res('r-cnpj','<div class="card alert" style="margin-top:12px">O CNPJ tem 14 dígitos.</div>');break}
    res('r-cnpj','<p class="mut" style="margin-top:12px">Consultando a Receita Federal…</p>');
    try{const r=await fetch('https://brasilapi.com.br/api/cnpj/v1/'+c);if(r.status===404){res('r-cnpj','<div class="card alert" style="margin-top:12px"><b>CNPJ não encontrado na Receita.</b> Se ele te passou esse número, desconfie.</div>');break}if(!r.ok)throw 0;const j=await r.json();
      const alvo=(v.cs||'').trim().toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g,'');const socios=j.qsa||[];
      const bate=alvo?socios.filter(s=>{const n=(s.nome_socio||'').toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g,'');return alvo.split(/\s+/).filter(w=>w.length>2).every(w=>n.includes(w))}):[];
      res('r-cnpj',`<article class="rec" style="margin-top:12px"><div class="rh"><span>Receita Federal · via BrasilAPI</span><span class="chip live">Dados oficiais</span></div><div class="rb"><h3>${esc(j.razao_social)}</h3><span class="chip ${j.descricao_situacao_cadastral==='ATIVA'?'ok':'bad'} pst">${esc(j.descricao_situacao_cadastral)}</span><dl class="kv"><div><dt>Nome fantasia</dt><dd>${esc(j.nome_fantasia||'-')}</dd></div><div><dt>Abertura</dt><dd>${esc(j.data_inicio_atividade?new Date(j.data_inicio_atividade+'T12:00').toLocaleDateString('pt-BR'):'-')}</dd></div><div class="wide"><dt>Atividade</dt><dd>${esc(j.cnae_fiscal_descricao||'-')}</dd></div><div><dt>Cidade</dt><dd>${esc(j.municipio)}/${esc(j.uf)}</dd></div><div><dt>Porte</dt><dd>${esc(j.porte||'-')}</dd></div></dl>
      <span class="label" style="margin:16px 0 0">Quadro de sócios</span>${socios.length?`<ul class="list">${socios.map(s=>`<li>${bate.includes(s)?`<span class="st ok" role="img" aria-label="nome confere">${ic('check')}</span>`:'<span class="st" aria-hidden="true"></span>'} <span><b>${esc(s.nome_socio)}</b><br><span class="mut">${esc(s.qualificacao_socio||'')}</span></span></li>`).join('')}</ul>`:'<p class="mut">Sem sócios listados (empresa individual ou MEI).</p>'}
      ${alvo?`<div class="res"><b>${bate.length?'O nome informado aparece no quadro de sócios.':'O nome informado NÃO aparece no quadro de sócios.'}</b> ${bate.length?'':'MEI e empresário individual podem não listar sócios.'}</div>`:''}</div></article>`)}
    catch(x){res('r-cnpj','<div class="card warn" style="margin-top:12px">Não foi possível consultar agora. Verifique sua internet. Alternativa oficial: site da Receita Federal (Comprovante de Inscrição do CNPJ).</div>')}break}
  case 'f-cpf':res('r-cpf',cpfValido(v.cp)?'<div class="res" style="border-color:var(--ok)"><b>CPF matematicamente válido.</b> <span class="mut">Isso não confirma a quem pertence.</span></div>':'<div class="res" style="border-color:var(--acc)"><b>CPF inválido.</b> <span class="mut">Esse número não existe. Se foi ele quem passou, desconfie.</span></div>');break;
  case 'f-ddd':{let d=v.dd.replace(/\D/g,'');if(d.startsWith('55')&&d.length>11)d=d.slice(2);d=d.replace(/^0/,'').slice(0,2);if(d.length<2){res('r-ddd','<p class="mut">Digite ao menos o DDD.</p>');break}
    try{const r=await fetch('https://brasilapi.com.br/api/ddd/v1/'+d);if(!r.ok)throw r.status;const j=await r.json();res('r-ddd',`<div class="res"><b>DDD ${esc(d)}: ${esc(j.state)}</b><br><span class="mut">${esc((j.cities||[]).slice(0,8).map(c=>c[0]+c.slice(1).toLowerCase()).join(', '))}${(j.cities||[]).length>8?' e outras':''}</span><br><span class="mut">Números podem ser portados entre operadoras, mas o DDD indica a região de origem.</span></div>`)}
    catch(x){res('r-ddd',x===404?'<div class="res" style="border-color:var(--acc)"><b>DDD inexistente.</b></div>':'<p class="mut">Não foi possível consultar agora.</p>')}break}
  case 'f-plano':{const via=btn?.value||'wa';const loc=v.loc?await posicao():'';const txt=`Meu plano de encontro (Kunhã):\nCom: ${v.pc||'-'}\nOnde: ${v.pl||'-'}\nQuando: ${v.ph?dt(v.ph):'-'}${loc?'\nMinha localização agora: '+loc:''}\nSe eu não der notícia, me ligue. Se eu disser a palavra combinada, chame ajuda.`;if(v.ct){S.contato.tel=v.ct;await salvar()}enviarMsg(txt,via,v.ct);break}
  case 'f-pin':if(!/^\d{4,12}$/.test(v.pin)){toast('Use de 4 a 12 números.');break}await definirPin(v.pin);toast('PIN ativado. Seus dados estão cifrados.');render();break;
  case 'f-contato':S.contato={nome:v.nome,tel:v.tel};await salvar();toast('Contato salvo');break;
  case 'f-proxy':{S.proxy=v.px.trim();await salvar();if(!S.proxy){res('r-proxy','<p class="mut">Proxy removido.</p>');break}
    res('r-proxy','<p class="mut">Testando…</p>');try{const r=await fetch(S.proxy.replace(/\/$/,'')+'/health');res('r-proxy',r.ok?'<div class="res" style="border-color:var(--ok)"><b>Conectado ao proxy do DataJud.</b></div>':'<div class="res" style="border-color:var(--acc)">O proxy respondeu com erro '+r.status+'.</div>')}catch(x){res('r-proxy','<div class="res" style="border-color:var(--acc)">Não foi possível alcançar o proxy.</div>')}break}
  }
});

/* saída rápida e tema */
function sair(){
  checkin=null;F={};
  if(S.saida==='disfarce'){$('#disfarce').hidden=false;document.title='Lista de compras';speechSynthesis?.cancel();return}
  S=structuredClone(BASE);KEY=null;speechSynthesis?.cancel();
  $('#app').innerHTML='';location.replace('https://www.google.com/search?q=previs%C3%A3o+do+tempo');
}
L.sair=sair;
let esc1=0;addEventListener('keydown',e=>{if(e.key==='Escape'){const n=Date.now();if(n-esc1<800)sair();esc1=n}});
let toques=0;$('#voltar').addEventListener('click',()=>{if(++toques>=3){toques=0;$('#disfarce').hidden=true;document.title='Kunhã'}setTimeout(()=>toques=0,1500)});
function tema(){const h=document.documentElement,t=h.dataset.theme==='light'?'dark':'light';h.dataset.theme=t;try{localStorage.setItem('lumina.tema',t)}catch(e){}pintarTema()}
function pintarTema(){const l=document.documentElement.dataset.theme==='light';$('#tema').innerHTML=ic(l?'moon':'sun');$('meta[name=theme-color]').content=l?'#FFFFFF':'#120D1F'}
L.tema=t=>{document.documentElement.dataset.theme=t;try{localStorage.setItem('lumina.tema',t)}catch(e){}pintarTema()};
try{const t=localStorage.getItem('lumina.tema')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t}catch(e){}
addEventListener('scroll',()=>document.documentElement.classList.toggle('scrolled',scrollY>8),{passive:true});

$('#sair').innerHTML=ic('exit')+'<span>Saída rápida</span>';pintarTema();
document.addEventListener('lumina:render',()=>{if(rota==='vigilancia'&&arg==='raiox')raiox()});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e});
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));

/* Kunhã · Botão SOS
   Um toque: pega a localização pelo GPS (funciona sem internet) e abre o SMS já escrito
   para todos os contatos de confiança. SMS usa a rede do celular, não a internet.
   Os contatos ficam guardados à parte (chave lumina.sos), sem PIN, para o SOS funcionar
   mesmo com o app bloqueado. */

{
const SOSK='lumina.sos';
const vazio=()=>({nome:'',contatos:[],msg:'',ult:null});
let SOS=vazio();
try{SOS=Object.assign(vazio(),JSON.parse(localStorage.getItem(SOSK)||'{}'))}catch(e){}
const gravar=()=>{try{localStorage.setItem(SOSK,JSON.stringify(SOS))}catch(e){}};
const dig=t=>(t||'').replace(/\D/g,'');
const intl=t=>{const d=dig(t);if(!d)return '';if(d.startsWith('55')&&d.length>=12)return '+'+d;return d.length<=11?'+55'+d.replace(/^0+/,''):'+'+d};
const iOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const hora=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
const MSG_PADRAO='SOCORRO! Estou em perigo e preciso de ajuda agora. Chame a polícia (190).';

function migrar(){if(!SOS.contatos.length&&S.contato?.tel){SOS.contatos.push({nome:S.contato.nome||'Pessoa de confiança',tel:S.contato.tel});gravar()}}

function texto(pos,antiga){
  const quem=SOS.nome?`Aqui é ${SOS.nome}. `:'';
  let t=`${quem}${SOS.msg||MSG_PADRAO}`;
  if(pos){const ll=`${pos.lat.toFixed(5)},${pos.lon.toFixed(5)}`;
    t+=`\n${antiga?'Última localização conhecida':'Minha localização'} (${hora(pos.t)}${pos.acc?', precisão ~'+Math.round(pos.acc)+' m':''}):\nhttps://maps.google.com/?q=${ll}\nCoordenadas: ${ll}`}
  else t+='\nNão consegui pegar minha localização. Me ligue.';
  return t+'\nEnviado pela Kunhã.';
}
function smsURL(txt){
  const n=SOS.contatos.map(c=>intl(c.tel)).filter(Boolean);
  if(iOS)return n.length>1?`sms:/open?addresses=${n.join(',')}&body=${encodeURIComponent(txt)}`:`sms:${n[0]||''}&body=${encodeURIComponent(txt)}`;
  return `sms:${n.join(',')}?body=${encodeURIComponent(txt)}`;
}
function gps(ms){return new Promise(res=>{if(!navigator.geolocation)return res(null);let ok=false;
  const fim=setTimeout(()=>{if(!ok){ok=true;res(null)}},ms);
  navigator.geolocation.getCurrentPosition(p=>{if(ok)return;ok=true;clearTimeout(fim);res({lat:p.coords.latitude,lon:p.coords.longitude,acc:p.coords.accuracy,t:Date.now()})},
    ()=>{if(ok)return;ok=true;clearTimeout(fim);res(null)},{enableHighAccuracy:true,timeout:ms,maximumAge:120000})})}

let ultimoTexto='';
async function disparar(){
  migrar();
  if(!SOS.contatos.length){toast('Cadastre pelo menos um contato de confiança.');const f=$('#sos-nome-c');if(f)f.focus();return}
  const st=$('#sos-st');
  // 1. Mensagem sem localização já fica pronta: se o GPS demorar, ela pode enviar assim mesmo.
  ultimoTexto=texto(null);
  if(st)st.innerHTML=painel(false);
  if(navigator.vibrate)try{navigator.vibrate([120,60,120])}catch(e){}
  // 2. GPS: funciona sem internet, mas pode levar alguns segundos ao ar livre.
  const pos=await gps(9000);
  let antiga=false,p=pos;
  if(!p&&SOS.ult){p=SOS.ult;antiga=true}
  if(pos){SOS.ult=pos;gravar()}
  ultimoTexto=texto(p,antiga);
  if(st)st.innerHTML=painel(true,p,antiga);
  // 3. Abre o app de mensagens com tudo preenchido. Ela só toca em Enviar.
  location.href=smsURL(ultimoTexto);
}
function painel(pronto,p,antiga){
  const wa=SOS.contatos.filter(c=>dig(c.tel));
  return `<div class="card alert sos-panel" role="status" aria-live="assertive">
  <b>${pronto?(p?(antiga?'Localização antiga anexada.':'Localização anexada.'):'Sem localização.'):'Pegando sua localização…'}</b>
  <p class="mut" style="margin:6px 0 12px">${pronto?'O app de mensagens abriu com o texto pronto. Toque em <b>Enviar</b>. Se não abriu, use o botão abaixo.':'Se demorar, envie agora mesmo sem a localização.'}</p>
  <a class="btn danger" href="${esc(smsURL(ultimoTexto))}">${ic('chat')} ${pronto?'Abrir SMS de novo':'Enviar SMS agora, sem localização'}</a>
  <div class="sos"><a href="tel:190">${ic('phone')} Ligar 190</a>${wa.map(c=>`<a class="alt" href="https://wa.me/${intl(c.tel).slice(1)}?text=${encodeURIComponent(ultimoTexto)}" target="_blank" rel="noopener noreferrer">${ic('chat')} WhatsApp ${esc(c.nome||'')}</a>`).join('')}</div>
  </div>`;
}

V.sos=()=>{migrar();const tem=SOS.contatos.length;
return `<span class="eyebrow">SOS · emergência</span>
<h1>Pedir <em>socorro.</em></h1>
<p class="lead">Um toque envia um SMS com a sua localização para ${tem?`<b>${tem} contato${tem>1?'s':''} de confiança</b>`:'as pessoas que você cadastrar'}. Funciona sem internet: o GPS e o SMS usam o sinal do celular.</p>
<button class="sos-big" data-act="sos" ${tem?'':'aria-describedby="sos-falta"'}><span class="sos-ring" aria-hidden="true"></span><b>SOS</b><small>Enviar socorro</small></button>
${tem?'':'<p id="sos-falta" class="note" style="justify-content:center">Cadastre um contato abaixo para ativar.</p>'}
<div id="sos-st"></div>
<div class="sos" style="justify-content:center"><a href="tel:190">${ic('phone')} Ligar 190</a><a class="alt" href="tel:180">${ic('phone')} Ligue 180</a></div>

<h2>Contatos de confiança</h2>
${tem?`<ul class="list sos-list">${SOS.contatos.map((c,i)=>`<li>${ic('users')}<span><b>${esc(c.nome||'Sem nome')}</b><br><span class="mut">${esc(c.tel)}</span></span><button class="icon-btn" data-act="sos-del" data-i="${i}" aria-label="Remover ${esc(c.nome||c.tel)}">${ic('trash')}</button></li>`).join('')}</ul>`:''}
${tem<5?`<form id="f-sos-c" class="card" style="margin-top:12px"><div class="row"><div><label for="sos-nome-c" style="margin-top:0">Nome (ex.: Mãe)</label><input id="sos-nome-c" name="nome" autocomplete="off" required></div><div><label for="sos-tel-c" style="margin-top:0">Celular com DDD</label><input id="sos-tel-c" name="tel" inputmode="tel" autocomplete="off" placeholder="(98) 99999-9999" required minlength="10"></div></div><button class="btn sec" style="margin-top:12px">${ic('users')} Adicionar contato</button></form>`:'<p class="mut">Limite de 5 contatos.</p>'}

<h2>Mensagem</h2>
<form id="f-sos-m"><label for="sos-meu">Seu nome (aparece no início)</label><input id="sos-meu" name="nome" value="${esc(SOS.nome)}" autocomplete="off">
<label for="sos-msg">Texto do pedido de socorro</label><textarea id="sos-msg" name="msg" rows="3">${esc(SOS.msg||MSG_PADRAO)}</textarea>
<p class="mut" style="font-size:.86rem;margin-top:8px">A localização (link do mapa e coordenadas) entra sozinha no fim. Se o GPS falhar, vai a última localização conhecida.</p>
<button class="btn sec" style="margin-top:12px">Salvar mensagem</button></form>
<button class="btn ghost" data-act="sos-teste" style="margin-top:12px">Ver como a mensagem fica</button><pre id="sos-prev" class="mono" hidden></pre>

<h2>Envio 100% automático</h2>
<p class="mut">Um site não pode mandar SMS sozinho: o celular sempre pede o toque em Enviar. Para envio sem nenhum toque, ligue o recurso do próprio celular. Ele também funciona com o app fechado e sem internet.</p>
<details><summary><b>iPhone · Atalho "Kunhã SOS"</b></summary><ol class="steps">
<li>Abra o app <b>Atalhos</b> > <b>+</b> (novo atalho).</li>
<li>Adicione a ação <b>Obter Localização Atual</b>.</li>
<li>Adicione <b>Enviar Mensagem</b>: escreva "SOCORRO! Estou em perigo" e insira a variável <i>Localização Atual</i>. Escolha os contatos.</li>
<li>Toque na seta da ação e <b>desligue "Mostrar ao Executar"</b>. Assim a mensagem sai sem confirmação.</li>
<li>Ative pelo <b>Toque Traseiro</b>: Ajustes > Acessibilidade > Toque > Toque Traseiro > Toque triplo > Kunhã SOS. Ou diga "E aí Siri, Kunhã SOS".</li>
<li>O iPhone também tem o <b>SOS de Emergência</b>: segure o botão lateral e um botão de volume. Ele liga para o 190 e avisa seus contatos de emergência com a localização (Ajustes > SOS de Emergência e app Saúde > Ficha Médica).</li></ol></details>
<details><summary><b>Android · SOS de emergência</b></summary><ol class="steps">
<li>Configurações > <b>Segurança e emergência</b> > <b>SOS de emergência</b> (Samsung: <b>Enviar mensagens SOS</b>).</li>
<li>Escolha os contatos e ligue <b>Compartilhar localização</b>.</li>
<li>Ative por <b>5 toques no botão lateral</b> (Samsung: 3 ou 5). O celular envia SMS com a localização sozinho.</li>
<li>Atalho rápido: toque e segure o ícone da Kunhã na tela inicial > <b>SOS</b>.</li></ol></details>
<p class="note" style="margin-top:18px">${ic('lock')}<span>Os contatos e a mensagem ficam só neste aparelho, fora do PIN, para o SOS funcionar mesmo com o app bloqueado. <button class="link" data-act="sos-limpar">Apagar dados do SOS</button></span></p>`};

Object.assign(A,{
  sos:()=>disparar(),
  'sos-del':async b=>{SOS.contatos.splice(+b.dataset.i,1);gravar();render.foco=false;render();toast('Contato removido')},
  'sos-teste':()=>{const p=$('#sos-prev');p.textContent=texto(SOS.ult||{lat:-2.53073,lon:-44.30278,acc:12,t:Date.now()},false)+(SOS.ult?'':'\n\n(localização de exemplo)');p.hidden=false},
  'sos-limpar':()=>{if(!confirm('Apagar contatos e mensagem do SOS?'))return;SOS=vazio();localStorage.removeItem(SOSK);render.foco=false;render();toast('Dados do SOS apagados')},
});
document.addEventListener('submit',e=>{const f=e.target;if(!/^f-sos/.test(f.id))return;e.preventDefault();const v=Object.fromEntries(new FormData(f));
  if(f.id==='f-sos-c'){if(dig(v.tel).length<10)return toast('Informe o celular com DDD.');SOS.contatos.push({nome:v.nome.trim(),tel:v.tel.trim()});gravar();render.foco=false;render();toast('Contato adicionado')}
  if(f.id==='f-sos-m'){SOS.nome=v.nome.trim();SOS.msg=v.msg.trim()===MSG_PADRAO?'':v.msg.trim();gravar();toast('Mensagem salva')}
});
L.sos={disparar,texto,smsURL,dados:()=>SOS};
TITULOS.sos='SOS';
if(location.hash==='#/sos/agora')setTimeout(()=>disparar(),400);
addEventListener('hashchange',()=>{if(location.hash==='#/sos/agora')setTimeout(()=>disparar(),300)});
}

render.foco=false;render();
})();
