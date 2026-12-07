/* =====================================================================
   [QH4 SLOT 7] CONFIGURAÇÃO DE RASTREAMENTO E CONTATO
   ---------------------------------------------------------------------
   Edite só este bloco. Ele é lido pela index, pela obrigado e pela 404.
   - whatsapp: número com DDI + DDD, só dígitos
   - webhook: URL do Google Apps Script (deixe "" para mandar direto ao WhatsApp)
   - conversoes: rótulos do Google Ads (send_to) se não usar GTM
   ===================================================================== */
window.QH4_CONFIG = {
  cliente: "M Genesys Marmoraria",
  whatsapp: "5524999810810",
  mensagemPadrao: "Olá, vim pelo site da Gênesys e quero um orçamento.",
  mensagemObrigado: "Olá, acabei de preencher o formulário no site. Aguardo mais informações.",
  webhook: "",
  conversoes: {
    lead: "",        // ex.: "AW-XXXXXXXXX/abcDEF123"
    whatsapp: ""     // ex.: "AW-XXXXXXXXX/ghiJKL456"
  }
};

window.dataLayer = window.dataLayer || [];
window.qh4Track = function (evento, dados) {
  var payload = Object.assign({ event: evento }, dados || {});
  window.dataLayer.push(payload);
  try {
    var c = window.QH4_CONFIG.conversoes;
    if (typeof gtag === "function") {
      if (evento === "generate_lead" && c.lead) gtag("event", "conversion", { send_to: c.lead });
      if (evento === "whatsapp_click" && c.whatsapp) gtag("event", "conversion", { send_to: c.whatsapp });
    }
    if (typeof fbq === "function") {
      if (evento === "generate_lead") fbq("track", "Lead");
      if (evento === "whatsapp_click") fbq("track", "Contact");
    }
  } catch (e) {}
};

window.qh4WaLink = function (texto) {
  return "https://wa.me/" + window.QH4_CONFIG.whatsapp + "?text=" + encodeURIComponent(texto || window.QH4_CONFIG.mensagemPadrao);
};
