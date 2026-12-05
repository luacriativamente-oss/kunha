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

// Tribunais por segmento e código (numeração única CNJ: NNNNNNN-DD.AAAA.J.TR.OOOO)
L.UFS = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SE','SP','TO'];
L.TJ_POR_CODIGO = {'01':'tjac','02':'tjal','03':'tjap','04':'tjam','05':'tjba','06':'tjce','07':'tjdft','08':'tjes','09':'tjgo','10':'tjma','11':'tjmt','12':'tjms','13':'tjmg','14':'tjpa','15':'tjpb','16':'tjpr','17':'tjpe','18':'tjpi','19':'tjrj','20':'tjrn','21':'tjrs','22':'tjro','23':'tjrr','24':'tjsc','25':'tjse','26':'tjsp','27':'tjto'};
L.tjDaUF = uf => uf==='DF' ? 'tjdft' : 'tj'+uf.toLowerCase();
