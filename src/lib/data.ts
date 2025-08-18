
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
      This chapter introduces the core concepts of relations and functions. It covers different types of relations, such as reflexive, symmetric, and transitive relations, leading to the definition of an equivalence relation. The chapter then explores various types of functions, including one-to-one, onto, and bijective functions. It also delves into the composition of functions and the concept of invertible functions, which are fundamental to higher mathematics.

      Chapter 2: Numbers and Sequences
      This chapter builds a strong foundation in number theory. It begins with Euclid's Division Lemma and its application in finding the Highest Common Factor (HCF) of integers. The Fundamental Theorem of Arithmetic is introduced to explain the unique factorization of numbers into primes. The chapter then transitions to sequences, with a detailed study of Arithmetic Progressions (AP) and Geometric Progressions (GP), including their general terms, sum of n terms, and practical applications.

      Chapter 3: Algebra
      This comprehensive chapter on algebra covers a wide range of topics. It starts with methods for solving systems of linear equations in three variables. It then moves to polynomials, covering operations like finding the Greatest Common Divisor (GCD) and Least Common Multiple (LCM), and simplifying rational expressions. A significant portion is dedicated to quadratic equations, including finding their roots, understanding the nature of roots, and graphing quadratic functions. The chapter concludes with an introduction to matrices, their types, and basic operations like addition and multiplication.

      Chapter 4: Geometry
      This chapter focuses on the principles of Euclidean geometry, particularly concerning triangles and circles. It begins with the concept of similar triangles and introduces key theorems like Thales' theorem (Basic Proportionality Theorem) and its converse, along with the Angle Bisector Theorem. The chapter provides a rigorous proof and applications of the Pythagorean theorem. It also explores the properties of circles and their tangents, including theorems related to tangent lengths and angles.

      Chapter 5: Coordinate Geometry
      This chapter connects algebra and geometry through the use of the Cartesian coordinate system. It provides formulas and methods for finding the area of triangles and quadrilaterals given their vertices. A major focus is on the study of straight lines, including calculating the slope of a line, and deriving the equation of a straight line in various forms such as slope-intercept, point-slope, two-point, and intercept form.

      Chapter 6: Trigonometry
      This chapter is dedicated to the study of trigonometric identities and their applications. It builds on previous knowledge of trigonometric ratios to establish fundamental identities like sin²θ + cos²θ = 1. The chapter then applies these concepts to solve problems involving heights and distances, where angles of elevation and depression are used to calculate the heights of objects and distances between them without direct measurement.

      Chapter 7: Mensuration
      This chapter deals with the measurement of surface area and volume of three-dimensional objects. It covers formulas for calculating the surface area and volume of common solids such as the cylinder, cone, sphere, and hemisphere. A key part of the chapter involves solving problems on combined solids, where students learn to calculate the capacity and surface area of objects formed by joining two or more of these basic shapes.

      Chapter 8: Statistics and Probability
      This chapter introduces students to the analysis and interpretation of data. In statistics, it covers measures of dispersion, including range, standard deviation, and variance, which are used to understand the spread of data. The second part of the chapter deals with probability, explaining basic concepts, terminologies, and the key theorems of addition and multiplication in probability, which are used to calculate the chances of occurrence of events.
    `,
  },
  {
    name: 'Science',
    slug: 'science',
    icon: FlaskConical,
    textbookContent: `
      Physics - Unit 1: Laws of Motion
      This unit covers the fundamental principles governing the motion of objects. It starts with the concepts of force and inertia, leading to Newton's three laws of motion. It also discusses momentum, impulse, and the law of conservation of linear momentum.

      Physics - Unit 2: Optics
      This unit explores the behavior of light. It covers reflection and refraction, properties of spherical mirrors and lenses, and the lens maker's formula. It also explains the functioning of the human eye, discusses vision defects like myopia and hypermetropia, and their correction.

      Physics - Unit 3: Thermal Physics
      This unit introduces the concepts of heat and temperature. It discusses the effects of heat, including thermal expansion in solids, liquids, and gases. It also covers calorimetry, specific heat capacity, and the gas laws (Boyle's Law, Charles' Law, Avogadro's Law) leading to the ideal gas equation.

      Physics - Unit 4: Electricity
      This unit deals with the fundamentals of electric circuits. It covers electric current, potential difference, Ohm's law, resistance, and resistivity. It also discusses the combination of resistors, Joule's law of heating, electric power, and domestic electric circuits.

      Physics - Unit 5: Acoustics
      This unit is dedicated to the study of sound. It explains the nature of sound waves, their production, and propagation. It also covers the reflection of sound, echoes, reverberation, and the application of ultrasonic waves, including SONAR.

      Physics - Unit 6: Nuclear Physics
      This unit delves into the structure of the atomic nucleus. It covers radioactivity, alpha, beta, and gamma decay, and the concept of half-life. It also discusses nuclear fission and fusion, chain reactions, and the principles of nuclear reactors and atomic bombs.

      Chemistry - Unit 7: Atoms and Molecules
      This unit introduces the basic building blocks of matter. It covers modern atomic theory, the concepts of atoms, molecules, and ions. It explains relative atomic mass, relative molecular mass, and the mole concept, along with Avogadro's number.

      Chemistry - Unit 8: Periodic Classification of Elements
      This unit discusses the arrangement of elements in the periodic table. It covers the modern periodic law and the features of the modern periodic table, including periods and groups. It also explains periodic trends in properties like atomic radius, ionization energy, and electronegativity.

      Chemistry - Unit 9: Solutions
      This unit focuses on mixtures, particularly solutions. It defines solutions, solutes, and solvents, and discusses the types of solutions. It also covers solubility, factors affecting it, and the concentration of solutions in terms of mass percentage and volume percentage.

      Chemistry - Unit 10: Types of Chemical Reactions
      This unit explores the different ways substances interact chemically. It covers combination, decomposition, single displacement, and double displacement reactions. It also discusses the factors influencing the rate of a chemical reaction, such as temperature, concentration, and catalysts.

      Chemistry - Unit 11: Carbon and its Compounds
      This unit is dedicated to the study of carbon, the basis of organic chemistry. It explains the unique properties of carbon, such as catenation and tetravalency. It covers the classification of organic compounds, homologous series, and the IUPAC nomenclature of simple hydrocarbons.

      Biology - Unit 12: Plant Anatomy and Plant Physiology
      This unit examines the internal structure and functions of plants. It covers plant tissues, the internal structure of roots, stems, and leaves. It also delves into plant physiology, including transpiration, photosynthesis, and the transport of water and food.

      Biology - Unit 13: Structural Organisation of Animals
      This unit explores the levels of organization in animals, from cells to organ systems. It provides an overview of different animal tissues (epithelial, connective, muscular, and nervous) and their functions, laying the foundation for understanding animal physiology.

      Biology - Unit 14: Transportation in Plants and Circulation in Animals
      This unit discusses the transport systems in living organisms. In plants, it covers the transport of water and minerals (xylem) and food (phloem). In animals, it focuses on the human circulatory system, including the structure and function of the heart, blood, and blood vessels.

      Biology - Unit 15: Nervous System
      This unit explains the system of coordination and control in animals. It covers the structure and function of neurons, the central nervous system (brain and spinal cord), the peripheral nervous system, and the autonomic nervous system. It also discusses reflex actions.

      Biology - Unit 16: Plant and Animal Hormones
      This unit deals with chemical coordination in plants and animals. It discusses plant hormones (auxins, gibberellins, cytokinins) and their roles in growth. It also covers the endocrine glands in humans and the functions of hormones like insulin, adrenaline, and thyroid hormones.

      Biology - Unit 17: Reproduction in Plants and Animals
      This unit explores the process by which living organisms produce offspring. It covers asexual and sexual reproduction in plants, including pollination and fertilization. In animals, it focuses on the human reproductive system and the process of fertilization and development.

      Biology - Unit 18: Heredity
      This unit introduces the principles of genetics. It covers Mendel's laws of inheritance (law of dominance, segregation, and independent assortment). It also explains the concepts of chromosomes, DNA as the genetic material, and the basic structure of a gene.

      Biology - Unit 19: Origin and Evolution of Life
      This unit explores the scientific theories about the beginning of life and its diversification. It discusses theories of evolution, including Lamarckism and Darwinism (natural selection). It also covers the evidence for evolution, such as fossils and homologous structures.

      Biology - Unit 20: Breeding and Biotechnology
      This unit discusses modern techniques for improving plant and animal varieties. It covers plant breeding methods for developing high-yielding and disease-resistant crops. It also introduces biotechnology and its applications, including genetic engineering and DNA fingerprinting.

      Biology - Unit 21: Health and Diseases
      This unit focuses on human health and the causes of diseases. It discusses communicable and non-communicable diseases, their modes of transmission, and preventive measures. It also covers the importance of a balanced diet and the impact of lifestyle on health.

      Biology - Unit 22: Environmental Management
      This unit deals with the conservation and sustainable use of natural resources. It covers the types of natural resources, the importance of their conservation, and methods like rainwater harvesting and watershed management. It also discusses different forms of energy.

      Biology - Unit 23: Visual Communication
      This unit introduces the basics of computer-aided design and communication. It covers the fundamentals of using software for creating and editing images and documents. It explains the role of visual elements in conveying information effectively.
    `,
  },
  {
    name: 'Social Science',
    slug: 'social-science',
    icon: Globe,
    textbookContent: `
      History - Outbreak of World War I and Its Aftermath
      This chapter analyzes the causes of the First World War.
      It covers the rise of aggressive nationalism, imperialism, and the system of alliances.
      The course of the war, the Russian Revolution, and the entry of the USA are discussed.
      The chapter concludes with the Treaty of Versailles and the formation of the League of Nations.

      History - The World between two World Wars
      This chapter explores major global developments between 1919 and 1939.
      Key topics include the Great Depression and its worldwide impact.
      It covers the rise of fascism in Italy under Mussolini and Nazism in Germany under Hitler.
      The anti-colonial movements that gained momentum in Asia and Africa are also examined.

      History - World War II
      This chapter details the causes, course, and consequences of the Second World War.
      It examines the aggressive policies of the Axis powers and the policy of appeasement.
      Key events like the invasion of Poland, the Battle of Britain, and the attack on Pearl Harbor are covered.
      The chapter concludes with the defeat of the Axis powers and the devastating effects of the war, including the Holocaust.

      History - The World after World War II
      This chapter deals with the post-war period, focusing on the Cold War.
      It covers the rivalry between the USA and the USSR.
      The formation of military alliances like NATO and the Warsaw Pact is discussed.
      It also examines the Non-Aligned Movement and key conflicts like the Korean and Vietnam Wars.
      The chapter concludes with the disintegration of the Soviet Union.

      History - Social and Religious Reform Movements in the 19th Century
      This chapter highlights efforts to reform Indian society and religion in the 19th century.
      It covers the contributions of reformers like Raja Ram Mohan Roy and Ishwar Chandra Vidyasagar.
      The work of Swami Dayanand Saraswati and movements like the Brahmo Samaj and Arya Samaj are detailed.

      History - Early Revolts against British Rule in Tamil Nadu
      This chapter focuses on early resistance to British rule in Tamil Nadu.
      It covers the Palaiyakkarar (Poligar) Wars.
      The roles of key figures like Puli Thevar, Veerapandiya Kattabomman, and the Marudhu brothers are highlighted.
      It also discusses the Vellore Mutiny of 1806 as an important early uprising.

      History - Anti-Colonial Movements and the Birth of Nationalism
      This chapter explains the rise of nationalism in India.
      It examines the causes for the rise of nationalism.
      The formation of early political associations and the Indian National Congress are discussed.
      The contributions of early nationalist leaders are highlighted.
      The chapter also analyzes the socio-economic impact of British rule.

      History - Nationalism: Gandhian Phase
      This chapter covers the period of the Indian freedom struggle led by Mahatma Gandhi.
      It details his method of non-violent resistance, Satyagraha.
      Key movements like the Non-Cooperation Movement and the Civil Disobedience Movement are explained.
      The chapter also covers the Dandi Salt March and the Quit India Movement.

      History - Freedom Struggle in Tamil Nadu
      This chapter focuses on Tamil Nadu's role in the Indian independence movement.
      It highlights the contributions of nationalist leaders from the region.
      Key figures discussed include C. Rajagopalachari, K. Kamaraj, and Tiruppur Kumaran.
      Events like the Vedaranyam Salt Satyagraha are covered.
      The role of the press in mobilizing public opinion is also examined.

      History - Social Transformation in Tamil Nadu
      This chapter examines the social reform movements in Tamil Nadu.
      It discusses the Dravidian movement and its impact.
      The contributions of leaders like Periyar E.V. Ramasamy and C.N. Annadurai are highlighted.
      Their efforts towards social equality, women's rights, and eradicating caste discrimination are detailed.

      Geography - India - Location, Relief and Drainage
      This section provides an overview of India's geography.
      It details India's location, size, and boundaries.
      The major physical divisions like the Himalayas, Northern Plains, and Peninsular Plateau are described.
      It also covers the main river systems of India, including Himalayan and Peninsular rivers.

      Geography - Climate and Natural Vegetation of India
      This chapter focuses on India's climate and vegetation.
      It explains the factors influencing the climate and the different seasons.
      The monsoon system (South-West and North-East) is detailed.
      It describes the various types of natural vegetation, from tropical evergreen to desert and mountain forests.

      Geography - India - Agriculture
      This chapter examines Indian agriculture.
      It discusses types of farming, agricultural seasons (Kharif, Rabi, Zaid), and major crops.
      Both food crops (rice, wheat) and cash crops (cotton, sugarcane) are covered.
      The chapter also looks at the Green Revolution and modern agricultural challenges.

      Geography - India - Resources and Industries
      This chapter deals with India's resources and industries.
      It covers the distribution of mineral and energy resources like iron ore, coal, and petroleum.
      It provides an overview of major industries such as iron and steel, cotton textiles, and information technology.
      Factors for the location of these industries are also discussed.

      Geography - India - Population, Transport, Communication & Trade
      This chapter analyzes India's demographic features.
      It covers population distribution, density, growth, and composition.
      The major modes of transport—roadways, railways, waterways, and airways—are detailed.
      It also discusses the communication network and India's foreign trade.

      Geography - Physical Geography of Tamil Nadu
      This lesson focuses on the physical geography of Tamil Nadu.
      It covers the state's location, boundaries, and physiographic divisions.
      The drainage system, including major rivers like Cauvery and Vaigai, is described.
      It also discusses the climate, soils, and natural vegetation of the state.

      Geography - Human Geography of Tamil Nadu
      This lesson explores the human geography of Tamil Nadu.
      It covers agriculture, major crops, and water resources.
      Mineral and industrial resources are examined.
      The chapter also discusses population distribution and transport networks within the state.

      Civics - Indian Constitution
      This chapter details the making and features of the Indian Constitution.
      It explains the Preamble and its key ideals.
      It covers fundamental rights, fundamental duties, and Directive Principles of State Policy.
      The chapter highlights the constitution's unique features like its length and blend of rigidity and flexibility.

      Civics - Central Government
      This chapter explains the structure of the Union Government.
      It covers the Union Executive: the President, Vice-President, and the Prime Minister with the Council of Ministers.
      It also details the Union Legislature (Parliament), including the Lok Sabha and Rajya Sabha.

      Civics - State Government
      This chapter describes the government structure at the state level.
      It explains the roles of the Governor and the Chief Minister with the Council of Ministers.
      The structure and functions of the State Legislature (Vidhan Sabha and Vidhan Parishad) are detailed.

      Civics - India's Foreign Policy
      This chapter provides an overview of India's foreign policy.
      It discusses the basic principles, including Panchsheel.
      The policy of Non-Alignment and India's role in the Non-Aligned Movement (NAM) are highlighted.
      It also provides a brief on India's relationship with its neighbors.

      Civics - India's International Relations
      This chapter examines India's relationships with other countries.
      It covers India's role in international organizations like the UN, SAARC, and BRICS.
      It also discusses contemporary issues and India's stance on global matters.

      Economics - Gross Domestic Product (GDP) and its Growth
      This chapter introduces the concept of GDP.
      It explains what GDP is and how it is measured.
      The different sectors of the economy (primary, secondary, tertiary) are discussed.
      The chapter analyzes the contribution of each sector to India's GDP and economic growth.

      Economics - Globalization and Trade
      This chapter explores globalization and its impact.
      It defines globalization and discusses the role of Multinational Corporations (MNCs).
      The importance of international trade is explained.
      It also covers the functions of the World Trade Organization (WTO).

      Economics - Food Security and Nutrition
      This chapter addresses the concept of food security.
      It explains the different dimensions of food security.
      The role of the government, including the Public Distribution System (PDS), is discussed.
      The chapter also highlights the importance of nutrition for public health.

      Economics - Government and Taxes
      This chapter explains the role of government and taxation.
      It discusses why the government needs to levy taxes.
      The different types of taxes, such as direct and indirect taxes, are detailed.
      The chapter provides a basic understanding of the government budget.

      Economics - Industrial Clusters in Tamil Nadu
      This chapter focuses on the industrial landscape of Tamil Nadu.
      It defines what industrial clusters are.
      Major clusters like the textile cluster in Tiruppur and the automotive cluster in Chennai are highlighted.
      The factors contributing to the growth of these clusters are analyzed.
    `,
  },
  {
    name: 'English',
    slug: 'english',
    icon: BookOpenText,
    textbookContent: `
      Prose - Unit 1: His First Flight
      This is a story by Liam O’Flaherty about a young seagull's fear of flying and how he overcomes it.

      Prose - Unit 2: The Night the Ghost Got In
      A humorous story by James Thurber about a misunderstanding that causes chaos in a family.

      Prose - Unit 3: Empowered Women Navigating the World
      This lesson celebrates the achievements of women, focusing on an all-woman Indian Navy crew who circumnavigated the globe.

      Prose - Unit 4: The Attic
      A story by Satyajit Ray about a man who revisits his ancestral home and is haunted by memories of his childhood.

      Prose - Unit 5: Tech Bloomers
      This lesson explores the impact of technology on our lives and discusses the pros and cons of our increasing reliance on it.

      Prose - Unit 6: The Last Lesson
      A poignant story by Alphonse Daudet set during the Franco-Prussian war, about a young boy's final French lesson before German becomes the official language.

      Prose - Unit 7: The Dying Detective
      A Sherlock Holmes story by Arthur Conan Doyle where the famous detective fakes a fatal illness to trap a murderer.

      Poem - Unit 1: Life
      An optimistic poem by Henry Van Dyke about living life to the fullest.

      Poem - Unit 2: A Poison Tree
      A poem by William Blake that explores the destructive nature of suppressed anger.

      Poem - Unit 3: I am Every Woman
      A poem by Rakhi Nariani Shirke that highlights the strength and resilience of women.

      Poem - Unit 4: The Ant and the Cricket
      A fable in verse form, adapted from Aesop's fables, that teaches the importance of hard work and planning.

      Poem - Unit 5: The Secret of the Machines
      A poem by Rudyard Kipling where machines describe their power and their dependence on humans.

      Poem - Unit 6: No Men Are Foreign
      A poem by James Kirkup that emphasizes the universal brotherhood of all people, regardless of their nationality.

      Poem - Unit 7: The House on Elm Street
      A mysterious poem by Nadia Bush about a strange, abandoned house.

      Supplementary - Unit 1: The Tempest
      An extract from Tales from Shakespeare by Charles and Mary Lamb. A simplified version of Shakespeare's famous play about magic, revenge, and forgiveness.

      Supplementary - Unit 2: Zigzag
      A funny story by Asha Nehemiah about a multilingual talking bird that causes confusion in a household.

      Supplementary - Unit 3: The Story of Mulan
      The classic Chinese legend of a young woman who disguises herself as a man to take her father's place in the army.

      Supplementary - Unit 4: The Aged Mother
      A Japanese folktale that emphasizes the wisdom and value of the elderly.

      Supplementary - Unit 5: A Day in 2889 of an American Journalist
      A futuristic story by Jules Verne that imagines life and technology in the 29th century.

      Supplementary - Unit 6: The Little Hero of Holland
      The famous story, retold by Mary Mapes Dodge, of a boy who saves his town by plugging a hole in a dyke with his finger.

      Supplementary - Unit 7: A Dilemma
      A story by Silas Weir Mitchell about a man who inherits a vast fortune but must adhere to a strange and restrictive condition.
    `,
  },
];
