import { Calculator, FlaskConical, Globe, BookOpenText, type LucideIcon } from 'lucide-react';

export interface Subject {
  name: string;
  slug: string;
  icon: LucideIcon;
  textbookContent: string;
}

export const subjects: Subject[] = [
  {
    name: 'Mathematics',
    slug: 'mathematics',
    icon: Calculator,
    textbookContent: `
      Chapter 1: Relations and Functions
      An introduction to relations and functions, types of relations, types of functions, special functions, and composition of functions. The concept of a function as a special type of relation is a key topic. Real-valued functions and their properties are explored.

      Chapter 2: Numbers and Sequences
      This chapter covers Euclid's Division Lemma, the Fundamental Theorem of Arithmetic, and modular arithmetic. It delves into sequences, arithmetic progression (AP), and geometric progression (GP), including their general forms, sums of terms, and applications.

      Chapter 3: Algebra
      Focuses on solving systems of linear equations in three variables, finding the GCD and LCM of polynomials, and simplifying rational expressions. It also covers square roots of polynomials, quadratic equations, and the properties of quadratic graphs. The chapter concludes with an introduction to matrices, their types, and operations.

      Chapter 4: Geometry
      This section introduces concepts of similarity in triangles, Thales' theorem (Basic Proportionality Theorem) and its converse, and the angle bisector theorem. It also covers Pythagoras' theorem, circles, and tangents, exploring their properties and applications in solving geometric problems.

      Chapter 5: Coordinate Geometry
      This chapter is about the geometry of points and lines in a Cartesian plane. It covers finding the area of a triangle and quadrilateral, determining the slope of a line, and finding the equation of a straight line in various forms (slope-intercept, point-slope, two-point, and intercept form).
    `,
  },
  {
    name: 'Science',
    slug: 'science',
    icon: FlaskConical,
    textbookContent: `
      Chapter 1: Laws of Motion
      This chapter deals with the fundamental concepts of motion, inertia, and force. It covers Newton's three laws of motion, the law of conservation of linear momentum, and their applications. It also introduces the concept of impulse and friction.

      Chapter 2: Optics
      This section explores the properties of light, including reflection and refraction. It covers spherical mirrors and lenses, the lens formula, power of a lens, and the human eye. The chapter discusses defects of vision like myopia and hypermetropia and how they are corrected. Dispersion of light and the scattering of light are also explained.

      Chapter 3: Thermal Physics
      This chapter introduces the concepts of heat and temperature. It covers thermal expansion of solids, liquids, and gases, and defines specific heat capacity. The ideal gas laws, including Boyle's Law, Charles' Law, and Avogadro's Law, are explained, leading to the ideal gas equation.

      Chapter 4: Electricity
      This section deals with electric current, potential difference, and Ohm's law. It discusses resistance, resistivity, and the combination of resistors in series and parallel. The chapter also covers the heating effect of electric current (Joule's law), electric power, and domestic electric circuits.

      Chapter 5: Acoustics
      This chapter is about the science of sound. It covers the production and propagation of sound waves, reflection of sound, and the concepts of echo and reverberation. It also discusses the audible range, ultrasonic sounds, and their applications, including the SONAR system.
    `,
  },
  {
    name: 'Social Science',
    slug: 'social-science',
    icon: Globe,
    textbookContent: `
      History - Chapter 1: Outbreak of World War I and Its Aftermath
      This chapter analyzes the causes of the First World War, including the rise of aggressive nationalism, imperialism, and the system of alliances. It covers the course of the war, the Russian Revolution, the entry of the USA, and the Treaty of Versailles. The chapter concludes with the formation and impact of the League of Nations.

      History - Chapter 2: The World between two World Wars
      This chapter explores the major global developments between 1919 and 1939. Key topics include the Great Depression and its impact, the rise of fascism in Italy under Mussolini, Nazism in Germany under Hitler, and the anti-colonial movements that began to gain momentum across Asia and Africa during this period.

      History - Chapter 3: World War II
      This chapter details the causes, course, and consequences of the Second World War. It examines the aggressive policies of the Axis powers, the concept of appeasement, and key events like the invasion of Poland, the Battle of Britain, and the attack on Pearl Harbor. The chapter concludes with the defeat of the Axis powers and the devastating effects of the war, including the Holocaust.

      Geography - Chapter 1: India - Location, Relief and Drainage
      This section provides a comprehensive overview of India's geographical features. It details India's location on the globe, its major physical divisions (the Himalayas, the Great Northern Plains, the Peninsular Plateau, the Coastal Plains, and the Islands), and the main river systems (the Himalayan rivers and the Peninsular rivers).

      Geography - Chapter 2: Climate and Natural Vegetation of India
      This chapter focuses on the factors influencing India's climate, including the monsoon seasons (South-West and North-East). It also describes the different types of natural vegetation found across the country, from tropical evergreen forests to mangrove forests, and their distribution.

      Civics - Chapter 1: Indian Constitution
      This chapter focuses on the making of the Indian Constitution and its salient features. It explains the preamble and key principles like sovereignty, socialism, secularism, and democracy. It also details the fundamental rights and duties of Indian citizens and the Directive Principles of State Policy.

      Civics - Chapter 2: Central Government
      This chapter explains the structure and functions of the Union Executive, which includes the President, Vice-President, and the Council of Ministers headed by the Prime Minister. It also covers the Union Legislature (Parliament), detailing the composition and powers of the Lok Sabha and Rajya Sabha.

      Economics - Chapter 1: Gross Domestic Product (GDP) and its Growth
      This chapter introduces the concept of Gross Domestic Product (GDP) as a measure of a country's economic output. It explains the different methods of calculating GDP and discusses the composition and growth of different sectors of the Indian economy.

      Economics - Chapter 2: Globalization and Trade
      This chapter explores the concept of globalization, its history, and its impact on the Indian economy. It discusses the role of Multinational Corporations (MNCs) and the importance of international trade, highlighting the functions of organizations like the World Trade Organization (WTO).
    `,
  },
  {
    name: 'English',
    slug: 'english',
    icon: BookOpenText,
    textbookContent: `
      Prose - His First Flight by Liam O’Flaherty
      The story is about a young seagull who is afraid to fly. His parents, brothers, and sister try to encourage him, but he lacks the courage. Finally, maddened by hunger, he dives for a piece of fish, and in the process, overcomes his fear and makes his first flight. The story beautifully illustrates the theme of overcoming fear through necessity and self-belief.

      Poem - Life by Henry Van Dyke
      In this inspirational poem, the poet shares his philosophy of life. He wants to live a joyful and courageous life without hesitation or mourning for the past. He believes in facing the future with a happy heart, traveling on his chosen path, and seeking new experiences and friendships. The poem conveys a message of optimism and active engagement with life.

      Supplementary - The Tempest (Extracts from Tales from Shakespeare by Charles and Mary Lamb)
      This story is a simplified version of Shakespeare's play. It tells the story of Prospero, the rightful Duke of Milan, who is stranded on an island with his daughter Miranda. Using his magical powers, Prospero creates a storm (the tempest) to bring his usurping brother Antonio and his allies to the island. The story revolves around themes of revenge, forgiveness, and reconciliation as Prospero orchestrates events to restore his dukedom and secure a happy future for his daughter.
    `,
  },
];
