// Conteúdo orientativo da Kunhã. Revisado em 05/12/2026. Ver docs/FONTES.md antes de alterar.
'use strict';
window.L = window.L || {};

// n: nome formal (vai no texto do pedido ao site). s: frase simples mostrada na tela.
L.TIPOS = {
  intimo:      {s:'Espalharam foto ou vídeo íntimo meu', n:'Foto, vídeo ou montagem íntima sem consentimento (inclusive feita com IA)', h:2,  b:'art. 7º, § 1º, do Decreto nº 12.976/2026'},
  ameaca:      {s:'Estão me ameaçando', n:'Ameaça ou chantagem', h:6,  b:'art. 12 do Decreto nº 12.976/2026 (conteúdo manifestamente ilegal)'},
  perseguicao: {s:'Alguém me persegue', n:'Perseguição', h:6,  b:'art. 12 do Decreto nº 12.976/2026 (conteúdo manifestamente ilegal)'},
  psicologica: {s:'Estão me humilhando ou controlando', n:'Violência psicológica', h:6,  b:'art. 12 do Decreto nº 12.976/2026 (conteúdo manifestamente ilegal)'},
  politica:    {s:'Me atacam porque faço política', n:'Violência política contra a mulher', h:6,  b:'art. 12 do Decreto nº 12.976/2026 (conteúdo manifestamente ilegal)'},
  exposicao:   {s:'Espalharam meu endereço ou telefone', n:'Exposição de dados pessoais', h:24, b:'art. 12 do Decreto nº 12.976/2026 (demais casos)'},
  perfil:      {s:'Fizeram um perfil falso meu', n:'Perfil falso ou alguém se passando por mim', h:24, b:'art. 12 do Decreto nº 12.976/2026 (demais casos)'},
  invasao:     {s:'Entraram na minha conta', n:'Invasão de conta', h:24, b:'art. 12 do Decreto nº 12.976/2026 (demais casos)'},
  outro:       {s:'Outra coisa', n:'Ofensas, ataques ou outro caso', h:24, b:'art. 12 do Decreto nº 12.976/2026 (demais casos)'}
};

L.PASSOS_TIPO = {
  intimo:['Anote link, perfil e data antes de pedir a remoção.','Não repasse a imagem a ninguém, nem para "mostrar".','Notifique a plataforma pelo canal oficial dela.','Procure o Ligue 180 e registre ocorrência.'],
  ameaca:['Se houver risco imediato, ligue 190.','Guarde as mensagens sem apagar a conversa.','Não pague e não envie mais conteúdo.','Registre ocorrência e pergunte sobre medida protetiva.'],
  perseguicao:['Registre cada episódio com data e link.','Revise quem vê suas publicações e sua localização.','Use "Estão me vigiando?" para olhar o celular.','Registre ocorrência com a linha do tempo.'],
  invasao:['Use um aparelho seguro para trocar as senhas, começando pelo e-mail.','Ative a verificação em duas etapas.','Encerre sessões abertas em outros aparelhos (isso pode alertar a pessoa).','Denuncie à plataforma e registre ocorrência.']
};

L.CHECK = [
  'Uso uma senha diferente em cada conta importante',
  'Uso um gerenciador de senhas',
  'Ativei a verificação em duas etapas no e-mail',
  'Ativei a confirmação em duas etapas no WhatsApp',
  'Revisei os aparelhos conectados às minhas contas',
  'Revisei regras de encaminhamento do meu e-mail',
  'Pesquisei meu nome e telefone para ver o que está exposto',
  'Meu endereço e minha rotina não aparecem em perfis públicos',
  'Desativei a localização em fotos e publicações',
  'Revisei quem pode me marcar, comentar e mandar mensagem',
  'Tenho uma pessoa de confiança para me ajudar em uma crise',
  'Combinei uma palavra de alerta com essa pessoa'
];

L.GOLPES = [
  {t:'Romance de internet', msgs:['Nunca senti isso por ninguém. Você é minha alma gêmea ❤️','Estou preso na alfândega. Me manda R$ 800 hoje? Não conta pra ninguém.'],
   ops:['Envio, ele parece desesperado','Peço uma chamada de vídeo e falo com alguém de confiança'], certo:1,
   sinais:'Intimidade muito rápida, urgência, pedido de dinheiro e segredo.'},
  {t:'Sextorsão', msgs:['Tenho fotos suas. Se não pagar R$ 2.000 até as 18h, mando para todos os seus contatos.'],
   ops:['Pago para acabar logo','Não pago, guardo as provas e peço ajuda'], certo:1,
   sinais:'Pagar raramente encerra a chantagem. Guarde tudo, não negocie e use "Me atacaram".'},
  {t:'Falso suporte', msgs:['WhatsApp Suporte: detectamos acesso suspeito. Informe o código de 6 dígitos que enviamos por SMS.'],
   ops:['Informo o código','Não informo. Nenhum suporte pede esse código'], certo:1,
   sinais:'Quem pede o código de verificação quer tomar sua conta.'},
  {t:'Controle disfarçado de cuidado', msgs:['Amor, me passa sua senha? Se você não tem nada a esconder, não tem problema.','Instalei um app no seu celular só para saber se você chegou bem.'],
   ops:['Aceito, é prova de amor','Recuso. Controle não é cuidado'], certo:1,
   sinais:'Exigir senha e instalar apps de monitoramento são formas de controle e podem configurar violência psicológica.'}
];

L.SINAIS = [
  {q:'A pessoa sabe de conversas, lugares ou fotos que você não contou a ela?', w:3},
  {q:'Ela já teve seu celular desbloqueado nas mãos, mesmo por pouco tempo?', w:2},
  {q:'Ela sabe ou já soube a senha ou o padrão de desbloqueio do seu celular?', w:2},
  {q:'Ela te deu o celular de presente ou configurou o aparelho para você?', w:2},
  {q:'A bateria acaba muito mais rápido ou o aparelho esquenta parado?', w:1},
  {q:'O consumo de dados de internet aumentou sem motivo?', w:1},
  {q:'Apareceu um app que você não reconhece, ou um ícone sumiu?', w:2},
  {q:'Suas contas mostram acessos, e-mails lidos ou mensagens que você não fez?', w:3},
  {q:'Ela aparece em lugares onde você está sem você ter avisado?', w:3},
  {q:'Vocês compartilham conta Google, Apple ID, plano familiar ou nuvem?', w:2},
  {q:'Ela tem acesso ao seu carro, bolsa ou mochila?', w:1},
  {q:'Seu celular recebeu aviso de rastreador desconhecido (como AirTag)?', w:3}
];

// Verificações profundas por sistema. Caminhos de menu mudam entre fabricantes: textos indicam o caminho mais comum.
L.VARREDURA = {
  android:[
    {t:'Apps de administrador do dispositivo', d:'Configurações > Segurança (ou Biometria e segurança) > Outras configurações > Apps de administrador do dispositivo. Desconfie de qualquer app que não seja do Google, do banco ou da empresa onde você trabalha.', risco:'alto'},
    {t:'Serviços de acessibilidade', d:'Configurações > Acessibilidade > Apps instalados. Apps espiões costumam se ativar aqui para ler a tela e as mensagens. Veja se há algo que você não ativou.', risco:'alto'},
    {t:'Acesso a notificações', d:'Configurações > Apps > Acesso especial > Acesso a notificações. Um app com esse acesso lê o conteúdo das suas mensagens.', risco:'alto'},
    {t:'Lista completa de apps', d:'Configurações > Apps > ⋮ > Mostrar apps do sistema. Procure nomes genéricos como "System Service", "Sync Services", "Wi-Fi", "Update" ou ícones sem nome.', risco:'medio'},
    {t:'Google Play Protect', d:'Play Store > sua foto > Play Protect > Verificar. Ele detecta parte dos apps espiões conhecidos.', risco:'medio'},
    {t:'Instalar apps desconhecidos', d:'Configurações > Apps > Acesso especial > Instalar apps desconhecidos. Nenhum app deveria ter essa permissão se você não liberou.', risco:'medio'},
    {t:'Aparelhos na sua conta Google', d:'myaccount.google.com > Segurança > Seus dispositivos. Veja se há aparelhos que você não reconhece.', risco:'alto', link:'https://myaccount.google.com/device-activity'},
    {t:'Compartilhamento de localização', d:'Google Maps > sua foto > Compartilhamento de local. Também confira o app Family Link e o "Encontre meu dispositivo".', risco:'alto'},
    {t:'Rastreadores por perto', d:'Configurações > Segurança e emergência > Alertas de rastreador desconhecido > Verificar agora. Faça a busca perto da bolsa e do carro.', risco:'alto'}
  ],
  ios:[
    {t:'Verificação de Segurança', d:'Ajustes > Privacidade e Segurança > Verificação de Segurança. Mostra com quem você compartilha localização e dados, e permite cortar tudo de uma vez (Redefinição de Emergência).', risco:'alto'},
    {t:'Perfis e gerenciamento', d:'Ajustes > Geral > VPN e Gerenciamento de Dispositivo. Se aparecer um perfil que não é do seu trabalho ou escola, ele pode monitorar o aparelho.', risco:'alto'},
    {t:'Aparelhos no seu Apple ID', d:'Ajustes > [seu nome] > role até a lista de aparelhos. Remova o que não for seu, de preferência depois de pensar na sua segurança.', risco:'alto'},
    {t:'Senha do Apple ID e iCloud', d:'Muitos espiões de iPhone leem o backup do iCloud. Se alguém sabe sua senha do Apple ID, esse é o ponto principal: troque a senha e ative a autenticação de dois fatores.', risco:'alto'},
    {t:'Compartilhamento de localização', d:'App Buscar > Pessoas. E também Ajustes > [seu nome] > Buscar > Compartilhar Localização.', risco:'alto'},
    {t:'Sinais de jailbreak', d:'Procure apps como Cydia, Sileo ou Zebra. Jailbreak permite instalar espiões que não existem na App Store.', risco:'medio'},
    {t:'Rastreadores por perto', d:'O iPhone avisa sozinho sobre AirTag desconhecida se a localização estiver ativa. Abra o app Buscar > Itens para ver alertas.', risco:'alto'},
    {t:'Modo de Isolamento', d:'Ajustes > Privacidade e Segurança > Modo de Isolamento. Proteção extra contra espionagem sofisticada. Deixa alguns recursos mais limitados.', risco:'baixo'}
  ],
  contas:[
    {t:'WhatsApp: aparelhos conectados', d:'WhatsApp > ⋮ ou Configurações > Dispositivos conectados. Qualquer computador listado lê suas conversas em tempo real.', risco:'alto'},
    {t:'E-mail: encaminhamento automático', d:'No Gmail pelo computador: Configurações > Ver todas > Encaminhamento e POP/IMAP, e também a aba Filtros. Uma regra escondida pode copiar todos os seus e-mails para outra pessoa.', risco:'alto', link:'https://mail.google.com/mail/u/0/#settings/fwdandpop'},
    {t:'Instagram e Facebook: onde você está conectada', d:'Central de Contas > Senha e segurança > Onde você está conectada.', risco:'medio', link:'https://accountscenter.instagram.com/password_and_security/login_activity/'},
    {t:'Nuvem de fotos compartilhada', d:'Google Fotos > Compartilhamento e Fotos do iCloud > Álbuns compartilhados e Biblioteca Compartilhada.', risco:'medio'},
    {t:'Telegram: sessões ativas', d:'Telegram > Configurações > Dispositivos.', risco:'medio'}
  ]
};

L.AJUDA = [
  {nome:'Polícia Militar', tel:'190', info:'Emergência e risco imediato.', cor:'acc'},
  {nome:'Ligue 180', tel:'180', info:'Central de Atendimento à Mulher. Gratuito, 24 horas, inclusive orientação sobre violência digital.', cor:'pri'},
  {nome:'Ligue 180 pelo WhatsApp', wa:'556196100180', info:'Atendimento por mensagem escrita, útil quando não dá para falar ou para mulheres surdas.', cor:'pri'},
  {nome:'Disque 100', tel:'100', info:'Direitos humanos. Casos com crianças e adolescentes.', cor:'mut'},
  {nome:'SaferNet Helpline', url:'https://new.safernet.org.br/helpline', info:'Orientação gratuita e sigilosa sobre segurança na internet.', cor:'mut'}
];

// Apoio gratuito: advogada e psicóloga (tela Ajuda)
L.APOIO = [
  {nome:'Atendimento pelo WhatsApp', tipo:'Conversa por mensagem', ic:'chat', wa:'5511991937542', numero:'(11) 99193-7542', bt:'Conversar no WhatsApp', info:'Fale por mensagem, sem precisar ligar. Número: (11) 99193-7542.'},
  {nome:'Justiceiras', tipo:'Assessoria jurídica', ic:'gavel', url:'https://justiceiras.org.br/', bt:'Pedir ajuda jurídica', info:'Advogadas voluntárias orientam de graça, pela internet, mulheres em situação de violência.'},
  {nome:'Tamo Juntas', tipo:'Jurídico e psicológico', ic:'users', url:'https://tamojuntas.org.br/contato/', bt:'Pedir apoio', info:'Rede de mulheres voluntárias que oferece apoio jurídico e psicológico gratuito a mulheres em situação de violência.'},
  {nome:'Era golpe, não amor', tipo:'Jurídico e psicológico', ic:'heart', url:'https://www.eragolpenaoamor.com.br/site/', bt:'Pedir apoio', info:'Apoio jurídico e psicológico gratuito para quem caiu no golpe do amor. Você não tem culpa.'},
  {nome:'Acolhe Mais (SUS)', tipo:'Ajuda psicológica', ic:'handheart', url:'https://miniapps.saude.gov.br/acolhe-mais/', bt:'Falar com uma psicóloga', info:'Atendimento on-line e gratuito com psicóloga, para mulheres que vivem ou viveram violência.', obs:'Se o link não abrir: no aplicativo Meu SUS Digital, entre com a conta gov.br, toque em Miniapps e depois em Acolhe Mais.'},
  {nome:'CVV', tipo:'Apoio emocional', ic:'phone', tel:'188', info:'Conversa sigilosa e gratuita, 24 horas, para quando estiver muito difícil. Não é terapia.'}
];

// Tribunais por segmento e código (numeração única CNJ: NNNNNNN-DD.AAAA.J.TR.OOOO)
L.UFS = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SE','SP','TO'];
L.TJ_POR_CODIGO = {'01':'tjac','02':'tjal','03':'tjap','04':'tjam','05':'tjba','06':'tjce','07':'tjdft','08':'tjes','09':'tjgo','10':'tjma','11':'tjmt','12':'tjms','13':'tjmg','14':'tjpa','15':'tjpb','16':'tjpr','17':'tjpe','18':'tjpi','19':'tjrj','20':'tjrn','21':'tjrs','22':'tjro','23':'tjrr','24':'tjsc','25':'tjse','26':'tjsp','27':'tjto'};
L.tjDaUF = uf => uf==='DF' ? 'tjdft' : 'tj'+uf.toLowerCase();

/* Celular sem medo: aulas de 2 minutos.
   Texto próprio da Kunhã, inspirado nos temas dos guias de segurança online da Chayn
   (DIY Online Safety) e da PEN America (Online Harassment Field Manual).
   Cada aula: t (título), i (ícone), passos [[ícone, texto]] ou so {android, ios} quando muda por celular,
   faca {txt, links [[rota, texto, ícone]]}, q {p, ops [[texto, certo, retorno]]}. Frases curtas, sem siglas. */
L.TRILHAS = [
 {id:'primeiros', t:'Primeiros passos', d:'Internet, links, apps, WhatsApp e print.', i:'phonecel', licoes:[
  {id:'internet', t:'Como ligar e desligar a internet?', i:'wifi', video:{src:'video/aula-internet.mp4',poster:'video/aula-internet.jpg',dur:'1min30'},
   so:{android:[['wifi','Puxe a tela de cima para baixo.'],['wifi','Toque no desenho do Wi-Fi. É a internet de casa.'],['wifioff','Toque em "Dados móveis". É a internet do chip.'],['check','Cinza é desligado. Colorido é ligado.']],
       ios:[['wifi','Puxe a tela do canto de cima, à direita.'],['wifi','Toque no desenho do Wi-Fi. É a internet de casa.'],['wifioff','Toque na antena. É a internet do chip.'],['check','Cinza é desligado. Colorido é ligado.']]},
   faca:{txt:'Desligue e ligue o Wi-Fi uma vez, com calma.'},
   q:{p:'O desenho do Wi-Fi está cinza. O que quer dizer?', ops:[['Está desligado',true,'Isso. Cinza quer dizer desligado.'],['Está ligado',false,'Quase. Colorido é ligado. Cinza é desligado.']]}},
  {id:'link', t:'O que é um link? Quando não tocar?', i:'link', video:{src:'video/aula-link.mp4',poster:'video/aula-link.jpg',dur:'35s'},
   passos:[['link','Link é um endereço que abre uma página.'],['chat','Ele chega por mensagem, e-mail ou rede social.'],['alert','Não toque se a mensagem tem pressa ou prêmio.'],['phone','Na dúvida, ligue para quem mandou e pergunte.'],['ban','Nunca coloque senha em página que veio por link.']],
   faca:{txt:'Procure um link estranho nas suas mensagens. Só olhe, não toque.'},
   q:{p:'Chegou: "Ganhe 500 reais, toque aqui hoje". O que fazer?', ops:[['Tocar para ver',false,'Melhor não. Pressa e prêmio são sinais de golpe.'],['Apagar e não tocar',true,'Isso mesmo. Você se protegeu.']]}},
  {id:'loja', t:'Como instalar um app com segurança?', i:'store', video:{src:'video/aula-loja.mp4',poster:'video/aula-loja.jpg',dur:'35s'},
   so:{android:[['store','Abra a Play Store. É o triângulo colorido.'],['search','Procure o nome do app.'],['eye','Confira quem fez o app, embaixo do nome.'],['check','Toque em "Instalar".'],['ban','Nunca instale app que chegou por mensagem.']],
       ios:[['store','Abra a App Store. É o "A" azul.'],['search','Procure o nome do app.'],['eye','Confira quem fez o app, embaixo do nome.'],['check','Toque em "Obter".'],['ban','Nunca instale app que chegou por mensagem.']]},
   faca:{txt:'Abra a loja do seu celular e veja seus apps.'},
   q:{p:'Alguém mandou um app por mensagem. O que fazer?', ops:[['Instalar, a pessoa é de confiança',false,'Cuidado. App de fora da loja pode espionar você.'],['Procurar só na loja do celular',true,'Isso. A loja do celular é o lugar seguro.']]}},
  {id:'whatsapp', t:'WhatsApp: áudio, bloquear e apagar', i:'chat', video:{src:'video/aula-whatsapp.mp4',poster:'video/aula-whatsapp.jpg',dur:'35s'},
   passos:[['mic','Para mandar áudio, segure o microfone e fale.'],['userx','Para bloquear, abra a conversa e toque no nome.'],['ban','Desça a tela e toque em "Bloquear".'],['alert','"Apagar para todos" some da tela. Não apaga o que já foi visto.'],['camera','Antes de apagar uma ameaça, tire print. É sua prova.']],
   faca:{txt:'Abra uma conversa e ache o botão "Bloquear". Não precisa tocar.'},
   q:{p:'Ele apagou a mensagem "para todos". A prova sumiu?', ops:[['Sim, não tem mais jeito',false,'Calma. O print que você tirou antes continua valendo.'],['O print que tirei antes continua valendo',true,'Isso. Por isso tire print logo.']]}},
  {id:'print', t:'Como tirar print da tela?', i:'camera', video:{src:'video/aula-print.mp4',poster:'video/aula-print.jpg',dur:'1min30'},
   so:{android:[['camera','Aperte juntos o botão de ligar e o de abaixar volume.'],['check','A tela pisca. O print foi feito.'],['image','Abra a Galeria ou o app Fotos.'],['folder','Procure a pasta "Capturas de tela".']],
       ios:[['camera','Aperte juntos o botão do lado e o de aumentar volume.'],['phonecel','Tem botão redondo embaixo? Aperte ele e o do lado.'],['check','A tela pisca. O print foi feito.'],['image','Abra o app Fotos.'],['folder','Procure o álbum "Capturas de Tela".']]},
   faca:{txt:'Tire print desta tela. Depois ache ele nas suas fotos.'},
   q:{p:'Onde fica o print depois que você tira?', ops:[['Nas fotos do celular',true,'Isso. Fica em "Capturas de tela".'],['Some depois de um dia',false,'Não some. Ele fica guardado nas fotos.']]}}
 ]},
 {id:'golpes', t:'Golpes: como perceber', d:'Pix, prêmio, emprego, amor e falso banco.', i:'alert', licoes:[
  {id:'parente', t:'Parente com número novo pedindo Pix?', i:'users', video:{src:'video/aula-parente.mp4',poster:'video/aula-parente.jpg',dur:'35s'},
   passos:[['chat','Chega: "Mãe, troquei de número".'],['clock','Logo vem um pedido de Pix, com pressa.'],['phone','Ligue para o número antigo da pessoa.'],['usersearch','Ou pergunte algo que só ela sabe.'],['ban','Não mande dinheiro antes de confirmar.']],
   faca:{txt:'Combine hoje uma palavra secreta com sua família.', links:[['treino','Quer treinar? Fazer o treino','brain']]},
   q:{p:'"Filha, troquei de número. Me manda um Pix?" E agora?', ops:[['Mandar logo, ela tem pressa',false,'Espere um pouco. Pressa é o truque do golpe.'],['Ligar para o número antigo',true,'Isso. Confirmar primeiro, sempre.']]}},
  {id:'premio', t:'Prêmio ou entrega: é golpe?', i:'gift', video:{src:'video/aula-premio.mp4',poster:'video/aula-premio.jpg',dur:'35s'},
   passos:[['gift','Chega aviso de prêmio que você não pediu.'],['map','Ou de entrega parada, esperando uma taxa.'],['link','Sempre vem um link para pagar ou entrar.'],['search','Confira no site oficial. Digite você mesma o endereço.'],['ban','Não pague taxa para receber prêmio.']],
   faca:{txt:'Veja se tem aviso de entrega estranho nas suas mensagens.', links:[['treino','Quer treinar? Fazer o treino','brain']]},
   q:{p:'"Sua encomenda está parada. Pague 3 reais aqui." O que é?', ops:[['Pode ser golpe. Confiro no site oficial',true,'Isso. Taxa pequena por link é golpe comum.'],['Pago, é pouco dinheiro',false,'Cuidado. O golpe quer os dados do seu cartão.']]}},
  {id:'emprego', t:'Emprego fácil ou renda extra?', i:'briefcase', video:{src:'video/aula-emprego.mp4',poster:'video/aula-emprego.jpg',dur:'35s'},
   passos:[['briefcase','Oferecem muito dinheiro por pouco trabalho.'],['chat','Pedem para curtir vídeos ou fazer tarefas.'],['alert','Depois pedem pagamento para "liberar" o ganho.'],['ban','Emprego de verdade não cobra para você trabalhar.'],['users','Converse com alguém antes de aceitar.']],
   faca:{txt:'Lembre: quem cobra para dar trabalho está mentindo.', links:[['treino','Quer treinar? Fazer o treino','brain']]},
   q:{p:'Pediram 50 reais para liberar sua vaga. E agora?', ops:[['Pago, depois recebo de volta',false,'Não pague. Esse dinheiro não volta.'],['Não pago. Emprego não cobra',true,'Isso mesmo. Você percebeu o golpe.']]}},
  {id:'amor', t:'Golpe do “amor”: como perceber?', i:'heart',
   passos:[['heart','A pessoa elogia muito, e muito rápido.'],['eyeoff','Nunca aparece em vídeo. Sempre tem uma desculpa.'],['clock','Logo surge um problema urgente.'],['alert','Aí vem o pedido de dinheiro ou de foto íntima.'],['users','Fale com uma amiga. Ela vê o que a paixão esconde.']],
   faca:{txt:'Conheceu alguém pela internet? Confira quem ele é.', links:[['match','Conferir antes de confiar','usersearch'],['treino','Quer treinar? Fazer o treino','brain']]},
   q:{p:'Ele nunca faz chamada de vídeo e pede dinheiro. É sinal de quê?', ops:[['De golpe',true,'Isso. Juntos, esses sinais pedem muito cuidado.'],['De amor verdadeiro',false,'Pode doer ouvir isso. Mas é sinal forte de golpe.']]}},
  {id:'banco', t:'Ligação do banco pedindo código?', i:'landmark',
   passos:[['phone','Alguém liga dizendo que é do banco.'],['alert','Fala de uma compra estranha e pede pressa.'],['lock','O banco nunca pede senha nem código.'],['phone','Desligue. Ligue você para o número atrás do cartão.'],['ban','Nunca instale app que pedirem na ligação.']],
   faca:{txt:'Salve na agenda o número que está atrás do seu cartão.', links:[['treino','Quer treinar? Fazer o treino','brain']]},
   q:{p:'O "banco" pediu o código que chegou por mensagem. O que fazer?', ops:[['Passo o código',false,'Não passe. Com o código, roubam sua conta.'],['Desligo e ligo eu para o banco',true,'Isso. Quem decide a ligação é você.']]}}
 ]},
 {id:'conta', t:'Minha conta segura', d:'Senha, segunda tranca, localização e perfil.', i:'lock', licoes:[
  {id:'senha', t:'Como fazer uma senha forte?', i:'key',
   passos:[['key','Use uma frase longa, fácil para você lembrar.'],['sparkles','Exemplo: "gato azul come pão na lua".'],['ban','Não use data de nascimento nem nome de filho.'],['lock','Use uma senha diferente para cada conta.'],['eyeoff','Não conte sua senha. Nem para o namorado.']],
   faca:{txt:'Troque hoje a senha do seu e-mail por uma frase.'},
   q:{p:'Qual senha é mais forte?', ops:[['maria1990',false,'Essa é fácil de adivinhar. Tem nome e ano.'],['panela verde dança no quintal',true,'Isso. Frase longa é forte e fácil de lembrar.']]}},
  {id:'duas-etapas', t:'Como colocar uma segunda tranca na conta?', i:'shield',
   passos:[['chat','WhatsApp: Configurações, Conta, Confirmação em duas etapas.'],['lock','Crie uma senha de 6 números e guarde bem.'],['image','Instagram: Central de contas, Senha e segurança.'],['file','Gmail: Conta Google, Segurança, Verificação em duas etapas.'],['check','Pronto. Só a senha não basta mais para entrar.']],
   faca:{txt:'Ligue agora a segunda tranca no seu WhatsApp.'},
   q:{p:'Para que serve a segunda tranca?', ops:[['Ninguém entra só com a sua senha',true,'Isso. Ela pede um código que só você recebe.'],['Deixa o celular mais rápido',false,'Não. Ela protege a entrada na sua conta.']]}},
  {id:'aparelhos', t:'Quem mais está na minha conta?', i:'usersearch',
   passos:[['chat','WhatsApp: toque em "Aparelhos conectados".'],['search','Veja se tem computador que você não conhece.'],['x','Toque nele e escolha "Desconectar".'],['image','Instagram: Central de contas, "Onde você entrou".'],['file','Gmail: Conta Google, Segurança, "Seus dispositivos".']],
   faca:{txt:'Abra o WhatsApp e confira "Aparelhos conectados" agora.', links:[['vigilancia','Olhar meu celular com calma','phonecel']]},
   q:{p:'Achou um computador que não é seu. O que fazer?', ops:[['Desconectar e trocar a senha',true,'Isso. Depois ligue a segunda tranca.'],['Deixar, deve ser erro',false,'Melhor desconectar. Alguém pode estar lendo tudo.']]}},
  {id:'localizacao', t:'Como parar de mostrar onde estou?', i:'map',
   so:{android:[['map','Abra o Google Maps e toque na sua foto.'],['users','Toque em "Compartilhamento de local".'],['x','Pare de mostrar para quem você não quer.'],['chat','No WhatsApp, veja se tem "localização em tempo real".'],['alert','Se parar puder te pôr em risco, peça ajuda antes.']],
       ios:[['map','Abra o app Buscar.'],['users','Toque em "Pessoas" e veja quem vê você.'],['x','Toque no nome e em "Parar de compartilhar".'],['chat','No WhatsApp, veja se tem "localização em tempo real".'],['alert','Se parar puder te pôr em risco, peça ajuda antes.']]},
   faca:{txt:'Confira agora quem pode ver onde você está.'},
   q:{p:'Quem deve ver onde você está?', ops:[['Só quem você escolheu e confia',true,'Isso. Quem decide é você.'],['Qualquer pessoa que pedir',false,'Não precisa. Sua localização é só sua.']]}},
  {id:'perfil', t:'Como deixar meu perfil fechado?', i:'eyeoff',
   passos:[['image','Instagram: Configurações, "Privacidade da conta", Conta privada.'],['users','Facebook: Configurações, Privacidade, quem vê suas publicações.'],['eyeoff','Tire telefone e endereço do perfil.'],['map','Não poste onde você está na hora.'],['check','De vez em quando, revise quem segue você.']],
   faca:{txt:'Abra seu perfil e veja o que um estranho consegue ver.'},
   q:{p:'Postar foto da sua rua na hora é seguro?', ops:[['Melhor postar depois',true,'Isso. Assim ninguém sabe onde você está.'],['Sim, todo mundo faz',false,'Cuidado. A foto mostra onde você está agora.']]}}
 ]},
 {id:'aconteceu', t:'Se acontecer comigo', d:'Prova, denúncia, pedir para apagar e se cuidar.', i:'msgwarn', licoes:[
  {id:'provas', t:'Como guardar a prova?', i:'camera',
   passos:[['ban','Não apague nada. Nem a conversa.'],['camera','Tire print mostrando nome, data e mensagem.'],['link','Copie o link do perfil e da publicação.'],['folder','Guarde tudo num lugar seguro.'],['file','A Kunhã ajuda a organizar e a fazer o pedido.']],
   faca:{txt:'Aconteceu agora? Guarde a prova aqui na Kunhã.', links:[['agir','Guardar minha prova agora','msgwarn']]},
   q:{p:'Recebeu uma ameaça. O que fazer primeiro?', ops:[['Apagar para não ver mais',false,'Dá vontade, né? Mas guarde antes. É sua prova.'],['Tirar print e guardar',true,'Isso. Depois você pode bloquear.']]}},
  {id:'bloquear', t:'Como bloquear e denunciar?', i:'flag',
   passos:[['camera','Primeiro tire print. Depois bloqueie.'],['flag','Toque nos três pontinhos do perfil ou da publicação.'],['alert','Escolha "Denunciar" e diga o motivo.'],['ban','Escolha "Bloquear". Ele não vai mais te ver.'],['users','Peça para amigas denunciarem também.']],
   faca:{txt:'Ache os três pontinhos num perfil. Veja onde fica "Denunciar".'},
   q:{p:'O que fazer antes de bloquear?', ops:[['Tirar print da conversa',true,'Isso. Depois de bloquear, pode ficar difícil.'],['Nada, bloqueio logo',false,'Tire print antes. Assim a prova fica com você.']]}},
  {id:'apagar', t:'Como pedir para o site apagar?', i:'trash',
   passos:[['flag','Use o botão "Denunciar" da própria rede.'],['image','Foto íntima sem permissão tem prazo curto para sair.'],['file','A Kunhã monta o pedido pronto para você.'],['clock','Anote o dia e a hora em que você pediu.'],['gavel','Se não apagarem, isso ajuda na Justiça.']],
   faca:{txt:'Precisa tirar algo do ar? Faça o pedido com a Kunhã.', links:[['agir','Fazer o pedido agora','file']]},
   q:{p:'Postaram sua foto íntima. Dá para pedir para tirar?', ops:[['Sim, e o site tem prazo para tirar',true,'Isso. E a culpa nunca é sua.'],['Não, já espalhou',false,'Dá sim. O site tem que tirar rápido.']]}},
  {id:'cuidar', t:'Como cuidar de mim agora?', i:'heart',
   passos:[['heart','O que você sente é normal. A culpa não é sua.'],['sparkles','Respire devagar. Puxe o ar contando 4. Solte contando 6.'],['users','Fale com alguém de confiança.'],['phone','Ligue 180. É grátis e atende dia e noite.'],['eyeoff','Você pode ficar uns dias longe das redes.']],
   faca:{txt:'Faça agora três respirações bem lentas.', links:[['ajuda','Ver quem pode ajudar','life']]},
   q:{p:'Você precisa passar por isso sozinha?', ops:[['Não. Posso pedir ajuda',true,'Isso. Pedir ajuda é coragem.'],['Sim, ninguém vai entender',false,'Você não está sozinha. O 180 escuta sem julgar.']]}},
  {id:'crime', t:'Isso é crime? Onde denunciar?', i:'gavel',
   passos:[['gavel','Ameaça, perseguição e foto íntima sem permissão são crimes.'],['building','Você pode ir a qualquer delegacia.'],['shield','A Delegacia da Mulher atende esses casos.'],['ext','Em muitos estados dá para registrar pela internet.'],['file','Leve seus prints e os links guardados.']],
   faca:{txt:'Veja os telefones e serviços de ajuda.', links:[['ajuda','Ver onde pedir ajuda','life']]},
   q:{p:'Precisa de advogado para denunciar?', ops:[['Não. Posso ir sozinha',true,'Isso. A delegacia tem que te atender.'],['Sim, sem advogado não dá',false,'Não precisa. Você pode ir direto.']]}}
 ]},
 {id:'amiga', t:'Ajudar uma amiga', d:'Ouvir, guardar provas, não espalhar e ensinar.', i:'handheart', licoes:[
  {id:'escutar', t:'Como ouvir sem julgar?', i:'heart',
   passos:[['heart','Diga: "Eu acredito em você."'],['ban','Não pergunte: "Por que você mandou a foto?"'],['clock','Deixe ela falar no tempo dela.'],['users','Pergunte: "Como posso te ajudar?"'],['lock','Guarde segredo. A história é dela.']],
   faca:{txt:'Pense numa frase de apoio para dizer a ela.'},
   q:{p:'Sua amiga conta que vazaram uma foto. O que dizer?', ops:[['"Quem mandou você enviar?"',false,'Essa frase machuca. A culpa é de quem vazou.'],['"Eu acredito em você. Estou aqui."',true,'Isso. Ela precisa de apoio agora.']]}},
  {id:'ajudar-provas', t:'Como ajudar a guardar provas?', i:'folder',
   passos:[['camera','Ajude a tirar print com data e nome.'],['link','Copie os links das publicações.'],['folder','Guarde no celular dela, não no seu.'],['file','Mostre a parte "Me atacaram" da Kunhã.'],['check','Deixe que ela decida os próximos passos.']],
   faca:{txt:'Mostre para ela como a Kunhã guarda provas.', links:[['agir','Ver como guardar provas','msgwarn']]},
   q:{p:'Quem decide o que fazer com as provas?', ops:[['Ela, sempre',true,'Isso. Você ajuda, ela decide.'],['Você, para resolver rápido',false,'Melhor não. A escolha é dela.']]}},
  {id:'nao-espalhar', t:'Recebeu a foto dela? Não espalhe.', i:'eyeoff',
   passos:[['ban','Não repasse. Nem para mostrar o que aconteceu.'],['flag','Denuncie a publicação na rede.'],['link','Se ela pedir, guarde só o link e o perfil.'],['trash','Depois, apague a imagem do seu celular.'],['heart','Avise ela com carinho, se for seguro.']],
   faca:{txt:'Combine com suas amigas: imagem íntima não se repassa.'},
   q:{p:'Recebeu foto íntima de uma conhecida. O que fazer?', ops:[['Repassar para avisar outras pessoas',false,'Repassar espalha mais. E também é crime.'],['Não repassar e denunciar',true,'Isso. Você ajudou a parar o estrago.']]}},
  {id:'mostrar-sos', t:'Mostre o socorro e o 180', i:'siren',
   passos:[['siren','Na Kunhã, o botão vermelho pede socorro.'],['users','Ela cadastra antes as pessoas de confiança.'],['phone','O 180 atende mulheres. É grátis, dia e noite.'],['chat','Também dá para falar com o 180 pelo WhatsApp.'],['alert','Perigo agora? Ligue 190.']],
   faca:{txt:'Abra o socorro junto com ela e cadastrem uma pessoa.', links:[['sos','Ver o botão de socorro','siren']]},
   q:{p:'Qual número atende mulheres, de graça, a qualquer hora?', ops:[['180',true,'Isso. O 180 escuta e orienta.'],['Só o 190',false,'O 190 é a polícia, para perigo agora. O 180 escuta e orienta.']]}},
  {id:'ensinar', t:'Ensine esta aula para ela', i:'grad',
   passos:[['phonecel','Sente junto e abra "Celular sem medo".'],['book','Façam uma aula curta de cada vez.'],['check','Deixe ela tocar no celular, não você.'],['share','Mande o link de uma aula para ela.'],['heart','Elogie cada passo. Aprender leva tempo.']],
   faca:{txt:'Toque em "Mandar para uma amiga", aqui embaixo.'},
   q:{p:'Quem deve tocar no celular durante a aula?', ops:[['Ela mesma',true,'Isso. Fazendo, ela aprende de verdade.'],['Você, para ir mais rápido',false,'Fica mais rápido, mas ela aprende menos.']]}}
 ]}
];
L.AULAS = L.TRILHAS.flatMap(tr => tr.licoes.map((l, n) => Object.assign(l, {tr, n})));

/* Antes do Match: conferir antes de confiar (golpe do amor).
   Conteúdo do protótipo da cliente. links: [texto, endereço]. ok = o que confirma, nao = o que não confirma, pare = quando parar. */
L.MATCH = [
 {id:'foto', t:'Foto e vídeo', i:'foto', passos:['Pesquise a foto para ver onde mais ela aparece. Ela surge com outro nome?','Se o Google Lens abrir só a página do Google, use o ícone de câmera.','Procure falhas de imagem feita por inteligência artificial (IA): mãos, orelhas, óculos, fundo.','Peça chamada de vídeo. Ele deve virar o rosto de lado e passar a mão na frente.'],
  links:[['Google Lens','https://lens.google.com'],['TinEye','https://tineye.com'],['Bing (busca por imagem)','https://www.bing.com/visualsearch']],
  ok:'A foto já circula com outra identidade.', nao:'Não encontrar nada não prova que a foto é dele. Rostos ou lugares parecidos não são a mesma pessoa. Mesmo com vídeo, a imagem pode ser falsa.', pare:'A foto é de outra pessoa ou a chamada é sempre adiada.'},
 {id:'nome', t:'Nome', i:'nome', passos:['Pesquise o nome completo entre aspas, com a cidade e a profissão que ele contou.','Ele disse que já foi candidato? Confira no TSE (Justiça Eleitoral).'],
  links:[['Google','https://www.google.com'],['DivulgaCandContas (TSE)','https://divulgacandcontas.tse.jus.br']],
  ok:'Há registros públicos que combinam com o que ele contou.', nao:'Pessoas diferentes podem ter o mesmo nome.', pare:'O nome não combina com as fotos, a cidade ou a profissão.'},
 {id:'cpf', t:'CPF', i:'cpf', passos:['Use só se ele mesmo informou o CPF e a data de nascimento.','Compare o resultado com os dados que ele contou.'],
  links:[['Consulta de CPF (Receita Federal)','https://servicos.receita.fazenda.gov.br/servicos/cpf/consultasituacao/consultapublica.asp']],
  ok:'O CPF existe e combina com a data de nascimento informada.', nao:'Não prova que o CPF é de quem conversa com você.', pare:'Os dados não conferem.'},
 {id:'justica', t:'Justiça', i:'justica', passos:['Consulte ordens de prisão (mandados) e publicações da Justiça pelo nome.','Tem o número de um processo? Consulte aqui embaixo.'],
  links:[['BNMP (ordens de prisão)','https://portalbnmp.cnj.jus.br'],['Comunica PJe (publicações)','https://comunica.pje.jus.br'],['Consulta pública do TJDFT','https://pje-consultapublica.tjdft.jus.br/']],
  ok:'Existe registro público com aquele nome. Ele precisa ser conferido.', nao:'Não é certidão de antecedentes. Há processos em segredo e pessoas com o mesmo nome. Aqui não há consulta de violência contra mulher.', pare:'Há registro grave e compatível com a pessoa.'},
 {id:'civil', t:'Estado civil', i:'civil', passos:['Verifique casamento ou óbito. O divórcio fica anotado na certidão.','O pedido costuma ser pago e pode pedir o nome do cartório.','Recebeu uma certidão de São Paulo? Confira o selo digital.'],
  links:[['Registro Civil','https://www.registrocivil.org.br'],['Selo Digital (TJSP)','https://selodigital.tjsp.jus.br']],
  ok:'A existência do registro encontrado.', nao:'Não encontrar não prova que ele é solteiro. União estável pode não aparecer.', pare:'O estado civil que ele contou é falso.'},
 {id:'profissao', t:'Profissão', i:'profissao', passos:['Confira o registro no conselho da profissão.','Veja se ele trabalha no governo federal.','Se puder, ligue para o trabalho dele. Use um telefone que você mesma achou.'],
  links:[['Servidores e militares federais','https://portaldatransparencia.gov.br'],['Advogado (OAB)','https://cna.oab.org.br'],['Médico (CFM)','https://portal.cfm.org.br/busca-medicos'],['Psicólogo (CFP)','https://cadastro.cfp.org.br/'],['Engenheiro (Confea)','https://consultaprofissional.confea.org.br/']],
  ok:'Existe profissional ou servidor com aquele nome.', nao:'O golpista pode usar o nome de um profissional real. O portal federal não mostra quem trabalha para estados e prefeituras.', pare:'O registro não existe ou a foto e os dados não batem.'},
 {id:'empresa', t:'Empresa', i:'empresa', passos:['Consulte o CNPJ (número da empresa) que ele passou.','Veja a situação, a atividade e a data de abertura.'],
  links:[['CNPJ (Receita Federal)','https://solucoes.receita.fazenda.gov.br/Servicos/cnpjreva/cnpjreva_Solicitacao.asp']],
  ok:'A empresa está inscrita.', nao:'Empresa ativa não prova que ele faz parte dela. Nem autoriza pedir dinheiro para investir.', pare:'A empresa não existe, foi fechada (baixada) ou não combina com a história.'},
 {id:'invest', t:'Investimento', i:'invest', passos:['Antes de qualquer valor, confira se quem oferece tem autorização.','Desconfie de lucro garantido.','Desconfie de plataforma indicada por quem você conheceu na internet.'],
  links:[['Cadastro da CVM (fiscaliza investimentos)','https://sistemas.cvm.gov.br/?CadGeral'],['Banco Central','https://www.bcb.gov.br']],
  ok:'Há registro de uma instituição com aquele nome.', nao:'Golpistas usam nomes de empresas reais.', pare:'Qualquer convite dele para investir.'},
 {id:'telefone', t:'Telefone', i:'telefone', passos:['Veja se o DDD ou o código do país combina com a história.','Veja de qual empresa telefônica é o número (operadora).'],
  links:[['Consulta de operadora (ABR Telecom)','https://consultanumero.abrtelecom.com.br/consultanumero/consulta/consultaSituacaoAtualCtg']],
  ok:'A operadora do número.', nao:'Não mostra o nome do dono do número.', pare:'O número muda muito ou não combina com o lugar que ele contou.'},
 {id:'link', t:'Link, e-mail e site', i:'link', passos:['Não toque no link. Não informe senha. Não envie códigos.','Confira o endereço letra por letra.','No URLscan e no VirusTotal, o que você envia pode ficar visível. Não envie links com seus dados.'],
  links:[['VirusTotal (aba URL: cole o endereço do site)','https://www.virustotal.com'],['URLscan','https://urlscan.io/'],['Registro.br','https://registro.br']],
  ok:'Informações técnicas sobre o endereço do site.', nao:'Resultado limpo não quer dizer site seguro. Sites de fora do Brasil podem não aparecer.', pare:'O link pede login, pagamento, código ou instalar um aplicativo.'},
 {id:'perfil', t:'Perfil em rede social', i:'perfil', passos:['Observe: conta nova e muitas fotos postadas no mesmo dia.','Fotos com pouca qualidade, poucas curtidas e comentários.','Veja se o aplicativo mostra selo de verificação.'],
  links:[],
  ok:'Sinais que combinam com perfil falso.', nao:'Perfil antigo pode ter sido invadido. Selo não garante boas intenções.', pare:'Vários sinais juntos, com pedido de dinheiro ou de segredo.'}
];
L.MATCH_GRAVES = ['Pediu dinheiro, Pix, empréstimo ou cartão','Pediu senha, código recebido por mensagem ou acesso ao seu celular','Convidou você a investir','Ameaçou divulgar imagens ou conversas suas'];
L.MATCH_ATENCAO = ['Declarou amor ou fez planos muito rápido','Evita vídeo ou encontro presencial','Conta histórias que se contradizem','Pede segredo ou afasta você de amigos e família','Tem pressa: emergência, doença, viagem, encomenda retida','Tem ciúme ou tenta controlar sua rotina','Indicou conta de outra pessoa para pagamento'];
