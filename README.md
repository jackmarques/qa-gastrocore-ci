# QA GastroCore CI

[![QA E2E](https://github.com/jackmarques/qa-gastrocore-ci/actions/workflows/qa-e2e.yml/badge.svg?branch=main)](https://github.com/jackmarques/qa-gastrocore-ci/actions/workflows/qa-e2e.yml)

Testes E2E em Playwright do [GastroCore Lab](https://lab.gastrocore.cesic.com.br), executados no GitHub Actions.

## Estratégia da esteira

Os testes rodam a cada `push` e `pull_request` na `main`, para detectar regressões antes e depois do merge, e toda noite às 02:30 (05:30 UTC), porque o Lab pode mudar sem que este repositório mude.
Também é possível rodar manualmente em **Run workflow**, escolhendo o navegador.
A matrix cobre Chromium, Firefox e WebKit com `fail-fast: false`, para que a falha de um não esconda o resultado dos outros.
O job tem `timeout-minutes` para não ficar preso, e o `concurrency` cancela execuções antigas do mesmo branch.
O relatório HTML é publicado mesmo em caso de falha (`if: always()`) e fica disponível por 7 dias.

## Cenários

| Arquivo | O que valida |
| --- | --- |
| `login.spec.ts` | Login vazio não é enviado; nutricionista entra e sai da conta |
| `cardapio.spec.ts` | Navegação entre semanas do cardápio |
| `fichas-tecnicas.spec.ts` | Busca de receitas, com e sem resultado |
| `kds.spec.ts` | Cozinheiro acessa o KDS e não vê valores em R$ |

Os testes só leem dados, pois o ambiente é compartilhado. O acesso usa os perfis de teste exibidos na tela inicial do Lab, então não há senhas no repositório.

## Rodar localmente

```bash
npm ci
npx playwright install
npm test
npm run report
```

Para apontar para outro ambiente, defina a variável `BASE_URL`.
