
// Load environment variables from .env file
import 'dotenv/config';

import { aiTutor } from './ai-tutor';

async function main() {
  console.log("Starting AI Tutor development test with Genkit...");

  // The first call will initialize the Genkit flow
  console.log("Running first test question...");

  try {
    const answer1 = await aiTutor({ question: 'What is the role of the Prime Minister in the Central Government?' });
    console.log('\n\n--- AI Tutor Answer 1 ---');
    console.log(answer1.answer);
    console.log('--------------------------\n');

    console.log("Running second test question...");
    const answer2 = await aiTutor({ question: 'What was the immediate cause of the First World War?' });
    console.log('\n\n--- AI Tutor Answer 2 ---');
    console.log(answer2.answer);
    console.log('--------------------------\n');
  } catch (error) {
    console.error("An error occurred during the test:", error);
  }
}

main();
