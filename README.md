<h1 align="center">Inertia Table Demo</h1>
<p align="center">
  A live demo application showcasing <a href="https://github.com/forjedio/inertia-table">Inertia Table</a> - backend-driven dynamic tables for Laravel + Inertia.js.
</p>
<p align="center">
  <a href="https://inertia-table-demo.forjed.io/"><img src="https://img.shields.io/badge/demo-inertia--table--demo.forjed.io-blue" alt="Live Demo"></a>
  <a href="https://inertia-table.forjed.io/"><img src="https://img.shields.io/badge/docs-inertia--table.forjed.io-blue" alt="Documentation"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="License"></a>
</p>

## About

This is the source code for the Inertia Table demo application. It demonstrates real-world usage of the Inertia Table packages including sorting, searching, pagination, custom columns, enums, link routing, and more.

**[View the live demo](https://inertia-table-demo.forjed.io/)**

## Packages

Inertia Table is made up of three packages:

| Package | Description |
|---|---|
| [forjedio/inertia-table](https://github.com/forjedio/inertia-table) | PHP/Laravel backend - define tables, columns, sorting, and search in PHP |
| [@forjedio/inertia-table-react](https://github.com/forjedio/inertia-table-react) | React frontend components |
| [@forjedio/inertia-table-vue](https://github.com/forjedio/inertia-table-vue) | Vue frontend components |

## Local Setup

```bash
git clone https://github.com/forjedio/inertia-table-demo.git
cd inertia-table-demo

composer install
npm install

cp .env.example .env
php artisan key:generate
php artisan migrate --seed

npm run dev
php artisan serve
```

## Documentation

Full documentation is available at **[inertia-table.forjed.io](https://inertia-table.forjed.io/)**.

## License

MIT
