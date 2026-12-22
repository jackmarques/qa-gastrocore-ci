// Lê o relatório JSON do Playwright e imprime um resumo em Markdown.
// O workflow redireciona a saída para $GITHUB_STEP_SUMMARY.
import { existsSync, readFileSync } from 'node:fs';

const arquivo = 'test-results/results.json';
const navegador = process.env.BROWSER ?? 'todos';

console.log(`## 🎭 Playwright: ${navegador}\n`);

if (!existsSync(arquivo)) {
  console.log('⚠️ Os testes não chegaram a rodar. Veja o log das etapas anteriores.');
  process.exit(0);
}

const { stats, suites } = JSON.parse(readFileSync(arquivo, 'utf8'));
const icones = { expected: '✅ passou', unexpected: '❌ falhou', flaky: '⚠️ instável', skipped: '⏭️ pulado' };

console.log('| ✅ Passou | ❌ Falhou | ⚠️ Instável | ⏭️ Pulado | ⏱️ Duração |');
console.log('| --- | --- | --- | --- | --- |');
console.log(
  `| ${stats.expected} | ${stats.unexpected} | ${stats.flaky} | ${stats.skipped} | ${(stats.duration / 1000).toFixed(1)}s |\n`,
);

console.log('| Cenário | Resultado |');
console.log('| --- | --- |');
const listar = (suite) => {
  for (const spec of suite.specs ?? []) {
    for (const teste of spec.tests) {
      console.log(`| ${spec.title.replaceAll('|', '\\|')} | ${icones[teste.status]} |`);
    }
  }
  (suite.suites ?? []).forEach(listar);
};
suites.forEach(listar);
