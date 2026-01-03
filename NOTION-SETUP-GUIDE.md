# 📖 Notion Database Setup - Step by Step Guide

## Part 1: Create a New Page and Database

### Step 1: Create a New Page in Notion

1. Open Notion (https://notion.so)
2. In the sidebar, click **"+ New page"** or press `Cmd + N` (Mac) / `Ctrl + N` (Windows)
3. Give it a name: **"AI Knowledge System"** or **"Notes Database"**

### Step 2: Add a Database

1. On your new page, type `/table` and press Enter
2. Or click the **"+"** button and select **"Table - Inline"**
3. A table (database) will be created with default columns

---

## Part 2: Add Database Properties

You'll see a table with a default "Name" column. Now add the other properties:

### How to Add a New Property:

1. Click the **"+"** button at the top-right of the table (next to existing columns)
2. Or hover over any column header and click the **"+"** that appears

### Properties to Add:

#### ✅ Property 1: Title (Already exists!)

- **Name**: Title or Name (default)
- **Type**: Title
- ✅ Already there - don't need to add this!

#### ✅ Property 2: Content

1. Click **"+"** to add new property
2. Name it: **Content**
3. Type: Select **"Text"**
4. Click outside to save

#### ✅ Property 3: AI Summary

1. Click **"+"** to add new property
2. Name it: **AI Summary**
3. Type: Select **"Text"**
4. Click outside to save

#### ✅ Property 4: AI Tags

1. Click **"+"** to add new property
2. Name it: **AI Tags**
3. Type: Select **"Text"**
4. Click outside to save

#### ✅ Property 5: Key Points

1. Click **"+"** to add new property
2. Name it: **Key Points**
3. Type: Select **"Text"**
4. Click outside to save

#### ✅ Property 6: Status

1. Click **"+"** to add new property
2. Name it: **Status**
3. Type: Select **"Select"**
4. Add these options:
   - Type **Draft** and press Enter
   - Type **Reviewed** and press Enter
   - Type **Published** and press Enter
   - Type **Archived** and press Enter
5. Click outside to save

#### ✅ Property 7: Created

1. Click **"+"** to add new property
2. Name it: **Created**
3. Type: Select **"Created time"**
4. Click outside to save

---

## Part 3: Share Database with Integration

### Step 1: Open Database Settings

1. Click the **"..."** (three dots) at the top-right of your database page
2. Or click anywhere on the page and press `Cmd + /` (Mac) / `Ctrl + /` (Windows)

### Step 2: Add Connection

1. In the menu, look for **"Connections"** or **"Add connections"**
2. Click on it
3. You'll see a list of available integrations
4. Find and click **"AI Knowledge System"** (the integration you just created)
5. Click **"Confirm"** or **"Add"**

### Step 3: Verify Connection

You should see a message like:

> "AI Knowledge System can now access this page"

---

## Part 4: Get Database ID

### Method 1: From URL (Easiest)

1. Make sure you're viewing your database page
2. Look at the URL in your browser:
   ```
   https://www.notion.so/xxxxxxxxxxxxxxxxxxxxxxxxxxxxx?v=yyyyyyyyyyyyyyyyyyyy
   ```
3. Copy the part **before** the `?v=`
   - Example: If URL is `https://www.notion.so/abc123def456?v=xyz789`
   - Database ID is: `abc123def456`

### Method 2: From Share Menu

1. Click **"Share"** at top-right
2. Click **"Copy link"**
3. The link will look like: `https://notion.so/xxxxx?v=yyy`
4. The `xxxxx` part is your Database ID

### Method 3: Clean Format

The Database ID is a 32-character string that looks like:

```
1234567890abcdef1234567890abcdef
```

Or with dashes:

```
12345678-90ab-cdef-1234-567890abcdef
```

Both formats work!

---

## Part 5: Add to .env File

Now add your Database ID to the `.env` file:

```bash
# Notion API Configuration
NOTION_API_KEY=secret_abc123def456...
NOTION_DATABASE_ID=1234567890abcdef1234567890abcdef

# Gemini AI API Configuration (FREE!)
GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXX
GEMINI_MODEL=gemini-pro
```

---

## 📸 Visual Checklist

Your database should look like this:

```
┌─────────────────────────────────────────────────────────────┐
│  AI Knowledge System Database                               │
├──────────┬──────────┬────────────┬─────────┬──────────┬─────┤
│  Title   │ Content  │ AI Summary │ AI Tags │ Key Pts  │ ... │
│ (Title)  │ (Text)   │  (Text)    │ (Text)  │ (Text)   │     │
├──────────┼──────────┼────────────┼─────────┼──────────┼─────┤
│          │          │            │         │          │     │
│  Empty   │  Empty   │   Empty    │  Empty  │  Empty   │     │
│          │          │            │         │          │     │
└──────────┴──────────┴────────────┴─────────┴──────────┴─────┘

Additional columns (scroll right):
│ Status  │ Created        │
│ (Select)│ (Created time) │
├─────────┼────────────────┤
│         │                │
│  Empty  │  Auto-filled   │
│         │                │
└─────────┴────────────────┘
```

---

## ✅ Verification Checklist

Before running the script, verify:

- [ ] Database created in Notion
- [ ] All 7 properties added:
  - [ ] Title (default)
  - [ ] Content (Text)
  - [ ] AI Summary (Text)
  - [ ] AI Tags (Text)
  - [ ] Key Points (Text)
  - [ ] Status (Select with 4 options)
  - [ ] Created (Created time)
- [ ] Database shared with "AI Knowledge System" integration
- [ ] Database ID copied to `.env` file
- [ ] Integration token copied to `.env` file
- [ ] Gemini API key added to `.env` file

---

## 🧪 Test with Sample Data

Add a test note to verify setup:

1. Click **"+ New"** in your database
2. Fill in:
   - **Title**: "Test Note - Introduction to AI"
   - **Content**: "Artificial Intelligence is transforming how we work and live. Machine learning enables computers to learn from data without explicit programming."
   - **Status**: Draft
   - Leave AI fields empty (the script will fill these!)
3. Save the entry

---

## 🚀 Ready to Run!

Once everything is set up:

```bash
cd /Users/kcube/Documents/CV/notion-ai-knowledge-system
npm start
```

The script will:

1. Find your test note (AI Summary is empty)
2. Send it to Gemini AI
3. Get back summary, tags, and key points
4. Update your Notion database automatically!

---

## 🐛 Troubleshooting

### "Database not found"

- Check Database ID is correct (no spaces, correct format)
- Verify database is shared with integration

### "Integration not authorized"

- Make sure you clicked "Add connections" and selected your integration
- Check integration token in `.env` is correct

### "Property not found"

- Verify property names match exactly:
  - "AI Summary" (not "Summary" or "AI_Summary")
  - "AI Tags" (not "Tags")
  - "Key Points" (not "KeyPoints")

---

## 📝 Quick Reference

**Property Names (must match exactly):**

1. Title or Name (default)
2. Content
3. AI Summary
4. AI Tags
5. Key Points
6. Status
7. Created

**Property Types:**

- Title: Title
- Content: Text
- AI Summary: Text
- AI Tags: Text
- Key Points: Text
- Status: Select
- Created: Created time

---

**You're all set! Follow these steps and you'll have your Notion database ready in 5 minutes! 🎉**
