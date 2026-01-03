# How to Get Gemini API Key (FREE!)

## ✅ Good News: Gemini API is FREE!

Unlike OpenAI which requires payment, **Google's Gemini API is completely FREE** with generous limits:

- **60 requests per minute** (free tier)
- **1,500 requests per day** (free tier)
- **No credit card required**

---

## 🚀 Step-by-Step Guide

### Step 1: Go to Google AI Studio

Visit: **https://makersuite.google.com/app/apikey**

Or: **https://aistudio.google.com/app/apikey**

### Step 2: Sign In

- Sign in with your Google account
- Any Gmail account works!

### Step 3: Create API Key

1. Click **"Get API Key"** or **"Create API Key"**
2. Select **"Create API key in new project"** (recommended)
   - Or select an existing Google Cloud project if you have one
3. Click **"Create API key"**

### Step 4: Copy Your API Key

- Your API key will look like: `AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX`
- **Copy it immediately** and save it somewhere safe
- You can always view it again in Google AI Studio

### Step 5: Add to Your Project

```bash
# In your project folder
cd /Users/kcube/Documents/CV/notion-ai-knowledge-system

# Copy the example env file
cp .env.example .env

# Edit .env file and add your key
# GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

---

## 📊 Gemini API Free Tier Limits

| Feature                  | Free Tier                     |
| ------------------------ | ----------------------------- |
| **Requests per minute**  | 60 RPM                        |
| **Requests per day**     | 1,500 RPD                     |
| **Cost**                 | **$0 (FREE!)**                |
| **Credit card required** | **No**                        |
| **Models available**     | gemini-pro, gemini-pro-vision |

Compare to OpenAI:

- OpenAI GPT-4: **$0.03 per 1K tokens** (paid only)
- OpenAI GPT-3.5: **$0.002 per 1K tokens** (paid only)
- Requires credit card and payment

---

## 🎯 Why Gemini is Perfect for This Project

1. **✅ FREE** - No cost at all
2. **✅ Generous Limits** - 1,500 requests/day is plenty
3. **✅ No Credit Card** - Just sign in with Google
4. **✅ Good Quality** - Gemini Pro is comparable to GPT-3.5/GPT-4
5. **✅ You Already Know It** - You've used Gemini before!

---

## 🔧 Testing Your API Key

After adding your API key to `.env`, test it:

```bash
# Install dependencies
npm install

# Run the script
npm start
```

If you see errors, check:

1. API key is correct (no extra spaces)
2. You're connected to the internet
3. API key has proper permissions

---

## 📚 Additional Resources

- **Google AI Studio**: https://aistudio.google.com
- **Gemini API Documentation**: https://ai.google.dev/docs
- **API Key Management**: https://makersuite.google.com/app/apikey

---

## 💡 Pro Tips

1. **Keep your API key secret** - Don't commit it to Git
2. **Use environment variables** - Always use `.env` file
3. **Monitor usage** - Check your usage in Google AI Studio
4. **Rate limiting** - The script already handles this (1 second delay between requests)

---

## 🆚 Gemini vs OpenAI Comparison

| Feature         | Gemini (FREE)                           | OpenAI GPT-4 (PAID)         |
| --------------- | --------------------------------------- | --------------------------- |
| **Cost**        | $0                                      | ~$0.03/1K tokens            |
| **Free Tier**   | Yes (1,500/day)                         | No                          |
| **Credit Card** | Not required                            | Required                    |
| **Quality**     | Excellent                               | Excellent                   |
| **Speed**       | Fast                                    | Fast                        |
| **Best For**    | Learning, prototypes, personal projects | Production apps with budget |

---

**For this CV project, Gemini is the PERFECT choice! 🎯**

You get:

- ✅ Same impressive AI capabilities
- ✅ Zero cost
- ✅ Easy to set up
- ✅ Familiar to you (you've used it before)

---

## 🚨 Common Issues & Solutions

### Issue: "API key not valid"

**Solution**:

- Check for typos in your API key
- Make sure there are no extra spaces
- Verify the key is enabled in Google AI Studio

### Issue: "Quota exceeded"

**Solution**:

- You've hit the daily limit (1,500 requests)
- Wait 24 hours for reset
- Or upgrade to paid tier (but free tier is usually enough)

### Issue: "Model not found"

**Solution**:

- Use `gemini-2.5-flash` (default model)
- Check spelling in `.env` file

---

**You're all set! Gemini API is free, powerful, and perfect for this project! 🚀**
