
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

      Chapter 6: Trigonometry
      This chapter introduces trigonometric identities and their applications. It covers heights and distances, using trigonometric ratios to solve problems involving angles of elevation and depression.

      Chapter 7: Mensuration
      This chapter deals with the measurement of geometric figures. It covers surface area and volume of solids like spheres, hemispheres, cylinders, and cones. It also includes problems involving the combination of these solids.

      Chapter 8: Statistics and Probability
      This chapter introduces measures of dispersion, such as range, standard deviation, and variance for ungrouped and grouped data. It also covers the concept of probability, including addition and multiplication theorems of probability.
    `,
  },
  {
    name: 'Science',
    slug: 'science',
    icon: FlaskConical,
    textbookContent: `
      Unit 1: Laws of Motion
      This unit covers the fundamental principles governing the motion of objects. It starts with the concepts of force and inertia, leading to Newton's three laws of motion. It also discusses momentum, impulse, and the law of conservation of linear momentum.

      Unit 2: Optics
      This unit explores the behavior of light. It covers reflection and refraction, properties of spherical mirrors and lenses, and the lens maker's formula. It also explains the functioning of the human eye, discusses vision defects like myopia and hypermetropia, and their correction.

      Unit 3: Thermal Physics
      This unit introduces the concepts of heat and temperature. It discusses the effects of heat, including thermal expansion in solids, liquids, and gases. It also covers calorimetry, specific heat capacity, and the gas laws (Boyle's Law, Charles' Law, Avogadro's Law) leading to the ideal gas equation.

      Unit 4: Electricity
      This unit deals with the fundamentals of electric circuits. It covers electric current, potential difference, Ohm's law, resistance, and resistivity. It also discusses the combination of resistors, Joule's law of heating, electric power, and domestic electric circuits.

      Unit 5: Acoustics
      This unit is dedicated to the study of sound. It explains the nature of sound waves, their production, and propagation. It also covers the reflection of sound, echoes, reverberation, and the application of ultrasonic waves, including SONAR.

      Unit 6: Nuclear Physics
      This unit delves into the structure of the atomic nucleus. It covers radioactivity, alpha, beta, and gamma decay, and the concept of half-life. It also discusses nuclear fission and fusion, chain reactions, and the principles of nuclear reactors and atomic bombs.

      Unit 7: Atoms and Molecules
      This unit introduces the basic building blocks of matter. It covers modern atomic theory, the concepts of atoms, molecules, and ions. It explains relative atomic mass, relative molecular mass, and the mole concept, along with Avogadro's number.

      Unit 8: Periodic Classification of Elements
      This unit discusses the arrangement of elements in the periodic table. It covers the modern periodic law and the features of the modern periodic table, including periods and groups. It also explains periodic trends in properties like atomic radius, ionization energy, and electronegativity.

      Unit 9: Solutions
      This unit focuses on mixtures, particularly solutions. It defines solutions, solutes, and solvents, and discusses the types of solutions. It also covers solubility, factors affecting it, and the concentration of solutions in terms of mass percentage and volume percentage.

      Unit 10: Types of Chemical Reactions
      This unit explores the different ways substances interact chemically. It covers combination, decomposition, single displacement, and double displacement reactions. It also discusses the factors influencing the rate of a chemical reaction, such as temperature, concentration, and catalysts.

      Unit 11: Carbon and its Compounds
      This unit is dedicated to the study of carbon, the basis of organic chemistry. It explains the unique properties of carbon, such as catenation and tetravalency. It covers the classification of organic compounds, homologous series, and the IUPAC nomenclature of simple hydrocarbons.

      Unit 12: Plant Anatomy and Plant Physiology
      This unit examines the internal structure and functions of plants. It covers plant tissues, the internal structure of roots, stems, and leaves. It also delves into plant physiology, including transpiration, photosynthesis, and the transport of water and food.

      Unit 13: Structural Organisation of Animals
      This unit explores the levels of organization in animals, from cells to organ systems. It provides an overview of different animal tissues (epithelial, connective, muscular, and nervous) and their functions, laying the foundation for understanding animal physiology.

      Unit 14: Transportation in Plants and Circulation in Animals
      This unit discusses the transport systems in living organisms. In plants, it covers the transport of water and minerals (xylem) and food (phloem). In animals, it focuses on the human circulatory system, including the structure and function of the heart, blood, and blood vessels.

      Unit 15: Nervous System
      This unit explains the system of coordination and control in animals. It covers the structure and function of neurons, the central nervous system (brain and spinal cord), the peripheral nervous system, and the autonomic nervous system. It also discusses reflex actions.

      Unit 16: Plant and Animal Hormones
      This unit deals with chemical coordination in plants and animals. It discusses plant hormones (auxins, gibberellins, cytokinins) and their roles in growth. It also covers the endocrine glands in humans and the functions of hormones like insulin, adrenaline, and thyroid hormones.

      Unit 17: Reproduction in Plants and Animals
      This unit explores the process by which living organisms produce offspring. It covers asexual and sexual reproduction in plants, including pollination and fertilization. In animals, it focuses on the human reproductive system and the process of fertilization and development.

      Unit 18: Heredity
      This unit introduces the principles of genetics. It covers Mendel's laws of inheritance (law of dominance, segregation, and independent assortment). It also explains the concepts of chromosomes, DNA as the genetic material, and the basic structure of a gene.

      Unit 19: Origin and Evolution of Life
      This unit explores the scientific theories about the beginning of life and its diversification. It discusses theories of evolution, including Lamarckism and Darwinism (natural selection). It also covers the evidence for evolution, such as fossils and homologous structures.

      Unit 20: Breeding and Biotechnology
      This unit discusses modern techniques for improving plant and animal varieties. It covers plant breeding methods for developing high-yielding and disease-resistant crops. It also introduces biotechnology and its applications, including genetic engineering and DNA fingerprinting.

      Unit 21: Health and Diseases
      This unit focuses on human health and the causes of diseases. It discusses communicable and non-communicable diseases, their modes of transmission, and preventive measures. It also covers the importance of a balanced diet and the impact of lifestyle on health.

      Unit 22: Environmental Management
      This unit deals with the conservation and sustainable use of natural resources. It covers the types of natural resources, the importance of their conservation, and methods like rainwater harvesting and watershed management. It also discusses different forms of energy.

      Unit 23: Visual Communication
      This unit introduces the basics of computer-aided design and communication. It covers the fundamentals of using software for creating and editing images and documents. It explains the role of visual elements in conveying information effectively.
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

      History - Chapter 4: The World after World War II
      This chapter deals with the post-war period, focusing on the Cold War between the USA and the USSR. It covers the formation of military alliances like NATO and the Warsaw Pact, the Non-Aligned Movement, and key events like the Korean and Vietnam Wars. It also discusses the disintegration of the Soviet Union.

      History - Chapter 5: Social and Religious Reform Movements in the 19th Century
      This chapter highlights the efforts of various reformers to address social evils and religious superstitions in 19th-century India. It covers the contributions of figures like Raja Ram Mohan Roy, Ishwar Chandra Vidyasagar, and Swami Dayanand Saraswati, and movements like the Brahmo Samaj and Arya Samaj.

      History - Chapter 6: Early Revolts against British Rule in Tamil Nadu
      This chapter focuses on the early resistance to British colonialism in the region of Tamil Nadu. It covers the Palaiyakkarar (Poligar) Wars, highlighting the roles of figures like Puli Thevar, Veerapandiya Kattabomman, and the Marudhu brothers. It also discusses the Vellore Mutiny of 1806 as a significant early uprising against the British.

      History - Chapter 7: Anti-Colonial Movements and the Birth of Nationalism
      This chapter provides a broader view of the rise of nationalism in India. It examines the causes for the rise of nationalism, the formation of early political associations, and the founding of the Indian National Congress. It discusses the contributions of early nationalist leaders and the socio-economic impact of British rule that fueled the movement.

      History - Chapter 8: Nationalism: Gandhian Phase
      This chapter covers the period when Mahatma Gandhi led the Indian freedom struggle. It details his methods of non-violent resistance (Satyagraha) and key movements like the Non-Cooperation Movement, the Civil Disobedience Movement (including the Dandi Salt March), and the Quit India Movement.

      History - Chapter 9: Freedom Struggle in Tamil Nadu
      This chapter focuses on the significant role played by Tamil Nadu in the Indian independence movement. It highlights the contributions of nationalist leaders from the region, such as C. Rajagopalachari, K. Kamaraj, and Tiruppur Kumaran. It also covers events like the Vedaranyam Salt Satyagraha and the role of the press in mobilizing public opinion.

      History - Chapter 10: Social Transformation in Tamil Nadu
      This chapter examines the social reform movements that shaped modern Tamil Nadu. It discusses the Dravidian movement, the contributions of leaders like Periyar E.V. Ramasamy and C.N. Annadurai, and their efforts towards social equality, women's rights, and the eradication of caste-based discrimination.

      Geography - Chapter 1: India - Location, Relief and Drainage
      This section provides a comprehensive overview of India's geographical features. It details India's location on the globe, its major physical divisions (the Himalayas, the Great Northern Plains, the Peninsular Plateau, the Coastal Plains, and the Islands), and the main river systems (the Himalayan rivers and the Peninsular rivers).

      Geography - Chapter 2: Climate and Natural Vegetation of India
      This chapter focuses on the factors influencing India's climate, including the monsoon seasons (South-West and North-East). It also describes the different types of natural vegetation found across the country, from tropical evergreen forests to mangrove forests, and their distribution.

      Geography - Chapter 3: India - Agriculture
      This chapter examines the backbone of the Indian economy. It discusses the types of farming, major crops (food crops, cash crops), and agricultural seasons (Kharif, Rabi). It also covers key developments like the Green Revolution and the challenges faced by Indian agriculture.

      Geography - Chapter 4: India - Resources and Industries
      This chapter deals with India's rich mineral and energy resources, their distribution, and importance. It also provides an overview of major industries like iron and steel, cotton textiles, and software, discussing their location factors and contribution to the economy.

      Geography - Chapter 5: India - Population, Transport, Communication & Trade
      This chapter analyzes India's demographic profile, including population distribution, density, and growth. It also covers the major modes of transport (roadways, railways, waterways, airways) and communication, and discusses the composition and direction of India's foreign trade.

      Geography - Chapter 6: Physical Geography of Tamil Nadu
      This lesson focuses on the physical features of the state of Tamil Nadu. It covers its location, boundaries, major physiographic divisions, and drainage systems, including key rivers like the Cauvery and Vaigai. It also discusses the climate and soils of the state.

      Geography - Chapter 7: Human Geography of Tamil Nadu
      This lesson explores the human aspects of Tamil Nadu's geography. Topics include agriculture, major crops, mineral resources, industries, and population distribution within the state. It also touches upon the transport and communication network of Tamil Nadu.

      Civics - Chapter 1: Indian Constitution
      This chapter focuses on the making of the Indian Constitution and its salient features. It explains the preamble and key principles like sovereignty, socialism, secularism, and democracy. It also details the fundamental rights and duties of Indian citizens and the Directive Principles of State Policy.

      Civics - Chapter 2: Central Government
      This chapter explains the structure and functions of the Union Executive, which includes the President, Vice-President, and the Council of Ministers headed by the Prime Minister. It also covers the Union Legislature (Parliament), detailing the composition and powers of the Lok Sabha and Rajya Sabha.

      Civics - Chapter 3: State Government
      This chapter describes the machinery of government at the state level. It details the roles and powers of the Governor, the Chief Minister, and the State Council of Ministers. It also explains the structure and functions of the State Legislature (Vidhan Sabha and Vidhan Parishad).

      Civics - Chapter 4: India's Foreign Policy
      This chapter provides an overview of the principles and objectives of India's foreign policy. It discusses concepts like Panchsheel, the Non-Aligned Movement (NAM), and India's relationship with its neighbors and major world powers.

      Civics - Chapter 5: India's International Relations
      This chapter delves deeper into India's engagement with the world. It covers India's role in international organizations like the UN and SAARC. It also discusses contemporary issues in international relations and India's stance on them.

      Economics - Chapter 1: Gross Domestic Product (GDP) and its Growth
      This chapter introduces the concept of Gross Domestic Product (GDP) as a measure of a country's economic output. It explains the different methods of calculating GDP and discusses the composition and growth of different sectors of the Indian economy.

      Economics - Chapter 2: Globalization and Trade
      This chapter explores the concept of globalization, its history, and its impact on the Indian economy. It discusses the role of Multinational Corporations (MNCs) and the importance of international trade, highlighting the functions of organizations like the World Trade Organization (WTO).

      Economics - Chapter 3: Food Security and Nutrition
      This chapter addresses the challenge of ensuring food for all. It explains the concept of food security, the role of the government in procuring and distributing food grains (Public Distribution System), and the importance of nutrition for public health.

      Economics - Chapter 4: Government and Taxes
      This chapter explains the role of the government in the economy and the importance of taxation. It discusses the different types of taxes (direct and indirect) and the reasons why governments levy them. It also touches upon the concept of the government budget.

      Economics - Chapter 5: Industrial Clusters in Tamil Nadu
      This chapter focuses on the industrial landscape of the state. It identifies major industrial clusters, such as the textile cluster in Tiruppur and the automotive cluster in Chennai, and analyzes the factors contributing to their growth and significance.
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
