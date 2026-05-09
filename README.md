## Initialize

```bash
bash scripts/init.sh
```

## Running

```bash
docker compose up --watch
```

or

```bash
tmuxinator start
```

## Install Dependencies

```bash
pnpm up -r --workspace
```

## Add Dependency

```bash
pnpm add --filter backend uuid
```

## Generate Prisma client

```bash
turbo run db:generate
```

## Reset database to seed data

```bash
turbo run db:reset
```

## Codegen

```bash
turbo gen
```

## Reset everything

```bash
pnpm run reset-the-world
```
