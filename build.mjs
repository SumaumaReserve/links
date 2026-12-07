// Gera a pasta dist/ trocando {{WHATSAPP_URL}} e {{MAPS_URL}} pelos valores das variáveis de ambiente.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync } from 'node:fs';

// WHATSAPP_NUMBER aceita:
// - só o número (5599999999999);
// - um link do WhatsApp (https://wa.me/5599999999999?text=... ou https://api.whatsapp.com/send?phone=...&text=...);
// - qualquer outro link https (ex.: link de rastreamento como tintim.link), usado do jeito que está.
const bruto = (process.env.WHATSAPP_NUMBER || '').trim();
let numero = bruto.replace(/\D/g, '');   // só dígitos, com 55 + DDD
let mensagemDoLink = '';
let linkDireto = '';
if (/^https?:\/\//i.test(bruto)) {
  try {
    const u = new URL(bruto);
    const ehWhatsApp = /(^|\.)wa\.me$|(^|\.)whatsapp\.com$/i.test(u.hostname);
    if (ehWhatsApp) {
      const doCaminho = u.hostname.endsWith('wa.me') ? u.pathname.replace(/\D/g, '') : '';
      numero = (u.searchParams.get('phone') || doCaminho).replace(/\D/g, '');
      mensagemDoLink = u.searchParams.get('text') || '';
    } else if (u.protocol === 'https:') {
      linkDireto = u.href;
    } else {
      numero = '';
    }
  } catch { numero = ''; }
}
const mapa = (process.env.MAPS_URL || '').trim();
const mensagem = process.env.WHATSAPP_MESSAGE || mensagemDoLink ||
  'Olá! Vi o Sumaúma Reserve e gostaria de saber mais.';

const erros = [];
if (!linkDireto && !/^55\d{10,11}$/.test(numero)) erros.push('WHATSAPP_NUMBER inválido. Use 55 + DDD + número, só dígitos (ex.: 5599999999999), ou um link https completo.');
if (!/^https:\/\//.test(mapa)) erros.push('MAPS_URL ausente ou inválida. Use o link completo do Google Maps (https://...).');
if (erros.length) {
  console.error('\nBuild interrompido:\n- ' + erros.join('\n- ') + '\n');
  process.exit(1);   // evita publicar a página com link quebrado
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const whatsapp = linkDireto || `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

let html = readFileSync('src/index.html', 'utf8')
  .replaceAll('{{WHATSAPP_URL}}', esc(whatsapp))
  .replaceAll('{{MAPS_URL}}', esc(mapa));

mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', html);
for (const f of readdirSync('src')) if (f !== 'index.html') copyFileSync(`src/${f}`, `dist/${f}`);
console.log('Build ok: dist/index.html');
