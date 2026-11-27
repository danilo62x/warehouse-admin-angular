# EstokPanel — Armazém & WMS / Angular

[Read in English](./README.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE) ![Free](https://img.shields.io/badge/price-free-brightgreen)

Painel administrativo Angular 19 + Tailwind para o nicho "Armazém & WMS". Dashboard com KPIs do segmento, sidebar do nicho, páginas de listagem (Produtos, Movimentações, Endereços, Compras) com dados mock pt-BR, dark mode e layout responsivo. Mesmo design da família Tailwind Admin, adaptado ao vertical.

## Destaques

- Admin Angular + Tailwind CSS 4 (mesmo visual da família)
- Dashboard com KPIs/gráfico do nicho Armazém & WMS
- Páginas de listagem: Produtos, Movimentações, Endereços, Compras
- Sidebar do nicho + dark mode + responsivo
- Dados mock pt-BR realistas

## Telas em destaque

- Dashboard: KPIs e gráfico do nicho
- Listagens: Tabelas com filtros e badges
- Login: Auth + tema claro/escuro

## Stack

- Angular 19
- TypeScript
- RxJS
- Tailwind CSS 4

## Requisitos

- Node.js 20 ou mais novo, com npm

## Como rodar

```bash
npm install
npm run dev
```

O servidor de desenvolvimento mostra a URL local para abrir.

Conta de demonstração:

- `admin@template.com` / `admin123`
- `user@template.com` / `user123`

## Build de produção

```bash
npm run build
```

Gera o pacote de produção em `dist/`; para conferir localmente, `npm run preview`. Qualquer hospedagem estática serve; para as rotas no cliente, redirecione caminhos desconhecidos para `index.html`.

## Estrutura do projeto

```
src/app/
├── components/  landing, layout, ui
├── core/  guards, services
├── pages/
```

## Outras tecnologias

Este template também existe em outras 4 tecnologias. Todas são gratuitas:

- React 19: https://github.com/danilo62x/warehouse-admin-react
- Vue 3: https://github.com/danilo62x/warehouse-admin-vue3
- Laravel 11 + Filament v3: https://github.com/danilo62x/warehouse-admin-laravel
- HTML estático: https://github.com/danilo62x/warehouse-admin-html

Mais templates gratuitos (painéis admin, sistemas por segmento e apps Flutter): https://github.com/danilo62x?tab=repositories

## Licença

[MIT](./LICENSE), copyright 2026 Danilo Quinelato.
