// Tela da frente do disfarce: um app comum que funciona de verdade.
// Calculadora: o código + "=" abre o app. Outras: toque 3 vezes no título ou segure 1 segundo.
'use strict';
(function(){
const $=s=>document.querySelector(s), H=document.documentElement;
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RECEITAS=[
 ['Bolo de cenoura','40 minutos',['3 cenouras médias','3 ovos','1 xícara de óleo','2 xícaras de açúcar','2 xícaras de farinha de trigo','1 colher de sopa de fermento'],['Bata no liquidificador a cenoura, os ovos e o óleo.','Misture o açúcar e a farinha numa tigela.','Junte o creme da cenoura à tigela e mexa bem.','Coloque o fermento por último.','Asse em forno médio por 40 minutos.']],
 ['Arroz de forno','35 minutos',['3 xícaras de arroz cozido','1 lata de milho','200 g de presunto em cubos','1 caixa de creme de leite','150 g de queijo ralado'],['Misture o arroz, o milho, o presunto e o creme de leite.','Coloque numa forma untada.','Cubra com o queijo.','Leve ao forno até dourar.']],
 ['Panqueca simples','25 minutos',['1 xícara de leite','1 xícara de farinha de trigo','1 ovo','1 pitada de sal','Recheio a gosto'],['Bata o leite, a farinha, o ovo e o sal.','Unte uma frigideira e espalhe uma concha da massa.','Vire quando soltar do fundo.','Recheie, enrole e sirva.']],
 ['Farofa de banana','15 minutos',['2 bananas-da-terra','2 colheres de manteiga','1 cebola picada','2 xícaras de farinha de mandioca','Sal a gosto'],['Doure a cebola na manteiga.','Junte a banana em rodelas e frite um pouco.','Acrescente a farinha aos poucos, mexendo.','Tempere com sal e sirva.']],
 ['Feijão tropeiro','30 minutos',['2 xícaras de feijão cozido sem caldo','150 g de bacon','2 ovos','1 xícara de farinha de mandioca','Couve picada e cheiro-verde'],['Frite o bacon até ficar crocante.','Mexa os ovos na mesma panela.','Junte o feijão e a couve.','Acrescente a farinha e o cheiro-verde.']],
 ['Suco verde','5 minutos',['1 folha de couve','1 maçã','Suco de 1 limão','1 pedaço de gengibre','300 ml de água gelada'],['Lave bem a couve e a maçã.','Bata tudo no liquidificador.','Coe se preferir.','Sirva gelado.']]];
const BELEZA=[['Batom matte Rosa Nude','29,90'],['Base líquida cobertura média','54,90'],['Máscara de cílios à prova d\'água','39,90'],['Pó compacto translúcido','34,90'],['Paleta de sombras 9 cores','69,90'],['Lápis de olho preto','19,90'],['Hidratante labial com cor','14,90'],['Demaquilante bifásico','27,90']];
const NOTAS=[['Mercado','Arroz, feijão, café, pão, frutas, sabão em pó.'],['Conta de luz','Pagar até o dia 10.'],['Aniversário da tia Rosa','Sábado, às 16h. Levar o bolo.'],['Escola','Ligar amanhã sobre a reunião de pais.'],['Farmácia','Comprar vitamina e protetor solar.']];
const DIAS=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const cfg=()=>L.df?.cfg()||{};
let sacola=0;
const VOLTA=`<button type="button" class="fr-voltar" data-voltar aria-label="Voltar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button>`;
function topo(t){return `<header class="fr-top">${VOLTA}<h1 id="fr-t" class="fr-entrada">${e(t)}</h1></header>`}
function calc(){return `<div class="fr-calc"><div class="fr-calc-top">${VOLTA}</div><output id="fr-tela" class="fr-tela" aria-live="polite" aria-label="Resultado">0</output>
<div class="fr-teclas">${[['C','Limpar','f'],['⌫','Apagar','f'],['%','Por cento','f'],['÷','Dividir','o'],['7'],['8'],['9'],['×','Multiplicar','o'],['4'],['5'],['6'],['−','Menos','o'],['1'],['2'],['3'],['+','Mais','o'],['0','','z'],[',','Vírgula'],['=','Igual','o']].map(([k,l,c])=>`<button type="button" data-k="${k}" class="${c||''}"${l?` aria-label="${l}"`:''}>${k}</button>`).join('')}</div></div>`}
function receitas(){return topo('Receitas')+`<p class="fr-sub">Fáceis para o dia a dia</p><ul class="fr-lista">${RECEITAS.map(([t,m,ing,pas])=>`<li><details><summary><b>${e(t)}</b><small>${e(m)}</small></summary><h2>Ingredientes</h2><ul>${ing.map(x=>`<li>${e(x)}</li>`).join('')}</ul><h2>Modo de preparo</h2><ol>${pas.map(x=>`<li>${e(x)}</li>`).join('')}</ol></details></li>`).join('')}</ul>`}
function tempo(){const c=cfg().cidade||'Sua cidade',h=new Date();const t=[28,30,29,27,31,29];return topo('Tempo')+`<div class="fr-agora"><span>${e(c)}</span><b>28°</b><span>Parcialmente nublado</span><small>Máx. 31° · Mín. 23°</small></div>
<ul class="fr-horas">${[0,1,2,3,4,5].map(i=>`<li><span>${String((h.getHours()+i)%24).padStart(2,'0')}h</span><b>${t[i]}°</b></li>`).join('')}</ul>
<ul class="fr-dias">${[1,2,3,4,5].map(i=>`<li><span>${DIAS[(h.getDay()+i)%7]}</span><span>${['Sol','Nublado','Chuva fraca','Sol','Parcialmente nublado'][i-1]}</span><b>${[31,29,26,30,30][i-1]}° / ${[23,22,21,22,23][i-1]}°</b></li>`).join('')}</ul>`}
function beleza(){return topo('Beleza')+`<p class="fr-sub">Ofertas da semana · <span id="fr-sacola">Sacola: ${sacola}</span></p><ul class="fr-lista fr-prod">${BELEZA.map(([t,p])=>`<li><span><b>${e(t)}</b><small>R$ ${p}</small></span><button type="button" data-add>Adicionar</button></li>`).join('')}</ul>`}
function notas(){return topo('Notas')+`<p class="fr-sub">${NOTAS.length} notas</p><ul class="fr-lista">${NOTAS.map(([t,d])=>`<li><details><summary><b>${e(t)}</b><small>${e(d.length>28?d.slice(0,28).trim()+"…":d)}</small></summary><p>${e(d)}</p></details></li>`).join('')}</ul>`}
const TELAS={calculadora:calc,receitas,tempo,maquiagem:beleza,notas};
let expr='';
function montar(){const n=L.df?.nome();const f=$('#front');if(!n||!f)return false;
  f.className='fr fr-'+n;f.setAttribute('aria-label',L.df.rotulo(n));f.innerHTML=TELAS[n]();expr='';document.title=L.df.rotulo(n);return true}
function mostrar(){if(!montar())return abrir();H.classList.add('df-on');try{speechSynthesis.cancel()}catch(x){}scrollTo(0,0);const t=$('#fr-t')||$('#front button');t?.setAttribute('tabindex','-1');t?.focus({preventScroll:true})}
function abrir(){H.classList.remove('df-on');const f=$('#front');if(f)f.innerHTML='';L.render?.()}
L.front={mostrar,abrir,ativo:()=>H.classList.contains('df-on')};
// calculadora
const fmt=s=>s.replace(/\*/g,'×').replace(/\//g,'÷').replace(/-/g,'−').replace(/\./g,',')||'0';
function conta(s){s=s.replace(/[^0-9.+\-*/]/g,'').replace(/[+\-*/.]+$/,'');if(!s)return '0';try{const v=Function('"use strict";return ('+s+')')();if(!isFinite(v))return 'Erro';return String(Math.round(v*1e10)/1e10)}catch(x){return 'Erro'}}
async function tecla(k){const tela=$('#fr-tela');
  if(k==='C')expr='';else if(k==='⌫')expr=expr.slice(0,-1);
  else if(k==='='){const cru=expr;
    if(/^\d{4,12}$/.test(cru)){if(L.pinAtivo?.()){try{await L.desbloquear(cru);expr='';return abrir()}catch(x){}}else if(cru===String(cfg().cod||'')){expr='';return abrir()}}
    const r=conta(expr);expr=r==='Erro'?'':r;tela.textContent=r==='Erro'?'Erro':fmt(r);return}
  else if(k==='%'){expr=conta(expr+'/100');if(expr==='Erro')expr=''}
  else{const m={'÷':'/','×':'*','−':'-','+':'+',',':'.'}[k]||k;if(/[+\-*/]/.test(m)&&/[+\-*/]$/.test(expr))expr=expr.slice(0,-1);expr+=m}
  tela.textContent=fmt(expr)}
// entrada escondida: 3 toques ou segurar 1 segundo no título
let toq=0,toqT=null,seg=null;
document.addEventListener('click',ev=>{const f=ev.target.closest('#front');if(!f)return;
  if(ev.target.closest('[data-voltar]'))return abrir();
  const b=ev.target.closest('[data-k]');if(b)return tecla(b.dataset.k);
  if(ev.target.closest('[data-add]')){sacola++;const s=$('#fr-sacola');if(s)s.textContent='Sacola: '+sacola;ev.target.textContent='Adicionado';return}
  if(ev.target.closest('.fr-entrada')){toq++;clearTimeout(toqT);toqT=setTimeout(()=>toq=0,1500);if(toq>=3){toq=0;abrir()}}});
document.addEventListener('pointerdown',ev=>{if(ev.target.closest('#front .fr-entrada')){clearTimeout(seg);seg=setTimeout(abrir,1000)}});
['pointerup','pointercancel','pointerleave'].forEach(t=>document.addEventListener(t,()=>clearTimeout(seg)));
document.addEventListener('keydown',ev=>{if(!H.classList.contains('df-on')||!$('#fr-tela'))return;if(ev.target.closest?.('button')&&(ev.key==='Enter'||ev.key===' '))return;const k={'Enter':'=','Backspace':'⌫','Escape':'C','*':'×','/':'÷','-':'−','.':',',',':','}[ev.key]||(/^[0-9+%=]$/.test(ev.key)?ev.key:null);if(k){ev.preventDefault();tecla(k)}});
if(H.classList.contains('df-on'))mostrar();
})();
