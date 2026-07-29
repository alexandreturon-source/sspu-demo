# SSPU — Sistema de Saúde Público Unificado

Protótipo demonstrativo multi-perfil para apresentação ao cliente.

## Perfis

- `/` — Landing institucional
- `/cidadao` — Carteira digital, agendamentos, vacinas, receitas e chat IA
- `/medico` — Painel clínico, fila, prontuário e sugestões de IA
- `/enfermeiro` — Triagem Manchester e medicação
- `/gestor` — Dashboard nacional (ocupação, epidemias, filas)

## Stack

- React 19 + TypeScript + Vite
- React Router
- Lucide icons
- Nginx (produção via Docker)

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Docker

```bash
docker build -t sspu-demo .
docker run -d --name sspu-demo -p 8086:80 sspu-demo
```

Acesse: `http://HOST:8086`

> Dados 100% simulados. Não conectar a bases reais sem conformidade LGPD.
