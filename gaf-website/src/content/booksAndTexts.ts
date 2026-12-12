export type BookOrText = {
  title: string;
  authors: string;
  year: string;
  publication: string;
  intro: string;
  href?: string;
};

export const booksAndTexts: BookOrText[] = [
  {
    title: 'Walden; or, Life in the Woods',
    authors: 'Henry David Thoreau',
    year: '1854',
    publication: 'Book — Project Gutenberg digital edition',
    intro:
      'In the conclusion of Walden, Thoreau uses the expression brain-rot while questioning a society’s preference for intellectual simplicity. This historical text supplies context for the expression long before contemporary digital culture. The linked edition contains the complete work.',
    href: 'https://www.gutenberg.org/ebooks/205',
  },
  {
    title: "Don Quixote",
    authors: "Miguel de Cervantes",
    year: "1605",
    publication: "English translation by John Ormsby — Project Gutenberg, eBook 996",
    intro: "The cited passages in Part One, Chapters VIII–IX, introduce the found-manuscript device and the transmission of the narrative.",
    href: "https://www.gutenberg.org/cache/epub/996/pg996-images.html",
  },
  {
    title: "The Castle of Otranto",
    authors: "Horace Walpole",
    year: "1764",
    publication: "Online edition prepared by Jack Lynch",
    intro: "The prefaces to the first and second editions provide contrasting accounts of the origin of the narrative. The first edition title page is dated 1765.",
    href: "https://jacklynch.net/Texts/otranto.html",
  },
  {
    title: "Gülün Adı (Il nome della rosa)",
    authors: "Umberto Eco",
    year: "1980",
    publication: "Can Yayınları — Turkish translation by Şadan Karadeniz, 62nd printing, January 2025",
    intro: "The cited introductory section, “Doğal olarak bir elyazması,” frames the narrative as a manuscript transmitted through successive intermediaries. The linked file is the publisher’s cited PDF, not a claim of full-text access.",
    href: "https://www.canyayinlari.com/Uploads/Docs/118830/9789750732737.pdf",
  },
  {
    title: "On Literature",
    authors: "Umberto Eco",
    year: "2004",
    publication: "Harcourt — English translation by Martin McLaughlin",
    intro: "The cited essay, “Intertextual Irony and Levels of Reading” (pp. 212–235), concerns intertextuality and different levels of literary reading.",
  },
  {
    title: "Grimm Legacies: The Magic Spell of the Grimms’ Folk and Fairy Tales",
    authors: "Jack Zipes",
    year: "2014",
    publication: "Princeton University Press",
    intro: "A study of the legacy and transmission of the Grimms’ folk and fairy tales, cited in the discussion of literary circulation.",
  },
  {
    title: "Le avventure di Pinocchio",
    authors: "Carlo Collodi",
    year: "1883",
    publication: "Felice Paggi",
    intro: "The original Italian work provides a reference point for examining the transmission and reception of Pinocchio across cultures.",
  },
  {
    title: "The Sarashina Diary: A Woman’s Life in Eleventh-Century Japan",
    authors: "Translated by Sonja Arntzen and Moriyuki Itō",
    year: "2014",
    publication: "Columbia University Press",
    intro: "This English translation of an eleventh-century Japanese diary is cited in the discussion of literary access and cultural transmission.",
  },
  {
    title: "The Book of Dede Korkut: A Turkish Epic",
    authors: "Translated and edited by Faruk Sümer, Ahmet E. Uysal, and Warren S. Walker",
    year: "1972",
    publication: "University of Texas Press",
    intro: "An English edition of the Turkish epic cited in the discussion of literary works and their circulation across languages.",
    href: "https://doi.org/10.7560/715011",
  },
  {
    title: "The Library",
    authors: "Apollodorus",
    year: "Ancient Greek text",
    publication: "Book 3, Section 10.1",
    intro: "The cited passage identifies the Pleiades and records their genealogy as daughters of Atlas and Pleione.",
    href: "https://www.theoi.com/Text/Apollodorus3.html",
  },
  {
    title: "De Astronomica",
    authors: "Hyginus",
    year: "Ancient text",
    publication: "Book 2, Chapter 21",
    intro: "The cited passage records traditions concerning the Seven Sisters, Orion, and explanations for the faint or missing seventh star.",
    href: "https://www.theoi.com/Text/HyginusAstronomica.html",
  },
  {
    title: "Fasti",
    authors: "Ovid",
    year: "Ancient Roman text",
    publication: "Book 4, lines 169–178",
    intro: "The cited lines relate traditions concerning Merope and Electra. The linked resource presents the relevant passage.",
    href: "https://open.online.uga.edu/gantzmythsources/chapter/p-215/",
  },
  {
    title: "First Knowledges Astronomy: Sky Country",
    authors: "Karlie Noon and Krystal De Napoli",
    year: "2022",
    publication: "Thames & Hudson Australia",
    intro: "A work on Indigenous Australian astronomical knowledge and the cultural significance of celestial stories, including the Pleiades and Orion.",
  },
  {
    title: "Songlines: Tracking the Seven Sisters",
    authors: "Margo Neale (editor)",
    year: "2017",
    publication: "National Museum of Australia Press",
    intro: "The book presents Seven Sisters traditions from Australia’s Western and Central Deserts and their connections to ancestral places and journeys across the landscape.",
    href: "https://www.nma.gov.au/about/publications/songlines",
  },
  {
    title: "Indian Legends of the Pacific Northwest",
    authors: "Ella E. Clark",
    year: "1953",
    publication: "University of California Press",
    intro: "The collection includes “The Seven Sisters of the Sky,” a Nez Perce story about a sister who falls in love with a mortal and conceals herself following his death.",
    href: "https://books.google.com/books/about/Indian_Legends_of_the_Pacific_Northwest.html?id=A_tRb9PAyJEC",
  },
];
