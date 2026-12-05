// Configuração pública da Kunhã.
// datajudProxy: endereço do proxy (pasta worker/) que repassa consultas à API Pública do DataJud (CNJ).
// A API do CNJ não libera chamadas diretas do navegador (CORS), por isso o proxy é necessário.
// Configuração de quem publica (não aparece na tela). Vazio: usa o mesmo endereço do app (/datajud/...).
// apkUrl: endereço para baixar o app Android. Vazio: a tela mostra "Em breve".
window.LUMINA_CONFIG = {
  datajudProxy: '',
  apkUrl: 'https://github.com/luacriativamente-oss/kunha/releases/download/android/kunha.apk'
};
