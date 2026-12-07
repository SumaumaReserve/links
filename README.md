# Sumaúma Reserve – página de links

Estrutura: `src/index.html` (modelo), `src/og-image.jpg`, `build.mjs` (troca os links) e `package.json`.

## Na Vercel
1. Importe o projeto. Framework Preset: **Other**.
2. Build Command: `npm run build`. Output Directory: `dist`.
3. Em Settings > Environment Variables, crie:
   - `WHATSAPP_NUMBER`: 55 + DDD + número, só dígitos (ex.: 5599999999999), um link do WhatsApp (wa.me / api.whatsapp.com) ou outro link https completo (ex.: link de rastreamento), usado do jeito que está
   - `MAPS_URL`: link completo do pin (Google Maps > Compartilhar > Copiar link)
   - `WHATSAPP_MESSAGE` (opcional): texto pré-preenchido
4. Em Settings > Domains, adicione `sumaumareserve.com.br`.

Para mudar um link depois, edite a variável e faça **Redeploy** (a troca acontece no build).
Se uma variável faltar ou estiver inválida, o build falha de propósito, em vez de publicar link quebrado.

## Teste local
`WHATSAPP_NUMBER=5599999999999 MAPS_URL=https://maps.app.goo.gl/abc npm run build`
