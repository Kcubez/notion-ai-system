require('dotenv').config();
const { Client } = require('@notionhq/client');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize clients
const notion = new Client({ auth: process.env.NOTION_API_KEY });
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Configuration
const DATABASE_ID = process.env.NOTION_DATABASE_ID;
const MODEL_NAME = process.env.GEMINI_MODEL || 'gemini-pro';

/**
 * Fetch new notes from Notion database that need AI processing
 */
async function fetchNewNotes() {
  try {
    const response = await notion.databases.query({
      database_id: DATABASE_ID,
      filter: {
        and: [
          {
            property: 'AI Summary',
            rich_text: {
              is_empty: true,
            },
          },
          {
            property: 'Status',
            select: {
              does_not_equal: 'Archived',
            },
          },
        ],
      },
      sorts: [
        {
          property: 'Created',
          direction: 'descending',
        },
      ],
    });

    return response.results;
  } catch (error) {
    console.error('Error fetching notes:', error);
    return [];
  }
}

/**
 * Generate AI summary and tags using Gemini AI
 */
async function generateAIInsights(content) {
  try {
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });
    
    const prompt = `Analyze this note and provide:
1. A concise summary (2-3 sentences)
2. 5 relevant tags (single words or short phrases)
3. 3 key takeaways (actionable insights)

Note Content:
${content}

Respond ONLY with valid JSON in this exact format:
{
  "summary": "...",
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
  "keyTakeaways": ["point1", "point2", "point3"]
}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from response (Gemini might wrap it in markdown code blocks)
    let jsonText = text.trim();
    if (jsonText.startsWith('```json')) {
      jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    } else if (jsonText.startsWith('```')) {
      jsonText = jsonText.replace(/```\n?/g, '');
    }
    
    return JSON.parse(jsonText);
  } catch (error) {
    console.error('Error generating AI insights:', error);
    return null;
  }
}

/**
 * Update Notion page with AI insights
 */
async function updateNotionPage(pageId, insights) {
  try {
    await notion.pages.update({
      page_id: pageId,
      properties: {
        'AI Summary': {
          rich_text: [
            {
              text: {
                content: insights.summary,
              },
            },
          ],
        },
        'AI Tags': {
          rich_text: [
            {
              text: {
                content: insights.tags.join(', '),
              },
            },
          ],
        },
        'Key Points': {
          rich_text: [
            {
              text: {
                content: '• ' + insights.keyTakeaways.join('\n• '),
              },
            },
          ],
        },
      },
    });

    console.log(`✅ Updated page: ${pageId}`);
    return true;
  } catch (error) {
    console.error('Error updating Notion page:', error);
    return false;
  }
}

/**
 * Extract text content from Notion page
 */
function extractContent(page) {
  const titleProperty = page.properties.Title || page.properties.Name;
  const title = titleProperty?.title?.[0]?.plain_text || 'Untitled';

  const contentProperty = page.properties.Content;
  const content = contentProperty?.rich_text?.[0]?.plain_text || '';

  return `Title: ${title}\n\nContent: ${content}`;
}

/**
 * Validate content length
 */
function isValidContent(content) {
  const trimmedContent = content.trim();
  return trimmedContent.length >= 50 && trimmedContent.length <= 10000;
}

/**
 * Main processing function
 */
async function processNotes() {
  console.log('🚀 Starting AI processing...');
  console.log('⏰ Time:', new Date().toISOString());

  const notes = await fetchNewNotes();
  console.log(`📝 Found ${notes.length} notes to process\n`);

  if (notes.length === 0) {
    console.log('✨ No notes to process. All done!');
    return;
  }

  let processed = 0;
  let skipped = 0;
  let failed = 0;

  for (const note of notes) {
    const content = extractContent(note);

    if (!isValidContent(content)) {
      console.log(`⏭️  Skipping invalid note: ${note.id} (content too short or too long)`);
      skipped++;
      continue;
    }

    console.log(`🤖 Processing note: ${note.id}`);
    console.log(`   Content preview: ${content.substring(0, 100)}...`);

    const insights = await generateAIInsights(content);

    if (insights) {
      const success = await updateNotionPage(note.id, insights);
      if (success) {
        processed++;
        console.log(`   ✓ Summary: ${insights.summary.substring(0, 80)}...`);
        console.log(`   ✓ Tags: ${insights.tags.join(', ')}\n`);
      } else {
        failed++;
      }

      // Rate limiting: wait 1 second between requests to respect API limits
      await new Promise(resolve => setTimeout(resolve, 1000));
    } else {
      failed++;
      console.log(`   ✗ Failed to generate insights\n`);
    }
  }

  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('📊 Processing Summary:');
  console.log(`   ✅ Processed: ${processed}`);
  console.log(`   ⏭️  Skipped: ${skipped}`);
  console.log(`   ❌ Failed: ${failed}`);
  console.log(`   📝 Total: ${notes.length}`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('✨ Processing complete!');
}

/**
 * Error handling wrapper
 */
async function main() {
  try {
    await processNotes();
  } catch (error) {
    console.error('❌ Fatal error:', error);
    process.exit(1);
  }
}

// Run the script
if (require.main === module) {
  main();
}

module.exports = {
  processNotes,
  generateAIInsights,
  fetchNewNotes,
  updateNotionPage,
};
