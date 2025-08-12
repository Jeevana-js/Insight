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
      Chapter 1: Real Numbers
      Euclid's division lemma states that for any two positive integers a and b, there exist unique integers q and r such that a = bq + r, 0 <= r < b. This is essentially the long division process. The Fundamental Theorem of Arithmetic states that every composite number can be expressed as a product of primes, and this factorization is unique, apart from the order in which the prime factors occur. We can use this to find the HCF and LCM of numbers. For any two positive integers a and b, HCF(a, b) * LCM(a, b) = a * b.

      Chapter 2: Polynomials
      A polynomial is an expression of the form p(x) = a_n * x^n + ... + a_1 * x + a_0, where a_i are real numbers and n is a non-negative integer. The degree of the polynomial is the highest power of x. A quadratic polynomial is of degree 2, and its graph is a parabola. The zeroes of a polynomial are the values of x for which p(x) = 0. For a quadratic polynomial ax^2 + bx + c, if alpha and beta are the zeroes, then sum of zeroes (alpha + beta) = -b/a and product of zeroes (alpha * beta) = c/a. The division algorithm for polynomials is similar to Euclid's division lemma.

      Chapter 3: Pairs of Linear Equations in Two Variables
      A pair of linear equations in two variables can be represented as a1x + b1y + c1 = 0 and a2x + b2y + c2 = 0. These can be solved graphically or algebraically. Graphically, the lines can intersect at a point (unique solution), be parallel (no solution), or be coincident (infinitely many solutions). The condition for these cases depends on the ratios of coefficients: a1/a2, b1/b2, and c1/c2. Algebraic methods include the substitution method, elimination method, and cross-multiplication method.
    `,
  },
  {
    name: 'Science',
    slug: 'science',
    icon: FlaskConical,
    textbookContent: `
      Chapter 1: Chemical Reactions and Equations
      A chemical reaction is a process that leads to the chemical transformation of one set of chemical substances to another. Chemical equations are the symbolic representation of chemical reactions. A balanced chemical equation has an equal number of atoms of each element on both sides of the equation. Types of chemical reactions include: combination, decomposition, displacement, double displacement, and oxidation-reduction (redox) reactions. Corrosion and rancidity are examples of oxidation in daily life.

      Chapter 2: Acids, Bases and Salts
      Acids are sour, turn blue litmus red, and give H+ ions in aqueous solution. Bases are bitter, turn red litmus blue, and give OH- ions in aqueous solution. The strength of an acid or base depends on the concentration of H+ or OH- ions. The pH scale measures this strength, from 0 (very acidic) to 14 (very alkaline), with 7 being neutral. Salts are formed from the reaction of an acid and a base. Important chemicals from common salt include sodium hydroxide, bleaching powder, baking soda, and washing soda.

      Chapter 6: Life Processes
      Life processes are the basic functions performed by living organisms to maintain their life on this earth. These include nutrition, respiration, transport, and excretion. In autotrophic nutrition, organisms like plants produce their own food using photosynthesis. In heterotrophic nutrition, organisms obtain food from other organisms. Respiration is the process of acquiring oxygen and using it to break down food for energy. Transport involves the movement of substances via blood or lymph. Excretion is the removal of metabolic waste products.
    `,
  },
  {
    name: 'Social Science',
    slug: 'social-science',
    icon: Globe,
    textbookContent: `
      Chapter 1: The Rise of Nationalism in Europe
      This chapter traces the development of nationalism in Europe from the French Revolution to the unification of Germany and Italy. It covers key concepts like the nation-state and the role of culture and language in creating a national identity. Key figures like Napoleon, Mazzini, and Bismarck are discussed.

      Chapter 2: Nationalism in India
      This chapter focuses on the growth of nationalism in India during the colonial period. It covers the First World War's impact, the ideas of satyagraha, the non-cooperation and civil disobedience movements led by Mahatma Gandhi, and the role of different social groups in the freedom struggle.

      Chapter 3: Water Resources
      This chapter discusses the importance of water, its sources, and the problem of water scarcity. It examines various methods of water conservation and management, including rainwater harvesting and the construction of dams and multipurpose river valley projects, and the social and environmental issues associated with them.
    `,
  },
  {
    name: 'English',
    slug: 'english',
    icon: BookOpenText,
    textbookContent: `
      Prose - A Letter to God
      A story about Lencho, a farmer with immense faith in God. After a hailstorm destroys his crops, he writes a letter to God asking for 100 pesos. The postmaster, impressed by his faith, collects money from his employees and sends it to Lencho. Lencho gets angry when he receives only 70 pesos and writes another letter accusing the post office employees of being "a bunch of crooks".

      Poetry - Dust of Snow by Robert Frost
      A short poem with a deep meaning. The poet is in a sorrowful mood when a crow shakes off snow from a hemlock tree onto him. This simple act changes his mood and saves his day from being wasted. It shows how small, seemingly insignificant events can have a large impact on our state of mind.

      Poetry - Fire and Ice by Robert Frost
      Another short poem by Robert Frost that contemplates the end of the world. The poet considers two possibilities: destruction by 'fire' (representing desire, passion, greed) or by 'ice' (representing hatred, coldness, indifference). The poem suggests that both human emotions, when in excess, are powerful enough to bring about the world's end.
    `,
  },
];
