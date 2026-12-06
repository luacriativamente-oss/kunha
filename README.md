# Kunhã · proteção digital para mulheres

*Kunhã* é a palavra tupi para "mulher".

PWA que reúne os três protótipos (Rastro, Prova Delas e Abrigo Digital) numa só plataforma, com acessibilidade completa.
HTML, CSS e JavaScript puros, sem build. Instala no celular e funciona sem internet depois do primeiro acesso.

## Módulos
Tela inicial: "O que está acontecendo?", com cinco botões grandes. Menu de baixo com 4 itens (Início · Socorro · Meus registros · Ajuda); Configurações na engrenagem do topo; "Sair rápido" sempre no topo; "Ouvir esta tela" em todas as telas. Texto em linguagem simples: frases curtas, sem siglas na primeira camada, o que é avançado fica em "Ver mais".

A tela inicial pergunta "Como posso te ajudar hoje?". A ordem põe o aprender e a prevenção primeiro: aulas (em destaque), golpe do amor, me proteger, vigilância, me atacaram e, por último, "Estou em perigo" com 190, 180 e WhatsApp 180. A aba vermelha "Socorro" e o "Sair rápido" ficam a um toque em todas as telas. As ilustrações são próprias (`js/ilustra.js`, SVG leve na paleta do app).

| Botão / tela | O que faz | Real ou guiado |
|---|---|---|
| Estou em perigo (Socorro, `#/sos`) | Botão SOS: SMS com a localização para até 5 pessoas de confiança ("Toque no SOS. Depois toque em ENVIAR"), ligar 190 e 180. Sem contato, pede primeiro "Escolha 1 pessoa de confiança". Mensagem e envio automático do celular em "Ver mais" | Real |
| Me atacaram na internet (`#/agir`) | Pergunta de segurança, 9 opções em frase simples (pergunta separada se a pessoa tem menos de 18 anos), prazo de referência para resposta da plataforma (2 h, 6 h ou 24 h, Decreto 12.976/2026, arts. 7º, § 1º, e 12) mostrado depois da escolha, prova com marca de que não foi mudada (SHA-256 no celular), "O que aconteceu" (pode ser falado), "Onde foi" e "Link ou @" são obrigatórios para gerar o pedido; sem eles, salva como rascunho para completar depois, pedido para o site apagar pelo Decreto 12.976/2026, contagem do tempo, "O que já aconteceu", pasta com minhas provas (.txt, PDF) | Real (nada é enviado) |
| Meus registros (`#/casos`) | Registros salvos se ela quiser, protegidos com senha (AES-256-GCM, PBKDF2, 250 mil iterações) | Real |
| Não caia no golpe do amor ("Antes do Match", `#/match`; também `#/golpe-do-amor` e `#/verificar`) | Substitui "Quem é ele?". Marque o que você tem (11 itens com ilustração: foto, nome, CPF, Justiça, estado civil, profissão, empresa, investimento, telefone, link, perfil). Cada cartão traz passos, sites oficiais e três caixas: o que confirma, o que não confirma, quando parar. Ferramentas automáticas dentro dos cartões: consulta pelo nome no **Comunica PJe (CNJ)**, feita direto do celular (a API do CNJ recusa servidores fora do Brasil; a função `/pessoa` fica como reserva e, se tudo falhar, a tela oferece os links para consulta manual), processo no CNJ (**API Pública do DataJud**), CNPJ com sócios (**BrasilAPI**), DDD, CPF (conta no celular), buscas prontas no Google pelo nome (nada é salvo). Semáforo da conversa (4 sinais graves, 7 de atenção), Proteja-se, Já aconteceu (Pix/MED, provas, delegacia, StopNCII) e Apoio (Acolhe Mais, CVV 188, 180, 190). `#/verificar/<ferramenta>` abre o cartão certo | APIs reais + links oficiais |
| Vou me encontrar com ele (`#/encontro`) | Plano enviado por WhatsApp/SMS com localização para os mesmos contatos do Socorro; "Avisar que estou bem" com alerta, vibração e notificação | Real |
| Acho que estão me vigiando (`#/vigilancia`) | Um botão: no site, "Checar meu celular passo a passo" (o site não varre o celular sozinho); no app Android, "Verificar meu celular agora". No app Android (ponte `window.KunhaNative`), olha o celular sozinho: apps escondidos, instalados fora da loja, que leem notificações ou a tela, administradores, modo desenvolvedor, senha de bloqueio, VPN. Mostra Risco alto/médio/baixo, um cartão por app com "Ver este app" e "Remover" (antes, o aviso de ligar 180), contas para olhar (Google, WhatsApp) que ficam lembradas, "Registrar o que achei" e "Última verificação: há N dias". No site: Teste rápido do navegador + passo a passo do Android ou iPhone (Verificação de Segurança da Apple primeiro), com cada passo lembrado (feito, encontrei algo, fica para depois) e "Continuar de onde parei" no início. Perguntas uma por tela continuam como opção | App Android: real. Site: guiado + verificações do navegador |
| Quero me proteger (`#/protecao`) | 12 passos fáceis; treino contra golpes com 4 conversas | Real |
| Quero aprender a usar o celular ("Celular sem medo", `#/aprender`, também `#/aulas`) | 25 aulas de 2 minutos em 5 trilhas: Primeiros passos, Golpes: como perceber, Minha conta segura, Se acontecer comigo, Ajudar uma amiga. Cada aula tem passos curtos com ícone, Android ou iPhone quando muda, "Faça agora", pergunta rápida com retorno gentil, "Aprendi" e "Mandar para uma amiga" (link neutro para a aula). Progresso "Você aprendeu X de 25" guardado só se ela quiser. Funciona sem internet. Texto próprio, inspirado nos guias da Chayn e da PEN America | Real (conteúdo local) |
| Ajuda (`#/ajuda`) | 190, 180, 180 no WhatsApp, Disque 100, SaferNet | Real |
| Configurações (`#/config`) | Guardar neste celular, senha, apagar tudo, disfarce do Sair rápido, pessoa de confiança (a mesma lista do Socorro), demonstração | Real |
| Sair rápido | Botão no topo ou Esc duas vezes; abre a previsão do tempo (troca o histórico da aba) ou lista de compras disfarçada. Com disfarce, volta para a tela da frente e tranca. No app Android, fecha o app | Real |
| Disfarce do app (Configurações) | Seis opções: Kunhã, Receitas, Calculadora, Tempo, Beleza, Notas. No app Android troca o ícone na hora. No site troca nome, ícone e manifesto (`manifest-<nome>.webmanifest`); é preciso instalar de novo. "Abrir disfarçado" mostra um app que funciona: calculadora (código ou senha + "=" abre), receitas, previsão do tempo, loja de beleza, notas (3 toques ou segurar 1 segundo no título). Escolha guardada em `lumina.disfarce`, fora da senha | Real |

Os endereços antigos continuam funcionando (`#/agir`, `#/casos`, `#/verificar`, `#/vigilancia`, `#/protecao`, `#/treino`, `#/encontro`, `#/ajuda`, `#/config`, `#/menor`). O endereço do proxy do DataJud não aparece mais na tela: o padrão é o mesmo endereço do app, e quem publica pode definir outro em `js/config.js`.

## Central de acessibilidade (botão roxo com o símbolo internacional de acessibilidade, ou Alt + A)
Primeiro nível: Letra maior, Ouvir a tela, Mais contraste. O resto fica em "Mais opções".
Perfis: baixa visão, cegueira, dislexia, autismo, TDAH, surdez, mobilidade nas mãos, epilepsia, pessoa idosa.
Recursos: tamanho do texto, altura de linha, espaçamento entre letras e palavras, fonte OpenDyslexic, fonte Atkinson Hyperlegible, alto contraste, tema claro/escuro, filtros para protanopia, deuteranopia e tritanopia, tons de cinza, inversão, cores suaves, destacar links e títulos, cursor grande, alvos grandes, parar animações, ocultar imagens, modo calmo, guia e máscara de leitura, ler a página e ler ao tocar (voz em português), prévia em braille (Grau 1), Libras com o **VLibras** oficial do Governo Federal, alertas visuais, comandos de voz, clique por permanência e **controle pela cabeça** (câmera frontal com MediaPipe, processado só no aparelho: mover a cabeça aponta, abrir a boca clica).

## Limites honestos (para o pitch)
- **Estado civil:** não existe API pública no Brasil. O app leva à certidão no Registro Civil e à busca de proclamas.
- **Busca de processos por nome:** a API pública do CNJ não permite (protege as partes). Por número, a consulta é automática.
- **Espião no celular:** nenhum site pode ler outros apps do celular (proteção do Android e do iOS). Por isso a varredura é guiada. Para análise técnica: TinyCheck, MVT.
- **Linha braille física:** o navegador não fala direto com ela. Funciona por meio do leitor de tela do aparelho (TalkBack, VoiceOver, NVDA), e o app é compatível.
- **Comandos de voz:** Chrome e Edge. **VLibras, controle pela cabeça e fontes:** precisam de internet no primeiro uso.
- **Nada vai para servidor**, a não ser as consultas que a usuária faz (CNJ, BrasilAPI). Sem login, sem banco de dados.

## Rodar no computador
    python3 -m http.server 8000
Abra http://localhost:8000. A consulta ao CNJ precisa do proxy (abaixo); o resto funciona localmente.

## Publicar
**Netlify (recomendado):** o `netlify.toml` publica o app e a função `netlify/functions/datajud.mts`, que atende `/datajud/:tribunal` no mesmo endereço. Nada a configurar.

**Cloudflare Workers (alternativa):** `node tools/build-worker.mjs` gera `dist/lumina-worker.js` (nome técnico mantido), com o app e o proxy juntos. Publique com `npx wrangler deploy dist/lumina-worker.js --name lumina`. A pasta `worker/` tem um proxy avulso.

## Instalar no celular
Android (Chrome): menu ⋮ > Instalar app. iPhone (Safari): Compartilhar > Adicionar à Tela de Início.

## Identidade visual: "Clareira"
Luz do dia, clareza total: cada passo é óbvio, cada número é grande.
- **Paleta:** Branco `#FFFFFF`, Nuvem `#F3F5F9` (superfícies), Tinta `#120D1F` (texto, saída rápida, cartão do prazo), Grafite `#566074` (texto secundário), Roxo escuro `#4C1D95` (único acento: ação principal, seleção, progresso), Lilás claro `#F1EBFB`. Sinal `#D0301A` só para 190 e alertas de risco (texto em `#C42B12`). Tema escuro: Tinta `#120D1F`, superfícies `#1B1529`, roxo `#7C4DDB` para preenchimento e `#C9B5F5` para texto (contraste AA). Alto contraste preto/branco/amarelo (e azul/preto no tema claro) continua disponível.
- **Tipografia:** Inter Tight (títulos, números, botões) e Instrument Sans (texto), pelo Google Fonts. Atkinson Hyperlegible e OpenDyslexic ficam disponíveis na central de acessibilidade.
- **Ícones:** [Lucide](https://lucide.dev) (licença ISC), sem fundos em quadrado. O símbolo internacional de acessibilidade é desenhado no mesmo traço.
- **Marca:** a palavra "Kunhã" em Inter Tight ExtraBold, com o "ã" em roxo escuro. O ícone do app é um "ã" branco sobre roxo escuro (`icons/`, gerado com Pillow).
- **Movimento:** no app, transições de no máximo 180 ms; nada se move com "Reduzir movimento" do sistema, com o recurso "Sem animações" ou no modo calmo. Na página de apresentação (`landing.html`): título entra palavra por palavra, as telas se abrem em leque com a rolagem, a barra de prazo se preenche e os números 2h/6h/24h contam do zero.
- As chaves internas de armazenamento (`lumina`, `lumina.enc`, `lumina.tema`, `lumina.a11y`) e os eventos `lumina:*` mantêm o nome antigo para não perder dados já salvos.

## Estrutura
`index.html` · `landing.html` (apresentação) · `img/` · `css/app.css` · `js/data.js` (conteúdo) · `js/app.js` (telas, cofre cifrado, APIs) · `js/a11y.js` (acessibilidade) · `sw.js` · `manifest.webmanifest` · `netlify/functions/datajud.mts` · `worker/` · `tools/`

## Equipe
**Ctrl+Alt+Delas**
Ana Paula Lustosa Vieira - Jaqueline Alves dos Santos - Luana Teixeira Costa - Ozândia Castilho Martins.

Projeto independente, sem vínculo com órgãos públicos. Não substitui orientação jurídica.
