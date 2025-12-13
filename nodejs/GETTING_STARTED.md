# Getting Started with @hlab/tinyurl-client

This guide will help you get started with the TinyURL Node.js client library.

## Installation

### Option 1: Using npm

```bash
npm install @hlab/tinyurl-client
```

### Option 2: Using Yarn

First install Yarn (if not already installed):

```bash
# Install Yarn globally via npm
npm install --global yarn

# Verify installation
yarn --version
```

Then install the package:

```bash
yarn add @hlab/tinyurl-client
```

## Quick Setup for Development

If you're developing or modifying the library:

```bash
# 1. Navigate to the nodejs directory
cd TinyURL-Client/nodejs

# 2. Install dependencies
npm install
# Or with yarn:
yarn install

# 3. Build the project
npm run build
# Or:
yarn build

# 4. Run tests
npm test
# Or:
yarn test
```

## Running Examples

### Basic Example (No Authentication)

```bash
cd examples/basic-example
npm install
npm start
```

### Analytics Example (Requires Authentication)

```bash
cd examples/analytics-example
npm install

# Set your Bearer Token
# Windows PowerShell:
$env:TINYURL_BEARER_TOKEN="your-bearer-token-here"
# Linux/Mac:
export TINYURL_BEARER_TOKEN="your-bearer-token-here"

npm start
```

### Bulk Operations Example (Requires Authentication)

```bash
cd examples/bulk-operations-example
npm install

# Set your Bearer Token (same as above)
$env:TINYURL_BEARER_TOKEN="your-bearer-token-here"

npm start
```

## Project Structure

```
nodejs/
├── src/
│   ├── clients/              # Client implementations
│   │   ├── TinyUrlSimpleClient.ts
│   │   └── TinyURLClient.ts
│   ├── models/              # TypeScript interfaces/types
│   │   └── index.ts
│   ├── errors/              # Error handling
│   │   └── TinyUrlException.ts
│   ├── utils/               # Utility functions
│   │   └── validators.ts
│   └── index.ts            # Main export
├── examples/                # Example projects
│   ├── basic-example/
│   ├── analytics-example/
│   └── bulk-operations-example/
├── dist/                    # Compiled output (after build)
├── coverage/               # Test coverage reports
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md
```

## Using in Your Project

### TypeScript Project

```typescript
// Import what you need
import { TinyURLClient, TinyUrlSimpleClient, TinyUrlException } from '@hlab/tinyurl-client';

// Use the comprehensive client
const client = new TinyURLClient({
  bearerToken: process.env.TINYURL_BEARER_TOKEN
});

const result = await client.createTinyUrl({
  url: 'https://example.com',
  alias: 'mylink'
});

console.log(result.data.tiny_url);
```

### JavaScript Project (CommonJS)

```javascript
const { TinyURLClient } = require('@hlab/tinyurl-client');

const client = new TinyURLClient({
  bearerToken: process.env.TINYURL_BEARER_TOKEN
});

async function main() {
  const result = await client.createTinyUrl({
    url: 'https://example.com',
    alias: 'mylink'
  });
  
  console.log(result.data.tiny_url);
  client.dispose();
}

main().catch(console.error);
```

### JavaScript Project (ESM)

```javascript
import { TinyURLClient } from '@hlab/tinyurl-client';

const client = new TinyURLClient({
  bearerToken: process.env.TINYURL_BEARER_TOKEN
});

const result = await client.createTinyUrl({
  url: 'https://example.com',
  alias: 'mylink'
});

console.log(result.data.tiny_url);
client.dispose();
```

## Getting API Credentials

1. Visit https://tinyurl.com/app/dev
2. Sign in or create an account
3. Navigate to API settings
4. Generate a Bearer Token or API Key

## Environment Variables

It's recommended to store API credentials in environment variables:

### Using .env file (with dotenv package)

```bash
# Install dotenv
npm install dotenv

# Create .env file
echo "TINYURL_BEARER_TOKEN=your-token-here" > .env
```

```typescript
// In your code
import dotenv from 'dotenv';
dotenv.config();

import { TinyURLClient } from '@hlab/tinyurl-client';

const client = new TinyURLClient({
  bearerToken: process.env.TINYURL_BEARER_TOKEN
});
```

## Next Steps

- Read the [README.md](README.md) for comprehensive API documentation
- Explore the [examples](examples/) directory for real-world usage
- Check out the [TinyURL API Documentation](https://tinyurl.com/app/dev/docs)
- Run the test suite to see all features in action: `npm test`

## Troubleshooting

### "Cannot find module '@hlab/tinyurl-client'"

Make sure you've installed the package:
```bash
npm install @hlab/tinyurl-client
```

### "Unauthorized" errors

Check that your Bearer Token or API Key is correct and properly set:
```bash
echo $TINYURL_BEARER_TOKEN  # Linux/Mac
echo $env:TINYURL_BEARER_TOKEN  # Windows PowerShell
```

### TypeScript errors in examples

Make sure you've built the main library first:
```bash
cd nodejs
npm run build
```

### Build errors

Clean and rebuild:
```bash
npm run clean
npm install
npm run build
```

## Support

For issues or questions:
- GitHub Issues: https://github.com/NickolaiA/TinyURL-Client/issues
- TinyURL Support: https://tinyurl.com/app/help
