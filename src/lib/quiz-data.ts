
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
  "social-science-history-the-world-between-two-world-wars": {
    questions: [
        {
            question: "What event is considered the start of the Great Depression?",
            options: [
                "The end of World War I",
                "The US stock market crash of 1929",
                "The rise of Mussolini in Italy",
                "The invasion of Poland"
            ],
            correctAnswerIndex: 1,
            explanation: "The Great Depression began with the US stock market crash in October 1929, which led to a global economic collapse."
        },
        {
            question: "Who was the leader of the Fascist Party and seized power in Italy in 1922?",
            options: [
                "Adolf Hitler",
                "Joseph Stalin",
                "Benito Mussolini",
                "Winston Churchill"
            ],
            correctAnswerIndex: 2,
            explanation: "Benito Mussolini, leading his Blackshirts, seized power in Italy in 1922 and established a totalitarian, nationalistic Fascist regime."
        },
        {
            question: "Adolf Hitler and the Nazi Party rose to power in Germany by exploiting public resentment over what?",
            options: [
                "The Great Depression and the Treaty of Versailles",
                "The Russian Revolution",
                "The policies of the League of Nations",
                "The fall of the Ottoman Empire"
            ],
            correctAnswerIndex: 0,
            explanation: "The Nazi Party exploited the economic hardship of the Great Depression and the national humiliation caused by the harsh terms of the Treaty of Versailles."
        },
        {
            question: "The Nuremberg Laws, implemented by the Nazi regime, were policies of what?",
            options: [
                "Economic reform",
                "Military expansion",
                "Racial purity",
                "International trade"
            ],
            correctAnswerIndex: 2,
            explanation: "The Nuremberg Laws were antisemitic and racial laws in Nazi Germany that institutionalized the Nazi's policies of racial purity."
        },
        {
            question: "In India, the anti-colonial struggle during the interwar period intensified under the leadership of whom?",
            options: [
                "Jawaharlal Nehru",
                "Subhas Chandra Bose",
                "Sardar Patel",
                "Mahatma Gandhi"
            ],
            correctAnswerIndex: 3,
            explanation: "In India, the freedom struggle intensified significantly under the leadership of Mahatma Gandhi during the period between the two World Wars."
        },
        {
            question: "What was the term for Mussolini's followers who helped him seize power?",
            options: [
                "Brownshirts",
                "Red Guards",
                "Blackshirts",
                "Blueshirts"
            ],
            correctAnswerIndex: 2,
            explanation: "Mussolini's paramilitary wing, known as the Blackshirts, played a crucial role in his rise to power through intimidation and violence."
        },
        {
            question: "What ideology, which grew in Africa during this period, promoted the idea of unity among African peoples?",
            options: [
                "Pan-Africanism",
                "Communism",
                "Fascism",
                "Nationalism"
            ],
            correctAnswerIndex: 0,
            explanation: "Pan-Africanism, a movement advocating for the solidarity of Africans worldwide, grew during this period as nationalist movements began to organize."
        },
        {
            question: "In which country did Nationalists and Communists vie for control during the interwar years?",
            options: [
                "Japan",
                "India",
                "Vietnam",
                "China"
            ],
            correctAnswerIndex: 3,
            explanation: "In China, the Kuomintang (Nationalists) and the Communist Party of China were engaged in a civil war for control of the country."
        },
        {
            question: "Hitler became the Chancellor of Germany in which year?",
            options: [
                "1922",
                "1929",
                "1933",
                "1939"
            ],
            correctAnswerIndex: 2,
            explanation: "Adolf Hitler was appointed Chancellor of Germany on January 30, 1933, which marked a pivotal moment in the establishment of the Nazi regime."
        },
        {
            question: "The economic policy of 'protectionism' that arose during the Great Depression involves what?",
            options: [
                "Increasing international trade",
                "Restricting imports from other countries to protect domestic industries",
                "Providing aid to other countries",
                "Fixing currency exchange rates"
            ],
            correctAnswerIndex: 1,
            explanation: "Protectionism is the economic policy of restricting imports from other countries through methods such as tariffs on imported goods, quotas, and other government regulations."
        }
    ]
  },
  "social-science-history-world-war-ii": {
    questions: [
        {
            question: "What event is considered the official start of World War II in Europe?",
            options: [
                "The annexation of Austria by Germany",
                "The attack on Pearl Harbor",
                "Germany's invasion of Poland",
                "The Battle of Britain"
            ],
            correctAnswerIndex: 2,
            explanation: "Germany's invasion of Poland on September 1, 1939, prompted Britain and France to declare war on Germany, marking the beginning of World War II."
        },
        {
            question: "The policy of 'appeasement' was practiced by Britain and France in response to what?",
            options: [
                "The Soviet Union's expansion",
                "Japan's invasion of Manchuria",
                "Hitler's violations of the Versailles Treaty",
                "Italy's invasion of Ethiopia"
            ],
            correctAnswerIndex: 2,
            explanation: "Appeasement was the policy of making concessions to the dictatorial powers (specifically Hitler) in order to avoid conflict, which ultimately failed."
        },
        {
            question: "What was the 'Blitzkrieg'?",
            options: [
                "A British air defense system",
                "A German tactic of 'lightning war'",
                "The Allied invasion of Normandy",
                "The Soviet winter offensive"
            ],
            correctAnswerIndex: 1,
            explanation: "Blitzkrieg, or 'lightning war', was a German military tactic involving rapid, overwhelming force using tanks and air power, which led to the quick fall of countries like France."
        },
        {
            question: "What event brought the United States into World War II?",
            options: [
                "The fall of France",
                "The Battle of Stalingrad",
                "The sinking of the Lusitania",
                "The attack on Pearl Harbor"
            ],
            correctAnswerIndex: 3,
            explanation: "The surprise attack by Japan on the US naval base at Pearl Harbor on December 7, 1941, led the USA to declare war and officially enter the conflict."
        },
        {
            question: "What was the Holocaust?",
            options: [
                "A major battle on the Eastern Front",
                "The firebombing of Dresden",
                "The systematic genocide of six million Jews by the Nazis",
                "The atomic bombing of Japan"
            ],
            correctAnswerIndex: 2,
            explanation: "The Holocaust was the state-sponsored, systematic persecution and murder of six million European Jews by the Nazi regime and its collaborators."
        },
        {
            question: "The Battle of Stalingrad is considered a major turning point on which front?",
            options: [
                "The Western Front",
                "The Pacific Front",
                "The North African Front",
                "The Eastern Front"
            ],
            correctAnswerIndex: 3,
            explanation: "The Battle of Stalingrad was a brutal military campaign between Russian forces and those of Nazi Germany. The German defeat marked a major turning point on the Eastern Front."
        },
        {
            question: "What does 'D-Day' refer to?",
            options: [
                "The day Germany surrendered",
                "The Allied landings in Normandy, France",
                "The day Japan attacked Pearl Harbor",
                "The start of the Battle of Britain"
            ],
            correctAnswerIndex: 1,
            explanation: "D-Day, June 6, 1944, refers to the Allied invasion of Normandy, which was the largest seaborne invasion in history and opened a crucial second front in Western Europe."
        },
        {
            question: "How did World War II in Asia end?",
            options: [
                "With the surrender of Germany",
                "After the Soviet Union invaded Japan",
                "After the US dropped atomic bombs on Hiroshima and Nagasaki",
                "With a peace treaty signed in Tokyo"
            ],
            correctAnswerIndex: 2,
            explanation: "The war in Asia concluded after the United States dropped atomic bombs on the Japanese cities of Hiroshima and Nagasaki in August 1945, leading to Japan's surrender."
        },
        {
            question: "Which international organization was formed after World War II to replace the failed League of Nations?",
            options: [
                "NATO",
                "The Warsaw Pact",
                "The European Union",
                "The United Nations"
            ],
            correctAnswerIndex: 3,
            explanation: "The United Nations (UN) was established in 1945, after the end of WWII, with the aim of preventing future world wars and promoting international cooperation."
        },
        {
            question: "The Axis powers in World War II primarily consisted of which three countries?",
            options: [
                "Germany, Italy, Soviet Union",
                "Germany, Italy, Japan",
                "Britain, France, USA",
                "Britain, France, Soviet Union"
            ],
            correctAnswerIndex: 1,
            explanation: "The main Axis powers were Germany, Italy, and Japan, who had signed agreements to support each other's expansionist ambitions."
        }
    ]
  },
  "social-science-history-the-world-after-world-war-ii": {
    questions: [
      {
        question: "What was the Cold War?",
        options: [
          "A brief conflict over trade routes",
          "A direct military war between the US and USSR",
          "An ideological and geopolitical struggle between the US and the USSR",
          "A war fought primarily in cold, northern climates"
        ],
        correctAnswerIndex: 2,
        explanation: "The Cold War was a long period of geopolitical tension and ideological struggle between the United States (capitalist, democratic) and the Soviet Union (communist) without large-scale direct fighting between the two."
      },
      {
        question: "The term 'Iron Curtain' was used to describe the division of what?",
        options: [
          "Asia",
          "Africa",
          "Europe",
          "Germany"
        ],
        correctAnswerIndex: 2,
        explanation: "Coined by Winston Churchill, the 'Iron Curtain' symbolized the ideological conflict and physical boundary dividing Europe into two separate areas from the end of World War II until the end of the Cold War."
      },
      {
        question: "What was the purpose of the Marshall Plan?",
        options: [
          "To provide military aid to Eastern Europe",
          "To rebuild Western European economies to prevent the spread of communism",
          "To divide Germany into four zones",
          "To establish the United Nations"
        ],
        correctAnswerIndex: 1,
        explanation: "The Marshall Plan was a U.S. initiative passed in 1948 to provide foreign aid to Western Europe to help rebuild their economies, which was also intended to stop the spread of Soviet Communism."
      },
      {
        question: "NATO and the Warsaw Pact were examples of what?",
        options: [
          "Trade agreements",
          "Cultural exchange programs",
          "Military alliances",
          "Nuclear disarmament treaties"
        ],
        correctAnswerIndex: 2,
        explanation: "NATO (North Atlantic Treaty Organization) was a military alliance formed by the US and its Western allies, while the Warsaw Pact was a rival military alliance formed by the Soviet Union and its Eastern bloc satellite states."
      },
      {
        question: "Which event is considered the most dangerous moment of the Cold War, bringing the world to the brink of nuclear war?",
        options: [
          "The Korean War",
          "The Berlin Airlift",
          "The Cuban Missile Crisis",
          "The Vietnam War"
        ],
        correctAnswerIndex: 2,
        explanation: "The Cuban Missile Crisis of 1962 was a 13-day confrontation between the US and the Soviet Union over Soviet ballistic missiles deployed in Cuba, which is the closest the Cold War came to escalating into a full-scale nuclear war."
      },
      {
        question: "What was the primary goal of the Non-Aligned Movement (NAM)?",
        options: [
          "To align with the Soviet Union",
          "To align with the United States",
          "To remain independent of the two superpower blocs",
          "To promote a global communist revolution"
        ],
        correctAnswerIndex: 2,
        explanation: "The Non-Aligned Movement was founded by leaders of newly independent nations who wanted to avoid being drawn into the Cold War power struggle between the US and the USSR."
      },
      {
        question: "The reforms of 'Glasnost' (openness) and 'Perestroika' (restructuring) were introduced by which Soviet leader?",
        options: [
          "Joseph Stalin",
          "Leonid Brezhnev",
          "Mikhail Gorbachev",
          "Nikita Khrushchev"
        ],
        correctAnswerIndex: 2,
        explanation: "Mikhail Gorbachev introduced the policies of Glasnost and Perestroika in the late 1980s, which inadvertently led to the dissolution of the Soviet Union."
      },
      {
        question: "The Berlin Blockade led to what famous Allied response?",
        options: [
          "The Berlin Wall",
          "The Berlin Airlift",
          "A declaration of war",
          "The formation of NATO"
        ],
        correctAnswerIndex: 1,
        explanation: "When the Soviet Union blocked all land and water access to West Berlin in 1948, the Western Allies responded with the Berlin Airlift, flying in supplies for nearly a year."
      },
      {
        question: "The Cold War officially ended with what event in 1991?",
        options: [
          "The end of the Vietnam War",
          "The signing of the SALT II treaty",
          "The fall of the Berlin Wall",
          "The disintegration of the USSR"
        ],
        correctAnswerIndex: 3,
        explanation: "The collapse and formal dissolution of the Soviet Union in December 1991 is widely considered the end of the Cold War."
      },
      {
        question: "The US policy to stop the spread of communism during the Cold War was known as:",
        options: [
          "The Truman Doctrine",
          "Containment",
          "Détente",
          "Isolationism"
        ],
        correctAnswerIndex: 1,
        explanation: "Containment was the cornerstone of US foreign policy during the Cold War, aiming to prevent the spread of communism beyond its existing borders. The Truman Doctrine was an early expression of this policy."
      }
    ]
  },
  "social-science-history-social-and-religious-reform-movements-in-the-19th-century": {
    questions: [
      {
        question: "Who founded the Brahmo Samaj in 1828 and successfully campaigned for the abolition of Sati?",
        options: [
          "Swami Vivekananda",
          "Raja Ram Mohan Roy",
          "Swami Dayanand Saraswati",
          "Ishwar Chandra Vidyasagar"
        ],
        correctAnswerIndex: 1,
        explanation: "Raja Ram Mohan Roy founded the Brahmo Samaj and was a key figure in social reform, most famously leading the movement to abolish the practice of Sati."
      },
      {
        question: "The Arya Samaj, founded by Swami Dayanand Saraswati, had the motto:",
        options: [
          "'Service to humanity is service to God'",
          "'Go back to the Vedas'",
          "'Truth alone triumphs'",
          "'Unity in diversity'"
        ],
        correctAnswerIndex: 1,
        explanation: "Swami Dayanand Saraswati believed that the Vedas were the source of all true knowledge and gave the call 'Go back to the Vedas' to reject later, corrupting practices."
      },
      {
        question: "Who founded the Ramakrishna Mission, inspired by the teachings of his guru Sri Ramakrishna Paramahamsa?",
        options: [
          "Jyotiba Phule",
          "Raja Ram Mohan Roy",
          "Swami Vivekananda",
          "Sir Syed Ahmed Khan"
        ],
        correctAnswerIndex: 2,
        explanation: "Swami Vivekananda founded the Ramakrishna Mission to carry out humanitarian relief and spread the practical Vedanta teachings of his master."
      },
      {
        question: "Jyotiba Phule's work in Maharashtra primarily focused on:",
        options: [
          "Promoting monotheism",
          "The upliftment of lower castes and education for women",
          "Reforming Muslim society",
          "Translating ancient texts"
        ],
        correctAnswerIndex: 1,
        explanation: "Jyotiba Phule and his wife Savitribai Phule were pioneers in women's education and worked tirelessly against caste discrimination in Maharashtra."
      },
      {
        question: "The Aligarh Movement was started by whom for the social and educational advancement of Muslims?",
        options: [
          "Maulana Abul Kalam Azad",
          "Muhammad Ali Jinnah",
          "Sir Syed Ahmed Khan",
          "Allama Iqbal"
        ],
        correctAnswerIndex: 2,
        explanation: "Sir Syed Ahmed Khan founded the Muhammadan Anglo-Oriental College (later Aligarh Muslim University) and led the Aligarh Movement to promote modern education among Muslims."
      },
      {
        question: "Which reformer was a key figure in the widow remarriage movement?",
        options: [
          "Raja Ram Mohan Roy",
          "Swami Dayanand Saraswati",
          "Keshab Chandra Sen",
          "Ishwar Chandra Vidyasagar"
        ],
        correctAnswerIndex: 3,
        explanation: "Ishwar Chandra Vidyasagar was a prominent reformer in Bengal whose efforts were instrumental in the passing of the Hindu Widows' Remarriage Act of 1856."
      },
      {
        question: "The Prarthana Samaj was a reform movement that was active in which city?",
        options: [
          "Calcutta (Kolkata)",
          "Madras (Chennai)",
          "Delhi",
          "Bombay (Mumbai)"
        ],
        correctAnswerIndex: 3,
        explanation: "The Prarthana Samaj was founded in Bombay in 1867 and focused on social reforms like inter-caste marriage and widow remarriage."
      },
      {
        question: "Which social evil was NOT a primary target of the 19th-century reform movements mentioned?",
        options: [
          "The caste system",
          "Sati",
          "Child marriage",
          "The Zamindari system"
        ],
        correctAnswerIndex: 3,
        explanation: "While the economic exploitation of the Zamindari system was a major issue, the social reform movements primarily focused on socio-religious problems like caste, sati, and child marriage."
      },
      {
        question: "The Brahmo Samaj advocated for which of the following principles?",
        options: [
          "Polytheism and idol worship",
          "Monotheism, reason, and modern education",
          "Strict adherence to caste rules",
          "Rejection of all Western ideas"
        ],
        correctAnswerIndex: 1,
        explanation: "Raja Ram Mohan Roy and the Brahmo Samaj strongly advocated for monotheism (worship of one God), rational thinking, and the adoption of modern, scientific education."
      },
      {
        question: "The Arya Samaj opposed which of the following practices?",
        options: [
          "Education for women",
          "Vedic studies",
          "Idol worship and the caste system",
          "Widow remarriage"
        ],
        correctAnswerIndex: 2,
        explanation: "The Arya Samaj was against what it considered later corruptions of Hinduism, including idol worship, the hereditary caste system, and child marriage, while promoting practices like widow remarriage."
      }
    ]
  },
  "social-science-history-early-revolts-against-british-rule-in-tamil-nadu": {
    questions: [
      {
        question: "What was the administrative system in Tamil Nadu where local chieftains called Palaiyakkarars held power?",
        options: [
          "The Zamindari System",
          "The Ryotwari System",
          "The Palaiyakkarar System",
          "The Mahalwari System"
        ],
        correctAnswerIndex: 2,
        explanation: "The Palaiyakkarar (or Poligar) system was a form of feudal administrative division where chieftains governed territories and often resisted British control."
      },
      {
        question: "Who was one of the earliest Palaiyakkarars to rebel against the British in the 1750s?",
        options: [
          "Veerapandiya Kattabomman",
          "Puli Thevar",
          "Dheeran Chinnamalai",
          "The Marudhu Brothers"
        ],
        correctAnswerIndex: 1,
        explanation: "Puli Thevar of Nerkattumseval was one of the first chieftains in Tamil Nadu to organize a confederacy and fight against the authority of the British and the Nawab of Arcot."
      },
      {
        question: "Veerapandiya Kattabomman, who was publicly hanged in 1799, was the chieftain of which place?",
        options: [
          "Sivaganga",
          "Panchalankurichi",
          "Ettayapuram",
          "Ramnad"
        ],
        correctAnswerIndex: 1,
        explanation: "Veerapandiya Kattabomman was the Palaiyakkarar of Panchalankurichi. His defiance and subsequent execution made him a legendary figure in the history of resistance against the British."
      },
      {
        question: "Who were the leaders of the South Indian Rebellion of 1801 and issued a proclamation of independence?",
        options: [
          "Puli Thevar and Kattabomman",
          "The Marudhu Brothers",
          "Dheeran Chinnamalai and his brothers",
          "The sepoys of Vellore"
        ],
        correctAnswerIndex: 1,
        explanation: "The Marudhu Brothers (Periya Marudhu and Chinna Marudhu) of Sivaganga were the main leaders of the South Indian Rebellion of 1801 and issued the Srirangam Proclamation."
      },
      {
        question: "The Vellore Mutiny of 1806 was an uprising by whom?",
        options: [
          "Palaiyakkarars",
          "Peasants",
          "Indian sepoys",
          "French soldiers"
        ],
        correctAnswerIndex: 2,
        explanation: "The Vellore Mutiny was a significant uprising by Indian sepoys inside the Vellore Fort against new, culturally insensitive military regulations imposed by the British."
      },
      {
        question: "Which chieftain fought against the British in the Kongu region and was hanged in 1805?",
        options: [
          "Kattabomman",
          "Puli Thevar",
          "Dheeran Chinnamalai",
          "Marudhu Pandiyar"
        ],
        correctAnswerIndex: 2,
        explanation: "Dheeran Chinnamalai led resistance against the British in the Kongu region (western Tamil Nadu) and was executed by hanging at the Sankagiri Fort in 1805."
      },
      {
        question: "The Palaiyakkarars were also known by what other name?",
        options: [
          "Zamindars",
          "Nawabs",
          "Poligars",
          "Sultans"
        ],
        correctAnswerIndex: 2,
        explanation: "The term 'Poligar' is the anglicized version of the Tamil word 'Palaiyakkarar', and both refer to the same group of local chieftains."
      },
      {
        question: "What was the main cause of the Vellore Mutiny?",
        options: [
          "High taxes",
          "Annexation of territory",
          "New military regulations concerning dress and appearance",
          "Forced conversion to Christianity"
        ],
        correctAnswerIndex: 2,
        explanation: "The immediate cause of the Vellore Mutiny was the introduction of a new turban (the 'Agnew' turban), which resembled a European hat, and orders for sepoys to remove caste marks and trim their beards, which they saw as an attack on their religious and cultural identity."
      },
      {
        question: "Why is the Vellore Mutiny considered significant?",
        options: [
          "It was the first-ever revolt against the British",
          "It successfully overthrew British rule in South India",
          "It was a precursor to the much larger Sepoy Revolt of 1857",
          "It led to the end of the Palaiyakkarar system"
        ],
        correctAnswerIndex: 2,
        explanation: "Though suppressed, the Vellore Mutiny is considered a significant event as it was the first major sepoy uprising against the British and foreshadowed the larger, more widespread rebellion of 1857."
      },
      {
        question: "The Marudhu Brothers' proclamation of independence in 1801 is often compared to what?",
        options: [
          "The American Declaration of Independence",
          "The Magna Carta",
          "The French Declaration of the Rights of Man",
          "A call for social reform"
        ],
        correctAnswerIndex: 0,
        explanation: "The Tiruchirappalli Proclamation issued by the Marudhu Brothers was an early call for all Indians to unite against the British, and it is sometimes considered an early Indian declaration of independence."
      }
    ]
  },
  "social-science-history-anti-colonial-movements-and-the-birth-of-nationalism": {
    questions: [
      {
        question: "Which of the following was a major economic impact of British rule that fueled nationalism?",
        options: [
          "Rapid industrialization in India",
          "The drain of wealth from India to Britain",
          "Increased salaries for Indian workers",
          "The establishment of a welfare state"
        ],
        correctAnswerIndex: 1,
        explanation: "The 'drain of wealth' theory, popularized by Dadabhai Naoroji, argued that Britain was systematically draining India's resources and wealth, which became a cornerstone of the nationalist critique of British rule."
      },
      {
        question: "In what year was the Indian National Congress (INC) founded?",
        options: [
          "1857",
          "1885",
          "1905",
          "1919"
        ],
        correctAnswerIndex: 1,
        explanation: "The Indian National Congress was founded in December 1885 by A.O. Hume, a retired British official, to provide a platform for educated Indians to voice their political grievances."
      },
      {
        question: "The first phase of the Indian National Congress (1885-1905) is known as the:",
        options: [
          "Extremist Phase",
          "Gandhian Phase",
          "Revolutionary Phase",
          "Moderate Phase"
        ],
        correctAnswerIndex: 3,
        explanation: "The early leaders of the INC were known as Moderates because they used constitutional methods like petitions, prayers, and protests to appeal to the British government."
      },
      {
        question: "What major event in 1905 marked a turning point in Indian nationalism and led to the Swadeshi Movement?",
        options: [
          "The founding of the Muslim League",
          "The Partition of Bengal",
          "The Jallianwala Bagh massacre",
          "The introduction of the Morley-Minto Reforms"
        ],
        correctAnswerIndex: 1,
        explanation: "The Partition of Bengal by Lord Curzon in 1905 was seen as a 'divide and rule' tactic. It sparked widespread protests and the Swadeshi Movement, which called for the boycott of British goods."
      },
      {
        question: "Who was a prominent Moderate leader of the early INC?",
        options: [
          "Bal Gangadhar Tilak",
          "Lala Lajpat Rai",
          "Dadabhai Naoroji",
          "Bipin Chandra Pal"
        ],
        correctAnswerIndex: 2,
        explanation: "Dadabhai Naoroji, known as the 'Grand Old Man of India', was a key Moderate leader who used economic data to critique British rule."
      },
      {
        question: "The commercialization of agriculture under British rule led to what negative consequence?",
        options: [
          "Increased food security",
          "Higher incomes for all farmers",
          "Frequent famines",
          "Less dependence on moneylenders"
        ],
        correctAnswerIndex: 2,
        explanation: "The British policy of forcing farmers to grow cash crops (like cotton and indigo) instead of food crops led to a decline in food grain production and contributed to devastating famines."
      },
      {
        question: "Which of the following was NOT a cause for the rise of Indian nationalism?",
        options: [
          "Political unification under British rule",
          "The introduction of modern education and Western ideas",
          "The promotion of Indian industries by the British",
          "The role of the press in spreading awareness"
        ],
        correctAnswerIndex: 2,
        explanation: "British policies actually led to de-industrialization (the ruin of Indian industries), which was a grievance that fueled nationalism, not a cause for its rise."
      },
      {
        question: "What was the main method used by the Moderates to press their demands?",
        options: [
          "Mass civil disobedience",
          "Armed rebellion",
          "Constitutional agitation through petitions and appeals",
          "Boycotting all British institutions"
        ],
        correctAnswerIndex: 2,
        explanation: "The Moderates had faith in British justice and believed in using constitutional methods, such as submitting petitions and resolutions, to persuade the British to grant reforms."
      },
      {
        question: "Which early political association was formed to voice Indian grievances before the INC?",
        options: [
          "The Ghadar Party",
          "The Indian Association",
          "The Swaraj Party",
          "The Forward Bloc"
        ],
        correctAnswerIndex: 1,
        explanation: "The Indian Association, founded by Surendranath Banerjee and Ananda Mohan Bose in 1876, was one of the most important pre-Congress nationalist organizations."
      },
      {
        question: "The 'Swadeshi Movement' was a direct response to what British action?",
        options: [
          "The Vernacular Press Act",
          "The Arms Act",
          "The Partition of Bengal",
          "The Rowlatt Act"
        ],
        correctAnswerIndex: 2,
        explanation: "The Swadeshi Movement, which involved boycotting foreign goods and promoting domestic products, was launched as a protest against the Partition of Bengal in 1905."
      }
    ]
  },
  "social-science-history-nationalism-gandhian-phase": {
    questions: [
      {
        question: "In what year did Mahatma Gandhi return to India from South Africa?",
        options: [
          "1905",
          "1915",
          "1919",
          "1920"
        ],
        correctAnswerIndex: 1,
        explanation: "Mahatma Gandhi returned to India from South Africa in January 1915, after which he became the undisputed leader of the Indian National Congress."
      },
      {
        question: "The Champaran Satyagraha of 1917 was launched to support the cause of whom?",
        options: [
          "Textile mill workers",
          "Peasants affected by famine",
          "Indigo farmers",
          "Salt producers"
        ],
        correctAnswerIndex: 2,
        explanation: "The Champaran Satyagraha was Gandhi's first major Satyagraha in India, launched to address the grievances of indigo farmers who were being exploited by European planters."
      },
      {
        question: "What event prompted Gandhi to launch the nationwide Rowlatt Satyagraha in 1919?",
        options: [
          "The Partition of Bengal",
          "The Jallianwala Bagh massacre",
          "The repressive Rowlatt Act",
          "The failure of the Cripps Mission"
        ],
        correctAnswerIndex: 2,
        explanation: "The Rowlatt Act allowed for the detention of political prisoners without trial, which was seen as a severe infringement of civil liberties, prompting Gandhi to call for a nationwide Satyagraha."
      },
      {
        question: "The Non-Cooperation Movement (1920-22) was called off by Gandhi due to what event?",
        options: [
          "The Chauri Chaura incident",
          "The signing of the Gandhi-Irwin Pact",
          "The start of World War II",
          "The arrest of all major leaders"
        ],
        correctAnswerIndex: 0,
        explanation: "Gandhi, a firm believer in non-violence, was deeply disturbed by the Chauri Chaura incident, where a mob of protestors killed several policemen, and he decided to call off the movement."
      },
      {
        question: "The Civil Disobedience Movement was famously launched with what event in 1930?",
        options: [
          "A boycott of legislatures",
          "The Dandi Salt March",
          "A general strike in Bombay",
          "The Bardoli Satyagraha"
        ],
        correctAnswerIndex: 1,
        explanation: "Gandhi launched the Civil Disobedience Movement by leading the Dandi March to the sea, where he and his followers broke the British salt law by making their own salt."
      },
      {
        question: "What was the famous slogan given by Gandhi during the Quit India Movement of 1942?",
        options: [
          "'Swaraj is my birthright'",
          "'Inquilab Zindabad'",
          "'Do or Die'",
          "'Jai Hind'"
        ],
        correctAnswerIndex: 2,
        explanation: "At the launch of the Quit India Movement, Gandhi gave the call 'Do or Die', urging the masses to act as if they were free and not to rest until freedom was achieved."
      },
      {
        question: "The Ahmedabad Mill Strike of 1918 was Gandhi's first use of what method in India?",
        options: [
          "Boycott",
          "Hunger strike",
          "March",
          "Non-payment of taxes"
        ],
        correctAnswerIndex: 1,
        explanation: "During the Ahmedabad Mill Strike, Gandhi undertook his first hunger strike (fast unto death) in India to pressure the mill owners to concede to the workers' demands."
      },
      {
        question: "The Jallianwala Bagh massacre occurred in which city?",
        options: [
          "Lahore",
          "Amritsar",
          "Delhi",
          "Calcutta"
        ],
        correctAnswerIndex: 1,
        explanation: "The Jallianwala Bagh massacre, where British troops fired on a peaceful crowd, took place in Amritsar on April 13, 1919."
      },
      {
        question: "Which of these was a key feature of the Non-Cooperation Movement?",
        options: [
          "Breaking the salt law",
          "Boycott of British goods, courts, and councils",
          "Armed attacks on government buildings",
          "Negotiating with the British for dominion status"
        ],
        correctAnswerIndex: 1,
        explanation: "The Non-Cooperation Movement was based on the boycott of all things British – including schools, colleges, law courts, legislatures, and foreign goods."
      },
      {
        question: "What major event accompanied India's independence in 1947?",
        options: [
          "The formation of the United Nations",
          "A major famine in Bengal",
          "The partition of the country into India and Pakistan",
          "The end of the British monarchy"
        ],
        correctAnswerIndex: 2,
        explanation: "The end of British rule came with the painful partition of British India into the independent nations of India and Pakistan, which led to widespread violence and displacement."
      }
    ]
  },
  "social-science-history-freedom-struggle-in-tamil-nadu": {
    questions: [
      {
        question: "Who started a Swadeshi shipping company in Tamil Nadu to compete with the British?",
        options: [
          "Subramania Bharati",
          "C. Rajagopalachari",
          "V.O. Chidambaram Pillai",
          "K. Kamaraj"
        ],
        correctAnswerIndex: 2,
        explanation: "V.O. Chidambaram Pillai (V.O.C.) launched the Swadeshi Steam Navigation Company in Tuticorin as an act of economic nationalism against the monopoly of British shipping."
      },
      {
        question: "Who led the Vedaranyam Salt Satyagraha in 1930, a march parallel to Gandhi's Dandi March?",
        options: [
          "K. Kamaraj",
          "Periyar E.V. Ramasamy",
          "Subramania Siva",
          "C. Rajagopalachari"
        ],
        correctAnswerIndex: 3,
        explanation: "C. Rajagopalachari (Rajaji), a prominent Gandhian leader, led a group of satyagrahis on a march from Trichinopoly to Vedaranyam to break the salt law."
      },
      {
        question: "Who is revered as 'Kodi Kaatha Kumaran' for being killed while holding the Indian flag during a protest?",
        options: [
          "Tiruppur Kumaran",
          "Vanchinathan",
          "Subramania Siva",
          "Pasumpon Muthuramalingam"
        ],
        correctAnswerIndex: 0,
        explanation: "Tiruppur Kumaran died from injuries sustained from a police assault during a protest march, but he held on to the Indian flag, earning him the title 'Kodi Kaatha Kumaran' (Kumaran who saved the flag)."
      },
      {
        question: "Which revolutionary poet's writings inspired the nationalist movement in Tamil Nadu?",
        options: [
          "Kannadasan",
          "Subramania Bharati",
          "Bharathidasan",
          "Vairamuthu"
        ],
        correctAnswerIndex: 1,
        explanation: "Subramania Bharati's patriotic poems and writings were a powerful source of inspiration for the freedom struggle and social reform in Tamil Nadu."
      },
      {
        question: "Which leader, who later became a famous Chief Minister of Tamil Nadu, was known for his educational reforms?",
        options: [
          "C.N. Annadurai",
          "M. Karunanidhi",
          "K. Kamaraj",
          "M.G. Ramachandran"
        ],
        correctAnswerIndex: 2,
        explanation: "K. Kamaraj, a key nationalist leader, is renowned for his tenure as Chief Minister, during which he introduced the Midday Meal Scheme and made school education free and accessible."
      },
      {
        question: "The Swadeshi Movement in Tamil Nadu was led by a trio of leaders. Who were they?",
        options: [
          "Rajaji, Kamaraj, and Periyar",
          "V.O.C, Subramania Siva, and Subramania Bharati",
          "Annadurai, Karunanidhi, and MGR",
          "Sathyamurti, Rajaji, and Kamaraj"
        ],
        correctAnswerIndex: 1,
        explanation: "V.O. Chidambaram Pillai, Subramania Siva, and Subramania Bharati were the key figures who led and popularized the Swadeshi Movement in the Madras Presidency."
      },
      {
        question: "Which newspaper played a crucial role in spreading nationalist ideas in Tamil Nadu?",
        options: [
          "The Times of India",
          "The Statesman",
          "The Hindu and Swadesamitran",
          "The Bombay Chronicle"
        ],
        correctAnswerIndex: 2,
        explanation: "Newspapers like 'The Hindu' (in English) and 'Swadesamitran' (in Tamil) were instrumental in disseminating nationalist ideology and mobilizing public opinion against British rule."
      },
      {
        question: "V.O. Chidambaram Pillai's shipping company was a direct challenge to the monopoly of which British company?",
        options: [
          "East India Company",
          "British India Steam Navigation Company",
          "P&O Cruises",
          "Royal Mail Steam Packet Company"
        ],
        correctAnswerIndex: 1,
        explanation: "V.O.C.'s Swadeshi Steam Navigation Company was established to compete directly with the British India Steam Navigation Company (BISNC) on the Tuticorin-Colombo route."
      },
      {
        question: "C. Rajagopalachari was a prominent leader of which political party for most of his career?",
        options: [
          "Justice Party",
          "Dravida Munnetra Kazhagam (DMK)",
          "Indian National Congress",
          "Communist Party of India"
        ],
        correctAnswerIndex: 2,
        explanation: "C. Rajagopalachari was a senior leader of the Indian National Congress and a close associate of Mahatma Gandhi before he later formed the Swatantra Party."
      },
      {
        question: "The freedom struggle in Tamil Nadu was part of the larger Indian independence movement. What does this imply?",
        options: [
          "It was a completely separate movement.",
          "It followed the same strategies and timelines as the national movement led by figures like Gandhi.",
          "It only focused on local issues.",
          "It was opposed to the national leadership."
        ],
        correctAnswerIndex: 1,
        explanation: "The activities in Tamil Nadu, such as the Vedaranyam March, were directly inspired by and coordinated with the larger national movements like the Civil Disobedience Movement."
      }
    ]
  },
  "social-science-history-social-transformation-in-tamil-nadu": {
    questions: [
      {
        question: "Who launched the Self-Respect Movement in 1925?",
        options: [
          "C.N. Annadurai",
          "Periyar E.V. Ramasamy",
          "K. Kamaraj",
          "M. Karunanidhi"
        ],
        correctAnswerIndex: 1,
        explanation: "Periyar E.V. Ramasamy launched the Self-Respect Movement to fight against the caste system, promote rationalism, and advocate for the rights of backward classes and women."
      },
      {
        question: "The Dravidian Movement primarily challenged the dominance of which culture?",
        options: [
          "British and Western culture",
          "Brahminical and Sanskritic culture",
          "Islamic culture",
          "Buddhist culture"
        ],
        correctAnswerIndex: 1,
        explanation: "The Dravidian Movement was a socio-political movement that challenged the perceived dominance of Brahminical and Sanskritic culture and advocated for the distinct identity of Dravidian people."
      },
      {
        question: "What were 'Self-Respect Marriages' promoted by Periyar?",
        options: [
          "Marriages arranged by village elders",
          "Marriages that took place in temples",
          "Marriages conducted without Brahmin priests and religious rituals",
          "Marriages between different royal families"
        ],
        correctAnswerIndex: 2,
        explanation: "Self-Respect Marriages were a key part of the movement, intended to be simple, secular ceremonies without the need for Brahmin priests, challenging religious and caste-based traditions."
      },
      {
        question: "Which leader, a follower of Periyar, founded the Dravida Munnetra Kazhagam (DMK) and became Chief Minister?",
        options: [
          "K. Kamaraj",
          "C. Rajagopalachari",
          "C.N. Annadurai",
          "M.G. Ramachandran"
        ],
        correctAnswerIndex: 2,
        explanation: "C.N. Annadurai, affectionately called 'Anna', was a protégé of Periyar who later split to form the DMK. He effectively used media like films and plays to spread his ideas and became the first non-Congress Chief Minister."
      },
      {
        question: "What major policy, a cornerstone of social justice in Tamil Nadu, was a key outcome of these movements?",
        options: [
          "Land reforms for farmers",
          "The reservation policy in jobs and education",
          "The nationalization of banks",
          "The Green Revolution"
        ],
        correctAnswerIndex: 1,
        explanation: "The social justice movements, particularly the Dravidian Movement, were instrumental in advocating for and implementing the policy of reservation for backward classes in government jobs and educational institutions."
      },
      {
        question: "Periyar E.V. Ramasamy advocated for which of the following?",
        options: [
          "Strengthening the caste system",
          "The subjugation of women",
          "Rationalism, atheism, and women's rights",
          "Strict adherence to religious dogma"
        ],
        correctAnswerIndex: 2,
        explanation: "Periyar was a radical social reformer who championed rational thought, atheism, the eradication of caste, and advocated for significant women's rights, including property rights and the right to divorce."
      },
      {
        question: "The Justice Party, a precursor to the Dravidian Movement, was formed to represent the interests of whom?",
        options: [
          "Brahmins",
          "Non-Brahmins",
          "British officials",
          "Industrial workers"
        ],
        correctAnswerIndex: 1,
        explanation: "The Justice Party was formed in the early 20th century to represent the interests of non-Brahmins in government and education, challenging the dominance of Brahmins in these fields."
      },
      {
        question: "C.N. Annadurai was known for using what medium to spread his reformist ideas?",
        options: [
          "Academic journals",
          "Religious sermons",
          "Popular culture like films and plays",
          "English newspapers"
        ],
        correctAnswerIndex: 2,
        explanation: "Annadurai was a gifted writer and orator who masterfully used popular media, including stage plays and film scripts, to communicate his political and social reform messages to the masses."
      },
      {
        question: "The Self-Respect Movement was a direct critique of what?",
        options: [
          "British economic policies",
          "The hierarchical nature of the caste system and religious superstition",
          "The two-party political system",
          "Western education"
        ],
        correctAnswerIndex: 1,
        explanation: "At its core, the Self-Respect Movement was a radical critique of the Hindu caste hierarchy, Brahminical dominance, and religious superstitions that it believed were the cause of social inequality."
      },
      {
        question: "Who is considered the father of the Dravidian Movement?",
        options: [
          "C.N. Annadurai",
          "K. Kamaraj",
          "C. Rajagopalachari",
          "Periyar E.V. Ramasamy"
        ],
        correctAnswerIndex: 3,
        explanation: "Periyar E.V. Ramasamy is widely regarded as the father of the Dravidian Movement due to his foundational work in social reform, rationalism, and advocating for the identity and rights of Dravidian people."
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
  "social-science-geography-climate-and-natural-vegetation-of-india": {
    questions: [
      {
        question: "The climate of India is dominated by which type of winds?",
        options: ["Westerlies", "Trade Winds", "Monsoon Winds", "Polar Easterlies"],
        correctAnswerIndex: 2,
        explanation: "The climate of India is described as the 'monsoon' type. This is because the seasonal reversal of wind direction, known as the monsoon, is the most dominant factor."
      },
      {
        question: "Which monsoon brings rain to most of India from June to September?",
        options: ["North-East Monsoon", "South-West Monsoon", "Retreating Monsoon", "Western Disturbances"],
        correctAnswerIndex: 1,
        explanation: "The South-West Monsoon is the primary rainy season for the majority of the Indian subcontinent, bringing moisture-laden winds from the Arabian Sea and Bay of Bengal."
      },
      {
        question: "Tropical Evergreen Forests are typically found in areas with:",
        options: ["Low rainfall", "High rainfall", "Snowfall", "Moderate rainfall"],
        correctAnswerIndex: 1,
        explanation: "Tropical Evergreen Forests are found in regions that receive very heavy rainfall (over 200 cm annually), such as the Western Ghats and parts of Northeast India."
      },
      {
        question: "Which are the most widespread forests in India?",
        options: ["Tropical Evergreen Forests", "Mangrove Forests", "Montane Forests", "Tropical Deciduous Forests"],
        correctAnswerIndex: 3,
        explanation: "Tropical Deciduous Forests, also known as Monsoon Forests, are the most widespread as they are found in regions with rainfall between 70 cm and 200 cm, which covers a large part of the country."
      },
      {
        question: "The Sunderbans, located in the delta of the Ganga-Brahmaputra rivers, is famous for which type of forest?",
        options: ["Thorn Forests", "Montane Forests", "Mangrove Forests", "Evergreen Forests"],
        correctAnswerIndex: 2,
        explanation: "The Sunderbans is the largest mangrove forest in the world, known for its Sundari trees which can survive in the brackish tidal waters of the delta."
      },
      {
        question: "Which of the following is a major factor influencing India's climate?",
        options: ["Longitude", "Proximity to the Equator", "Monsoon winds and relief features", "The International Date Line"],
        correctAnswerIndex: 2,
        explanation: "Among the given options, monsoon winds and relief features like the Himalayas are the most significant factors that shape India's diverse climate."
      },
      {
        question: "The North-East Monsoon is most significant for which part of India?",
        options: ["Northern Plains", "Rajasthan", "Tamil Nadu coast", "Western Ghats"],
        correctAnswerIndex: 2,
        explanation: "The North-East Monsoon, or the Retreating Monsoon, brings significant rainfall to the southeastern coast of India, particularly the coast of Tamil Nadu, from October to December."
      },
      {
        question: "In which region would you typically find Tropical Thorn Forests and Scrubs?",
        options: ["Himalayas", "Western Ghats", "Ganga Delta", "Arid regions of Rajasthan and Gujarat"],
        correctAnswerIndex: 3,
        explanation: "Thorn forests and scrubs are characteristic of arid and semi-arid regions that receive less than 70 cm of rainfall, such as parts of Rajasthan, Gujarat, and the Deccan Plateau."
      },
      {
        question: "What happens to vegetation in Montane Forests as the altitude increases?",
        options: ["It becomes denser", "It remains the same", "It changes, from temperate to alpine vegetation", "It disappears completely"],
        correctAnswerIndex: 2,
        explanation: "In mountainous areas, there is a succession of natural vegetation belts, with vegetation types changing from deciduous at lower levels, to coniferous (temperate) and finally to alpine grasslands at higher altitudes."
      },
      {
        question: "The four distinct seasons in India are Winter, Summer, South-West Monsoon, and what?",
        options: ["Spring", "Autumn", "North-East Monsoon", "Retreating Monsoon Season"],
        correctAnswerIndex: 3,
        explanation: "The four main seasons as per the Indian meteorological tradition are: the cold weather season (Winter), the hot weather season (Summer), the advancing monsoon (South-West Monsoon), and the retreating monsoon season."
      }
    ]
  },
  "social-science-geography-india-agriculture": {
    questions: [
      {
        question: "What is the main agricultural season in India, where crops are sown during the monsoon?",
        options: ["Rabi", "Zaid", "Kharif", "Winter"],
        correctAnswerIndex: 2,
        explanation: "The Kharif season corresponds with the onset of the monsoon in June, and crops like rice, maize, and cotton are sown during this time."
      },
      {
        question: "Which of the following is primarily a Rabi crop, sown in winter?",
        options: ["Rice", "Cotton", "Jowar", "Wheat"],
        correctAnswerIndex: 3,
        explanation: "Rabi crops are sown in winter (October-December) and harvested in summer (April-June). Wheat is the most important Rabi crop."
      },
      {
        question: "The Green Revolution in the 1960s led to a dramatic increase in the production of which food grains?",
        options: ["Pulses and Millets", "Wheat and Rice", "Maize and Barley", "Oilseeds and Sugarcane"],
        correctAnswerIndex: 1,
        explanation: "The Green Revolution was most successful in increasing the production of wheat and rice through the use of High-Yielding Variety (HYV) seeds, irrigation, and fertilizers."
      },
      {
        question: "Which two states are the leading producers of sugarcane in India?",
        options: ["Punjab and Haryana", "Uttar Pradesh and Maharashtra", "Karnataka and Tamil Nadu", "West Bengal and Assam"],
        correctAnswerIndex: 1,
        explanation: "Uttar Pradesh is traditionally the largest producer of sugarcane, with Maharashtra being the second largest producer."
      },
      {
        question: "Cotton is a major raw material for which industry?",
        options: ["Sugar Industry", "Jute Industry", "Textile Industry", "Paper Industry"],
        correctAnswerIndex: 2,
        explanation: "Cotton is the primary raw material for the cotton textile industry, which is one of the oldest and largest industries in India."
      },
      {
        question: "Which of the following is considered a 'plantation crop'?",
        options: ["Wheat", "Rice", "Tea", "Millet"],
        correctAnswerIndex: 2,
        explanation: "Plantation agriculture involves growing a single crop over a large area. Tea and coffee are classic examples of plantation crops in India."
      },
      {
        question: "Which state is the largest producer of coffee in India?",
        options: ["Tamil Nadu", "Assam", "Kerala", "Karnataka"],
        correctAnswerIndex: 3,
        explanation: "Karnataka is the largest producer of coffee in India, with its hills providing the ideal climatic conditions for coffee cultivation."
      },
      {
        question: "Millets like jowar, bajra, and ragi are known as what?",
        options: ["Cash crops", "Coarse grains", "Plantation crops", "Horticulture crops"],
        correctAnswerIndex: 1,
        explanation: "Millets are often referred to as coarse grains. They are known for their high nutritional value and ability to grow in arid and semi-arid conditions."
      },
      {
        question: "Farming that is done primarily for the farmer's own consumption is called:",
        options: ["Commercial farming", "Plantation agriculture", "Subsistence farming", "Mixed farming"],
        correctAnswerIndex: 2,
        explanation: "Subsistence farming is a type of agriculture in which farmers grow crops mainly to feed themselves and their families, with little or no surplus for trade."
      },
      {
        question: "Which of these is a major challenge for Indian agriculture?",
        options: ["Surplus of land", "Independence from monsoon", "Fragmentation of landholdings", "Low crop diversity"],
        correctAnswerIndex: 2,
        explanation: "Fragmentation of landholdings, where a farmer's land is scattered in small, uneconomical plots, is a major structural problem in Indian agriculture."
      }
    ]
  },
  "social-science-geography-india-resources-and-industries": {
    questions: [
      {
        question: "Bauxite is the ore for which important metal?",
        options: ["Iron", "Copper", "Aluminum", "Manganese"],
        correctAnswerIndex: 2,
        explanation: "Bauxite is the primary ore from which aluminum is extracted. India has significant bauxite reserves, with Odisha being the largest producing state."
      },
      {
        question: "The Chotanagpur plateau region is known for a high concentration of which industry?",
        options: ["Information Technology", "Cotton Textiles", "Iron and Steel", "Film Production"],
        correctAnswerIndex: 2,
        explanation: "The Chotanagpur plateau is rich in mineral resources like iron ore and coal, leading to the concentration of the iron and steel industry in this region."
      },
      {
        question: "Mumbai High, a major resource area for India, is known for what?",
        options: ["Coal reserves", "Offshore petroleum production", "A large solar power plant", "Manganese mines"],
        correctAnswerIndex: 1,
        explanation: "Mumbai High is a large offshore oilfield located in the Arabian Sea and is a major source of India's petroleum and natural gas production."
      },
      {
        question: "Which of the following is a non-conventional source of energy?",
        options: ["Coal", "Petroleum", "Natural Gas", "Solar energy"],
        correctAnswerIndex: 3,
        explanation: "Non-conventional (or renewable) energy sources are those that are not based on finite fossil fuels. Solar, wind, and tidal energy are key examples."
      },
      {
        question: "The cotton textile industry in India has traditionally been concentrated in which two states?",
        options: ["West Bengal and Bihar", "Maharashtra and Gujarat", "Odisha and Jharkhand", "Punjab and Haryana"],
        correctAnswerIndex: 1,
        explanation: "Historically, the cotton textile industry flourished in Maharashtra and Gujarat due to the availability of raw cotton, a humid climate, and port facilities."
      },
      {
        question: "Which city is known as the 'Silicon Valley of India' due to its dominant IT industry?",
        options: ["Hyderabad", "Pune", "Bengaluru", "Chennai"],
        correctAnswerIndex: 2,
        explanation: "Bengaluru (Bangalore) is renowned as the 'Silicon Valley of India' because it is the nation's leading information technology (IT) exporter."
      },
      {
        question: "Which mineral is essential for making steel and is found in abundance in Odisha and Madhya Pradesh?",
        options: ["Bauxite", "Mica", "Manganese", "Limestone"],
        correctAnswerIndex: 2,
        explanation: "Manganese is a critical raw material for smelting iron ore and is used in the manufacturing of ferroalloys. Nearly 10 kg of manganese is required to manufacture one tonne of steel."
      },
      {
        question: "The Jute industry in India is mainly concentrated along which river?",
        options: ["Ganga", "Godavari", "Hooghly", "Brahmaputra"],
        correctAnswerIndex: 2,
        explanation: "The jute industry is concentrated in the Hooghly basin in West Bengal due to the proximity of jute-producing areas, inexpensive water transport, and a large urban center."
      },
      {
        question: "Which is the most abundantly available fossil fuel in India?",
        options: ["Petroleum", "Natural Gas", "Coal", "Shale Gas"],
        correctAnswerIndex: 2,
        explanation: "Coal is the most abundant and important fossil fuel in India, meeting a significant portion of the nation's energy needs, especially for power generation."
      },
      {
        question: "India is a leading producer and exporter of which mineral, used widely in the electrical and electronics industries?",
        options: ["Iron Ore", "Gold", "Mica", "Diamond"],
        correctAnswerIndex: 2,
        explanation: "Mica is a mineral made up of a series of plates or leaves. Due to its excellent dielectric strength and insulating properties, it is indispensable in the electric and electronic industries."
      }
    ]
  },
  "social-science-geography-india-population-transport-communication-trade": {
    questions: [
      {
        question: "What is India's rank in the world in terms of population?",
        options: ["First", "Second", "Third", "Fourth"],
        correctAnswerIndex: 1,
        explanation: "India is the second most populous country in the world, after China. (Note: As of recent estimates, India may have surpassed China, but 'second' is the traditionally taught answer)."
      },
      {
        question: "Which mode of transport is considered the principal mode for freight and passengers in India?",
        options: ["Roadways", "Railways", "Airways", "Waterways"],
        correctAnswerIndex: 1,
        explanation: "Railways are the principal mode of transportation for both freight and passengers over long distances in India due to their capacity and cost-effectiveness."
      },
      {
        question: "Which of the following regions in India is most densely populated?",
        options: ["Himalayan mountains", "Thar Desert", "Northern Plains", "Andaman and Nicobar Islands"],
        correctAnswerIndex: 2,
        explanation: "The Great Northern Plains are the most densely populated region due to their fertile soil, availability of water, and flat terrain, which are ideal for agriculture and settlement."
      },
      {
        question: "Which of the following is an example of mass communication?",
        options: ["Telephone", "Internet chat", "Postal service", "Television"],
        correctAnswerIndex: 3,
        explanation: "Mass communication involves transmitting information to a large audience. Television, radio, and newspapers are primary examples, while telephone and postal services are forms of personal communication."
      },
      {
        question: "Which of the following items is a major import for India?",
        options: ["Textiles", "Software", "Gems and jewelry", "Petroleum"],
        correctAnswerIndex: 3,
        explanation: "India is heavily dependent on imports to meet its energy needs, making crude petroleum and petroleum products the largest component of its import bill."
      },
      {
        question: "The 'Golden Quadrilateral' is a network of what?",
        options: ["Railways", "Airports", "National Highways", "Waterways"],
        correctAnswerIndex: 2,
        explanation: "The Golden Quadrilateral is a major road project connecting India's four largest metropolitan cities: Delhi, Mumbai, Chennai, and Kolkata, forming a quadrilateral."
      },
      {
        question: "What does a favorable balance of trade mean?",
        options: ["When imports are greater than exports", "When exports are greater than imports", "When exports and imports are equal", "When there is no trade"],
        correctAnswerIndex: 1,
        explanation: "A country has a favorable balance of trade when the value of its exports exceeds the value of its imports."
      },
      {
        question: "Population density is measured as:",
        options: ["Total number of people in a country", "Number of people per square kilometer", "The rate at which the population is growing", "The ratio of men to women"],
        correctAnswerIndex: 1,
        explanation: "Population density is a measurement of population per unit area, most commonly expressed as the number of persons per square kilometer."
      },
      {
        question: "Which of these is NOT a major international airport in India?",
        options: ["Delhi", "Mumbai", "Chennai", "Jaipur"],
        correctAnswerIndex: 3,
        explanation: "While Jaipur has an international airport, Delhi (Indira Gandhi International), Mumbai (Chhatrapati Shivaji Maharaj International), and Chennai are among the top-tier, major international gateways for the country."
      },
      {
        question: "Which item is a major export from India's modern economy?",
        options: ["Crude Oil", "Heavy machinery", "Software", "Food grains"],
        correctAnswerIndex: 2,
        explanation: "India has emerged as a global powerhouse in the Information Technology sector, and software and IT services are one of its most significant exports."
      }
    ]
  },
  "social-science-geography-physical-geography-of-tamil-nadu": {
    questions: [
      {
        question: "Where is Tamil Nadu located on the Indian peninsula?",
        options: ["Northernmost part", "Westernmost part", "Easternmost part", "Southernmost part"],
        correctAnswerIndex: 3,
        explanation: "Tamil Nadu is located in the southernmost part of the Indian peninsula."
      },
      {
        question: "Which mountain range in Tamil Nadu is a continuous range with high peaks like Doddabetta?",
        options: ["Eastern Ghats", "Western Ghats", "Palani Hills", "Shevaroy Hills"],
        correctAnswerIndex: 1,
        explanation: "The Western Ghats are a continuous mountain range running along the western border of Tamil Nadu. The highest peak, Doddabetta, is located here."
      },
      {
        question: "Most of the major rivers in Tamil Nadu, like the Cauvery and Vaigai, flow in which direction?",
        options: ["Westwards into the Arabian Sea", "Northwards into the Deccan Plateau", "Eastwards into the Bay of Bengal", "Southwards into the Indian Ocean"],
        correctAnswerIndex: 2,
        explanation: "Due to the general slope of the land, most rivers in Tamil Nadu originate in the Western Ghats and flow eastwards to drain into the Bay of Bengal."
      },
      {
        question: "Which monsoon season provides the most significant rainfall to Tamil Nadu?",
        options: ["South-West Monsoon", "North-East Monsoon", "Pre-Monsoon showers", "Winter Monsoon"],
        correctAnswerIndex: 1,
        explanation: "While the South-West monsoon provides some rain, Tamil Nadu receives the bulk of its rainfall during the North-East (or retreating) monsoon season, from October to December."
      },
      {
        question: "Doddabetta, the highest peak in Tamil Nadu, is located in which hills?",
        options: ["Palani Hills", "Nilgiri Hills", "Cardamom Hills", "Anaimalai Hills"],
        correctAnswerIndex: 1,
        explanation: "Doddabetta is the highest mountain in the Nilgiri Hills, which are a part of the Western Ghats."
      },
      {
        question: "Which of the following is a major soil type found in Tamil Nadu, influencing its agriculture?",
        options: ["Peaty soil", "Forest soil", "Desert soil", "Red and Alluvial soils"],
        correctAnswerIndex: 3,
        explanation: "The major soil types found in Tamil Nadu are red soil (most widespread), black soil, laterite soil, and the fertile alluvial soil found in coastal plains and river valleys."
      },
      {
        question: "Which one of these is NOT a major river of Tamil Nadu?",
        options: ["Cauvery", "Vaigai", "Godavari", "Thamirabarani"],
        correctAnswerIndex: 2,
        explanation: "The Godavari is a major Peninsular river, but it flows through Maharashtra, Telangana, and Andhra Pradesh, not Tamil Nadu."
      },
      {
        question: "How are the Eastern Ghats in Tamil Nadu different from the Western Ghats?",
        options: ["They are higher in altitude", "They are a continuous range", "They are discontinuous and broken", "They receive more rainfall"],
        correctAnswerIndex: 2,
        explanation: "Unlike the continuous Western Ghats, the Eastern Ghats are a series of discontinuous and broken hills that are lower in altitude."
      },
      {
        question: "The coastal plains of Tamil Nadu are located along which body of water?",
        options: ["Arabian Sea", "Indian Ocean", "Bay of Bengal", "Palk Strait"],
        correctAnswerIndex: 2,
        explanation: "The eastern coast of Tamil Nadu, known as the Coromandel Coast, lies along the Bay of Bengal."
      },
      {
        question: "The natural vegetation in the driest inland parts of Tamil Nadu is predominantly:",
        options: ["Evergreen forests", "Mangrove forests", "Scrub forests", "Alpine meadows"],
        correctAnswerIndex: 2,
        explanation: "In the drier, rain-shadow regions of the state, the natural vegetation consists mainly of thorn and scrub forests, which are adapted to low rainfall."
      }
    ]
  },
  "social-science-geography-human-geography-of-tamil-nadu": {
    questions: [
      {
        question: "Which river delta in Tamil Nadu is known as the 'Rice Bowl of Tamil Nadu'?",
        options: ["Vaigai Delta", "Thamirabarani Delta", "Cauvery Delta", "Palar Delta"],
        correctAnswerIndex: 2,
        explanation: "The fertile delta of the Cauvery river is extremely suitable for rice cultivation, earning it the nickname 'Rice Bowl of Tamil Nadu'."
      },
      {
        question: "Chennai, a major industrial hub in Tamil Nadu, is often called the:",
        options: ["Manchester of South India", "Detroit of Asia", "Silicon Valley of India", "Oxford of the East"],
        correctAnswerIndex: 1,
        explanation: "Chennai is called the 'Detroit of Asia' due to its large and established automotive industry, which includes many major vehicle manufacturers and auto component factories."
      },
      {
        question: "The town of Tiruppur in Tamil Nadu is a major global hub for which industry?",
        options: ["Leather goods", "Fireworks", "Knitwear and hosiery", "Silk sarees"],
        correctAnswerIndex: 2,
        explanation: "Tiruppur is known as the 'Knitwear Capital' and is a massive cluster for the cotton knitwear and hosiery industry, exporting garments worldwide."
      },
      {
        question: "Neyveli in Tamil Nadu is famous for the mining of which mineral resource?",
        options: ["Bauxite", "Iron Ore", "Lignite", "Magnesite"],
        correctAnswerIndex: 2,
        explanation: "Neyveli has one of the largest lignite (a type of soft brown coal) reserves in India, which is used for power generation at the Neyveli Lignite Corporation (NLC)."
      },
      {
        question: "Which city is known as the 'Manchester of South India' for its thriving textile industry?",
        options: ["Chennai", "Madurai", "Salem", "Coimbatore"],
        correctAnswerIndex: 3,
        explanation: "Coimbatore is called the 'Manchester of South India' due to its extensive textile industry, particularly its numerous spinning mills."
      },
      {
        question: "What is a key characteristic of Tamil Nadu's population?",
        options: ["Low density", "High level of urbanization", "Predominantly rural", "Slow growth rate"],
        correctAnswerIndex: 1,
        explanation: "Tamil Nadu is one of the most urbanized states in India, with a large percentage of its population living in cities and towns."
      },
      {
        question: "Which of the following is a major port in Tamil Nadu?",
        options: ["Kochi", "Visakhapatnam", "Thoothukudi (Tuticorin)", "Mangalore"],
        correctAnswerIndex: 2,
        explanation: "Tamil Nadu has three major ports: Chennai, Ennore (Kamarajar Port), and Thoothukudi (V.O. Chidambaranar Port)."
      },
      {
        question: "The leather industry in Tamil Nadu is concentrated in towns like:",
        options: ["Tiruchirappalli and Thanjavur", "Coimbatore and Erode", "Ambur and Vaniyambadi", "Madurai and Tirunelveli"],
        correctAnswerIndex: 2,
        explanation: "The region around Ambur, Vaniyambadi, and Ranipet in the Vellore district is a major cluster for the leather and tanning industry."
      },
      {
        question: "What supports the growth of industrial clusters in Tamil Nadu?",
        options: ["Lack of competition", "Availability of skilled labor and supportive government policies", "Dependence on a single industry", "Geographical isolation"],
        correctAnswerIndex: 1,
        explanation: "The success of industrial clusters in Tamil Nadu is due to a combination of factors, including a large pool of skilled and semi-skilled labor, supportive infrastructure, and favorable government policies."
      },
      {
        question: "Besides rice, which of the following are other major agricultural crops in Tamil Nadu?",
        options: ["Wheat and barley", "Apples and oranges", "Sugarcane, cotton, and groundnut", "Jute and tea"],
        correctAnswerIndex: 2,
        explanation: "While rice is the primary food crop, Tamil Nadu is also a significant producer of cash crops like sugarcane, cotton, and groundnuts (peanuts)."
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
  },
  "social-science-civics-central-government": {
    questions: [
      {
        question: "Who is the nominal head of the Union Executive in India?",
        options: ["The Prime Minister", "The Chief Justice of India", "The President", "The Vice-President"],
        correctAnswerIndex: 2,
        explanation: "The President is the constitutional and nominal (titular) head of the state, while the Prime Minister is the real head of the government."
      },
      {
        question: "Who is the real head of the Central Government?",
        options: ["The President", "The Prime Minister", "The Speaker of the Lok Sabha", "The Attorney General"],
        correctAnswerIndex: 1,
        explanation: "The Prime Minister, as the leader of the majority party in the Lok Sabha, is the real executive head of the government."
      },
      {
        question: "The Council of Ministers at the central level is collectively responsible to which body?",
        options: ["The President", "The Rajya Sabha", "The Supreme Court", "The Lok Sabha"],
        correctAnswerIndex: 3,
        explanation: "The principle of collective responsibility means that the entire Council of Ministers is accountable to the Lok Sabha. If a no-confidence motion is passed, the government must resign."
      },
      {
        question: "What is the term of a member of the Lok Sabha (House of the People)?",
        options: ["2 years", "4 years", "5 years", "6 years"],
        correctAnswerIndex: 2,
        explanation: "Members of the Lok Sabha are directly elected by the people for a term of 5 years, unless the house is dissolved earlier."
      },
      {
        question: "The Rajya Sabha (Council of States) is a permanent body. What is the term of its members?",
        options: ["4 years", "5 years", "6 years", "For life"],
        correctAnswerIndex: 2,
        explanation: "The Rajya Sabha is a continuing chamber and not subject to dissolution. Its members are elected for a 6-year term, with one-third of the members retiring every two years."
      },
      {
        question: "Who is the ex-officio Chairman of the Rajya Sabha?",
        options: ["The President", "The Prime Minister", "The Vice-President", "The Speaker"],
        correctAnswerIndex: 2,
        explanation: "The Vice-President of India serves as the ex-officio (by virtue of the office) Chairman of the Rajya Sabha."
      },
      {
        question: "How are the members of the Lok Sabha elected?",
        options: ["Indirectly by state legislatures", "Directly by the people", "Nominated by the President", "Chosen by the Prime Minister"],
        correctAnswerIndex: 1,
        explanation: "Members of the Lok Sabha are elected through general elections, based on the principle of universal adult suffrage, meaning they are directly elected by the citizens."
      },
      {
        question: "Who appoints the Prime Minister of India?",
        options: ["The Chief Justice of India", "The outgoing Prime Minister", "The people, through direct election", "The President"],
        correctAnswerIndex: 3,
        explanation: "The President appoints the leader of the party or coalition that has the majority in the Lok Sabha as the Prime Minister."
      },
      {
        question: "The Union Legislature in India is also known as the:",
        options: ["Supreme Court", "Cabinet", "Parliament", "Secretariat"],
        correctAnswerIndex: 2,
        explanation: "The Union Legislature, which consists of the President, the Lok Sabha, and the Rajya Sabha, is known as the Parliament (Sansad)."
      },
      {
        question: "What is the lower house of the Indian Parliament called?",
        options: ["Rajya Sabha", "Vidhan Sabha", "Lok Sabha", "Vidhan Parishad"],
        correctAnswerIndex: 2,
        explanation: "The Lok Sabha, or House of the People, is the lower house of the Parliament."
      }
    ]
  },
  "social-science-civics-state-government": {
    questions: [
      {
        question: "Who is the nominal head of the executive in a state government in India?",
        options: ["The Chief Minister", "The Governor", "The President", "The Chief Justice of the High Court"],
        correctAnswerIndex: 1,
        explanation: "Similar to the President at the center, the Governor is the constitutional and nominal head of the state executive."
      },
      {
        question: "Who is the real head of the state government?",
        options: ["The Governor", "The Home Minister", "The Speaker of the Assembly", "The Chief Minister"],
        correctAnswerIndex: 3,
        explanation: "The Chief Minister is the real executive head of the state government, as they are the leader of the majority party in the State Legislative Assembly."
      },
      {
        question: "The Governor of a state is appointed by whom?",
        options: ["The Chief Minister of the state", "The state legislature", "The President of India", "The Prime Minister of India"],
        correctAnswerIndex: 2,
        explanation: "The Governor is not elected but is appointed by the President of India and holds office during the pleasure of the President."
      },
      {
        question: "The State Council of Ministers is collectively responsible to which body?",
        options: ["The Governor", "The Rajya Sabha", "The State Legislative Assembly (Vidhan Sabha)", "The High Court"],
        correctAnswerIndex: 2,
        explanation: "The Council of Ministers in a state is collectively responsible to the State Legislative Assembly, which can remove the government through a vote of no-confidence."
      },
      {
        question: "What is the lower house of a state legislature called?",
        options: ["Lok Sabha", "Rajya Sabha", "Legislative Council (Vidhan Parishad)", "Legislative Assembly (Vidhan Sabha)"],
        correctAnswerIndex: 3,
        explanation: "The Legislative Assembly, or Vidhan Sabha, is the lower house of the state legislature and is present in all states."
      },
      {
        question: "A state legislature that has two houses is called:",
        options: ["Unicameral", "Bicameral", "Federal", "Unitary"],
        correctAnswerIndex: 1,
        explanation: "A bicameral legislature consists of two houses: a lower house (Legislative Assembly) and an upper house (Legislative Council)."
      },
      {
        question: "What is the upper house of a state legislature called?",
        options: ["Lok Sabha", "Rajya Sabha", "Legislative Council (Vidhan Parishad)", "Legislative Assembly (Vidhan Sabha)"],
        correctAnswerIndex: 2,
        explanation: "The Legislative Council, or Vidhan Parishad, is the upper house of a state legislature. Not all states have an upper house."
      },
      {
        question: "How is the Chief Minister of a state appointed?",
        options: ["Appointed by the Prime Minister", "Directly elected by the people", "The Governor appoints the leader of the majority party in the assembly", "Appointed by the President"],
        correctAnswerIndex: 2,
        explanation: "Following state elections, the Governor appoints the leader of the political party or coalition with a majority in the Legislative Assembly as the Chief Minister."
      },
      {
        question: "Can all states in India have a Legislative Council (Vidhan Parishad)?",
        options: ["Yes, it is mandatory for all states", "No, only states with a population over 50 million can have one", "No, it is optional and depends on the state legislature passing a resolution", "Yes, but only with the President's permission"],
        correctAnswerIndex: 2,
        explanation: "A state can choose to have a Legislative Council (or abolish an existing one) if its Legislative Assembly passes a resolution to that effect, which must then be approved by the Parliament."
      },
      {
        question: "The executive powers of the state are vested in whom?",
        options: ["The Chief Minister", "The Governor", "The State Cabinet", "The Speaker of the Assembly"],
        correctAnswerIndex: 1,
        explanation: "All executive actions of the state government are formally taken in the name of the Governor, who is the constitutional head of the state executive."
      }
    ]
  },
  "social-science-civics-indias-foreign-policy": {
    questions: [
      {
        question: "Which of these is a basic principle of India's foreign policy?",
        options: ["Alignment with major powers", "Expansionism", "Promotion of world peace and non-alignment", "Intervention in other countries' affairs"],
        correctAnswerIndex: 2,
        explanation: "Since independence, India's foreign policy has been guided by the principles of promoting world peace, anti-colonialism, and non-alignment with major power blocs."
      },
      {
        question: "What is 'Panchsheel', signed by India and China in 1954?",
        options: ["A military alliance", "A trade agreement", "The five principles of peaceful coexistence", "A cultural exchange treaty"],
        correctAnswerIndex: 2,
        explanation: "Panchsheel refers to the Five Principles of Peaceful Coexistence, which were a set of principles to govern relations between states, first formally codified between India and China."
      },
      {
        question: "The policy of Non-Alignment (NAM) was formulated during which global conflict?",
        options: ["World War I", "World War II", "The Cold War", "The Gulf War"],
        correctAnswerIndex: 2,
        explanation: "The Non-Aligned Movement was created during the Cold War by nations that did not wish to align with either the US-led Western bloc or the USSR-led Eastern bloc."
      },
      {
        question: "Which regional organization is India a key member of for cooperation in South Asia?",
        options: ["ASEAN", "NATO", "European Union", "SAARC"],
        correctAnswerIndex: 3,
        explanation: "India is a founding and leading member of the South Asian Association for Regional Cooperation (SAARC), which aims to promote economic and regional integration."
      },
      {
        question: "The 'Look East' policy, now 'Act East' policy, is focused on strengthening India's ties with which group of nations?",
        options: ["African nations", "European nations", "South American nations", "Southeast Asian nations (ASEAN)"],
        correctAnswerIndex: 3,
        explanation: "India's 'Look East' (and now 'Act East') policy is a major diplomatic initiative to promote extensive economic and strategic relations with the nations of Southeast Asia."
      },
      {
        question: "Who is considered the chief architect of India's foreign policy in the post-independence era?",
        options: ["Sardar Vallabhbhai Patel", "Jawaharlal Nehru", "Dr. B.R. Ambedkar", "Mahatma Gandhi"],
        correctAnswerIndex: 1,
        explanation: "Jawaharlal Nehru, as India's first Prime Minister and Foreign Minister, was the primary architect of its foreign policy, especially the principle of non-alignment."
      },
      {
        question: "What does 'anti-colonialism' mean in the context of India's foreign policy?",
        options: ["A policy of creating colonies", "A policy of supporting independence movements in colonies", "A policy of remaining neutral in colonial disputes", "A policy of trading only with former colonies"],
        correctAnswerIndex: 1,
        explanation: "Having been a colony itself, India adopted a strong anti-colonial stance, supporting the freedom struggles of other nations in Asia and Africa."
      },
      {
        question: "The five principles of Panchsheel include mutual respect for each other's territorial integrity and sovereignty, and what else?",
        options: ["Mutual military assistance", "Mutual non-aggression and peaceful co-existence", "Mutual economic sanctions", "Mutual cultural assimilation"],
        correctAnswerIndex: 1,
        explanation: "The principles of Panchsheel include mutual non-aggression, mutual non-interference in internal affairs, equality and mutual benefit, and peaceful co-existence."
      },
      {
        question: "Why was the Non-Aligned Movement (NAM) formed?",
        options: ["To create a third superpower bloc", "To stay independent of the two superpower blocs", "To promote capitalism globally", "To promote communism globally"],
        correctAnswerIndex: 1,
        explanation: "NAM was formed by newly independent countries to assert their independence in foreign policy and not be drawn into the ideological and military confrontation of the Cold War."
      },
      {
        question: "What is India's long-standing position on nuclear weapons?",
        options: ["To be the world's largest nuclear power", "To use nuclear weapons for territorial expansion", "To advocate for universal nuclear disarmament", "To sell nuclear technology to other countries"],
        correctAnswerIndex: 2,
        explanation: "India has consistently advocated for a world free of nuclear weapons and is a proponent of universal, non-discriminatory nuclear disarmament."
      }
    ]
  },
  "social-science-civics-indias-international-relations": {
    questions: [
      {
        question: "India is a founding member of which global organization established after World War II?",
        options: ["NATO", "The United Nations", "The World Trade Organization", "The European Union"],
        correctAnswerIndex: 1,
        explanation: "India was one of the original 51 founding members of the United Nations, signing the declaration even before its independence in 1945."
      },
      {
        question: "Which of these is NOT a member of the BRICS grouping of emerging economies?",
        options: ["Brazil", "Russia", "India", "Japan"],
        correctAnswerIndex: 3,
        explanation: "BRICS is an acronym for the five member nations: Brazil, Russia, India, China, and South Africa. Japan is not a member."
      },
      {
        question: "India's 'Act East' policy is an effort to strengthen ties with which regional organization?",
        options: ["SAARC", "ASEAN", "European Union", "African Union"],
        correctAnswerIndex: 1,
        explanation: "The 'Act East' policy is focused on upgrading India's relationship with the Association of Southeast Asian Nations (ASEAN) from a dialogue partnership to a strategic one."
      },
      {
        question: "India has been a major contributor to what specific activity of the United Nations?",
        options: ["Funding the World Bank", "UN Peacekeeping operations", "The Security Council's veto votes", "The UN's climate research"],
        correctAnswerIndex: 1,
        explanation: "India has a long and proud history of contributing troops to United Nations Peacekeeping missions around the world."
      },
      {
        question: "Which of the following is a primary objective of SAARC (South Asian Association for Regional Cooperation)?",
        options: ["To form a military alliance against China", "To promote the welfare and economic growth of South Asia", "To create a single currency for South Asia", "To regulate global trade"],
        correctAnswerIndex: 1,
        explanation: "The primary purpose of SAARC is to promote the welfare of the peoples of South Asia and to improve their quality of life through accelerated economic growth and social progress."
      },
      {
        question: "What is the name of the grouping of emerging economies that includes India, Brazil, and South Africa?",
        options: ["NATO", "ASEAN", "G7", "BRICS"],
        correctAnswerIndex: 3,
        explanation: "BRICS stands for Brazil, Russia, India, China, and South Africa. It is a grouping of major emerging economies."
      },
      {
        question: "India's stance on international terrorism is:",
        options: ["To remain neutral", "To negotiate with terrorist groups", "A policy of zero tolerance and combating it globally", "To only focus on domestic terrorism"],
        correctAnswerIndex: 2,
        explanation: "India has been a victim of cross-border terrorism and has been at the forefront of global efforts to combat international terrorism, advocating for a comprehensive convention on it."
      },
      {
        question: "The relationship between India and ASEAN is a cornerstone of which Indian foreign policy initiative?",
        options: ["Non-Aligned Movement", "Panchsheel", "Act East Policy", "SAARC"],
        correctAnswerIndex: 2,
        explanation: "The Act East Policy is specifically designed to deepen India's engagement with the ASEAN countries and the wider Asia-Pacific region."
      },
      {
        question: "Which of these countries is NOT a member of SAARC?",
        options: ["India", "Pakistan", "Myanmar", "Nepal"],
        correctAnswerIndex: 2,
        explanation: "The members of SAARC are Afghanistan, Bangladesh, Bhutan, India, the Maldives, Nepal, Pakistan, and Sri Lanka. Myanmar is a member of ASEAN, not SAARC."
      },
      {
        question: "What is the main purpose of the BRICS grouping?",
        options: ["To act as a military alliance against the West", "To promote peace, security, development and cooperation", "To establish a new global currency", "To control global oil prices"],
        correctAnswerIndex: 1,
        explanation: "BRICS aims to promote cooperation among its member states for peace, security, and development, and to have a greater say in global economic governance."
      }
    ]
  },
  "social-science-economics-gross-domestic-product-gdp-and-its-growth": {
    questions: [
      {
        question: "What is the definition of Gross Domestic Product (GDP)?",
        options: [
          "The total income of all citizens of a country",
          "The total market value of all final goods and services produced within a country",
          "The total value of all exports from a country",
          "The total revenue collected by the government"
        ],
        correctAnswerIndex: 1,
        explanation: "GDP is a comprehensive measure of a nation's economic activity, representing the total market value of all finished goods and services produced within its borders in a specific time period."
      },
      {
        question: "Which sector of the economy involves the extraction of raw materials like agriculture and mining?",
        options: ["Primary Sector", "Secondary Sector", "Tertiary Sector", "Quaternary Sector"],
        correctAnswerIndex: 0,
        explanation: "The Primary sector is concerned with the extraction of raw materials from the earth. This includes agriculture, forestry, fishing, and mining."
      },
      {
        question: "The manufacturing and construction industries belong to which sector of the economy?",
        options: ["Primary Sector", "Secondary Sector", "Tertiary Sector", "Service Sector"],
        correctAnswerIndex: 1,
        explanation: "The Secondary sector takes raw materials from the primary sector and converts them into finished goods. It includes all manufacturing, processing, and construction."
      },
      {
        question: "Which sector of the Indian economy has shown the most significant growth in its contribution to GDP over time?",
        options: ["Primary Sector (Agriculture)", "Secondary Sector (Industry)", "Tertiary Sector (Services)", "All sectors grew equally"],
        correctAnswerIndex: 2,
        explanation: "In India, as in many developing economies, the contribution of the Tertiary (or Service) sector to GDP has grown substantially, while the share of the Primary (Agriculture) sector has declined."
      },
      {
        question: "Which of the following is an example of a service provided by the Tertiary sector?",
        options: ["Farming cotton", "Manufacturing cars", "Banking", "Mining iron ore"],
        correctAnswerIndex: 2,
        explanation: "The Tertiary sector provides services rather than producing goods. Banking, IT, tourism, healthcare, and education are all examples of service sector activities."
      },
      {
        question: "Which of these is NOT a method for calculating GDP?",
        options: ["Expenditure method", "Income method", "Value-added method", "Population method"],
        correctAnswerIndex: 3,
        explanation: "The three common methods to calculate GDP are the expenditure approach, the income approach, and the value-added (or production) approach. Population is used to calculate per capita GDP, but not GDP itself."
      },
      {
        question: "Why does GDP only measure the value of 'final' goods and services?",
        options: [
          "Because intermediate goods are not important",
          "To avoid double-counting the value of intermediate goods",
          "Because it's easier to calculate",
          "Because final goods are more expensive"
        ],
        correctAnswerIndex: 1,
        explanation: "GDP includes only final goods and services to avoid the problem of double-counting. For example, the value of flour (an intermediate good) is already included in the price of the final bread."
      },
      {
        question: "A decline in the contribution of the primary sector to GDP typically indicates what?",
        options: ["An economic recession", "A shift towards an industrialized and service-based economy", "A failure in agricultural policy", "A decrease in population"],
        correctAnswerIndex: 1,
        explanation: "A declining share of the primary sector in GDP is a hallmark of economic development, as the economy diversifies and grows in the manufacturing and service sectors."
      },
      {
        question: "Which of the following would be included in India's GDP?",
        options: [
          "The sale of a used car",
          "The services of a homemaker",
          "A car manufactured in India and sold in India",
          "A car manufactured in Japan and sold in India"
        ],
        correctAnswerIndex: 2,
        explanation: "GDP measures goods and services produced *within* a country's borders. A car made in Japan is part of Japan's GDP. Used goods and non-market activities (like a homemaker's work) are not included."
      },
      {
        question: "The growth of the IT industry is an example of growth in which sector?",
        options: ["Primary Sector", "Secondary Sector", "Tertiary Sector", "Raw Material Sector"],
        correctAnswerIndex: 2,
        explanation: "The Information Technology (IT) industry provides services, so its growth contributes to the expansion of the Tertiary or Service sector."
      }
    ]
  },
  "social-science-economics-globalization-and-trade": {
    questions: [
      {
        question: "What is the definition of Globalization?",
        options: [
          "The process of a country isolating itself from others",
          "A government policy to ban all imports",
          "The process of rapid integration or interconnection between countries",
          "The expansion of a single country's culture"
        ],
        correctAnswerIndex: 2,
        explanation: "Globalization refers to the increasing interconnectedness and integration of countries through trade, investment, technology, and cultural exchange."
      },
      {
        question: "What is a Multinational Corporation (MNC)?",
        options: [
          "A company that only operates in its home country",
          "A government-owned corporation",
          "A company that owns or controls production in more than one country",
          "A non-profit organization working in many countries"
        ],
        correctAnswerIndex: 2,
        explanation: "An MNC is a company that has its headquarters in one country but owns and operates production facilities or offices in at least one other country."
      },
      {
        question: "Which international organization sets the rules for global trade?",
        options: ["United Nations (UN)", "World Bank", "World Trade Organization (WTO)", "International Monetary Fund (IMF)"],
        correctAnswerIndex: 2,
        explanation: "The World Trade Organization (WTO) is the only global international organization dealing with the rules of trade between nations. Its goal is to ensure that trade flows as smoothly and freely as possible."
      },
      {
        question: "How do Multinational Corporations (MNCs) contribute to globalization?",
        options: [
          "By encouraging countries to be self-sufficient",
          "By setting up factories and investing in foreign countries",
          "By promoting local traditions only",
          "By restricting the flow of technology"
        ],
        correctAnswerIndex: 1,
        explanation: "MNCs are key drivers of globalization because they make foreign direct investments (FDI), set up production facilities, and create global supply chains, thus linking economies."
      },
      {
        question: "What is international trade?",
        options: [
          "Trade only within a country's borders",
          "The exchange of goods and services between countries",
          "A system of bartering goods without money",
          "Government control of all businesses"
        ],
        correctAnswerIndex: 1,
        explanation: "International trade is the exchange of capital, goods, and services across international borders or territories."
      },
      {
        question: "Which of these is a major driver of globalization?",
        options: ["Increased government restrictions", "Slowdown in communication", "Advancements in technology and transportation", "A rise in trade barriers"],
        correctAnswerIndex: 2,
        explanation: "Rapid improvements in technology, especially in transportation and communication (like the internet), have been a major factor in accelerating the pace of globalization."
      },
      {
        question: "The aim of the World Trade Organization (WTO) is to:",
        options: ["Promote protectionist policies", "Promote free and fair trade between nations", "Fix the prices of all goods globally", "Provide loans to developing countries"],
        correctAnswerIndex: 1,
        explanation: "The WTO's main function is to liberalize trade, act as a forum for trade negotiations, and settle trade disputes between its member nations."
      },
      {
        question: "What is an example of an Indian MNC?",
        options: ["Ford Motors", "Coca-Cola", "Tata Motors", "Samsung"],
        correctAnswerIndex: 2,
        explanation: "Tata Motors, which owns international brands like Jaguar Land Rover, is an example of an Indian company that has become a multinational corporation."
      },
      {
        question: "What is a potential negative impact of globalization?",
        options: ["Increased variety of goods for consumers", "Lower prices for goods", "Increased competition that can harm small local producers", "Faster access to new technology"],
        correctAnswerIndex: 2,
        explanation: "While globalization has many benefits, a major concern is that small, local producers may not be able to compete with large, efficient MNCs, potentially leading to business closures."
      },
      {
        question: "Foreign Direct Investment (FDI) is an investment made by:",
        options: ["A government in its own country", "A company or individual from one country into business interests in another", "The World Bank into a country's infrastructure", "A citizen in their local stock market"],
        correctAnswerIndex: 1,
        explanation: "FDI is a key component of globalization, where an investment is made by a firm or individual in one country into business interests located in another country."
      }
    ]
  },
  "social-science-economics-food-security-and-nutrition": {
    questions: [
      {
        question: "What are the three main dimensions of Food Security?",
        options: ["Production, Distribution, and Consumption", "Availability, Accessibility, and Affordability", "Quality, Quantity, and Price", "Government, Farmers, and Consumers"],
        correctAnswerIndex: 1,
        explanation: "Food security is defined by these three pillars: Availability (enough food exists), Accessibility (people can get to it), and Affordability (people have the money to buy it)."
      },
      {
        question: "What is the Public Distribution System (PDS) in India?",
        options: [
          "A system for exporting food grains",
          "A government system to distribute food at subsidized prices through ration shops",
          "A private supermarket chain",
          "A program to provide free meals in schools"
        ],
        correctAnswerIndex: 1,
        explanation: "The PDS is a government-sponsored chain of 'Fair Price Shops' (ration shops) entrusted with the work of distributing basic food and non-food commodities to the needy sections of the society at very cheap prices."
      },
      {
        question: "What is a 'buffer stock'?",
        options: [
          "A stock of food grains held by private traders",
          "The food grains that are wasted each year",
          "A stock of food grains procured by the government to distribute during shortages",
          "The seeds saved by farmers for the next season"
        ],
        correctAnswerIndex: 2,
        explanation: "A buffer stock is a reserve of a commodity, like wheat and rice, procured and maintained by the government (through FCI) to offset price fluctuations or unforeseen emergencies."
      },
      {
        question: "Which government agency is responsible for procuring and maintaining the buffer stock in India?",
        options: ["Reserve Bank of India (RBI)", "Food Corporation of India (FCI)", "National Bank for Agriculture and Rural Development (NABARD)", "Ministry of Agriculture"],
        correctAnswerIndex: 1,
        explanation: "The Food Corporation of India (FCI) is the main government agency responsible for the procurement of food grains from farmers at a Minimum Support Price (MSP) and maintaining the buffer stock."
      },
      {
        question: "What does 'affordability' in the context of food security mean?",
        options: ["That food is available in the market", "That everyone has a job", "That people have enough money to buy sufficient, safe, and nutritious food", "That all food is free"],
        correctAnswerIndex: 2,
        explanation: "Affordability implies that an individual or household has adequate purchasing power to buy the food they need without compromising on other basic necessities."
      },
      {
        question: "The price at which the government purchases crops from farmers for the buffer stock is called:",
        options: ["Market Price", "Maximum Retail Price (MRP)", "Minimum Support Price (MSP)", "Subsidy Price"],
        correctAnswerIndex: 2,
        explanation: "The Minimum Support Price (MSP) is a form of market intervention by the Government of India to insure agricultural producers against any sharp fall in farm prices."
      },
      {
        question: "What is the primary purpose of having a buffer stock?",
        options: ["To export to other countries", "To provide food for the army", "To use during times of food shortage and stabilize prices", "To conduct agricultural research"],
        correctAnswerIndex: 2,
        explanation: "The main objectives of the buffer stock are to provide food grains to the poorer strata of society at subsidized prices and to have a reserve for emergencies like drought or crop failure."
      },
      {
        question: "The shops that are part of the Public Distribution System are commonly known as:",
        options: ["Supermarkets", "Ration shops / Fair Price Shops", "Cooperative stores", "Wholesale markets"],
        correctAnswerIndex: 1,
        explanation: "The government distributes subsidized food and non-food items through a network of ration shops, also called Fair Price Shops."
      },
      {
        question: "What is malnutrition?",
        options: ["Eating too much food", "A condition resulting from an unbalanced diet, either too little or too much of certain nutrients", "Not having access to food", "Only eating organic food"],
        correctAnswerIndex: 1,
        explanation: "Malnutrition refers to deficiencies, excesses, or imbalances in a person’s intake of energy and/or nutrients. It covers both undernutrition and overnutrition."
      },
      {
        question: "Which of these is a major public health challenge related to food in India?",
        options: ["Food surplus", "Malnutrition", "Over-reliance on imported food", "Lack of food variety"],
        correctAnswerIndex: 1,
        explanation: "Despite being self-sufficient in food grain production, malnutrition, including both undernutrition (stunting, wasting) and micronutrient deficiencies, remains a significant public health problem in India."
      }
    ]
  },
  "social-science-economics-government-and-taxes": {
    questions: [
      {
        question: "What is the primary reason governments levy taxes?",
        options: ["To discourage people from working", "To raise revenue to finance public expenditure", "To make goods more expensive", "To compete with private companies"],
        correctAnswerIndex: 1,
        explanation: "The fundamental purpose of taxation is to raise revenue for the government to pay for public goods and services like defense, infrastructure, education, and healthcare."
      },
      {
        question: "Which of the following is an example of a Direct Tax?",
        options: ["Goods and Services Tax (GST)", "Sales Tax", "Income Tax", "Value Added Tax (VAT)"],
        correctAnswerIndex: 2,
        explanation: "A direct tax is a tax paid directly by the person or organization on whom it is levied. Income Tax and Corporate Tax are primary examples, as the burden cannot be shifted to someone else."
      },
      {
        question: "Goods and Services Tax (GST) is an example of what type of tax?",
        options: ["Direct Tax", "Wealth Tax", "Indirect Tax", "Property Tax"],
        correctAnswerIndex: 2,
        explanation: "An indirect tax is levied on goods and services rather than on income or profits. The burden of GST is typically passed on from the seller to the final consumer."
      },
      {
        question: "What is a government budget?",
        options: [
          "A record of all the laws passed in a year",
          "A list of all government employees",
          "An annual statement of the estimated receipts and expenditure of the government",
          "A report on the country's population"
        ],
        correctAnswerIndex: 2,
        explanation: "A government budget is a financial statement for a fiscal year that presents the government's proposed revenues (receipts) and spending (expenditure)."
      },
      {
        question: "What is the key difference between direct and indirect taxes?",
        options: [
          "Direct taxes are on goods, indirect taxes are on services",
          "Direct taxes are levied by the central government, indirect by the state",
          "The burden of a direct tax cannot be shifted, while the burden of an indirect tax can be",
          "Direct taxes are optional, indirect taxes are mandatory"
        ],
        correctAnswerIndex: 2,
        explanation: "The core distinction is 'impact' vs 'incidence'. With a direct tax, the person who pays the tax to the government bears the burden. With an indirect tax, the person paying the tax can shift the burden to someone else (e.g., a shopkeeper passes GST on to the customer)."
      },
      {
        question: "Which of these is a public good or service typically funded by taxes?",
        options: ["Private cars", "Movie theaters", "National defense and roads", "Shopping malls"],
        correctAnswerIndex: 2,
        explanation: "Public goods, like national defense and public roads, are services that are non-excludable and non-rivalrous, and they are typically funded by the government using tax revenue."
      },
      {
        question: "The tax levied on the profits of companies is known as:",
        options: ["Income Tax", "Corporate Tax", "Goods and Services Tax (GST)", "Capital Gains Tax"],
        correctAnswerIndex: 1,
        explanation: "Corporate Tax is a direct tax imposed on the net income or profit that corporate enterprises make from their businesses."
      },
      {
        question: "If a government's expenditure exceeds its revenue in a financial year, this is known as a:",
        options: ["Budget Surplus", "Balanced Budget", "Fiscal Stimulus", "Budget Deficit"],
        correctAnswerIndex: 3,
        explanation: "A budget deficit occurs when a government's total expenditures are greater than the total revenue it collects."
      },
      {
        question: "The current system of indirect taxation in India, which replaced many individual taxes like VAT and service tax, is called:",
        options: ["Income Tax", "Wealth Tax", "Goods and Services Tax (GST)", "Customs Duty"],
        correctAnswerIndex: 2,
        explanation: "GST was introduced in India in 2017 as a comprehensive indirect tax on the manufacture, sale, and consumption of goods and services throughout India, replacing multiple older taxes."
      },
      {
        question: "Why can't the burden of an income tax be shifted?",
        options: [
          "Because the law says so",
          "Because it is levied on an individual's personal income",
          "Because it is a very small amount",
          "Because it is collected by the state government"
        ],
        correctAnswerIndex: 1,
        explanation: "Income tax is levied on the net income an individual earns. There is no subsequent transaction where this tax burden can be passed on to another person."
      }
    ]
  },
  "social-science-economics-industrial-clusters-in-tamil-nadu": {
    questions: [
      {
        question: "What is an industrial cluster?",
        options: [
          "A single, very large factory",
          "A geographical concentration of interconnected companies in a specific field",
          "A government department for industries",
          "A trade union for industrial workers"
        ],
        correctAnswerIndex: 1,
        explanation: "An industrial cluster is a geographic concentration of related companies, suppliers, and associated institutions in a particular field, which can increase productivity and innovation."
      },
      {
        question: "Which city in Tamil Nadu is known as the 'Manchester of South India' for its textile cluster?",
        options: ["Madurai", "Chennai", "Coimbatore", "Salem"],
        correctAnswerIndex: 2,
        explanation: "Coimbatore is called the 'Manchester of South India' due to its high concentration of textile mills, especially spinning mills."
      },
      {
        question: "The city of Tiruppur is a world-famous cluster for which industry?",
        options: ["Leather goods", "Knitwear and hosiery", "Automobiles", "Fireworks"],
        correctAnswerIndex: 1,
        explanation: "Tiruppur is known globally as the 'Knitwear Capital' of India, being a major hub for cotton knitwear, hosiery, and ready-made garments."
      },
      {
        question: "Chennai is often referred to as the 'Detroit of Asia' because of its large cluster of which industry?",
        options: ["Information Technology", "Film Production", "Automotive", "Pharmaceuticals"],
        correctAnswerIndex: 2,
        explanation: "Chennai is a major hub for automobile manufacturing, with numerous car and auto component factories, earning it the nickname 'Detroit of Asia'."
      },
      {
        question: "The leather industry cluster in Tamil Nadu is concentrated in towns like:",
        options: ["Coimbatore and Erode", "Ambur, Vaniyambadi, and Ranipet", "Thanjavur and Kumbakonam", "Thoothukudi and Tirunelveli"],
        correctAnswerIndex: 1,
        explanation: "The towns of Ambur, Vaniyambadi, and Ranipet in the Vellore-Ranipet region form a major hub for leather tanning and the manufacturing of leather goods."
      },
      {
        question: "Sriperumbudur and Oragadam near Chennai have emerged as a major cluster for what industry?",
        options: ["Textiles", "Sugar", "Cement", "Electronics manufacturing"],
        correctAnswerIndex: 3,
        explanation: "The industrial corridor of Sriperumbudur and Oragadam has become a significant hub for electronics manufacturing, attracting investment from many international companies."
      },
      {
        question: "What is a major advantage of industrial clusters?",
        options: [
          "They reduce all competition between firms",
          "They promote efficiency, innovation, and competition",
          "They are only suitable for small-scale industries",
          "They are fully controlled by the government"
        ],
        correctAnswerIndex: 1,
        explanation: "Clusters can lead to increased efficiency through shared resources and a specialized labor pool, while also fostering innovation and healthy competition among firms."
      },
      {
        question: "Which town is known as a major cluster for both turmeric and textiles?",
        options: ["Salem", "Tiruppur", "Erode", "Karur"],
        correctAnswerIndex: 2,
        explanation: "Erode is a major agricultural marketplace, especially for turmeric (earning it the name 'Turmeric City'), and it also has a significant textile industry, particularly in fabric weaving and processing."
      },
      {
        question: "Which of these is NOT a major industrial cluster in Tamil Nadu?",
        options: ["Automotive in Chennai", "Textiles in Coimbatore", "Leather in Ambur", "Shipbuilding in Madurai"],
        correctAnswerIndex: 3,
        explanation: "While Tamil Nadu has shipbuilding, Madurai is not a major cluster for it. The other three options represent well-known, large industrial clusters in the state."
      },
      {
        question: "Which of these factors has contributed to the growth of industrial clusters in Tamil Nadu?",
        options: ["Lack of infrastructure", "A highly skilled labor force and supportive policies", "High tax rates", "Absence of ports"],
        correctAnswerIndex: 1,
        explanation: "The availability of a large, skilled, and semi-skilled workforce, combined with supportive government policies and good infrastructure, has been crucial for the development of Tamil Nadu's industrial clusters."
      }
    ]
  }
};
