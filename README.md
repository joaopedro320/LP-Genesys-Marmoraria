# M Genesys Marmoraria | LP de vendas

Landing page de vendas da Gênesys Marmoraria (Volta Redonda/RJ), produto Low Ticket Stones da QH4 Growth.
O site atual (genesysmarmoraria.com.br) continua como institucional; esta LP é 100% focada em orçamento.

## Estrutura

```
index.html          LP principal
obrigado.html       Página de obrigado (dispara thank_you_view e abre o WhatsApp com a mensagem do formulário)
404.html            Página de erro personalizada
favicon.svg
robots.txt
sitemap.xml
site.webmanifest
vercel.json         Cache: HTML, CSS e JS sempre revalidam; imagens com cache de 1 dia
TRACKING-QH4.md     Onde colar GTM, Pixel e conversões
assets/css/style.css
assets/js/tracking.js   [QH4 SLOT 7] WhatsApp, webhook e rótulos de conversão
assets/js/main.js       Interações, formulário e eventos
assets/img/             Fotos reais do Instagram do cliente, tratadas e renomeadas
```

## Como publicar na Vercel

1. Descompacte o zip e suba a pasta num repositório (ou arraste a pasta em vercel.com/new).
2. Framework preset: **Other**. Sem build command. Output: raiz.
3. Depois do deploy, aponte o domínio da LP e atualize os links listados abaixo.

## Cache (importante a cada atualização)

- O `vercel.json` faz o navegador sempre conferir se o HTML, o CSS e o JS mudaram, então uma atualização aparece no próximo F5.
- Mesmo assim, a cada alteração de CSS ou JS, troque a versão nos links: `style.css?v=20261211-1`, `main.js?v=...`, `tracking.js?v=...` (em index, obrigado e 404). Isso força qualquer navegador ou CDN a baixar o arquivo novo.
- Se trocar uma foto mantendo o mesmo nome, renomeie o arquivo (ex.: `-v2.jpg`), porque as imagens ficam 1 dia em cache.

## Pendências antes de publicar

- **Domínio e canonical:** usei `https://lp.genesysmarmoraria.com.br/` como placeholder. Trocar em `index.html` (canonical, og:url, og:image, twitter:image, JSON-LD), `obrigado.html`, `robots.txt` e `sitemap.xml`.
- **Logo oficial:** marca recriada em SVG a partir do logo enviado pelo cliente (quadrado vermelho com faixas brancas cruzadas), usada no header, rodapé, obrigado, 404 e favicon. O texto "GÊNESYS / MARMORARIA" segue em HTML para trocar de cor junto com o header.
- **GTM / Pixel / Google Ads:** colar nos slots `[QH4 SLOT n]` (ver TRACKING-QH4.md).
- **Webhook (Apps Script):** está vazio. Sem webhook, o formulário monta a mensagem com todos os campos e manda direto para o WhatsApp pela página de obrigado. Com webhook, envia os dados e abre o WhatsApp com a mensagem padrão "Olá, acabei de preencher o formulário no site. Aguardo mais informações."
- **Instagram da QH4 no rodapé:** link usado `https://www.instagram.com/qh4growth/`, confirmar.
- **Endereço do showroom:** o briefing não traz o endereço da loja (só "centro de Volta Redonda"). Se o cliente passar, incluir no rodapé e no JSON-LD (`streetAddress`).
- **Bairros-alvo:** a reunião de onboarding define os bairros; se quiser, dá para citar na seção de regiões e no FAQ.

## Fonte do conteúdo

Tudo veio do briefing respondido pelo Flaviano (Google Forms) e do resumo comercial do contrato. Nada foi inventado:
- WhatsApp do briefing: (24) 99981-0810 (Gabriela, contato principal).
- Materiais em destaque: quartzitos e lâminas sinterizadas (pedido do cliente).
- Diferencial do showroom separado da produção (10 km), atendimento com hora marcada, história dos três irmãos, horários, prazo de 25 dias úteis, respostas do FAQ e o tema "conheça a pedra" (assunto que o cliente disse que não pode faltar).
- Fundo claro, paleta da marca (#fe0000, preto, #a6a6a6). Fontes: o cliente não exigiu nenhuma, mas citou Syne entre as que conhece; usei Syne nos títulos e Inter no texto.
- Avaliações: sem depoimentos escritos no briefing, então a LP só leva o botão para as avaliações reais no Google (link do briefing).
- Fotos: só as do perfil @genesys.marmoraria. As 3 fotos de @danielmariano.arq e os vídeos de terceiros da pasta não foram usados.

## Eventos de rastreamento (dataLayer)

| Evento | Quando | Parâmetros |
|---|---|---|
| `whatsapp_click` | Clique em qualquer botão de WhatsApp | `wa_local` (header, hero, pedra, arquitetos, cta-final, rodape, flutuante, obrigado, 404) |
| `form_start` | Primeiro campo preenchido | `form_id` |
| `generate_lead` | Envio do formulário | `form_id`, `cidade`, `ambiente`, `material` |
| `thank_you_view` | Carregou a página de obrigado | `form_id` |
| `image_expand` | Abriu uma foto ampliada | `image` |

Script do IVO (Funil LIA & IVO) já instalado na index e na obrigado com `data-lp="lp-genesys-marmoraria"`.

## Checklist de SEO e entrega

- [x] Title e meta description com cidade e nicho
- [x] Headline com "Marmoraria" e "perto de você"
- [x] Open Graph completo + Twitter Card (imagem 1200x630)
- [x] Canonical (trocar pelo domínio final)
- [x] JSON-LD HomeAndConstructionBusiness + FAQPage
- [x] robots.txt, sitemap.xml, site.webmanifest, vercel.json
- [x] width/height em todas as imagens e preload da imagem do hero
- [x] Página de obrigado e 404 personalizada
- [x] Botão de WhatsApp flutuante no canto direito
- [x] Todas as fotos de conteúdo abrem ampliadas (lightbox com setas, teclado, swipe e Esc)
- [x] Formulário com botão desabilitado até tudo estar válido
- [x] Rodapé "Desenvolvido por QH4 Growth"
- [x] Testado sem erros de JavaScript em desktop (1440px) e mobile (390px)
