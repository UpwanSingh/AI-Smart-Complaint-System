/**
 * AI Controller
 * Integrates OpenRouter AI API to analyze complaints
 * Provides: Priority Detection, Department Recommendation,
 *           Complaint Summary, and Auto-generated Response
 * @module controllers/aiController
 */

const Complaint = require('../models/Complaint');

/**
 * @desc    Analyze complaint using AI (OpenRouter API)
 * @route   POST /api/ai/analyze
 * @body    { complaintId } or { title, description, category, location }
 * @access  Private
 */
const analyzeComplaint = async (req, res, next) => {
  try {
    let { complaintId, title, description, category, location } = req.body;

    // If complaintId is provided, fetch from database
    let complaint = null;
    if (complaintId) {
      complaint = await Complaint.findById(complaintId);
      if (!complaint) {
        return res.status(404).json({
          success: false,
          error: 'Complaint not found'
        });
      }
      title = complaint.title;
      description = complaint.description;
      category = complaint.category;
      location = complaint.location;
    }

    // Validate that we have the necessary data
    if (!title || !description) {
      return res.status(400).json({
        success: false,
        error: 'Complaint title and description are required for analysis'
      });
    }

    // Build the AI prompt
    const prompt = `You are an AI assistant for a Smart Complaint Management System. Analyze the following complaint and provide a structured JSON response.

Complaint Details:
- Title: ${title}
- Description: ${description}
- Category: ${category || 'Not specified'}
- Location: ${location || 'Not specified'}

Respond ONLY with a valid JSON object (no markdown, no code blocks, no extra text) with these exact fields:
{
  "priority": "Low" or "Medium" or "High" or "Critical",
  "department": "The recommended department to handle this complaint (e.g., Water Department, Electricity Board, Sanitation Department, Roads & Infrastructure, Public Safety, Municipal Corporation)",
  "summary": "A concise 1-2 sentence summary of the complaint",
  "autoResponse": "A professional, empathetic response message to send to the complainant acknowledging their complaint and informing them of next steps"
}`;

    // Call OpenRouter AI API
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:5173',
        'X-Title': 'Smart Complaint Management System'
      },
      body: JSON.stringify({
        model: 'deepseek/deepseek-v4-flash:free',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 500
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('OpenRouter API Error:', errorData);
      return res.status(500).json({
        success: false,
        error: 'AI analysis failed. Please try again.'
      });
    }

    const data = await response.json();
    const aiText = data.choices[0].message.content.trim();

    // Parse AI response
    let aiResult;
    try {
      // Remove any potential markdown code block markers
      const cleanedText = aiText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      aiResult = JSON.parse(cleanedText);
    } catch (parseError) {
      console.error('AI Response Parse Error:', aiText);
      // Provide fallback response
      aiResult = {
        priority: 'Medium',
        department: category || 'General Administration',
        summary: `Complaint regarding ${title} at ${location}`,
        autoResponse: `Dear Citizen, your complaint regarding "${title}" has been received and is being processed. Our team will review it shortly. Thank you for bringing this to our attention.`
      };
    }

    // If we have a complaint document, update it with AI analysis
    if (complaint) {
      complaint.aiAnalysis = {
        priority: aiResult.priority,
        department: aiResult.department,
        summary: aiResult.summary,
        autoResponse: aiResult.autoResponse
      };
      await complaint.save();
    }

    res.json({
      success: true,
      message: 'Complaint analyzed successfully',
      data: {
        priority: aiResult.priority,
        department: aiResult.department,
        summary: aiResult.summary,
        autoResponse: aiResult.autoResponse
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { analyzeComplaint };
