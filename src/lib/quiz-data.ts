
export interface Quiz {
  questions: {
    question: string;
    options: string[];
    correctAnswerIndex: number;
    explanation: string;
  }[];
}

export const quizData: { [lessonId: string]: Quiz } = {
  "social-science-history-outbreak-of-world-war-i-and-its-aftermath": {
    questions: [
      {
        question: "What was the immediate spark that triggered the outbreak of World War I?",
        options: [
          "The sinking of the Lusitania",
          "Germany's invasion of Belgium",
          "The assassination of Archduke Franz Ferdinand",
          "The Russian Revolution"
        ],
        correctAnswerIndex: 2,
        explanation: "The assassination of Archduke Franz Ferdinand of Austria-Hungary in Sarajevo on June 28, 1914, is widely cited as the immediate cause of the war."
      },
      {
        question: "Which three nations formed the Triple Entente?",
        options: [
          "Germany, Austria-Hungary, and Italy",
          "France, Russia, and Britain",
          "USA, Britain, and France",
          "Germany, Russia, and Britain"
        ],
        correctAnswerIndex: 1,
        explanation: "Europe was divided into two major alliance systems. The Triple Entente consisted of France, Russia, and Britain."
      },
      {
        question: "What type of warfare dominated the Western Front, leading to a stalemate and massive casualties?",
        options: [
          "Guerilla warfare",
          "Naval warfare",
          "Air combat",
          "Trench warfare"
        ],
        correctAnswerIndex: 3,
        explanation: "Trench warfare was the dominant form of combat on the Western Front, characterized by long, static lines of fortified trenches and extremely high casualties."
      },
      {
        question: "Which event led to Russia's withdrawal from World War I in 1917?",
        options: [
          "A major military defeat",
          "The Russian Revolution",
          "A peace treaty with Germany",
          "The entry of the USA into the war"
        ],
        correctAnswerIndex: 1,
        explanation: "Internal turmoil and the Bolshevik Revolution in 1917 led to Russia's withdrawal from the war to focus on its domestic political changes."
      },
      {
        question: "What was the main purpose of the League of Nations, formed after WWI?",
        options: [
          "To enforce reparations on Germany",
          "To promote global trade",
          "To prevent future wars",
          "To form a military alliance against communism"
        ],
        correctAnswerIndex: 2,
        explanation: "The League of Nations was created with the primary goal of preventing future global conflicts through diplomacy and collective security."
      },
      {
        question: "The competition between Britain and Germany in building up their naval forces was an example of what?",
        options: [
          "Imperialism",
          "Nationalism",
          "Militarism",
          "Alliances"
        ],
        correctAnswerIndex: 2,
        explanation: "The Anglo-German naval race was a key component of the broader arms race, which is a classic example of militarism leading up to the war."
      },
      {
        question: "The Treaty of Versailles famously included the 'War Guilt Clause', which placed blame for the war on which country?",
        options: [
          "Austria-Hungary",
          "Serbia",
          "Germany",
          "France"
        ],
        correctAnswerIndex: 2,
        explanation: "Article 231 of the Treaty of Versailles, known as the 'War Guilt Clause', forced Germany to accept full responsibility for causing the war."
      },
      {
        question: "Which country's entry into the war in 1917 was a major turning point?",
        options: [
          "Italy",
          "Japan",
          "Ottoman Empire",
          "USA"
        ],
        correctAnswerIndex: 3,
        explanation: "The entry of the United States in 1917, prompted by Germany's unrestricted submarine warfare, brought fresh troops and resources that tipped the balance in favor of the Allies."
      },
      {
        question: "What was Pan-Slavism, a form of aggressive nationalism, most associated with?",
        options: [
          "Germany",
          "Serbia",
          "France",
          "Britain"
        ],
        correctAnswerIndex: 1,
        explanation: "Pan-Slavism, a movement to unite all Slavic peoples, was a powerful force in Serbia and a contributing factor to the tensions in the Balkans."
      },
      {
        question: "When was the armistice that ended the fighting in World War I signed?",
        options: [
          "June 28, 1914",
          "April 6, 1917",
          "November 11, 1918",
          "June 28, 1919"
        ],
        correctAnswerIndex: 2,
        explanation: "The armistice was signed on November 11, 1918, which is still commemorated as Armistice Day or Remembrance Day in many countries."
      }
    ]
  },
  "social-science-geography-india-location-relief-and-drainage": {
    questions: [
      {
        question: "What is the rank of India in the world in terms of area?",
        options: ["5th", "6th", "7th", "8th"],
        correctAnswerIndex: 2,
        explanation: "India is the 7th largest country in the world by geographical area."
      },
      {
        question: "Which important line of latitude passes through the middle of India?",
        options: ["Tropic of Capricorn", "Equator", "Arctic Circle", "Tropic of Cancer"],
        correctAnswerIndex: 3,
        explanation: "The Tropic of Cancer (23.5°N) passes through the middle of the country, dividing it into almost two equal climatic zones."
      },
      {
        question: "The Great Northern Plains of India are formed by the alluvial deposits of which three major river systems?",
        options: ["Ganga, Yamuna, Godavari", "Indus, Ganga, Brahmaputra", "Narmada, Tapti, Mahanadi", "Krishna, Cauvery, Ganga"],
        correctAnswerIndex: 1,
        explanation: "The fertile Great Northern Plains were formed by the sediments brought down by the Indus, Ganga, and Brahmaputra rivers and their tributaries."
      },
      {
        question: "Which of the following is a west-flowing Peninsular river?",
        options: ["Godavari", "Krishna", "Cauvery", "Narmada"],
        correctAnswerIndex: 3,
        explanation: "While most Peninsular rivers like Godavari, Krishna, and Cauvery flow east into the Bay of Bengal, the Narmada and Tapti are major exceptions that flow west into the Arabian Sea."
      },
      {
        question: "What are the three parallel ranges of the Himalayan Mountains?",
        options: ["Himadri, Himachal, Shiwaliks", "Karakoram, Zaskar, Ladakh", "Aravali, Vindhya, Satpura", "Western Ghats, Eastern Ghats, Nilgiris"],
        correctAnswerIndex: 0,
        explanation: "The Himalayas consist of three main parallel ranges: the Greater Himalayas (Himadri), the Lesser Himalayas (Himachal), and the Outer Himalayas (Shiwaliks)."
      },
      {
        question: "Which islands are located in the Bay of Bengal?",
        options: ["Lakshadweep Islands", "Maldives Islands", "Andaman and Nicobar Islands", "Daman and Diu"],
        correctAnswerIndex: 2,
        explanation: "The Andaman and Nicobar Islands are located in the Bay of Bengal, to the southeast of the Indian mainland."
      },
      {
        question: "The Peninsular Plateau is primarily composed of what type of rocks?",
        options: ["Sedimentary rocks", "Metamorphic rocks", "Old crystalline rocks", "Volcanic ash"],
        correctAnswerIndex: 2,
        explanation: "The Peninsular Plateau is a tableland composed of old crystalline, igneous, and metamorphic rocks, making it one of the oldest landmasses."
      },
      {
        question: "The Western and Eastern Ghats are the edges of which physiographic division?",
        options: ["The Great Northern Plains", "The Himalayan Mountains", "The Peninsular Plateau", "The Coastal Plains"],
        correctAnswerIndex: 2,
        explanation: "The Western Ghats and Eastern Ghats mark the western and eastern edges of the Deccan Plateau, which is part of the larger Peninsular Plateau."
      },
      {
        question: "Which river system has its basin covering parts of India and Pakistan?",
        options: ["Ganga", "Brahmaputra", "Indus", "Godavari"],
        correctAnswerIndex: 2,
        explanation: "The Indus river system originates in Tibet, flows through Ladakh in India, and then enters Pakistan, with its tributaries spread across both countries."
      },
      {
        question: "Which physical division is also known as the Thar Desert?",
        options: ["The Islands", "The Indian Desert", "The Coastal Plains", "The Central Highlands"],
        correctAnswerIndex: 1,
        explanation: "The Indian Desert, located in the western part of India, is also known as the Thar Desert."
      }
    ]
  },
  "social-science-civics-indian-constitution": {
    questions: [
      {
        question: "Who was the chairman of the Drafting Committee of the Indian Constituent Assembly?",
        options: ["Jawaharlal Nehru", "Dr. B.R. Ambedkar", "Sardar Vallabhbhai Patel", "Dr. Rajendra Prasad"],
        correctAnswerIndex: 1,
        explanation: "Dr. B.R. Ambedkar is widely regarded as the chief architect of the Indian Constitution and served as the Chairman of the Drafting Committee."
      },
      {
        question: "The Preamble of the Indian Constitution declares India as a...",
        options: ["Sovereign, Democratic, Republic", "Sovereign, Socialist, Secular, Democratic Republic", "Federal, Democratic, Republic", "Sovereign, Capitalist, Democratic Republic"],
        correctAnswerIndex: 1,
        explanation: "The Preamble explicitly states that India is a 'Sovereign, Socialist, Secular, and Democratic Republic'."
      },
      {
        question: "In which part of the Constitution are the Fundamental Rights guaranteed?",
        options: ["Part I", "Part II", "Part III", "Part IV"],
        correctAnswerIndex: 2,
        explanation: "Part III of the Constitution contains the Fundamental Rights, which are the basic human rights guaranteed to all citizens."
      },
      {
        question: "Which of the following describes the Directive Principles of State Policy (DPSP)?",
        options: ["They are legally enforceable by courts.", "They are guidelines for the government to make laws.", "They are the fundamental duties of citizens.", "They can be suspended during an emergency."],
        correctAnswerIndex: 1,
        explanation: "The DPSP, found in Part IV, are guidelines or principles for the state to follow in governance. They are not enforceable by any court (non-justiciable)."
      },
      {
        question: "Which of these is NOT one of the six fundamental rights?",
        options: ["Right to Equality", "Right to Freedom", "Right to Property", "Right against Exploitation"],
        correctAnswerIndex: 2,
        explanation: "The Right to Property was originally a Fundamental Right but was removed by the 44th Amendment Act in 1978. It is now a legal right, not a fundamental one."
      },
      {
        question: "How long did it take the Constituent Assembly to draft the Constitution?",
        options: ["Nearly 1 year", "Nearly 2 years", "Nearly 3 years", "Nearly 4 years"],
        correctAnswerIndex: 2,
        explanation: "The Constituent Assembly took 2 years, 11 months, and 18 days, which is nearly 3 years, to complete the drafting of the Constitution."
      },
      {
        question: "The concept of a parliamentary system of government in India is borrowed from which country?",
        options: ["USA", "France", "United Kingdom (Britain)", "Canada"],
        correctAnswerIndex: 2,
        explanation: "The parliamentary form of government, with a Prime Minister and a Council of Ministers responsible to the legislature, is heavily influenced by the British system."
      },
      {
        question: "Fundamental Duties were added to the Constitution based on the recommendations of which committee?",
        options: ["Sarkaria Committee", "Balwant Rai Mehta Committee", "Swaran Singh Committee", "Ashok Mehta Committee"],
        correctAnswerIndex: 2,
        explanation: "The Fundamental Duties were incorporated into the Constitution in 1976 through the 42nd Amendment, based on the recommendations of the Swaran Singh Committee."
      },
      {
        question: "What does 'Secular' mean in the context of the Indian Preamble?",
        options: ["The state has its own religion.", "The state promotes one religion over others.", "The state does not have an official religion and treats all religions equally.", "Religion is not allowed in public life."],
        correctAnswerIndex: 2,
        explanation: "Secularism in India means that the state is neutral in matters of religion and does not uphold any particular religion as the official state religion."
      },
      {
        question: "What does it mean that the Fundamental Rights are 'justiciable'?",
        options: ["They are just ideas.", "They can be enforced by a court of law.", "They can be changed easily.", "They are not important."],
        correctAnswerIndex: 1,
        explanation: "Being 'justiciable' means that if a citizen's Fundamental Rights are violated, they can go to court (the Supreme Court or High Courts) to seek enforcement and protection of those rights."
      }
    ]
  }
};
