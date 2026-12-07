export type ScholarlyArticleCategoryId = 'literature' | 'mythology' | 'reading' | 'critical-thinking';

export type ScholarlyArticle = {
  title: string;
  authors: string;
  year: string;
  publication: string;
  categoryId: ScholarlyArticleCategoryId;
  intro: string;
  href: string;
};

export const scholarlyArticleCategories: Array<{
  id: ScholarlyArticleCategoryId;
  label: string;
}> = [
  { id: 'literature', label: 'Literature and Cultural Transmission' },
  { id: 'mythology', label: 'Mythology, Cosmology, and Cultural Memory' },
  { id: 'reading', label: 'The Importance and Effects of Reading' },
  { id: 'critical-thinking', label: 'Critical Thinking' },
];

export const scholarlyArticlesContent = {
  metaDescription:
    'Discover selected academic research on world literature, mythology, cultural transmission, cultural memory, reading, and critical thinking.',
  intro:
    'Selected academic research exploring literature, history, cultural heritage, human knowledge, and the ideas that shape our understanding of the world.',
  topicsHeading: 'Topics',
  topicsLabel: 'Article topics',
  allTopicsLabel: 'All topics',
  emptyTopic: 'No articles are listed under this topic.',
  readLabel: 'Read the article',
};

export const scholarlyArticles: ScholarlyArticle[] = [
  {
    title: 'Engaging Newcomers with the Global Great Unread: Working Together to Expand the Canon',
    authors: 'Milan Terlunen',
    year: '2025',
    publication: 'Public Humanities / Cambridge University Press',
    categoryId: 'literature',
    intro:
      'Which works become classics, and which remain largely unread despite surviving in libraries and archives? This article considers the vast body of literature that falls outside the familiar canon and asks how new readers might help bring it into view. It treats literary discovery as a shared undertaking rather than the exclusive domain of established specialists. The result is a useful starting point for reconsidering whose knowledge shapes our reading lists.',
    href: 'https://www.cambridge.org/core/journals/public-humanities/article/engaging-newcomers-with-the-global-great-unread-working-together-to-expand-the-canon/2ED16C2C5E24391C8314974F0DD08A7C',
  },
  {
    title:
      'Agents of Circulation: Translating, Publishing, and Reading Turkish Literature in the Anglosphere',
    authors: 'Özlem Berk Albachten and Daniela La Penna',
    year: '2026',
    publication: 'Middle Eastern Literatures',
    categoryId: 'literature',
    intro:
      'A literary work does not cross a language barrier simply because someone translates it. Publishers, translators, reviewers, and readers all influence which books travel and how they are received. Focusing on Turkish literature in the English-speaking world, this study examines the people and institutions behind that circulation. It invites readers to look beyond individual books to the networks that make international literary recognition possible.',
    href: 'https://www.tandfonline.com/doi/full/10.1080/1475262X.2026.2680884',
  },
  {
    title: 'World Literature: What Gets Lost in Translation?',
    authors: 'Nicholas Harrison',
    year: '2014',
    publication: 'Journal of Commonwealth Literature',
    categoryId: 'literature',
    intro:
      'Translation opens a path to literature that many readers would otherwise never encounter, but every new language also changes the experience of a work. This article explores what may be lost when style, voice, and cultural meaning move across linguistic boundaries. Its questions complicate the idea that wider circulation always means fuller understanding. For anyone concerned with world literature, access and fidelity emerge as related but distinct goals.',
    href: 'https://journals.sagepub.com/doi/10.1177/0021989414535420',
  },
  {
    title: 'Reassembling Digital Archives—Strategies for Counter-Archiving',
    authors: 'Tobias Blanke',
    year: '2024',
    publication: 'Humanities and Social Sciences Communications',
    categoryId: 'literature',
    intro:
      'Digital archives can make cultural records easier to find while still leaving important histories out of sight. This study examines how archival collections can be reassembled and interpreted to challenge the assumptions built into conventional records. It raises questions about selection, classification, and the authority of the archive itself. Those questions matter whenever digital access is mistaken for a complete picture of the past.',
    href: 'https://www.nature.com/articles/s41599-024-02668-4',
  },
  {
    title: 'Why Are There Seven Sisters?',
    authors: 'Ray P. Norris and Barnaby R. M. Norris',
    year: '2021',
    publication: 'Advancing Cultural Astronomy',
    categoryId: 'mythology',
    intro:
      "Across widely separated cultures, stories about the Pleiades speak of seven sisters even though many observers distinguish only six bright stars. This study brings comparative mythology together with calculations of how the stars' apparent positions have changed over time. It explores the possibility that these traditions preserve an exceptionally ancient narrative. The hypothesis is provocative, but it remains a proposal rather than a demonstrated account of prehistoric storytelling.",
    href: 'https://arxiv.org/abs/2101.09170',
  },
  {
    title: 'A Large-Scale Study of World Myths',
    authors: 'Marc Thuillard, Jean-Loïc Le Quellec, Julien d’Huy, and Yuri Berezkin',
    year: '2018',
    publication: 'Trames',
    categoryId: 'mythology',
    intro:
      'Myths travel through languages, landscapes, and generations, acquiring new details while retaining recognizable patterns. This study approaches that complexity through a large-scale comparison of mythological motifs from different parts of the world. Instead of relying only on a handful of striking similarities, it asks what broader patterns can be detected across many traditions. The approach offers a way to examine cultural connections without assuming that resemblance alone proves a shared origin.',
    href: 'https://www.kirj.ee/public/trames_pdf/2018/issue_4/Trames-2018-4-407-424.pdf',
  },
  {
    title:
      'Creative Thought and the Divine Word: An Examination of the Mythological Expression of Cosmic Consciousness',
    authors: 'Merve Günaltay Başak and Aynur Koçak',
    year: '2026',
    publication: 'Religions',
    categoryId: 'mythology',
    intro:
      'How can a universe come into being through a thought, a word, or an act of naming? This comparative study follows such ideas across several mythological traditions and examines the role of consciousness and speech in creation narratives. The similarities are illuminating, but so are the differences in what each tradition understands by creation. The article provides a point of entry into the intellectual variety of mythic cosmologies.',
    href: 'https://www.mdpi.com/2077-1444/17/2/245',
  },
  {
    title: 'The Medieval Mappaemundi: Toward an Archaeology of Sacred Cartography',
    authors: 'Jon R. Stone',
    year: '1993',
    publication: 'Religion',
    categoryId: 'mythology',
    intro:
      'A medieval world map was not necessarily intended to provide the kind of geographic accuracy expected of a modern atlas. Its arrangement could also express sacred history, religious meaning, and an ordered vision of the cosmos. This article examines maps as cultural arguments about the shape and significance of the world. Looking at them this way reveals how cartography once joined geography with theology and collective memory.',
    href: 'https://www.sciencedirect.com/science/article/abs/pii/S0048721X83710195',
  },
  {
    title:
      'What “Counts” as Reliable Data? Nahua Science and the Tlapohualiztli (Reading) of Earth and Sky',
    authors: 'Kelly S. McDonough',
    year: '2026',
    publication: 'Tapuya',
    categoryId: 'mythology',
    intro:
      'What counts as evidence depends in part on how a community understands and observes the world. This article considers Nahua practices of reading signs in the earth and sky as part of an organized body of knowledge. It challenges the assumption that reliable observation must take the form of modern Western scientific categories. The result broadens the conversation about how societies record, interpret, and transmit knowledge.',
    href: 'https://www.tandfonline.com/doi/full/10.1080/25729861.2026.2651573',
  },
  {
    title: 'Observations of Red-Giant Variable Stars by Aboriginal Australians',
    authors: 'Duane W. Hamacher',
    year: '2018',
    publication: 'The Australian Journal of Anthropology',
    categoryId: 'mythology',
    intro:
      'Stars may seem fixed across a human lifetime, yet some change noticeably in brightness. This research investigates whether Aboriginal Australian traditions preserve observations of such variability in prominent red giant stars. It brings astronomical evidence into conversation with oral accounts and cultural interpretation. The case illustrates both the possibilities and the care required when studying scientific knowledge carried through storytelling.',
    href: 'https://minerva-access.unimelb.edu.au/server/api/core/bitstreams/f07595af-19f7-5977-b07f-df1f67a11b0d/content',
  },
  {
    title:
      'Cognitive Effects and Correlates of Reading Fiction: Two Preregistered Multilevel Meta-Analyses',
    authors: 'Lena Wimmer and colleagues',
    year: '2024',
    publication: 'Journal of Experimental Psychology: General',
    categoryId: 'reading',
    intro:
      'Does reading fiction change how people think, or do certain ways of thinking simply accompany a reading habit? Drawing on two preregistered meta-analyses, this study brings together evidence about fiction reading and cognitive or social-cognitive abilities. Its findings suggest generally small positive effects and associations rather than dramatic transformations. It offers a measured foundation for discussing what research can actually say about the benefits of fiction.',
    href: 'https://kar.kent.ac.uk/105137/',
  },
  {
    title: 'Reading for Pleasure and Attainment in Vocabulary and Mathematics',
    authors: 'Alice Sullivan and Matt Brown',
    year: '2015',
    publication: 'British Educational Research Journal',
    categoryId: 'reading',
    intro:
      'Reading for pleasure is often defended as an enriching habit, but its relationship to later learning can also be studied. This research uses longitudinal evidence to explore connections between recreational reading and subsequent performance in vocabulary and mathematics. By following development over time, it moves beyond a snapshot of who reads more. The findings invite discussion of literacy as part of a wider educational trajectory, without treating correlation as proof of causation.',
    href: 'https://doi.org/10.1002/berj.3180',
  },
  {
    title:
      'Shared Picture Book Reading Interventions for Child Language Development: A Systematic Review and Meta-Analysis',
    authors: 'Nicholas Dowdall and colleagues',
    year: '2020',
    publication: 'Child Development',
    categoryId: 'reading',
    intro:
      'Shared picture-book reading is a familiar part of early childhood, but how much difference do structured reading interventions make? This systematic review and meta-analysis brings together randomized trials examining language development. It looks beyond the appeal of the activity itself to evaluate measurable outcomes. The evidence is especially relevant to families, educators, and organizations designing accessible early-literacy programs.',
    href: 'https://academic.oup.com/chidev/article-abstract/91/2/e383/8258062',
  },
  {
    title: 'A Chapter a Day: Association of Book Reading with Longevity',
    authors: 'Avni Bavishi, Martin D. Slade, and Becca R. Levy',
    year: '2016',
    publication: 'Social Science & Medicine',
    categoryId: 'reading',
    intro:
      'Could a habit as ordinary as reading books be associated with longer life? This longitudinal observational study examines that question among older adults and reports an association between book reading and survival. The finding is intriguing because it places reading within a broader discussion of everyday habits and aging. It does not, however, establish that reading itself causes people to live longer.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5105607/',
  },
  {
    title: 'Reading Literary Fiction Improves Theory of Mind',
    authors: 'David Comer Kidd and Emanuele Castano',
    year: '2013',
    publication: 'Science',
    categoryId: 'reading',
    intro:
      'Can a brief encounter with literary fiction sharpen our ability to infer what other people think and feel? This influential experimental paper argues that it can, bringing literary form into the study of social cognition. The claim helped launch a wider debate about literature and empathy. It is best read alongside subsequent replication studies, which have not consistently reproduced the reported effect.',
    href: 'https://pubmed.ncbi.nlm.nih.gov/24091705/',
  },
  {
    title:
      'Does a Single Session of Reading Literary Fiction Prime Enhanced Mentalising Performance?',
    authors: 'Dalya Samur, Mattie Tops, and Sander L. Koole',
    year: '2018',
    publication: 'Cognition and Emotion',
    categoryId: 'reading',
    intro:
      "A compelling scientific claim becomes more useful when independent researchers try to reproduce it. This study revisits the proposal that a single session of literary-fiction reading can improve performance on tests of understanding others' mental states. Across several experiments, the researchers did not find the anticipated advantage. Its importance lies not in dismissing literature, but in showing why attractive explanations still require repeatable evidence.",
    href: 'https://www.tandfonline.com/doi/full/10.1080/02699931.2017.1279591',
  },
  {
    title:
      'Empathy and Perspective-Taking in Literary Fiction: A Systematic Review and Meta-Analysis of Psychological Evidence and Theoretical Insights',
    authors: 'Liu Chang',
    year: '2026',
    publication: 'Frontiers in Psychology',
    categoryId: 'reading',
    intro:
      'The relationship between literary fiction and empathy has attracted attention well beyond academic psychology. This systematic review and meta-analysis examines findings on empathy and perspective-taking while considering the theoretical explanations proposed for them. The reported evidence points to modest, context-dependent relationships rather than a universal effect. It provides a useful counterweight to simplified claims that reading any novel automatically makes us more empathetic.',
    href: 'https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2026.1865031/full',
  },
  {
    title: 'Strategies for Teaching Students to Think Critically: A Meta-Analysis',
    authors: 'P. C. Abrami, R. M. Bernard, E. Borokhovski, D. I. Waddington, C. A. Wade, and T. Persson',
    year: '2015',
    publication: 'Review of Educational Research',
    categoryId: 'critical-thinking',
    intro:
      'Can students be taught to think critically, and does the form of instruction make a difference? This meta-analysis brings together evidence from experimental and quasi-experimental studies of several teaching approaches. It reports positive average effects across the approaches, with particularly favorable outcomes associated with dialogue, authentic problems, and guidance. Its findings offer a useful starting point for designing educational experiences that cultivate reasoning rather than simply transmit information.',
    href: 'https://doi.org/10.3102/0034654314551063',
  },
  {
    title:
      'LLM Hallucination of Citations in Economics Persists With Web-Enabled Models',
    authors: 'Joy Buchanan, Stephen Hill, and Olga Shapoval',
    year: '2026',
    publication: 'Southern Economic Journal',
    categoryId: 'critical-thinking',
    intro:
      'A plausible-looking academic reference can be more difficult to recognize as unreliable than an obviously incorrect answer. This study examines fabricated citations in economics generated by large language models, including models with access to web search. It reports that citation hallucinations persist even with improvements in these capabilities. The findings underline why access to an AI-generated reference should not be confused with confirmation that the referenced work exists.',
    href: 'https://doi.org/10.1002/soej.70069',
  },
  {
    title:
      'Predicting Everyday Critical Thinking: A Review of Critical Thinking Assessments',
    authors: 'Heather A. Butler',
    year: '2024',
    publication: 'Journal of Intelligence',
    categoryId: 'critical-thinking',
    intro:
      "What does a critical thinking test actually tell us about a person's judgment outside the testing room? This review examines assessments that measure reasoning skills, intellectual dispositions, and responses to realistic decision-making scenarios. It distinguishes the ability to perform under specified conditions from the inclination to apply that ability in everyday life. The article is useful for understanding both the value and the limitations of measuring critical thinking.",
    href: 'https://doi.org/10.3390/jintelligence12020016',
  },
  {
    title:
      'Predicting Real-World Outcomes: Critical Thinking Ability Is a Better Predictor of Life Decisions Than Intelligence',
    authors: 'Heather A. Butler, Christopher Pentoney, and Mabelle P. Bong',
    year: '2017',
    publication: 'Thinking Skills and Creativity',
    categoryId: 'critical-thinking',
    intro:
      'Intelligence and critical thinking are closely related, but do they predict the same outcomes in ordinary life? This study compares intelligence scores and critical thinking performance with reported life events in areas such as education, health, finances, and relationships. Participants with stronger critical thinking scores reported fewer negative outcomes. The study identifies critical thinking as a stronger statistical predictor in this sample, without establishing that it directly causes better life outcomes.',
    href: 'https://doi.org/10.1016/j.tsc.2017.06.005',
  },
  {
    title:
      'Voice in the Classroom: How an Open Classroom Climate Fosters Political Engagement Among Adolescents',
    authors: 'David E. Campbell',
    year: '2008',
    publication: 'Political Behavior',
    categoryId: 'critical-thinking',
    intro:
      'An open classroom can provide students with an early opportunity to encounter disagreement and examine public questions. This study explores the relationship between classroom climate and political engagement among adolescents. It connects opportunities for discussion and the expression of differing views with civic knowledge and informed participation. Its subject is important for understanding how intellectual habits developed in education may contribute to democratic life.',
    href: 'https://doi.org/10.1007/s11109-008-9063-z',
  },
  {
    title: 'Shared Scientific Thinking in Everyday Parent-Child Activity',
    authors: 'K. Crowley, M. A. Callanan, J. L. Jipson, J. Galco, K. Topping, and J. Shrager',
    year: '2001',
    publication: 'Science Education',
    categoryId: 'critical-thinking',
    intro:
      "Scientific reasoning can begin in the course of an ordinary family outing. Observing interactions around children's museum exhibits, this study examines the ways parents help children investigate evidence and develop explanations. Children exploring with their parents engaged in more extensive examination and relevant comparisons than children exploring without parental involvement. The research illustrates how shared experiences can become opportunities to practice scientific thinking.",
    href: 'https://doi.org/10.1002/sce.1035',
  },
  {
    title:
      'Minority Dissent and Team Innovation: The Importance of Participation in Decision Making',
    authors: 'Carsten K. W. De Dreu and Michael A. West',
    year: '2001',
    publication: 'Journal of Applied Psychology',
    categoryId: 'critical-thinking',
    intro:
      'A disagreement within a team can open a path to innovation, but the surrounding conditions matter. This study examines minority dissent in working groups and the role of participation in collective decision-making. It reports that dissent was associated with greater innovation when team members also participated extensively in decisions. The findings draw attention to the organizational conditions under which questioning prevailing ideas can contribute to productive collaboration.',
    href: 'https://doi.org/10.1037/0021-9010.86.6.1191',
  },
  {
    title: 'An Integrated Critical Thinking Framework for the 21st Century',
    authors: 'Christopher P. Dwyer, Michael J. Hogan, and Ian Stewart',
    year: '2014',
    publication: 'Thinking Skills and Creativity',
    categoryId: 'critical-thinking',
    intro:
      'Critical thinking requires more than a collection of isolated reasoning techniques. This article presents an integrated framework connecting analysis, evaluation, and inference with knowledge, comprehension, memory, reflective judgment, and metacognitive regulation. It also distinguishes the possession of cognitive skills from the disposition to exercise them. The framework provides a useful way to understand the interdependence of the capacities that support informed judgment.',
    href: 'https://doi.org/10.1016/j.tsc.2013.12.004',
  },
  {
    title: 'A Logical Basis for Measuring Critical Thinking Skills',
    authors: 'Robert H. Ennis',
    year: '1985',
    publication: 'Educational Leadership',
    categoryId: 'critical-thinking',
    intro:
      'What should an individual be able to do when thinking critically? In this foundational article, Robert H. Ennis relates critical thinking to reflective and reasonable judgments about belief and action. His account connects the quality of reasoning with the decisions that reasoning is intended to support. It offers a conceptual foundation for discussions of how critical thinking skills can be identified and assessed.',
    href: 'https://files.ascd.org/staticfiles/ascd/pdf/journals/ed_lead/el_198510_ennis.pdf',
  },
  {
    title:
      'Critical Thinking: A Statement of Expert Consensus for Purposes of Educational Assessment and Instruction. Research Findings and Recommendations',
    authors: 'Peter A. Facione',
    year: '1990',
    publication: 'ERIC ED315423 (Research Report)',
    categoryId: 'critical-thinking',
    intro:
      'This research report, commonly known as the Delphi Report, presents the results of an expert consensus project on critical thinking. Its account distinguishes six central cognitive skills: interpretation, analysis, evaluation, inference, explanation, and self-regulation. The framework places particular emphasis on purposeful judgment and examination of the reasoning that supports it. It remains an important starting point for understanding the intellectual operations involved in critical thinking.',
    href: 'https://eric.ed.gov/?id=ED315423',
  },
  {
    title:
      'Is Deliberation an Antidote to Extreme Partisan Polarization? Reflections on ‘America in One Room’',
    authors: 'James S. Fishkin, Alice Siu, Larry Diamond, and Norman Bradburn',
    year: '2021',
    publication: 'American Political Science Review',
    categoryId: 'critical-thinking',
    intro:
      'Can people with sharply differing political views reconsider their positions through informed discussion? This study examines the America in One Room experiment, in which a diverse group of voters reviewed briefing materials, discussed competing arguments, and questioned experts. The researchers observed reductions in polarization on contentious policy questions and more favorable attitudes toward political opponents. The study offers a concrete example of what structured public deliberation can accomplish under particular conditions.',
    href: 'https://doi.org/10.1017/S0003055421000642',
  },
  {
    title:
      'Teaching Critical Thinking for Transfer Across Domains: Dispositions, Skills, Structure Training, and Metacognitive Monitoring',
    authors: 'Diane F. Halpern',
    year: '1998',
    publication: 'American Psychologist',
    categoryId: 'critical-thinking',
    intro:
      'Learning how to reason in one setting does not guarantee that the same skill will be used in another. This article proposes a four-component model that connects reasoning skills, intellectual dispositions, recognition of common problem structures, and metacognitive monitoring. Its focus is on the transfer of learning across different domains. It provides a framework for designing instruction that prepares learners to recognize and address unfamiliar problems.',
    href: 'https://doi.org/10.1037/0003-066X.53.4.449',
  },
  {
    title: 'Teaching Critical Thinking',
    authors: 'N. G. Holmes, C. E. Wieman, and D. A. Bonn',
    year: '2015',
    publication: 'Proceedings of the National Academy of Sciences',
    categoryId: 'critical-thinking',
    intro:
      'What happens when laboratory instruction asks students to evaluate their own results rather than merely follow experimental procedures? This study examines repeated cycles of evaluation, decision-making, and action in a university physics course. Students receiving this instruction became more likely to identify limitations and independently improve their experimental methods, with differences remaining evident in a later course. The findings show how laboratory practice can provide opportunities to develop independent scientific judgment.',
    href: 'https://doi.org/10.1073/pnas.1505329112',
  },
  {
    title: 'Does College Teach Critical Thinking? A Meta-Analysis',
    authors: 'Christopher R. Huber and Nathan R. Kuncel',
    year: '2016',
    publication: 'Review of Educational Research',
    categoryId: 'critical-thinking',
    intro:
      "Does the experience of attending college develop critical thinking? This meta-analysis examines changes in students' critical thinking abilities and dispositions across higher education. It identifies overall improvement while finding that programs explicitly emphasizing critical thinking did not consistently achieve greater long-term gains than ordinary college education. The results invite careful consideration of both general educational experience and specialized instruction.",
    href: 'https://doi.org/10.3102/0034654315605917',
  },
  {
    title: 'Preschoolers Mistrust Ignorant and Inaccurate Speakers',
    authors: 'Melissa A. Koenig and Paul L. Harris',
    year: '2005',
    publication: 'Child Development',
    categoryId: 'critical-thinking',
    intro:
      'Young children must learn not only what information to accept, but whom to trust as a source. In experiments involving familiar and unfamiliar objects, this study investigates how preschoolers respond to speakers with different records of accuracy. Four-year-olds showed a preference for information from previously reliable speakers under the experimental conditions. The research offers an early developmental perspective on evaluating the credibility of information.',
    href: 'https://doi.org/10.1111/j.1467-8624.2005.00849.x',
  },
  {
    title:
      'The Developmental Relation of Evidence-Based Argumentation and Scientific Experimentation Skills in Early Childhood: A 3-Year Longitudinal Study',
    authors: 'Özgün Köksal and Beate Sodian',
    year: '2026',
    publication: 'Child Development',
    categoryId: 'critical-thinking',
    intro:
      'How does the ability to assess evidence in early childhood relate to later scientific experimentation? This longitudinal study follows children from age four to seven and a half, examining their argumentation and experimentation skills. Earlier abilities to recognize contradictory evidence predicted aspects of later experimental reasoning, including subsequent improvement. The study helps clarify how related intellectual abilities may develop together during childhood.',
    href: 'https://doi.org/10.1093/chidev/aacag098',
  },
  {
    title: 'A Developmental Model of Critical Thinking',
    authors: 'Deanna Kuhn',
    year: '1999',
    publication: 'Educational Researcher',
    categoryId: 'critical-thinking',
    intro:
      "Thinking about our own thinking is itself a developmental achievement. Deanna Kuhn's model distinguishes metacognitive, metastrategic, and epistemological forms of knowing. These dimensions concern awareness of what we know, understanding of the reasoning strategies we use, and recognition of how knowledge claims can be justified. The article provides a theoretical foundation for studying critical thinking as an evolving intellectual capacity.",
    href: 'https://doi.org/10.3102/0013189X028002016',
  },
  {
    title: 'The Development of Epistemological Understanding',
    authors: 'Deanna Kuhn, Richard Cheney, and Michael Weinstock',
    year: '2000',
    publication: 'Cognitive Development',
    categoryId: 'critical-thinking',
    intro:
      'How do people come to understand that knowledge claims can be compared and evaluated? This study examines absolutist, multiplist, and evaluativist levels of epistemological understanding across groups of children, adolescents, and adults. It shows that levels of understanding may vary between domains and that age and educational experience alone do not ensure an evaluativist outlook. Its findings are relevant to education that aims to develop reasoned judgment rather than simple acceptance or rejection of claims.',
    href: 'https://doi.org/10.1016/S0885-2014(00)00030-7',
  },
  {
    title: 'Developmental Origins of Scientific Thinking',
    authors: 'Deanna Kuhn and Susan Pearsall',
    year: '2000',
    publication: 'Journal of Cognition and Development',
    categoryId: 'critical-thinking',
    intro:
      'A child may know what happened without understanding how the available evidence establishes that knowledge. This study investigates the development of that distinction in early childhood. It identifies substantial development between the ages of four and six in the ability to separate an event from the evidence supporting an explanation. The research connects the deliberate coordination of theory and evidence with the beginnings of scientific thinking.',
    href: 'https://doi.org/10.1207/S15327647JCD0101N_11',
  },
  {
    title: 'The Development of Argument Skills',
    authors: 'Deanna Kuhn and Wadiya Udell',
    year: '2003',
    publication: 'Child Development',
    categoryId: 'critical-thinking',
    intro:
      'Constructing an argument is different from testing it against an opposing view. This study examines adolescents who practice developing and evaluating arguments, comparing collaborative work with activities that also involve direct dialogue with opponents. Students participating in direct argumentative exchanges made greater progress in several aspects of argumentation. The findings highlight the potential educational value of carefully structured disagreement.',
    href: 'https://doi.org/10.1111/1467-8624.00605',
  },
  {
    title:
      'Understanding Critical Thinking in Generative Artificial Intelligence Use: Development, Validation, and Correlates of the Critical Thinking in AI Use Scale',
    authors: 'Gabriel R. Lau, Wei Yan Low, Louis Tay, Ysabel A. Guevarra, Dragan Gašević, and Andree Hartanto',
    year: '2026',
    publication: 'Computers in Human Behavior Reports',
    categoryId: 'critical-thinking',
    intro:
      'What does critical thinking look like when a person uses generative AI? Across six studies, this research develops and validates a measure of critical thinking in AI use and examines its relationship with verification practices. Higher scores were associated with more varied verification strategies, better judgments of AI-generated information, and greater reflection on responsible use. The measure offers a way to investigate how users actively evaluate information produced by AI.',
    href: 'https://doi.org/10.1016/j.chbr.2026.101103',
  },
  {
    title: 'Cognitive and Interpersonal Features of Intellectual Humility',
    authors: 'Mark R. Leary, Kate J. Diebels, Erin K. Davisson, and colleagues',
    year: '2017',
    publication: 'Personality and Social Psychology Bulletin',
    categoryId: 'critical-thinking',
    intro:
      "Recognizing that one's beliefs may be mistaken is an important part of examining those beliefs. This study investigates intellectual humility and its cognitive and interpersonal features. Individuals with higher levels of intellectual humility showed greater sensitivity to the strength of persuasive arguments. The research provides a perspective on how openness to correction can coexist with the formation of independent judgments.",
    href: 'https://doi.org/10.1177/0146167217697695',
  },
  {
    title:
      'The Impact of Generative AI on Critical Thinking: Self-Reported Reductions in Cognitive Effort and Confidence Effects From a Survey of Knowledge Workers',
    authors: 'Hao-Ping (Hank) Lee, Advait Sarkar, Lev Tankelevitch, and colleagues',
    year: '2025',
    publication: 'Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems',
    categoryId: 'critical-thinking',
    intro:
      "As generative AI becomes part of professional work, the kinds of reasoning people perform may change. Drawing on reports from knowledge workers, this study examines critical thinking activities during AI-assisted tasks. Greater confidence in AI was associated with less reported critical thinking, while greater confidence in one's own ability was associated with more. The self-reported nature of the evidence is important when interpreting what the findings imply about cognitive effort.",
    href: 'https://doi.org/10.1145/3706598.3713778',
  },
  {
    title:
      'The Personal Epistemology of Parents Predicts the Development of Scientific Reasoning in Children Aged 6–10 Years',
    authors: 'Christopher Osterhaus and Susanne Koerber',
    year: '2024',
    publication: 'Developmental Science',
    categoryId: 'critical-thinking',
    intro:
      "Children encounter ideas about knowledge and evidence within their family environment long before formal scientific instruction is complete. This longitudinal study examines parents' epistemological understanding in relation to children's scientific reasoning between kindergarten and elementary school. Parental understanding predicted later performance even after accounting for parental education and children's general cognitive abilities. The research points to an association between the intellectual environment at home and the development of scientific reasoning.",
    href: 'https://doi.org/10.1111/desc.13474',
  },
  {
    title:
      'Criterion Validity of Cognitive Reflection for Predicting Job Performance and Training Proficiency: A Meta-Analysis',
    authors: 'Inmaculada Otero, Jesús F. Salgado, and Silvia Moscoso',
    year: '2021',
    publication: 'Frontiers in Psychology',
    categoryId: 'critical-thinking',
    intro:
      'The ability to reconsider an immediate answer may have consequences beyond academic tests. This meta-analysis examines cognitive reflection in relation to job performance and training proficiency. It reports positive associations with both outcomes and an additional contribution to predicting job performance when cognitive reflection is considered alongside general cognitive ability. The findings help distinguish reflective judgment from other cognitive abilities in occupational settings.',
    href: 'https://doi.org/10.3389/fpsyg.2021.668592',
  },
  {
    title: 'Shifting Attention to Accuracy Can Reduce Misinformation Online',
    authors: 'Gordon Pennycook, Ziv Epstein, Mohsen Mosleh, Antonio A. Arechar, Dean Eckles, and David G. Rand',
    year: '2021',
    publication: 'Nature',
    categoryId: 'critical-thinking',
    intro:
      'People may share information without first considering whether it is accurate. This research investigates whether directing attention toward accuracy improves the quality of news people subsequently share. Survey experiments and a field experiment involving Twitter users provide evidence for the effect of such prompts. The study suggests that the circulation of misinformation can be influenced by the intellectual habits encouraged at the moment of sharing.',
    href: 'https://doi.org/10.1038/s41586-021-03344-2',
  },
  {
    title:
      'Lazy, Not Biased: Susceptibility to Partisan Fake News Is Better Explained by Lack of Reasoning Than by Motivated Reasoning',
    authors: 'Gordon Pennycook and David G. Rand',
    year: '2019',
    publication: 'Cognition',
    categoryId: 'critical-thinking',
    intro:
      'Why do people accept fabricated news that agrees with their political views? This study examines the relationship between cognitive reflection and the perceived accuracy of genuine and false headlines. Greater cognitive reflection was associated with better discrimination between genuine and fabricated news, including politically congenial misinformation. The research offers an important contribution to discussions of the role of reasoning in evaluating public information.',
    href: 'https://doi.org/10.1016/j.cognition.2018.06.011',
  },
  {
    title:
      'Learning to Improve: Using Writing to Increase Critical Thinking Performance in General Education Biology',
    authors: 'Ian J. Quitadamo and Martha J. Kurtz',
    year: '2007',
    publication: 'CBE—Life Sciences Education',
    categoryId: 'critical-thinking',
    intro:
      'Writing can require students to organize information, develop explanations, and justify their conclusions. This study compares writing-based laboratory assignments with conventional quiz-based laboratory instruction in university biology. Students engaged in writing demonstrated improvements in critical thinking performance, particularly in analysis and inference. The findings offer evidence for treating writing as an intellectual exercise within scientific education.',
    href: 'https://doi.org/10.1187/cbe.06-11-0203',
  },
  {
    title:
      'Critical Thinking Predicts Academic Performance Beyond General Cognitive Ability: Evidence from Adults and Children',
    authors: 'Xuezhu Ren, Yan Tong, Peng Peng, and Tengfei Wang',
    year: '2020',
    publication: 'Intelligence',
    categoryId: 'critical-thinking',
    intro:
      'Does critical thinking explain differences in academic performance beyond general cognitive ability? This study examines primary school and university students, considering critical thinking alongside measures of intelligence, working memory, and processing speed. It identifies a relationship with academic achievement that was not fully accounted for by general cognitive ability. The findings support examining critical thinking as a distinct contributor to learning outcomes.',
    href: 'https://doi.org/10.1016/j.intell.2020.101487',
  },
  {
    title:
      'Initial Evidence of Research Quality of Registered Reports Compared with the Standard Publishing Model',
    authors: 'Courtney K. Soderberg, Timothy M. Errington, Sarah R. Schiavone, and colleagues',
    year: '2021',
    publication: 'Nature Human Behaviour',
    categoryId: 'critical-thinking',
    intro:
      'The quality of scientific research depends partly on when and how its methods are evaluated. This study compares conventional publications with Registered Reports, which undergo peer review of research questions and methods before results are known. Registered Reports received higher assessments of methodological rigor, analytical rigor, and overall research quality. The comparison illustrates how critical evaluation can be incorporated into the institutional processes of scientific inquiry.',
    href: 'https://doi.org/10.1038/s41562-021-01142-4',
  },
  {
    title:
      'Understanding the Effects of AI-Assisted Critical Thinking on Human-AI Decision Making',
    authors: 'Harry Yizhou Tian, Hasan Amin, and Ming Yin',
    year: '2026',
    publication: 'Proceedings of the 2026 CHI Conference on Human Factors in Computing Systems',
    categoryId: 'critical-thinking',
    intro:
      'Can AI help people examine their own reasoning rather than perform that reasoning for them? This study evaluates an AI-assisted critical thinking framework intended to support independent decisions through reflection, consideration of opposing evidence, and evaluation of suggestions. Participants using the framework reported greater willingness to seek evidence challenging their existing knowledge than participants working without AI assistance. It explores an alternative way of designing AI-supported decision-making.',
    href: 'https://doi.org/10.1145/3772318.3790785',
  },
  {
    title:
      'Linking Critical Thinking Dispositions to Well-Being in Higher Education: A Cross-Sectional Study',
    authors: 'Olga Valentim, Raquel Simões de Almeida, Rita Marques, and colleagues',
    year: '2026',
    publication: 'Healthcare',
    categoryId: 'critical-thinking',
    intro:
      'Critical thinking may be related to aspects of well-being that extend beyond academic achievement. This cross-sectional study examines associations between critical thinking dispositions and psychological well-being among Portuguese higher education students. It reports positive relationships involving personal growth, purpose in life, and autonomy, among other dimensions. Because the study is cross-sectional, these relationships should not be interpreted as evidence that critical thinking dispositions directly cause improved well-being.',
    href: 'https://doi.org/10.3390/healthcare14040530',
  },
  {
    title: 'Identifying Obstacles to Transfer of Critical Thinking Skills',
    authors: 'Lara M. van Peppen, Tamara van Gog, Peter P. J. L. Verkoeijen, and Patricia A. Alexander',
    year: '2022',
    publication: 'Journal of Cognitive Psychology',
    categoryId: 'critical-thinking',
    intro:
      'Why can a student solve a familiar reasoning problem yet struggle with a new one requiring related principles? Across two experiments, this study examines obstacles to the transfer of critical thinking skills. Instruction and practice improved performance on familiar problems and new problems with similar underlying structures, while gains were smaller on less similar tasks. The findings help explain why acquiring a reasoning strategy and successfully applying it elsewhere are distinct achievements.',
    href: 'https://doi.org/10.1080/20445911.2021.1990302',
  },
  {
    title:
      'Lateral Reading on the Open Internet: A District-Wide Field Study in High School Government Classes',
    authors: 'Sam Wineburg, Joel Breakstone, Sarah McGrew, Mark D. Smith, and Teresa Ortega',
    year: '2022',
    publication: 'Journal of Educational Psychology',
    categoryId: 'critical-thinking',
    intro:
      'Evaluating a website need not begin and end with reading the website itself. This field study examines instruction in lateral reading, a strategy that involves consulting independent sources to investigate the credibility of online information. High school students who received this instruction improved their ability to evaluate digital sources. The research provides an example of how explicit verification practices can be developed within ordinary school curricula.',
    href: 'https://doi.org/10.1037/edu0000740',
  },
  {
    title:
      'Evidence for a Collective Intelligence Factor in the Performance of Human Groups',
    authors: 'Anita Williams Woolley, Christopher F. Chabris, Alex Pentland, Nada Hashmi, and Thomas W. Malone',
    year: '2010',
    publication: 'Science',
    categoryId: 'critical-thinking',
    intro:
      'A group made up of highly intelligent individuals does not necessarily perform better than every other group. This study examines collective intelligence across a range of tasks, comparing group performance with characteristics of its members and their interactions. Social sensitivity and the distribution of speaking opportunities were more closely associated with performance than average or maximum individual intelligence. The findings emphasize the importance of how people participate in collective reasoning.',
    href: 'https://doi.org/10.1126/science.1193147',
  },
];
