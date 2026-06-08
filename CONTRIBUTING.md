# Contributing

## Local setup

```bash
cp .env.example .env
docker compose up --build
```

For frontend-only development:

```bash
cd frontend
npm install
npm run dev
```

## Standards

- TypeScript strict mode for frontend
- WordPress mu-plugins follow secure coding practices
- Keep GraphQL queries minimal — fetch only required fields
