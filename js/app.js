'use strict';
/* Kunhã — núcleo: estado, armazenamento cifrado, rotas e módulos */
(()=>{
// Toda vez que o app abre, começa no Início, não na última tela.
// Exceções: links que pedem uma tela (têm ?ir=1, como a aula enviada a uma amiga e os atalhos do ícone) e o SOS rápido.
try{const u=new URL(location.href);if(u.searchParams.has('ir')){u.searchParams.delete('ir');history.replaceState(null,'',u.pathname+u.search+u.hash)}
  else if(location.hash!=='#/sos/agora'&&location.hash!=='#/inicio')history.replaceState(null,'',u.pathname+u.search+'#/inicio')}catch(e){}
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dt=t=>t?new Date(t).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}):'-';
const local=t=>{const d=new Date(t-new Date(t).getTimezoneOffset()*6e4);return d.toISOString().slice(0,16)};
const enc=encodeURIComponent;
const ext=(href,txt,cls='btn sec')=>`<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${txt} ${ic('ext')}</a>`;

/* ---------- ícones ---------- */
/* Ícones: Lucide (lucide.dev), licença ISC. Traço 1,5 px em grade de 24 px. */
const P={
 play:'<path d="M8 5v14l11-7z"/>',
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
 left:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
 cog:'<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/>',
 mic:'<path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>',
 vol:'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
 siren:'<path d="M7 18v-6a5 5 0 1 1 10 0v6"/><path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"/><path d="M21 12h1"/><path d="M18.5 4.5 18 5"/><path d="M2 12h1"/><path d="M12 2v1"/><path d="m4.929 4.929.707.707"/><path d="M12 12v6"/>',
 phonecel:'<rect x="6" y="2" width="12" height="20" rx="2" ry="2"/><path d="M12 18h.01"/>',
 usersearch:'<circle cx="10" cy="7" r="4"/><path d="M10.3 15H7a4 4 0 0 0-4 4v2"/><circle cx="17" cy="17" r="3"/><path d="m21 21-1.9-1.9"/>',
 eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
 msgwarn:'<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
 grad:'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
 book:'<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/>',
 key:'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',
 camera:'<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',
 ban:'<circle cx="12" cy="12" r="10"/><path d="M4.929 4.929 19.07 19.071"/>',
 handheart:'<path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"/><path d="m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95"/><path d="m2 15 6 6"/><path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91"/>',
 store:'<path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"/><path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"/><path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"/>',
 eyeoff:'<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
 gift:'<path d="M12 7v14"/><path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"/><rect x="3" y="7" width="18" height="4" rx="1"/>',
 briefcase:'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
 landmark:'<path d="M10 18v-7"/><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/>',
 userx:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="17" x2="22" y1="8" y2="13"/><line x1="22" x2="17" y1="8" y2="13"/>',
 wifioff:'<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',
 sparkles:'<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',
 flag:'<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>',
 finger:'<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/>',
 mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/>',
 link:'<path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13"/><path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11"/><path d="m9 15 6-6"/>'
};
const ic=(n,c='')=>`<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n]||''}</svg>`;
L.ic=ic;

/* ---------- estado e armazenamento ---------- */
const BASE={casos:[],check:[],guardar:false,pin:false,vig:{r:{},itens:{},ultimo:null},saida:'tempo',proxy:'',contato:{nome:'',tel:''},golpes:{},aprendi:[],match:{tem:[],sinais:[]}};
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

/* ---------- entrar com a digital ou o rosto ----------
   Usa o leitor do próprio celular (WebAuthn, o mesmo dos bancos no navegador). A digital nunca sai do celular
   e a Kunhã nunca vê a digital. O código continua valendo: a digital só destrava o código guardado, que fica
   criptografado com uma chave que o celular só libera depois da digital (extensão PRF). Onde o celular não
   tem PRF, a chave fica no navegador, presa ao app, e só é usada depois que a digital confere. */
const BIO_K='lumina.bio';
const bioCfg=()=>{try{return JSON.parse(localStorage.getItem(BIO_K)||'null')}catch(e){return null}};
const bioTem=()=>!!bioCfg();
async function bioPode(){try{return !!(window.PublicKeyCredential&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())}catch(e){return false}}
function idb(op,val){return new Promise((ok,no)=>{const r=indexedDB.open('kunha-bio',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onerror=()=>no(r.error);
  r.onsuccess=()=>{const t=r.result.transaction('k','readwrite').objectStore('k');const q=op==='get'?t.get('k'):op==='del'?t.delete('k'):t.put(val,'k');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)}})}
async function prfChave(bytes){const b=await crypto.subtle.importKey('raw',bytes,'HKDF',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:new Uint8Array(16),info:new TextEncoder().encode('kunha-bio')},b,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function bioPedir(id,salt){const a=await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),
  allowCredentials:[{type:'public-key',id:unb64(id),transports:['internal']}],userVerification:'required',timeout:60000,extensions:salt?{prf:{eval:{first:unb64(salt)}}}:{}}});
  const r=a.getClientExtensionResults?.()?.prf?.results?.first;return r?new Uint8Array(r):null}
async function bioAtivar(pin){
  const salt=b64(crypto.getRandomValues(new Uint8Array(32)));
  /* Nome neutro de propósito: aparece no gerenciador de senhas do celular. */
  const c=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:'Acesso'},
    user:{id:crypto.getRandomValues(new Uint8Array(16)),name:'acesso',displayName:'Acesso'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],
    authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'discouraged'},timeout:60000,
    extensions:{prf:{eval:{first:unb64(salt)}}}}});
  const id=b64(c.rawId),ext=c.getClientExtensionResults?.()?.prf||{};
  let segredo=ext.results?.first?new Uint8Array(ext.results.first):null;
  if(!segredo&&ext.enabled!==false){try{segredo=await bioPedir(id,salt)}catch(e){}}
  let chave,modo;
  if(segredo){chave=await prfChave(segredo);modo='prf'}
  else{chave=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);await idb('put',chave);modo='local'}
  const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},chave,new TextEncoder().encode(pin));
  localStorage.setItem(BIO_K,JSON.stringify({id,salt,modo,i:b64(iv),c:b64(ct)}));
}
async function bioEntrar(){const o=bioCfg();if(!o)throw new Error('sem');
  const segredo=await bioPedir(o.id,o.modo==='prf'?o.salt:null);
  const chave=o.modo==='prf'?(segredo?await prfChave(segredo):null):await idb('get');if(!chave)throw new Error('chave');
  const pin=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(o.i)},chave,unb64(o.c)));
  await desbloquear(pin)}
function bioTirar(){try{localStorage.removeItem(BIO_K)}catch(e){}idb('del').catch(()=>{})}
L.bio={tem:bioTem,entrar:async()=>{await bioEntrar()}};
async function sha(buf){try{const h=await crypto.subtle.digest('SHA-256',buf);return [...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('')}catch(e){return 'indisponível neste navegador'}}
function toast(m,ms=2600){const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),ms)}
L.toast=toast;
async function copiar(txt,b){try{await navigator.clipboard.writeText(txt);toast('Copiado');if(b)b.innerHTML=ic('check')+' Copiado'}catch(e){toast('Não foi possível copiar. Selecione o texto e copie manualmente.')}}
function baixar(nome,data){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/plain;charset=utf-8'}));a.download=nome;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}

/* ---------- disfarce do app (ícone, nome e tela da frente) ----------
   Fica em localStorage 'lumina.disfarce', fora da senha de propósito: precisa valer antes de destravar. */
const DF={kunha:['Kunhã'],receitas:['Receitas'],calculadora:['Calculadora'],tempo:['Tempo'],maquiagem:['Beleza'],notas:['Notas']};
const DF_COR={receitas:'#F28C28',calculadora:'#2B2B2B',tempo:'#3B9EFF',maquiagem:'#E8A0B4',notas:'#F6C945'};
const dfCfg=()=>{try{return JSON.parse(localStorage.getItem('lumina.disfarce')||'{}')||{}}catch(e){return {}}};
const dfGravar=c=>{try{localStorage.setItem('lumina.disfarce',JSON.stringify(c))}catch(e){}};
function dfNome(){const c=dfCfg();if(c.n)return DF[c.n]&&c.n!=='kunha'?c.n:'';const q=(location.search.match(/[?&]d=([a-z]+)/)||[])[1];return DF[q]&&q!=='kunha'?q:''}
const dfImg=k=>k==='kunha'?'icons/icon-192.png':'icons/disfarce/'+k+'-192.png';
L.df={cfg:dfCfg,nome:dfNome,rotulo:n=>DF[n]?.[0]||''};
function dfAplicarHead(n){const h=document.head,set=(s,a,v)=>h.querySelector(s)?.setAttribute(a,v);
  set('link[rel=manifest]','href',n?'manifest-'+n+'.webmanifest':'manifest.webmanifest');
  set('link[rel=apple-touch-icon]','href',n?'icons/disfarce/'+n+'-180.png':'icons/apple-touch-icon.png');
  set('link[rel=icon]','href',n?'icons/disfarce/'+n+'-192.png':'icons/icon-192.png');
  set('meta[name=apple-mobile-web-app-title]','content',n?DF[n][0]:'Kunhã');
  if(n)document.documentElement.dataset.disfarce=n;else delete document.documentElement.dataset.disfarce;
  pintarTema()}
let dfMostrarCod=false;
function dfPicker(){const c=dfCfg(),cur=DF[c.n]?c.n:(dfNome()||'kunha'),pin=(()=>{try{return !!localStorage.getItem('lumina.enc')}catch(e){return false}})();
  return `<h2 id="df-sec">Disfarce do app</h2><p class="mut">Troque o nome e o ícone. Quem pegar o celular vê outro app.</p>
<div class="df-grid" role="group" aria-label="Escolha o disfarce">${Object.entries(DF).map(([k,[t]])=>`<button data-df="${k}" class="${cur===k?'on':''}" aria-pressed="${cur===k}"><img src="${dfImg(k)}" alt="" width="60" height="60"><span>${t}</span></button>`).join('')}</div>
${cur==='kunha'?'':`<div class="card glow df-op">
<label class="opt"><input type="checkbox" id="df-abrir" ${c.abrir!==false?'checked':''}><span><b>Abrir disfarçado</b><br><span class="mut">Ao abrir, aparece ${DF[cur][0]}. ${cur==='calculadora'?'Para entrar, digite o código e toque em =.':'Para entrar, toque 3 vezes no título. Ou segure 1 segundo.'}</span></span></label>
${cur==='calculadora'?(pin?`<p class="note">${ic('lock')}<span>O código da calculadora é o seu código da Kunhã. Digite o código e toque em =.</span></p>`:`<form id="f-dfcod" class="df-cod"><label for="df-cod">Código para entrar (4 a 8 números)</label><p class="mut cod-aviso">Você mesma criou este código. Não use a senha do banco nem a do celular. A Kunhã nunca pede senha ou código de outro app.</p>${dfMostrarCod?`<p class="df-novo">Seu código é <b>${esc(c.cod)}</b>. Guarde na memória.</p>`:''}<div class="row"><input id="df-cod" name="cod" type="password" inputmode="numeric" pattern="[0-9]{4,8}" minlength="4" maxlength="8" placeholder="Novo código" autocomplete="off"><button class="btn inline">Salvar</button></div></form>`):''}
${cur==='tempo'?`<form id="f-dfcid" class="df-cod"><label for="df-cid">Cidade que aparece na previsão</label><div class="row"><input id="df-cid" name="cidade" value="${esc(c.cidade||'')}" placeholder="Sua cidade" autocomplete="off"><button class="btn inline">Salvar</button></div></form>`:''}
</div>
<p class="note">${ic('arrow')}<span><b>Para voltar do disfarce para a Kunhã:</b> toque na setinha ‹ no canto de cima${cur==='calculadora'?', ou digite o código e toque em =':', ou toque 3 vezes no título'}.${pin?' Vai pedir o seu código da Kunhã.':' Dica: crie um código da Kunhã, assim ninguém mais entra.'}</span></p>
${NAT?`<p class="note">${ic('check')}<span>O ícone muda sozinho em alguns segundos.</span></p>`:dfTrocaIcone(cur)}`}`}
function dfTrocaIcone(cur){const link=location.origin+location.pathname+'?d='+cur,inst=ehInstalado(),ios=navInfo().ios;
  return `<div class="card df-inst"><b>${inst?'O ícone na tela ainda não mudou?':'Agora coloque na tela com o ícone novo.'}</b>
<p class="mut">${inst?'O celular não deixa um site trocar o ícone que já está na tela. É preciso tirar o ícone antigo e colocar o novo. Leva 1 minuto:':'Toque no botão abaixo. Se a Kunhã já estiver na tela, tire o ícone antigo antes.'}</p>
<ol class="inst-passos">${inst?`<li><span><b>Tire o ícone antigo:</b> segure o dedo em cima dele e toque em ${ios?'<b>Remover App</b> e depois em <b>Apagar da Tela de Início</b>':'<b>Desinstalar</b> ou <b>Remover</b>'}.</span></li>
<li><span><b>Abra este link no ${ios?'Safari':'Chrome'}:</b><span class="inst-link"><code>${esc(link)}</code><button class="btn sec inline" data-act="df-link" data-l="${esc(link)}">${ic('copy')} Copiar o link</button></span></span></li>
<li><span>Vai abrir ${esc(DF[cur]?.[0]||'o disfarce')}. ${ios?'Toque em <b>Compartilhar</b> (o quadrado com a seta para cima) e depois em <b>Adicionar à Tela de Início</b>':'Toque no menu <b>⋮</b> e depois em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>'}. O ícone novo aparece.</span></li>`:`<li><span>Tire o ícone antigo da Kunhã, se ele estiver na tela.</span></li><li><span>Toque em <b>Colocar na tela</b>.</span></li>`}</ol>
${inst?'':`<button class="btn" data-act="instalar">${ic('plus')} Colocar na tela</button>`}
${ios?`<p class="note">${ic('alert')}<span>No iPhone, o que ficou guardado dentro do ícone antigo (contatos, registros) não passa para o novo. Se puder, escolha o disfarce antes de colocar na tela.</span></p>`:''}</div>`}

/* ---------- rotas ---------- */
const NAV=[['inicio','Início','home'],['sos','Socorro','siren'],['casos','Meus registros','folder'],['ajuda','Ajuda','life']];
let rota='inicio',arg='';
function lerRota(){const h=location.hash.replace(/^#\/?/,'').split('/');rota=h[0]||'inicio';arg=decodeURIComponent(h[1]||'');if(rota==='aulas')rota='aprender';if(rota==='golpe-do-amor')rota='match';if(rota==='verificar'){rota='match';arg={nome:'nome',tel:'telefone',foto:'foto',processo:'justica',empresa:'empresa',cpf:'cpf'}[arg]||'';try{history.replaceState(null,'','#/match'+(arg?'/'+arg:''))}catch(e){}}if(!V[rota])rota='inicio'}
function ir(r){if(location.hash==='#/'+r)render();else location.hash='#/'+r}
L.ir=ir;
function navHTML(){
  return `<a class="brand nav-brand" href="#/inicio" aria-label="Kunhã, início"><img class="logo logo-claro" src="img/logo-kunha.png" alt="" width="163" height="48"><img class="logo logo-escuro" src="img/logo-kunha-escuro.png" alt="" width="163" height="48"></a>`+NAV.map(([k,t,i])=>{
    const on=rota===k||(k==='casos'&&rota==='caso');
    return `<a href="#/${k}" class="${on?'on':''} ${k==='sos'?'n-sos':''}" ${on?'aria-current="page"':''}>${ic(i)}<span>${t}</span></a>`}).join('')+`<p class="nav-foot">Tudo o que você registra fica neste celular. <a href="#/dados">Seus dados</a></p>`;
}
/* Botão "Ouvir esta tela": aparece no topo de todas as telas e usa a leitura em voz alta da central de acessibilidade */
const ouvir=()=>`<div class="ouvir-row"><button class="ouvir" data-ouvir aria-label="Ouvir esta tela em voz alta">${ic('vol')}<span>Ouvir esta tela</span></button></div>`;

function render(){
  lerRota();
  const app=$('#app');
  const porta=!contaOk()&&rota!=='sos'; // sem conta aprovada: só a tela de entrar e o Socorro
  app.innerHTML=`<div class="view">${ouvir()}${porta?V.entrar():locked&&rota!=='sos'?V.lock():V[rota]()}</div>`;
  $('#nav').innerHTML=navHTML();$('#nav').hidden=(locked||porta)&&rota!=='sos';
  document.title=dfNome()?DF[dfNome()][0]:locked?'Kunhã':(TITULOS[rota]||'Kunhã')+' · Kunhã';
  document.documentElement.classList.remove('scrolled');
  $('#cfg')?.classList.toggle('on',rota==='config');if(rota==='config')$('#cfg')?.setAttribute('aria-current','page');else $('#cfg')?.removeAttribute('aria-current');
  try{speechSynthesis.cancel();ditar.rec?.stop()}catch(e){}
  tick();
  const h=app.querySelector('h1');if(h&&render.foco){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}
  render.foco=true;
  if(rota==='config'&&!locked)L.bioMostrar?.();
  document.dispatchEvent(new CustomEvent('lumina:render'));
}
const TITULOS={inicio:'Início',agir:'Me atacaram',casos:'Meus registros',caso:'Registro',match:'Antes do Match',vigilancia:'Estão me vigiando?',protecao:'Me proteger',ajuda:'Ajuda',config:'Configurações',encontro:'Vou me encontrar com ele',treino:'Treino contra golpes',menor:'Menor de 18 anos',sos:'Pedir socorro',aprender:'Celular sem medo',instalar:'Colocar na tela',confianca:'Pessoas de confiança',confere:'Isso é golpe?',comunidade:'Comunidade',radar:'Fique por Dentro',dados:'Seus dados'};
addEventListener('hashchange',()=>{render();scrollTo(0,0)});

/* ---------- notificação e dossiê ---------- */
const caso=()=>S.casos.find(c=>String(c.id)===arg);
// Para gerar o pedido à plataforma, estes campos são obrigatórios. Sem eles, o registro fica como rascunho.
const CAMPOS_PEDIDO=[['plataforma','Onde foi: site ou app','Instagram, WhatsApp, TikTok...'],['link','Link da publicação ou @ do perfil','https://... ou @perfil'],['nome','Seu nome completo',''],['contato','E-mail ou telefone seguro','']];
const faltaPedido=c=>CAMPOS_PEDIDO.filter(([k])=>!String(c[k]||'').trim());
function notificacao(c){const t=L.TIPOS[c.tipo];return `NOTIFICAÇÃO DE VIOLÊNCIA CONTRA A MULHER EM AMBIENTE DIGITAL
Decreto nº 12.976/2026

À plataforma ${c.plataforma},

1. NOTIFICANTE
Nome: ${c.nome}
Contato: ${c.contato}
Legitimidade: ${c.qualidade}

2. CONTEÚDO A SER INDISPONIBILIZADO
Endereço (link) ou perfil: ${c.link}
Perfil responsável (se conhecido): ${c.perfil||'não identificado'}
Publicado ou recebido em: ${dt(c.quando)}

3. POR QUE É ILÍCITO
Tipo${tiposDe(c).length>1?'s':''} indicado${tiposDe(c).length>1?'s':''}: ${tiposTxt(c,'n')}.
Relato: ${c.relato}

4. PEDIDO
Solicito a indisponibilização do conteúdo no prazo de referência de ${t.h} horas contadas desta notificação (${t.b}).${tiposDe(c).includes('intimo')?' Solicito também a marcação digital para impedir o reenvio do mesmo conteúdo (art. 7º, § 4º).':' Caso entendam por manter o conteúdo, solicito o fundamento e o meio de contestação.'}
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

${faltaPedido(c).length?'PEDIDO À PLATAFORMA\nAinda é rascunho. Falta: '+faltaPedido(c).map(x=>x[1]).join(', ')+'.\nRelato: '+(c.relato||'-')+'\nEvidências: '+((c.arquivos||[]).map(x=>x.nome+' | SHA-256: '+x.hash).join('; ')||'nenhum arquivo anexado'):notificacao(c)}

OBSERVAÇÃO
O código SHA-256 ajuda a mostrar que um arquivo não foi alterado depois do registro. Não prova autoria nem garante aceitação como prova. Para reforçar a prova, considere a ata notarial em cartório.`;
return corpo+`\n\nCÓDIGO DE INTEGRIDADE DESTE DOSSIÊ (texto acima)\nSHA-256: ${await sha(new TextEncoder().encode(corpo))}`}

/* ---------- Pasta de provas em PDF, em linha do tempo ----------
   Feito no celular (jsPDF, guardado no próprio app). Nada é enviado.
   As fotos não ficam guardadas na Kunhã: as que ela anexou nesta visita ficam só na memória,
   e ela pode escolher de novo na hora de gerar. A Kunhã confere a marca (SHA-256) de cada foto. */
const FOTOS_MEM=new Map(); // hash -> File (só enquanto o app está aberto)
const DOS_EXTRA={}; // id do caso -> [{file,hash}] escolhidas na hora de gerar
function carregarPDF(){return window.jspdf?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='js/vendor/jspdf.umd.min.js';s.onload=ok;s.onerror=()=>no(new Error('pdf'));document.head.append(s)})}
const pdfTxt=s=>String(s??'').replace(/[“”„]/g,'"').replace(/[‘’]/g,"'").replace(/[–—]/g,'-').replace(/…/g,'...').replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g,'');
async function fotoJPEG(file){try{const bmp=await createImageBitmap(file);const m=1400,k=Math.min(1,m/Math.max(bmp.width,bmp.height));const cv=document.createElement('canvas');cv.width=Math.round(bmp.width*k);cv.height=Math.round(bmp.height*k);
  const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.drawImage(bmp,0,0,cv.width,cv.height);return {url:cv.toDataURL('image/jpeg',.82),w:cv.width,h:cv.height}}catch(e){return null}}
function dosFotos(c){const reg=new Set((c.arquivos||[]).map(a=>a.hash));const out=new Map();
  for(const a of c.arquivos||[])if(FOTOS_MEM.has(a.hash))out.set(a.hash,{file:FOTOS_MEM.get(a.hash),hash:a.hash,registrada:true});
  for(const x of DOS_EXTRA[c.id]||[])if(!out.has(x.hash))out.set(x.hash,{...x,registrada:reg.has(x.hash)});return out}
function linhaDoTempo(c,fotos){const ev=[];const t0=c.quando?new Date(c.quando).getTime():null;
  if(t0)ev.push({t:t0,tit:'O que aconteceu',txt:c.relato||'',info:[c.plataforma&&('Onde: '+c.plataforma),c.link&&('Link ou perfil: '+c.link),c.perfil&&('Quem fez: '+c.perfil)].filter(Boolean)});
  for(const a of c.arquivos||[])ev.push({t:a.mod||c.criado,tit:'Prova guardada: '+a.nome,info:[`Marca da prova (SHA-256): ${a.hash}`,a.mod?'Data do arquivo no celular.':'Data do registro na Kunhã (o arquivo não tinha data).'],foto:fotos.get(a.hash)});
  for(const x of fotos.values())if(!x.registrada)ev.push({t:x.file.lastModified||Date.now(),tit:'Foto juntada na hora de gerar a pasta: '+x.file.name,info:[`Marca (SHA-256): ${x.hash}`,'Esta foto não estava no registro original.'],foto:x});
  ev.push({t:c.criado,tit:'Registro feito na Kunhã',info:[`Tipo: ${tiposTxt(c,'n')}`]});
  if(!t0&&(c.relato||c.plataforma))ev.push({t:c.criado,tit:'O que aconteceu (data não informada)',txt:c.relato||'',info:[c.plataforma&&('Onde: '+c.plataforma),c.link&&('Link ou perfil: '+c.link)].filter(Boolean)});
  if(c.enviado){ev.push({t:c.enviado,tit:'Pedido enviado à plataforma',info:[c.protocolo?'Protocolo: '+c.protocolo:'Sem número de protocolo']});
    const fim=c.enviado+L.TIPOS[c.tipo].h*36e5;ev.push({t:fim,tit:fim<Date.now()?`Fim do prazo de referência (${L.TIPOS[c.tipo].h} horas)`:`Prazo de referência termina (${L.TIPOS[c.tipo].h} horas)`,info:[c.status?'Situação: '+c.status:'']})}
  for(const r of c.registros||[])ev.push({t:r.data,tit:r.desc,info:[r.link&&('Link: '+r.link)].filter(Boolean)});
  return ev.filter(e=>e.t).sort((a,b)=>a.t-b.t)}
async function dossiePDF(c){await carregarPDF();const {jsPDF}=window.jspdf;const doc=new jsPDF({unit:'mm',format:'a4'});
  const W=210,H=297,M=16,CW=W-2*M,ROXO=[76,29,149],LIL=[241,235,251],TINTA=[18,13,31],MUT=[95,88,112];let y=0;
  const cor=(c)=>doc.setTextColor(...c),fonte=(s,b)=>{doc.setFont('helvetica',b?'bold':'normal');doc.setFontSize(s)};
  const nova=()=>{doc.addPage();y=M+4};const precisa=h=>{if(y+h>H-18)nova()};
  const par=(t,x,w,s=10.5,b=false,c=TINTA,lh=1.38)=>{fonte(s,b);cor(c);const ls=doc.splitTextToSize(pdfTxt(t),w);const alt=s*.3528*lh;for(const l of ls){precisa(alt);doc.text(l,x,y+alt*.78);y+=alt}return ls.length*alt};
  const titulo=t=>{precisa(16);y+=4;fonte(14,true);cor(ROXO);doc.text(pdfTxt(t),M,y+5);y+=8;doc.setDrawColor(...LIL);doc.setLineWidth(.8);doc.line(M,y,W-M,y);y+=4};
  const fotos=dosFotos(c);const ev=linhaDoTempo(c,fotos);const texto=await dossie(c);const marca=(texto.match(/SHA-256: ([0-9a-f]{64})\s*$/)||[])[1]||'';
  // capa
  doc.setFillColor(...ROXO);doc.rect(0,0,W,44,'F');fonte(24,true);cor([255,255,255]);doc.text('Pasta de provas',M,22);fonte(11);doc.text(pdfTxt(tiposTxt(c,'n')).slice(0,95),M,31);fonte(9);doc.text(pdfTxt(`Gerada em ${dt(Date.now())} pela Kunhã · Linha do tempo do caso`),M,38);y=54;
  // resumo
  const res=[['Onde aconteceu',c.plataforma||'Não informado'],['Link ou perfil',c.link||'Não informado'],['Quem fez',c.perfil||'Não identificado'],['Quando',c.quando?dt(c.quando):'Não informado'],['Situação',faltaPedido(c).length?'Rascunho (falta completar o pedido)':(c.status||(c.enviado?'Pedido enviado':'Pedido ainda não enviado'))],['Protocolo',c.protocolo||'-'],['Provas guardadas',String((c.arquivos||[]).length)],['Anotações',String((c.registros||[]).length)]];
  const altR=res.length*7+8;doc.setFillColor(...LIL);doc.roundedRect(M,y,CW,altR,3,3,'F');let yy=y+8;
  for(const [k,v] of res){fonte(9,true);cor(MUT);doc.text(pdfTxt(k).toUpperCase(),M+5,yy);fonte(10.5);cor(TINTA);doc.text(doc.splitTextToSize(pdfTxt(v),CW-58)[0],M+52,yy);yy+=7}y+=altR+4;
  if(c.relato){titulo('Relato');par(c.relato,M,CW)}
  // linha do tempo
  titulo('Linha do tempo');par('Do mais antigo para o mais novo.',M,CW,9.5,false,MUT);y+=3;
  const XD=M,XL=M+40,XT=M+47,TW=W-M-XT;
  for(const [i,e] of ev.entries()){const j=e.foto?await fotoJPEG(e.foto.file):null;let fw=0,fh=0;if(j){fw=Math.min(TW,80);fh=fw*j.h/j.w;if(fh>95){fh=95;fw=fh*j.w/j.h}}precisa(j?fh+34:22);const y0=y,p0=doc.getCurrentPageInfo().pageNumber;
    fonte(9.5,true);cor(ROXO);const d=new Date(e.t);doc.text(d.toLocaleDateString('pt-BR'),XD,y+4);fonte(9);cor(MUT);doc.text(d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}),XD,y+8.5);
    doc.setFillColor(...ROXO);doc.circle(XL,y+3,1.9,'F');
    par(e.tit,XT,TW,11,true);if(e.txt){y+=1;par(e.txt,XT,TW,10)}for(const l of e.info||[])if(l){y+=.5;par(l,XT,TW,8.6,false,MUT)}
    if(e.foto){if(j){const w=fw,h=fh;precisa(h+10);y+=2;doc.addImage(j.url,'JPEG',XT,y,w,h);doc.setDrawColor(220,214,232);doc.setLineWidth(.3);doc.rect(XT,y,w,h);y+=h+2;
      par(e.foto.registrada?'A marca desta foto confere com a registrada: é o mesmo arquivo, sem alteração.':'Foto juntada agora; não estava no registro original.',XT,TW,8.6,true,e.foto.registrada?[8,122,76]:MUT)}}
    y+=5;const yf=y;doc.setDrawColor(201,181,245);doc.setLineWidth(.6);if(i<ev.length-1)doc.line(XL,doc.getCurrentPageInfo().pageNumber===p0?y0+6:M,XL,yf+1);
  }
  // pedido
  if(!faltaPedido(c).length){titulo('Pedido enviado à plataforma (texto)');par(notificacao(c),M,CW,9,false,TINTA,1.3)}
  titulo('Sobre as marcas das provas');par('A marca (código SHA-256) de cada arquivo ajuda a mostrar que ele não foi alterado depois do registro. Não prova quem fez a publicação nem garante que será aceita como prova. Para reforçar, considere a ata notarial em cartório. Guarde os arquivos originais.',M,CW,9.5,false,MUT);
  if(marca){y+=2;par('Código de integridade do texto deste dossiê (SHA-256): '+marca,M,CW,8,false,MUT)}
  const n=doc.getNumberOfPages();for(let i=1;i<=n;i++){doc.setPage(i);fonte(8);cor(MUT);doc.text(pdfTxt(`Pasta de provas · Kunhã · página ${i} de ${n}`),M,H-8);if(i>1){doc.setDrawColor(...LIL);doc.setLineWidth(.4);doc.line(M,H-12,W-M,H-12)}}
  return doc.output('blob')}
const pdfNome=()=>`pasta-de-provas-${new Date().toISOString().slice(0,10)}.pdf`;
function dosFotosHTML(c){const f=dosFotos(c);if(!f.size)return '';return `<ul class="list dos-lista">${[...f.values()].map(x=>`<li>${ic(x.registrada?'check':'image')}<span><b>${esc(x.file.name)}</b><br><span class="mut">${x.registrada?'Confere com a prova registrada':'Foto nova: vai como "juntada agora"'}</span></span></li>`).join('')}</ul>`}

/* ---------- utilidades jurídicas e documentos ---------- */
function cpfValido(v){const c=v.replace(/\D/g,'');if(c.length!==11||/^(\d)\1+$/.test(c))return false;
  const d=n=>{let s=0;for(let i=0;i<n;i++)s+=+c[i]*(n+1-i);const r=s*10%11;return r===10?0:r};return d(9)===+c[9]&&d(10)===+c[10]}
function cnjParse(v){const d=v.replace(/\D/g,'');if(d.length!==20)return {erro:'O número do processo tem 20 números. Exemplo: 0000000-00.0000.0.00.0000'};
  const n=d.slice(0,7),dv=d.slice(7,9),ano=d.slice(9,13),j=d.slice(13,14),tr=d.slice(14,16),o=d.slice(16,20);
  const calc=String(98n-(BigInt(n+ano+j+tr+o+'00')%97n)).padStart(2,'0');
  const fmt=`${n}-${dv}.${ano}.${j}.${tr}.${o}`;
  if(calc!==dv)return {erro:'Esse número de processo não confere. Confira se digitou certo.',fmt};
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
  if(!hits.length)return `<div class="card warn"><b>Nenhum processo público com esse número.</b><p class="mut">Processos de violência doméstica costumam ser sigilosos e não aparecem aqui. Isso não quer dizer que o processo não existe.</p></div>`;
  return hits.map(h=>{const s=h._source||{};const mov=(s.movimentos||[]).slice().sort((a,b)=>(b.dataHora||'').localeCompare(a.dataHora||'')).slice(0,6);
   return `<article class="rec"><div class="rh"><span>Conselho Nacional de Justiça</span>${demo?'<span class="stamp">EXEMPLO</span>':'<span class="chip live">Dados oficiais</span>'}</div><div class="rb">
   <h3>${esc(s.classe?.nome||'Classe não informada')}</h3>${demo?'<p class="mut" style="margin:6px 0 0">Dados fictícios, só para mostrar como o resultado aparece.</p>':''}
   <dl class="kv"><div class="wide"><dt>Processo</dt><dd style="font-variant-numeric:tabular-nums">${esc(p.fmt)}</dd></div><div><dt>Tribunal</dt><dd>${esc(s.tribunal||p.alias.toUpperCase())} · ${esc(s.grau||'')}</dd></div><div><dt>Ajuizado em</dt><dd>${s.dataAjuizamento?esc(new Date(s.dataAjuizamento).toLocaleDateString('pt-BR')):'-'}</dd></div><div><dt>Órgão julgador</dt><dd>${esc(s.orgaoJulgador?.nome||'-')}</dd></div><div><dt>Assuntos</dt><dd>${esc((s.assuntos||[]).flat().map(a=>a?.nome).filter(Boolean).join(', ')||'-')}</dd></div><div><dt>Sigilo</dt><dd>${s.nivelSigilo?'nível '+esc(s.nivelSigilo):'público'}</dd></div><div><dt>Atualizado</dt><dd>${esc(s.dataHoraUltimaAtualizacao?new Date(s.dataHoraUltimaAtualizacao).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}):'-')}</dd></div></dl>
   ${mov.length?`<div class="mv"><span class="label" style="margin:8px 0 0">Últimas movimentações</span><ul class="list">${mov.map(m=>`<li><span class="mut">${m.dataHora?esc(new Date(m.dataHora).toLocaleDateString('pt-BR')):''}</span><span>${esc(m.nome)}</span></li>`).join('')}</ul></div>`:''}
   <p class="mut" style="margin:10px 0 0;font-size:.85rem">A consulta pública não mostra o nome das pessoas do processo. Para isso, abra o processo no site do tribunal.</p></div></article>`}).join('')+`<p class="note">${ic('alert')}<span>Nome igual pode ser outra pessoa, e não encontrar nada não significa que é seguro.</span></p>`;
}
const PROC_DEMO={hits:{hits:[{_source:{classe:{nome:'Ação Penal · Procedimento Sumário'},tribunal:'TJMA',grau:'1º grau',orgaoJulgador:{nome:'2ª Vara Criminal de São Luís (fictícia)'},dataAjuizamento:'2024-03-14T12:00:00',assuntos:[{nome:'Ameaça (art. 147 do Código Penal)'}],nivelSigilo:0,dataHoraUltimaAtualizacao:'2025-10-02T15:40:00',movimentos:[{dataHora:'2025-10-02T15:40:00',nome:'Audiência de instrução designada'},{dataHora:'2024-06-11T10:00:00',nome:'Denúncia recebida'},{dataHora:'2024-03-14T12:00:00',nome:'Distribuído'}]}}]}};

/* ---------- telas ---------- */
const V={};
V.lock=()=>`<div class="lock"><div class="brand" aria-hidden="true"><img class="logo logo-claro" src="img/logo-kunha.png" alt="" width="163" height="48"><img class="logo logo-escuro" src="img/logo-kunha-escuro.png" alt="" width="163" height="48"></div><h1>Bem-vinda de <em>volta.</em></h1><p class="mut">Seus dados estão protegidos neste celular com o seu código da Kunhã.</p>
${bioTem()?`<button class="btn bio-btn" data-act="bio-entrar">${ic('finger')} Entrar com a digital ou o rosto</button><p id="bio-erro" class="erro" role="alert" hidden>Não deu certo. Tente de novo ou use o seu código.</p><p class="mut bio-ou">ou digite o código</p>`:''}
<form id="f-unlock"><label for="pin">Seu código da Kunhã</label><input id="pin" name="pin" class="pin" type="password" inputmode="numeric" autocomplete="off" required minlength="4" maxlength="12" aria-describedby="pin-aviso"><p id="pin-aviso" class="mut cod-aviso">Você mesma criou este código. Não use a senha do banco nem a do celular. A Kunhã nunca pede senha ou código de outro app.</p><p id="pin-erro" class="erro" role="alert" hidden>Código errado. Tente de novo.</p><button class="btn">${ic('lock')} Desbloquear</button></form>
<a class="btn danger" href="#/sos" style="margin-bottom:10px">${ic('siren')} Estou em perigo</a><button class="btn sec" data-act="semdados">Entrar sem meus dados</button><button class="btn ghost" data-act="esqueci">Esqueci o código (apagar tudo)</button></div>`;

/* Colocar a Kunhã na tela do celular: no Android (Chrome, Edge, Samsung) o botão abre o pedido do próprio celular.
   No iPhone a Apple não deixa um site fazer isso sozinho: mostramos o caminho com desenhos e uma seta. */
const ehInstalado=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true||!!window.KunhaNative;
function navInfo(){const u=navigator.userAgent;const ios=/iPhone|iPad|iPod/.test(u)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const dentro=/FBAN|FBAV|Instagram|Line\/|Twitter|TikTok|; wv\)|GSA\//.test(u);
  return {ios,android:/Android/.test(u),dentro,safari:ios&&/Safari/.test(u)&&!/CriOS|FxiOS|EdgiOS|OPiOS/.test(u)&&!dentro,samsung:/SamsungBrowser/.test(u),chromeIOS:/CriOS/.test(u)}}
function instCard(){if(ehInstalado())return '';const f=+localStorage.getItem('lumina.dica-instalar')||0;if(f&&Date.now()-f<7*864e5)return '';
  return `<div class="card inst-card"><button class="x" data-act="inst-fechar" aria-label="Fechar">${ic('x')}</button><img src="${dfNome()?dfImg(dfNome()):'icons/icon-192.png'}" alt="" width="52" height="52"><div><b>Coloque a Kunhã na tela do celular</b><p class="mut">Abre com um toque, como um app, e funciona sem internet.</p><button class="btn" data-act="instalar">${ic('plus')} Colocar na tela</button></div></div>`}
V.instalar=()=>{const n=navInfo(),link=location.origin+location.pathname,nome=dfNome()?DF[dfNome()][0]:'Kunhã';
 if(ehInstalado())return `<h1>Já está na <em>tela.</em></h1><p class="lead">Você abriu a ${esc(nome)} pelo ícone. Está tudo certo.</p><button class="btn" data-go="inicio">${ic('arrow')} Voltar ao início</button>`;
 const topo=`<span class="eyebrow">Colocar na tela</span><h1>A ${esc(nome)} na tela do <em>seu celular.</em></h1>${dfNome()?`<p class="note">${ic('eyeoff')}<span>Vai entrar com o ícone de <b>${esc(nome)}</b>.</span></p>`:`<p class="note">${ic('eyeoff')}<span>Quer um ícone disfarçado, como calculadora? <a href="#/config" data-act="df-ver">Escolha o disfarce antes</a>.</span></p>`}`;
 const copiarLink=`<div class="inst-link"><code>${esc(link)}</code><button class="btn sec inline" data-act="inst-copiar">${ic('copy')} Copiar o link</button></div>`;
 if(deferredInstall)return topo+`<p class="lead">É só um toque. O celular vai perguntar se pode adicionar.</p><button class="btn big" data-act="instalar">${ic('plus')} Colocar na tela agora</button>`;
 if(n.dentro)return topo+`<div class="card warn"><b>Você abriu a Kunhã dentro de outro app</b> (como Instagram ou Facebook). Daqui não dá para colocar na tela.</div>
<ol class="inst-passos"><li><b>Copie o link</b>${copiarLink}</li><li><b>Abra o ${n.ios?'Safari':'Chrome'}</b> e cole o link na barra de endereço.</li><li>Na Kunhã, toque de novo em <b>Colocar na tela</b>.</li></ol>`;
 if(n.ios&&!n.safari&&!n.chromeIOS)return topo+`<p class="lead">No iPhone, use o <b>Safari</b> (a bússola azul).</p><ol class="inst-passos"><li><b>Copie o link</b>${copiarLink}</li><li>Abra o <b>Safari</b> e cole o link.</li><li>Na Kunhã, toque de novo em <b>Colocar na tela</b>.</li></ol>`;
 if(n.ios)return topo+`<p class="lead">No iPhone, a Apple não deixa um site fazer isso sozinho. São só 3 toques:</p>
<ol class="inst-passos"><li><span class="inst-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 9H6a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10a1 1 0 0 0-1-1h-2"/><path d="M12 15V3"/><path d="m8 7 4-4 4 4"/></svg></span><span>Toque em <b>Compartilhar</b>: o quadrado com a seta para cima, ${n.chromeIOS?'no alto da tela, ao lado do endereço':'na barra de baixo do Safari'}. Não achou? Toque nos três pontinhos <b>⋯</b> e depois em Compartilhar.</span></li>
<li><span class="inst-ic">${ic('plus')}</span><span>Role a lista e toque em <b>Adicionar à Tela de Início</b>.</span></li>
<li><span class="inst-ic">${ic('check')}</span><span>Toque em <b>Adicionar</b>, no canto de cima.</span></li></ol>
<p class="mut">Pronto: o ícone ${dfNome()?'disfarçado ':''}aparece junto dos seus apps.</p>${n.chromeIOS?'':`<div class="inst-espaco"></div><div class="inst-seta" aria-hidden="true">${ic('arrow')}<span>Compartilhar fica aqui embaixo</span>${ic('arrow')}</div>`}`;
 return topo+`<p class="lead">Seu navegador não mostrou o botão automático. Faça assim:</p>
<ol class="inst-passos"><li><span class="inst-ic">${ic('grid')}</span><span>Toque no <b>menu</b> ${n.samsung?'(três tracinhos ≡, embaixo)':'(três pontinhos ⋮, no alto)'}.</span></li>
<li><span class="inst-ic">${ic('plus')}</span><span>Toque em <b>${n.samsung?'Adicionar página a › Tela inicial':'Instalar app'}</b> ou <b>Adicionar à tela inicial</b>.</span></li>
<li><span class="inst-ic">${ic('check')}</span><span>Confirme em <b>Instalar</b> ou <b>Adicionar</b>.</span></li></ol>
<p class="mut">Não apareceu? Abra a Kunhã no <b>Chrome</b>: lá o botão funciona com um toque.</p>${copiarLink}`};
V.inicio=()=>{const ativos=S.casos.filter(c=>c.status!=='conteúdo removido').length;
const ilu=n=>L.ilu?L.ilu(n,'act-ilu'):'';
const ops=[
 ['confere','confere','Isso é golpe? Confira aqui','E-mail, número ou empresa: descubra antes de responder'],
 ['match','coracao','Não caia no golpe do “amor”','Confira antes de confiar'],
 ['radar','radar','Fique por Dentro','Golpes que estão acontecendo agora e como se proteger'],
 ['comunidade','comunidade','Conversar com outras mulheres','Comunidade anônima: ninguém sabe quem você é'],
 ['protecao','escudo','Quero me proteger','12 passos fáceis e treino contra golpes'],
 ['vigilancia','olho','Acho que estão me vigiando','Checar meu celular passo a passo'],
 ['agir','balao','Me atacaram na internet','Guardar provas e pedir para apagar']];
return `<h1>Como posso te <em>ajudar hoje?</em></h1>
<p class="lead">Você não está sozinha. Escolha uma opção.</p>
<ul class="acts acts-home">
<li class="destaque"><button data-go="aprender"><span><b>Quero aprender a usar o celular</b><small>Aulas curtas, no meu tempo</small><span class="dest-cta">Começar ${ic('arrow')}</span></span>${ilu('aprender')}</button></li>
${ops.map(([k,i,t,d])=>`<li><button data-go="${k}"><span><b>${t}</b><small>${d}</small></span>${ilu(i)}${ic('chev')}</button></li>`).join('')}
<li class="perigo"><button data-go="sos"><span><b>Estou em perigo</b><small>Pedir socorro agora</small></span>${ilu('sino')}${ic('arrow')}</button></li>
</ul>
<nav class="lines" aria-label="Telefones de ajuda"><a href="tel:190"><i aria-hidden="true"></i><span><b>Ligar 190</b><span>Polícia</span></span></a><a href="tel:180"><i aria-hidden="true"></i><span><b>Ligar 180</b><span>Ajuda à mulher</span></span></a><a href="https://wa.me/556196100180" target="_blank" rel="noopener noreferrer"><i aria-hidden="true"></i><span><b>WhatsApp 180</b><span>Por mensagem</span></span></a></nav>
${S.casos.length?`<a class="mini-link" href="#/casos">${ic('folder')} Meus registros: ${S.casos.length}${ativos?` (${ativos} em aberto)`:''}</a>`:''}
${(L.sos?.dados().contatos||[]).length?'':`<a class="card conf-card" href="#/confianca"><span class="inst-ic">${ic('users')}</span><span><b>Cadastre suas pessoas de confiança</b><small>Faça agora, com calma. Na hora do perigo, o SOS avisa essas pessoas com um toque.</small></span>${ic('chev')}</a>`}${instCard()}${dfNome()?'':continuarCard().replace('cont-card','cont-card mini')}
${!dfCfg().n&&!localStorage.getItem('lumina.dica-disfarce')?`<div class="card dica-df"><button class="x" data-act="df-dica-fechar" aria-label="Fechar esta dica">${ic('x')}</button><b>Esconder o app no celular</b><p class="mut">Troque o ícone por uma calculadora, receitas ou outro app.</p><button class="btn sec" data-act="df-ver">${ic('eyeoff')} Escolher um disfarce</button></div>`:''}`};

/* Me atacaram — assistente em 4 passos */
const prazoTxt=h=>h===1?'1 hora':h+' horas';
// Decreto nº 12.976/2026: art. 7º, § 1º (íntimo: tirar do ar em até 2 h); art. 12, I e II (apagar OU explicar por que mantém, em 6 h ou 24 h).
const oQueDeve=t=>t.h===2?'tirar o conteúdo do ar':'apagar ou explicar por que vai manter';
/* Pode marcar mais de um tipo. O prazo e o pedido seguem o tipo mais urgente (o de prazo mais curto). */
const tiposDe=c=>{const a=(Array.isArray(c?.tipos)&&c.tipos.length?c.tipos:[c?.tipo]).filter(k=>L.TIPOS[k]);return a.length?a:['outro']};
const principal=ks=>ks.slice().sort((a,b)=>L.TIPOS[a].h-L.TIPOS[b].h)[0];
const tiposTxt=(c,f='s')=>tiposDe(c).map(k=>L.TIPOS[k][f]).join(f==='s'?' · ':'; ');
const prazoBox=(t,varios)=>t?`<div class="prazo" id="prazo-box"><span>Prazo de referência para resposta da plataforma</span><b>${prazoTxt(t.h)}</b><small>Conta a partir do seu pedido. Nesse prazo, a plataforma deve ${oQueDeve(t)}.${varios?' Você marcou mais de uma opção: vale o prazo mais curto.':''}</small></div>`:'<div id="prazo-box"></div>';
const temDitado=!!(window.SpeechRecognition||window.webkitSpeechRecognition);
V.agir=()=>{if(!F.arquivos)F={arquivos:[]};const tr=`<div class="step"><div class="trail" role="img" aria-label="Passo ${passo} de 4">${[1,2,3,4].map(i=>`<i class="${i<=passo?'on':''}"></i>`).join('')}</div><span class="mut" aria-hidden="true">Passo ${passo} de 4</span></div>`;
const erro='<p id="f-erro" class="erro" role="alert" tabindex="-1" hidden></p>';
if(passo===1)return tr+`<h1>Primeiro, <em>sua segurança.</em></h1><p class="lead">Você está correndo perigo agora?</p>
<button class="btn big danger" data-risco="1">Sim, ou tenho medo</button><button class="btn sec big" data-risco="0">Não, posso continuar</button>`;
const aviso=F.risco?`<div class="card alert" style="margin-top:18px"><b>Sua segurança vem primeiro.</b><div class="sos"><a href="#/sos">${ic('siren')} Pedir socorro</a><a href="tel:190">${ic('phone')} Ligar 190</a><a class="alt" href="tel:180">${ic('phone')} Ligar 180</a></div><span class="mut">Você pode continuar depois.</span></div>`:'';
if(passo===2&&F.perguntaIdade)return tr+`<h1>A pessoa nas imagens tem <em>menos de 18 anos?</em></h1><p class="lead">Isso muda o que é seguro fazer.</p>
<button class="btn big danger" data-act="menor">Sim, tem menos de 18</button><button class="btn sec big" data-act="maior">Não, é adulta</button><button class="btn ghost" data-act="idade-voltar">${ic('left')} Voltar</button>`;
if(passo===2)return tr+aviso+`<h1>O que fizeram <em>com você?</em></h1><p class="lead">Marque tudo o que aconteceu. Pode marcar mais de uma opção.</p><form id="f-agir" novalidate>${erro}${Object.entries(L.TIPOS).map(([k,t])=>`<label class="opt tipo"><input type="checkbox" name="tipo" value="${k}" ${(F.tipos||[]).includes(k)?'checked':''}><span class="t">${t.s}</span></label>`).join('')}${prazoBox(L.TIPOS[F.tipo],(F.tipos||[]).length>1)}<button class="btn" style="margin-top:16px">Continuar ${ic('arrow')}</button></form>`;
if(passo===3)return tr+`<h1>Guarde <em>a prova.</em></h1><p class="lead">Não apague nada. Guarde a conversa inteira.</p>${prazoBox(L.TIPOS[F.tipo],tiposDe(F).length>1)}${(()=>{const d=[...new Set(tiposDe(F).flatMap(k=>L.PASSOS_TIPO[k]||[]))];return d.length?`<details class="card glow mais"><summary>Dicas para este caso</summary><ol class="steps">${d.map(p=>`<li>${p}</li>`).join('')}</ol></details>`:''})()}
<form id="f-agir" style="margin-top:8px" novalidate>${erro}
<div class="lab-row"><label for="relato">O que aconteceu</label>${temDitado?`<button type="button" class="mic" data-act="ditar" data-alvo="relato" aria-label="Falar em vez de digitar">${ic('mic')}<span>Falar</span></button>`:''}</div><textarea id="relato" name="relato" rows="4" required data-nome="O que aconteceu">${esc(F.relato)}</textarea>
<div class="card glow obrig-box"><p class="mut" style="margin:0"><b>Os dois campos abaixo são obrigatórios para criar o pedido.</b> Sem saber o site e onde está o conteúdo, a plataforma não consegue achar a publicação para apagar. Ainda não sabe? Salve como rascunho e complete depois.</p>
<label for="plataforma">Onde foi: site ou app <span class="obrig">(obrigatório)</span></label><input id="plataforma" name="plataforma" required data-nome="Onde foi (site ou app)" placeholder="Instagram, WhatsApp, TikTok..." value="${esc(F.plataforma)}">
<label for="link">Link da publicação ou @ do perfil <span class="obrig">(obrigatório)</span></label><input id="link" name="link" required data-nome="Link da publicação ou @ do perfil" placeholder="https://... ou @perfil" value="${esc(F.link)}"></div>
<label for="perfil">Perfil ou número de quem fez, se for outro (se souber)</label><input id="perfil" name="perfil" value="${esc(F.perfil)}">
<label for="quando">Quando aconteceu (se souber)</label><input id="quando" name="quando" type="datetime-local" value="${esc(F.quando||local(Date.now()))}">
<label for="arq">Fotos da tela, áudios ou vídeos (se tiver)</label><input id="arq" type="file" multiple><div id="lista">${listaArq(F.arquivos)}</div>
<p class="note">${ic('lock')}<span>O arquivo não sai do seu celular. A Kunhã cria uma marca que mostra que a prova não foi mudada. Guarde o arquivo original.</span></p><button class="btn">Continuar ${ic('arrow')}</button><button type="button" class="btn ghost" data-act="rascunho">${ic('file')} Salvar como rascunho e completar depois</button></form>`;
return tr+`<h1>Quem está <em>pedindo?</em></h1><p class="lead">Estes dados vão no pedido para o site apagar. A Kunhã não envia nada sozinha.</p><form id="f-agir" novalidate>${erro}<label for="nome">Seu nome completo</label><input id="nome" name="nome" required autocomplete="name" data-nome="Seu nome completo" value="${esc(F.nome)}"><label for="contato">E-mail ou telefone seguro</label><input id="contato" name="contato" required data-nome="E-mail ou telefone" value="${esc(F.contato)}">
<label for="qualidade">Você é</label><select id="qualidade" name="qualidade"><option>a própria vítima</option><option>representante legitimado da vítima</option>${tiposDe(F).includes('intimo')?'':'<option>terceira pessoa que presenciou</option>'}</select><button class="btn" style="margin-top:24px">${ic('file')} Criar pedido para o site apagar</button></form>`};
V.menor=()=>`<a href="#/agir" class="back">${ic('left')} Voltar</a><h1>Não salve nem envie <em>a imagem.</em></h1><div class="card alert">Se a pessoa tem menos de 18 anos, guardar ou repassar a imagem é crime. Mesmo para denunciar. A Kunhã não guarda esse tipo de arquivo.</div>
<h2>O que fazer agora</h2><ul class="list"><li>${ic('phone','')}<span>Ligue para o Disque 100. Atende 24 horas.</span></li><li>${ic('users')}<span>Procure um adulto de confiança, a polícia ou o Conselho Tutelar.</span></li><li>${ic('wifi')}<span>Denuncie o link na SaferNet: new.safernet.org.br/denuncie</span></li></ul>
<div class="sos"><a href="tel:100">${ic('phone')} Ligar 100</a></div>${ext('https://new.safernet.org.br/denuncie','Denunciar na SaferNet')}`;
V.menor.hidden=true;
function listaArq(a){return (a||[]).map(x=>`<div class="file"><b>${esc(x.nome)}</b><div class="hash"><span class="sr">Marca da prova: </span>${esc(x.hash)}</div></div>`).join('')}

V.casos=()=>`<h1>Meus <em>registros</em></h1>${!S.guardar?`<div class="card warn">Seus registros somem quando você fecha o app. Para guardar, ligue "Guardar neste celular" em <a href="#/config">Configurações</a>.</div>`:''}
${S.casos.length?`<ul class="index cases" style="margin-top:26px">${S.casos.map(c=>`<li><button data-go="caso/${c.id}"><span class="n">${ic('file')}</span><span><b>${esc(tiposTxt(c))}</b><small>${esc(c.plataforma||'Site não informado')} · ${dt(c.criado)}</small><span class="chip ${faltaPedido(c).length?'warn':c.status==='conteúdo removido'?'ok':c.enviado?'':'bad'}" style="margin-top:8px">${esc(faltaPedido(c).length?'rascunho: falta completar':c.status||(c.enviado?'pedido enviado':'pedido a enviar'))}</span></span>${ic('chev')}</button></li>`).join('')}</ul>
<button class="btn ghost" data-act="tudo" style="margin-top:24px">Apagar todos os dados</button>`:`<div class="empty"><p class="lead" style="margin-bottom:18px">Nada registrado ainda. Quando você guardar uma prova, ela aparece aqui.</p><button class="btn" data-go="agir">${ic('plus')} Me atacaram na internet</button></div>`}`;

V.caso=()=>{const c=caso();if(!c)return `<h1>Registro não encontrado</h1><button class="btn" data-go="casos">Voltar</button>`;const t=L.TIPOS[c.tipo],falta=faltaPedido(c);
const fim=c.enviado?c.enviado+t.h*36e5:0;
return `<a href="#/casos" class="back">${ic('left')} Meus registros</a>
<p class="label" style="margin:6px 0 4px">${falta.length?'Rascunho · falta completar':c.enviado?`Pedido enviado · ${hora(c.enviado)}${c.protocolo?' · protocolo '+esc(c.protocolo):''}`:'Pedido ainda não enviado'}</p>
<h1 class="h-case">${esc(tiposTxt(c))}</h1><p class="mut">${esc(c.plataforma||'Site não informado')} · registrado em ${dt(c.criado)}</p>
${c.risco?`<div class="card alert">Você disse que corre perigo. <a href="#/sos"><b>Pedir socorro</b></a>, ligue <b>190</b> ou <b>180</b>.</div>`:''}
${c.enviado?`<section class="timer" id="rel" aria-label="Prazo de referência para resposta da plataforma">
 <div class="tt"><span>Prazo de referência: até ${hora(fim)}</span><b>${prazoTxt(t.h)}</b></div>
 <div class="clock" id="clock" role="timer" aria-live="off" aria-atomic="true">--:--</div>
 <p id="msg"></p>
 <div class="segs" id="segs" aria-hidden="true">${'<i></i>'.repeat(24)}</div>
 <div class="sc" aria-hidden="true"><span>Enviado ${hora(c.enviado)}</span><span>${t.b.replace(' do Decreto nº',' · Dec.').replace(/\s*\(.*\)$/,'')}</span></div></section>`
:`<section class="timer" aria-label="Prazo de referência para resposta da plataforma"><div class="tt"><span>Prazo de referência para resposta da plataforma</span><b>Ainda não começou</b></div><div class="clock" aria-hidden="true">${t.h}<small>${t.h===1?'hora':'horas'}</small></div><p>O prazo conta depois que você envia o pedido. Nele, a plataforma deve ${oQueDeve(t)}. Envie e marque o horário no passo 2.</p></section>`}
<p class="mut" style="margin-top:10px;font-size:.84rem">${t.b}. Confirme com quem orienta você.</p>
<nav class="tabs" aria-label="Partes do registro"><button data-act="secao" data-sec="s1">Pedido</button><button data-act="secao" data-sec="s2">Tempo</button><button data-act="secao" data-sec="s3">O que já aconteceu</button><button data-act="secao" data-sec="s4">Provas</button></nav>
<h2 id="s1"><span class="num">1</span>Pedir para o site apagar</h2>${falta.length?`<div class="card warn"><b>Rascunho: o pedido ainda não pode ser criado.</b><p class="mut">Falta: ${falta.map(x=>esc(x[1])).join(', ')}. A plataforma precisa saber em qual site e em qual publicação ou perfil está o conteúdo. Sem isso, ela não consegue apagar.</p></div>
<form id="f-completar" class="card glow" novalidate><p id="c-erro" class="erro" role="alert" tabindex="-1" hidden></p>${falta.map(([k,t,ph])=>`<label for="cp-${k}">${esc(t)} <span class="obrig">(obrigatório)</span></label><input id="cp-${k}" name="${k}" required data-nome="${esc(t)}" placeholder="${esc(ph)}">`).join('')}${c.qualidade?'':`<label for="cp-qualidade">Você é</label><select id="cp-qualidade" name="qualidade"><option>a própria vítima</option><option>representante legitimado da vítima</option>${c.tipo==='intimo'?'':'<option>terceira pessoa que presenciou</option>'}</select>`}<button class="btn" style="margin-top:14px">${ic('file')} Completar e criar o pedido</button></form>`
:`<p class="mut">Copie o texto e cole no canal de denúncia do site ou app. A Kunhã não envia nada por você.</p><pre id="texto">${esc(notificacao(c))}</pre>
<div class="row"><button class="btn" data-act="copiar">${ic('copy')} Copiar o pedido</button><button class="btn sec" data-act="partilhar">${ic('share')} Compartilhar</button></div>`}
<h2 id="s2"><span class="num">2</span>Contar o tempo</h2>${falta.length?'<p class="mut">Complete o pedido acima para começar a contar o tempo.</p>':c.enviado?relogio(c):`<form id="f-envio" class="card glow"><p class="mut">Quando você enviou o pedido?</p><div class="row"><div><label for="env">Dia e hora do envio</label><input id="env" name="env" type="datetime-local" required value="${local(Date.now())}"></div><div><label for="prot">Número do protocolo (se tiver)</label><input id="prot" name="prot"></div></div><button class="btn" style="margin-top:14px">${ic('clock')} Começar a contar o tempo</button></form>`}
<h2 id="s3"><span class="num">3</span>O que já aconteceu</h2>${(c.registros||[]).length?`<ul class="list timeline">${c.registros.map(r=>`<li><span class="mut" style="min-width:112px;font-variant-numeric:tabular-nums">${dt(r.data)}</span><span>${esc(r.desc)}${r.link?`<br><span class="hash">${esc(r.link)}</span>`:''}</span></li>`).join('')}</ul>`:'<p class="mut">Anote cada coisa nova: outra mensagem, outra publicação, resposta do site.</p>'}
<form id="f-reg" class="card glow" style="margin-top:14px"><label for="rx" style="margin-top:0">O que aconteceu</label><input id="rx" name="desc" required><div class="row"><div><label for="rd">Quando</label><input id="rd" name="data" type="datetime-local" required value="${local(Date.now())}"></div><div><label for="rl">Link (se tiver)</label><input id="rl" name="link"></div></div><button class="btn sec" style="margin-top:14px">${ic('plus')} Anotar</button></form>
<h2 id="s4"><span class="num">4</span>Pasta com minhas provas</h2><p class="mut">Tudo num PDF organizado em <b>linha do tempo</b>, do primeiro fato até hoje, com as fotos e os prints. Leve à delegacia, à Defensoria ou à advogada.</p>
<div class="card glow dos-fotos"><label for="dos-f" style="margin-top:0">${ic('image')} Fotos e prints dentro do PDF</label><p class="mut">Por segurança, a Kunhã não guarda as fotos. ${(c.arquivos||[]).some(a=>FOTOS_MEM.has(a.hash))?'As que você anexou agora já vão no PDF. ':''}Escolha de novo as fotos no seu celular: a Kunhã confere se cada uma é a mesma que você registrou.</p><input type="file" id="dos-f" accept="image/*" multiple><div id="dos-lista">${dosFotosHTML(c)}</div></div>
<button class="btn" data-act="dossie">${ic('down')} Baixar a pasta em PDF</button>${navigator.canShare?`<button class="btn sec" data-act="dos-share">${ic('share')} Enviar o PDF (WhatsApp, e-mail...)</button>`:''}<div class="row"><button class="btn sec" data-act="verdossie">${ic('file')} Ver como texto</button><button class="btn sec" data-act="imprimir">${ic('print')} Imprimir</button></div><p id="dos-msg" class="mut" role="status"></p><pre id="dtexto" hidden></pre>
<div class="digest" style="margin-top:22px"><div><span class="k">Prazo de referência</span><span class="v">${t.h}h</span></div><div><span class="k">Provas</span><span class="v">${(c.arquivos||[]).length}</span><span class="s">com marca</span></div><div><span class="k">Anotações</span><span class="v">${(c.registros||[]).length}</span></div></div>
<button class="btn ghost" data-act="apagar" style="margin-top:28px">${ic('trash')} Apagar este registro</button>`};
function hora(t){const d=new Date(t),hoje=new Date();return d.toDateString()===hoje.toDateString()?d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}):dt(t)}
function relogio(c){return `<p class="mut">Enviada em ${dt(c.enviado)}${c.protocolo?' · protocolo '+esc(c.protocolo):''}${c.status?' · <b>'+esc(c.status)+'</b>':''}</p>
<div class="row"><button class="btn sec" data-st="conteúdo removido">${ic('check')} O site apagou</button><button class="btn sec" data-st="plataforma justificou manter">O site não vai apagar</button></div>
<button class="btn ghost" data-act="pular">Modo demonstração: simular prazo vencido</button>
<div id="proximos" class="card alert" hidden><b>O que fazer agora</b><ol class="steps"><li>Tire uma nova foto da tela mostrando que continua lá, com data e hora.</li><li>Baixe a pasta com suas provas.</li><li>Ligue 180 para orientação.</li><li>Registre ocorrência na delegacia (da mulher, se houver) ou na delegacia virtual do seu estado.</li><li>Procure a Defensoria Pública ou uma advogada. Pergunte sobre medida protetiva.</li></ol></div>`}

/* Quem é ele? virou "Antes do Match" (js/match.js). O aviso continua lá. */
/* Vou me encontrar com ele: plano + "Avisar que estou bem". Usa os mesmos contatos do Socorro. */
const contatosConf=()=>L.sos?.dados().contatos||[];
V.encontro=()=>{const cs=contatosConf();return `<a href="#/match/protecao" class="back">${ic('left')} Antes do Match</a><h1>Vou me encontrar <em>com ele.</em></h1><p class="lead">Avise alguém de confiança. E combine de dizer que está bem.</p>
<div class="grid g2 wide"><div><h2 style="margin-top:8px">Antes de ir</h2><div class="checks">${['Encontrar em lugar público e movimentado','Ir e voltar sozinha, sem carona dele','Combinar uma palavra de alerta com alguém','Bateria carregada e localização ligada','Não enviar dinheiro nem fotos íntimas','Já conferi em "Antes do Match"'].map(t=>`<label class="opt"><input type="checkbox"><span>${t}</span></label>`).join('')}</div></div>
<form id="f-plano"><h2 style="margin-top:8px">Avisar quem você confia</h2><label for="pc">Com quem vai se encontrar</label><input id="pc" name="pc" placeholder="Nome e perfil ou telefone dele"><label for="pl">Onde</label><input id="pl" name="pl"><label for="ph">Quando</label><input id="ph" name="ph" type="datetime-local" value="${local(Date.now()+36e5)}">
${cs.length?`<label for="ct">Para quem enviar</label><select id="ct" name="ct">${cs.map(c=>`<option value="${esc(c.tel)}">${esc(c.nome||c.tel)} · ${esc(c.tel)}</option>`).join('')}</select><p class="mut" style="font-size:.86rem;margin-top:6px">Seus contatos de confiança. <a href="#/confianca">Mudar</a></p>`
:`<label for="ct">Celular da pessoa de confiança</label><input id="ct" name="ct" inputmode="tel" placeholder="(98) 99999-9999"><p class="mut" style="font-size:.86rem;margin-top:6px">Ela fica salva como seu contato de confiança, também para o Socorro.</p>`}
<div class="checks"><label class="opt"><input type="checkbox" name="loc" checked><span>Mandar minha localização agora</span></label></div>
<button class="btn" name="via" value="wa">${ic('chat')} Enviar pelo WhatsApp</button><div class="row"><button class="btn sec" name="via" value="sms">SMS</button><button class="btn sec" name="via" value="share">${ic('share')} Outro app</button></div></form></div>
<h2>Avisar que estou bem</h2>
<div class="card glow" id="ck">${checkin?`<span class="label" style="text-align:center">Confirme antes do fim</span><div class="clock" id="ck-clock">--:--</div><p class="mut" style="text-align:center">Se você não confirmar, a Kunhã mostra um alerta com atalho para o Socorro e para ligar 190.</p><div class="row"><button class="btn" data-act="ck-ok">${ic('check')} Estou bem</button><button class="btn danger" data-act="ck-alerta">Pedir ajuda agora</button></div>`:
`<p>Em quanto tempo você vai dizer que está bem?</p><div class="seg" role="group" aria-label="Tempo para avisar que estou bem">${[30,60,90,120,180].map(m=>`<button data-ck="${m}">${m<60?m+' min':m/60+' h'}</button>`).join('')}</div><p class="mut" style="margin-top:12px">Deixe esta tela aberta. Permita notificações para ser avisada.</p>`}</div>`};

/* Vigilância */
const marca=(v,ok='Verificado',bad='Suspeito')=>v==='ok'?`<span class="st ok" role="img" aria-label="${ok}">${ic('check')}</span>`:v==='achei'?`<span class="st bad" role="img" aria-label="${bad}">!</span>`:`<span class="st" role="img" aria-label="Pendente"></span>`;
let vq=null,vi=null;
/* Ponte com o app Android (window.KunhaNative só existe dentro do app). Toda chamada é protegida. */
const NAT=(()=>{const n=window.KunhaNative;if(!n)return null;
  const call=(m,...a)=>{try{return typeof n[m]==='function'?n[m](...a):null}catch(e){return null}};
  const json=s=>{try{return s?JSON.parse(s):null}catch(e){return null}};
  return {scan:()=>json(call('scan')),abrir:(k,p)=>call('openSettings',k,p||''),setIcon:x=>call('setIcon',x),getIcon:()=>call('getIcon'),
    setSecure:b=>call('setSecure',!!b),quickExit:()=>call('quickExit'),versao:()=>call('version')}})();
L.nat=NAT;
const vigLista=so=>{const l=[...L.VARREDURA[so]||[],...L.VARREDURA.contas];const o={alto:0,medio:1};return l.map((x,i)=>[x,i]).sort((a,b)=>((o[a[0].risco]??2)-(o[b[0].risco]??2))||a[1]-b[1]).map(x=>x[0])};
const FEITO=v=>v==='ok'||v==='achei';
// passo a passo: quanto falta (pendente ou pulado)
function vigFalta(){const so=S.vig.so||detectarSO();const l=vigLista(so);const it=S.vig.itens||{};const comecou=S.vig.auto||l.some(x=>it[x.t]);return {comecou,falta:l.filter(x=>!FEITO(it[x.t])).length,total:l.length}}
L.vigFalta=vigFalta;
const haDias=ts=>{const d=Math.floor((Date.now()-ts)/864e5);return d<=0?'hoje':d===1?'ontem':`há ${d} dias`};
const continuarCard=()=>{const f=vigFalta();if(!f.comecou||!f.falta)return '';return `<button class="cont-card" data-act="vig-continuar"><span class="ai">${ic('phonecel')}</span><span><b>Continuar de onde parei</b><small>Faltam ${f.falta} ${f.falta===1?'passo':'passos'} de ${f.total}</small></span>${ic('chev')}</button>`};
L.continuarCard=continuarCard;
const CONTAS_NAT=[['google','Aparelhos na sua conta Google','Veja se tem aparelho que você não conhece.'],['whatsapp','WhatsApp: aparelhos conectados','Computador na lista pode ler suas conversas.']];
const NIVEL={alto:['Risco alto','acc','Achamos sinais fortes de espionagem. Não apague nada ainda. Ligue 180 antes.'],medio:['Risco médio','warn','Achamos coisas que merecem atenção. Veja cada uma com calma.'],baixo:['Risco baixo','ok','Não achamos sinais fortes. Isso é bom, mas não é garantia.']};
const arr=x=>Array.isArray(x)?x:[];
// achados do aparelho em frases simples: [título, explicação, tipo de ajuste, texto do botão, lista]
function achadosAparelho(sc){const d=sc.device||{},o=[];const nomes=l=>arr(l).map(x=>x&&(x.label||x.pkg)||x).filter(x=>typeof x==='string');
  if(d.lockSecure===false)o.push(['Seu celular não tem senha de bloqueio','Qualquer pessoa pode abrir e mexer nele.','lock','Pôr uma senha']);
  if(d.devOptions||d.adb)o.push(['O modo de desenvolvedor está ligado','Ele deixa instalar coisas escondidas pelo computador.','developer','Ver e desligar']);
  if(d.rootHints&&(d.rootHints===true||arr(d.rootHints).length))o.push(['O sistema do celular foi mexido','Isso facilita programas espiões.','security','Ver segurança']);
  if(d.vpnActive)o.push(['Uma rede escondida (VPN) está ligada','Se não foi você que ligou, desconfie.','vpn','Ver essa rede']);
  const us=Array.isArray(d.unknownSourcesApps)?nomes(d.unknownSourcesApps):[];if(us.length||(+d.unknownSourcesApps>0))o.push(['Apps que podem instalar outros apps','Nenhum app deveria ter isso sem você saber.','apps','Ver os apps',us]);
  const ad=arr(sc.admins).filter(x=>x&&!x.system);if(ad.length)o.push(['Apps que controlam o celular','Eles podem travar ou apagar o aparelho.','admin','Ver esses apps',nomes(ad)]);
  if(arr(sc.accessibility).length)o.push(['Apps que leem a sua tela','Eles veem tudo o que aparece no celular.','accessibility','Ver esses apps',nomes(sc.accessibility)]);
  if(arr(sc.notificationListeners).length)o.push(['Apps que leem suas notificações','Eles veem suas mensagens quando chegam.','notifications','Ver esses apps',nomes(sc.notificationListeners)]);
  return o}
function vigResultado(sc){const sm=sc.summary||{},nv=NIVEL[sm.level]||NIVEL[arr(sc.apps).some(a=>a&&a.risco==='alto'||a&&a.risk==='alto')?'alto':'baixo'];
  const apps=arr(sc.apps).filter(a=>a&&(a.risk==='alto'||a.risk==='medio')).sort((a,b)=>(a.risk==='alto'?0:1)-(b.risk==='alto'?0:1));
  const dev=achadosAparelho(sc);const ct=S.vig.contas||{};
  return `<a href="#/vigilancia" class="back">${ic('left')} Estão me vigiando?</a><span class="eyebrow">Resultado · ${esc(haDias(sc.ts||Date.now()))}</span>
<div class="nivel n-${nv[1]}"><h1>${nv[0]}</h1><p>${nv[2]}</p>${nv[1]==='acc'?`<div class="sos"><a href="tel:180">${ic('phone')} Ligar 180</a><a class="alt" href="#/sos">${ic('siren')} Pedir socorro</a></div>`:''}<p class="mut">Olhamos ${+sm.checkedApps||arr(sc.apps).length} apps. Nada saiu do seu celular.</p></div>
${apps.length?`<h2>Apps para olhar</h2>${apps.map(a=>`<section class="card achado" data-pkg="${esc(a.pkg)}"><span class="chip ${a.risk==='alto'?'bad':'warn'}">${a.risk==='alto'?'Risco alto':'Atenção'}</span><h3>${esc(a.label||a.pkg||'App sem nome')}</h3>${a.pkg?`<p class="mono pkg">${esc(a.pkg)}</p>`:''}
${arr(a.reasons).length?`<ul class="motivos">${arr(a.reasons).map(r=>`<li>${esc(r)}</li>`).join('')}</ul>`:''}${arr(a.perms).length?`<div class="perms">${arr(a.perms).map(p=>`<span class="chip">${esc(p)}</span>`).join('')}</div>`:''}
<div class="row"><button class="btn sec" data-act="nat-abrir" data-k="app" data-pkg="${esc(a.pkg)}">${ic('eye')} Ver este app</button>${a.risk==='alto'?`<button class="btn sec destr" data-act="nat-remover">${ic('trash')} Remover</button>`:''}</div>
${a.risk==='alto'?`<div class="aviso-rem card alert" hidden><b>Se você apagar, quem instalou pode perceber. Peça ajuda antes: ligue 180.</b><div class="sos"><a href="tel:180">${ic('phone')} Ligar 180</a></div><button class="btn ghost" data-act="nat-abrir" data-k="uninstall" data-pkg="${esc(a.pkg)}">Remover mesmo assim</button></div>`:''}</section>`).join('')}`:''}
${dev.length?`<h2>No celular</h2>${dev.map(([t,d,k,b,l])=>`<section class="card achado"><h3>${esc(t)}</h3><p>${esc(d)}</p>${l&&l.length?`<ul class="motivos">${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}<button class="btn sec" data-act="nat-abrir" data-k="${k}">${ic('cog')} ${esc(b)}</button></section>`).join('')}`:''}
${!apps.length&&!dev.length?`<div class="card good"><b>Nada estranho apareceu.</b><p class="mut">Mesmo assim, olhe suas contas abaixo.</p></div>`:''}
<h2>Suas contas</h2><p class="mut">Isso o app não consegue olhar sozinho. A Kunhã lembra o que falta.</p>
<ul class="todo">${CONTAS_NAT.map(([k,t,d])=>`<li class="${ct[k]==='feito'?'feito':''}"><span><b>${esc(t)}</b><small>${ct[k]==='feito'?'Feito':esc(d)}</small></span><span class="row"><button class="btn sec inline" data-act="nat-abrir" data-k="${k}">Abrir</button>${ct[k]==='feito'?'':`<button class="btn inline" data-act="vig-conta" data-c="${k}">${ic('check')} Já fiz</button>`}</span></li>`).join('')}</ul>
${apps.length||dev.length?`<button class="btn" data-act="vig-caso" style="margin-top:18px">${ic('folder')} Registrar o que achei</button>`:''}
<button class="btn sec" data-act="vig-auto">${ic('radar')} Verificar de novo</button>`}
V.vigilancia=()=>{const etapa=arg||'inicio';const r=S.vig.r;const volta=`<a href="#/vigilancia" class="back">${ic('left')} Estão me vigiando?</a>`;
if(etapa==='inicio'){vq=null;vi=null;const so=detectarSO(),sc=S.vig.scan,ct=S.vig.contas||{},apk=L_CFG().apkUrl;
 const ultima=NAT&&sc?.ts?`<div class="card glow ultima"><span class="label">Última verificação: ${haDias(sc.ts)}</span><b>${(NIVEL[sc.summary?.level]||NIVEL.baixo)[0]}</b><div class="row"><button class="btn sec" data-go="vigilancia/resultado">Ver o resultado</button></div>${CONTAS_NAT.filter(([k])=>ct[k]!=='feito').length?`<p class="mut">Falta olhar ${CONTAS_NAT.filter(([k])=>ct[k]!=='feito').length} conta(s).</p>`:''}</div>`:(!NAT&&S.vig.ultimo?`<p class="mut ultima-web">Última verificação: ${haDias(S.vig.ultimo)}</p>`:'');
 return `<span class="eyebrow">Estão me vigiando?</span><h1>Acho que estão <em>me vigiando.</em></h1>
<div class="card alert aviso-top"><b>Cuidado: se você apagar o programa espião, ele pode perceber. Peça ajuda antes: ligue 180.</b><div class="sos"><a href="tel:180">${ic('phone')} Ligar 180</a></div></div>
<button class="btn big vig-auto" data-act="vig-auto">${ic('radar')} ${NAT?(sc?'Verificar de novo':'Verificar meu celular agora'):'Checar meu celular passo a passo'}</button>
${NAT?`<p class="mut vig-expl">O app olha seu celular sozinho. Nada sai dele.</p>`:so==='ios'?`<p class="mut vig-expl">No iPhone, a Apple não deixa nenhum app olhar os outros. Vamos juntas, passo a passo.</p>`:`<p class="mut vig-expl">Pelo site, vamos juntas, passo a passo.</p>`}
${NAT?'':`<div class="card como-cel"><h3>Como funciona em cada celular</h3>
<div class="como-l${so==='ios'?' on':''}"><p><b>iPhone:</b> você olha com a ajuda da Kunhã, passo a passo.</p></div>
<div class="como-l${so!=='ios'?' on':''}"><p><b>Android:</b> passo a passo pelo site, ou <b>automático</b> com o app da Kunhã.</p>${apk&&so!=='ios'?`<a class="btn sec inline" href="${esc(apk)}" rel="noopener">${ic('down')} Baixar o app</a>`:''}</div></div>`}
${ultima}${NAT?'':continuarCard()}
<h2>Outras formas</h2>
<ul class="acts">
<li><button data-go="vigilancia/sinais"><span class="ai">${ic('chat')}</span><span><b>Responder perguntas</b><small>${Object.keys(r).length?Object.keys(r).length+' de '+L.SINAIS.length+' respondidas':'12 perguntas, uma por vez'}</small></span>${ic('chev')}</button></li>
${NAT?`<li><button data-go="vigilancia/varredura"><span class="ai">${ic('phonecel')}</span><span><b>Olhar meu celular, passo a passo</b><small>Começa pelo que é mais perigoso</small></span>${ic('chev')}</button></li>`:''}</ul>
<details class="mais"><summary>Ver mais</summary><p class="mut">Um site não consegue ler os outros apps do celular. Isso é uma proteção do Android e do iPhone. Por isso, pelo site, a Kunhã mostra onde olhar. O app para Android consegue ver mais. Para uma análise técnica, organizações especializadas usam ferramentas como o TinyCheck e o MVT (Mobile Verification Toolkit). Se puder, use um celular que essa pessoa nunca pegou.</p></details>`}
if(etapa==='verificando')return `<div class="olhando" role="status"><div class="radar" aria-hidden="true">${ic('radar')}</div><h1>Olhando seu celular…</h1><p class="lead">Isso leva alguns segundos. Nada sai do seu celular.</p></div>`;
if(etapa==='resultado'){if(!S.vig.scan)return volta+`<h1>Ainda não verificamos.</h1><button class="btn big" data-act="vig-auto">${ic('radar')} ${NAT?'Verificar meu celular agora':'Checar meu celular passo a passo'}</button>`;return vigResultado(S.vig.scan)}
if(etapa==='sinais'){const N=L.SINAIS.length,resp=Object.keys(r).length;
 if(vq===null)vq=resp>=N?N:L.SINAIS.findIndex((_,i)=>!r[i]);
 if(vq<N){const q=L.SINAIS[vq];return volta+`<div class="step"><div class="trail" aria-hidden="true">${L.SINAIS.map((_,i)=>`<i class="${r[i]?'on':''}"></i>`).join('')}</div><span class="mut">Pergunta ${vq+1} de ${N}</span></div>
 <fieldset class="q1"><legend id="q-t"><span class="sr">Pergunta ${vq+1} de ${N}. </span>${esc(q.q)}</legend>
 <div class="big-ops">${[['s','Sim'],['n','Não'],['?','Não sei']].map(([v,t])=>`<button class="btn ${r[vq]===v?'':'sec'} big" data-sinal="${vq}" data-v="${v}" aria-pressed="${r[vq]===v}">${t}</button>`).join('')}</div></fieldset>
 <div class="row" style="margin-top:14px">${vq>0?`<button class="btn ghost" data-act="vq-ant">${ic('left')} Pergunta anterior</button>`:''}${resp?`<button class="btn ghost" data-act="vq-fim">Ver o resultado</button>`:''}</div>`}
 const sc=L.SINAIS.reduce((a,s,i)=>a+(r[i]==='s'?s.w:r[i]==='?'?s.w/2:0),0);
 const nivel=sc>=8?['alto','acc','Há vários sinais. Antes de mexer em qualquer coisa, ligue 180 e peça ajuda.']:sc>=4?['médio','warn','Alguns sinais merecem atenção. Olhe o celular, passo a passo.']:['baixo','ok','Poucos sinais por agora. Mesmo assim, olhe o celular: é rápido.'];
 return volta+`<h1>Resultado</h1><div class="card glow split"><div class="ring" style="--p:${Math.min(100,sc/20*100)};--ring-c:var(--${nivel[1]==='acc'?'acc':nivel[1]==='warn'?'warn':'ink'})" data-v="${Math.round(sc)}"></div><div><b>Risco ${nivel[0]}</b><p class="mut">${nivel[2]}</p></div></div>
 ${sc>=8?`<div class="sos"><a href="tel:180">${ic('phone')} Ligar 180</a><a class="alt" href="#/sos">${ic('siren')} Pedir socorro</a></div>`:''}
 <button class="btn" data-act="vig-auto" style="margin-top:14px">${ic('radar')} ${NAT?'Verificar meu celular agora':'Checar meu celular passo a passo'}</button>
 <button class="btn ghost" data-act="vq-reini">Responder de novo</button>`}
if(etapa==='varredura'){const so=S.vig.so||detectarSO();const lista=vigLista(so);const it=S.vig.itens;const achados=lista.filter(x=>it[x.t]==='achei');const pulados=lista.filter(x=>it[x.t]==='pulado');const feitos=lista.filter(x=>FEITO(it[x.t])).length;
 if(vi===null){vi=lista.findIndex(x=>!it[x.t]);if(vi<0)vi=lista.length}
 const auto='';
 const topo=volta+`<div class="so-pick"><span class="mut">Celular:</span><div class="seg" role="group" aria-label="Tipo de celular"><button data-so="android" class="${so==='android'?'on':''}" aria-pressed="${so==='android'}">Android</button><button data-so="ios" class="${so==='ios'?'on':''}" aria-pressed="${so==='ios'}">iPhone</button></div></div>${auto}
 <div class="step"><div class="trail" aria-hidden="true">${lista.map(x=>`<i class="${FEITO(it[x.t])?'on':it[x.t]==='pulado'?'pul':''}"></i>`).join('')}</div><span class="mut">${feitos} de ${lista.length} feitos</span></div>`;
 const fim=`${achados.length?`<div class="card alert" style="margin-top:20px"><b>Você achou ${achados.length} coisa(s) estranha(s). E agora?</b><ol class="steps"><li><b>Não apague ainda.</b> Tire foto da tela (de outro celular, se puder) e registre.</li><li>Ligue 180 para montar um plano de segurança.</li><li>Use um celular seguro para conversas importantes.</li><li>Quando for seguro: troque as senhas em um celular limpo e ative a verificação em duas etapas.</li><li>Programa espião pode ser crime (invasão de dispositivo, art. 154-A do Código Penal).</li></ol><button class="btn" data-act="vig-caso">${ic('folder')} Registrar o que achei</button></div>`:''}`;
 if(vi>=lista.length)return topo+`<h1>${pulados.length?'Quase lá.':'Pronto.'}</h1><p class="lead">${achados.length?'Veja o que fazer agora.':pulados.length?'Alguns passos ficaram para depois.':'Você não marcou nada estranho. Isso é bom, mas não é garantia.'}</p>
 ${pulados.length?`<h2>Ficou para depois</h2><ul class="todo">${pulados.map(x=>`<li><span><b>${esc(x.t)}</b><small>${x.risco==='alto'?'Muito importante':'Quando puder'}</small></span><button class="btn inline" data-act="vi-ir" data-i="${lista.indexOf(x)}">Fazer agora</button></li>`).join('')}</ul>`:''}${fim}<button class="btn ghost" data-act="vi-reini">Olhar de novo desde o início</button>`;
 const x=lista[vi];
 return topo+`<section class="item1" aria-labelledby="it-t">${x.risco==='alto'?`<span class="chip bad">Muito importante</span>`:''}${it[x.t]?`<span class="chip">${it[x.t]==='ok'?'Feito':it[x.t]==='achei'?'Encontrei algo':'Ficou para depois'}</span>`:''}<h1 id="it-t">${esc(x.t)}</h1><p>${esc(x.d)}</p>${x.link?ext(x.link,'Abrir a página certa','btn sec inline'):''}
 <div class="big-ops" style="margin-top:14px"><button class="btn sec big" data-item="${esc(x.t)}" data-v="ok">${ic('check')} Feito. Está tudo certo</button><button class="btn sec big" data-item="${esc(x.t)}" data-v="achei">${ic('alert')} Encontrei algo estranho</button></div></section>
 <div class="row" style="margin-top:12px">${vi>0?`<button class="btn ghost" data-act="vi-ant">${ic('left')} Anterior</button>`:''}<button class="btn ghost" data-act="vi-pular">Fazer depois</button></div><p class="mut">A Kunhã lembra onde você parou.</p>${achados.length?fim:''}`}
if(etapa==='comecar'){const so=S.vig.so||detectarSO(),n=vigLista(so).length,apk=L_CFG().apkUrl,f=vigFalta();
 return volta+`<span class="eyebrow">Checar meu celular passo a passo</span><h1>Vamos olhar <em>juntas.</em></h1>
<div class="card como-passo"><p class="lead">Pelo site, a Kunhã <b>não consegue</b> olhar os apps do seu celular sozinha.</p><p>O celular não deixa. É uma proteção dele.</p></div>
<h2>Como vai ser</h2>
<ol class="steps grande"><li>A Kunhã mostra <b>onde tocar</b> no celular.</li><li>Você olha e responde: <b>"Está tudo certo"</b> ou <b>"Encontrei algo estranho"</b>.</li><li>No final, você vê o que fazer.</li></ol>
<p class="mut">São ${n} passos, começando pelo mais perigoso. Pode parar quando quiser: a Kunhã lembra onde você parou.</p>
<button class="btn big" data-act="vig-comecar">${ic('check')} ${f.comecou&&f.falta<f.total?'Continuar de onde parei':'Começar'}</button>
${so==='ios'?`<div class="card como-passo"><b>Tem iPhone?</b><p>No iPhone, nenhum app consegue fazer isso sozinho. É regra da Apple. Por isso, é sempre com você, passo a passo.</p></div>`:`<div class="card como-passo"><b>Quer que seja automático?</b><p>Instale o <b>app da Kunhã para Android</b>. Ele olha o celular sozinho, em segundos, com um botão.</p>${apk?`<a class="btn sec" href="${esc(apk)}" rel="noopener">${ic('down')} Baixar o app para Android</a>`:''}</div>`}`}
if(etapa==='raiox')return volta+`<h1>Teste <em>rápido</em></h1><p class="mut">O que o navegador consegue ver neste celular. Nada é enviado.</p><div id="raiox" class="xray"><p class="mut">Analisando…</p></div>`;
return '';};
let escaneando=false;
async function vigEscanear(){if(!NAT||escaneando)return;escaneando=true;const t0=Date.now();
  await new Promise(r=>setTimeout(r,60));let res=null;try{res=NAT.scan()}catch(e){}
  const resta=1000-(Date.now()-t0);if(resta>0)await new Promise(r=>setTimeout(r,resta));escaneando=false;
  if(!res||res.ok===false){toast('Não deu para olhar agora. Tente de novo.');ir('vigilancia');return}
  res.ts=+res.ts||Date.now();S.vig.scan=res;S.vig.ultimo=Date.now();await salvar();ir('vigilancia/resultado');scrollTo(0,0)}
function textoAchados(){const o=[];const sc=NAT&&S.vig.scan;
  if(sc){arr(sc.apps).filter(a=>a&&(a.risk==='alto'||a.risk==='medio')).forEach(a=>o.push(`app "${a.label||a.pkg}"${a.pkg?' ('+a.pkg+')':''}${arr(a.reasons).length?': '+arr(a.reasons).join(', '):''}`));achadosAparelho(sc).forEach(([t,,,,l])=>o.push(t+(l&&l.length?' ('+l.join(', ')+')':'')))}
  Object.entries(S.vig.itens).filter(([,v])=>v==='achei').forEach(([k])=>o.push(k));return o}
function detectarSO(){const u=navigator.userAgent;return /iPhone|iPad|iPod|Macintosh.*Mobile/.test(u)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)?'ios':'android'}
async function raiox(){
  const el=$('#raiox');if(!el)return;const out=[];const u=navigator.userAgent;
  const so=/Android/.test(u)?'Android '+(u.match(/Android ([\d.]+)/)||[])[1]:/iPhone|iPad/.test(u)?'iOS '+((u.match(/OS ([\d_]+)/)||[])[1]||'').replace(/_/g,'.'):/Windows/.test(u)?'Windows':/Mac/.test(u)?'macOS':'Outro';
  out.push(['Sistema',so,'Mantenha o sistema atualizado: atualizações fecham falhas usadas por espiões.','']);
  let modelo='';try{if(navigator.userAgentData?.getHighEntropyValues){const h=await navigator.userAgentData.getHighEntropyValues(['model','platformVersion']);modelo=h.model||''}}catch(e){}
  if(modelo)out.push(['Modelo',modelo,'Confira se é mesmo o seu celular.','']);
  for(const [n,t] of [['geolocation','Localização'],['camera','Câmera'],['microphone','Microfone'],['notifications','Notificações']]){
    try{const p=await navigator.permissions.query({name:n});out.push([t+' para este site',{granted:'permitido',denied:'bloqueado',prompt:'pergunta antes'}[p.state]||p.state,'Revise também as permissões de cada app nas configurações do celular.',p.state==='granted'?'warn':'ok'])}catch(e){}
  }
  try{const d=await navigator.mediaDevices?.enumerateDevices();if(d)out.push(['Câmeras e microfones visíveis',`${d.filter(x=>x.kind==='videoinput').length} câmera(s), ${d.filter(x=>x.kind==='audioinput').length} microfone(s)`,'Se aparecer mais do que o celular tem, pode haver um programa escondido.',''])}catch(e){}
  out.push(['App instalado',matchMedia('(display-mode: standalone)').matches?'sim, modo app':'não, aberto no navegador','Instalada, a Kunhã abre sem barra de endereço e funciona sem internet.','']);
  try{const e=await navigator.storage?.estimate();if(e)out.push(['Armazenamento deste site',(e.usage/1024).toFixed(0)+' KB','É o que a Kunhã guardou aqui. Você pode apagar em Configurações.',''])}catch(e){}
  try{const b=await navigator.getBattery?.();if(b)out.push(['Bateria',Math.round(b.level*100)+'%'+(b.charging?' carregando':''),'Bateria que acaba rápido com o celular parado é sinal de alerta, não prova.',''])}catch(e){}
  const c=navigator.connection;if(c)out.push(['Conexão',(c.effectiveType||'')+(c.saveData?' · economia de dados':''),'Consumo de dados alto sem explicação também é sinal de alerta.','']);
  out.push(['Navegação privada','não detectável com certeza','Use aba anônima ao pesquisar ajuda num celular compartilhado. Ela não esconde nada de um programa espião.','']);
  el.innerHTML=out.map(([t,v,d,s])=>`<div class="xr"><span class="k">${esc(t)}</span><div class="v">${s==='warn'?marca('achei','','Atenção')+' ':s==='ok'?marca('ok','Em ordem')+' ':''}${esc(v)}</div><p class="mut">${esc(d)}</p></div>`).join('');
}

/* Me proteger: 12 passos fáceis + treino contra golpes */
V.protecao=()=>{const n=S.check.length;return `<span class="eyebrow">Me proteger</span><h1>Quero me <em>proteger.</em></h1><p class="lead">12 passos fáceis para fechar as portas de quem vigia ou ataca.</p>
<button class="btn big sec" data-go="treino">${ic('brain')} Treino contra golpes</button>
<button class="btn big sec" data-go="aprender" style="margin-bottom:18px">${ic('grad')} Aulas: Celular sem medo</button>
<div class="card glow split"><div class="ring" style="--p:${n/L.CHECK.length*100}" data-v="${n}/${L.CHECK.length}"></div><div><span class="label" style="margin-bottom:4px">${n<L.CHECK.length?'Próximo passo':'Tudo feito'}</span><p style="margin:0;font-weight:500">${n<L.CHECK.length?esc(L.CHECK.find((_,i)=>!S.check.includes(i))):'Revise daqui a três meses, ou quando terminar um relacionamento.'}</p></div></div>
<h2>12 passos fáceis</h2><div class="checks" style="margin-top:12px">${L.CHECK.map((x,i)=>`<label class="opt"><input type="checkbox" data-ck2="${i}" ${S.check.includes(i)?'checked':''}><span>${x}</span></label>`).join('')}</div>`};
V.treino=()=>`<a href="#/protecao" class="back">${ic('left')} Me proteger</a><span class="eyebrow">Treino contra golpes · conversas de mentira</span><h1>O que você <em>faria?</em></h1><p class="lead">Quatro conversas de exemplo. Escolha uma resposta e veja os sinais de alerta.</p>${L.GOLPES.map((g,i)=>{const r=S.golpes[i];return `<section class="drill"><span class="label">${String(i+1).padStart(2,'0')} · ${esc(g.t)}</span>${g.msgs.map(m=>`<div class="chat">${esc(m)}</div>`).join('')}<div class="row" style="margin-top:12px">${g.ops.map((o,j)=>`<button class="btn sec" data-golpe="${i}" data-v="${j}" ${r!==undefined?'disabled':''}>${esc(o)}</button>`).join('')}</div>${r!==undefined?`<div class="res" style="border-color:var(--${r===g.certo?'ok':'acc'})"><b>${r===g.certo?'Boa escolha.':'Vale parar um pouco.'}</b> ${esc(g.sinais)} Cair num golpe nunca é culpa da vítima.</div>`:''}</section>`}).join('')}
${Object.keys(S.golpes).length?`<button class="btn sec" data-act="golpes-reset">Fazer o treino de novo</button>`:''}
<div class="card ap-link"><b>Quer aprender mais sobre golpes?</b><p>Aulas de 2 minutos, no seu tempo.</p><button class="btn" data-go="aprender/golpes">${ic('grad')} Ver as aulas sobre golpes</button></div>`;

/* Ajuda */
V.ajuda=()=>`<span class="eyebrow">Ajuda</span><h1>Ajuda <em>agora.</em></h1><p class="lead">Atendimento grátis, a qualquer hora. Você não precisa ter certeza de nada para ligar.</p><a class="sos-bar" href="#/sos"><span class="dot" aria-hidden="true">${ic('siren')}</span><span><b>Estou em perigo</b><small>Pedir socorro agora</small></span>${ic('arrow')}</a>
<ul class="help">${L.AJUDA.map(a=>`<li class="${a.cor==='acc'?'urgent':''}"><div><h3>${esc(a.nome)}</h3><p class="mut">${esc(a.info)}</p></div>${a.tel?`<a class="btn ${a.cor==='acc'?'danger':'sec'} inline" href="tel:${a.tel}">${ic('phone')} Ligar ${a.tel}</a>`:a.wa?`<a class="btn sec inline" href="https://wa.me/${a.wa}" target="_blank" rel="noopener noreferrer">${ic('chat')} Abrir WhatsApp</a>`:ext(a.url,'Abrir','btn sec inline')}</li>`).join('')}</ul>
<h2>Advogada e psicóloga, de graça</h2><ul class="apoio">${L.APOIO.map(a=>`<li class="card apoio-c"><span class="apoio-ic" aria-hidden="true">${ic(a.ic)}</span><div><small class="apoio-t">${esc(a.tipo)}</small><h3>${esc(a.nome)}</h3><p class="mut">${esc(a.info)}</p>${a.obs?`<p class="mut apoio-obs">${esc(a.obs)}</p>`:''}${a.tel?`<a class="btn sec inline" href="tel:${a.tel}">${ic('phone')} Ligar ${a.tel}</a>`:a.wa?`<a class="btn inline btn-wa" href="https://wa.me/${a.wa}" target="_blank" rel="noopener noreferrer">${ic('chat')} ${esc(a.bt)}</a>`:ext(a.url,a.bt,'btn inline')}</div></li>`).join('')}</ul>
<h2>Onde mais procurar</h2><ul class="list"><li>${ic('building')}<span><b>Delegacia da Mulher</b> ou delegacia pela internet do seu estado: para registrar o que aconteceu e pedir medida protetiva.</span></li><li>${ic('gavel')}<span><b>Defensoria Pública</b>: ajuda de advogado, grátis.</span></li><li>${ic('users')}<span><b>Casa da Mulher Brasileira</b> e Centros de Referência, onde houver.</span></li><li>${ic('file')}<span><b>Ata notarial</b> no cartório deixa a prova mais forte.</span></li></ul>
<a class="card dados-link" href="#/dados">${ic('lock')}<span><b>Seus dados</b><small>O que fica no celular, o que sai e como apagar</small></span>${ic('chev')}</a>
<div class="card glow section"><h3>Cuide de você</h3><p class="mut">Peça a alguém de confiança para ler as mensagens com você. Você não precisa fazer isso sozinha.</p></div>`;

/* Seus dados: tudo o que a Kunhã faz com os dados, num lugar só (checklist de segurança, itens 1 e 2) */
V.dados=()=>`<a href="#/config" class="back">${ic('left')} Configurações</a><span class="eyebrow">Seus dados</span><h1>O que a Kunhã faz <em>com seus dados.</em></h1>
<p class="lead">Sem cadastro e sem login. A Kunhã não tem um servidor que guarde seus dados, e nunca pede senha ou código de outro app.</p>
<section class="card glow dados-b"><h2>${ic('lock')} Fica só no seu celular</h2><ul class="steps"><li>O que você conta em "Me atacaram", as marcas das provas e as anotações. <b>Os arquivos de prova nunca saem do celular.</b></li><li>O que você marca no Antes do Match, nas aulas e nos treinos.</li><li>Os contatos e a mensagem do Socorro. Eles ficam sem o código da Kunhã, para o Socorro funcionar na hora do perigo.</li></ul>
<p class="mut">${S.guardar?'"Guardar neste celular" está ligado: seus dados ficam guardados.':'"Guardar neste celular" está desligado: seus registros somem quando você fecha o app. Ficam só os contatos do Socorro e as suas preferências (tema, acessibilidade e disfarce).'} Com o código da Kunhã ligado, os dados guardados ficam trancados (criptografados).</p></section>
<section class="card dados-b"><h2>${ic('share')} Sai do celular só quando você toca</h2><ul class="steps">
<li><b>Consultar o nome dele:</b> o nome vai para a consulta pública da Justiça (CNJ). Não fica salvo.</li>
<li><b>Número de processo:</b> vai para a base pública do CNJ. A Kunhã só repassa a consulta e não guarda nada.</li>
<li><b>CNPJ e DDD:</b> vão para a BrasilAPI, que consulta dados públicos (a Receita Federal, no caso do CNPJ).</li>
<li><b>Socorro:</b> sua localização vai por SMS, só para as pessoas que você escolheu.</li>
<li><b>Pedido para o site apagar:</b> a Kunhã não envia nada. Você copia o texto e manda.</li>
<li><b>Botões "Abrir" e links:</b> levam você ao site escolhido, que tem as regras dele.</li></ul>
<p class="mut">Como todo site, a Kunhã é hospedada na internet (Netlify), e as letras do app vêm do Google Fonts. Esses serviços recebem o endereço de internet (IP) de quem abre o app. Libras e o controle pela cabeça baixam programas de fora quando você liga. A imagem da câmera não sai do celular.</p></section>
<section class="card dados-b"><h2>${ic('trash')} Como apagar</h2><ul class="steps"><li>Tudo: Configurações, "Apagar todos os dados agora".</li><li>Só o Socorro: na tela do Socorro, "Apagar dados do SOS".</li><li>Para sair rápido de uma tela: o botão "Sair rápido", no canto de baixo da tela.</li></ul></section>
<a class="btn sec" href="#/config">${ic('left')} Voltar para Configurações</a>`;
V.dados.hidden=true;

function bioBloco(){
  if(bioTem())return `<div class="card bio-card">${ic('finger')}<div><b>Entrar com a digital ou o rosto: ligado</b><p class="mut">O código continua valendo, caso a digital falhe.</p><button class="btn ghost" data-act="bio-tirar">Desligar a digital</button></div></div>`;
  return `<div class="card bio-card" id="bio-box" hidden>${ic('finger')}<div><b>Entrar com a digital ou o rosto</b><p class="mut">Mais rápido que digitar o código. A digital fica só no seu celular: a Kunhã nunca vê nem guarda.</p>
<p class="note">${ic('alert')}<span>Atenção: se outra pessoa tem a digital ou o rosto cadastrado no seu celular, ela também vai conseguir abrir. Na dúvida, use só o código.</span></p>
<button class="btn" data-act="bio-ativar">${ic('finger')} Usar minha digital</button>
<form id="bio-form" hidden><label for="bio-pin">Para confirmar, digite o seu código da Kunhã</label><input id="bio-pin" name="pin" type="password" inputmode="numeric" minlength="4" maxlength="12" required autocomplete="off"><p id="bio-pin-erro" class="erro" role="alert" hidden>Código errado.</p><button class="btn">Confirmar e pôr a digital</button></form></div></div>`}
L.bioMostrar=async()=>{const b=document.getElementById('bio-box');if(b&&await bioPode())b.hidden=false};
/* ---------- Isso é golpe? Conferir e-mail, número ou empresa ----------
   Tudo é conferido no celular. Só saem: o domínio do e-mail (para ver se ele recebe e-mail, via DNS público do Google),
   o DDD (BrasilAPI) e o CNPJ (Receita Federal via BrasilAPI). Nada fica salvo. */
const MARCAS={'caixa':['caixa.gov.br'],'itau':['itau.com.br'],'bradesco':['bradesco.com.br'],'nubank':['nubank.com.br'],'santander':['santander.com.br'],'inter':['bancointer.com.br','inter.co'],
 'bancodobrasil':['bb.com.br'],'bb':['bb.com.br'],'gov':['gov.br'],'receita':['gov.br'],'inss':['gov.br','inss.gov.br'],'correios':['correios.com.br'],'mercadolivre':['mercadolivre.com.br','mercadolivre.com'],
 'mercadopago':['mercadopago.com.br','mercadopago.com'],'shopee':['shopee.com.br'],'magalu':['magazineluiza.com.br','magalu.com'],'amazon':['amazon.com.br','amazon.com'],'picpay':['picpay.com'],'serasa':['serasa.com.br'],
 'detran':['gov.br'],'pix':['bcb.gov.br'],'bancocentral':['bcb.gov.br'],'netflix':['netflix.com'],'whatsapp':['whatsapp.com'],'instagram':['instagram.com','mail.instagram.com'],'facebook':['facebook.com','facebookmail.com']};
const GRATIS=['gmail.com','hotmail.com','outlook.com','live.com','yahoo.com','yahoo.com.br','bol.com.br','uol.com.br','icloud.com','proton.me','protonmail.com','terra.com.br','ig.com.br','msn.com','aol.com','gmx.com'];
const TLD_RUIM=['xyz','top','click','shop','online','site','live','icu','buzz','monster','cyou','rest','sbs','cfd','vip','win','loan','work','info','support'];
const DDDS='11 12 13 14 15 16 17 18 19 21 22 24 27 28 31 32 33 34 35 37 38 41 42 43 44 45 46 47 48 49 51 53 54 55 61 62 63 64 65 66 67 68 69 71 73 74 75 77 79 81 82 83 84 85 86 87 88 89 91 92 93 94 95 96 97 98 99'.split(' ');
const PAISES={'1':'Estados Unidos ou Canadá','7':'Rússia','44':'Reino Unido','62':'Indonésia','63':'Filipinas','84':'Vietnã','91':'Índia','92':'Paquistão','212':'Marrocos','234':'Nigéria','233':'Gana','254':'Quênia','27':'África do Sul','86':'China','880':'Bangladesh','351':'Portugal','34':'Espanha','54':'Argentina','595':'Paraguai','591':'Bolívia','51':'Peru','57':'Colômbia','58':'Venezuela','52':'México'};
const tmo=ms=>{try{return AbortSignal.timeout(ms)}catch(e){return undefined}};
const semNorm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const sinal=(n,t,d)=>({n,t,d}); // n: 'r' vermelho, 'a' amarelo, 'v' verde, 'i' informação
async function dnsTem(dom,tipo){const r=await fetch('https://dns.google/resolve?name='+encodeURIComponent(dom)+'&type='+tipo,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:tmo(8000)});const j=await r.json();return j.Status===0&&(j.Answer||[]).length>0}
async function conferirEmail(txt){const s=[];const e=String(txt||'').trim().toLowerCase();
  const m=e.match(/^([^\s@]+)@([a-z0-9.-]+\.[a-z]{2,})$/);if(!m)return [sinal('r','Este e-mail está escrito errado.','Falta o @ ou o final (.com, .com.br). Confira se copiou certo.')];
  const [,user,dom]=m;const u=semNorm(user),d=semNorm(dom),sld=d.split('.').slice(-3).join('.'),tld=d.split('.').pop();
  const gratis=GRATIS.includes(d);const marcaNoNome=Object.keys(MARCAS).filter(k=>k.length>2&&(u.replace(/[^a-z]/g,'').includes(k)));
  const oficialDe=Object.entries(MARCAS).find(([,ds])=>ds.some(o=>d===o||d.endsWith('.'+o)));
  const marcaNoDom=Object.keys(MARCAS).filter(k=>k.length>2&&d.replace(/[^a-z]/g,'').includes(k));
  if(gratis&&marcaNoNome.length)s.push(sinal('r','Diz ser de empresa, mas é e-mail gratuito.',`O nome fala em "${marcaNoNome[0]}", mas o e-mail é do ${dom}. Banco, governo e loja de verdade não usam Gmail, Hotmail ou parecidos.`));
  else if(gratis)s.push(sinal('i','É um e-mail gratuito, de pessoa comum.','Qualquer um cria um desses em minutos. Se a mensagem diz ser de banco, governo ou loja, é golpe.'));
  if(oficialDe)s.push(sinal('v',`O endereço termina no site oficial (${oficialDe[1][0]}).`,'Mesmo assim, golpista consegue imitar o remetente. Não clique no link: entre pelo app ou digite o site você mesma.'));
  else if(!gratis&&marcaNoDom.length)s.push(sinal('r','Imita o nome de uma empresa conhecida.',`O endereço usa "${marcaNoDom[0]}", mas não é o site oficial. Isso é típico de golpe.`));
  if(/[0-9]/.test(d.split('.')[0])&&!oficialDe)s.push(sinal('a','O endereço tem números misturados.','Golpistas trocam letras por números (como 0 no lugar de o) para parecer verdadeiro.'));
  if((d.match(/-/g)||[]).length>=2)s.push(sinal('a','O endereço tem muitos tracinhos.','Sites oficiais costumam ter nome curto e simples.'));
  if(TLD_RUIM.includes(tld))s.push(sinal('a',`Termina em ".${tld}".`,'Esse final é barato e muito usado em golpes. Empresas brasileiras costumam usar .com.br ou .gov.br.'));
  if(!gratis&&!oficialDe){try{const mx=await dnsTem(sld.split('.').length>2&&sld.endsWith('.br')?sld:d,'MX');
      if(!mx){const a=await dnsTem(d,'A');s.push(a?sinal('a','Este endereço não está pronto para receber e-mail.','Se você responder, a resposta pode não chegar. Empresa de verdade recebe e-mail no próprio endereço.'):sinal('r','Este endereço não existe na internet.','O site do e-mail nem existe. Quem te escreveu disfarçou o endereço ou ele já foi tirado do ar.'))}
      else s.push(sinal('i','O endereço recebe e-mail.','Isso só mostra que ele existe. Não diz se é de confiança.'))}catch(x){}}
  return s}
function conferirNumero(txt){const s=[];let raw=String(txt||'').trim();const mais=raw.startsWith('+')||raw.startsWith('00');let d=raw.replace(/\D/g,'');if(raw.startsWith('00'))d=d.slice(2);
  if(d.length<8)return [sinal('r','Número muito curto.','Confira se copiou o número inteiro, com o DDD.')];
  if(/^0?(800)/.test(d))return [sinal('i','Começa com 0800: ligação grátis de empresa.','Empresas usam 0800. Mas golpista pode mandar você ligar para um 0800 falso. Confira o número no site oficial ou atrás do seu cartão.')];
  if(/^0?(303)/.test(d))return [sinal('a','Começa com 0303: é ligação de venda (telemarketing).','Por regra da Anatel, ligação de venda usa 0303. Você pode bloquear essas ligações no site Não Me Perturbe.')];
  if(/^(4004|4003|4002|3003|4020|4090|4062)/.test(d)&&d.length===8)return [sinal('i','É número de atendimento de empresa (4004, 3003 e parecidos).','Confira se é o mesmo número do site oficial ou do verso do cartão antes de passar qualquer dado.')];
  if(mais&&!d.startsWith('55')){const cod=['880','595','591','351','234','233','254','212'].find(c=>d.startsWith(c))||['91','92','84','62','63','44','86','27','34','54','51','57','58','52'].find(c=>d.startsWith(c))||(d.startsWith('1')?'1':d.startsWith('7')?'7':'');
    s.push(sinal('r',`É um número de fora do Brasil${cod&&PAISES[cod]?` (${PAISES[cod]})`:''}.`,'Muitos golpes por WhatsApp usam números de outros países, com oferta de emprego, curtidas pagas ou investimento. Se você não conhece a pessoa, não responda.'));return s}
  if(d.startsWith('55')&&d.length>=12)d=d.slice(2);d=d.replace(/^0/,'');if(d.length>11&&/^\d{2}(\d{2})/.test(d))d=d.slice(2);
  const ddd=d.slice(0,2),resto=d.slice(2);
  if(d.length<10){s.push(sinal('a','Falta o DDD.','Digite o número com DDD para conferir a região.'));return s}
  if(!DDDS.includes(ddd))s.push(sinal('r',`O DDD ${ddd} não existe no Brasil.`,'Número com DDD que não existe é falso ou foi digitado errado.'));
  else s.push(sinal('i',`DDD ${ddd}: número brasileiro.`,'Número de celular pode ser de qualquer pessoa. Ver o número não diz se ela é de confiança.'));
  if(resto.length===9&&resto[0]!=='9')s.push(sinal('a','Este celular está num formato estranho.','Celular no Brasil começa com 9 depois do DDD.'));
  if(resto.length===8&&/^[2-5]/.test(resto))s.push(sinal('i','É telefone fixo.','Golpistas também ligam de fixo dizendo ser do banco. Desligue e ligue você para o número do cartão.'));
  return s}
function cnpjValido(c){c=String(c).replace(/\D/g,'');if(c.length!==14||/^(\d)\1+$/.test(c))return false;const calc=n=>{let p=n-7,t=0;for(let i=0;i<n;i++){t+=+c[i]*p--;if(p<2)p=9}const r=t%11;return r<2?0:11-r};return calc(12)===+c[12]&&calc(13)===+c[13]}
async function conferirEmpresa(txt){const s=[];const so=String(txt||'').replace(/\D/g,'');
  if(so.length===14||(/^[\d.\-\/\s]+$/.test(String(txt).trim())&&so.length>=11)){
    if(!cnpjValido(so))return {s:[sinal('r','Este CNPJ não existe.','O número está errado ou foi inventado. Empresa de verdade tem CNPJ válido.')]};
    try{const r=await fetch('https://brasilapi.com.br/api/cnpj/v1/'+so,{signal:tmo(12000)});if(r.status===404)return {s:[sinal('r','CNPJ não encontrado na Receita Federal.','Se te passaram esse número como de uma empresa, desconfie.')]};if(!r.ok)throw 0;const j=await r.json();
      const sit=String(j.descricao_situacao_cadastral||'');const ab=j.data_inicio_atividade?new Date(j.data_inicio_atividade+'T12:00'):null;const meses=ab?(Date.now()-ab)/(30*864e5):99;
      s.push(sit==='ATIVA'?sinal('v','A empresa está ativa na Receita Federal.','Isso mostra que ela existe. Não garante que a oferta é verdadeira: golpistas usam nome de empresa real.'):sinal('r',`A empresa está ${sit.toLowerCase()||'irregular'} na Receita Federal.`,'Empresa que não está ativa não deveria estar vendendo nem contratando.'));
      if(meses<6)s.push(sinal('a','A empresa foi aberta há menos de 6 meses.','Muitos golpes usam empresas abertas há pouco tempo. Pesquise reclamações antes de pagar.'));
      return {s,emp:j}}catch(x){return {s:[sinal('i','Não deu para consultar a Receita agora.','Confira sua internet e tente de novo.')]}}}
  return {s:[sinal('i','Pesquise o nome da empresa antes de pagar.','Use os botões abaixo para ver reclamações e se ela é autorizada.')],nome:String(txt).trim()}}
const SEM_TXT={vermelho:['Cuidado: tem cara de golpe','Não responda, não clique em links e não pague nada.'],amarelo:['Atenção: confira antes','Achamos pontos estranhos. Pergunte a alguém de confiança antes de seguir.'],verde:['Não achamos sinais de golpe','Isso não garante que é seguro. Siga os cuidados abaixo.'],'':['Confira com calma','Siga os cuidados abaixo.']};
function confereRes(tipo,v,s,extra){
  const cor=s.some(x=>x.n==='r')?'vermelho':s.some(x=>x.n==='a')?'amarelo':s.some(x=>x.n==='v')?'verde':'';const [t,d]=SEM_TXT[cor];
  const q=encodeURIComponent(`"${v}" golpe`);
  const links=tipo==='empresa'?[ext('https://www.reclameaqui.com.br/busca/?q='+encodeURIComponent(extra?.emp?.nome_fantasia||extra?.emp?.razao_social||v),'Ver reclamações no Reclame Aqui'),ext('https://www.consumidor.gov.br/','Reclamar no Consumidor.gov.br'),ext('https://www.google.com/search?q='+encodeURIComponent(`"${extra?.emp?.razao_social||v}" golpe`),'Pesquisar "golpe" no Google')]
    :[ext('https://www.google.com/search?q='+q,'Pesquisar se outras pessoas caíram')];
  const emp=extra?.emp?`<dl class="kv" style="margin-top:10px"><div class="wide"><dt>Nome na Receita</dt><dd>${esc(extra.emp.razao_social||'-')}</dd></div><div><dt>Nome fantasia</dt><dd>${esc(extra.emp.nome_fantasia||'-')}</dd></div><div><dt>Aberta em</dt><dd>${extra.emp.data_inicio_atividade?esc(new Date(extra.emp.data_inicio_atividade+'T12:00').toLocaleDateString('pt-BR')):'-'}</dd></div><div class="wide"><dt>Cidade</dt><dd>${esc([extra.emp.municipio,extra.emp.uf].filter(Boolean).join(' · ')||'-')}</dd></div></dl>`:'';
  return `<div class="sem-res cf-res cf-${cor||'nada'}" tabindex="-1">${L.semaforo?L.semaforo(cor):''}<div><span class="sem-t">${t}</span><span class="mut">${d}</span></div></div>
<ul class="cf-sinais">${s.map(x=>`<li class="cf-${x.n}"><span class="cf-ponto" aria-hidden="true"></span><span><b>${esc(x.t)}</b><br><span class="mut">${esc(x.d)}</span></span></li>`).join('')}</ul>${emp}
<div class="cf-links">${links.join('')}</div>`}
const CF_ABAS={email:['E-mail','mail','Cole o e-mail que te escreveu','nome@empresa.com.br','email'],numero:['Número','phone','Número de telefone ou WhatsApp','(98) 99999-0000 ou +55...','tel'],empresa:['Empresa','building','CNPJ ou nome da empresa','00.000.000/0000-00 ou nome','text']};
V.confere=()=>{const ab=CF_ABAS[arg]?arg:'email';const [,,lab,ph,tp]=CF_ABAS[ab];
return `<span class="eyebrow">Conferir golpe</span><h1>Isso é <em>golpe?</em></h1><p class="lead">Recebeu mensagem estranha? Confira o e-mail, o número ou a empresa antes de responder.</p>
<div class="seg cf-abas" role="tablist">${Object.entries(CF_ABAS).map(([k,[t,i]])=>`<button role="tab" data-go="confere/${k}" aria-selected="${k===ab}" class="${k===ab?'on':''}">${ic(i)} ${t}</button>`).join('')}</div>
<form id="f-confere" class="card glow cf-form" data-tipo="${ab}"><label for="cf-v">${lab}</label><input id="cf-v" name="v" type="${tp==='email'?'email':'text'}" inputmode="${tp==='tel'?'tel':tp==='email'?'email':'text'}" autocomplete="off" autocapitalize="off" spellcheck="false" required placeholder="${ph}">
<button class="btn" style="margin-top:12px">${ic('search')} Conferir agora</button><p class="mut cf-priv">${ic('lock')} Nada fica salvo. ${ab==='email'?'Só o final do e-mail (depois do @) é consultado na internet.':ab==='numero'?'O número é conferido aqui no celular.':'O CNPJ é consultado na Receita Federal.'}</p></form>
<div id="r-confere" aria-live="polite"></div>
<section class="card cf-sempre"><h2>${ic('shield')} Sempre vale</h2><ul class="steps"><li>Banco, governo e loja nunca pedem senha, código que chegou por SMS ou Pix para "liberar" algo.</li><li>Na dúvida, desligue ou feche a mensagem e procure você mesma o contato oficial.</li><li>Pressa e ameaça ("sua conta vai ser bloqueada hoje") são sinais de golpe.</li><li>Caiu? Ligue para o seu banco na hora e registre ocorrência.</li></ul></section>
<a class="card dados-link" href="#/radar">${ic('radar')}<span><b>Fique por Dentro</b><small>Golpes que estão acontecendo agora</small></span>${ic('chev')}</a>`};
L.conferir={email:conferirEmail,numero:conferirNumero,empresa:conferirEmpresa,cnpjValido};

/* ---------- Fique por Dentro (Radar de golpes) ----------
   Conteúdo do módulo Radar de golpes, verificado pela equipe (revisão de 05/12/2026), no visual da Kunhã.
   Regras: só notícia verificada; sem nomes, lugares, valores ou fotos; toda notícia diz o que fazer. */
const RADAR_REV='05/12/2026';
const RADAR=[
 {d:'02/12/2026',tipo:'golpe',ilu:'r_doente',t:'Dizia estar doente para pedir dinheiro',
  como:'A pessoa conquista a confiança pela internet e, depois de um tempo, diz que está doente e precisa de dinheiro para o tratamento. Os pedidos voltam sempre.',
  prot:['Não mande dinheiro para quem você só conhece pela internet, mesmo com uma história triste.','Converse com alguém de confiança antes de decidir.'],fonte:'Mix Vale, 02/12/2026'},
 {d:'18/11/2026',tipo:'golpe',ilu:'r_rosto',t:'Usou o rosto da namorada para entrar no banco dela',
  como:'Ele usou o reconhecimento facial da namorada para entrar no aplicativo do banco dela e mexer no dinheiro dela.',
  prot:['Não deixe outra pessoa mexer no app do seu banco.','Não faça reconhecimento facial no celular de outra pessoa.','Não passe sua senha.','Se aconteceu, avise o banco e registre ocorrência.'],fonte:'Acessa.com, 18/11/2026'},
 {d:'20/10/2026',tipo:'golpe',ilu:'r_policial',t:'Dizia ser policial e ameaçava quando ela desconfiava',
  como:'Ele dizia ser policial para ganhar confiança. Quando ela começava a desconfiar, ele ameaçava.',
  prot:['Profissão contada pela internet pode ser mentira.','Ameaça é crime: guarde as mensagens e procure a polícia.'],fonte:'Jornal Correio, 20/10/2026'},
 {d:'26/05/2026',tipo:'golpe',ilu:'r_presente',t:'Fingiu ser cantor famoso e cobrou taxa para mandar presente',
  como:'Ele fingia ser um cantor famoso, prometeu mandar um presente, um celular, e cobrou uma taxa para a entrega.',
  prot:['Pessoa famosa não pede dinheiro por mensagem.','Presente que exige taxa para chegar é golpe.'],fonte:'Polícia Civil de Goiás, 26/05/2026'},
 {d:'20/05/2026',tipo:'direito',ilu:'r_lei',t:'Foto íntima publicada sem autorização tem que sair do ar em até 2 horas',
  como:'Depois de avisada, a plataforma tem até duas horas para tirar do ar a foto ou o vídeo íntimo. Quem avisa é a própria vítima ou quem a representa, sem precisar de ordem da Justiça.',
  prot:['Use "Me atacaram na internet" na Kunhã para guardar a prova e criar o pedido para a plataforma.'],go:'agir',fonte:'Decreto nº 12.976/2026'}];
const CONFIRA=[['Projeto Comprova','https://www.projetocomprova.com.br/','Ver checagens e mandar conteúdo suspeito pelo WhatsApp (11) 97045-4984'],['Aos Fatos','https://www.aosfatos.org/','Ver checagens e conversar com a robô Fátima'],['Boatos.org','https://www.boatos.org/','Pesquisar se o boato já foi desmentido'],['Brasil contra Fake','https://www.gov.br/secom/pt-br/fatos/brasil-contra-fake','Ler desmentidos sobre programas e benefícios federais']];
V.radar=()=>`<span class="eyebrow">Fique por Dentro</span><h1>Radar de <em>golpes</em></h1><p class="lead">Fique por dentro dos golpes que estão acontecendo. Em cada notícia, você vê como o golpe funciona e o que fazer para se proteger.</p>
<p class="note">${ic('check')}<span>O que aparece aqui é verificado pela equipe antes de ser publicado. Última revisão: ${RADAR_REV}.</span></p>
<ul class="rd-lista">${RADAR.map(n=>`<li><article class="card rd-not">${L.ilu?L.ilu(n.ilu,'rd-ilu'):''}<div class="rd-topo"><span class="chip ${n.tipo==='direito'?'ok':'bad'}">${n.tipo==='direito'?'Seu direito':'Golpe'}</span><span class="mut">${n.d}</span></div>
<h2>${esc(n.t)}</h2><p>${esc(n.como)}</p><div class="rd-prot"><b>${ic('shield')} ${n.tipo==='direito'?'O que você pode fazer':'Como se proteger'}</b><ul>${n.prot.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>${n.go?`<a class="btn sec" href="#/${n.go}" style="margin-top:10px">Ir para Me atacaram ${ic('arrow')}</a>`:''}</div>
<p class="mut rd-fonte">Fonte: ${esc(n.fonte)}</p></article></li>`).join('')}</ul>
<h2>Antes de acreditar, <em>confira</em></h2><p class="mut">Viu uma notícia, áudio ou corrente e ficou na dúvida? Estes sites mostram se é falso.</p>
<ul class="acts rd-confira">${CONFIRA.map(([n,u,d])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer"><span><b>${esc(n)}</b><small>${esc(d)}</small></span>${ic('ext')}</a></li>`).join('')}</ul>
<a class="card dados-link" href="#/confere">${ic('search')}<span><b>Isso é golpe?</b><small>Confira um e-mail, número ou empresa</small></span>${ic('chev')}</a>`;

/* ---------- Comunidade anônima ----------
   Conversa entre mulheres sobre golpes e situações constrangedoras. Sem cadastro: o apelido é sorteado aqui.
   O apelido e as conversas que ela apoiou ficam no estado da Kunhã (trancado pelo código, se houver). */
const COM_TEMAS={amor:['Golpe do “amor”','heart'],mensagem:['Golpe por mensagem','msgwarn'],constrangida:['Me senti constrangida','eyeoff'],desabafo:['Desabafo','chat'],dicas:['Dicas','sparkles']};
const COM_NOMES=['Girassol','Lua','Orquídea','Jasmim','Estrela','Brisa','Violeta','Aurora','Margarida','Pérola','Hortênsia','Gaivota','Ipê','Acácia','Sereia','Coral','Begônia','Dália','Camélia','Tulipa'];
const comApelido=()=>COM_NOMES[crypto.getRandomValues(new Uint32Array(1))[0]%COM_NOMES.length]+' '+(1+crypto.getRandomValues(new Uint32Array(1))[0]%99);
const comEu=()=>{S.comunidade=S.comunidade||{};if(!S.comunidade.apelido)S.comunidade.apelido=comApelido();S.comunidade.abracei=S.comunidade.abracei||[];return S.comunidade};
let COM={lista:null,erro:'',filtro:'',aberta:''};
const quando=t=>{const m=Math.round((Date.now()-t)/6e4);return m<1?'agora':m<60?`há ${m} min`:m<1440?`há ${Math.round(m/60)} h`:new Date(t).toLocaleDateString('pt-BR')};
const PERIGO=/(me matar|suic[ií]d|tirar minha vida|n[aã]o quero mais viver|vou morrer|ele vai me matar|me bateu|estou em perigo)/i;
async function comApi(b){const r=await fetch('comunidade',b?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b),credentials:'omit',referrerPolicy:'no-referrer'}:{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'});
  const j=await r.json().catch(()=>({}));if(!r.ok){const e=new Error(j.erro||'Não deu certo agora. Tente de novo.');e.srv=!!j.erro;throw e}return j}
async function comCarregar(){try{COM.lista=(await comApi()).conversas||[];COM.erro=''}catch(e){COM.erro=e.srv?e.message:'Não deu para abrir as conversas agora. Confira sua internet.';COM.lista=COM.lista||[]}if(rota==='comunidade'){const y=scrollY;render.foco=false;render();scrollTo(0,y)}}
function comConversa(c){const eu=comEu(),[tn,ti]=COM_TEMAS[c.tema]||COM_TEMAS.desabafo,ab=COM.aberta===c.id,apoiei=eu.abracei.includes(c.id);
  return `<li><article class="card com-c" id="c-${esc(c.id)}"><div class="com-quem"><span class="com-av" aria-hidden="true">${ic('handheart')}</span><span><b>${esc(c.apelido)}</b><small class="mut">${quando(c.em)}</small></span><span class="chip">${ic(ti)} ${esc(tn)}</span></div>
<p class="com-txt">${esc(c.texto).replace(/\n/g,'<br>')}</p>
<div class="com-acoes"><button class="com-b ${apoiei?'on':''}" data-act="com-abraco" data-id="${esc(c.id)}" aria-pressed="${apoiei}">${ic('heart')} Te entendo${c.abracos?` · ${c.abracos}`:''}</button><button class="com-b" data-act="com-abrir" data-id="${esc(c.id)}" aria-expanded="${ab}">${ic('chat')} Responder${c.respostas.length?` · ${c.respostas.length}`:''}</button><button class="com-b com-den" data-act="com-den" data-id="${esc(c.id)}" aria-label="Denunciar esta conversa">${ic('flag')}</button></div>
${ab?`<div class="com-resps">${c.respostas.map(r=>`<div class="com-r"><div class="com-quem"><span class="com-av sm" aria-hidden="true">${ic('handheart')}</span><span><b>${esc(r.apelido)}</b><small class="mut">${quando(r.em)}</small></span><button class="com-b com-den" data-act="com-den" data-id="${esc(c.id)}" data-r="${esc(r.id)}" aria-label="Denunciar esta resposta">${ic('flag')}</button></div><p class="com-txt">${esc(r.texto).replace(/\n/g,'<br>')}</p></div>`).join('')}
<form class="f-com-resp" data-id="${esc(c.id)}"><label for="cr-${esc(c.id)}" class="sr">Sua resposta</label><textarea id="cr-${esc(c.id)}" name="texto" rows="2" maxlength="600" required placeholder="Escreva com carinho…"></textarea><p class="erro" role="alert" hidden></p><button class="btn sec">${ic('chat')} Responder como ${esc(eu.apelido)}</button></form></div>`:''}</article></li>`}
V.comunidade=()=>{const eu=comEu();
  if(!S.comunidade.ok)return `<span class="eyebrow">Comunidade</span><h1>Conversar com <em>outras mulheres</em></h1><p class="lead">Um lugar para contar o que aconteceu, desabafar e ajudar quem passou pela mesma coisa. Ninguém sabe quem você é.</p>
<ul class="list com-regras"><li>${ic('eyeoff')}<span><b>Tudo é anônimo.</b> Não tem cadastro. Você aparece com um apelido sorteado, como <b>${esc(eu.apelido)}</b>.</span></li>
<li>${ic('lock')}<span><b>Não se exponha.</b> Não escreva seu nome, telefone, endereço, @ ou link. A Kunhã bloqueia telefone, e-mail, link e @ para proteger você.</span></li>
<li>${ic('userx')}<span><b>Não exponha ninguém.</b> Não escreva o nome de quem te fez mal. Isso protege você.</span></li>
<li>${ic('handheart')}<span><b>Acolha.</b> Aqui ninguém julga. Quem cai em golpe não tem culpa.</span></li>
<li>${ic('flag')}<span><b>Denuncie o que for ruim.</b> Com 3 denúncias, a mensagem some.</span></li></ul>
<p class="note">${ic('alert')}<span>Isto é uma conversa entre pessoas, não é atendimento. Em perigo, use o <a href="#/sos">Socorro</a> ou ligue 190. Para conversar com quem é preparado: Ligue 180.</span></p>
<button class="btn" data-act="com-entrar">${ic('users')} Entrar na comunidade</button>`;
  if(COM.lista===null&&!COM.carregando){COM.carregando=true;comCarregar().finally(()=>COM.carregando=false)}
  const lista=(COM.lista||[]).filter(c=>!COM.filtro||c.tema===COM.filtro);
  return `<span class="eyebrow">Comunidade anônima</span><h1>Conversar com <em>outras mulheres</em></h1>
<div class="card com-eu"><span class="com-av" aria-hidden="true">${ic('handheart')}</span><span>Você aparece como <b>${esc(eu.apelido)}</b><small class="mut">Ninguém sabe quem você é.</small></span><button class="btn ghost" data-act="com-trocar">Trocar</button></div>
<form id="f-com" class="card glow com-nova"><label for="com-t" style="margin-top:0">Sobre o que você quer falar?</label><div class="com-temas">${Object.entries(COM_TEMAS).map(([k,[t,i]],n)=>`<label class="com-tema"><input type="radio" name="tema" value="${k}" ${n===0?'checked':''}><span>${ic(i)} ${t}</span></label>`).join('')}</div>
<label for="com-t">Conte o que quiser</label><textarea id="com-t" name="texto" rows="4" maxlength="800" required placeholder="Ex.: conheci alguém pela internet e ele começou a pedir dinheiro…"></textarea><p id="com-erro" class="erro" role="alert" hidden></p>
<p class="mut com-aviso">${ic('lock')} Sem nome, telefone, endereço, @ ou link.</p><button class="btn">${ic('chat')} Publicar como ${esc(eu.apelido)}</button></form>
<div id="com-perigo"></div>
<div class="seg com-filtro"><button data-act="com-f" data-f="" class="${!COM.filtro?'on':''}" aria-pressed="${!COM.filtro}">Todas</button>${Object.entries(COM_TEMAS).map(([k,[t]])=>`<button data-act="com-f" data-f="${k}" class="${COM.filtro===k?'on':''}" aria-pressed="${COM.filtro===k}">${t}</button>`).join('')}</div>
${COM.erro?`<div class="card warn">${esc(COM.erro)} <button class="btn sec" data-act="com-recarregar" style="margin-top:10px">Tentar de novo</button></div>`:''}
${COM.lista===null?'<p class="mut">Abrindo as conversas…</p>':lista.length?`<ul class="com-lista">${lista.map(comConversa).join('')}</ul>`:'<div class="card com-vazio"><p class="mut">Ainda não tem conversa aqui. Que tal começar?</p></div>'}
<button class="btn ghost" data-act="com-recarregar">${ic('down')} Ver conversas novas</button>`};
function comPerigo(txt){const el=$('#com-perigo');if(el)el.innerHTML=PERIGO.test(txt)?`<div class="card alert"><b>Você não está sozinha.</b><p class="mut">Se você está em perigo, peça ajuda agora.</p><div class="sos"><a href="#/sos">${ic('siren')} Pedir socorro</a><a href="tel:190">${ic('phone')} Ligar 190</a><a class="alt" href="tel:180">${ic('phone')} Ligar 180</a><a class="alt" href="tel:188">${ic('phone')} CVV 188</a></div></div>`:''}

/* Configurações */
V.config=()=>{const cs=contatosConf();return `<span class="eyebrow">Configurações</span><h1>Configu<wbr>rações</h1>
<a class="card dados-link" href="#/dados">${ic('lock')}<span><b>Seus dados</b><small>O que fica no celular, o que sai e como apagar</small></span>${ic('chev')}</a>
<h2>Guardar neste celular</h2><div class="checks"><label class="opt"><input type="checkbox" id="guardar" ${S.guardar?'checked':''}><span><b>Guardar neste celular</b><br><span class="mut">Deixe desligado se outra pessoa mexe no seu celular. Desligado, tudo some ao fechar.</span></span></label></div>
<h2>Código da Kunhã</h2>${S.pin?`<p class="note">${ic('lock')}<span>Seus dados estão protegidos com o seu código da Kunhã.</span></p>${bioBloco()}<button class="btn sec" data-act="tirarpin">Tirar o código</button>`:`<form id="f-pin" class="card glow" style="margin-top:12px"><label for="np1" style="margin-top:0">Proteger com um código: crie um código de 4 a 12 números, só para a Kunhã</label><input id="np1" name="pin" type="password" inputmode="numeric" minlength="4" maxlength="12" pattern="[0-9]{4,12}" required autocomplete="new-password" aria-describedby="np1-aviso"><p id="np1-aviso" class="mut cod-aviso">Você mesma criou este código. Não use a senha do banco nem a do celular. A Kunhã nunca pede senha ou código de outro app.</p><button class="btn" style="margin-top:12px">${ic('lock')} Ativar código</button><p class="mut" style="font-size:.86rem;margin:10px 0 0">Depois de criar o código, você pode entrar com a digital ou o rosto.</p></form>`}
<h2>Sua conta</h2><p class="mut">Você entrou como <b>${esc(CT.u||'')}</b>.</p><button class="btn sec" data-act="ct-sair">${ic('lock')} Sair da conta</button>
<h2>Apagar tudo</h2><button class="btn sec destr" data-act="tudo">${ic('trash')} Apagar todos os dados agora</button>
<h2>Sair rápido</h2><p class="mut">Toque em Sair rápido, no canto de baixo da tela, ou aperte Esc duas vezes. O que aparece no lugar:</p><div class="seg"><button data-saida="tempo" class="${S.saida==='tempo'?'on':''}" aria-pressed="${S.saida==='tempo'}">Previsão do tempo</button><button data-saida="disfarce" class="${S.saida==='disfarce'?'on':''}" aria-pressed="${S.saida==='disfarce'}">Lista de compras</button></div><p class="mut" style="margin-top:12px;font-size:.86rem">A lista de compras esconde o app. Toque 3 vezes no título da lista para voltar.</p>
${dfPicker()}
<h2>Pessoa de confiança</h2>${cs.length?`<ul class="list">${cs.map(c=>`<li>${ic('users')}<span><b>${esc(c.nome||'Sem nome')}</b><br><span class="mut">${esc(c.tel)}</span></span></li>`).join('')}</ul>`:'<p class="mut">Nenhuma pessoa cadastrada ainda.</p>'}<a class="btn sec" href="#/confianca">${ic('users')} ${cs.length?'Mudar pessoas de confiança':'Escolher pessoa de confiança'}</a><p class="mut" style="font-size:.86rem;margin-top:8px">É a mesma lista do Socorro e do "Avisar que estou bem".</p>
<h2>Demonstração</h2><p class="mut">Cria um registro de mentira, para mostrar o app a alguém.</p><button class="btn ghost" data-act="demo">Carregar caso fictício para demonstração</button>
<details class="mais"><summary>Ver mais</summary>
<h3>Instalar o app</h3>${ehInstalado()?`<p class="mut">A Kunhã já está na tela do seu celular.</p>`:`<button class="btn" data-act="instalar">${ic('plus')} Colocar na tela do celular</button>`}<p class="mut">Depois do primeiro acesso, funciona sem internet.</p>
<h3>Sobre</h3><p class="mut">Projeto independente, sem vínculo com órgãos públicos. Não substitui orientação jurídica. Base legal citada: Decreto nº 12.976/2026, Lei nº 15.409/2026, Lei Maria da Penha e Código Penal. Inspirado em guias de segurança digital da Chayn, PEN America e Coalition Against Stalkerware, com texto próprio.</p></details>`};

/* ---------- relógios ---------- */
function tick(){
  if(rota==='caso'){const c=caso(),el=$('#clock');if(c&&c.enviado&&el){
    const tot=L.TIPOS[c.tipo].h*36e5,r=c.enviado+tot-Date.now(),rel=$('#rel'),segs=$$('#segs i'),p=n=>String(n).padStart(2,'0');
    if(c.status==='conteúdo removido'){el.textContent='Resolvido';el.setAttribute('aria-label','Resolvido: o site apagou');rel?.classList.add('done');$('#msg').textContent='O site apagou. Guarde a pasta com suas provas mesmo assim.';$('#proximos').hidden=true}
    else{const s=Math.abs(Math.floor(r/1000)),hh=Math.floor(s/3600),mm=Math.floor(s/60)%60,ss=s%60;
      el.innerHTML=(r<0?'+':'')+p(hh)+':'+p(mm)+'<small>:'+p(ss)+'</small>';
      el.setAttribute('aria-label',(r<0?'O tempo acabou há ':'Faltam ')+hh+' hora(s) e '+mm+' minuto(s)');
      rel?.classList.toggle('late',r<0);
      const on=Math.min(24,Math.floor((1-Math.max(0,r)/tot)*24));segs.forEach((x,i)=>{x.className=i<on?'on':i===on&&r>0?'now':''});
      $('#msg').textContent=r<0?'O prazo de referência acabou. Veja o que fazer agora.':'é o que falta do prazo de referência para a plataforma responder';$('#proximos').hidden=!(r<0||c.status)}}}
  if(checkin){const r=checkin.fim-Date.now(),el=$('#ck-clock');
    if(el){const s=Math.max(0,Math.floor(r/1000));el.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
    if(r<=0&&!checkin.disparado){checkin.disparado=true;alertaCheckin()}}
}
setInterval(tick,1000);
function alertaCheckin(){
  navigator.vibrate?.([400,200,400,200,800]);document.dispatchEvent(new CustomEvent('lumina:alert'));
  try{if(Notification.permission==='granted')navigator.serviceWorker?.ready.then(r=>r.showNotification('Kunhã',{body:'Está tudo bem? Avise que você está bem.',icon:'icons/icon-192.png',tag:'checkin',requireInteraction:true}))}catch(e){}
  if(rota!=='encontro')ir('encontro');setTimeout(()=>{const ck=$('#ck');if(ck)ck.innerHTML=`<h3 style="color:var(--acc)">Está tudo bem?</h3><p>O tempo para avisar que está bem acabou.</p><div class="row"><button class="btn" data-act="ck-ok">${ic('check')} Estou bem</button><button class="btn danger" data-act="ck-alerta">Pedir socorro</button></div><div class="sos"><a href="tel:190">${ic('phone')} Ligar 190</a></div>`},100);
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
  menor:()=>{F.perguntaIdade=false;location.hash='#/menor'},
  maior:()=>{F.perguntaIdade=false;F.adulta=true;passo=3;render();scrollTo(0,0)},
  'idade-voltar':()=>{F.perguntaIdade=false;render()},
  ditar:b=>ditar(b),
  'vq-ant':()=>{vq=Math.max(0,vq-1);render()},
  'vq-fim':()=>{vq=L.SINAIS.length;render()},
  'vq-reini':async()=>{S.vig.r={};vq=0;await salvar();render()},
  'vi-ant':()=>{vi=Math.max(0,vi-1);render()},
  'vi-pular':async()=>{const so=S.vig.so||detectarSO();const x=vigLista(so)[vi];if(x&&!S.vig.itens[x.t])S.vig.itens[x.t]='pulado';await salvar();const l=vigLista(so);let n=l.findIndex((y,i)=>i>vi&&!S.vig.itens[y.t]);vi=n<0?l.length:n;render();scrollTo(0,0)},
  'vi-ir':b=>{vi=+b.dataset.i;render();scrollTo(0,0)},
  'df-dica-fechar':()=>{try{localStorage.setItem('lumina.dica-disfarce','1')}catch(e){}render.foco=false;render()},
  'df-ver':()=>{try{localStorage.setItem('lumina.dica-disfarce','1')}catch(e){}ir('config');setTimeout(()=>{const h=$('#df-sec');if(h){h.scrollIntoView({block:'start'});h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}},80)},
  'vig-continuar':()=>{vi=null;ir('vigilancia/varredura')},
  'vig-auto':async()=>{if(NAT){ir('vigilancia/verificando');return}S.vig.so=S.vig.so||detectarSO();await salvar();ir('vigilancia/comecar');scrollTo(0,0)},
  'vig-comecar':async()=>{S.vig.auto=S.vig.auto||Date.now();await salvar();vi=null;ir('vigilancia/varredura');scrollTo(0,0)},
  'nat-abrir':b=>{if(!NAT)return toast('Isso só funciona no app para Android.');NAT.abrir(b.dataset.k,b.dataset.pkg||'')},
  'nat-remover':b=>{const a=b.closest('.achado')?.querySelector('.aviso-rem');if(a){a.hidden=false;a.querySelector('b').setAttribute('tabindex','-1');a.querySelector('b').focus()}},
  'vig-conta':async b=>{(S.vig.contas=S.vig.contas||{})[b.dataset.c]='feito';await salvar();const y=scrollY;render.foco=false;render();scrollTo(0,y);toast('Anotado. Muito bem.')},
  'vi-reini':()=>{vi=0;render()},
  'proc-demo':()=>{const el=$('#r-proc');if(el)el.innerHTML=procHTML(PROC_DEMO,{fmt:'0801234-56.2024.8.10.0001 (fictício)',alias:'tjma'},true)},
  secao:b=>{const h=document.getElementById(b.dataset.sec);if(h){h.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('a-motion')?'auto':'smooth',block:'start'});h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}},
  rascunho:async()=>{const f=$('#f-agir');if(f)Object.assign(F,Object.fromEntries(new FormData(f)));if(!String(F.relato||'').trim()){const er=$('#f-erro');if(er){er.textContent='Escreva pelo menos o que aconteceu para salvar o rascunho.';er.hidden=false;er.focus()}return}
    const id=Date.now();const {perguntaIdade,adulta,...dados}=F;S.casos.unshift({...dados,id,criado:id,registros:[],rascunho:true});F={};passo=1;await salvar();ir('caso/'+id)},
  copiar:b=>copiar($('#texto').textContent,b),
  partilhar:async()=>{const t=$('#texto').textContent;if(navigator.share){try{await navigator.share({title:'Notificação',text:t})}catch(e){}}else copiar(t)},
  pular:async()=>{const c=caso();c.enviado=Date.now()-L.TIPOS[c.tipo].h*36e5-60000;c.simulado=true;delete c.status;await salvar();render()},
  verdossie:async()=>{const p=$('#dtexto');p.textContent=await dossie(caso());p.hidden=false;p.scrollIntoView({behavior:'smooth'})},
  dossie:async b=>{const m=$('#dos-msg'),t0=b.innerHTML;b.disabled=true;b.textContent='Montando o PDF…';try{const blob=await dossiePDF(caso());const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([blob],{type:'application/pdf'}));a.download=pdfNome();document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);if(m)m.textContent='Pronto: o PDF foi baixado. Procure em Downloads ou Arquivos.'}catch(e){console.warn(e);if(m)m.textContent='Não deu para montar o PDF agora. Tente de novo.'}b.disabled=false;b.innerHTML=t0},
  'dos-share':async b=>{const m=$('#dos-msg');b.disabled=true;try{const f=new File([await dossiePDF(caso())],pdfNome(),{type:'application/pdf'});if(navigator.canShare?.({files:[f]}))await navigator.share({files:[f],title:'Pasta de provas'});else if(m)m.textContent='Este celular não deixa enviar direto. Use "Baixar a pasta em PDF".'}catch(e){if(e?.name!=='AbortError'&&m)m.textContent='Não deu para enviar agora.'}b.disabled=false},
  imprimir:async()=>{const p=$('#dtexto');p.textContent=await dossie(caso());p.hidden=false;print()},
  apagar:b=>confirma(b,async()=>{S.casos=S.casos.filter(x=>x!==caso());await salvar();ir('casos')}),
  tudo:b=>confirma(b,()=>{S=structuredClone(BASE);KEY=null;bioTirar();if(window.kunhaZerar)return window.kunhaZerar();try{localStorage.removeItem('lumina');localStorage.removeItem('lumina.enc')}catch(e){}toast('Tudo apagado deste celular.');ir('inicio')}),
  semdados:()=>{locked=false;S=structuredClone(BASE);render()},
  esqueci:b=>confirma(b,()=>{localStorage.removeItem('lumina.enc');bioTirar();locked=false;S=structuredClone(BASE);render()}),
  'bio-entrar':async b=>{b.disabled=true;try{await bioEntrar();render.foco=true;render()}catch(e){b.disabled=false;const er=$('#bio-erro');if(er)er.hidden=false}},
  'bio-ativar':b=>{const f=$('#bio-form');if(f){f.hidden=false;$('#bio-pin')?.focus()}},
  'bio-tirar':()=>{bioTirar();toast('A digital não abre mais a Kunhã. O código continua valendo.');render()},
  'com-entrar':async()=>{comEu().ok=true;await salvar();render();scrollTo(0,0)},
  'com-trocar':async()=>{comEu().apelido=comApelido();await salvar();render.foco=false;const y=scrollY;render();scrollTo(0,y);toast('Agora você aparece como '+S.comunidade.apelido)},
  'com-f':b=>{COM.filtro=b.dataset.f||'';const y=scrollY;render.foco=false;render();scrollTo(0,y)},
  'com-recarregar':b=>{b.disabled=true;comCarregar()},
  'com-abrir':b=>{COM.aberta=COM.aberta===b.dataset.id?'':b.dataset.id;const y=scrollY;render.foco=false;render();scrollTo(0,y);if(COM.aberta)$('#cr-'+COM.aberta)?.focus({preventScroll:true})},
  'com-abraco':async b=>{const eu=comEu(),id=b.dataset.id;if(eu.abracei.includes(id))return;eu.abracei.push(id);await salvar();try{const j=await comApi({acao:'abraco',id});const i=COM.lista.findIndex(c=>c.id===id);if(i>=0&&j.conversa)COM.lista[i]=j.conversa}catch(e){}const y=scrollY;render.foco=false;render();scrollTo(0,y)},
  'com-den':async b=>{if(!b.dataset.ok){b.dataset.ok=1;b.classList.add('confirmar');b.innerHTML=ic('flag')+' Denunciar? Toque de novo';return}
    try{const j=await comApi({acao:'denunciar',id:b.dataset.id,resposta:b.dataset.r||''});const i=COM.lista.findIndex(c=>c.id===b.dataset.id);if(i>=0){if(j.conversa)COM.lista[i]=j.conversa;else COM.lista.splice(i,1)}toast('Obrigada. A denúncia foi registrada.')}catch(e){toast(e.message)}const y=scrollY;render.foco=false;render();scrollTo(0,y)},
  tirarpin:async()=>{bioTirar();S.pin=false;KEY=null;await salvar();toast('Código tirado');render()},
  instalar:async()=>{if(deferredInstall){const ev=deferredInstall;deferredInstall=null;try{ev.prompt();const r=await ev.userChoice;if(r&&r.outcome==='accepted'){toast('Pronto! A Kunhã está na tela do seu celular.',3500);try{localStorage.setItem('lumina.instalado','1')}catch(e){}}}catch(e){ir('instalar');return}render();return}ir('instalar');scrollTo(0,0)},
  'inst-fechar':()=>{try{localStorage.setItem('lumina.dica-instalar',String(Date.now()))}catch(e){}render()},
  'inst-copiar':b=>copiar(location.origin+location.pathname,b),
  'df-link':b=>copiar(b.dataset.l,b),
  'ck-ok':()=>{checkin=null;toast('Que bom que você está bem.');render()},
  'ck-alerta':()=>{ir('sos');if(contatosConf().length)setTimeout(()=>L.sos.disparar(),200)},
  'golpes-reset':async()=>{S.golpes={};await salvar();render()},
  'vig-caso':()=>{F={arquivos:[],tipo:'perseguicao',risco:false,plataforma:'Celular / contas',link:'Aparelho próprio',relato:'Achei sinais de que meu celular está sendo vigiado: '+textoAchados().join('; ')+'.'};passo=3;ir('agir')}
};
/* Falar em vez de digitar (ditado do navegador, pt-BR) */
function ditar(b){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;const alvo=$('#'+b.dataset.alvo);if(!SR||!alvo)return;
  if(ditar.rec){ditar.rec.stop();return}
  const r=new SR();r.lang='pt-BR';r.interimResults=true;r.continuous=true;const base=alvo.value.trim();
  r.onresult=e=>{let t='';for(let i=0;i<e.results.length;i++)t+=e.results[i][0].transcript;alvo.value=(base?base+' ':'')+t.trim()};
  r.onend=()=>{ditar.rec=null;b.classList.remove('on');b.setAttribute('aria-pressed','false');b.querySelector('span').textContent='Falar'};
  r.onerror=e=>toast(e.error==='not-allowed'?'Permita o uso do microfone para falar.':'Não consegui ouvir. Tente de novo.');
  try{r.start();ditar.rec=r;b.classList.add('on');b.setAttribute('aria-pressed','true');b.querySelector('span').textContent='Parar';toast('Pode falar. Toque em Parar quando terminar.')}catch(x){}
}
function confirma(b,fn){if(b.dataset.ok){fn()}else{b.dataset.ok=1;b.textContent='Toque de novo para confirmar. Não dá para desfazer.'}}

document.addEventListener('click',async e=>{
  const b=e.target.closest('button,[data-go]');if(!b)return;const d=b.dataset;
  if(b.id==='sair')return sair();
  if(b.id==='tema')return tema();
  if('ouvir' in d)return L.lerPagina?.(b);
  if(d.go){e.preventDefault();if(d.go==='agir'){passo=1;F={arquivos:[]}}return ir(d.go)}
  if(d.act&&A[d.act])return A[d.act](b);
  if(d.risco!==undefined){F.risco=d.risco==='1';passo=2;return render()}
  if(d.st){const c=caso();c.status=d.st;await salvar();return render()}
  if(d.sinal!==undefined){S.vig.r[d.sinal]=d.v;await salvar();vq=+d.sinal+1;render();scrollTo(0,0);return}
  if(d.item){S.vig.itens[d.item]=d.v;S.vig.ultimo=Date.now();await salvar();{const l=vigLista(S.vig.so||detectarSO());const n=l.findIndex((y,i)=>i>vi&&!S.vig.itens[y.t]);vi=n<0?l.length:n}render();scrollTo(0,0);toast(d.v==='ok'?'Marcado: está tudo certo':'Anotado: algo estranho');return}
  if(d.so){S.vig.so=d.so;vi=null;await salvar();render.foco=false;return render()}
  if(d.saida){S.saida=d.saida;await salvar();render.foco=false;return render()}
  if(d.lq){LQ[d.lq]=+d.v;const y=scrollY;render.foco=false;render();scrollTo(0,y);$('.ap-res')?.scrollIntoView({block:'nearest'});return}
  if(d.aso){soAula=d.aso;const y=scrollY;render.foco=false;render();scrollTo(0,y);return}
  if(d.df&&DF[d.df]){const c=dfCfg(),n=d.df;c.n=n;if(n!=='kunha'){if(c.abrir===undefined)c.abrir=true;if(!c.cod){c.cod=String(1000+Math.floor(Math.random()*9000));dfMostrarCod=true}}dfGravar(c);try{localStorage.setItem('lumina.dica-disfarce','1')}catch(e){}
    dfAplicarHead(n==='kunha'?'':n);if(NAT){NAT.setIcon(n);toast('Pronto. O ícone muda em alguns segundos.')}else toast(n==='kunha'?'Pronto. O app voltou ao normal.':'Pronto. Agora instale de novo.');
    const y=scrollY;render.foco=false;render();scrollTo(0,y);return}
  if(d.golpe!==undefined){S.golpes[d.golpe]=+d.v;await salvar();const y=scrollY;render.foco=false;render();scrollTo(0,y);return}
  if(d.ck){checkin={fim:Date.now()+(+d.ck)*6e4};try{if('Notification' in window&&Notification.permission==='default')await Notification.requestPermission()}catch(x){}toast('Combinado. Avise quando estiver bem.');render.foco=false;return render()}
});
document.addEventListener('change',async e=>{const t=e.target;
  if(t.id==='guardar'){S.guardar=t.checked;if(!t.checked){S.pin=false;KEY=null;bioTirar()}await salvar();toast(t.checked?'Seus dados vão ficar guardados neste celular.':'Nada será guardado.');render.foco=false;render()}
  if(t.id==='df-abrir'){const c=dfCfg();c.abrir=t.checked;dfGravar(c);toast(t.checked?'Vai abrir disfarçado.':'Vai abrir direto.')}
  if(t.dataset.ck2!==undefined){const i=+t.dataset.ck2;S.check=t.checked?[...new Set([...S.check,i])]:S.check.filter(x=>x!==i);await salvar();const y=scrollY;render.foco=false;render();scrollTo(0,y)}
  if(t.name==='tipo'&&L.TIPOS[t.value]){const ks=[...document.querySelectorAll('input[name=tipo]:checked')].map(x=>x.value);F.tipos=ks;F.tipo=ks.length?principal(ks):undefined;const bx=$('#prazo-box');if(bx)bx.outerHTML=prazoBox(L.TIPOS[F.tipo],ks.length>1);const er=$('#f-erro');if(er)er.hidden=true}
  if(t.id==='dos-f'){const c=caso();if(c){const l=(DOS_EXTRA[c.id]=DOS_EXTRA[c.id]||[]);for(const f of t.files){const h=await sha(await f.arrayBuffer());if(!l.some(x=>x.hash===h))l.push({file:f,hash:h})}const el=$('#dos-lista');if(el)el.innerHTML=dosFotosHTML(c)}}
  if(t.id==='arq'){for(const f of t.files){const h=await sha(await f.arrayBuffer());FOTOS_MEM.set(h,f);F.arquivos.push({nome:f.name,tamanho:f.size,hash:h,mod:f.lastModified||undefined})}const l=$('#lista');if(l)l.innerHTML=listaArq(F.arquivos)}
});
document.addEventListener('submit',async e=>{e.preventDefault();const f=e.target,v=Object.fromEntries(new FormData(f)),btn=e.submitter;
  if(f.classList.contains('f-com-resp')){const er=f.querySelector('.erro'),id=f.dataset.id;if(btn)btn.disabled=true;try{const j=await comApi({acao:'responder',id,texto:v.texto,apelido:comEu().apelido});const i=COM.lista.findIndex(c=>c.id===id);if(i>=0&&j.conversa)COM.lista[i]=j.conversa;comPerigo(v.texto);const y=scrollY;render.foco=false;render();scrollTo(0,y)}catch(x){er.textContent=x.message;er.hidden=false;if(btn)btn.disabled=false}return}
  const res=(id,h)=>{const el=$('#'+id);if(el)el.innerHTML=h};
  switch(f.id){
  case 'bio-form':{const er=$('#bio-pin-erro');try{const o=JSON.parse(localStorage.getItem('lumina.enc'));await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(o.i)},await derive(v.pin,unb64(o.s)),unb64(o.c))}catch(x){if(er)er.hidden=false;break}
    try{await bioAtivar(v.pin);toast('Pronto. Agora a Kunhã abre com a sua digital ou o seu rosto.');render()}catch(x){if(er){er.textContent=x?.name==='NotAllowedError'?'Você cancelou ou o celular não reconheceu. Tente de novo.':'Este celular não deixou usar a digital aqui.';er.hidden=false}}break}
  case 'f-conta':await ctEnviar(f,v,btn);break;
  case 'f-unlock':try{await desbloquear(v.pin);render()}catch(x){$('#pin-erro').hidden=false;$('#pin').value=''}break;
  case 'f-agir':{const falta=[...f.querySelectorAll('[required]')].find(x=>!x.value.trim());const er=$('#f-erro');
    if(passo===2){const ks=new FormData(f).getAll('tipo').filter(k=>L.TIPOS[k]);v.tipos=ks;v.tipo=ks.length?principal(ks):''}
    if(passo===2&&!v.tipo){er.textContent='Marque pelo menos uma opção.';er.hidden=false;er.focus();break}
    if(falta){er.textContent='Falta preencher: '+(falta.dataset.nome||falta.labels?.[0]?.innerText||'campo')+(passo===3&&(falta.name==='plataforma'||falta.name==='link')?'. Sem isso a plataforma não acha o conteúdo para apagar. Se ainda não sabe, toque em "Salvar como rascunho".':'');er.hidden=false;falta.focus();er.scrollIntoView({block:'center'});break}}
    Object.assign(F,v);if(passo===2&&tiposDe(F).includes('intimo')&&!F.adulta){F.perguntaIdade=true;render();scrollTo(0,0);break}
    if(passo<4){passo++;render();scrollTo(0,0)}else{const id=Date.now();const {perguntaIdade,adulta,...dados}=F;S.casos.unshift({...dados,id,criado:id,registros:[]});F={};passo=1;await salvar();ir('caso/'+id)}break;
  case 'f-completar':{const er=$('#c-erro'),falta=[...f.querySelectorAll('[required]')].find(x=>!x.value.trim());
    if(falta){er.textContent='Falta preencher: '+falta.dataset.nome;er.hidden=false;falta.focus();break}
    const c=caso();for(const [k,x] of Object.entries(v))c[k]=String(x).trim();delete c.rascunho;await salvar();render();break}
  case 'f-envio':{const c=caso();c.enviado=new Date(v.env).getTime();c.protocolo=v.prot;delete c.simulado;await salvar();render();break}
  case 'f-reg':{const c=caso();(c.registros=c.registros||[]).push({data:new Date(v.data).getTime(),desc:v.desc,link:v.link});c.registros.sort((a,b)=>a.data-b.data);await salvar();render.foco=false;render();break}
  case 'f-consent':consent=true;render();scrollTo(0,0);break;
  case 'f-pessoa':{const nome=(v.n||'').replace(/\s+/g,' ').trim();if(nome.split(' ').filter(x=>x.length>1).length<2){res('r-pessoa','<div class="card alert" style="margin-top:12px">Escreva o nome e o sobrenome dele.</div>');break}
    res('r-pessoa','<p class="mut" style="margin-top:12px">Consultando…</p>');if(btn)btn.disabled=true;
    const j=await L.consultaNome(nome,v.uf||'');
    if(btn)btn.disabled=false;res('r-pessoa',L.pessoaHTML(j,nome,v.uf||''));break}
  case 'f-proc':{const p=cnjParse(v.np);if(p.erro){res('r-proc',`<div class="card alert" style="margin-top:12px">${esc(p.erro)}</div>`);break}
    res('r-proc',`<p class="mut" style="margin-top:12px">Consultando ${esc(p.nome)}…</p>`);
    try{const j=await datajud(p);res('r-proc',procHTML(j,p))}catch(x){
      const site=p.alias.startsWith('tj')?`https://www.${p.alias}.jus.br`:p.alias.startsWith('trf')?`https://www.${p.alias}.jus.br`:p.alias.startsWith('trt')?`https://www.${p.alias}.jus.br`:'https://www.cnj.jus.br';
      res('r-proc',`<div class="card warn" style="margin-top:12px"><b>${x.message==='SEM_PROXY'?'A consulta automática não está disponível agora.':'A Justiça não respondeu agora.'}</b><p class="mut">Número válido: <b>${esc(p.fmt)}</b> · ${esc(p.nome)} (${esc(p.alias.toUpperCase())}). ${'Tente de novo mais tarde.'} Enquanto isso, consulte direto no site do tribunal.</p>${ext(site,'Abrir site do '+p.alias.toUpperCase())}</div>`)}
    break}
  case 'f-nome':{const n=v.nm.trim(),q=enc(n),qq=enc('"'+n+'"'),tj=L.tjDaUF(v.uf);
    res('r-nome',`<ul class="index" style="margin-top:22px">
    ${[['Tribunal de Justiça · '+v.uf,`https://www.${tj}.jus.br`,'Consulta processual pública do estado (procure "Consulta processual" no site).'],
       ['Escavador',`https://www.escavador.com/busca?q=${qq}`,'Junta processos e jornais oficiais.'],
       ['Jusbrasil',`https://www.jusbrasil.com.br/busca?q=${qq}`,'Processos e jornais oficiais.'],
       ['Mandados de prisão','https://portalbnmp.cnj.jus.br/#/pesquisa-peca','Pesquise pelo nome completo.'],
       ['Portal da Transparência',`https://portaldatransparencia.gov.br/busca?termo=${q}`,'Ele diz que trabalha para o governo federal? Confira aqui.'],
       ['Proclamas de casamento',`https://www.google.com/search?q=${qq}+proclamas`,'Editais de casamento publicados por cartórios e diários.'],
       ['Notícias',`https://www.google.com/search?tbm=nws&q=${qq}`,'Reportagens que citam o nome.']]
     .map(([t,u,d],i)=>`<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer"><span class="n">${String(i+1).padStart(2,'0')}</span><span><b>${esc(t)}</b><small>${esc(d)}</small></span>${ic('ext')}</a></li>`).join('')}</ul>
    <p class="mut" style="margin-top:10px">Nome igual não é a mesma pessoa. Confira data de nascimento, cidade e nome da mãe antes de qualquer conclusão.</p>`);break}
  case 'f-com':{const er=$('#com-erro');er.hidden=true;if(btn)btn.disabled=true;try{const j=await comApi({acao:'publicar',tema:v.tema,texto:v.texto,apelido:comEu().apelido});(COM.lista=COM.lista||[]).unshift(j.conversa);COM.filtro='';render.foco=false;render();comPerigo(v.texto);toast('Publicado. Obrigada por dividir.')}catch(x){er.textContent=x.message;er.hidden=false;if(btn)btn.disabled=false}break}
  case 'f-confere':{const tipo=f.dataset.tipo,val=(v.v||'').trim();if(!val)break;res('r-confere','<p class="mut" style="margin-top:12px">Conferindo…</p>');if(btn)btn.disabled=true;
    let s,extra=null;try{if(tipo==='empresa'){extra=await L.conferir.empresa(val);s=extra.s}else s=await L.conferir[tipo](val)}catch(x){s=[{n:'i',t:'Não deu para conferir agora.',d:'Tente de novo em instantes.'}]}
    if(btn)btn.disabled=false;res('r-confere',confereRes(tipo,val,s,extra));const rr=$('#r-confere .cf-res');if(rr){rr.scrollIntoView({behavior:'smooth',block:'start'});rr.focus({preventScroll:true})}break}
  case 'f-cnpj':{const c=v.cn.replace(/\D/g,'');if(c.length!==14){res('r-cnpj','<div class="card alert" style="margin-top:12px">O CNPJ tem 14 dígitos.</div>');break}
    res('r-cnpj','<p class="mut" style="margin-top:12px">Consultando a Receita Federal…</p>');
    try{const r=await fetch('https://brasilapi.com.br/api/cnpj/v1/'+c);if(r.status===404){res('r-cnpj','<div class="card alert" style="margin-top:12px"><b>CNPJ não encontrado na Receita.</b> Se ele te passou esse número, desconfie.</div>');break}if(!r.ok)throw 0;const j=await r.json();
      const alvo=(v.cs||'').trim().toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g,'');const socios=j.qsa||[];
      const bate=alvo?socios.filter(s=>{const n=(s.nome_socio||'').toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g,'');return alvo.split(/\s+/).filter(w=>w.length>2).every(w=>n.includes(w))}):[];
      res('r-cnpj',`<article class="rec" style="margin-top:12px"><div class="rh"><span>Receita Federal · via BrasilAPI</span><span class="chip live">Dados oficiais</span></div><div class="rb"><h3>${esc(j.razao_social)}</h3><span class="chip ${j.descricao_situacao_cadastral==='ATIVA'?'ok':'bad'} pst">${esc(j.descricao_situacao_cadastral)}</span><dl class="kv"><div><dt>Nome fantasia</dt><dd>${esc(j.nome_fantasia||'-')}</dd></div><div><dt>Abertura</dt><dd>${esc(j.data_inicio_atividade?new Date(j.data_inicio_atividade+'T12:00').toLocaleDateString('pt-BR'):'-')}</dd></div><div class="wide"><dt>Atividade</dt><dd>${esc(j.cnae_fiscal_descricao||'-')}</dd></div><div><dt>Cidade</dt><dd>${esc(j.municipio)}/${esc(j.uf)}</dd></div><div><dt>Porte</dt><dd>${esc(j.porte||'-')}</dd></div></dl>
      <span class="label" style="margin:16px 0 0">Quadro de sócios</span>${socios.length?`<ul class="list">${socios.map(s=>`<li>${bate.includes(s)?`<span class="st ok" role="img" aria-label="nome confere">${ic('check')}</span>`:'<span class="st" aria-hidden="true"></span>'} <span><b>${esc(s.nome_socio)}</b><br><span class="mut">${esc(s.qualificacao_socio||'')}</span></span></li>`).join('')}</ul>`:'<p class="mut">Sem sócios listados (empresa individual ou MEI).</p>'}
      ${alvo?`<div class="res"><b>${bate.length?'O nome informado aparece no quadro de sócios.':'O nome informado NÃO aparece no quadro de sócios.'}</b> ${bate.length?'':'MEI e empresário individual podem não listar sócios.'}</div>`:''}</div></article>`)}
    catch(x){res('r-cnpj','<div class="card warn" style="margin-top:12px">Não foi possível consultar agora. Verifique sua internet. Alternativa oficial: site da Receita Federal (Comprovante de Inscrição do CNPJ).</div>')}break}
  case 'f-cpf':res('r-cpf',cpfValido(v.cp)?'<div class="res" style="border-color:var(--ok)"><b>Este número de CPF existe.</b> <span class="mut">Isso não mostra de quem é, nem que a pessoa é de confiança.</span></div>':'<div class="res" style="border-color:var(--acc)"><b>Este CPF não existe.</b> <span class="mut">Se foi ele quem passou, desconfie.</span></div>');break;
  case 'f-ddd':{let d=v.dd.replace(/\D/g,'');if(d.startsWith('55')&&d.length>11)d=d.slice(2);d=d.replace(/^0/,'').slice(0,2);if(d.length<2){res('r-ddd','<p class="mut">Digite ao menos o DDD.</p>');break}
    try{const r=await fetch('https://brasilapi.com.br/api/ddd/v1/'+d);if(!r.ok)throw r.status;const j=await r.json();res('r-ddd',`<div class="res"><b>DDD ${esc(d)}: ${esc(j.state)}</b><br><span class="mut">${esc((j.cities||[]).slice(0,8).map(c=>c[0]+c.slice(1).toLowerCase()).join(', '))}${(j.cities||[]).length>8?' e outras':''}</span><br><span class="mut">Números podem ser portados entre operadoras, mas o DDD indica a região de origem.</span></div>`)}
    catch(x){res('r-ddd',x===404?'<div class="res" style="border-color:var(--acc)"><b>DDD inexistente.</b></div>':'<p class="mut">Não foi possível consultar agora.</p>')}break}
  case 'f-plano':{const via=btn?.value||'wa';const loc=v.loc?await posicao():'';const txt=`Meu plano de encontro (Kunhã):\nCom: ${v.pc||'-'}\nOnde: ${v.pl||'-'}\nQuando: ${v.ph?dt(v.ph):'-'}${loc?'\nMinha localização agora: '+loc:''}\nSe eu não der notícia, me ligue. Se eu disser a palavra combinada, chame ajuda.`;if(v.ct&&!contatosConf().length)L.sos?.add({nome:'Pessoa de confiança',tel:v.ct});enviarMsg(txt,via,v.ct);break}
  case 'f-dfcod':if(!/^\d{4,8}$/.test(v.cod)){toast('Use de 4 a 8 números.');break}{const c=dfCfg();c.cod=v.cod;dfGravar(c);dfMostrarCod=false;toast('Código salvo.');render.foco=false;render()}break;
  case 'f-dfcid':{const c=dfCfg();c.cidade=(v.cidade||'').trim().slice(0,40);dfGravar(c);toast('Cidade salva.')}break;
  case 'f-pin':if(!/^\d{4,12}$/.test(v.pin)){toast('Use de 4 a 12 números.');break}await definirPin(v.pin);toast('Código ativado. Seus dados estão protegidos.');render();break;
  }
});

/* saída rápida e tema */
function sair(){
  checkin=null;F={};
  // disfarce ativo: volta para a tela da frente e tranca de novo
  if(dfNome()&&L.front){S=structuredClone(BASE);KEY=null;try{if(localStorage.getItem('lumina.enc'))locked=true;else{const x=localStorage.getItem('lumina');if(x)S=Object.assign(structuredClone(BASE),JSON.parse(x))}}catch(e){}
    try{speechSynthesis.cancel()}catch(e){}history.replaceState(null,'',location.pathname+location.search+'#/inicio');render.foco=false;render();L.front.mostrar();return}
  if(S.saida==='disfarce'){$('#disfarce').hidden=false;document.title='Lista de compras';speechSynthesis?.cancel();return}
  S=structuredClone(BASE);KEY=null;speechSynthesis?.cancel();
  $('#app').innerHTML='';
  if(NAT){document.body.classList.add('saindo');NAT.quickExit();return}
  location.replace('https://www.google.com/search?q=previs%C3%A3o+do+tempo');
}
L.sair=sair;L.render=()=>{render.foco=true;render()};L.desbloquear=async p=>{await desbloquear(p)};L.pinAtivo=()=>{try{return !!localStorage.getItem('lumina.enc')}catch(e){return false}};
let escondeuEm=0;addEventListener('visibilitychange',()=>{if(document.hidden){escondeuEm=Date.now();return}
  if(escondeuEm&&Date.now()-escondeuEm>3*60e3&&!['inicio','agir','sos','caso'].includes(rota)&&!locked){escondeuEm=0;history.replaceState(null,'','#/inicio');render.foco=false;render();scrollTo(0,0)}});
addEventListener('visibilitychange',()=>{if(!document.hidden&&document.body.classList.contains('saindo')){document.body.classList.remove('saindo');history.replaceState(null,'','#/inicio');render()}});
let esc1=0;addEventListener('keydown',e=>{if(e.key==='Escape'){const n=Date.now();if(n-esc1<800)sair();esc1=n}});
let toques=0;$('#voltar').addEventListener('click',()=>{if(++toques>=3){toques=0;$('#disfarce').hidden=true;document.title='Kunhã'}setTimeout(()=>toques=0,1500)});
function tema(){const h=document.documentElement,t=h.dataset.theme==='light'?'dark':'light';h.dataset.theme=t;try{localStorage.setItem('lumina.tema',t)}catch(e){}pintarTema()}
function pintarTema(){const l=document.documentElement.dataset.theme==='light',n=dfNome();$('#tema').innerHTML=ic(l?'moon':'sun');$('meta[name=theme-color]').content=n?DF_COR[n]:l?'#FFFFFF':'#120D1F'}
L.tema=t=>{document.documentElement.dataset.theme=t;try{localStorage.setItem('lumina.tema',t)}catch(e){}pintarTema()};
try{const t=localStorage.getItem('lumina.tema')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t}catch(e){}
addEventListener('scroll',()=>document.documentElement.classList.toggle('scrolled',scrollY>8),{passive:true});

$('#sair').innerHTML=ic('exit')+'<span>Sair rápido</span>';$('#cfg').innerHTML=ic('cog');pintarTema();
document.addEventListener('lumina:render',()=>{if(rota==='vigilancia'&&$('#raiox'))raiox();if(rota==='vigilancia'&&arg==='verificando'){if(NAT)vigEscanear();else ir('vigilancia')}});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;if(rota==='inicio'||rota==='instalar'){const y=scrollY;render.foco=false;render();scrollTo(0,y)}});
addEventListener('appinstalled',()=>{deferredInstall=null;try{localStorage.setItem('lumina.instalado','1')}catch(e){}toast('Pronto! A Kunhã está na tela do seu celular.',3500);if(rota==='inicio'||rota==='instalar')render()});
if('serviceWorker' in navigator&&location.protocol!=='file:'){
  // Atualização: procura versão nova ao abrir e sempre que o app volta para a tela.
  // Quando chega, recarrega sozinho se ela estiver no Início (ou com o app escondido); se estiver no meio de algo, só avisa.
  const tinha=!!navigator.serviceWorker.controller;let recarregou=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!tinha||recarregou)return;recarregou=true;
    if(document.hidden||rota==='inicio'||rota==='')location.reload();else toast('A Kunhã foi atualizada. Volte ao Início para ver as novidades.',5000)});
  addEventListener('load',()=>navigator.serviceWorker.register('sw.js').then(reg=>{
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)reg.update().catch(()=>{})});
  }).catch(()=>{}));
  addEventListener('hashchange',()=>{if(recarregou&&(location.hash.replace(/^#\/?/,'').split('/')[0]||'inicio')==='inicio'&&!document.querySelector('form :focus'))location.reload()});
}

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
  <p class="mut" style="margin:6px 0 12px">${pronto?'A mensagem abriu com o texto pronto. Agora toque em <b>ENVIAR</b>. Se não abriu, use o botão abaixo.':'Se demorar, envie agora mesmo sem a localização.'}</p>
  <a class="btn danger" href="${esc(smsURL(ultimoTexto))}">${ic('chat')} ${pronto?'Abrir SMS de novo':'Enviar SMS agora, sem localização'}</a>
  <div class="sos"><a href="tel:190">${ic('phone')} Ligar 190</a>${wa.map(c=>`<a class="alt" href="https://wa.me/${intl(c.tel).slice(1)}?text=${encodeURIComponent(ultimoTexto)}" target="_blank" rel="noopener noreferrer">${ic('chat')} WhatsApp ${esc(c.nome||'')}</a>`).join('')}</div>
  </div>`;
}

const formContato=(primeiro)=>`<form id="f-sos-c" class="card ${primeiro?'sos-first':''}" style="margin-top:12px">${primeiro?(L.ilu?L.ilu('sosvazio','sos-ilu'):'')+'<h2 style="margin-top:0">Escolha 1 pessoa de confiança</h2><p class="mut" style="margin-top:0">Mãe, irmão, amiga: alguém que atende quando você chama.</p>':''}<label for="sos-nome-c" style="margin-top:${primeiro?'8px':'0'}">Nome (ex.: Mãe)</label><input id="sos-nome-c" name="nome" autocomplete="off" required><label for="sos-tel-c">Celular com DDD</label><input id="sos-tel-c" name="tel" inputmode="tel" autocomplete="off" placeholder="(98) 99999-9999" required minlength="10"><button class="btn ${primeiro?'':'sec'}" style="margin-top:12px">${ic('users')} Salvar pessoa de confiança</button></form>`;
const nomesC=()=>{const n=SOS.contatos.map(c=>c.nome||'contato');return n.length<=2?n.join(' e '):n.slice(0,-1).join(', ')+' e '+n[n.length-1]};
// SOCORRO: só a ajuda imediata. Nada para digitar.
V.sos=()=>{migrar();const tem=SOS.contatos.length;
return `<span class="eyebrow">Socorro</span>
<h1>Pedir <em>socorro.</em></h1>
<button class="sos-big" data-act="sos"><span class="sos-ring" aria-hidden="true"></span><b>SOS</b><small>${tem?'Enviar para '+esc(nomesC()):'Enviar minha localização'}</small></button>
<p class="sos-how">${tem?`Um toque. A mensagem abre pronta, com sua localização. <b>Toque em ENVIAR.</b>`:`Um toque. A mensagem abre pronta, com sua localização. <b>Escolha para quem e toque em ENVIAR.</b>`}</p>
<div id="sos-st"></div>
<div class="sos sos-calls sos-grande"><a href="tel:190">${ic('phone')} Ligar 190 · Polícia</a><a class="alt" href="tel:180">${ic('phone')} Ligar 180 · Ajuda à mulher</a></div>
<a class="sos-conf-link" href="#/confianca">${ic('users')}<span>${tem?`Pessoas de confiança: ${esc(nomesC())}`:'Cadastrar pessoas de confiança <small>(faça depois, com calma)</small>'}</span>${ic('chev')}</a>`};

// PESSOAS DE CONFIANÇA: cadastro feito antes, com calma.
V.confianca=()=>{migrar();const tem=SOS.contatos.length;
return `<a href="#/sos" class="back">${ic('left')} Socorro</a><span class="eyebrow">Pessoas de confiança</span>
<h1>Quem você quer <em>avisar?</em></h1>
<p class="lead">Faça isso agora, com calma. Na hora do perigo, o botão SOS manda a mensagem com sua localização para essas pessoas, com um toque.</p>
${tem?`<ul class="list sos-list">${SOS.contatos.map((c,i)=>`<li>${ic('users')}<span><b>${esc(c.nome||'Sem nome')}</b><br><span class="mut">${esc(c.tel)}</span></span><button class="icon-btn" data-act="sos-del" data-i="${i}" aria-label="Remover ${esc(c.nome||c.tel)}">${ic('trash')}</button></li>`).join('')}</ul>
${tem<5?`<details class="mais"${tem?'':' open'}><summary>Adicionar outra pessoa</summary>${formContato(false)}</details>`:'<p class="mut">Limite de 5 pessoas.</p>'}`:formContato(true)}
${tem?`<p class="note">${ic('check')}<span>Pronto. No Socorro, o SOS já vai para ${esc(nomesC())}.</span></p>`:''}
<details class="mais" id="sos-mais"><summary>Mensagem de socorro</summary>
<form id="f-sos-m"><label for="sos-meu">Seu nome (aparece no início)</label><input id="sos-meu" name="nome" value="${esc(SOS.nome)}" autocomplete="off">
<label for="sos-msg">Texto do pedido de socorro</label><textarea id="sos-msg" name="msg" rows="3">${esc(SOS.msg||MSG_PADRAO)}</textarea>
<p class="mut" style="font-size:.86rem;margin-top:8px">A localização (link do mapa) entra sozinha no fim. Se o GPS falhar, vai a última localização conhecida.</p>
<button class="btn sec" style="margin-top:12px">Salvar mensagem</button></form>
<button class="btn ghost" data-act="sos-teste" style="margin-top:12px">Ver como a mensagem fica</button><pre id="sos-prev" class="mono" hidden></pre></details>
<details class="mais"><summary>Enviar sem nenhum toque</summary>
<p class="mut">Um site não pode mandar SMS sozinho: o celular sempre pede o toque em Enviar. Para enviar sem nenhum toque, ligue o recurso do próprio celular. Ele funciona com o app fechado e sem internet.</p>
<details><summary><b>iPhone · Atalho "Kunhã SOS"</b></summary><ol class="steps">
<li>Abra o app <b>Atalhos</b> e toque em <b>+</b>.</li>
<li>Adicione a ação <b>Obter Localização Atual</b>.</li>
<li>Adicione <b>Enviar Mensagem</b>: escreva "SOCORRO! Estou em perigo" e insira a <i>Localização Atual</i>. Escolha os contatos.</li>
<li>Toque na seta da ação e <b>desligue "Mostrar ao Executar"</b>. Assim a mensagem sai sem confirmação.</li>
<li>Ative pelo <b>Toque Traseiro</b>: Ajustes > Acessibilidade > Toque > Toque Traseiro > Toque triplo > Kunhã SOS. Ou diga "E aí Siri, Kunhã SOS".</li>
<li>O iPhone também tem o <b>SOS de Emergência</b>: segure o botão lateral e um botão de volume. Ele liga para o 190 e avisa seus contatos de emergência.</li></ol></details>
<details><summary><b>Android · SOS de emergência</b></summary><ol class="steps">
<li>Configurações > <b>Segurança e emergência</b> > <b>SOS de emergência</b> (Samsung: <b>Enviar mensagens SOS</b>).</li>
<li>Escolha os contatos e ligue <b>Compartilhar localização</b>.</li>
<li>Ative com <b>5 toques no botão lateral</b>. O celular envia SMS com a localização sozinho.</li>
<li>Atalho rápido: toque e segure o ícone da Kunhã na tela inicial > <b>SOS</b>.</li></ol></details></details>
<p class="note" style="margin-top:18px">${ic('lock')}<span>Os contatos e a mensagem ficam só neste celular, sem o código da Kunhã, para o SOS funcionar mesmo com o app bloqueado. <button class="link" data-act="sos-limpar">Apagar dados do SOS</button></span></p>`};

document.addEventListener('click',e=>{const b=e.target.closest('.ap-play');if(!b)return;const v=b.parentNode.querySelector('video');v.controls=true;v.play().catch(()=>{});b.hidden=true},true);
['pause','ended'].forEach(t=>document.addEventListener(t,e=>{const v=e.target;if(v.tagName!=='VIDEO'||v.seeking)return;const b=v.parentNode.querySelector('.ap-play');if(b&&(t==='ended'||!v.controls)){b.hidden=false;v.controls=false}},true));
document.addEventListener('play',e=>{const b=e.target.parentNode?.querySelector?.('.ap-play');if(b)b.hidden=true},true);
Object.assign(A,{
  sos:()=>disparar(),
  'sos-del':async b=>{SOS.contatos.splice(+b.dataset.i,1);gravar();render.foco=false;render();toast('Contato removido')},
  'sos-teste':()=>{const p=$('#sos-prev');p.textContent=texto(SOS.ult||{lat:-2.53073,lon:-44.30278,acc:12,t:Date.now()},false)+(SOS.ult?'':'\n\n(localização de exemplo)');p.hidden=false},
  'sos-limpar':()=>{if(!confirm('Apagar contatos e mensagem do SOS?'))return;SOS=vazio();localStorage.removeItem(SOSK);render.foco=false;render();toast('Dados do SOS apagados')},
});
document.addEventListener('submit',e=>{const f=e.target;if(!/^f-sos/.test(f.id))return;e.preventDefault();const v=Object.fromEntries(new FormData(f));
  if(f.id==='f-sos-c'){if(dig(v.tel).length<10)return toast('Informe o celular com DDD.');SOS.contatos.push({nome:v.nome.trim(),tel:v.tel.trim()});gravar();render.foco=false;render();toast('Pessoa de confiança salva')}
  if(f.id==='f-sos-m'){SOS.nome=v.nome.trim();SOS.msg=v.msg.trim()===MSG_PADRAO?'':v.msg.trim();gravar();toast('Mensagem salva')}
});
L.sos={disparar,texto,smsURL,dados:()=>{migrar();return SOS},add:c=>{if(SOS.contatos.length<5&&dig(c.tel).length>=10){SOS.contatos.push(c);gravar()}}};

if(location.hash==='#/sos/agora')setTimeout(()=>disparar(),400);
addEventListener('hashchange',()=>{if(location.hash==='#/sos/agora')setTimeout(()=>disparar(),300)});
}

/* Celular sem medo: aulas de 2 minutos (conteúdo em L.TRILHAS, js/data.js) */
const AULA_URL='https://kunha.vercel.app/?ir=1#/aprender/';
let LQ={}, soAula=null;
const feitas=tr=>tr.licoes.filter(l=>S.aprendi.includes(l.id)).length;
const barra=(n,t,rot)=>`<div class="ap-prog"><span class="ap-prog-t">${rot||`${n} de ${t}`}</span><span class="ap-bar" role="progressbar" aria-label="${rot||`Aprendeu ${n} de ${t}`}" aria-valuemin="0" aria-valuemax="${t}" aria-valuenow="${n}"><i style="width:${t?n/t*100:0}%"></i></span></div>`;
const proxima=()=>L.AULAS.find(a=>!S.aprendi.includes(a.id));
const avisoGuardar=()=>S.guardar?'':`<p class="mut ap-nota">${ic('lock')}<span>Seu progresso fica só até fechar o app. Para guardar, ligue "Guardar meus dados" em <a href="#/config">Configurações</a>.</span></p>`;
V.aprender=()=>{
  if(arg){const tr=L.TRILHAS.find(t=>t.id===arg);if(tr)return trilhaV(tr);const a=L.AULAS.find(x=>x.id===arg);if(a)return aulaV(a)}
  const n=S.aprendi.filter(id=>L.AULAS.some(a=>a.id===id)).length,N=L.AULAS.length,px=proxima();
  const anima=!n?'Comece pela primeira trilha. Cada aula leva 2 minutos.':n<N?'Muito bem. Siga no seu tempo.':'Você terminou todas as aulas. Que orgulho!';
  return `<span class="eyebrow">Celular sem medo</span><h1>Celular <em>sem medo.</em></h1><p class="lead">Aulas de 2 minutos para usar o celular com calma e segurança.</p>
<div class="card glow ap-resumo"><b class="ap-big">Você aprendeu ${n} de ${N}</b>${barra(n,N,`Aprendeu ${n} de ${N} aulas`)}<p>${anima}</p>${n&&px?`<button class="btn" data-go="aprender/${px.id}">${ic('arrow')} Continuar: ${esc(px.t)}</button>`:''}</div>
${avisoGuardar()}
<h2>Escolha uma trilha</h2>
<ul class="acts ap-trilhas">${L.TRILHAS.map((tr,i)=>{const f=feitas(tr),t=tr.licoes.length,comeco=!n&&i===0;return `<li${comeco?' class="ap-comece"':''}><button data-go="aprender/${tr.id}"><span class="ai ai-ilu">${L.ilu?L.ilu('t_'+tr.id):ic(tr.i)}</span><span>${comeco?'<span class="ap-badge">Comece por aqui</span>':''}<b>${i+1}. ${esc(tr.t)}</b><small>${esc(tr.d)}</small>${barra(f,t,f===t?'Trilha completa':`${f} de ${t} aulas`)}</span>${ic('chev')}</button></li>`}).join('')}</ul>
<details class="mais ap-fonte"><summary>De onde vem este conteúdo</summary><div><p>Texto próprio da Kunhã, inspirado nos guias de segurança da Chayn (Guia faça-você-mesmo de segurança online) e da PEN America (Manual de campo contra assédio online).</p><details class="mais"><summary>Ver mais</summary><div><p>${ext('https://www.chayn.co/guides/diy-online-safety','Chayn: guia de segurança online')}</p><p>${ext('https://onlineharassmentfieldmanual.pen.org/','PEN America: manual contra assédio online')}</p><p class="mut">Os dois sites são em inglês.</p></div></details></div></details>`};
V.aulas=V.aprender;
function trilhaV(tr){const i=L.TRILHAS.indexOf(tr),f=feitas(tr),t=tr.licoes.length;
  return `<a href="#/aprender" class="back" data-nao-ler>${ic('left')} Celular sem medo</a><div class="m-head">${L.ilu?L.ilu('t_'+tr.id,'m-tile-ilu'):''}<div><span class="eyebrow">Trilha ${i+1} de ${L.TRILHAS.length}</span><h1>${esc(tr.t)}</h1></div></div><p class="lead">${esc(tr.d)}</p>
${barra(f,t,f===t?'Trilha completa. Muito bem!':`Você aprendeu ${f} de ${t}`)}
<ul class="acts ap-aulas">${tr.licoes.map((l,k)=>{const ok=S.aprendi.includes(l.id);return `<li><button data-go="aprender/${l.id}"><span class="ai${ok?' ok':''}">${ic(ok?'check':l.i)}</span><span><b>${esc(l.t)}</b><small>Aula ${k+1} · 2 minutos${ok?' · aprendida':''}</small></span>${ic('chev')}</button></li>`}).join('')}</ul>
${i<L.TRILHAS.length-1?`<button class="btn sec" data-go="aprender/${L.TRILHAS[i+1].id}" data-nao-ler>Próxima trilha: ${esc(L.TRILHAS[i+1].t)} ${ic('arrow')}</button>`:''}`}
function aulaV(a){const tr=a.tr,k=a.n,ok=S.aprendi.includes(a.id);
  const so=soAula||S.vig.so||detectarSO();
  const ps=a.so?a.so[so==='ios'?'ios':'android']:a.passos;
  const r=LQ[a.id],seg=tr.licoes[k+1]||L.TRILHAS[L.TRILHAS.indexOf(tr)+1]?.licoes[0];
  return `<a href="#/aprender/${tr.id}" class="back" data-nao-ler>${ic('left')} ${esc(tr.t)}</a><span class="eyebrow">${esc(tr.t)} · Aula ${k+1} de ${tr.licoes.length}</span><h1>${esc(a.t)}</h1><p class="lead ap-tempo">${ic('clock')} 2 minutos${ok?' · você já aprendeu esta':''}</p>
${a.so?`<div class="so-pick" data-nao-ler><span class="mut">Meu celular:</span><div class="seg" role="group" aria-label="Tipo de celular"><button data-aso="android" class="${so!=='ios'?'on':''}" aria-pressed="${so!=='ios'}">Android</button><button data-aso="ios" class="${so==='ios'?'on':''}" aria-pressed="${so==='ios'}">iPhone</button></div></div>`:''}
${a.video?`<figure class="ap-video"><div class="ap-vbox"><video playsinline preload="metadata" poster="${a.video.poster}" aria-label="Vídeo: ${esc(a.t)}"><source src="${a.video.src}" type="video/mp4"></video><button class="ap-play" type="button" aria-label="Assistir ao vídeo">${ic('play')}<span>Assistir</span></button></div><figcaption>${ic('play')} Veja em vídeo · ${a.video.dur}. Depois, siga os passos abaixo.</figcaption></figure>`:''}<ol class="ap-passos">${ps.map(([i,t],j)=>`<li><span class="ai">${ic(i)}</span><span><span class="label">Passo ${j+1}</span><span class="ap-txt">${esc(t)}</span></span></li>`).join('')}</ol>
<section class="card ap-faca"><h2>${ic('bolt')} Faça agora</h2><p>${esc(a.faca.txt)}</p>${(a.faca.links||[]).map(([g,t,i])=>`<button class="btn ${g==='treino'?'':'sec'}" data-go="${g}">${ic(i)} ${esc(t)}</button>`).join('')}</section>
<section class="ap-check" aria-labelledby="q-${a.id}"><span class="label">Pergunta rápida</span><h2 id="q-${a.id}">${esc(a.q.p)}</h2><div class="big-ops" role="group" aria-labelledby="q-${a.id}">${a.q.ops.map(([t],j)=>`<button class="btn sec${r===j?' esc':''}" data-lq="${a.id}" data-v="${j}" aria-pressed="${r===j}">${esc(t)}</button>`).join('')}</div>
${r!==undefined?`<div class="res ap-res ${a.q.ops[r][1]?'certo':'quase'}" role="status"><b>${a.q.ops[r][1]?'Muito bem.':'Tudo bem, é para aprender.'}</b> ${esc(a.q.ops[r][2])}${a.q.ops[r][1]?'':' Pode tentar de novo.'}</div>`:''}</section>
<div class="ap-fim" data-nao-ler>${ok?`<p class="ap-feito">${ic('check')} Você aprendeu esta aula.</p>${seg?`<button class="btn big" data-go="aprender/${seg.id}">${ic('arrow')} Próxima aula: ${esc(seg.t)}</button>`:`<button class="btn big" data-go="aprender">${ic('check')} Ver tudo o que aprendi</button>`}`:`<button class="btn big" data-act="aprendi" data-id="${a.id}">${ic('check')} Aprendi</button>`}
<button class="btn sec big" data-act="aula-mandar" data-id="${a.id}">${ic('share')} Mandar para uma amiga</button>
<p class="mut ap-nota">${ic('link')}<span>O link abre o app Kunhã nesta aula. A mensagem não fala de violência.</span></p></div>`}
Object.assign(A,{
  aprendi:async b=>{const id=b.dataset.id;if(!S.aprendi.includes(id))S.aprendi.push(id);await salvar();const y=scrollY;render.foco=false;render();scrollTo(0,y);const n=S.aprendi.length;toast(n===L.AULAS.length?'Você terminou todas as aulas!':`Muito bem! Você aprendeu ${n} de ${L.AULAS.length}.`);$('.ap-fim .btn')?.focus({preventScroll:true})},
  'aula-mandar':async b=>{const url=AULA_URL+b.dataset.id,txt='Achei umas aulas curtas para usar melhor o celular. Abre aqui: '+url;
    if(navigator.share){try{await navigator.share({text:txt});return}catch(e){if(e.name==='AbortError')return}}
    window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank','noopener')}
});
L.aula={url:id=>AULA_URL+id};
/* ---------- Antes do Match (golpe do amor): conferir antes de confiar ----------
   Junta as ferramentas do antigo "Quem é ele?" (processo no CNJ, CNPJ, DDD, CPF, nome, foto) em cartões. */
{
const ilu=(n,c)=>L.ilu?L.ilu(n,c):'';
const M=()=>{S.match=S.match||{tem:[],sinais:[]};S.match.tem=S.match.tem||[];S.match.sinais=S.match.sinais||[];return S.match};
const item=id=>L.MATCH.find(x=>x.id===id);
const volta=(h='#/match',t='Antes do Match')=>`<a href="${h}" class="back">${ic('left')} ${t}</a>`;
const rodape=`<p class="m-rodape">${ic('alert')}<span>Nenhuma consulta sozinha prova quem ele é. "Nada encontrado" não quer dizer seguro. As consultas acontecem em sites externos, com regras próprias.</span></p>`;
const links=l=>l.length?`<div class="linkrow m-links">${l.map(([t,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)} ${ic('ext')}</a>`).join('')}</div>`:'';
const caixas=x=>`<div class="m-caixas"><div class="mbox ok"><b>${ic('check')} O que confirma</b><p>${esc(x.ok)}</p></div><div class="mbox nao"><b>${ic('alert')} O que não confirma</b><p>${esc(x.nao)}</p></div><div class="mbox pare"><b>${ic('x')} Quando parar o contato</b><p>${esc(x.pare)}</p></div></div>`;
const gate=()=>`<form id="f-consent" class="card m-gate"><b>Antes de conferir</b><p class="mut">Nada fica salvo no app. Só fontes públicas: o nome que você digitar vai só para a consulta pública. Nome igual pode ser outra pessoa.</p><label class="opt"><input type="checkbox" required name="ok"><span>Vou usar isso só para a minha segurança. Não vou expor nem perseguir ninguém.</span></label><button class="btn">Entendi, quero conferir</button></form>`;
// ferramentas automáticas dentro dos cartões (mesmos formulários de antes)
const FERR={
 nome:()=>`<form id="f-mbusca" class="card glow m-ferr" onsubmit="return false"><h2>${ic('search')} Monte buscas prontas</h2><p class="mut">Toque em copiar e cole no Google. O que você digita aqui não é salvo nem enviado.</p>
<label for="mb-n">Nome completo</label><input id="mb-n" name="n" autocomplete="off"><div class="row"><div><label for="mb-c">Cidade</label><input id="mb-c" name="c" autocomplete="off"></div><div><label for="mb-p">Profissão</label><input id="mb-p" name="p" autocomplete="off"></div></div><div id="mb-res" aria-live="polite"></div></form>`,
 cpf:()=>`<div class="m-ferr"><h2>${ic('check')} O número existe?</h2><form id="f-cpf"><label for="cp">CPF que ele passou</label><input id="cp" name="cp" required inputmode="numeric"><button class="btn sec" style="margin-top:12px">Conferir o número</button><div id="r-cpf" aria-live="polite"></div></form><p class="mut">A conta é feita no seu celular. Nada é enviado. Número certo não diz de quem é.</p></div>`,
 justica:()=>`<div class="m-ferr"><h2>${ic('gavel')} Número de processo</h2><form id="f-proc"><p class="mut">Ele disse que "o processo já acabou"? Confira na base oficial da Justiça (CNJ).</p><label for="np">Número do processo</label><input id="np" name="np" required placeholder="0000000-00.0000.0.00.0000" inputmode="numeric"><button class="btn" style="margin-top:12px">${ic('search')} Consultar processo</button><button type="button" class="btn ghost" data-act="proc-demo">Ver um exemplo de resultado</button><div id="r-proc" aria-live="polite"></div></form>
<h2>${ic('search')} Buscar pelo nome</h2><form id="f-nome"><div class="row"><div><label for="nm">Nome completo dele</label><input id="nm" name="nm" required></div><div style="flex:0 1 110px"><label for="uf">Estado</label><select id="uf" name="uf">${L.UFS.map(u=>`<option ${u==='MA'?'selected':''}>${u}</option>`).join('')}</select></div></div><button class="btn sec" style="margin-top:12px">${ic('search')} Montar consultas</button><div id="r-nome"></div></form></div>`,
 empresa:()=>`<div class="m-ferr"><h2>${ic('building')} Consultar a empresa</h2><form id="f-cnpj"><label for="cn">Número da empresa (CNPJ)</label><input id="cn" name="cn" required inputmode="numeric" placeholder="00.000.000/0000-00"><label for="cs">Nome dele (para ver se é sócio)</label><input id="cs" name="cs"><button class="btn" style="margin-top:12px">${ic('search')} Consultar empresa</button><div id="r-cnpj" aria-live="polite"></div></form></div>`,
 telefone:()=>`<div class="m-ferr"><h2>${ic('phone')} De onde é o número?</h2><form id="f-ddd"><label for="dd">Número com DDD</label><input id="dd" name="dd" required inputmode="numeric" placeholder="(98) 9...."><button class="btn" style="margin-top:12px">${ic('search')} Ver o estado</button><div id="r-ddd" aria-live="polite"></div></form></div>`,
 foto:()=>`<div class="card m-ferr m-teste"><h2>${ic('eye')} Teste da chamada de vídeo</h2><ol class="steps"><li>Peça para ele virar o rosto de lado.</li><li>Peça para passar a mão na frente do rosto.</li><li>Imagem que trava ou deforma é sinal de alerta.</li></ol><p class="mut">A foto só vai para o site que você escolher.</p></div>`
};
/* Consulta pelo nome no Comunica PJe (CNJ).
   1º: direto do celular da usuária (a API do CNJ responde 403 a servidores fora do Brasil, como os da Netlify).
   2º: pela função /pessoa, como reserva. Se as duas falharem, a tela mostra os links para consulta manual.
   O nome vai só para a consulta pública e não fica salvo em lugar nenhum. */
const normNome=x=>(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z ]/g,' ').replace(/\s+/g,' ').trim();
// O Comunica PJe filtra por tribunal (parâmetro siglaTribunal, conferido na API em 05/12/2026). Estado = Tribunal de Justiça do estado.
const tjSigla=uf=>uf?(uf==='DF'?'TJDFT':'TJ'+uf):'';
function comunicaItens(j,nome,uf){const alvo=normNome(nome),vistos=new Set(),itens=[];
  for(const it of Array.isArray(j&&j.items)?j.items:[]){const proc=String(it.numeroprocessocommascara||it.numero_processo||''),trib=String(it.siglaTribunal||'');
    if(uf&&trib&&trib.toUpperCase()!==tjSigla(uf))continue;
    const dest=(Array.isArray(it.destinatarios)?it.destinatarios:[]).map(d=>({nome:String(d.nome||''),polo:String(d.polo||'')})),dele=dest.find(d=>normNome(d.nome)===alvo),chave=proc||String(it.id);
    if(vistos.has(chave))continue;vistos.add(chave);
    itens.push({processo:proc,tribunal:trib,orgao:String(it.nomeOrgao||''),classe:String(it.nomeClasse||''),tipo:String(it.tipoComunicacao||it.tipoDocumento||''),data:String(it.data_disponibilizacao||it.datadisponibilizacao||''),link:String(it.link||''),exato:!!dele,polo:dele?dele.polo:''})}
  itens.sort((a,b)=>Number(b.exato)-Number(a.exato)||b.data.localeCompare(a.data));
  return {ok:true,total:Number(j&&j.count)||itens.length,itens:itens.slice(0,20)}}
async function consultaNome(nome,uf){
  const tempo=ms=>{try{return AbortSignal.timeout(ms)}catch(e){return undefined}};
  try{const u=`https://comunicaapi.pje.jus.br/api/v1/comunicacao?nomeParte=${encodeURIComponent(nome)}${uf?'&siglaTribunal='+tjSigla(uf):''}&pagina=1&itensPorPagina=50`;
    const r=await fetch(u,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:tempo(15000)});
    if(r.ok)return {nome,uf,comunica:comunicaItens(await r.json(),nome,uf)};
    if(r.status===429)return {nome,uf,comunica:{ok:false,status:429}}}catch(x){}
  try{if(/^https?:$/.test(location.protocol)){const r=await fetch(`${location.origin}/pessoa?nome=${encodeURIComponent(nome)}&uf=${encodeURIComponent(uf)}`,{cache:'no-store',signal:tempo(20000)});const j=await r.json();if(j&&j.comunica&&j.comunica.ok)return j}}catch(x){}
  return {nome,uf,comunica:{ok:false}}}
const POLO={P:'Uma pessoa com esse nome aparece como parte ré. Pode ser homônimo. Ser réu em processo cível não significa ser acusado de crime.',A:'Uma pessoa com esse nome aparece como quem entrou com a ação.',T:'Uma pessoa com esse nome aparece como terceiro no processo.'};
function pessoaHTML(j,nome,uf){const q=encodeURIComponent('"'+nome+'"'),c=j&&j.comunica;let h='';
  const dt=d=>{const m=String(d).match(/(\d{4})-(\d{2})-(\d{2})/);return m?`${m[3]}/${m[2]}/${m[1]}`:esc(d)};
  const li=i=>`<li class="m-proc"><b>${esc(i.tribunal)}${i.classe?' · '+esc(i.classe):''}</b><span>${i.data?dt(i.data)+' · ':''}${esc(i.tipo||'Publicação')}${i.orgao?' · '+esc(i.orgao):''}</span>${i.processo?`<span class="mut">Processo ${esc(i.processo)}</span>`:''}${i.polo&&POLO[i.polo]?`<span class="chip ${i.polo==='P'?'warn':''} m-polo">${POLO[i.polo]}</span>`:''}${i.link?`<a href="${esc(i.link)}" target="_blank" rel="noopener noreferrer">Ver a publicação ${ic('ext')}</a>`:''}</li>`;
  if(c&&c.ok){const ex=c.itens.filter(i=>i.exato),pa=c.itens.filter(i=>!i.exato);
    h+=ex.length?`<div class="card alert m-res"><b>O nome "${esc(nome)}" aparece em ${ex.length} publicação(ões) da Justiça${uf?' em '+esc(uf):''}.</b><p>Confira se é mesmo ele: veja a cidade, a data e o tipo de processo.</p></div><ul class="m-procs">${ex.map(li).join('')}</ul>`
      :`<div class="card m-res"><b>Nenhuma publicação da Justiça com o nome exato "${esc(nome)}"${uf?' em '+esc(uf):''}.</b><p class="mut">Isso não quer dizer que ele é seguro. Processos de violência doméstica e de família correm em segredo.</p></div>`;
    if(pa.length)h+=`<details class="mais"><summary>Nomes parecidos (${pa.length})</summary><ul class="m-procs">${pa.map(li).join('')}</ul></details>`}
  else h+=`<div class="card warn m-res"><b>${c&&c.status===429?'Muitas consultas seguidas. Espere um minuto e tente de novo.':'A consulta automática da Justiça não respondeu agora.'}</b><p class="mut">Isso acontece quando o site do CNJ está fora do ar ou limita as consultas. Faça a mesma busca à mão no site oficial do CNJ. O botão abaixo já abre com o nome pesquisado.</p>${links([['Fazer a busca no Comunica PJe (CNJ)',`https://comunica.pje.jus.br/consulta?nomeParte=${encodeURIComponent(nome)}`]])}</div>`;
  h+=`<h3>Ver em outros sites</h3><p class="mut">Abrem com o nome dele já pesquisado.</p>${links([['Escavador: processos e empresas ligados ao nome',`https://www.escavador.com/busca?q=${q}`],['Jusbrasil: processos e diários oficiais',`https://www.jusbrasil.com.br/busca?q=${q}`],['Comunica PJe (CNJ): publicações da Justiça',`https://comunica.pje.jus.br/consulta?nomeParte=${encodeURIComponent(nome)}`]])}
<h3>Empresas dele</h3><p class="mut">Procure o nome dele como sócio. Achou o CNPJ? Consulte logo abaixo, em "A empresa dele".</p>${links([['Empresas em que ele é sócio (Google)',`https://www.google.com/search?q=${q}+s%C3%B3cio+CNPJ`],['Escavador: empresas',`https://www.escavador.com/busca?q=${q}&qo=e`]])}`;
  return h}
L.pessoaHTML=pessoaHTML;L.consultaNome=consultaNome;
function buscas(){const g=id=>(document.getElementById(id)?.value||'').trim();const n=g('mb-n'),c=g('mb-c'),p=g('mb-p'),el=document.getElementById('mb-res');if(!el)return;
  if(!n){el.innerHTML='<p class="mut">Escreva o nome para montar as buscas.</p>';return}
  const qn='"'+n+'"';const qs=[[qn+(c?' '+c:'')+(p?' '+p:''),'Nome, cidade e profissão'],[qn+' golpe','Nome e golpe'],[qn+' processo','Nome e processo'],[qn+(c?' '+c:'')+' casamento','Nome e casamento']];
  el.innerHTML=`<ul class="m-qs">${qs.map(([q,t])=>`<li><span class="label">${esc(t)}</span><code>${esc(q)}</code><div class="row"><button type="button" class="btn sec inline" data-act="m-copiar" data-q="${esc(q)}">${ic('copy')} Copiar</button><a class="btn sec inline" href="https://www.google.com/search?q=${encodeURIComponent(q)}" target="_blank" rel="noopener noreferrer">Abrir no Google ${ic('ext')}</a></div></li>`).join('')}</ul>`}
document.addEventListener('input',e=>{if(e.target.closest('#f-mbusca'))buscas()});
document.addEventListener('lumina:render',()=>{if(rota==='match'&&arg==='nome')buscas()});
// semáforo
function estado(){const s=M().sinais;const g=s.filter(x=>x[0]==='g').length,a=s.filter(x=>x[0]==='a').length;
  if(g)return ['vermelho','Pare agora. Um sinal grave basta.','Não é preciso continuar pesquisando para se proteger.','r'];
  if(a>=2)return ['amarelo','Cuidado. Converse com alguém de confiança.','Vários sinais de atenção juntos pedem calma e apoio.','a'];
  if(a===1)return ['amarelo','Atenção. Fique de olho nos próximos sinais.','Um sinal sozinho ainda não decide. Siga conferindo.','a1'];
  return ['verde','Nenhum sinal marcado. Isso não garante segurança.','Marque o que já aconteceu na conversa.','v']}
function semRes(){const [e,t,d,k]=estado();return `<div class="sem-res sem-${k}">${L.semaforo?L.semaforo(e):''}<div><b class="sem-t">${t}</b><p>${d}</p>${k==='r'?`<div class="row"><a class="btn" href="#/match/aconteceu">${ic('heart')} Já aconteceu comigo</a><a class="btn danger" href="tel:180">${ic('phone')} Ligar 180</a></div>`:''}</div></div><p class="m-pix">${ic('lock')}<span>Antes de qualquer Pix, confira o nome do recebedor na tela do banco.</span></p>`}
const sinais=(arr,p)=>arr.map((t,i)=>`<label class="opt"><input type="checkbox" data-msin="${p}${i}" ${M().sinais.includes(p+i)?'checked':''}><span>${esc(t)}</span></label>`).join('');
document.addEventListener('change',async e=>{const k=e.target.dataset?.msin;if(!k)return;const m=M();m.sinais=e.target.checked?[...new Set([...m.sinais,k])]:m.sinais.filter(x=>x!==k);await salvar();const r=document.getElementById('sem-box');if(r)r.innerHTML=semRes();const mi=document.querySelector('.sem-mini');if(mi)mi.innerHTML=semMini();if(k==='a'+(L.MATCH_ATENCAO.length-1))setTimeout(semVer,350)});
function semMini(){const [e,t]=estado();return `<i class="sem-dot sem-${e}"></i><span><b>Semáforo: ${e}</b><small>${esc(t)}</small></span>${ic('chev')}`}
let semObs=null;document.addEventListener('lumina:render',()=>{semObs?.disconnect();semObs=null;const b=document.getElementById('sem-box'),mi=document.querySelector('.sem-mini');if(!b||!mi||!('IntersectionObserver' in window))return;semObs=new IntersectionObserver(([en])=>{mi.hidden=en.isIntersecting});semObs.observe(b)});
function semVer(){const r=document.getElementById('sem-box');if(!r)return;r.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});r.classList.remove('sem-pulse');void r.offsetWidth;r.classList.add('sem-pulse');r.setAttribute('tabindex','-1');r.focus({preventScroll:true})}
A['sem-ver']=semVer;
const NAV_M=[['semaforo','Semáforo','siren'],['protecao','Proteja-se','shield'],['aconteceu','Já aconteceu','heart'],['apoio','Apoio','users']];
const subnav=at=>`<nav class="m-nav" aria-label="Partes do Antes do Match"><a href="#/match" class="${!at?'on':''}">${ic('search')}<span>Conferir</span></a>${NAV_M.map(([k,t,i])=>`<a href="#/match/${k}" class="${at===k?'on':''}" ${at===k?'aria-current="page"':''}>${ic(i)}<span>${t}</span></a>`).join('')}</nav>`;
V.match=()=>{const m=M();
 if(arg==='semaforo')return volta()+`<span class="eyebrow">Antes do Match · Semáforo</span><h1>Semáforo da <em>conversa.</em></h1><p class="lead">Marque o que já aconteceu. O resultado muda na hora.</p>
<div id="sem-box" aria-live="polite">${semRes()}</div>
<fieldset class="m-sinais"><legend>Sinais graves</legend>${sinais(L.MATCH_GRAVES,'g')}</fieldset>
<fieldset class="m-sinais"><legend>Sinais de atenção</legend>${sinais(L.MATCH_ATENCAO,'a')}</fieldset>
<button class="btn big sem-ver" data-act="sem-ver">${ic('siren')} Ver o resultado do semáforo</button>
<button class="sem-mini" data-act="sem-ver" hidden aria-label="Ver o resultado do semáforo">${semMini()}</button>
<p class="mut">${S.guardar?'As marcas ficam guardadas neste celular.':'As marcas somem quando você fecha o app.'}</p>${subnav('semaforo')}`;
 if(arg==='protecao')return volta()+`<span class="eyebrow">Antes do Match · Proteja-se</span><h1>Proteja <em>você.</em></h1>${ilu('escudo','m-spot')}<p class="lead">Consultas só com os <b>seus próprios</b> dados.</p>
${links([['Meu BC: contas, dívidas e chaves Pix em seu nome','https://www.bcb.gov.br/meubc'],['Seu e-mail apareceu em vazamento?','https://haveibeenpwned.com'],['Linhas pré-pagas no seu CPF','https://cadastropre.com.br/#/consulta']])}
<ul class="list m-dicas"><li>${ic('lock')}<span>O Meu BC pede conta gov.br prata ou ouro, com verificação em duas etapas. Nele, o BC Protege+ impede abrir contas em seu nome.</span></li><li>${ic('shield')}<span>Ligue a verificação em duas etapas nas redes, no e-mail e no WhatsApp.</span></li><li>${ic('map')}<span>Primeiro encontro: lugar público, transporte próprio e alguém de confiança avisada.</span></li><li>${ic('eye')}<span>Pesquise sem entrar nas suas contas. No LinkedIn, ligue o modo privado antes de ver um perfil.</span></li><li>${ic('users')}<span>Não entre em grupos de WhatsApp ou Telegram para investigar. Seu número pode ficar exposto.</span></li><li>${ic('eyeoff')}<span>Esconda rotas em apps de corrida e pedal, como o Strava. Principalmente as que começam ou terminam em casa.</span></li></ul>
<div class="row m-dois"><a class="btn sec" href="#/aprender/duas-etapas">${ic('grad')} Aula: segunda tranca na conta</a><a class="btn" href="#/encontro">${ic('map')} Encontro seguro</a></div>${subnav('protecao')}`;
 if(arg==='aconteceu')return volta()+`<span class="eyebrow">Antes do Match · Já aconteceu</span><h1>A culpa <em>não é sua.</em></h1>${ilu('aconteceu','m-spot')}
<section class="card alert m-pix1"><h2>${ic('bolt')} Fez Pix?</h2><p>Avise seu banco agora. Peça a devolução do Pix (MED, mecanismo de devolução). O prazo é de até 80 dias. A devolução não é garantida.</p></section>
<h2>Guarde as provas</h2><p class="mut">Links, telefones, perfis, apelidos, e-mails, conversas e comprovantes. Não confronte o suspeito.</p>
<ol class="steps"><li>Salve tudo <b>antes</b> de bloquear a pessoa ou apagar conversas.</li><li>Guarde o original sem cortar, editar ou renomear. Para organizar, use uma cópia.</li><li>Nos prints, deixe visíveis data, hora e nome do perfil. Grave também a tela rolando a conversa.</li><li>Dê nome às cópias por data e ordem, como <code>2026-12-05_01_pedido-pix</code>.</li><li>Opcional e pago: a <a href="https://www.verifact.com.br" target="_blank" rel="noopener noreferrer">Verifact ${ic('ext')}</a> registra páginas e conversas. Confira o preço antes. A ata notarial, no cartório, é outra opção.</li></ol>
<p class="mut">Esses cuidados ajudam, mas não garantem que a prova será aceita. Registros on-line podem se perder: não demore a procurar a polícia.</p>
<button class="btn big" data-act="m-provas">${ic('folder')} Guardar as provas no app</button>
<h2>Registre a ocorrência</h2><p>Na delegacia ou pela internet. A Delegacia Virtual atende AC, AL, AM, AP, BA, MA, PI, RN, RO, RR, SE e TO. Nos outros estados, use o serviço on-line do seu estado ou vá à delegacia.</p>
${links([['Delegacia Virtual','https://delegaciavirtual.sinesp.gov.br'],['Ameaça com imagens íntimas (adultas): StopNCII','https://stopncii.org']])}
<div class="sos m-ligar"><a href="tel:180">${ic('phone')} Ligue 180: orientação à mulher</a><a class="alt" href="tel:190">${ic('siren')} Ligue 190: risco agora</a></div>${subnav('aconteceu')}`;
 if(arg==='apoio')return volta()+`<span class="eyebrow">Antes do Match · Apoio</span><h1>Apoio <em>gratuito.</em></h1>${ilu('apoio','m-spot')}<p class="lead">Você não precisa passar por isso sozinha.</p>
${links([['Acolhe Mais (SUS): psicóloga on-line para mulheres que vivem ou viveram violência','https://miniapps.saude.gov.br/acolhe-mais/']])}
<p class="mut">Se o link não abrir: no aplicativo Meu SUS Digital, entre com a conta gov.br. Toque em Miniapps, depois em Acolhe Mais.</p>
${links([['CVV: apoio emocional, telefone 188 (não é terapia)','https://cvv.org.br']])}
<div class="sos m-ligar"><a href="tel:180">${ic('phone')} Ligue 180: orientação, 24 horas</a><a class="alt" href="tel:190">${ic('siren')} Ligue 190: risco agora</a></div><p class="mut">Cada serviço tem regras próprias de atendimento.</p>${subnav('apoio')}`;
 if(arg==='consulta'){if(!consent)return volta()+`<span class="eyebrow">Antes do Match</span><h1>Consultar o nome <em>dele.</em></h1>`+gate();
  return volta()+`<span class="eyebrow">Antes do Match · Consultar</span><h1>Consultar o nome <em>dele.</em></h1><p class="lead">Veja se o nome dele aparece na Justiça e confira a empresa que ele diz ter.</p>
<div class="card warn aviso-top m-aviso"><b>Nome igual pode ser outra pessoa.</b> <span>Não achar nada não quer dizer que ele é seguro: casos de violência doméstica correm em segredo de justiça.</span></div>
<section class="card glow m-ferr"><h2>${ic('gavel')} Processos com o nome dele</h2><form id="f-pessoa"><label for="ps-n">Nome completo dele</label><input id="ps-n" name="n" required autocomplete="off" placeholder="Nome e sobrenome"><label for="ps-uf">Estado (se souber): busca no Tribunal de Justiça do estado</label><select id="ps-uf" name="uf"><option value="">Todos</option>${L.UFS.map(u=>`<option>${u}</option>`).join('')}</select><button class="btn big" style="margin-top:14px">${ic('search')} Consultar</button><p class="mut">A Kunhã pergunta à base pública da Justiça (CNJ). O nome vai só para essa consulta pública e não fica salvo.</p><div id="r-pessoa" aria-live="polite"></div></form></section>
<section class="m-ferr"><h2>${ic('building')} A empresa dele</h2><p class="mut">Tem o número da empresa (CNPJ)? A Kunhã consulta na Receita e mostra se ele é sócio.</p>${FERR.empresa().replace('<div class="m-ferr"><h2>'+ic('building')+' Consultar a empresa</h2>','<div>')}<p class="mut">Sem o CNPJ? Depois de consultar o nome acima, aparecem os botões para procurar empresas dele.</p></section>
<h2>${ic('alert')} Mandado de prisão</h2><p class="mut">O site oficial pede para provar que não é robô. Por isso, a busca é feita lá.</p>${links([['BNMP: mandados de prisão (CNJ)','https://portalbnmp.cnj.jus.br/#/pesquisa-peca']])}
${rodape}`}
 const x=item(arg);
 if(x){if(!consent)return volta()+`<span class="eyebrow">Antes do Match</span><h1>${esc(x.t)}</h1>`+gate();
  const sel=m.tem.filter(i=>item(i)),pos=sel.indexOf(x.id),prox=pos>=0?sel[pos+1]:null,n=L.MATCH.indexOf(x)+1;
  return volta()+`<div class="m-head">${ilu(x.i,'m-tile-ilu')}<div><span class="eyebrow">Antes do Match · ${n} de ${L.MATCH.length}</span><h1>${esc(x.t)}</h1></div></div>
<div class="card warn aviso-top m-aviso"><b>Não achar nada não quer dizer que ele é seguro.</b></div><ol class="steps m-passos">${x.passos.map(p=>`<li>${esc(p)}</li>`).join('')}</ol>${x.id==='nome'||x.id==='justica'||x.id==='empresa'?`<a class="m-consulta" href="#/match/consulta"><span class="ai">${ic('gavel')}</span><span><b>Consultar o nome dele</b><small>Processos na Justiça, Escavador e a empresa dele</small></span>${ic('chev')}</a>`:''}${FERR[x.id]?FERR[x.id]():''}
${x.links.length?`<h2>Abrir os sites</h2>${links(x.links)}`:''}${caixas(x)}
${prox?`<button class="btn big" data-go="match/${prox}">Próximo: ${esc(item(prox).t)} ${ic('arrow')}</button>`:''}<a class="btn sec" href="#/match/semaforo">${ic('siren')} Ver o semáforo da conversa</a>${rodape}`}
 // início
 const sel=m.tem.filter(i=>item(i));
 return `<div class="m-hero">${ilu('match','m-hero-ilu')}<div><span class="eyebrow">Antes do Match</span><h1>Confira antes <em>de confiar.</em></h1></div></div>
<p class="lead">Sem cadastro. O que você marca fica só no seu celular. Se você consultar o nome dele, o nome vai só para a consulta pública e não fica salvo.</p>
<ol class="m-3"><li><b>1</b><span>Marque o que você tem sobre ele.</span></li><li><b>2</b><span>Confira nos sites indicados.</span></li><li><b>3</b><span>Veja no semáforo se é hora de parar.</span></li></ol>
<a class="m-consulta" href="#/match/consulta"><span class="ai">${ic('gavel')}</span><span><b>Consultar o nome dele</b><small>Processos na Justiça, Escavador e a empresa dele</small></span>${ic('chev')}</a>
<a class="m-urg" href="#/match/aconteceu">${ic('alert')}<span>Já enviei dinheiro ou estou sendo ameaçada</span>${ic('arrow')}</a>
${consent?`<h2 id="m-tem">O que você tem?</h2><p class="mut">Toque em um ou mais itens.</p>
<div class="m-tiles" role="group" aria-labelledby="m-tem">${L.MATCH.map(t=>`<button class="m-tile${m.tem.includes(t.id)?' on':''}" data-mtem="${t.id}" aria-pressed="${m.tem.includes(t.id)}">${ilu(t.i)}<span>${esc(t.t)}</span>${m.tem.includes(t.id)?`<i class="m-ok">${ic('check')}</i>`:''}</button>`).join('')}</div>
${sel.length?`<section class="m-sel" aria-live="polite"><h2>Conferir agora</h2><ul class="acts">${sel.map(i=>{const t=item(i);return `<li><button data-go="match/${t.id}"><span class="ai">${ilu(t.i)}</span><span><b>${esc(t.t)}</b><small>Passos, sites e o que cada resultado quer dizer</small></span>${ic('chev')}</button></li>`}).join('')}</ul></section>`:`<p class="m-dica">${ic('arrow')} Escolha acima. Os itens aparecem aqui embaixo.</p>`}`:gate()}
<a class="m-sem-link" href="#/match/semaforo">${L.semaforo?L.semaforo(estado()[0]):''}<span><b>Semáforo da conversa</b><small>Veja se é hora de parar</small></span>${ic('chev')}</a>
${subnav('')}${rodape}`};
A['m-copiar']=b=>copiar(b.dataset.q,b);
A['m-provas']=()=>{F={arquivos:[],tipo:'perfil',plataforma:'',relato:'Golpe do “amor”: '};passo=1;location.hash='#/agir'};
document.addEventListener('click',async e=>{const b=e.target.closest('[data-mtem]');if(!b)return;const m=M(),k=b.dataset.mtem;m.tem=m.tem.includes(k)?m.tem.filter(x=>x!==k):[...m.tem,k];await salvar();const y=scrollY;render.foco=false;render();scrollTo(0,y);document.querySelector(`[data-mtem="${k}"]`)?.focus({preventScroll:true})});
TITULOS.match='Antes do Match';
}

/* ---------- conta: só entra quem a equipe da Kunhã aprovou ----------
   Guarda neste celular só o nome de usuária e a sessão (nunca a senha). O Socorro continua aberto sem conta.
   Sem internet, quem já entrou continua usando; a conferência com a equipe acontece quando a internet volta. */
const CONTA_K='kunha.conta';
let CT=(()=>{try{return JSON.parse(localStorage.getItem(CONTA_K)||'null')||{}}catch(e){return {}}})(),ctAba='entrar',ctMsg='';
const ctSalva=()=>{try{localStorage.setItem(CONTA_K,JSON.stringify(CT))}catch(e){}};
function contaOk(){return !!CT.token}
async function contaApi(corpo){const r=await fetch('/conta',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(corpo),signal:tmo(20000)});return {r,j:await r.json().catch(()=>({}))}}
const ctMarca=`<div class="brand" aria-hidden="true"><img class="logo logo-claro" src="img/logo-kunha.png" alt="" width="163" height="48"><img class="logo logo-escuro" src="img/logo-kunha-escuro.png" alt="" width="163" height="48"></div>`;
const ctSos=`<div class="ct-sos"><a class="btn danger" href="#/sos">${ic('siren')} Estou em perigo</a><a class="btn sec" href="tel:180">Ligar 180</a></div>`;
V.entrar=()=>{
  if(CT.pedido)return `<div class="lock conta">${ctMarca}<h1>Pedido <em>enviado.</em></h1>
<p class="mut">${esc(ctMsg||'Seu pedido está com a equipe da Kunhã. Assim que for aprovado, você entra.')}</p>
<p class="note">${ic('lock')}<span>Usuária: <b>${esc(CT.u)}</b></span></p>
<button class="btn" data-act="ct-ver">Ver se já fui aprovada</button><button class="btn ghost" data-act="ct-outro">Entrar com outra conta</button>${ctSos}</div>`;
  const cad=ctAba==='cadastrar';
  return `<div class="lock conta">${ctMarca}<h1>${cad?'Criar <em>conta.</em>':'Bem-vinda à <em>Kunhã.</em>'}</h1>
<p class="mut">${cad?'Escolha um nome de usuária e uma senha. A equipe da Kunhã confere cada pedido antes de liberar a entrada.':'Entre com o seu nome de usuária e a sua senha.'}</p>
<form id="f-conta" data-acao="${cad?'cadastrar':'entrar'}" novalidate><label for="ct-u">Nome de usuária</label><input id="ct-u" name="usuario" autocomplete="username" autocapitalize="none" spellcheck="false" required minlength="3" maxlength="24" value="${esc(CT.u||'')}">
${cad?'<p class="mut cod-aviso">Não use seu nome verdadeiro. Pode ser algo como flor.do.campo</p>':''}
<label for="ct-s">Senha</label><input id="ct-s" name="senha" type="password" autocomplete="${cad?'new-password':'current-password'}" required minlength="6" maxlength="100">
${cad?'<p class="mut cod-aviso">Pelo menos 6 caracteres. Não use a senha do banco nem a do celular.</p><label for="ct-r">Recado para a equipe (opcional)</label><textarea id="ct-r" name="recado" maxlength="300" rows="3" placeholder="Ex.: quem te indicou a Kunhã"></textarea>':''}
<p id="ct-erro" class="erro" role="alert"${ctMsg?'':' hidden'}>${esc(ctMsg)}</p><button class="btn">${cad?'Enviar pedido':'Entrar'}</button></form>
<button class="btn ghost" data-act="ct-aba" data-aba="${cad?'entrar':'cadastrar'}">${cad?'Já tenho conta: entrar':'Não tenho conta: criar'}</button>${ctSos}</div>`};
function ctResposta(j){
  if(j.token){CT={u:j.usuario,token:j.token};ctSalva();ctMsg='';render();toast(`Bem-vinda, ${j.usuario}!`);return true}
  if(j.pedido){CT={u:j.usuario||CT.u,pedido:j.pedido};ctSalva();ctMsg=j.msg||'';render();return true}
  if(j.status==='recusada'||j.status==='bloqueada'){CT={u:CT.u};ctSalva();ctMsg=j.msg||'';ctAba='entrar';render();return true}
  return false}
async function ctEnviar(f,v,btn){
  const er=$('#ct-erro'),mostra=m=>{ctMsg='';if(er){er.textContent=m;er.hidden=false}};
  if(btn)btn.disabled=true;
  try{const acao=f.dataset.acao,u=String(v.usuario||'').trim().toLowerCase();CT.u=u;
    const {j}=await contaApi({acao,usuario:u,senha:v.senha,recado:v.recado});
    if(j.pedido&&!j.usuario)j.usuario=u;
    if(!ctResposta(j))mostra(j.erro||j.msg||'Não deu certo. Tente de novo.')}
  catch(x){mostra('Sem internet ou o servidor não respondeu. Tente de novo em instantes.')}
  finally{if(btn)btn.disabled=false}}
A['ct-aba']=b=>{ctAba=b.dataset.aba;ctMsg='';render()};
A['ct-outro']=()=>{CT={};ctSalva();ctMsg='';ctAba='entrar';render()};
A['ct-ver']=async b=>{b.disabled=true;try{const {j}=await contaApi({acao:'situacao',pedido:CT.pedido});if(!ctResposta(j)){ctMsg=j.msg||j.erro||'Ainda aguardando a equipe.';render()}else if(CT.pedido)toast('Ainda aguardando a equipe.')}catch(x){toast('Sem internet agora. Tente de novo depois.')}finally{b.disabled=false}};
A['ct-sair']=b=>confirma(b,()=>{CT={u:CT.u};ctSalva();ctMsg='';ctAba='entrar';ir('inicio')});
// Ao abrir: confere se a conta continua aprovada (a equipe pode pausar). Sem internet, segue como está.
async function ctConferir(){
  try{if(CT.token){const r=await fetch('/conta?token='+encodeURIComponent(CT.token),{signal:tmo(15000)});if(r.status===401||r.status===403){const j=await r.json().catch(()=>({}));CT={u:CT.u};ctSalva();ctMsg=j.msg||'Entre de novo com seu usuário e senha.';render()}}
  else if(CT.pedido){const {j}=await contaApi({acao:'situacao',pedido:CT.pedido});if(j.token||j.status==='recusada'||j.status==='bloqueada')ctResposta(j)}}catch(e){}}
setTimeout(ctConferir,300);
render.foco=false;render();
})();
