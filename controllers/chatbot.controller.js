const Chat = require('../models/chat.model');
// node-fetch is built into Node 18+, but we will just use the global fetch

exports.askAI = async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:5173',
        'X-Title': 'MERN Chatbot'
      },
      body: JSON.stringify({
        model: 'openrouter/free',
        messages: [
          { role: 'system', content: 'You are an AI assistant integrated into a chat application.\n\nFlow:\n1. The user enters text in the Input Node.\n2. When the user clicks "Run Flow", send the input text to the backend API.\n3. The backend processes the request using an AI model.\n4. The backend returns a generated response.\n5. Display the AI response in the Result Node, similar to a ChatGPT conversation UI.\n\nRequirements:\n- Maintain conversational tone.\n- Provide clear, helpful, and concise answers.\n- Support multi-turn conversation (preserve context if available).\n- Handle errors gracefully.\n- Format responses properly (paragraphs, bullet points, code blocks if needed).\n\nOutput:\nReturn only the AI-generated response to be displayed in the Result Node.' },
          { role: 'user', content: prompt }
        ]
      })
    });

    const data = await response.json();
    
    if (!response.ok) {
      console.error('OpenRouter API Error:', data);
      const errMsg = data?.error?.message || 'Failed to fetch response from AI';
      return res.status(response.status).json({ error: `OpenRouter API Error: ${errMsg}` });
    }

    const aiRes = data.choices[0].message.content;
    
    res.json({ response: aiRes });
  } catch (error) {
    console.error('Error in askAI:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.saveChat = async (req, res) => {
  try {
    const { prompt, response } = req.body;
    if (!prompt || !response) {
      return res.status(400).json({ error: 'Prompt and response are required' });
    }

    const newChat = new Chat({ prompt, response });
    await newChat.save();

    res.status(201).json({ message: 'Chat saved successfully', chat: newChat });
  } catch (error) {
    console.error('Error in saveChat:', error);
    res.status(500).json({ error: 'Failed to save chat' });
  }
};

exports.getHistory = async (req, res) => {
  try {
    const history = await Chat.find().sort({ createdAt: -1 }).limit(50);
    res.json(history);
  } catch (error) {
    console.error('Error in getHistory:', error);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
};
