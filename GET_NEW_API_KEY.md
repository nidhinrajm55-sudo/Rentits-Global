# How to Get a New Gemini API Key

## Quick Steps (2 minutes):

1. **Go to Google AI Studio**
   - Visit: https://aistudio.google.com/app/apikey
   - Sign in with your Google account

2. **Create New API Key**
   - Click "Create API Key"
   - Give it a name (e.g., "AI Resume Builder")
   - Copy the new API key

3. **Update Your Project**
   - Open: `/Users/nidhin/Downloads/ai-resume-builder/backend/.env`
   - Replace the old key with the new one:
   ```
   GEMINI_API_KEY=your_new_api_key_here
   ```

4. **Restart Backend**
   - Kill current backend process
   - Run: `npm start` from backend directory

## Benefits of New Key:
- ✅ Fresh free tier quota
- ✅ Full AI analysis capabilities
- ✅ Real grammar checking
- ✅ Accurate resume scoring

## Note:
- Each Google account gets free tier quota
- Old keys will reset after 24 hours if you want to keep them
