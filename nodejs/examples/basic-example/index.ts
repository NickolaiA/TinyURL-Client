import { TinyUrlSimpleClient } from '@hlab/tinyurl-client';

/**
 * Basic Example: Simple URL Shortening
 * 
 * This example demonstrates the simplest way to use the TinyURL client
 * for basic URL shortening without authentication.
 */
async function main() {
  console.log('🔗 TinyURL Simple Client Example');
  console.log('=================================\n');

  // Create the simple client (no authentication needed)
  const client = new TinyUrlSimpleClient();

  try {
    // Example 1: Basic URL shortening
    console.log('Example 1: Basic URL Shortening');
    console.log('--------------------------------');
    const shortUrl1 = await client.createShortUrl('https://www.example.com/very/long/url');
    console.log(`Original URL: https://www.example.com/very/long/url`);
    console.log(`Shortened URL: ${shortUrl1}\n`);

    // Example 2: URL shortening with custom alias
    console.log('Example 2: Custom Alias');
    console.log('------------------------');
    try {
      const shortUrl2 = await client.createShortUrl(
        'https://github.com/NickolaiA/TinyURL-Client',
        'tinyurl-node'
      );
      console.log(`Original URL: https://github.com/NickolaiA/TinyURL-Client`);
      console.log(`Custom Alias: tinyurl-node`);
      console.log(`Shortened URL: ${shortUrl2}\n`);
    } catch (error: any) {
      console.log(`Note: Alias may already be taken - ${error.message}\n`);
    }

    // Example 3: Error handling
    console.log('Example 3: Error Handling');
    console.log('-------------------------');
    try {
      await client.createShortUrl('not-a-valid-url');
    } catch (error: any) {
      console.log(`✓ Properly caught error: ${error.message}\n`);
    }

    console.log('✅ All examples completed successfully!');
  } catch (error: any) {
    console.error('❌ Error:', error.message);
    if (error.errors) {
      console.error('Details:', error.errors);
    }
  } finally {
    // Clean up
    client.dispose();
  }
}

// Run the example
main().catch(console.error);
