// Gera a pasta dist/ trocando {{WHATSAPP_URL}} e {{MAPS_URL}} pelos valores das variáveis de ambiente.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync } from 'node:fs';

const numero = (process.env.WHATSAPP_NUMBER || '').replace(/\D/g, '');   // só dígitos, com 55 + DDD
const mapa = (process.env.MAPS_URL || '').trim();
const mensagem = process.env.WHATSAPP_MESSAGE ||
  'Olá! Vi o Sumaúma Reserve e gostaria de saber mais.';

const erros = [];
if (!/^55\d{10,11}$/.test(numero)) erros.push('WHATSAPP_NUMBER inválido. Use 55 + DDD + número, só dígitos (ex.: 5599999999999).');
if (!/^https:\/\//.test(mapa)) erros.push('MAPS_URL ausente ou inválida. Use o link completo do Google Maps (https://...).');
if (erros.length) {
  console.error('\nBuild interrompido:\n- ' + erros.join('\n- ') + '\n');
  process.exit(1);   // evita publicar a página com link quebrado
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const whatsapp = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

let html = readFileSync('src/index.html', 'utf8')
  .replaceAll('{{WHATSAPP_URL}}', esc(whatsapp))
  .replaceAll('{{MAPS_URL}}', esc(mapa));

mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', html);
for (const f of readdirSync('src')) if (f !== 'index.html') copyFileSync(`src/${f}`, `dist/${f}`);
console.log('Build ok: dist/index.html');
