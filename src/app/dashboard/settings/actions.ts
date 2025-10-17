
'use server';

import { ai } from '@/ai/genkit';
import 'dotenv/config';

/**
 * A server action to test the connection to the Gemini API.
 */
export async function testAiConnection(): Promise<{ success: boolean; message: string; }> {
  // Ensure the API key is being loaded. This is for debugging.
  if (!process.env.GEMINI_API_KEY) {
    return {
        success: false,
        message: "GEMINI_API_KEY is not found in the environment variables. Please check your .env file."
    };
  }

  try {
    const { text } = await ai.generate({
      model: 'gemini-pro', // Corrected model name
      prompt: 'hello',
    });

    if (text) {
      return {
        success: true,
        message: 'Successfully connected to the AI service.',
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
