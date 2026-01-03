# AI Integration Guide

## Overview

This guide explains how to integrate AI capabilities into your Notion workspace for automated content processing, summarization, and organization.

## Architecture

```
┌─────────────┐      ┌──────────────┐      ┌─────────────┐
│   Notion    │─────▶│  Automation  │─────▶│  AI APIs    │
│  Database   │      │   Platform   │      │ (ChatGPT/   │
│             │◀─────│ (Zapier/Make)│◀─────│  Claude)    │
└─────────────┘      └──────────────┘      └─────────────┘
```

## AI Integration Methods

### Method 1: Zapier Integration (Recommended for Beginners)

#### Setup Steps

1. **Create Zapier Account**

   - Sign up at https://zapier.com
   - Free tier allows 100 tasks/month

2. **Connect Notion**

   - In Zapier, click "Create Zap"
   - Search for "Notion" as trigger
   - Connect your Notion account
   - Grant necessary permissions

3. **Connect OpenAI**
   - Add "OpenAI (ChatGPT)" as action
   - Add your OpenAI API key
   - Configure the prompt

#### Example Zap: Auto-Summarize Notes

**Trigger**: New database item in Notion (Notes Database)

**Action 1**: OpenAI - Send Prompt

```
Prompt Template:
Analyze the following note and provide:
1. A concise summary (2-3 sentences)
2. 5 relevant tags
3. 3 key takeaways

Note Content:
{{content}}

Format your response as JSON:
{
  "summary": "...",
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
  "keyTakeaways": ["point1", "point2", "point3"]
}
```

**Action 2**: Update Notion Database Item

- Map AI Summary → `summary` field
- Map AI Tags → `tags` field
- Map Key Points → `keyTakeaways` field

### Method 2: Make.com Integration (More Powerful)

#### Setup Steps

1. **Create Make.com Account**

   - Sign up at https://make.com
   - Free tier allows 1,000 operations/month

2. **Create New Scenario**

**Module 1**: Notion - Watch Database Items

- Select your database
- Set trigger: New items only

**Module 2**: OpenAI - Create a Completion

```json
{
  "model": "gpt-4",
  "messages": [
    {
      "role": "system",
      "content": "You are a helpful assistant that summarizes and categorizes notes."
    },
    {
      "role": "user",
      "content": "Summarize this note and suggest 5 tags: {{content}}"
    }
  ],
  "temperature": 0.7,
  "max_tokens": 500
}
```

**Module 3**: Text Parser - Parse JSON

- Extract summary, tags, and key points from AI response

**Module 4**: Notion - Update a Database Item

- Update the original item with AI-generated content

### Method 3: Custom Node.js Script (Advanced)

#### Prerequisites

```bash
npm install @notionhq/client openai dotenv
```

#### Environment Variables (.env)

```env
NOTION_API_KEY=your_notion_integration_key
NOTION_DATABASE_ID=your_database_id
OPENAI_API_KEY=your_openai_api_key
```

#### Implementation (notion-ai-integration.js)

```javascript
require('dotenv').config();
const { Client } = require('@notionhq/client');
const OpenAI = require('openai');

// Initialize clients
const notion = new Client({ auth: process.env.NOTION_API_KEY });
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Configuration
const DATABASE_ID = process.env.NOTION_DATABASE_ID;

/**
 * Fetch new notes from Notion database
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
    });

    return response.results;
  } catch (error) {
    console.error('Error fetching notes:', error);
    return [];
  }
}

/**
 * Generate AI summary and tags using ChatGPT
 */
async function generateAIInsights(content) {
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: `You are an expert at analyzing and organizing information. 
                   Provide structured insights in JSON format.`,
        },
        {
          role: 'user',
          content: `Analyze this note and provide:
                   1. A concise summary (2-3 sentences)
                   2. 5 relevant tags
                   3. 3 key takeaways
                   
                   Note: ${content}
                   
                   Respond ONLY with valid JSON in this format:
                   {
                     "summary": "...",
                     "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
                     "keyTakeaways": ["point1", "point2", "point3"]
                   }`,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const aiResponse = completion.choices[0].message.content;
    return JSON.parse(aiResponse);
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
                content: insights.keyTakeaways.join('\n• '),
              },
            },
          ],
        },
      },
    });

    console.log(`✅ Updated page: ${pageId}`);
  } catch (error) {
    console.error('Error updating Notion page:', error);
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

  return `${title}\n\n${content}`;
}

/**
 * Main processing function
 */
async function processNotes() {
  console.log('🚀 Starting AI processing...');

  const notes = await fetchNewNotes();
  console.log(`📝 Found ${notes.length} notes to process`);

  for (const note of notes) {
    const content = extractContent(note);

    if (content.trim().length < 50) {
      console.log(`⏭️  Skipping short note: ${note.id}`);
      continue;
    }

    console.log(`🤖 Processing note: ${note.id}`);
    const insights = await generateAIInsights(content);

    if (insights) {
      await updateNotionPage(note.id, insights);
      // Rate limiting: wait 1 second between requests
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }

  console.log('✨ Processing complete!');
}

// Run the script
processNotes().catch(console.error);
```

#### Running the Script

```bash
# One-time execution
node notion-ai-integration.js

# Schedule with cron (every hour)
# Add to crontab: 0 * * * * cd /path/to/project && node notion-ai-integration.js
```

## AI Prompt Templates

### 1. Resource Summarization

```
Analyze this article/resource and provide:

Title: {{title}}
URL: {{url}}
Content: {{content}}

Please provide:
1. A 2-3 sentence summary
2. 5 relevant topic tags
3. Key takeaways (3-5 points)
4. Difficulty level (Beginner/Intermediate/Advanced)
5. Estimated reading time

Format as JSON.
```

### 2. Meeting Notes Processing

```
Process these meeting notes:

{{meeting_notes}}

Extract:
1. Summary of discussion
2. Action items with owners
3. Decisions made
4. Follow-up topics
5. Relevant tags

Format as structured JSON.
```

### 3. Project Analysis

```
Analyze this project:

Name: {{project_name}}
Description: {{description}}
Current Status: {{status}}

Provide:
1. Risk assessment
2. Suggested next steps
3. Required resources
4. Timeline estimate
5. Success metrics

Format as JSON.
```

## API Rate Limits & Costs

### OpenAI (ChatGPT)

- **GPT-4**: $0.03/1K input tokens, $0.06/1K output tokens
- **GPT-3.5-turbo**: $0.0015/1K input tokens, $0.002/1K output tokens
- **Rate Limit**: 3,500 requests/min (paid tier)

### Notion API

- **Rate Limit**: 3 requests/second
- **Free**: Unlimited API calls

### Zapier

- **Free**: 100 tasks/month
- **Starter**: $19.99/month (750 tasks)

### Make.com

- **Free**: 1,000 operations/month
- **Core**: $9/month (10,000 operations)

## Best Practices

1. **Batch Processing**: Process multiple items together to reduce API calls
2. **Error Handling**: Always implement retry logic for failed API calls
3. **Rate Limiting**: Respect API rate limits with delays between requests
4. **Cost Optimization**: Use GPT-3.5-turbo for simple tasks, GPT-4 for complex analysis
5. **Caching**: Cache AI responses to avoid duplicate processing
6. **Monitoring**: Log all API calls and track usage

## Troubleshooting

### Issue: "Notion API returns 401 Unauthorized"

**Solution**:

- Check if integration has access to the database
- Verify API key is correct
- Ensure database is shared with integration

### Issue: "OpenAI API rate limit exceeded"

**Solution**:

- Add delays between requests (1-2 seconds)
- Upgrade to paid tier for higher limits
- Implement exponential backoff retry logic

### Issue: "AI responses are inconsistent"

**Solution**:

- Lower temperature parameter (0.3-0.5 for consistent output)
- Provide more specific prompts
- Use JSON mode for structured output

## Security Considerations

1. **Never commit API keys** to version control
2. **Use environment variables** for sensitive data
3. **Implement access controls** on Notion databases
4. **Rotate API keys** regularly
5. **Monitor API usage** for unusual activity

## Next Steps

1. Set up your first automation workflow
2. Test with a small dataset
3. Monitor results and refine prompts
4. Scale to full database
5. Explore advanced AI features (embeddings, fine-tuning)
