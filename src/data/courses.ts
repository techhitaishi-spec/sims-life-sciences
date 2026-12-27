export type Stream = "bipc" | "mpc" | "commerce" | "degree";
export type Group = "life" | "food" | "data" | "masters";
export type Course = {
  slug: string; name: string; group: Group; years: string; terms: string; entry: string; streams: Stream[];
  line: string; about: string; study: [string, string][]; leads: string[]; photo: string; focus?: string; second: string;
};

export const groups: { id: Group; label: string; note: string }[] = [
  { id: "life", label: "Living things", note: "Cells, microbes and the chemistry inside them" },
  { id: "food", label: "Food and water", note: "What we eat, how it is made and where it is farmed" },
  { id: "data", label: "Data and commerce", note: "Code, numbers and the software that runs a business" },
  { id: "masters", label: "Master's degrees", note: "Two more years, after a B.Sc" },
];

const bsc = { years: "3 years", terms: "6 semesters" };
const msc = { years: "2 years", terms: "4 semesters" };

/** Subject lists describe each field in general. The university syllabus decides the exact papers. */
export const courses: Course[] = [
  { slug: "bsc-microbiology", name: "B.Sc Microbiology", group: "life", ...bsc, entry: "10+2 with biology, physics and chemistry", streams: ["bipc"],
    line: "Bacteria, fungi and viruses, and how to grow them safely.",
    about: "Most life is too small to see. You learn to culture it, stain it, count it and keep it from spreading, working at the bench and the laminar air flow cabinet.",
    study: [["Sterile technique", "Working at the flow cabinet so that only what you want will grow."], ["Bacteria and fungi", "Culturing on plates, staining, and telling one organism from another."], ["Immunity and disease", "How infections take hold, and how the body answers."], ["Microbes at work", "Food, soil, water and industry, where microbes do useful jobs."]],
    leads: ["Hospital and diagnostic laboratories", "Pharmaceutical quality control", "Food and water testing", "Research laboratories"], photo: "labs/laminar-flow-lesson", focus: "50% 40%", second: "labs/petri-dishes" },
  { slug: "bsc-biotechnology", name: "B.Sc Biotechnology", group: "life", ...bsc, entry: "10+2 with biology, physics and chemistry", streams: ["bipc"],
    line: "Using living cells and their DNA to make useful things.",
    about: "Biotechnology starts with the double helix and asks what we can do with it: better crops, new medicines, cleaner industry.",
    study: [["Cell biology", "What each part of a cell does, and how cells divide."], ["Genetics and DNA", "How instructions are stored, copied and passed on."], ["Genetic engineering", "Cutting, joining and moving genes, and the rules around it."], ["Tissue culture", "Growing plant and animal cells outside the body."]],
    leads: ["Biotechnology and seed companies", "Vaccine and medicine makers", "Research assistant posts", "M.Sc Biotechnology"], photo: "labs/reading-the-tube", focus: "60% 40%", second: "labs/laminar-flow-cabinet" },
  { slug: "bsc-biochemistry", name: "B.Sc Biochemistry", group: "life", ...bsc, entry: "10+2 with biology, physics and chemistry", streams: ["bipc"],
    line: "The chemistry that keeps a living body running.",
    about: "Proteins, sugars, fats and nucleic acids, and the reactions that turn one into another. You measure them yourself with test tubes and standard methods.",
    study: [["Biomolecules", "Proteins, carbohydrates, lipids and nucleic acids."], ["Enzymes", "How they speed up reactions, and what stops them."], ["Metabolism", "How the body turns food into energy and clears its waste."], ["Clinical biochemistry", "What blood and urine tests measure, and why."]],
    leads: ["Clinical laboratories", "Pharmaceutical companies", "Quality control", "M.Sc Biochemistry"], photo: "labs/test-tube-lesson", focus: "40% 35%", second: "classes/biuret-method" },
  { slug: "bsc-nutrition", name: "B.Sc Nutrition", group: "food", ...bsc, entry: "10+2 with biology, physics and chemistry", streams: ["bipc"],
    line: "What food does in the body, at every age.",
    about: "You study the body first and the plate second, then learn to plan diets for healthy people, for patients and for whole communities.",
    study: [["Human physiology", "How the body digests, absorbs and uses food."], ["Nutrients", "What each one does, and what happens without it."], ["Diet planning", "Meals for children, mothers, older people and athletes."], ["Community nutrition", "Preventing disease through better everyday eating."]],
    leads: ["Hospital diet departments", "Community health programmes", "Food companies", "M.Sc Nutrition"], photo: "biology/skull-lesson", focus: "50% 35%", second: "biology/organ-models" },
  { slug: "bsc-food-technology", name: "B.Sc Food Technology", group: "food", ...bsc, entry: "10+2 with a science group", streams: ["bipc", "mpc"],
    line: "How food is made, kept safe and packed.",
    about: "From raw crop to sealed packet. You learn what spoils food, what preserves it, and how a factory checks that every batch is safe.",
    study: [["Food chemistry", "What food is made of and how cooking changes it."], ["Processing", "Drying, freezing, heating and fermenting."], ["Packaging and storage", "Keeping food fresh from the factory to the shop."], ["Safety and quality", "Testing, hygiene and food standards."]],
    leads: ["Food processing plants", "Quality and safety teams", "Product development", "Food retail"], photo: "labs/checking-together", focus: "45% 30%", second: "labs/mortars" },
  { slug: "bsc-aquaculture", name: "B.Sc Aquaculture", group: "food", ...bsc, entry: "10+2 with biology, physics and chemistry", streams: ["bipc"],
    line: "Farming fish and prawns in healthy water.",
    about: "Andhra Pradesh is India's leading aquaculture state. This course covers the animals, the ponds and the water that they depend on.",
    study: [["Fish and shellfish biology", "How they grow, feed and breed."], ["Water quality", "Oxygen, salt and pH, and how to correct them."], ["Pond and hatchery management", "From seed to harvest."], ["Feed and health", "Good diets, common diseases and how to prevent them."]],
    leads: ["Hatcheries and farms", "Feed companies", "Seafood processing", "Your own farm"], photo: "biology/specimen-jars", second: "garden/smile-in-the-garden" },
  { slug: "bsc-computer-science", name: "B.Sc Computer Science", group: "data", ...bsc, entry: "10+2 with mathematics", streams: ["mpc"],
    line: "Programming, databases and how computers think.",
    about: "Learn to write software that works, and to understand the machine underneath it. Classes run in the college's own computer lab.",
    study: [["Programming", "From first programs to well-built software."], ["Data structures", "Storing information so it can be found quickly."], ["Databases", "Designing tables and asking them questions."], ["Networks and systems", "How computers run programs and talk to each other."]],
    leads: ["Software development", "Testing and support", "Web development", "MCA or M.Sc Computer Science"], photo: "computing/computer-lab", second: "computing/side-by-side" },
  { slug: "bsc-data-science", name: "B.Sc Data Science", group: "data", ...bsc, entry: "10+2 with mathematics", streams: ["mpc"],
    line: "Finding the pattern in a large pile of numbers.",
    about: "Statistics, programming and good questions. You learn to clean data, test an idea against it and explain what you found.",
    study: [["Statistics", "Averages, chance and how sure you can be."], ["Programming for data", "Reading, cleaning and reshaping real datasets."], ["Machine learning", "Teaching a program to predict from examples."], ["Visualisation", "Charts that tell the truth clearly."]],
    leads: ["Data analyst roles", "Business reporting", "Health and life science data", "M.Sc Data Science"], photo: "computing/three-on-a-laptop", focus: "50% 55%", second: "computing/teacher-in-the-lab" },
  { slug: "bcom-computer-applications", name: "B.Com Computer Applications", group: "data", ...bsc, entry: "10+2 in any group", streams: ["commerce", "mpc", "bipc"],
    line: "Accounts and business, with the software that runs them.",
    about: "A commerce degree for an office that runs on computers. Accounting, law and management alongside practical software skills.",
    study: [["Accounting", "Keeping books, reading statements and working out costs."], ["Business and law", "How companies are formed, run and taxed."], ["Office and accounting software", "Spreadsheets, databases and accounting packages."], ["Web and programming basics", "Enough code to build and fix simple tools."]],
    leads: ["Accounts and audit offices", "Banking and insurance", "Business process companies", "M.Com or MBA"], photo: "classes/working-together", focus: "60% 40%", second: "students/ready" },
  { slug: "msc-nutrition", name: "M.Sc Nutrition", group: "masters", ...msc, entry: "A related B.Sc degree", streams: ["degree"],
    line: "Advanced study of diet, health and food.",
    about: "Taught by the Food Science, Nutrition and Dietetics department, whose aim is better health in society by preventing disease. Industry visits show processing, preservation and packaging at full scale.",
    study: [["Clinical nutrition", "Diets that support treatment and recovery."], ["Food science", "Processing, preservation and packaging."], ["Public health nutrition", "Reaching families before illness does."], ["Research project", "Your own question, measured and written up."]],
    leads: ["Dietitian and nutritionist roles", "Food industry", "Teaching", "Research"], photo: "labs/three-heating-tubes", focus: "50% 25%", second: "labs/volumetric-flasks" },
  { slug: "msc-chemistry", name: "M.Sc Chemistry", group: "masters", ...msc, entry: "A B.Sc with chemistry", streams: ["degree"],
    line: "Organic, inorganic, physical and analytical chemistry in depth.",
    about: "For graduates who want to work with molecules for a living. More time at the bench, more independent work, and a firm grounding in analysis.",
    study: [["Organic chemistry", "How carbon compounds react, and how to build them."], ["Inorganic chemistry", "Metals, complexes and materials."], ["Physical chemistry", "Energy, rates and equilibrium."], ["Analytical methods", "Finding out what is in a sample, and how much."]],
    leads: ["Pharmaceutical companies", "Analytical laboratories", "Teaching", "Research and PhD study"], photo: "labs/glassware", second: "classes/urea-cycle" },
];
export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
export const inGroup = (id: Group) => courses.filter((c) => c.group === id);
export const bachelors = courses.filter((c) => c.group !== "masters").length;
export const masters = courses.length - bachelors;
