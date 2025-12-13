# TinyURL Node.js Client - Complete Setup Guide

This guide provides step-by-step instructions to set up and use the TinyURL Node.js/TypeScript client library.

## 📋 Prerequisites

- **Node.js** >= 16.0.0
- **npm** (comes with Node.js) or **yarn**
- **TypeScript** >= 5.0 (optional, for TypeScript projects)

### Installing Node.js

If you don't have Node.js installed:

**Windows:**
- Download from https://nodejs.org/
- Run the installer
- Verify: `node --version` and `npm --version`

**Linux/Mac:**
```bash
# Using nvm (recommended)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 20
nvm use 20
```

## 📦 Installation

### Option 1: Using npm

npm is included with Node.js, so you can use it right away:

```bash
# Create a new project
mkdir my-tinyurl-project
cd my-tinyurl-project
npm init -y

# Install the package
npm install @hlab/tinyurl-client

# Install TypeScript (optional)
npm install --save-dev typescript @types/node
```

### Option 2: Using Yarn

First, install Yarn globally:

```bash
# Install Yarn using npm
npm install --global yarn

# Verify installation
yarn --version
```

Then install the package:

```bash
# Create a new project
mkdir my-tinyurl-project
cd my-tinyurl-project
yarn init -y

# Install the package
yarn add @hlab/tinyurl-client

# Install TypeScript (optional)
yarn add --dev typescript @types/node
```

## 🚀 Quick Start Examples

### Example 1: Simple URL Shortening (No Auth)

Create a file `simple.js`:

```javascript
const { TinyUrlSimpleClient } = require('@hlab/tinyurl-client');

async function main() {
  const client = new TinyUrlSimpleClient();
  
  try {
    const shortUrl = await client.createShortUrl('https://www.example.com');
    console.log('Shortened URL:', shortUrl);
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    client.dispose();
  }
}

main();
```

Run it:
```bash
node simple.js
```

### Example 2: TypeScript with Authentication

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true
  }
}
```

Create `src/index.ts`:

```typescript
import { TinyURLClient } from '@hlab/tinyurl-client';

async function main() {
  const client = new TinyURLClient({
    bearerToken: process.env.TINYURL_BEARER_TOKEN
  });
  
  try {
    const result = await client.createTinyUrl({
      url: 'https://www.example.com',
      alias: 'mylink',
      tags: ['test', 'demo']
    });
    
    console.log('Created:', result.data.tiny_url);
    console.log('Alias:', result.data.alias);
    console.log('Tags:', result.data.tags.join(', '));
  } catch (error: any) {
    console.error('Error:', error.message);
  } finally {
    client.dispose();
  }
}

main().catch(console.error);
```

Compile and run:
```bash
# Compile TypeScript
npx tsc

# Set environment variable and run
# Windows PowerShell:
$env:TINYURL_BEARER_TOKEN="your-token"; node dist/index.js

# Linux/Mac:
TINYURL_BEARER_TOKEN="your-token" node dist/index.js
```

## 🔑 Getting API Credentials

1. **Visit TinyURL Developer Portal:**
   - Go to https://tinyurl.com/app/dev
   
2. **Sign Up or Log In:**
   - Create an account or sign in with existing credentials
   
3. **Generate API Credentials:**
   - Navigate to "API Settings" or "API Keys"
   - Click "Generate New Token" or "Create API Key"
   - Copy your Bearer Token or API Key
   
4. **Secure Your Credentials:**
   - Never commit credentials to version control
   - Use environment variables or secure vaults

## 🔐 Setting Up Environment Variables

### Using .env File (Recommended)

Install dotenv:
```bash
npm install dotenv
# or
yarn add dotenv
```

Create `.env` file:
```env
TINYURL_BEARER_TOKEN=your-bearer-token-here
TINYURL_API_KEY=your-api-key-here
```

Add to `.gitignore`:
```
.env
```

Use in your code:
```javascript
require('dotenv').config();
const { TinyURLClient } = require('@hlab/tinyurl-client');

const client = new TinyURLClient({
  bearerToken: process.env.TINYURL_BEARER_TOKEN
});
```

### Shell Environment Variables

**Windows PowerShell:**
```powershell
# Temporary (current session)
$env:TINYURL_BEARER_TOKEN="your-token"

# Permanent (user level)
[System.Environment]::SetEnvironmentVariable('TINYURL_BEARER_TOKEN', 'your-token', 'User')
```

**Windows Command Prompt:**
```cmd
set TINYURL_BEARER_TOKEN=your-token
```

**Linux/Mac:**
```bash
# Temporary (current session)
export TINYURL_BEARER_TOKEN="your-token"

# Permanent (add to ~/.bashrc or ~/.zshrc)
echo 'export TINYURL_BEARER_TOKEN="your-token"' >> ~/.bashrc
source ~/.bashrc
```

## 📁 Project Structure Examples

### Minimal JavaScript Project

```
my-project/
├── .env
├── .gitignore
├── package.json
├── index.js
└── README.md
```

### TypeScript Project

```
my-project/
├── src/
│   ├── index.ts
│   └── services/
│       └── tinyurl-service.ts
├── dist/              # Compiled output
├── .env
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

### Express.js API Example

```
my-api/
├── src/
│   ├── app.ts
│   ├── routes/
│   │   └── url-routes.ts
│   ├── services/
│   │   └── tinyurl-service.ts
│   └── middleware/
│       └── error-handler.ts
├── .env
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## 🧪 Development Setup

If you're contributing or modifying the library:

```bash
# Clone the repository
git clone https://github.com/NickolaiA/TinyURL-Client.git
cd TinyURL-Client/nodejs

# Install dependencies
npm install
# or
yarn install

# Build the library
npm run build
# or
yarn build

# Run tests
npm test
# or
yarn test

# Run linting
npm run lint
# or
yarn lint

# Format code
npm run format
# or
yarn format
```

## 📚 Running Example Projects

The library includes three complete example projects:

### 1. Basic Example
```bash
cd examples/basic-example
npm install
npm start
```

### 2. Analytics Example
```bash
cd examples/analytics-example
npm install

# Set your Bearer Token
export TINYURL_BEARER_TOKEN="your-token"

npm start
```

### 3. Bulk Operations Example
```bash
cd examples/bulk-operations-example
npm install

# Set your Bearer Token
export TINYURL_BEARER_TOKEN="your-token"

npm start
```

## 🔧 Troubleshooting

### Common Issues

**Issue: "Cannot find module '@hlab/tinyurl-client'"**

Solution:
```bash
# Make sure package is installed
npm install @hlab/tinyurl-client

# Check node_modules
ls node_modules/@hlab/
```

**Issue: "Unauthorized" or 401 errors**

Solution:
- Verify your Bearer Token/API Key is correct
- Check environment variable is set: `echo $TINYURL_BEARER_TOKEN`
- Ensure token hasn't expired

**Issue: TypeScript compilation errors**

Solution:
```bash
# Ensure TypeScript is installed
npm install --save-dev typescript

# Check tsconfig.json settings
# Make sure "lib": ["ES2020", "DOM"] is included
```

**Issue: ESM import errors**

Solution:
```json
// In package.json, add:
{
  "type": "module"
}

// Then use:
import { TinyURLClient } from '@hlab/tinyurl-client';
```

**Issue: Build fails in library development**

Solution:
```bash
# Clean and rebuild
npm run clean
rm -rf node_modules
npm install
npm run build
```

## 📖 Additional Resources

- **Main README:** See [README.md](README.md) for complete API documentation
- **Getting Started:** See [GETTING_STARTED.md](GETTING_STARTED.md) for basics
- **Examples:** Check the `examples/` directory for working code
- **TinyURL API Docs:** https://tinyurl.com/app/dev/docs
- **TypeScript Handbook:** https://www.typescriptlang.org/docs/

## 💡 Best Practices

1. **Always use environment variables** for API credentials
2. **Call `client.dispose()`** when done to clean up resources
3. **Use try-catch blocks** for proper error handling
4. **Validate input** before making API calls
5. **Use TypeScript** for better type safety
6. **Keep dependencies updated** with `npm update` or `yarn upgrade`

## 🎯 Next Steps

1. ✅ Install the package
2. ✅ Get your API credentials
3. ✅ Run one of the example projects
4. ✅ Read the API documentation
5. ✅ Build your application!

## 🤝 Getting Help

- **Issues:** https://github.com/NickolaiA/TinyURL-Client/issues
- **TinyURL Support:** https://tinyurl.com/app/help
- **Stack Overflow:** Tag your questions with `tinyurl` and `node.js`

---

Happy coding! 🚀
