import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const origem = path.join(raiz, 'downloads-src');
const destino = path.join(raiz, 'public', 'downloads');

await mkdir(destino, { recursive: true });

const arquivos = (await readdir(origem)).filter((nome) => nome.endsWith('.xlsx.b64')).sort();
if (arquivos.length === 0) {
  throw new Error('Nenhuma planilha gratuita encontrada em downloads-src.');
}

for (const arquivo of arquivos) {
  const codificado = await readFile(path.join(origem, arquivo), 'utf8');
  const conteudo = Buffer.from(codificado.replace(/\s/g, ''), 'base64');

  // XLSX é um arquivo ZIP; a assinatura inicial precisa ser PK.
  if (conteudo.length < 4 || conteudo[0] !== 0x50 || conteudo[1] !== 0x4b) {
    throw new Error(`Arquivo inválido após decodificar: ${arquivo}`);
  }

  const nomeFinal = arquivo.slice(0, -'.b64'.length);
  await writeFile(path.join(destino, nomeFinal), conteudo);
  console.log(`Download preparado: ${nomeFinal} (${conteudo.length} bytes)`);
}
