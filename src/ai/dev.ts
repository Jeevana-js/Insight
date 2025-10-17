
// IMPORTANT: This line MUST be the first line of code to execute
import 'dotenv/config';

import { aiTutor } from './flows/ai-tutor';
import { generateQuiz } from './flows/generate-quiz';
import { summarizeChapter } from './flows/summarize-chapter';

// This file is used to register flows for the Genkit development server.
//
// To start the server, run:
// genkit start --tsx src/ai/dev.ts
//
// To watch for changes and automatically restart the server, run:
// genkit start --tsx --watch src/ai/dev.ts
