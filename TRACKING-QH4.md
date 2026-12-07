# Rastreamento | M Genesys Marmoraria

Os slots são iguais em `index.html`, `obrigado.html` e `404.html`. Procure por `[QH4 SLOT`.

| Slot | Onde | O que colar |
|---|---|---|
| 1 | `<head>`, o mais alto possível | Script do Google Tag Manager |
| 2 | `<head>` | Metas de verificação de domínio (Meta, Search Console) |
| 3 | `<head>` | Meta Pixel direto, **só se não usar GTM** |
| 4 | `<head>` | gtag.js do Google Ads / GA4, **só se não usar GTM** |
| 5 | Logo depois do `<body>` | `<noscript>` do GTM |
| 6 | Antes do `</body>` | Scripts de terceiros (chat, heatmap, CRM) |
| 7 | `assets/js/tracking.js` | Número do WhatsApp, URL do webhook (Apps Script) e rótulos de conversão |
| 8 | `obrigado.html`, antes do `</body>` | Evento de conversão da página de obrigado, **só se não usar GTM** |

## Usando GTM (recomendado)

Crie acionadores de **Evento personalizado** com os nomes abaixo:

- `generate_lead` → conversão de Lead (Google Ads + Meta `Lead`)
- `whatsapp_click` → conversão de contato (use `wa_local` como variável da camada de dados)
- `thank_you_view` → conversão por página de obrigado (alternativa ao generate_lead)
- `form_start` → micro conversão / público

## Sem GTM

1. Cole o Pixel no slot 3 e o gtag no slot 4.
2. Em `tracking.js`, preencha `conversoes.lead` e `conversoes.whatsapp` com o `send_to` do Google Ads.
3. A função `qh4Track` já dispara `gtag('event','conversion')` e `fbq('track','Lead' / 'Contact')` quando essas funções existem.

## Webhook

`webhook: ""` em `tracking.js`. Ao preencher com a URL do Apps Script, o formulário envia nome, WhatsApp, cidade, ambiente, material, detalhes, origem e página por POST antes de ir para a página de obrigado.
