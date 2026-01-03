# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Prerequisites

- Node.js 18+ installed
- Notion account (free tier works)
- Google Gemini API key (FREE - no credit card needed!)

### Step 1: Clone & Install

```bash
cd /Users/kcube/Documents/CV/notion-ai-knowledge-system
npm install
```

### Step 2: Configure Environment

```bash
# Copy example environment file
cp .env.example .env

# Edit .env and add your API keys
# NOTION_API_KEY=secret_xxxxx
# NOTION_DATABASE_ID=xxxxx
# GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXX
```

### Step 3: Set Up Notion

1. **Create Notion Integration**
   - Go to https://www.notion.so/my-integrations
   - Click "+ New integration"
   - Name: "AI Knowledge System"
   - Copy the "Internal Integration Token" → This is your `NOTION_API_KEY`

2. **Create Database**
   - Create a new page in Notion
   - Add a database (Table view)
   - Add these properties:
     - Title (default)
     - Content (Text)
     - AI Summary (Text)
     - AI Tags (Text)
     - Key Points (Text)
     - Status (Select): Draft, Reviewed, Published, Archived
     - Created (Created time)

3. **Share Database with Integration**
   - Click "..." on your database page
   - Click "Add connections"
   - Select "AI Knowledge System"
   - Copy the database ID from URL: `https://notion.so/xxxxx?v=yyy` → `xxxxx` is your `NOTION_DATABASE_ID`

### Step 4: Get Gemini API Key (FREE!)

1. Go to https://makersuite.google.com/app/apikey or https://aistudio.google.com/app/apikey
2. Sign in with your Google account (any Gmail works!)
3. Click "+ Create API Key" → "Create API key in new project"
4. Copy the key → This is your `GEMINI_API_KEY`
5. **No credit card required!** It's completely FREE!

**See detailed guide**: [GEMINI-API-GUIDE.md](./GEMINI-API-GUIDE.md)

### Step 5: Run the Script

```bash
npm start
```

You should see:

```
🚀 Starting AI processing...
📝 Found X notes to process
🤖 Processing note: xxxxx
✅ Updated page: xxxxx
✨ Processing complete!
```

---

## 📊 Testing the System

### Add a Test Note in Notion

1. Open your Notion database
2. Click "+ New"
3. Add:
   - **Title**: "Introduction to Machine Learning"
   - **Content**: "Machine learning is a subset of artificial intelligence that enables systems to learn and improve from experience without being explicitly programmed. It focuses on developing computer programs that can access data and use it to learn for themselves."
   - **Status**: Draft
4. Save the note

### Run the AI Processing

```bash
npm start
```

### Check Results

Go back to Notion and refresh. You should see:

- **AI Summary**: Filled with a concise summary
- **AI Tags**: Suggested tags like "AI, Machine Learning, Programming"
- **Key Points**: 3 key takeaways

---

## 🎯 Next Steps

### 1. Set Up Automation (Optional)

**Option A: Run on Schedule (Cron)**

```bash
# Install PM2 for process management
npm install -g pm2

# Run script every hour
pm2 start src/notion-ai-integration.js --cron "0 * * * *"
```

**Option B: Use Zapier/Make.com**

- Import templates from `/docs/automation-workflows.md`
- Connect your Notion and OpenAI accounts
- Enable automation

### 2. Customize AI Prompts

Edit `src/notion-ai-integration.js`:

```javascript
// Line ~50: Modify the AI prompt
content: `Analyze this note and provide:
           1. Your custom instruction here
           2. Another instruction
           ...`;
```

### 3. Add More Databases

Follow the same pattern to create:

- Projects Database
- Resources Database
- Tasks Database

See `/docs/database-schema.md` for complete structure.

---

## 🐛 Troubleshooting

### Error: "Notion API returns 401"

- Check if `NOTION_API_KEY` is correct
- Ensure database is shared with integration
- Verify integration has read/write permissions

### Error: "Gemini API error" or "API key not valid"

- Check if `GEMINI_API_KEY` is correct (no extra spaces)
- Ensure you're signed in to Google AI Studio
- Verify API key is enabled
- Check internet connection

### Error: "Quota exceeded"

- Free tier limit: 1,500 requests/day, 60/minute
- Wait 24 hours for daily reset
- Our script already has 1-second delays to respect limits

### Error: "Cannot find module"

- Run `npm install` again
- Check Node.js version: `node --version` (should be 18+)

### No notes being processed

- Check if notes have empty "AI Summary" field
- Verify "Status" is not "Archived"
- Check database ID is correct

---

## 💡 Tips for Best Results

1. **Write Clear Notes**: AI works best with well-written content (50+ characters)
2. **Use Consistent Formatting**: Keep note structure consistent
3. **Review AI Output**: Always review and refine AI-generated content
4. **Batch Processing**: Process multiple notes at once for efficiency
5. **Monitor Usage**: Check Gemini API usage in Google AI Studio (it's free but has daily limits)

---

## 🆘 Need Help?

- Check the documentation in `/docs`
- Review error messages carefully
- Ensure all API keys are valid
- Test with simple notes first

---

**You're all set! Start adding notes to Notion and watch the AI magic happen! ✨**
