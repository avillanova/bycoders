# BYCODERS

Uma suíte de testesescrita com Playwright (TypeScript) para automatizar fluxos da aplicação.

## Pré-requisitos
- Node.js (recomenda-se LTS — ex.: 18.x ou 20.x)
- npm (vem com o Node.js) ou pnpm/yarn se preferir
- macOS / Linux / Windows (os comandos aqui assumem shell compatível com zsh/bash)

## Quick start
1. Clone o repositório

2. Instale dependências:

   ```bash
   npm install
   ```

3. Instale os navegadores do Playwright (recomendado Chromium para a suíte atual):

   ```bash
   npx playwright install chromium
   ```

4. Crie um arquivo `.env` no root com as variáveis necessárias (exemplo abaixo).

## Variáveis de ambiente
Crie um arquivo `.env` com pelo menos a variável abaixo:

```
BASE_URL=https://seu-host-de-teste.example
```

Você também pode definir variáveis locais via export (macOS/Linux):

```bash
export BASE_URL=https://seu-host-de-teste.example
```

## Executando os testes
- Executar toda a suíte (headless):

```bash
npx playwright test
```

- Executar em modo headed (com navegador visível):

```bash
npx playwright test --headed
```

- Executar com geração de relatorio html e visualizar o relatório
```bash
CI=true npx playwright test --headed
npx playwright show-report
```

## Estrutura
- `tests/` — arquivos `.spec.ts` com os testes
- `playwright.config.ts` — configuração do Playwright
- `package.json` — scripts e dependências