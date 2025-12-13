# @hlab/tinyurl-client

[![npm version](https://badge.fury.io/js/%40hlab%2Ftinyurl-client.svg)](https://www.npmjs.com/package/@hlab/tinyurl-client)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue.svg)](https://www.typescriptlang.org/)

A comprehensive Node.js/TypeScript client library for the TinyURL API with full support for URL shortening, analytics, bulk operations, and URL management.

## ✨ Features

- 🚀 **Dual Client Options**: Simple client for basic shortening + Full client for advanced features
- 📊 **Complete Analytics**: Timeline, browser/OS/device tracking, location, popularity, sources & languages
- 📦 **Bulk Operations**: Create, update, delete, and archive multiple URLs in single requests
- 🏷️ **Full URL Management**: Custom aliases, tags, expiration dates, descriptions
- 🔐 **Multiple Auth Methods**: Bearer Token & API Key authentication
- ✅ **Input Validation**: Built-in validation for URLs, aliases, tags, and more
- 🛡️ **Comprehensive Error Handling**: Custom exception with detailed error information
- 📘 **Full TypeScript Support**: Complete type definitions and JSDoc documentation
- ⚡ **Modern & Async**: Promise-based API with async/await support
- 🧪 **Well Tested**: Unit tests with Jest

## 📋 Table of Contents

- [Installation](#installation)
- [Quick Start](#quick-start)
- [Authentication](#authentication)
- [Client Options](#client-options)
- [Usage Examples](#usage-examples)
- [API Reference](#api-reference)
- [Error Handling](#error-handling)
- [Examples](#examples)
- [Development](#development)
- [License](#license)

## 📦 Installation

### Using npm

```bash
npm install @hlab/tinyurl-client
```

### Using yarn

First, install Yarn if you haven't already:

```bash
# Install Yarn globally using npm
npm install --global yarn

# Or using specific version
npm install --global yarn@latest
```

Then install the package:

```bash
yarn add @hlab/tinyurl-client
```

### Requirements

- Node.js >= 16.0.0
- TypeScript >= 5.0 (for TypeScript projects)

## 🚀 Quick Start

### Simple Client (No Authentication)

Perfect for basic URL shortening without analytics:

```typescript
import { TinyUrlSimpleClient } from '@hlab/tinyurl-client';

const client = new TinyUrlSimpleClient();

// Basic shortening
const shortUrl = await client.createShortUrl('https://www.example.com');
console.log(shortUrl); // https://tinyurl.com/abc123

// With custom alias
const customUrl = await client.createShortUrl('https://www.example.com', 'mylink');
console.log(customUrl); // https://tinyurl.com/mylink

client.dispose();
```

### Comprehensive Client (With Authentication)

Full-featured client with analytics and advanced operations:

```typescript
import { TinyURLClient } from '@hlab/tinyurl-client';

const client = new TinyURLClient({
  bearerToken: 'your-bearer-token'
});

// Create with advanced options
const result = await client.createTinyUrl({
  url: 'https://www.example.com',
  alias: 'mylink',
  tags: ['marketing', 'campaign-2024'],
  description: 'Marketing campaign link',
  expires_at: '2024-12-31T23:59:59Z'
});

console.log(result.data.tiny_url);

// Get analytics
const analytics = await client.getGeneralAnalytics({
  from: '2024-01-01',
  to: '2024-12-31',
  alias: 'mylink'
});

console.log(`Total clicks: ${analytics.data.total}`);

client.dispose();
```

## 🔐 Authentication

The TinyURL API supports two authentication methods:

### 1. Bearer Token (Recommended)

More secure, token is sent in the Authorization header:

```typescript
import { TinyURLClient } from '@hlab/tinyurl-client';

const client = new TinyURLClient({
  bearerToken: 'your-bearer-token'
});
```

### 2. API Key (URL Parameter)

Simpler but less secure, key is sent as URL parameter:

```typescript
import { TinyURLClient } from '@hlab/tinyurl-client';

const client = new TinyURLClient({
  apiKey: 'your-api-key'
});
```

### Getting API Credentials

1. Visit [TinyURL API Dashboard](https://tinyurl.com/app/dev)
2. Create an account or sign in
3. Generate your API credentials

### Using Environment Variables (Best Practice)

```typescript
// Set environment variable
// Windows (PowerShell): $env:TINYURL_BEARER_TOKEN="your-token"
// Linux/Mac: export TINYURL_BEARER_TOKEN="your-token"

const client = new TinyURLClient({
  bearerToken: process.env.TINYURL_BEARER_TOKEN
});
```

## 🎯 Client Options

### Which Client Should You Use?

| Feature | TinyUrlSimpleClient | TinyURLClient |
|---------|-------------------|---------------|
| **URL Shortening** | ✅ | ✅ |
| **Custom Aliases** | ✅ | ✅ |
| **Authentication** | ❌ Not required | ✅ Required |
| **Analytics** | ❌ | ✅ |
| **Bulk Operations** | ❌ | ✅ |
| **Tags & Descriptions** | ❌ | ✅ |
| **Archive Management** | ❌ | ✅ |
| **URL Updates** | ❌ | ✅ |
| **Best For** | Quick shortening | Enterprise apps |

### TinyUrlSimpleClient Options

```typescript
interface TinyUrlSimpleClientOptions {
  baseUrl?: string;        // Default: https://tinyurl.com
  timeout?: number;        // Default: 30000 (30 seconds)
  axiosInstance?: AxiosInstance;  // Custom axios instance
}
```

### TinyURLClient Options

```typescript
interface TinyURLClientOptions {
  baseUrl?: string;        // Default: https://api.tinyurl.com
  bearerToken?: string;    // Bearer token for authentication
  apiKey?: string;         // API key for authentication
  timeout?: number;        // Default: 30000 (30 seconds)
  axiosInstance?: AxiosInstance;  // Custom axios instance
}
```

## 💡 Usage Examples

### Basic URL Shortening

```typescript
import { TinyUrlSimpleClient } from '@hlab/tinyurl-client';

const client = new TinyUrlSimpleClient();

try {
  const shortUrl = await client.createShortUrl('https://www.example.com/very/long/url');
  console.log(`Shortened URL: ${shortUrl}`);
} catch (error) {
  console.error('Error:', error.message);
} finally {
  client.dispose();
}
```

### URL Management

```typescript
import { TinyURLClient } from '@hlab/tinyurl-client';

const client = new TinyURLClient({ bearerToken: 'your-token' });

// Create TinyURL
const created = await client.createTinyUrl({
  url: 'https://www.example.com',
  alias: 'mylink',
  tags: ['marketing', '2024'],
  description: 'Campaign link'
});

// Update TinyURL
await client.updateTinyUrl({
  domain: 'tinyurl.com',
  alias: 'mylink',
  new_tags: ['marketing', '2024', 'updated']
});

// Change destination URL
await client.changeTinyUrl({
  domain: 'tinyurl.com',
  alias: 'mylink',
  url: 'https://www.newdestination.com'
});

// Get TinyURL info
const info = await client.getTinyUrl('tinyurl.com', 'mylink');
console.log(`Hits: ${info.data.hits}`);

// Delete TinyURL
await client.deleteTinyUrl('tinyurl.com', 'mylink');

client.dispose();
```

### Analytics

```typescript
import { TinyURLClient } from '@hlab/tinyurl-client';

const client = new TinyURLClient({ bearerToken: 'your-token' });

// General analytics (browser, OS, device)
const general = await client.getGeneralAnalytics({
  from: '2024-01-01',
  to: '2024-12-31',
  alias: 'mylink'
});
console.log(`Total clicks: ${general.data.total}`);

// Timeline analytics
const timeline = await client.getTimelineAnalytics({
  from: '2024-01-01',
  to: '2024-12-31',
  alias: 'mylink',
  interval: 'day'
});

// Location analytics
const location = await client.getLocationAnalytics({
  from: '2024-01-01',
  to: '2024-12-31',
  region: 'US'
});

// Top sources
const sources = await client.getTopSourcesAnalytics({
  from: '2024-01-01',
  to: '2024-12-31'
});

// Popularity by weekday
const weekdays = await client.getWeekdaysPopularityAnalytics({
  from: '2024-01-01',
  to: '2024-12-31'
});

// Popularity by hour
const hours = await client.getHoursPopularityAnalytics({
  from: '2024-01-01',
  to: '2024-12-31'
});

client.dispose();
```

### Bulk Operations

```typescript
import { TinyURLClient } from '@hlab/tinyurl-client';

const client = new TinyURLClient({ bearerToken: 'your-token' });

// Create bulk request
const bulkRequest = {
  domain: 'tinyurl.com',
  items: [
    {
      operation: 'create' as const,
      url: 'https://example1.com',
      alias: 'link1',
      tags: ['bulk', 'test']
    },
    {
      operation: 'create' as const,
      url: 'https://example2.com',
      alias: 'link2',
      tags: ['bulk', 'test']
    },
    {
      operation: 'update' as const,
      domain: 'tinyurl.com',
      alias: 'oldlink',
      new_tags: ['updated']
    }
  ]
};

const response = await client.createBulkRequest(bulkRequest);
const bulkId = response.data.id;

// Check status
const status = await client.getBulkRequestStatus(bulkId);
console.log(`Status: ${status.data.status}`);
console.log(`Success: ${status.data.success}, Failed: ${status.data.failed}`);

// Get report when complete
if (status.data.status === 2) {
  const report = await client.getBulkRequestReport(bulkId);
  report.data.forEach(item => {
    console.log(`${item.operation}: ${item.status} - ${item.tinyurl}`);
  });
}

client.dispose();
```

### Archive Management

```typescript
import { TinyURLClient } from '@hlab/tinyurl-client';

const client = new TinyURLClient({ bearerToken: 'your-token' });

// Archive a TinyURL
await client.archiveTinyUrl({
  domain: 'tinyurl.com',
  alias: 'mylink'
}, true);

// Unarchive a TinyURL
await client.archiveTinyUrl({
  domain: 'tinyurl.com',
  alias: 'mylink'
}, false);

// Get archived URLs
const archived = await client.getTinyUrlsList('archived');

// Get available URLs
const available = await client.getTinyUrlsList('available', {
  search: 'tag:marketing',
  from: '2024-01-01',
  to: '2024-12-31'
});

// Get count
const count = await client.getTinyUrlsCount('available');
console.log(`Total URLs: ${count.data.count}`);

client.dispose();
```

## 📚 API Reference

### TinyUrlSimpleClient

#### Methods

- `createShortUrl(url: string, alias?: string): Promise<string>`
  - Creates a shortened URL
  - Returns the shortened URL as a string
  - Throws `TinyUrlException` on API errors

- `dispose(): void`
  - Cleans up client resources

### TinyURLClient

#### URL Management Methods

- `createTinyUrl(request: CreateTinyURLRequest): Promise<UrlAliasResponse>`
- `updateTinyUrl(request: UpdateTinyURLRequest): Promise<AliasResponse>`
- `changeTinyUrl(request: UpdateUrlRequest): Promise<UrlResponse>`
- `getTinyUrl(domain: string, alias: string): Promise<UrlAliasHitsBillableResponse>`
- `deleteTinyUrl(domain: string, alias: string): Promise<UrlAliasResponse>`
- `getTinyUrlsList(type: 'available' | 'archived', params?: TinyUrlListQueryParams): Promise<AliasResponse>`
- `getTinyUrlsCount(type: 'available' | 'archived', params?: TinyUrlListQueryParams): Promise<AliasesCountResponse>`
- `archiveTinyUrl(request: SourceTinyURLRequest, archive: boolean): Promise<AliasResponse>`
- `updateAnalyticsStatus(request: UpdateAnalyticsStatusRequest): Promise<AliasResponse>`
- `updateAnalyticsSharing(request: UpdateAnalyticsSharingRequest): Promise<AliasResponse>`

#### Analytics Methods

- `getRawLogsAnalytics(params: AnalyticsQueryParams): Promise<RawLogsAnalyticsResponse>`
- `getTimelineAnalytics(params: TimelineAnalyticsQueryParams): Promise<TimelineAnalyticsResponse>`
- `getGeneralAnalytics(params: AnalyticsQueryParams): Promise<GeneralAnalyticsResponse>`
- `getWeekdaysPopularityAnalytics(params: AnalyticsQueryParams): Promise<WeekdaysPopularityAnalyticsResponse>`
- `getHoursPopularityAnalytics(params: AnalyticsQueryParams): Promise<HoursPopularityAnalyticsResponse>`
- `getTopSourcesAnalytics(params: AnalyticsQueryParams): Promise<TopSourcesAnalyticsResponse>`
- `getTopLanguagesAnalytics(params: AnalyticsQueryParams): Promise<TopLanguagesAnalyticsResponse>`
- `getLocationAnalytics(params: LocationAnalyticsQueryParams): Promise<LocationAnalyticsResponse>`

#### Bulk Operations Methods

- `createBulkRequest(request: BulkRequest): Promise<BulkStatusResponse>`
- `getBulkRequestStatus(bulkRequestId: number): Promise<BulkStatusResponse>`
- `getBulkRequestReport(bulkRequestId: number): Promise<BulkReportResponse>`

## 🛡️ Error Handling

The library provides comprehensive error handling with the `TinyUrlException` class:

```typescript
import { TinyUrlException } from '@hlab/tinyurl-client';

try {
  await client.createTinyUrl({ url: 'invalid-url' });
} catch (error) {
  if (error instanceof TinyUrlException) {
    console.log(`Error Code: ${error.errorCode}`);
    console.log(`Message: ${error.message}`);
    console.log(`Errors: ${error.errors.join(', ')}`);
    console.log(`HTTP Status: ${error.statusCode}`);
    console.log(`Description: ${error.getErrorCodeMessage()}`);
  } else {
    console.error('Unexpected error:', error);
  }
}
```

### Error Codes

| Code | Meaning |
|------|---------|
| 0 | OK |
| 1 | Not authorized |
| 2 | Not implemented |
| 3 | Forbidden |
| 4 | Permission denied |
| 5 | Validation fails |
| 6 | Not found |
| 7 | Internal server error |

## 📖 Examples

The library includes three complete example projects:

### 1. Basic Example

Simple URL shortening without authentication:

```bash
cd examples/basic-example
npm install  # or: yarn install
npm start    # or: yarn start
```

### 2. Analytics Example

Analytics and reporting with authentication:

```bash
cd examples/analytics-example
npm install
# Set your token: export TINYURL_BEARER_TOKEN="your-token"
npm start
```

### 3. Bulk Operations Example

Bulk create, update, and manage URLs:

```bash
cd examples/bulk-operations-example
npm install
# Set your token: export TINYURL_BEARER_TOKEN="your-token"
npm start
```

## 🔧 Development

### Setup

```bash
# Clone the repository
git clone https://github.com/NickolaiA/TinyURL-Client.git
cd TinyURL-Client/nodejs

# Install dependencies (npm)
npm install

# Or install with yarn
yarn install
```

### Available Scripts

All scripts can be run with either `npm run <script>` or `yarn <script>`.

#### Build Scripts

- **`build`** - Complete build process (clean, compile CJS, ESM, and type definitions)
- **`build:cjs`** - Build CommonJS modules only
- **`build:esm`** - Build ES modules only with extension fixing
- **`build:types`** - Generate TypeScript declaration files only
- **`clean`** - Remove the dist directory

#### Test Scripts

- **`test`** - Run all tests with Jest
- **`test:watch`** - Run tests in watch mode for development
- **`test:coverage`** - Generate test coverage report

#### Code Quality Scripts

- **`lint`** - Check code for linting errors
- **`lint:fix`** - Fix auto-fixable linting errors
- **`format`** - Format code with Prettier
- **`format:check`** - Check if code is properly formatted

#### Publishing

- **`prepublishOnly`** - Automatically runs build and test before publishing to npm

### Build

```bash
# Build the project
npm run build

# Or with yarn
yarn build
```

### Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage

# Or with yarn
yarn test
yarn test:watch
yarn test:coverage
```

### Linting & Formatting

```bash
# Lint code
npm run lint
npm run lint:fix

# Format code
npm run format
npm run format:check

# Or with yarn
yarn lint
yarn lint:fix
yarn format
yarn format:check
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

- 📧 Email: support@example.com
- 🐛 Issues: [GitHub Issues](https://github.com/NickolaiA/TinyURL-Client/issues)
- 📖 Documentation: [TinyURL API Docs](https://tinyurl.com/app/dev/docs)

## 🙏 Acknowledgments

- Built with TypeScript and Axios
- Inspired by the .NET implementation in this repository
- Based on the official TinyURL API

---

**Made with ❤️ by HLab**
