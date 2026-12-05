// Kunhã · ilustrações próprias (SVG em linha, decorativas, aria-hidden).
// Paleta Clareira: classes a..y são pintadas pelo CSS (.ilu .a etc.), para o tema escuro e o modo calmo.
// a roxo #4C1D95 · b roxo médio #7C4DDB · c lilás claro #F1EBFB · d lilás #C9B5F5 · k tinta · w branco
// o laranja #F28C28 · g verde #087A4C · r vermelho #D0301A · s rosa suave #F7C6D0 · y amarelo #F6C945
// p1..p4 tons de pele · h1..h3 cabelos
'use strict';
window.L = window.L || {};
(function(){const L=window.L;
// mulher do busto para cima. x,y = centro do rosto; t = tipo de cabelo
function pessoa(x,y,pe,ca,ro,t){
  const r=12;let atras='',frente='';
  if(t==='longo')atras=`<path class="${ca}" d="M${x-15} ${y+18}V${y-1}a15 15 0 0 1 30 0v19z"/>`;
  if(t==='cacheado')atras=`<g class="${ca}"><circle cx="${x-9}" cy="${y-7}" r="9"/><circle cx="${x+9}" cy="${y-7}" r="9"/><circle cx="${x}" cy="${y-12}" r="9"/><circle cx="${x-13}" cy="${y+3}" r="7"/><circle cx="${x+13}" cy="${y+3}" r="7"/></g>`;
  if(t==='coque')atras=`<circle class="${ca}" cx="${x}" cy="${y-15}" r="7"/>`;
  if(t!=='cacheado')frente=`<path class="${ca}" d="M${x-r} ${y}a${r} ${r} 0 0 1 ${2*r} 0c-5-6-15-7-${2*r} 0z"/>`;
  return `${atras}<path class="${ro}" d="M${x-22} ${y+46}c0-17 8-25 22-25s22 8 22 25z"/><rect class="${pe}" x="${x-4}" y="${y+8}" width="8" height="10" rx="3"/><circle class="${pe}" cx="${x}" cy="${y}" r="${r}"/>${frente}`;
}
const brilho=(x,y,s,c)=>`<path class="${c||'y'} fx" d="M${x} ${y-s}q${s*.2} ${s*.8} ${s} ${s}q-${s*.8} ${s*.2}-${s} ${s}q-${s*.2}-${s*.8}-${s}-${s}q${s*.8}-${s*.2} ${s}-${s}z"/>`;
const tela=(x,y,w,h)=>`<rect class="k" x="${x}" y="${y}" width="${w}" height="${h}" rx="5"/><rect class="w" x="${x+3}" y="${y+5}" width="${w-6}" height="${h-10}" rx="2"/>`;
const lupa=(x,y,r,c)=>`<circle class="ln ${c||''}" cx="${x}" cy="${y}" r="${r}" stroke-width="4"/><path class="ln" d="M${x+r*.7} ${y+r*.7}l${r*.8} ${r*.8}" stroke-width="5"/>`;
const alerta=(x,y,s)=>`<path class="o" d="M${x} ${y-s}l${s} ${s*1.7}h-${2*s}z"/><path class="ln wl" d="M${x} ${y-s*.35}v${s*.55}m0 ${s*.35}v.1" stroke-width="2.6"/>`;
const I={
/* início: aprender (destaque) — mulher com celular, capelo e livro */
aprender:['0 0 160 120',`<circle class="c" cx="78" cy="66" r="50"/>${pessoa(66,52,'p2','h1','b','longo')}${tela(78,74,22,34)}<path class="w" d="M84 86h10M84 92h7" stroke="#C9B5F5" stroke-width="2"/><rect class="p2" x="74" y="92" width="10" height="8" rx="4"/>
<path class="a" d="M118 28l22 9-22 9-22-9z"/><path class="a" d="M106 41v8c0 4 24 4 24 0v-8l-12 5z"/><path class="ln" d="M138 37v12" stroke-width="2.5"/>
<path class="o" d="M110 96c8-4 16-4 22 0v14c-6-4-14-4-22 0z"/><path class="y" d="M132 96c6-4 14-4 20 0v14c-6-4-14-4-20 0z"/>${brilho(30,30,7)}${brilho(142,70,5,'d')}${brilho(40,100,4,'o')}`],
/* Antes do Match: dois celulares, balões, coração e lupa */
match:['0 0 160 120',`<circle class="c" cx="80" cy="62" r="52"/>${tela(30,26,40,70)}${tela(90,34,40,70)}<rect class="d" x="38" y="40" width="24" height="9" rx="4"/><rect class="s" x="38" y="54" width="18" height="9" rx="4"/><rect class="d" x="98" y="50" width="24" height="9" rx="4"/><rect class="c" x="104" y="64" width="18" height="9" rx="4"/>
<path class="r" d="M80 52c-6-9-20-4-14 6l14 12 14-12c6-10-8-15-14-6z"/>${lupa(118,96,11)}<circle class="w" cx="118" cy="96" r="8"/><path class="ln" d="M114 96l3 3 5-6" stroke-width="2.6"/>${brilho(22,18,5)}`],
/* home: pequenos */
coracao:['0 0 64 64',`<circle class="c" cx="32" cy="32" r="28"/><path class="r" d="M30 24c-5-8-18-4-13 6l13 11 13-11c5-10-8-14-13-6z"/>${lupa(40,40,8)}`],
escudo:['0 0 64 64',`<circle class="c" cx="32" cy="32" r="28"/><path class="b" d="M32 12l17 6v12c0 11-7 19-17 23-10-4-17-12-17-23V18z"/><path class="ln wl" d="M24 32l6 6 11-12" stroke-width="4"/>`],
olho:['0 0 64 64',`<circle class="c" cx="32" cy="32" r="28"/>${tela(20,10,24,44)}<path class="d" d="M24 32c4-6 12-6 16 0-4 6-12 6-16 0z"/><circle class="a" cx="32" cy="32" r="3"/>`],
balao:['0 0 64 64',`<circle class="c" cx="32" cy="32" r="28"/><path class="b" d="M14 18h30a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H28l-9 8v-8h-5a6 6 0 0 1-6-6V24a6 6 0 0 1 6-6z"/><rect class="w" x="18" y="26" width="22" height="4" rx="2"/><rect class="w" x="18" y="34" width="14" height="4" rx="2"/>${alerta(48,48,8)}`],
sino:['0 0 64 64',`<circle class="wa" cx="32" cy="32" r="28"/><path class="w" d="M20 42V30a12 12 0 0 1 24 0v12l4 4H16z"/><circle class="w" cx="32" cy="50" r="4"/><path class="ln wl" d="M10 22c2-6 6-10 10-12M54 22c-2-6-6-10-10-12" stroke-width="3"/>`],
/* 11 itens do "O que você tem?" */
foto:['0 0 64 64',`<rect class="d" x="8" y="12" width="40" height="32" rx="5"/><circle class="y" cx="20" cy="22" r="4"/><path class="b" d="M8 38l12-10 10 8 8-6 10 8v2a5 5 0 0 1-5 4H13a5 5 0 0 1-5-5z"/><circle class="w" cx="44" cy="42" r="9"/>${lupa(44,42,9)}`],
nome:['0 0 64 64',`<rect class="d" x="8" y="16" width="48" height="32" rx="6"/><rect class="a" x="8" y="16" width="48" height="11" rx="5"/><circle class="w" cx="15" cy="21" r="2"/><rect class="w" x="14" y="32" width="36" height="5" rx="2.5"/><rect class="c" x="14" y="40" width="24" height="4" rx="2"/>`],
cpf:['0 0 64 64',`<rect class="g" x="6" y="14" width="52" height="36" rx="6"/><rect class="w" x="10" y="18" width="44" height="28" rx="3"/><circle class="p3" cx="21" cy="29" r="5"/><path class="b" d="M13 42c0-6 4-8 8-8s8 2 8 8z"/><rect class="d" x="33" y="26" width="17" height="4" rx="2"/><rect class="c" x="33" y="34" width="12" height="4" rx="2"/>`],
justica:['0 0 64 64',`<rect class="a" x="30" y="12" width="4" height="38" rx="2"/><rect class="a" x="18" y="48" width="28" height="6" rx="3"/><path class="ln" d="M12 20h40" stroke-width="3.5"/><path class="d" d="M6 34l7-13 7 13a7 5 0 0 1-14 0z"/><path class="d" d="M44 34l7-13 7 13a7 5 0 0 1-14 0z"/><circle class="o" cx="32" cy="12" r="4"/>`],
civil:['0 0 64 64',`<circle class="ln oo" cx="24" cy="36" r="13" stroke-width="5"/><circle class="ln bb" cx="40" cy="36" r="13" stroke-width="5"/><path class="d" d="M20 18l4-6 4 6-4 4z"/>`],
profissao:['0 0 64 64',`<path class="ln" d="M24 20v-4a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v4" stroke-width="3.5"/><rect class="o" x="8" y="20" width="48" height="32" rx="6"/><rect class="k" x="8" y="32" width="48" height="4"/><rect class="w" x="28" y="30" width="8" height="8" rx="2"/>`],
empresa:['0 0 64 64',`<rect class="b" x="14" y="10" width="26" height="46" rx="3"/><rect class="d" x="40" y="26" width="14" height="30" rx="2"/>${[16,26,36].map(y=>`<rect class="w" x="19" y="${y}" width="6" height="6" rx="1"/><rect class="w" x="29" y="${y}" width="6" height="6" rx="1"/>`).join('')}<rect class="a" x="23" y="46" width="8" height="10"/><path class="ln" d="M8 56h48" stroke-width="3"/>`],
invest:['0 0 64 64',`<ellipse class="y" cx="18" cy="46" rx="10" ry="4"/><rect class="y" x="8" y="38" width="20" height="8"/><ellipse class="o" cx="18" cy="38" rx="10" ry="4"/><path class="ln gg" d="M28 30l9-8 6 5 11-13" stroke-width="4"/><path class="g" d="M48 12h8v8z"/>${alerta(46,46,9)}`],
telefone:['0 0 64 64',`${tela(16,8,26,48)}<path class="d" d="M22 20h14v16H22z"/><path class="r" d="M44 22a8 8 0 0 1 16 0c0 7-8 14-8 14s-8-7-8-14z"/><circle class="w" cx="52" cy="22" r="3"/>`],
link:['0 0 64 64',`<path class="ln bb" d="M28 22l4-4a9 9 0 0 1 13 13l-4 4M36 42l-4 4a9 9 0 0 1-13-13l4-4" stroke-width="5"/><path class="ln" d="M26 38l12-12" stroke-width="4"/>${alerta(48,48,9)}`],
perfil:['0 0 64 64',`<rect class="d" x="10" y="8" width="38" height="48" rx="6"/><circle class="w" cx="29" cy="24" r="8"/><path class="w" d="M17 42c0-8 5-11 12-11s12 3 12 11z"/><rect class="c" x="17" y="46" width="24" height="4" rx="2"/><circle class="o" cx="48" cy="46" r="10"/><path class="ln wl" d="M45 43a3 3 0 1 1 4 3v2m0 3v.1" stroke-width="2.6"/>`],
/* Já aconteceu: mão que segura um coração com escudo */
aconteceu:['0 0 120 120',`<circle class="c" cx="60" cy="60" r="50"/><path class="b" d="M60 22l26 9v18c0 17-11 29-26 35-15-6-26-18-26-35V31z"/><path class="s" d="M60 42c-5-8-17-4-12 5l12 11 12-11c5-9-7-13-12-5z"/><path class="p2" d="M18 92c10-6 22-8 30-4l20 2c4 1 4 7 0 8l-14 1 22 2 20-12c4-2 8 3 4 6l-24 16H18z"/>`],
/* Apoio: duas mulheres abraçadas */
apoio:['0 0 120 120',`<circle class="c" cx="60" cy="62" r="50"/>${pessoa(44,50,'p1','h1','b','cacheado')}${pessoa(76,52,'p3','h3','o','longo')}<path class="p3" d="M40 82c10-6 22-6 30 0l-3 6c-8-4-16-4-24 0z"/><path class="r fx" d="M60 18c-3-5-10-2-7 3l7 6 7-6c3-5-4-8-7-3z"/>`],
/* Isso é golpe? (home): lupa sobre envelope com alerta */
confere:['0 0 64 64',`<circle class="c" cx="32" cy="32" r="28"/><rect class="b" x="9" y="18" width="34" height="24" rx="4"/><path class="ln wl" d="M10 20l16 12 16-12" stroke-width="2.5"/>${alerta(44,18,7)}${lupa(40,40,9)}<circle class="w" cx="40" cy="40" r="6"/>`],
/* Fique por Dentro (home): jornal com antena de radar */
radar:['0 0 64 64',`<circle class="c" cx="32" cy="32" r="28"/><rect class="w" x="12" y="16" width="32" height="34" rx="4"/><rect class="b" x="16" y="21" width="24" height="6" rx="2"/><path class="ln" d="M17 33h22M17 38h22M17 43h14" stroke-width="2.5"/><path class="ln oo" d="M44 14a10 10 0 0 1 10 10M44 8a16 16 0 0 1 16 16" stroke-width="3"/><circle class="o" cx="45" cy="23" r="3"/>`],
/* Comunidade (home): três balões de conversa sem rosto */
comunidade:['0 0 64 64',`<circle class="c" cx="32" cy="32" r="28"/><path class="b" d="M10 16h24a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H20l-7 6v-6h-3a5 5 0 0 1-5-5V21a5 5 0 0 1 5-5z"/><path class="o" d="M30 30h22a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5h-2v6l-7-6H30a5 5 0 0 1-5-5v-9a5 5 0 0 1 5-5z"/><path class="r" d="M22 26c-2-4-8-2-6 2l6 5 6-5c2-4-4-6-6-2z"/><circle class="w" cx="35" cy="40" r="2"/><circle class="w" cx="42" cy="40" r="2"/><circle class="w" cx="49" cy="40" r="2"/>`],
/* Radar: ilustrações das notícias */
r_doente:['0 0 64 64',`<circle class="c" cx="32" cy="32" r="28"/>${tela(18,8,28,48)}<path class="r" d="M32 24c-4-7-15-3-11 5l11 10 11-10c4-8-7-12-11-5z"/><path class="ln wl" d="M32 26v8M28 30h8" stroke-width="2.5"/>`],
r_rosto:['0 0 64 64',`<circle class="c" cx="32" cy="32" r="28"/>${tela(18,8,28,48)}<circle class="p3" cx="32" cy="28" r="7"/><path class="b" d="M22 44c0-6 4-9 10-9s10 3 10 9z"/><path class="ln oo" d="M22 18h-2v4M42 18h2v4M22 44h-2v-4M42 44h2v-4" stroke-width="2.5"/>`],
r_policial:['0 0 64 64',`<circle class="c" cx="32" cy="32" r="28"/><path class="a" d="M32 12l17 6v12c0 11-7 19-17 23-10-4-17-12-17-23V18z"/><path class="y" d="M32 22l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z"/>${alerta(48,46,7)}`],
r_presente:['0 0 64 64',`<circle class="c" cx="32" cy="32" r="28"/><rect class="b" x="14" y="28" width="30" height="22" rx="3"/><rect class="a" x="12" y="22" width="34" height="8" rx="2"/><rect class="y" x="27" y="22" width="4" height="28"/><path class="ln" d="M29 22c-4-8-12-6-9-1 2 2 6 1 9 1zm0 0c4-8 12-6 9-1-2 2-6 1-9 1z" stroke-width="2.5"/><circle class="o" cx="48" cy="44" r="8"/><path class="ln wl" d="M48 39v10M45 41h5a2 2 0 0 1 0 4h-4a2 2 0 0 0 0 4h5" stroke-width="2"/>`],
r_lei:['0 0 64 64',`<circle class="c" cx="32" cy="32" r="28"/><rect class="w" x="16" y="10" width="28" height="38" rx="3"/><path class="ln" d="M21 18h18M21 24h18M21 30h12" stroke-width="2.5"/><circle class="g" cx="44" cy="44" r="11"/><path class="ln wl" d="M44 38v6l4 3" stroke-width="2.5"/>`],
/* trilhas do Celular sem medo */
t_primeiros:['0 0 64 64',`<circle class="c" cx="32" cy="32" r="28"/>${tela(20,10,24,44)}<path class="ln bb" d="M25 30a10 10 0 0 1 14 0M28 34a5 5 0 0 1 8 0" stroke-width="3"/><circle class="a" cx="32" cy="39" r="2.5"/>`],
t_golpes:['0 0 64 64',`<circle class="c" cx="32" cy="32" r="28"/><path class="b" d="M12 16h28a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5H24l-8 7v-7h-4a5 5 0 0 1-5-5V21a5 5 0 0 1 5-5z"/><path class="ln wl" d="M26 22v8a4 4 0 0 1-8 0" stroke-width="3"/>${alerta(48,46,9)}`],
t_conta:['0 0 64 64',`<circle class="c" cx="32" cy="32" r="28"/><path class="ln" d="M24 28v-6a8 8 0 0 1 16 0v6" stroke-width="4"/><rect class="a" x="18" y="28" width="28" height="22" rx="5"/><circle class="y" cx="32" cy="38" r="3.5"/><rect class="y" x="30.5" y="39" width="3" height="6" rx="1.5"/>`],
t_aconteceu:['0 0 64 64',`<circle class="c" cx="32" cy="32" r="28"/><path class="b" d="M32 12l17 6v12c0 11-7 19-17 23-10-4-17-12-17-23V18z"/><path class="s" d="M32 26c-3-5-11-3-8 3l8 7 8-7c3-6-5-8-8-3z"/>`],
t_amiga:['0 0 64 64',`<circle class="c" cx="32" cy="32" r="28"/><g transform="translate(0 12) scale(.72)">${pessoa(24,26,'p4','h1','b','coque')}</g><g transform="translate(22 14) scale(.72)">${pessoa(24,26,'p2','h2','o','curto')}</g>`],
/* SOS vazio: mulher escolhendo pessoa de confiança */
sosvazio:['0 0 140 110',`<circle class="c" cx="70" cy="58" r="48"/>${pessoa(52,46,'p4','h2','b','cacheado')}<rect class="w" x="80" y="30" width="44" height="54" rx="8"/><circle class="d" cx="94" cy="46" r="7"/><rect class="d" x="104" y="42" width="14" height="4" rx="2"/><circle class="s" cx="94" cy="66" r="7"/><rect class="s" x="104" y="62" width="14" height="4" rx="2"/><circle class="g" cx="120" cy="84" r="10"/><path class="ln wl" d="M120 79v10M115 84h10" stroke-width="3"/>`]
};
// semáforo: estado 'vermelho' | 'amarelo' | 'verde' | ''
function semaforo(e){const on=(c,k)=>e===k?`${c} sem-on`:`${c} sem-off`;
  return `<svg class="ilu sem sem-${e||'nada'}" viewBox="0 0 60 150" aria-hidden="true" focusable="false"><rect class="k" x="6" y="4" width="48" height="128" rx="14"/><rect class="k" x="26" y="130" width="8" height="18"/><circle class="${on('r','vermelho')}" cx="30" cy="30" r="15"/><circle class="${on('y','amarelo')}" cx="30" cy="68" r="15"/><circle class="${on('g','verde')}" cx="30" cy="106" r="15"/></svg>`}
L.ILU=Object.fromEntries(Object.entries(I).map(([k,[vb,c]])=>[k,`<svg class="ilu ilu-${k}" viewBox="${vb}" aria-hidden="true" focusable="false">${c}</svg>`]));
L.ilu=(n,cls='')=>(L.ILU[n]||'').replace('class="ilu ',`class="ilu ${cls} `);
L.semaforo=semaforo;
})();
