# prisma-extension-randomy

A Prisma extension that adds random record selection capability to all your models.

## Features

- 🎲 Get random records from any Prisma model
- 🔍 Support for `where` filters
- 📦 Support for `select` projections
- 🚀 Works with PostgreSQL and SQLite
- 💪 Full TypeScript support
- ⚡ Efficient random selection using database-level randomization

## Installation
```bash
npm install prisma-extension-randomy
```

## Usage

### Basic Setup
```typescript
import { PrismaClient } from '@prisma/client'
import { prismaExtensionRandomy } from 'prisma-extension-randomy'

const prisma = new PrismaClient().$extends(prismaExtensionRandomy)
```

### Examples

#### Get random records
```typescript
// Get 5 random users
const randomUsers = await prisma.user.findRandom({
  take: 5
})
```

#### With select
```typescript
// Get 3 random users with only specific fields
const randomUsers = await prisma.user.findRandom({
  take: 3,
  select: {
    id: true,
    name: true,
    email: true
  }
})
```

#### With where filter
```typescript
// Get 10 random active users
const randomActiveUsers = await prisma.user.findRandom({
  take: 10,
  where: {
    isActive: true
  }
})
```

#### Combined filters and selections
```typescript
// Get 5 random verified users with specific fields
const randomVerifiedUsers = await prisma.user.findRandom({
  take: 5,
  where: {
    verified: true,
    role: 'CUSTOMER'
  },
  select: {
    id: true,
    name: true,
    avatar: true
  }
})
```

## API Reference

### `findRandom(options)`

Returns an array of random records from the model.

#### Parameters

- **`take`** (required): `number` - Number of random records to return
- **`select`** (optional): Prisma select object - Fields to include in the result
- **`where`** (optional): Prisma where object - Filter conditions

#### Returns

Returns a `Promise` that resolves to an array of records matching your query.

## How It Works

The extension uses database-level randomization (`ORDER BY RANDOM()`) for efficient random selection:

1. Fetches random IDs from the database
2. Retrieves full records using Prisma's `findMany` with the random IDs
3. Applies any `where` filters and `select` projections

This approach ensures good performance even with large datasets.

## Requirements

- Prisma 7.x or higher
- PostgreSQL or SQLite database
- Node.js 18 or higher

## Limitations

- Requires an `id` field on your models (Prisma default)
- `ORDER BY RANDOM()` syntax is supported by PostgreSQL and SQLite

## TypeScript Support

This extension is written in TypeScript and provides full type safety:
```typescript
// TypeScript will infer the correct return type
const users = await prisma.user.findRandom({
  take: 5,
  select: {
    id: true,
    name: true
  }
})
// users is typed as: { id: string | number, name: string }[]
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

ISC

## Author

[fifou1165](https://github.com/fifou1165)

## Links

- [GitHub Repository](https://github.com/fifou1165/prisma-extension-randomy)
- [NPM Package](https://www.npmjs.com/package/prisma-extension-randomy)
- [Report Issues](https://github.com/fifou1165/prisma-extension-randomy/issues)