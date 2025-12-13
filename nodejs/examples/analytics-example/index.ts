import { TinyURLClient } from '@hlab/tinyurl-client';

/**
 * Analytics Example: TinyURL Analytics and Reporting
 * 
 * This example demonstrates how to use the comprehensive TinyURLClient
 * for analytics and reporting. Requires API authentication.
 */
async function main() {
  console.log('📊 TinyURL Analytics Example');
  console.log('============================\n');

  // Get API credentials from environment variables
  const bearerToken = process.env.TINYURL_BEARER_TOKEN;
  const apiKey = process.env.TINYURL_API_KEY;

  if (!bearerToken && !apiKey) {
    console.error('❌ Error: Please set TINYURL_BEARER_TOKEN or TINYURL_API_KEY environment variable');
    console.log('\nSet environment variable:');
    console.log('  Windows (PowerShell): $env:TINYURL_BEARER_TOKEN="your-token"');
    console.log('  Linux/Mac: export TINYURL_BEARER_TOKEN="your-token"');
    process.exit(1);
  }

  // Create client with authentication
  const client = new TinyURLClient({
    bearerToken: bearerToken || undefined,
    apiKey: apiKey || undefined,
  });

  try {
    // Example 1: Create a TinyURL with tracking
    console.log('Example 1: Create TinyURL with Analytics');
    console.log('----------------------------------------');
    const createResponse = await client.createTinyUrl({
      url: 'https://github.com/NickolaiA/TinyURL-Client',
      alias: 'analytics-demo-' + Date.now(),
      tags: ['example', 'analytics', 'nodejs'],
      description: 'Analytics demo TinyURL',
    });
    console.log(`✓ Created: ${createResponse.data.tiny_url}`);
    console.log(`  Tags: ${createResponse.data.tags.join(', ')}\n`);

    const alias = createResponse.data.alias;
    const domain = createResponse.data.domain;

    // Example 2: Get TinyURL information
    console.log('Example 2: Get TinyURL Information');
    console.log('-----------------------------------');
    const urlInfo = await client.getTinyUrl(domain, alias);
    console.log(`URL: ${urlInfo.data.url}`);
    console.log(`Hits: ${urlInfo.data.hits}`);
    console.log(`Created: ${urlInfo.data.created_at}\n`);

    // Example 3: General Analytics (Browser, OS, Device)
    console.log('Example 3: General Analytics');
    console.log('----------------------------');
    const now = new Date();
    const last30Days = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    
    const generalAnalytics = await client.getGeneralAnalytics({
      from: last30Days.toISOString(),
      to: now.toISOString(),
      alias: `${domain}/${alias}`,
    });
    console.log(`Total clicks: ${generalAnalytics.data.total}\n`);

    // Example 4: Timeline Analytics
    console.log('Example 4: Timeline Analytics');
    console.log('-----------------------------');
    const timelineAnalytics = await client.getTimelineAnalytics({
      from: last30Days.toISOString(),
      to: now.toISOString(),
      alias: `${domain}/${alias}`,
      interval: 'day',
    });
    console.log(`Interval: ${timelineAnalytics.data.interval}`);
    console.log(`Data points: ${timelineAnalytics.data.dataset.length}\n`);

    // Example 5: Top Sources Analytics
    console.log('Example 5: Top Traffic Sources');
    console.log('-------------------------------');
    const sourcesAnalytics = await client.getTopSourcesAnalytics({
      from: last30Days.toISOString(),
      to: now.toISOString(),
    });
    console.log(`Direct traffic: ${sourcesAnalytics.data.direct}`);
    console.log(`Total: ${sourcesAnalytics.data.total}\n`);

    // Example 6: Location Analytics
    console.log('Example 6: Location Analytics');
    console.log('------------------------------');
    const locationAnalytics = await client.getLocationAnalytics({
      from: last30Days.toISOString(),
      to: now.toISOString(),
      region: 'world',
    });
    console.log(`Countries tracked: ${locationAnalytics.data.dataset.length}`);
    console.log(`Total: ${locationAnalytics.data.total}\n`);

    // Example 7: Update Analytics Settings
    console.log('Example 7: Update Analytics Settings');
    console.log('-------------------------------------');
    await client.updateAnalyticsStatus({
      domain,
      alias,
      enabled: true,
    });
    console.log('✓ Analytics enabled');

    await client.updateAnalyticsSharing({
      domain,
      alias,
      public: false,
    });
    console.log('✓ Analytics sharing set to private\n');

    console.log('✅ All examples completed successfully!');
  } catch (error: any) {
    console.error('❌ Error:', error.message);
    if (error.errors) {
      console.error('Details:', error.errors);
    }
    if (error.errorCode) {
      console.error(`Error Code: ${error.errorCode} - ${error.getErrorCodeMessage()}`);
    }
  } finally {
    client.dispose();
  }
}

// Run the example
main().catch(console.error);
