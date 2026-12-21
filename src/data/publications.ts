// Publications for /pub/, grouped by `year` (newest first); order within a year is kept.
// Author strings are as published; 'Tu, J.' is bolded automatically.

export interface Publication {
  title: string;
  url: string;
  /** Authors in order. '...' marks elided authors; 'et al.' may end the list. */
  authors: string[];
  /** Indices (into `authors`) of equal-contribution authors. */
  equal?: number[];
  /** Venue as displayed, e.g. 'ACL 2024' or 'Findings of ACL 2023'. */
  venue: string;
  year: number;
  award?: string;
}

export const ME = 'Tu, J.';

export const publications: Publication[] = [
  // 2026
  {
    title: 'Not All Disneys Are the Same: Making Coreference Metonymy-Aware',
    url: 'https://aclanthology.org/2026.lrec-1.941/',
    authors: ['Ye, B.', 'Tu, J.', 'Pustejovsky, J.'],
    venue: 'LREC 2026',
    year: 2026,
  },
  {
    title: 'Proof of Time: A Benchmark for Evaluating Scientific Idea Judgments',
    url: 'https://arxiv.org/abs/2601.07606',
    authors: ['Ye, B.', 'Chen, S.', 'Tu, J.', 'Liu, C.', 'Xiong, Z.', 'Schmidgall, S.', 'Bitterman, D.S.'],
    venue: 'arXiv preprint',
    year: 2026,
  },
  // 2025
  {
    title: 'Enhanced Noun-Noun Compound Interpretation through Textual Enrichment',
    url: 'https://aclanthology.org/2025.emnlp-main.1315/',
    authors: ['Ye, B.', 'Tu, J.', 'Pustejovsky, J.'],
    venue: 'EMNLP 2025',
    year: 2025,
  },
  {
    title: 'Beyond Benchmarks: Building a Richer Cross-Document Event Coreference Dataset with Decontextualization',
    url: 'https://aclanthology.org/2025.naacl-long.178/',
    authors: ['Zhao, J.', 'Tu, J.', 'Ye, B.', 'Hu, X.', 'Xue, N.', 'Pustejovsky, J.'],
    venue: 'NAACL 2025',
    year: 2025,
  },
  {
    title: 'TRACE: Real-Time Multimodal Common Ground Tracking in Situated Collaborative Dialogues',
    url: 'https://aclanthology.org/2025.naacl-demo.5/',
    authors: ['VanderHoeven, H.', 'Bhalla, B.', '...', 'Tu, J.', 'et al.'],
    venue: 'NAACL 2025 System Demonstrations',
    year: 2025,
  },
  {
    title:
      'ProPara-CRTS: Canonical Referent Tracking for Reliable Evaluation of Entity State Tracking in Process Narratives',
    url: 'https://aclanthology.org/2025.iwcs-main.22/',
    authors: ['Ye, B.', 'Obiso, T.', 'Tu, J.', 'Pustejovsky, J.'],
    venue: 'IWCS 2025',
    year: 2025,
  },
  {
    title: 'Propositional Extraction from Collaborative Naturalistic Dialogues',
    url: 'https://jedm.educationaldatamining.org/index.php/JEDM/article/view/838',
    authors: ['Venkatesha, V.', 'Nath, A.', '...', 'Tu, J.', 'et al.'],
    venue: 'Journal of Educational Data Mining',
    year: 2025,
  },
  {
    title: 'Dense Paraphrasing for Improved Compositional Reasoning in NLP Tasks',
    url: 'https://scholarworks.brandeis.edu/view/pdfCoverPage?instCode=01BRAND_INST&filePid=13534081000001921&download=true',
    authors: ['Tu, J.'],
    venue: 'Ph.D. Dissertation, Brandeis University',
    year: 2025,
  },
  // 2024
  {
    title: 'Dense Paraphrasing for Multimodal Dialogue Interpretation',
    url: 'https://doi.org/10.3389/frai.2024.1479905',
    authors: ['Tu, J.', 'Rim, K.', 'Ye, B.', 'Lai, K.', 'Pustejovsky, J.'],
    venue: 'Frontiers in Artificial Intelligence',
    year: 2024,
  },
  {
    title: 'Media Attitude Detection via Framing Analysis with Events and their Relations',
    url: 'https://aclanthology.org/2024.emnlp-main.954/',
    authors: ['Zhao, J.', 'Tu, J.', 'Du, H.', 'Xue, N.'],
    venue: 'EMNLP 2024',
    year: 2024,
  },
  {
    title: 'Linguistically Conditioned Semantic Textual Similarity',
    url: 'https://aclanthology.org/2024.acl-long.64/',
    authors: ['Tu, J.', 'Xu, K.', 'Yue, L.', 'et al.'],
    venue: 'ACL 2024',
    year: 2024,
  },
  {
    title: 'Common Ground Tracking in Multimodal Dialogue',
    url: 'https://aclanthology.org/2024.lrec-main.318/',
    authors: ['Khebour, I.', 'Lai, K.', '...', 'Tu, J.', 'et al.'],
    venue: 'LREC-COLING 2024',
    year: 2024,
  },
  {
    title: 'GLAMR: Augmenting AMR with GL-VerbNet Event Structure',
    url: 'https://aclanthology.org/2024.lrec-main.685/',
    authors: ['Tu, J.', 'Obiso, T.', 'et al.'],
    venue: 'LREC-COLING 2024',
    year: 2024,
  },
  {
    title: 'HaRMoNEE at SemEval-2024 Task 6: Tuning-based Approaches to Hallucination Recognition',
    url: 'https://aclanthology.org/2024.semeval-1.191/',
    authors: ['Obiso, T.', 'Tu, J.', 'Pustejovsky, J.'],
    venue: 'SemEval 2024',
    year: 2024,
    award: 'First place (team), model-aware subtask',
  },
  {
    title: 'Propositional Extraction from Natural Speech in Small Group Collaborative Tasks',
    url: 'https://educationaldatamining.org/edm2024/proceedings/2024.EDM-long-papers.14/',
    authors: ['Venkatesha, V.', 'Nath, A.', '...', 'Tu, J.', 'et al.'],
    venue: 'EDM 2024',
    year: 2024,
    award: 'Best Student Paper',
  },
  // 2023
  {
    title: 'Scalar Anaphora: Annotating Degrees of Coreference in Text',
    url: 'https://aclanthology.org/2023.crac-main.4/',
    authors: ['Ye, B.', 'Tu, J.', 'Rim, K.', 'Pustejovsky, J.'],
    venue: 'CRAC Workshop at EMNLP 2023',
    year: 2023,
  },
  {
    title:
      'The Coreference under Transformation Labeling Dataset: Entity Tracking in Procedural Texts Using Event Models',
    url: 'https://aclanthology.org/2023.findings-acl.788/',
    authors: ['Rim, K.', 'Tu, J.', 'Ye, B.', 'Verhagen, M.', 'Holderness, E.', 'Pustejovsky, J.'],
    equal: [0, 1],
    venue: 'Findings of ACL 2023',
    year: 2023,
  },
  {
    title: 'Dense Paraphrasing for Textual Enrichment',
    url: 'https://aclanthology.org/2023.iwcs-1.4/',
    authors: ['Tu, J.', 'Rim, K.', 'Holderness, E.', 'Ye, B.', 'Pustejovsky, J.'],
    equal: [0, 1],
    venue: 'IWCS 2023',
    year: 2023,
  },
  // 2022
  {
    title: 'Competence-based Question Generation',
    url: 'https://aclanthology.org/2022.coling-1.131/',
    authors: ['Tu, J.', 'Rim, K.', 'Pustejovsky, J.'],
    venue: 'COLING 2022',
    year: 2022,
  },
  {
    title: 'Interpreting Logical Metonymy through Dense Paraphrasing',
    url: 'https://escholarship.org/uc/item/19k4w0c1#main',
    authors: ['Ye, B.', 'Tu, J.', 'Jezek, E.', 'Pustejovsky, J.'],
    equal: [0, 1],
    venue: 'CogSci 2022',
    year: 2022,
  },
  {
    title: 'Evaluating Retrieval for Multi-domain Scientific Publications',
    url: 'https://aclanthology.org/2022.lrec-1.487/',
    authors: ['Ide, N.', 'Suderman, K.', 'Tu, J.', 'et al.'],
    venue: 'LREC 2022',
    year: 2022,
  },
  {
    title: 'SemEval-2022 Task 9: R2VQ – Competence-based Multimodal Question Answering',
    url: 'https://aclanthology.org/2022.semeval-1.176.pdf',
    authors: [
      'Tu, J.',
      'Holderness, E.',
      'Maru, M.',
      'Conia, S.',
      'Rim, K.',
      'Lynch, K.',
      'Brutti, R.',
      'Navigli, R.',
      'Pustejovsky, J.',
    ],
    venue: 'SemEval 2022',
    year: 2022,
    award: 'Honorable Mention, Best Task',
  },
  // 2021
  {
    title: 'Exploration and Discovery of the COVID-19 Literature through Semantic Visualization',
    url: 'https://aclanthology.org/2021.naacl-srw.11v2.pdf',
    authors: ['Tu, J.', 'Verhagen, M.', 'Cochran, B.H.', 'Pustejovsky, J.'],
    venue: 'NAACL 2021 Student Research Workshop',
    year: 2021,
  },
  {
    title: 'TMR: Evaluating NER Recall on Tough Mentions',
    url: 'https://aclanthology.org/2021.eacl-srw.21.pdf',
    authors: ['Tu, J.', 'Lignos, C.'],
    venue: 'EACL 2021 Student Research Workshop',
    year: 2021,
  },
  {
    title: 'COVID-19 Literature Knowledge Graph Construction and Drug Repurposing Report Generation',
    url: 'https://aclanthology.org/2021.naacl-demos.8/',
    authors: ['Wang, Q.', 'Li, M.', 'Wang, X.', '...', 'Tu, J.', 'et al.'],
    venue: 'NAACL 2021 System Demonstrations',
    year: 2021,
    award: 'Best Demo Award',
  },
  // 2020
  {
    title:
      'Identifying Clinically and Functionally Distinct Groups Among Healthy Controls and First Episode Psychosis Patients by Clustering on EEG Patterns',
    url: 'https://doi.org/10.3389/fpsyt.2020.541659',
    authors: ['Qu, X.', 'Liukasemsarn, S.', 'Tu, J.', 'Higgins, A.', 'Hickey, T.', 'Hall, M.'],
    venue: 'Frontiers in Psychiatry',
    year: 2020,
  },
  {
    title: 'Reproducing Neural Ensemble Classifier for Semantic Relation Extraction in Scientific Papers',
    url: 'https://www.aclweb.org/anthology/2020.lrec-1.684.pdf',
    authors: ['Rim, K.', 'Tu, J.', 'Lynch, K.', 'Pustejovsky, J.'],
    venue: 'LREC 2020',
    year: 2020,
  },
];
