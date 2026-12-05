// Configuração pública da Lumina.
// datajudProxy: endereço do proxy (pasta worker/) que repassa consultas à API Pública do DataJud (CNJ).
// A API do CNJ não libera chamadas diretas do navegador (CORS), por isso o proxy é necessário.
// Também pode ser definido pela própria usuária em Configurações.
window.LUMINA_CONFIG = {
  datajudProxy: ''
};
