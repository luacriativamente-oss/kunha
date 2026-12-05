'use strict';
/* Lumina — núcleo: estado, armazenamento cifrado, rotas e módulos */
(()=>{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dt=t=>t?new Date(t).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}):'-';
const local=t=>{const d=new Date(t-new Date(t).getTimezoneOffset()*6e4);return d.toISOString().slice(0,16)};
const enc=encodeURIComponent;
const ext=(href,txt,cls='btn sec')=>`<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${txt} ${ic('ext')}</a>`;

/* ---------- ícones ---------- */
const P={
 home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
 folder:'<path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
 radar:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12 19 5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
 shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
 life:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m5.6 5.6 3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6"/>',
 phone:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/>',
 exit:'<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l-5-5 5-5M5 12h12"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 moon:'<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10"/>',
 star:'<path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" fill="currentColor" stroke="none"/>',
 heart:'<path d="M12 21s-8-5-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 6-8 11-8 11"/>',
 lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 file:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
 down:'<path d="M12 3v12m-5-5 5 5 5-5M4 21h16"/>',
 trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>',
 ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />',
 users:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/>',
 building:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>',
 id:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.5"/><path d="M5.5 16a3.5 3.5 0 0 1 7 0M15 10h3M15 14h3"/>',
 image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
 ring:'<circle cx="12" cy="14" r="7"/><path d="m9 3 3 4 3-4"/>',
 gavel:'<path d="m14 13-8 8-3-3 8-8M13 6l5 5M10 9l5-5 5 5-5 5z"/>',
 map:'<path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12"/><circle cx="12" cy="9" r="2.5"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
 check:'<path d="m5 12 5 5 9-10"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
 wifi:'<path d="M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/>',
 print:'<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6z"/>'
};
const ic=(n,c='')=>`<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n]||''}</svg>`;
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
  return `<a class="brand nav-brand" href="#/inicio"><span class="mark">${ic('star')}</span><span>Lumina</span></a>`+NAV.map(([k,t,i])=>{
    const on=rota===k||(k==='casos'&&rota==='caso')||(k==='agir'&&rota==='agir');
    return `<a href="#/${k}" class="${on?'on':''} ${MOBILE.includes(k)?'':'desk'}" ${on?'aria-current="page"':''}>${ic(i)}<span>${t}</span></a>`}).join('');
}
const deskCss=document.createElement('style');deskCss.textContent='@media (max-width:959px){.nav a.desk{display:none}}';document.head.append(deskCss);

function render(){
  lerRota();
  const app=$('#app');
  app.innerHTML=`<div class="view">${locked?V.lock():V[rota]()}</div>`;
  $('#nav').innerHTML=navHTML();$('#nav').hidden=locked;
  document.title=locked?'Lumina':(TITULOS[rota]||'Lumina')+' · Lumina';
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
async function dossie(c){const corpo=`DOSSIÊ DO CASO · LUMINA
Gerado em ${dt(Date.now())}

LINHA DO TEMPO
Fato: ${dt(c.quando)}
Registro na Lumina: ${dt(c.criado)}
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
function procHTML(j,p){
  const hits=j?.hits?.hits||[];
  if(!hits.length)return `<div class="card warn"><b>Nenhum processo público com esse número no ${p.alias.toUpperCase()}.</b><p class="mut">Processos em segredo de justiça (comuns em violência doméstica) não aparecem na API pública. Isso não significa que o processo não existe.</p></div>`;
  return hits.map(h=>{const s=h._source||{};const mov=(s.movimentos||[]).slice().sort((a,b)=>(b.dataHora||'').localeCompare(a.dataHora||'')).slice(0,6);
   return `<div class="card glow"><span class="chip live">Dados oficiais · DataJud/CNJ</span><h3 style="margin-top:10px">${esc(s.classe?.nome||'Classe não informada')}</h3>
   <dl class="kv"><dt>Processo</dt><dd>${esc(p.fmt)}</dd><dt>Tribunal</dt><dd>${esc(s.tribunal||p.alias.toUpperCase())} · ${esc(s.grau||'')}</dd><dt>Órgão</dt><dd>${esc(s.orgaoJulgador?.nome||'-')}</dd><dt>Ajuizado em</dt><dd>${s.dataAjuizamento?esc(new Date(s.dataAjuizamento).toLocaleDateString('pt-BR')):'-'}</dd><dt>Assuntos</dt><dd>${esc((s.assuntos||[]).flat().map(a=>a?.nome).filter(Boolean).join(', ')||'-')}</dd><dt>Sigilo</dt><dd>${s.nivelSigilo?'nível '+esc(s.nivelSigilo):'público'}</dd><dt>Atualizado</dt><dd>${esc(s.dataHoraUltimaAtualizacao?new Date(s.dataHoraUltimaAtualizacao).toLocaleString('pt-BR'):'-')}</dd></dl>
   ${mov.length?`<h3 style="margin-top:14px">Últimas movimentações</h3><ul class="list">${mov.map(m=>`<li><span class="mut" style="min-width:86px">${m.dataHora?esc(new Date(m.dataHora).toLocaleDateString('pt-BR')):''}</span><span>${esc(m.nome)}</span></li>`).join('')}</ul>`:''}
   <p class="mut" style="margin-top:10px">A API pública do CNJ não informa o nome das partes. Para ver quem são as partes, abra o processo no site do tribunal.</p></div>`}).join('');
}

/* ---------- telas ---------- */
const V={};
V.lock=()=>`<div class="lock"><div class="brand" style="justify-content:center;margin-bottom:20px"><span class="mark">${ic('star')}</span></div><h1 style="font-size:2rem">Bem-vinda de volta</h1><p class="mut">Seus dados estão protegidos por PIN e criptografia neste aparelho.</p>
<form id="f-unlock"><label for="pin" class="sr">PIN</label><input id="pin" name="pin" class="pin" type="password" inputmode="numeric" autocomplete="off" required minlength="4" maxlength="12"><p id="pin-erro" class="mut" style="color:var(--acc)" hidden>PIN incorreto.</p><button class="btn">${ic('lock')} Desbloquear</button></form>
<button class="btn sec" data-act="semdados">Entrar sem meus dados</button><button class="btn sec" data-act="esqueci">Esqueci o PIN (apagar tudo)</button></div>`;

V.inicio=()=>{const ativos=S.casos.filter(c=>c.status!=='conteúdo removido').length,n=S.check.length,pct=Math.round(n/L.CHECK.length*100);
const dias=S.vig.ultimo?Math.floor((Date.now()-S.vig.ultimo)/864e5):null;
return `<span class="eyebrow">Proteção digital para mulheres</span>
<h1>Você não está sozinha.<br><em>Aqui você age com segurança.</em></h1>
<p class="lead">Registre provas, notifique plataformas, verifique com quem você se relaciona e descubra se seu celular está sendo vigiado. Tudo fica no seu aparelho.</p>
<div class="sos"><a href="tel:190">${ic('phone')} Ligar 190</a><a class="alt" href="tel:180">${ic('phone')} Ligue 180</a><a class="alt" href="https://wa.me/556196100180" target="_blank" rel="noopener noreferrer">${ic('chat')} 180 no WhatsApp</a></div>
<div class="grid g3" style="margin-top:22px">
 <button class="tile hero span2" data-go="agir"><span class="ic">${ic('bolt')}</span><b style="font-size:1.35rem">Estou sendo atacada agora</b><small>Guarde a prova com código de integridade, gere a notificação para a plataforma e acompanhe o prazo legal de remoção.</small></button>
 <button class="tile" data-go="vigilancia"><span class="ic">${ic('radar')}</span><b>Estou sendo vigiada?</b><small>Diagnóstico de espionagem no celular, contas e rastreadores.</small></button>
 <button class="tile" data-go="verificar"><span class="ic">${ic('search')}</span><b>Antes de confiar nele</b><small>Processos, mandados, empresa e fotos em fontes públicas oficiais.</small></button>
 <button class="tile" data-go="encontro"><span class="ic">${ic('map')}</span><b>Encontro seguro</b><small>Plano compartilhado e check-in com alerta para quem você confia.</small></button>
 <button class="tile" data-go="protecao"><span class="ic">${ic('shield')}</span><b>Blindagem digital</b><small>Check-up de segurança das suas contas em missões curtas.</small></button>
 <button class="tile" data-go="treino"><span class="ic">${ic('brain')}</span><b>Treino antigolpe</b><small>Reconheça manipulação, sextorsão e golpes em conversas simuladas.</small></button>
 <button class="tile" data-go="casos"><span class="ic">${ic('folder')}</span><b>Meus casos</b><small>${S.casos.length?`${S.casos.length} registrado(s), ${ativos} em acompanhamento.`:'Nenhum caso registrado ainda.'}</small></button>
 <button class="tile" data-go="ajuda"><span class="ic">${ic('life')}</span><b>Rede de apoio</b><small>190, 180, Disque 100 e orientação especializada.</small></button>
</div>
<h2 data-extra>Seu painel</h2>
<div class="grid g3" data-extra>
 <div class="card"><span class="mut">Blindagem</span><div class="stat"><b>${pct}%</b><span class="mut">${n} de ${L.CHECK.length} proteções</span></div><div class="trail">${L.CHECK.map((_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div></div>
 <div class="card"><span class="mut">Último check-up do celular</span><div class="stat"><b>${dias===null?'—':dias+'d'}</b><span class="mut">${dias===null?'nunca feito':dias>30?'faça de novo':'em dia'}</span></div></div>
 <div class="card"><span class="mut">Privacidade</span><div class="stat"><b>${S.pin?ic('lock','').replace('<svg','<svg style="width:28px;height:28px"'):S.guardar?'Local':'Off'}</b></div><span class="mut">${S.pin?'Dados cifrados com PIN.':S.guardar?'Dados salvos sem PIN.':'Nada fica salvo ao fechar.'}</span> <a href="#/config">Ajustar</a></div>
</div>
${!S.casos.length?`<button class="btn sec" data-act="demo" style="margin-top:18px">Carregar caso fictício para demonstração</button>`:''}`};

/* Agir agora — assistente em 4 passos */
V.agir=()=>{if(!F.arquivos)F={arquivos:[]};const tr=`<div class="trail" aria-label="Passo ${passo} de 4">${[1,2,3,4].map(i=>`<i class="${i<=passo?'on':''}"></i>`).join('')}</div><span class="mut">Passo ${passo} de 4</span>`;
if(passo===1)return tr+`<h1>Primeiro, <em>sua segurança.</em></h1><p class="lead">Você está em perigo físico agora?</p>
<button class="btn big danger" data-risco="1">Sim, ou tenho medo de que aconteça</button><button class="btn sec big" data-risco="0">Não no momento, posso continuar</button>
<button class="btn sec" data-act="menor">A pessoa nas imagens tem menos de 18 anos</button>`;
const aviso=F.risco?`<div class="card alert"><b>Sua segurança vem antes do registro.</b><div class="sos"><a href="tel:190">${ic('phone')} 190</a><a class="alt" href="tel:180">${ic('phone')} 180</a></div><span class="mut">Avise alguém de confiança. Você pode continuar o registro depois.</span></div>`:'';
if(passo===2)return tr+aviso+`<h1>O que está acontecendo?</h1><form id="f-agir">${Object.entries(L.TIPOS).map(([k,t])=>`<label class="opt"><input type="radio" name="tipo" value="${k}" required ${F.tipo===k?'checked':''}><span>${t.n}<br><span class="mut">Prazo de referência: ${t.h}h</span></span></label>`).join('')}<button class="btn">Continuar</button></form>`;
if(passo===3)return tr+`<h1>Guarde a prova</h1>${L.PASSOS_TIPO[F.tipo]?`<div class="card glow"><b>Para este caso</b><ol style="margin:8px 0 0;padding-left:20px">${L.PASSOS_TIPO[F.tipo].map(p=>`<li>${p}</li>`).join('')}</ol></div>`:''}
<p class="mut" style="margin-top:14px">Não apague o original. Registre a conversa inteira, inclusive suas respostas.</p><form id="f-agir">
<label for="plataforma">Plataforma</label><input id="plataforma" name="plataforma" required placeholder="Instagram, WhatsApp, X, TikTok..." value="${esc(F.plataforma)}">
<label for="link">Link ou identificação do conteúdo</label><input id="link" name="link" required placeholder="https://... ou número e data da mensagem" value="${esc(F.link)}">
<label for="perfil">Perfil ou número de quem agrediu (se souber)</label><input id="perfil" name="perfil" value="${esc(F.perfil)}">
<label for="quando">Data e hora do fato</label><input id="quando" name="quando" type="datetime-local" required value="${esc(F.quando||local(Date.now()))}">
<label for="relato">O que aconteceu</label><textarea id="relato" name="relato" rows="4" required>${esc(F.relato)}</textarea>
<label for="arq">Prints, áudios ou vídeos</label><input id="arq" type="file" multiple><div id="lista">${listaArq(F.arquivos)}</div>
<p class="mut">${ic('lock').replace('<svg','<svg style="width:14px;height:14px;vertical-align:-2px"')} O arquivo não é enviado nem copiado. A Lumina calcula no seu aparelho o código de integridade (SHA-256). Guarde o arquivo original.</p><button class="btn">Continuar</button></form>`;
return tr+`<h1>Quem está notificando?</h1><form id="f-agir"><label for="nome">Nome completo</label><input id="nome" name="nome" required autocomplete="name" value="${esc(F.nome)}"><label for="contato">E-mail ou telefone seguro</label><input id="contato" name="contato" required value="${esc(F.contato)}">
<label for="qualidade">Você é</label><select id="qualidade" name="qualidade"><option>a própria vítima</option><option>representante legitimado da vítima</option>${F.tipo==='intimo'?'':'<option>terceira pessoa que presenciou</option>'}</select><button class="btn">${ic('file')} Gerar notificação</button></form>`};
V.menor=()=>`<h1>Não salve nem envie a imagem</h1><div class="card alert">Quando a imagem envolve alguém com menos de 18 anos, guardar ou repassar o arquivo é crime, mesmo para denunciar. A Lumina não coleta esse tipo de arquivo.</div>
<h2>O que fazer agora</h2><ul class="list"><li>${ic('phone','')}Disque 100 recebe denúncias, 24 horas.</li><li>${ic('users')}Procure um adulto de confiança, a polícia ou o Conselho Tutelar.</li><li>${ic('wifi')}Denuncie o link na SaferNet: new.safernet.org.br/denuncie</li></ul>
<div class="sos"><a href="tel:100">${ic('phone')} Disque 100</a></div>${ext('https://new.safernet.org.br/denuncie','Denunciar na SaferNet')}`;
V.menor.hidden=true;
function listaArq(a){return (a||[]).map(x=>`<div class="card" style="padding:12px 14px;margin:8px 0"><b>${esc(x.nome)}</b><div class="hash">SHA-256 ${esc(x.hash)}</div></div>`).join('')}

V.casos=()=>`<span class="eyebrow">Seus registros</span><h1>Meus casos</h1>${!S.guardar?`<div class="card warn">Os casos estão só na memória. Para não perder ao fechar, ative "Guardar neste aparelho" em <a href="#/config">Ajustes</a>.</div>`:''}
${S.casos.length?`<div class="grid g2" style="margin-top:14px">${S.casos.map(c=>`<button class="tile" data-go="caso/${c.id}" style="min-height:0"><span class="chip ${c.status==='conteúdo removido'?'ok':c.enviado?'':'bad'}">${esc(c.status||(c.enviado?'notificação enviada':'a enviar'))}</span><b>${esc(L.TIPOS[c.tipo].n)}</b><small>${esc(c.plataforma)} · ${dt(c.criado)}</small></button>`).join('')}</div>
<button class="btn sec" data-act="tudo" style="margin-top:20px">${ic('trash')} Apagar todos os dados</button>`:`<div class="card"><p>Nenhum caso registrado.</p><button class="btn" data-go="agir">${ic('plus')} Registrar um caso</button></div>`}`;

V.caso=()=>{const c=caso();if(!c)return `<h1>Caso não encontrado</h1><button class="btn" data-go="casos">Voltar</button>`;const t=L.TIPOS[c.tipo];
return `<a href="#/casos" class="mut">← Meus casos</a><h1 style="font-size:clamp(1.5rem,3.6vw,2.2rem)">${esc(t.n)}</h1><p class="mut">${esc(c.plataforma)} · registrado em ${dt(c.criado)}</p>
${c.risco?`<div class="card alert">Você indicou risco físico. <b>190</b> em emergência, <b>180</b> para orientação.</div>`:''}
<div class="grid g2"><div class="card glow"><span class="mut">Prazo de referência</span><div class="stat"><b>${t.h} horas</b></div><span class="mut">${t.b}. O enquadramento é indicativo e deve ser confirmado.</span></div>
<div class="card"><span class="mut">Provas registradas</span><div class="stat"><b>${(c.arquivos||[]).length}</b><span class="mut">arquivo(s) com SHA-256</span></div><span class="mut">${(c.registros||[]).length} anotação(ões) na linha do tempo</span></div></div>
<h2>1. Envie a notificação</h2><p class="mut">Cole no canal oficial de denúncia da plataforma. A Lumina não envia nada por você.</p><pre id="texto">${esc(notificacao(c))}</pre>
<div class="row"><button class="btn" data-act="copiar">${ic('copy')} Copiar notificação</button><button class="btn sec" data-act="partilhar">${ic('share')} Compartilhar</button></div>
<h2>2. Acompanhe o prazo</h2>${c.enviado?relogio(c):`<form id="f-envio" class="card"><label for="env">Quando você enviou</label><input id="env" name="env" type="datetime-local" required value="${local(Date.now())}"><label for="prot">Protocolo (se houver)</label><input id="prot" name="prot"><button class="btn">${ic('clock')} Iniciar contagem</button></form>`}
<h2>3. Linha do tempo</h2><div class="card">${(c.registros||[]).length?`<ul class="list">${c.registros.map(r=>`<li><span class="mut" style="min-width:110px">${dt(r.data)}</span><span>${esc(r.desc)}${r.link?`<br><span class="hash">${esc(r.link)}</span>`:''}</span></li>`).join('')}</ul>`:'<p class="mut">Anote cada novo episódio: nova mensagem, repostagem, resposta da plataforma.</p>'}
<form id="f-reg"><div class="row"><div><label for="rd">Quando</label><input id="rd" name="data" type="datetime-local" required value="${local(Date.now())}"></div><div><label for="rl">Link (opcional)</label><input id="rl" name="link"></div></div><label for="rx">O que aconteceu</label><input id="rx" name="desc" required><button class="btn sec">${ic('plus')} Adicionar à linha do tempo</button></form></div>
<h2>4. Dossiê</h2><div class="row"><button class="btn" data-act="dossie">${ic('down')} Baixar dossiê</button><button class="btn sec" data-act="verdossie">${ic('file')} Ver como texto</button><button class="btn sec" data-act="imprimir">${ic('print')} Imprimir ou PDF</button></div><pre id="dtexto" hidden></pre>
<button class="btn sec" data-act="apagar" style="margin-top:24px">${ic('trash')} Apagar este caso</button>`};
function relogio(c){return `<div class="card" id="rel"><div class="clock" id="clock" role="timer" aria-live="off">--:--:--</div><p id="msg" class="mut" style="text-align:center"></p></div>
<p class="mut">Enviada em ${dt(c.enviado)}${c.protocolo?' · protocolo '+esc(c.protocolo):''}${c.status?' · '+esc(c.status):''}</p>
<div class="row"><button class="btn sec" data-st="conteúdo removido">${ic('check')} O conteúdo saiu do ar</button><button class="btn sec" data-st="plataforma justificou manter">A plataforma vai manter</button></div>
<button class="btn sec" data-act="pular">Modo demonstração: simular prazo vencido</button>
<div id="proximos" class="card alert" hidden><b>Próximos passos</b><ol><li>Faça um novo print mostrando que o conteúdo continua no ar, com data e hora.</li><li>Baixe o dossiê.</li><li>Ligue 180 para orientação.</li><li>Registre ocorrência na delegacia (da mulher, se houver) ou na delegacia virtual do seu estado.</li><li>Procure a Defensoria Pública ou uma advogada. Pergunte sobre medida protetiva.</li></ol></div>`}

/* Verificar antes de confiar */
V.verificar=()=>{
if(!consent)return `<span class="eyebrow">Antes de confiar</span><h1>Conheça antes <em>de se entregar.</em></h1><p class="lead">Consulte fontes públicas oficiais sobre alguém com quem você está se relacionando: processos, mandados de prisão, empresa, emprego público e fotos.</p>
<div class="grid g3" style="margin:18px 0"><div class="card"><b>${ic('lock').replace('<svg','<svg style="width:18px;height:18px;vertical-align:-3px;color:var(--pri)"')} Nada fica salvo</b><p class="mut">As buscas não entram no histórico do app nem nos seus casos.</p></div><div class="card"><b>Fontes oficiais</b><p class="mut">CNJ (DataJud e BNMP), Receita Federal via BrasilAPI, Portal da Transparência, tribunais.</p></div><div class="card"><b>Sem vereditos</b><p class="mut">Nome igual pode ser outra pessoa. Você decide com informação.</p></div></div>
<form id="f-consent" class="card warn"><label class="opt" style="background:none;border:0;padding:0;margin:0"><input type="checkbox" required name="ok"><span>Vou usar estas consultas só para a minha segurança. Não vou expor, divulgar nem perseguir ninguém. Entendo que expor dados de terceiros pode ser crime.</span></label><button class="btn" style="margin-top:14px">Entendi, quero verificar</button></form>`;
return `<span class="eyebrow">Antes de confiar</span><h1>Verificação em fontes públicas</h1>
<div class="card warn"><b>Não encontrar nada não significa que é seguro.</b> Muitos agressores nunca foram denunciados, e processos de violência doméstica costumam correr em segredo de justiça. Se algo assusta você, isso já basta para pedir ajuda.</div>

<h2>${ic('gavel').replace('<svg','<svg style="width:22px;height:22px;vertical-align:-4px;color:var(--pri)"')} Processo pelo número <span class="chip live">API DataJud · CNJ</span></h2>
<form id="f-proc" class="card"><p class="mut">Ele disse que "o processo já acabou"? Viu um número de processo? Consulte direto na base oficial do Conselho Nacional de Justiça.</p><label for="np">Número do processo (CNJ)</label><input id="np" name="np" required placeholder="0000000-00.0000.0.00.0000" inputmode="numeric"><button class="btn">${ic('search')} Consultar no CNJ</button><div id="r-proc" aria-live="polite"></div></form>

<h2>${ic('users').replace('<svg','<svg style="width:22px;height:22px;vertical-align:-4px;color:var(--pri)"')} Processos e registros pelo nome</h2>
<form id="f-nome" class="card"><p class="mut">A API pública do CNJ não permite busca por nome (protege as partes). A Lumina abre as consultas públicas oficiais já preenchidas.</p><div class="row"><div><label for="nm">Nome completo</label><input id="nm" name="nm" required></div><div style="flex:0 1 120px"><label for="uf">Estado</label><select id="uf" name="uf">${L.UFS.map(u=>`<option ${u==='MA'?'selected':''}>${u}</option>`).join('')}</select></div></div><button class="btn">Montar consultas</button><div id="r-nome"></div></form>

<div class="grid g2">
<div class="card"><h3>${ic('id').replace('<svg','<svg style="width:20px;height:20px;vertical-align:-4px;color:var(--pri)"')} Mandado de prisão em aberto</h3><p class="mut">Banco Nacional de Medidas Penais e Prisões (BNMP), do CNJ. Pesquisa pública por nome ou CPF.</p>${ext('https://portalbnmp.cnj.jus.br/#/pesquisa-peca','Consultar no BNMP')}</div>
<div class="card"><h3>${ic('ring').replace('<svg','<svg style="width:20px;height:20px;vertical-align:-4px;color:var(--pri)"')} Ele é casado?</h3><p class="mut">Não existe consulta pública gratuita de estado civil no Brasil. O caminho oficial é a certidão de casamento ou de nascimento atualizada, pedida no Registro Civil (é paga e exige dados como nome dos pais ou cartório). União estável pode não constar.</p>${ext('https://registrocivil.org.br/','Pedir certidão no Registro Civil')}<p class="mut" style="margin-top:8px">Proclamas (editais de casamento) mostram intenção de casar e são publicados pelos cartórios. Use a busca pelo nome acima.</p></div>
</div>

<h2>${ic('building').replace('<svg','<svg style="width:22px;height:22px;vertical-align:-4px;color:var(--pri)"')} A empresa que ele diz ter <span class="chip live">API BrasilAPI · Receita</span></h2>
<form id="f-cnpj" class="card"><div class="row"><div><label for="cn">CNPJ</label><input id="cn" name="cn" required inputmode="numeric" placeholder="00.000.000/0000-00"></div><div><label for="cs">Nome dele (para conferir no quadro de sócios)</label><input id="cs" name="cs"></div></div><button class="btn">${ic('search')} Consultar CNPJ</button><div id="r-cnpj" aria-live="polite"></div></form>

<div class="grid g2">
<form id="f-cpf" class="card"><h3>CPF existe?</h3><p class="mut">Confere no seu aparelho se o número é matematicamente válido. Um CPF inválido é sinal de mentira. Nada é enviado.</p><label for="cp">CPF</label><input id="cp" name="cp" required inputmode="numeric"><button class="btn sec">Validar</button><div id="r-cpf" aria-live="polite"></div></form>
<form id="f-ddd" class="card"><h3>De onde é esse telefone? <span class="chip live">API</span></h3><p class="mut">Ele diz que mora em uma cidade, mas o DDD é de outra? Confira o estado do DDD.</p><label for="dd">DDD ou telefone</label><input id="dd" name="dd" required inputmode="numeric" placeholder="(98) 9...."><button class="btn sec">Consultar DDD</button><div id="r-ddd" aria-live="polite"></div></form>
</div>

<div class="card" style="margin-top:14px"><h3>${ic('image').replace('<svg','<svg style="width:20px;height:20px;vertical-align:-4px;color:var(--pri)"')} As fotos dele são reais?</h3><p class="mut">Perfis falsos usam fotos de outras pessoas. Faça a busca reversa da imagem: se a mesma foto aparece com outro nome, é golpe. A imagem só é enviada ao serviço que você escolher.</p><div class="row">${ext('https://lens.google.com/','Google Lens')}${ext('https://tineye.com/','TinEye')}${ext('https://www.bing.com/visualsearch','Bing Visual')}</div></div>

<div class="card" style="margin-top:14px"><h3>Cadastro Nacional de condenados por violência contra a mulher</h3><p class="mut">Criado pela Lei nº 15.409/2026, reúne condenações definitivas. A forma de consulta pela população ainda depende de regulamentação. Acompanhe pelo CNJ e pelo Ministério das Mulheres.</p>${ext('https://www.gov.br/mulheres/pt-br','Ministério das Mulheres')}</div>
<button class="btn" data-go="encontro" style="margin-top:20px">${ic('map')} Montar plano de encontro seguro</button>`};

/* Encontro seguro + check-in */
V.encontro=()=>`<span class="eyebrow">Encontro seguro</span><h1>Vá. Mas <em>alguém sabe onde.</em></h1>
<div class="grid g2"><div class="card"><h3>Antes de ir</h3>${['Encontrar em local público e movimentado','Ir e voltar por conta própria','Combinar uma palavra de alerta com alguém','Bateria carregada e localização ligada','Não enviar dinheiro, nem imagens íntimas','Fiz a verificação em fontes públicas'].map(t=>`<label class="opt"><input type="checkbox"><span>${t}</span></label>`).join('')}</div>
<form id="f-plano" class="card"><h3>Plano para quem você confia</h3><label for="pc">Com quem vai se encontrar</label><input id="pc" name="pc" placeholder="Nome e perfil/telefone dele"><label for="pl">Onde</label><input id="pl" name="pl"><label for="ph">Quando</label><input id="ph" name="ph" type="datetime-local" value="${local(Date.now()+36e5)}">
<label for="ct">Telefone da pessoa de confiança</label><input id="ct" name="ct" inputmode="tel" value="${esc(S.contato.tel)}" placeholder="(98) 99999-9999"><label class="opt"><input type="checkbox" name="loc" checked><span>Incluir minha localização atual</span></label>
<div class="row"><button class="btn" name="via" value="wa">${ic('chat')} WhatsApp</button><button class="btn sec" name="via" value="sms">SMS</button><button class="btn sec" name="via" value="share">${ic('share')} Outro</button></div></form></div>
<h2>Check-in de segurança</h2>
<div class="card glow" id="ck">${checkin?`<div class="clock" id="ck-clock">--:--</div><p class="mut" style="text-align:center">Se você não confirmar até o fim, a Lumina dispara um alerta na tela com atalho para avisar sua pessoa de confiança e ligar 190.</p><div class="row"><button class="btn" data-act="ck-ok">${ic('check')} Estou bem</button><button class="btn danger" data-act="ck-alerta">Pedir ajuda agora</button></div>`:
`<p>Defina em quanto tempo você quer confirmar que está bem.</p><div class="seg" role="group" aria-label="Tempo do check-in">${[30,60,90,120,180].map(m=>`<button data-ck="${m}">${m<60?m+' min':m/60+' h'}</button>`).join('')}</div><p class="mut" style="margin-top:10px">Deixe esta aba aberta. Ative notificações para ser avisada mesmo com a tela em outro app.</p>`}</div>`;

/* Vigilância */
V.vigilancia=()=>{const etapa=arg||'inicio';const r=S.vig.r;
if(etapa==='inicio')return `<span class="eyebrow">Diagnóstico de vigilância</span><h1>Estou sendo <em>vigiada?</em></h1><p class="lead">Apps espiões (stalkerware), contas compartilhadas e rastreadores escondidos são as formas mais comuns de controle. Vamos investigar juntas, em três etapas.</p>
<div class="card alert"><b>Antes de começar:</b> se alguém está vigiando você, remover o espião ou trocar senhas pode alertar essa pessoa e aumentar o risco. Faça o diagnóstico, registre o que encontrar e planeje com apoio (Ligue 180) antes de remover qualquer coisa. Se possível, use um aparelho que essa pessoa nunca teve em mãos.</div>
<div class="grid g3" style="margin-top:16px">
<button class="tile" data-go="vigilancia/sinais"><span class="ic">${ic('brain')}</span><b>1. Sinais de alerta</b><small>12 perguntas para medir o risco. ${Object.keys(r).length?Object.keys(r).length+' respondidas.':''}</small></button>
<button class="tile" data-go="vigilancia/varredura"><span class="ic">${ic('radar')}</span><b>2. Varredura guiada</b><small>Verificação item por item no seu Android ou iPhone e nas suas contas.</small></button>
<button class="tile" data-go="vigilancia/raiox"><span class="ic">${ic('wifi')}</span><b>3. Raio-X automático</b><small>O que este navegador consegue detectar sozinho sobre este aparelho.</small></button></div>
<div class="card" style="margin-top:16px"><b>Por que a Lumina não "escaneia" o celular sozinha?</b><p class="mut">Nenhum site ou app de navegador tem permissão para ler os outros apps do celular. Isso é uma proteção do Android e do iPhone. Por isso a varredura guiada mostra onde olhar, e o Raio-X faz as verificações que o navegador permite. Para uma análise técnica, organizações especializadas usam ferramentas como o TinyCheck e o MVT (Mobile Verification Toolkit).</p></div>`;
if(etapa==='sinais'){const sc=L.SINAIS.reduce((a,s,i)=>a+(r[i]==='s'?s.w:r[i]==='n'?0:r[i]==='?'?s.w/2:0),0),resp=Object.keys(r).length;
 const nivel=sc>=8?['alto','acc','Risco alto. Há vários sinais de vigilância. Faça a varredura guiada e converse com o Ligue 180 antes de mexer em qualquer coisa.']:sc>=4?['médio','warn','Alguns sinais merecem atenção. Siga para a varredura guiada.']:['baixo','ok','Poucos sinais por enquanto. Faça a varredura mesmo assim, ela leva poucos minutos.'];
 return `<a href="#/vigilancia" class="mut">← Diagnóstico</a><h1>Sinais de alerta</h1><div class="card ${resp?'':'warn'}" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap"><div class="ring" style="--p:${Math.min(100,sc/20*100)}" data-v="${Math.round(sc)}"></div><div style="flex:1;min-width:200px"><b>Nível de risco: ${resp?nivel[0]:'responda as perguntas'}</b><p class="mut">${resp?nivel[2]:'Responda com sinceridade. As respostas ficam só no seu aparelho.'}</p>${resp?`<button class="btn inline" data-go="vigilancia/varredura">Ir para a varredura</button>`:''}</div></div>
 ${L.SINAIS.map((s,i)=>`<fieldset class="card" style="margin:10px 0;border:1px solid var(--line)"><legend class="sr">${esc(s.q)}</legend><p style="font-weight:600">${i+1}. ${esc(s.q)}</p><div class="seg">${[['s','Sim'],['n','Não'],['?','Não sei']].map(([v,t])=>`<button data-sinal="${i}" data-v="${v}" class="${r[i]===v?'on':''}" aria-pressed="${r[i]===v}">${t}</button>`).join('')}</div></fieldset>`).join('')}`}
if(etapa==='varredura'){const so=S.vig.so||detectarSO();const lista=[...L.VARREDURA[so]||[],...L.VARREDURA.contas];const it=S.vig.itens;const achados=lista.filter(x=>it[x.t]==='achei');const feitos=lista.filter(x=>it[x.t]).length;
 return `<a href="#/vigilancia" class="mut">← Diagnóstico</a><h1>Varredura guiada</h1><p class="mut">Detectamos: <b>${so==='ios'?'iPhone (iOS)':'Android'}</b>. Troque se estiver verificando outro aparelho.</p>
 <div class="seg" style="margin:10px 0 16px"><button data-so="android" class="${so==='android'?'on':''}">Android</button><button data-so="ios" class="${so==='ios'?'on':''}">iPhone</button></div>
 <div class="card glow"><b>${feitos} de ${lista.length} verificados</b><div class="trail">${lista.map(x=>`<i class="${it[x.t]?'on':''}"></i>`).join('')}</div>${achados.length?`<span style="color:var(--acc);font-weight:700">${achados.length} item(ns) suspeito(s) encontrado(s)</span>`:'<span class="mut">Marque cada item depois de conferir.</span>'}</div>
 ${lista.map(x=>`<details ${!it[x.t]?'':''}><summary><span>${it[x.t]==='ok'?'✅':it[x.t]==='achei'?'⚠️':'○'} ${esc(x.t)} <span class="chip ${x.risco==='alto'?'bad':''}">${x.risco}</span></span></summary><div><p>${esc(x.d)}</p>${x.link?ext(x.link,'Abrir a página certa','btn sec inline'):''}<div class="row" style="margin-top:8px"><button class="btn sec" data-item="${esc(x.t)}" data-v="ok">${ic('check')} Está tudo certo</button><button class="btn sec" data-item="${esc(x.t)}" data-v="achei">⚠️ Encontrei algo estranho</button></div></div></details>`).join('')}
 ${achados.length?`<div class="card alert" style="margin-top:16px"><b>Você encontrou sinais. E agora?</b><ol><li><b>Não remova ainda.</b> Tire print do que encontrou (de outro aparelho, se puder) e registre como caso.</li><li>Ligue 180 ou procure a rede de apoio para montar um plano de segurança.</li><li>Use um aparelho seguro para conversas sensíveis.</li><li>Quando for seguro: troque as senhas a partir de um aparelho limpo, ative duas etapas e considere restaurar o celular de fábrica.</li><li>O stalkerware pode configurar crime de invasão de dispositivo (art. 154-A do Código Penal) e violência psicológica.</li></ol><button class="btn" data-act="vig-caso">${ic('folder')} Registrar como caso</button></div>`:''}`}
if(etapa==='raiox')return `<a href="#/vigilancia" class="mut">← Diagnóstico</a><h1>Raio-X automático</h1><p class="mut">Verificações reais que o navegador permite fazer neste aparelho. Nada é enviado.</p><div id="raiox" class="grid g2"><div class="card">Analisando…</div></div>`;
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
  out.push(['App instalado',matchMedia('(display-mode: standalone)').matches?'sim, modo app':'não, aberto no navegador','Instalada, a Lumina abre sem barra de endereço e funciona sem internet.','']);
  try{const e=await navigator.storage?.estimate();if(e)out.push(['Armazenamento deste site',(e.usage/1024).toFixed(0)+' KB','É o que a Lumina guardou aqui. Você pode apagar em Ajustes.',''])}catch(e){}
  try{const b=await navigator.getBattery?.();if(b)out.push(['Bateria',Math.round(b.level*100)+'%'+(b.charging?' carregando':''),'Bateria que acaba rápido com o aparelho parado é sinal de alerta, não prova.',''])}catch(e){}
  const c=navigator.connection;if(c)out.push(['Conexão',(c.effectiveType||'')+(c.saveData?' · economia de dados':''),'Consumo de dados alto sem explicação também é sinal de alerta.','']);
  out.push(['Navegação privada','não detectável com certeza','Use aba anônima ao pesquisar ajuda num aparelho compartilhado. Ela não esconde nada de um app espião.','']);
  el.innerHTML=out.map(([t,v,d,s])=>`<div class="card"><span class="mut">${esc(t)}</span><div style="font-weight:700;font-size:1.1rem;margin:4px 0">${s==='warn'?'⚠️ ':s==='ok'?'✅ ':''}${esc(v)}</div><p class="mut" style="margin:0">${esc(d)}</p></div>`).join('');
}

/* Proteção: blindagem + treino */
V.protecao=()=>{const n=S.check.length;return `<span class="eyebrow">Blindagem digital</span><h1>Proteja-se <em>antes.</em></h1>
<div class="card glow" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap"><div class="ring" style="--p:${n/L.CHECK.length*100}" data-v="${n}/${L.CHECK.length}"></div><div style="flex:1;min-width:200px"><b>${n<L.CHECK.length?'Próxima missão':'Check-up completo'}</b><p class="mut">${n<L.CHECK.length?esc(L.CHECK.find((_,i)=>!S.check.includes(i))):'Revise daqui a três meses ou sempre que terminar um relacionamento.'}</p></div></div>
${L.CHECK.map((x,i)=>`<label class="opt"><input type="checkbox" data-ck2="${i}" ${S.check.includes(i)?'checked':''}><span>${x}</span></label>`).join('')}
<button class="btn sec" data-go="treino" style="margin-top:16px">${ic('brain')} Fazer o treino antigolpe</button>`};
V.treino=()=>`<span class="eyebrow">Treino · conversas fictícias</span><h1>O que você faria?</h1>${L.GOLPES.map((g,i)=>{const r=S.golpes[i];return `<div class="card" style="margin:14px 0"><h3>${esc(g.t)}</h3>${g.msgs.map(m=>`<div class="chat">${esc(m)}</div>`).join('')}<div class="row" style="margin-top:10px">${g.ops.map((o,j)=>`<button class="btn sec" data-golpe="${i}" data-v="${j}" ${r!==undefined?'disabled':''}>${esc(o)}</button>`).join('')}</div>${r!==undefined?`<div class="res"><b>${r===g.certo?'✅ Boa escolha.':'Vale parar um pouco.'}</b> ${esc(g.sinais)} Cair num golpe nunca é culpa da vítima.</div>`:''}</div>`}).join('')}
${Object.keys(S.golpes).length?`<button class="btn sec" data-act="golpes-reset">Refazer o treino</button>`:''}`;

/* Ajuda */
V.ajuda=()=>`<span class="eyebrow">Rede de apoio</span><h1>Ajuda agora</h1><div class="grid g2">${L.AJUDA.map(a=>`<div class="card ${a.cor==='acc'?'alert':''}"><h3>${esc(a.nome)}</h3><p class="mut">${esc(a.info)}</p>${a.tel?`<a class="btn ${a.cor==='acc'?'danger':''}" href="tel:${a.tel}">${ic('phone')} Ligar ${a.tel}</a>`:a.wa?`<a class="btn" href="https://wa.me/${a.wa}" target="_blank" rel="noopener noreferrer">${ic('chat')} Abrir WhatsApp</a>`:ext(a.url,'Acessar')}</div>`).join('')}</div>
<h2>Onde mais procurar</h2><div class="card"><ul class="list"><li>${ic('building')}<span><b>Delegacia da Mulher (DEAM)</b> ou delegacia virtual do seu estado, para registrar ocorrência e pedir medida protetiva.</span></li><li>${ic('gavel')}<span><b>Defensoria Pública</b>: orientação jurídica gratuita.</span></li><li>${ic('users')}<span><b>Casa da Mulher Brasileira</b> e Centros de Referência, onde houver.</span></li><li>${ic('file')}<span><b>Ata notarial</b> em cartório deixa a prova digital mais forte.</span></li></ul></div>
<div class="card glow" style="margin-top:14px"><b>Cuide de você</b><p class="mut">Peça a alguém de confiança para ler as mensagens e ajudar no registro. Você não precisa fazer isso sozinha.</p></div>`;

/* Ajustes */
V.config=()=>`<span class="eyebrow">Privacidade e ajustes</span><h1>Ajustes</h1>
<h2>Seus dados</h2><div class="card"><label class="opt"><input type="checkbox" id="guardar" ${S.guardar?'checked':''}><span><b>Guardar neste aparelho</b><br><span class="mut">Deixe desmarcado se outra pessoa usa ou vigia seu celular. Sem isso, tudo some ao fechar.</span></span></label>
${S.pin?`<p>${ic('lock').replace('<svg','<svg style="width:18px;height:18px;vertical-align:-3px;color:var(--ok)"')} Protegido com PIN e criptografia AES-256.</p><button class="btn sec" data-act="tirarpin">Remover PIN</button>`:`<form id="f-pin"><label for="np1">Criar PIN (4 a 12 dígitos) para cifrar seus dados</label><input id="np1" name="pin" type="password" inputmode="numeric" minlength="4" maxlength="12" pattern="[0-9]{4,12}" required autocomplete="new-password"><button class="btn">${ic('lock')} Ativar PIN</button></form>`}
<button class="btn danger" data-act="tudo">${ic('trash')} Apagar todos os dados agora</button></div>
<h2>Saída rápida</h2><div class="card"><p class="mut">Toque no botão vermelho ou aperte Esc duas vezes.</p><div class="seg"><button data-saida="tempo" class="${S.saida==='tempo'?'on':''}">Abrir previsão do tempo</button><button data-saida="disfarce" class="${S.saida==='disfarce'?'on':''}">Mostrar lista de compras</button></div><p class="mut" style="margin-top:8px">A previsão do tempo substitui a página no histórico da aba. A lista de compras mantém o app aberto por trás (toque 3 vezes no título para voltar).</p></div>
<h2>Pessoa de confiança</h2><form id="f-contato" class="card"><div class="row"><div><label for="cnm">Nome</label><input id="cnm" name="nome" value="${esc(S.contato.nome)}"></div><div><label for="ctel">Telefone</label><input id="ctel" name="tel" inputmode="tel" value="${esc(S.contato.tel)}"></div></div><button class="btn sec">Salvar</button></form>
<h2>Integração com o CNJ (DataJud)</h2><form id="f-proxy" class="card"><p class="mut">A consulta de processos usa a API Pública do DataJud por meio de um proxy (ver pasta worker/ do projeto).</p><label for="px">Endereço do proxy</label><input id="px" name="px" type="url" placeholder="https://lumina-datajud.seu-usuario.workers.dev" value="${esc(S.proxy||L_CFG().datajudProxy)}"><button class="btn sec">Salvar e testar</button><div id="r-proxy"></div></form>
<h2>Aplicativo</h2><div class="card">${deferredInstall?`<button class="btn" data-act="instalar">${ic('down')} Instalar a Lumina</button>`:`<p class="mut">Para instalar: no Android (Chrome), menu ⋮ > Instalar app. No iPhone (Safari), Compartilhar > Adicionar à Tela de Início.</p>`}<p class="mut">Depois do primeiro acesso, funciona sem internet. O ícone e o nome são discretos.</p></div>
<h2>Sobre</h2><div class="card"><p class="mut">Projeto independente, sem vínculo com órgãos públicos. Não substitui orientação jurídica. Base legal citada: Decreto nº 12.976/2026, Lei nº 15.409/2026, Lei Maria da Penha e Código Penal. Inspirado em guias de segurança digital da Chayn, PEN America e Coalition Against Stalkerware, com texto próprio.</p></div>`;

/* ---------- relógios ---------- */
function tick(){
  if(rota==='caso'){const c=caso(),el=$('#clock');if(c&&c.enviado&&el){
    if(c.status==='conteúdo removido'){el.textContent='Resolvido';el.style.color='var(--ok)';$('#msg').textContent='Guarde o dossiê mesmo assim.';$('#proximos').hidden=true}
    else{const r=c.enviado+L.TIPOS[c.tipo].h*36e5-Date.now(),s=Math.abs(Math.floor(r/1000)),p=n=>String(n).padStart(2,'0');
      el.textContent=(r<0?'+':'')+p(Math.floor(s/3600))+':'+p(Math.floor(s/60)%60)+':'+p(s%60);el.style.color=r<0?'var(--acc)':'';
      $('#msg').textContent=r<0?'Prazo de referência vencido.':'Tempo restante para a plataforma agir.';$('#proximos').hidden=!(r<0||c.status)}}}
  if(checkin){const r=checkin.fim-Date.now(),el=$('#ck-clock');
    if(el){const s=Math.max(0,Math.floor(r/1000));el.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
    if(r<=0&&!checkin.disparado){checkin.disparado=true;alertaCheckin()}}
}
setInterval(tick,1000);
function alertaCheckin(){
  navigator.vibrate?.([400,200,400,200,800]);document.dispatchEvent(new CustomEvent('lumina:alert'));
  try{if(Notification.permission==='granted')navigator.serviceWorker?.ready.then(r=>r.showNotification('Lumina',{body:'Está tudo bem? Confirme seu check-in.',icon:'icons/icon-192.png',tag:'checkin',requireInteraction:true}))}catch(e){}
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
  copiar:b=>copiar($('#texto').textContent,b),
  partilhar:async()=>{const t=$('#texto').textContent;if(navigator.share){try{await navigator.share({title:'Notificação',text:t})}catch(e){}}else copiar(t)},
  pular:async()=>{const c=caso();c.enviado=Date.now()-L.TIPOS[c.tipo].h*36e5-60000;c.simulado=true;delete c.status;await salvar();render()},
  verdossie:async()=>{const p=$('#dtexto');p.textContent=await dossie(caso());p.hidden=false;p.scrollIntoView({behavior:'smooth'})},
  dossie:async b=>{const data=await dossie(caso());try{const dl=window.claude?await window.claude.use?.('downloads'):null;if(dl)await dl.save({filename:'dossie-lumina.txt',data});else baixar('dossie-lumina.txt',data)}catch(e){b.textContent='Download não concluído. Use "Ver como texto".'}},
  imprimir:async()=>{const p=$('#dtexto');p.textContent=await dossie(caso());p.hidden=false;print()},
  apagar:b=>confirma(b,async()=>{S.casos=S.casos.filter(x=>x!==caso());await salvar();ir('casos')}),
  tudo:b=>confirma(b,()=>{S=structuredClone(BASE);KEY=null;try{localStorage.removeItem('lumina');localStorage.removeItem('lumina.enc')}catch(e){}caches?.keys().then(k=>k.forEach(n=>n.includes('dados')&&caches.delete(n)));toast('Tudo apagado deste aparelho.');ir('inicio')}),
  semdados:()=>{locked=false;S=structuredClone(BASE);render()},
  esqueci:b=>confirma(b,()=>{localStorage.removeItem('lumina.enc');locked=false;S=structuredClone(BASE);render()}),
  tirarpin:async()=>{S.pin=false;KEY=null;await salvar();toast('PIN removido');render()},
  instalar:async()=>{if(deferredInstall){deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;render()}},
  'ck-ok':()=>{checkin=null;toast('Que bom! Check-in encerrado.');render()},
  'ck-alerta':async()=>{const loc=await posicao();enviarMsg(`ALERTA: preciso de ajuda. ${S.contato.nome?S.contato.nome+', ':''}me ligue agora.${loc?' Minha localização: '+loc:''}`,'wa',S.contato.tel)},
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
  case 'f-consent':consent=true;render();break;
  case 'f-proc':{const p=cnjParse(v.np);if(p.erro){res('r-proc',`<div class="card alert" style="margin-top:12px">${esc(p.erro)}</div>`);break}
    res('r-proc',`<p class="mut" style="margin-top:12px">Consultando ${esc(p.nome)} · ${esc(p.alias.toUpperCase())} no DataJud…</p>`);
    try{const j=await datajud(p);res('r-proc',procHTML(j,p))}catch(x){
      const site=p.alias.startsWith('tj')?`https://www.${p.alias}.jus.br`:p.alias.startsWith('trf')?`https://www.${p.alias}.jus.br`:p.alias.startsWith('trt')?`https://www.${p.alias}.jus.br`:'https://www.cnj.jus.br';
      res('r-proc',`<div class="card warn" style="margin-top:12px"><b>${x.message==='SEM_PROXY'?'A consulta automática ainda não foi ativada neste aparelho.':'O CNJ não respondeu agora.'}</b><p class="mut">Número válido: <b>${esc(p.fmt)}</b> · ${esc(p.nome)} (${esc(p.alias.toUpperCase())}). ${x.message==='SEM_PROXY'?'Configure o proxy do DataJud em Ajustes.':'Tente de novo em instantes.'} Enquanto isso, consulte direto no site do tribunal.</p>${ext(site,'Abrir site do '+p.alias.toUpperCase())}</div>`)}
    break}
  case 'f-nome':{const n=v.nm.trim(),q=enc(n),qq=enc('"'+n+'"'),tj=L.tjDaUF(v.uf);
    res('r-nome',`<div class="grid g2" style="margin-top:14px">
    ${[['Tribunal de Justiça · '+v.uf,`https://www.${tj}.jus.br`,'Consulta processual pública do estado (procure "Consulta processual" no site).'],
       ['Escavador',`https://www.escavador.com/busca?q=${qq}`,'Agrega diários oficiais e processos públicos.'],
       ['Jusbrasil',`https://www.jusbrasil.com.br/busca?q=${qq}`,'Processos, diários oficiais e jurisprudência.'],
       ['Mandados de prisão (BNMP/CNJ)','https://portalbnmp.cnj.jus.br/#/pesquisa-peca','Pesquise pelo nome completo.'],
       ['Portal da Transparência',`https://portaldatransparencia.gov.br/busca?termo=${q}`,'Ele diz que é servidor público federal? Confira aqui.'],
       ['Proclamas de casamento',`https://www.google.com/search?q=${qq}+proclamas`,'Editais de casamento publicados por cartórios e diários.'],
       ['Notícias',`https://www.google.com/search?tbm=nws&q=${qq}`,'Reportagens que citam o nome.']]
     .map(([t,u,d])=>`<div class="card"><b>${esc(t)}</b><p class="mut">${esc(d)}</p>${ext(u,'Abrir consulta','btn sec')}</div>`).join('')}</div>
    <p class="mut" style="margin-top:10px">Nome igual não é a mesma pessoa. Confira data de nascimento, cidade e nome da mãe antes de qualquer conclusão.</p>`);break}
  case 'f-cnpj':{const c=v.cn.replace(/\D/g,'');if(c.length!==14){res('r-cnpj','<div class="card alert" style="margin-top:12px">O CNPJ tem 14 dígitos.</div>');break}
    res('r-cnpj','<p class="mut" style="margin-top:12px">Consultando a Receita Federal…</p>');
    try{const r=await fetch('https://brasilapi.com.br/api/cnpj/v1/'+c);if(r.status===404){res('r-cnpj','<div class="card alert" style="margin-top:12px"><b>CNPJ não encontrado na Receita.</b> Se ele te passou esse número, desconfie.</div>');break}if(!r.ok)throw 0;const j=await r.json();
      const alvo=(v.cs||'').trim().toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g,'');const socios=j.qsa||[];
      const bate=alvo?socios.filter(s=>{const n=(s.nome_socio||'').toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g,'');return alvo.split(/\s+/).filter(w=>w.length>2).every(w=>n.includes(w))}):[];
      res('r-cnpj',`<div class="card glow" style="margin-top:12px"><span class="chip live">Dados oficiais · Receita Federal</span><h3 style="margin-top:10px">${esc(j.razao_social)}</h3><dl class="kv"><dt>Nome fantasia</dt><dd>${esc(j.nome_fantasia||'-')}</dd><dt>Situação</dt><dd><b style="color:${j.descricao_situacao_cadastral==='ATIVA'?'var(--ok)':'var(--acc)'}">${esc(j.descricao_situacao_cadastral)}</b></dd><dt>Abertura</dt><dd>${esc(j.data_inicio_atividade?new Date(j.data_inicio_atividade+'T12:00').toLocaleDateString('pt-BR'):'-')}</dd><dt>Atividade</dt><dd>${esc(j.cnae_fiscal_descricao||'-')}</dd><dt>Cidade</dt><dd>${esc(j.municipio)}/${esc(j.uf)}</dd><dt>Porte</dt><dd>${esc(j.porte||'-')}</dd></dl>
      <h3 style="margin-top:14px">Quadro de sócios</h3>${socios.length?`<ul class="list">${socios.map(s=>`<li>${bate.includes(s)?'✅':'·'} <span><b>${esc(s.nome_socio)}</b><br><span class="mut">${esc(s.qualificacao_socio||'')}</span></span></li>`).join('')}</ul>`:'<p class="mut">Sem sócios listados (empresa individual ou MEI).</p>'}
      ${alvo?`<div class="res"><b>${bate.length?'O nome informado aparece no quadro de sócios.':'O nome informado NÃO aparece no quadro de sócios.'}</b> ${bate.length?'':'MEI e empresário individual podem não listar sócios.'}</div>`:''}</div>`)}
    catch(x){res('r-cnpj','<div class="card warn" style="margin-top:12px">Não foi possível consultar agora. Verifique sua internet. Alternativa oficial: site da Receita Federal (Comprovante de Inscrição do CNPJ).</div>')}break}
  case 'f-cpf':res('r-cpf',cpfValido(v.cp)?'<div class="res" style="border-color:var(--ok)"><b>CPF matematicamente válido.</b> <span class="mut">Isso não confirma a quem pertence.</span></div>':'<div class="res" style="border-color:var(--acc)"><b>CPF inválido.</b> <span class="mut">Esse número não existe. Se foi ele quem passou, desconfie.</span></div>');break;
  case 'f-ddd':{let d=v.dd.replace(/\D/g,'');if(d.startsWith('55')&&d.length>11)d=d.slice(2);d=d.replace(/^0/,'').slice(0,2);if(d.length<2){res('r-ddd','<p class="mut">Digite ao menos o DDD.</p>');break}
    try{const r=await fetch('https://brasilapi.com.br/api/ddd/v1/'+d);if(!r.ok)throw r.status;const j=await r.json();res('r-ddd',`<div class="res"><b>DDD ${esc(d)}: ${esc(j.state)}</b><br><span class="mut">${esc((j.cities||[]).slice(0,8).map(c=>c[0]+c.slice(1).toLowerCase()).join(', '))}${(j.cities||[]).length>8?' e outras':''}</span><br><span class="mut">Números podem ser portados entre operadoras, mas o DDD indica a região de origem.</span></div>`)}
    catch(x){res('r-ddd',x===404?'<div class="res" style="border-color:var(--acc)"><b>DDD inexistente.</b></div>':'<p class="mut">Não foi possível consultar agora.</p>')}break}
  case 'f-plano':{const via=btn?.value||'wa';const loc=v.loc?await posicao():'';const txt=`Meu plano de encontro (Lumina):\nCom: ${v.pc||'-'}\nOnde: ${v.pl||'-'}\nQuando: ${v.ph?dt(v.ph):'-'}${loc?'\nMinha localização agora: '+loc:''}\nSe eu não der notícia, me ligue. Se eu disser a palavra combinada, chame ajuda.`;if(v.ct){S.contato.tel=v.ct;await salvar()}enviarMsg(txt,via,v.ct);break}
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
let toques=0;$('#voltar').addEventListener('click',()=>{if(++toques>=3){toques=0;$('#disfarce').hidden=true;document.title='Lumina'}setTimeout(()=>toques=0,1500)});
function tema(){const h=document.documentElement,t=h.dataset.theme==='light'?'dark':'light';h.dataset.theme=t;try{localStorage.setItem('lumina.tema',t)}catch(e){}pintarTema()}
function pintarTema(){const l=document.documentElement.dataset.theme==='light';$('#tema').innerHTML=ic(l?'moon':'sun');$('meta[name=theme-color]').content=l?'#faf7fd':'#0c0814'}
L.tema=t=>{document.documentElement.dataset.theme=t;try{localStorage.setItem('lumina.tema',t)}catch(e){}pintarTema()};
try{const t=localStorage.getItem('lumina.tema')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=t}catch(e){}

$('#brand-mark').innerHTML=ic('star');$('#sair').innerHTML=ic('exit')+'<span>Saída rápida</span>';pintarTema();
document.addEventListener('lumina:render',()=>{if(rota==='vigilancia'&&arg==='raiox')raiox()});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e});
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
render.foco=false;render();
})();
