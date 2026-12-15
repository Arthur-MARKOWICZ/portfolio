// Testa que o build falha com conteúdo inválido. Roda: npm run test:build
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, symlinkSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = resolve(import.meta.dirname, '..');

function build(mutate) {
  const dir = mkdtempSync(join(tmpdir(), 'portfolio-'));
  try {
    for (const f of ['src', 'public', 'astro.config.mjs', 'package.json', 'tsconfig.json']) cpSync(join(root, f), join(dir, f), { recursive: true });
    symlinkSync(join(root, 'node_modules'), join(dir, 'node_modules'));
    mutate(dir);
    const r = spawnSync('npx', ['astro', 'build'], { cwd: dir, encoding: 'utf8' });
    return { ok: r.status === 0, out: r.stdout + r.stderr };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const proj = (dir, name) => join(dir, 'src/content/projects', name);

test('build do conteúdo de exemplo passa', () => {
  assert.equal(build(() => {}).ok, true);
});

test('projeto sem visibilidade falha', () => {
  const r = build((d) => {
    const f = proj(d, 'controle-de-rotina.yaml');
    writeFileSync(f, readFileSync(f, 'utf8').replace(/^visibility:.*$/m, ''));
  });
  assert.equal(r.ok, false);
  assert.match(r.out, /visibility/);
  assert.match(r.out, /controle-de-rotina/);
});

test('sexto projeto falha', () => {
  const r = build((d) => {
    for (let i = 4; i <= 6; i++)
      cpSync(proj(d, 'controle-de-rotina.yaml'), proj(d, `extra-${i}.yaml`));
  });
  assert.equal(r.ok, false);
  assert.match(r.out, /Limite de 5 projetos/);
});

test('cinco projetos passam', () => {
  const r = build((d) => {
    for (let i = 4; i <= 5; i++) cpSync(proj(d, 'controle-de-rotina.yaml'), proj(d, `extra-${i}.yaml`));
  });
  assert.equal(r.ok, true, r.out);
});

test('screenshot sem alt falha', () => {
  const r = build((d) => {
    const f = proj(d, 'controle-de-rotina.yaml');
    writeFileSync(f, readFileSync(f, 'utf8').replace(/^(\s+)alt:.*$/m, ''));
  });
  assert.equal(r.ok, false);
  assert.match(r.out, /alt/);
});

// shortcut: usa pdftotext (poppler, presente no ubuntu-latest); sem ele o teste é pulado, instale poppler-utils.
const hasPdftotext = spawnSync('pdftotext', ['-v']).error === undefined;
test('currículo publicado não tem telefone nem bairro', { skip: !hasPdftotext }, () => {
  const r = spawnSync('pdftotext', [join(root, 'public/cv/curriculo-arthur-markowicz.pdf'), '-'], { encoding: 'utf8' });
  assert.equal(r.status, 0);
  assert.doesNotMatch(r.stdout, /99156|\b41\s*9\d{4}|Campo Comprido|Telefone/i);
  assert.match(r.stdout, /arthurlopes25072005@gmail\.com/);
  assert.match(r.stdout, /linkedin\.com\/in\/arthur-markowicz-lopes/);
  assert.match(r.stdout, /github\.com\/Arthur-MARKOWICZ/);
});
