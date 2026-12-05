# Kunhã para Android

App Android da Kunhã. Ele abre o mesmo site da Kunhã, mas com os arquivos **dentro do app**
(funciona sem internet) e com duas coisas que um site não consegue fazer:

1. **"Estão me espionando?"**: um botão que confere sozinho o celular, procurando sinais de
   programa espião (stalkerware) e de alguém com acesso demais ao aparelho.
2. **Disfarce de verdade do ícone**: o ícone e o nome na tela de apps podem virar
   "Receitas", "Calculadora", "Tempo", "Beleza" ou "Notas".

Também: bloqueia print da tela do app (e a miniatura em "apps recentes"), tem saída rápida
que tira o app da lista de recentes, e nada do app vai para backup na nuvem.

## O que a verificação confere

Tudo acontece **só no celular**. Nada é enviado para lugar nenhum. A lista de programas
espiões já vem dentro do app.

- **Apps instalados fora da loja oficial** (Play Store, Galaxy Store, etc.).
- **Apps escondidos**, que não aparecem na tela de apps.
- **Nomes e assinaturas de programas espiões conhecidos** (mSpy, FlexiSPY, Cocospy/Spyic,
  TheTruthSpy, Hoverwatch, XNSPY, KidsGuard, Cerberus, Mobile Tracker Free e centenas de outros).
- Quem é **administrador do celular**.
- Quem usa **acessibilidade** (pode ver e tocar na tela por você).
- Quem **lê suas notificações** (e com elas, suas mensagens).
- Quem tem **acesso ao uso de apps** e quem pode **instalar outros apps**.
- Apps com **localização mesmo fechado, microfone, câmera, SMS, ligações, contatos**.
- O aparelho: tem senha de bloqueio? Opções de desenvolvedor ou depuração USB ligadas?
  Sinais de root? VPN ativa? Data da atualização de segurança.

O resultado vem em três níveis: **alto**, **médio** ou **baixo**, com motivos em
linguagem simples para cada app.

### Limites (importante dizer para ela)

- **Não enxerga tudo.** Um programa novo, com nome desconhecido, pode passar.
  Resultado "baixo" **não garante** que o celular está seguro.
- **Não vê a conta**: se ele sabe a senha do Google, do iCloud ou do WhatsApp
  (WhatsApp Web), ele pode ver coisas sem nenhum app no celular. Por isso o app manda
  conferir "aparelhos conectados" na conta Google e no WhatsApp.
- **iPhone não permite** esse tipo de verificação por um app. No iPhone o site mostra
  um passo a passo manual.
- **Apagar o programa espião pode avisar o agressor** e aumentar o risco.
  Antes de remover, fale com o **Ligue 180** ou com quem está te ajudando a montar um
  plano de segurança. Às vezes é mais seguro guardar a prova primeiro.

## Para quem vai mexer no código

```
android/
  app/src/main/java/app/kunha/
    MainActivity.java   WebView, links externos, permissões, escolher arquivo, FLAG_SECURE
    KunhaBridge.java    window.KunhaNative (ponte JavaScript)
    Scanner.java        a verificação
    AssetLoader.java    serve os arquivos do site em https://appassets.androidplatform.net/assets/www/
  app/src/main/assets/stalkerware.txt        nomes de pacotes de programas espiões
  app/src/main/assets/stalkerware_certs.txt  SHA-1 dos certificados deles
  app/src/main/res/mipmap-*/                 ícones dos disfarces (gerados)
  tools/make_icons.py                        gera os ícones (Pillow)
  tools/update_stalkerware.py                junta a lista mais nova do Echap
```

- Java, sem bibliotecas externas (só o Android). minSdk 24 (Android 7), targetSdk 34.
- O site é copiado para `app/src/main/assets/www/` pela tarefa Gradle `bundleWebApp`
  (roda sozinha antes do build; a pasta não vai para o git). O `js/config.js` é trocado
  por um que aponta a consulta ao CNJ para `https://kunha.netlify.app`.
- Os arquivos são servidos em `https://appassets.androidplatform.net/assets/www/index.html`
  (mesmo esquema do `WebViewAssetLoader` do AndroidX, feito à mão para não depender de
  bibliotecas). Assim `localStorage`, câmera, localização e `fetch` para APIs https funcionam.
- Links `tel:`, `sms:`, `mailto:`, `https://wa.me/...` e qualquer site de fora abrem no app
  certo do celular, nunca dentro do WebView.
- Baixar arquivo (`<a download>` com `blob:`) abre "Salvar como"; `navigator.share`
  abre o compartilhar do Android.

### Permissão QUERY_ALL_PACKAGES

O app declara `QUERY_ALL_PACKAGES` para ver **todos** os apps instalados. Sem isso, a partir
do Android 11, programas espiões ficam invisíveis para a verificação. É o mesmo uso aceito
para antivírus e ferramentas contra stalkerware. A lista de apps nunca sai do celular.
(Se um dia o app for para a Play Store, é preciso justificar isso no formulário da loja.)

### Ponte JavaScript: `window.KunhaNative`

Só funciona dentro do app (no site comum, `window.KunhaNative` não existe).
Todos os métodos devolvem texto.

| Método | Devolve |
|---|---|
| `isNative()` | `"1"` |
| `version()` | `"1.0.0"` |
| `scan()` | JSON da verificação (abaixo) |
| `openSettings(tipo, pacote)` | `"ok"` ou `"erro"` (no erro abre as Configurações gerais) |
| `setIcon(nome)` / `getIcon()` | `"ok"`/`"erro"` / nome atual |
| `setSecure(bool)` / `isSecure()` | `"ok"` / `"1"` ou `"0"` |
| `quickExit()` | fecha e tira dos recentes |
| `saveFile(nome, mime, base64)` | usado pelo app para salvar provas |
| `share(titulo, texto)` | compartilhar do Android |

`tipo` em `openSettings`: `app`, `uninstall` (precisam de `pacote`), `admin`, `accessibility`,
`notifications`, `usage`, `security`, `developer`, `location`, `lock`, `vpn`, `apps`,
`google` (atividade do aparelho na conta Google), `whatsapp`.

Ícones (`setIcon`): `kunha`, `receitas`, `calculadora`, `tempo`, `maquiagem` (aparece como
"Beleza"), `notas`. Alguns celulares levam alguns segundos para trocar o ícone; em alguns o
app fecha ao trocar — é só abrir de novo pelo ícone novo.

`scan()`:

```json
{ "ok": true, "ts": 1733400000000,
  "device": {"model":"samsung SM-A155M","android":"14","sdk":34,"securityPatch":"2025-10-01",
             "lockSecure":true,"devOptions":false,"adb":false,"rootHints":false,
             "vpnActive":false,"unknownSourcesApps":1},
  "admins": [{"pkg":"…","label":"…","system":false}],
  "accessibility": [{"pkg":"…","label":"…","service":"…"}],
  "notificationListeners": [{"pkg":"…","label":"…"}],
  "apps": [{"pkg":"…","label":"…","installer":null,"sideloaded":true,"hidden":true,
            "system":false,"known":true,"perms":["microfone","SMS","acessibilidade"],
            "risk":"alto","reasons":["Nome de programa espião conhecido","…"]}],
  "summary": {"level":"alto","alto":1,"medio":0,"checkedApps":87,"knownList":616,"ms":420} }
```

Em erro: `{"ok":false,"error":"…"}`.

## Como gerar o APK

**Pelo GitHub (mais fácil):** todo push na `main` que mexe no app ou no site roda o
workflow `.github/workflows/android.yml`. O APK fica em *Actions → Android (APK) → Artifacts →
kunha-android-debug*. Criando uma tag `v1.0.0`, o APK também vai para *Releases*.
Antes do build, o workflow baixa a lista mais nova de programas espiões do Echap; se não
conseguir, usa a lista que já está no app.

**No computador:** abra a pasta `android/` no Android Studio e clique em *Run*, ou:

```
cd android
./gradlew assembleDebug
# APK: android/app/build/outputs/apk/debug/app-debug.apk
```

**Chave de assinatura:** sem configurar nada, cada build do GitHub usa uma chave de teste
diferente, e o Android não deixa instalar uma versão nova por cima da antiga (precisa
desinstalar antes). Para evitar isso, crie uma chave (`keytool -genkey -v -keystore kunha.jks
-alias kunha -keyalg RSA -keysize 2048 -validity 10000`) e salve nos segredos do repositório:
`KUNHA_KEYSTORE_BASE64` (o arquivo em base64), `KUNHA_KEYSTORE_PASSWORD`, `KUNHA_KEY_ALIAS`,
`KUNHA_KEY_PASSWORD`. Nunca coloque a chave no git.

**Ícones:** `python3 android/tools/make_icons.py` (precisa de Pillow) refaz todos os ícones e
as prévias em `icons/disfarce/`.

## Como instalar o APK no celular

Como o app ainda não está na Play Store, ele é instalado "à mão":

1. Baixe o arquivo `.apk` no celular (pelo navegador ou mandado por alguém de confiança).
2. Toque no arquivo. O Android vai pedir para **permitir instalar apps desconhecidos**
   para o navegador ou para o app "Arquivos". Permita só para ele.
3. Instale e abra a Kunhã.
4. **Depois de instalar, desligue de novo** "instalar apps desconhecidos"
   (Configurações → Apps → acesso especial → Instalar apps desconhecidos).

Por que isso importa: é exatamente assim que programas espiões entram no celular. Esta deve
ser a **única vez** que ela instala algo de fora da loja, e a permissão precisa ficar desligada
depois. A própria verificação da Kunhã avisa se algum app ainda pode instalar outros apps.
(A Kunhã vai aparecer como "instalada fora da loja" — ela não se lista no resultado.)

## Privacidade

- A verificação roda **só no celular**. Nenhuma lista de apps, nome ou resultado é enviado.
- O app não tem análise de uso, propaganda nem rastreamento.
- Os dados ficam só no app e **não vão para o backup** do Google.
- A tela do app não aparece em prints nem na miniatura de recentes (dá para desligar em
  Configurações do app, se ela precisar tirar print de algo).

## Créditos

Lista de programas espiões: **Echap** — [Stalkerware Indicators of Compromise](https://github.com/AssoEchap/stalkerware-indicators),
licença CC-BY 4.0. O Echap faz parte da **Coalition Against Stalkerware**
([stopstalkerware.org](https://stopstalkerware.org)). Obrigada!
