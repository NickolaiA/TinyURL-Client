import { TinyURLClient, BulkRequest } from '@hlab/tinyurl-client';

/**
 * Bulk Operations Example
 * 
 * This example demonstrates how to use bulk operations to create, update,
 * and manage multiple TinyURLs in a single request.
 */
async function main() {
  console.log('📦 TinyURL Bulk Operations Example');
  console.log('===================================\n');

  // Get API credentials from environment variables
  const bearerToken = process.env.TINYURL_BEARER_TOKEN;
  const apiKey = process.env.TINYURL_API_KEY;

  if (!bearerToken && !apiKey) {
    console.error('❌ Error: Please set TINYURL_BEARER_TOKEN or TINYURL_API_KEY environment variable');
    process.exit(1);
  }

  const client = new TinyURLClient({
    bearerToken: bearerToken || undefined,
    apiKey: apiKey || undefined,
  });

  try {
    // Example 1: Create multiple TinyURLs at once
    console.log('Example 1: Bulk Create TinyURLs');
    console.log('--------------------------------');

    const timestamp = Date.now();
    const bulkRequest: BulkRequest = {
      domain: 'tinyurl.com',
      items: [
        {
          operation: 'create',
          url: 'https://github.com/nodejs/node',
          alias: `bulk-demo-1-${timestamp}`,
          tags: ['bulk', 'demo'],
          metadata: ['project-1', 'campaign-a'],
        },
        {
          operation: 'create',
          url: 'https://github.com/microsoft/TypeScript',
          alias: `bulk-demo-2-${timestamp}`,
          tags: ['bulk', 'typescript'],
          metadata: ['project-2', 'campaign-a'],
        },
        {
          operation: 'create',
          url: 'https://github.com/facebook/react',
          alias: `bulk-demo-3-${timestamp}`,
          tags: ['bulk', 'react'],
          metadata: ['project-3', 'campaign-b'],
        },
      ],
    };

    const bulkResponse = await client.createBulkRequest(bulkRequest);
    console.log(`✓ Bulk request created with ID: ${bulkResponse.data.id}`);
    console.log(`  Status: ${bulkResponse.data.status === 0 ? 'New' : bulkResponse.data.status === 1 ? 'Processing' : 'Processed'}`);
    console.log(`  Total items: ${bulkResponse.data.total}\n`);

    const bulkRequestId = bulkResponse.data.id;

    // Example 2: Check bulk request status
    console.log('Example 2: Check Bulk Request Status');
    console.log('-------------------------------------');
    
    let status;
    let attempts = 0;
    const maxAttempts = 10;

    // Poll for completion
    do {
      await new Promise(resolve => setTimeout(resolve, 2000)); // Wait 2 seconds
      status = await client.getBulkRequestStatus(bulkRequestId);
      attempts++;
      
      console.log(`Attempt ${attempts}: Status = ${status.data.status}, Success = ${status.data.success}, Failed = ${status.data.failed}`);
      
      if (status.data.status === 2 || attempts >= maxAttempts) {
        break;
      }
    } while (true);

    console.log('\n');

    // Example 3: Get bulk request report
    if (status.data.status === 2) {
      console.log('Example 3: Get Bulk Request Report');
      console.log('-----------------------------------');
      
      const report = await client.getBulkRequestReport(bulkRequestId);
      
      console.log(`Total operations: ${report.data.length}`);
      console.log(`\nResults:`);
      
      report.data.forEach((item, index) => {
        console.log(`\n${index + 1}. Operation: ${item.operation}`);
        console.log(`   Status: ${item.status}`);
        console.log(`   TinyURL: ${item.tinyurl}`);
        console.log(`   Original URL: ${item.url}`);
        if (item.metadata && item.metadata.length > 0) {
          console.log(`   Metadata: ${item.metadata.join(', ')}`);
        }
        if (item.comment) {
          console.log(`   Comment: ${item.comment}`);
        }
      });
      
      console.log('\n');
    }

    // Example 4: Bulk update operations
    console.log('Example 4: Bulk Update TinyURLs');
    console.log('--------------------------------');
    
    const updateBulkRequest: BulkRequest = {
      items: [
        {
          operation: 'update',
          domain: 'tinyurl.com',
          alias: `bulk-demo-1-${timestamp}`,
          new_tags: ['bulk', 'demo', 'updated'],
        },
        {
          operation: 'archive',
          domain: 'tinyurl.com',
          alias: `bulk-demo-2-${timestamp}`,
        },
      ],
    };

    const updateResponse = await client.createBulkRequest(updateBulkRequest);
    console.log(`✓ Update bulk request created with ID: ${updateResponse.data.id}\n`);

    console.log('✅ All bulk operations completed successfully!');
    console.log('\nNote: Bulk operations may take some time to process.');
    console.log('Check the status periodically using getBulkRequestStatus().');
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
