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
  // 2024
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
    award: 'First place, model-aware subtask',
  },
  // 2023
  {
    title: 'Scalar Anaphora: Annotating Degrees of Coreference in Text',
    url: 'https://aclanthology.org/2023.crac-main.4/',
    authors: ['Ye, B.', 'Tu, J.', 'Rim, K.', 'Pustejovsky, J.'],
    venue: 'CRAC 2023 (Workshop on Computational Models of Reference, Anaphora and Coreference)',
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
    venue: 'CogSci 2022 (Annual Meeting of the Cognitive Science Society, 44)',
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
    venue: 'NAACL-HLT 2021 Student Research Workshop',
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
    venue: 'NAACL-HLT 2021 System Demonstrations',
    year: 2021,
    award: 'Best Demo Award',
  },
  // 2020
  {
    title:
      'Identifying Clinically and Functionally Distinct Groups Among Healthy Controls and First Episode Psychosis Patients by Clustering on EEG Patterns',
    url: 'https://pdfs.semanticscholar.org/31c6/33d67d3d8d6d7f32e16659d515b28d9eca3f.pdf',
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
