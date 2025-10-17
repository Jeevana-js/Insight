
'use server';

import OpenAI from 'openai';

/**
 * A server action to test the connection to the OpenAI API.
 */
export async function testAiConnection(): Promise<{ success: boolean; message: string; }> {
  // Ensure the API key is being loaded. This is for debugging.
  if (!process.env.OPENAI_API_KEY) {
    return {
        success: false,
        message: "OPENAI_API_KEY is not found in the environment variables. Please check your .env file."
    };
  }

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  try {
    const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo', // Using a fast and cheap model for a connection test
        messages: [{ role: 'user', content: 'hello' }],
        max_tokens: 5,
    });

    if (response.choices[0].message?.content) {
      return {
        success: true,
        message: 'Successfully connected to the AI service (OpenAI).',
      };
    } else {
        return {
            success: false,
            message: 'Connection test failed: AI service returned an empty response.'
        }
    }
  } catch (error: any) {
    console.error("AI Connection Test Error:", error);
    // Return the specific error message to the client for clear debugging.
    return {
      success: false,
      message: `Connection test failed: ${error.message || 'An unknown error occurred.'}`,
    };
  }
}
