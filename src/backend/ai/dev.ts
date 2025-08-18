
import { config } from 'dotenv';
config();

import '@/backend/ai/flows/generate-quiz.ts';
import '@/backend/ai/flows/ai-tutor.ts';
import '@/backend/ai/flows/summarize-chapter.ts';
