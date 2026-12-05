# Kunhã · proteção digital para mulheres

*Kunhã* é a palavra tupi para "mulher".

PWA que reúne os três protótipos (Rastro, Prova Delas e Abrigo Digital) numa só plataforma, com acessibilidade completa.
HTML, CSS e JavaScript puros, sem build. Instala no celular e funciona sem internet depois do primeiro acesso.

## Módulos
| Módulo | O que faz | Real ou guiado |
|---|---|---|
| Agir agora | Triagem de risco, 9 tipos de violência, prova com SHA-256 calculado no aparelho, notificação pelo Decreto 12.976/2026, contagem do prazo, linha do tempo, dossiê (.txt, PDF) | Real (nada é enviado) |
| Meus casos | Casos salvos opcionalmente, com PIN e criptografia AES-256-GCM (PBKDF2, 250 mil iterações) | Real |
| Verificar antes de confiar | Processo pelo número na **API Pública do DataJud (CNJ)**; CNPJ e sócios na **BrasilAPI (Receita)**; DDD na **BrasilAPI**; CPF validado no aparelho; consultas por nome abertas já preenchidas (TJ da UF, BNMP, Escavador, Jusbrasil, Portal da Transparência, proclamas); busca reversa de foto; estado civil pelo Registro Civil | APIs reais + links oficiais |
| Estou sendo vigiada? | 12 sinais com pontuação de risco; varredura guiada Android, iPhone e contas (WhatsApp, Gmail, Instagram…); Raio-X automático do navegador | Guiado + verificações reais do navegador |
| Encontro seguro | Plano enviado por WhatsApp/SMS com localização; check-in com alerta, vibração e notificação | Real |
| Proteção | Blindagem com 12 missões; treino antigolpe com 4 cenários | Real |
| Ajuda | 190, 180, 180 no WhatsApp, Disque 100, SaferNet | Real |
| Saída rápida | Botão ou Esc duas vezes; abre a previsão do tempo (troca o histórico da aba) ou lista de compras disfarçada | Real |

## Central de acessibilidade (botão azul com o símbolo internacional de acessibilidade, ou Alt + A)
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

Projeto independente, sem vínculo com órgãos públicos. Não substitui orientação jurídica.
