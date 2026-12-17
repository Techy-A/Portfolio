// Every fact on the site lives here, so copy and numbers are checked in one place.
// Sources: the current site, his CV (Aryan__Awasthi.pdf) and the project READMEs on GitHub.

import { asset } from "./paths";

export const LINKS = {
  email: "mailto:aryanawasthi017@gmail.com",
  emailText: "aryanawasthi017@gmail.com",
  github: "https://github.com/Techy-A",
  linkedin: "https://www.linkedin.com/in/aryan--awasthi",
  kaggle: "https://www.kaggle.com/aryanawasthiteykik",
  intuity: "https://huggingface.co/spaces/Teykik/intuity",
  collegebot: "https://collegebot-thapar.streamlit.app/",
  reporter: "https://github.com/Techy-A/Reporter",
  kaggleRepo: "https://github.com/Techy-A/Kaggle",
  resume: asset("/AryanAwasthi.pdf"),
};

export const MARQUEE = [
  "Hybrid RAG", "Reciprocal rank fusion", "Elo + Bradley-Terry", "Bootstrap 95% intervals",
  "<b>1,050</b> match-ups rated", "Whisper verbatim", "WavLM", "QLoRA on 8 GB",
  "INTUITY <b>r = 0.90</b>", "CollegeBot <b>88.6%</b> recall", "Reporter <b>81</b> tests", "PyTorch", "FAISS + BM25",
  "Kaggle: Enveda CASMI 2026",
];

export type Project = {
  id: string;
  name: string;
  repo?: string;
  href: string;
  live?: string;
  tags: string[];
  status?: string;
  oneLine: string;
  metric: { v: string; unit: string };
  problem: string;
  result: string;
  limit: string;
  pipe: string; // ASCII pipeline; **word** is bold
  video?: { src: string; caption: string; phone?: boolean };
  snippet?: SnippetId;
};

export type SnippetId = "features" | "rrf" | "check" | "redact" | "bt" | "gates" | "verbatim";

export const PROJECTS: Project[] = [
  {
    id: "intuity", name: "INTUITY", href: LINKS.intuity, live: LINKS.intuity, tags: ["live", "speech"],
    oneLine: "Speak for a minute and get a grammar score from 0 to 5, in seconds, on a CPU.",
    metric: { v: "0.55", unit: "RMSE vs human raters" },
    problem: "Rate spoken grammar from 0 to 5 the way a trained human rater would, in seconds on an ordinary CPU, when the competition model behind it needs hours on a GPU.",
    result: "Whisper with a verbatim prompt keeps the mistakes, WavLM-base-plus hears how it was said, and two ridge models are blended into a score with its rubric band. Cross-validated RMSE **0.55** and Pearson r **0.90** against human raters on 769 clips. The app adds a voice practice partner and a spoken-interview coach.",
    limit: "Trained on 769 everyday answers, so it is most reliable on 30 to 60 second spontaneous speech. The voice chat needs Chrome or Edge.",
    pipe: "microphone / upload, 16 kHz\n|\n+--> **Whisper**, verbatim --> 8 rates --> ridge (text) --+\n|                                                    |\n+--> **WavLM**, layers 4-9, 20 s windows --> ridge (audio) -+\n|\nv\n**non-negative blend** + score-0 gate\n|\nv\n0 to 5 + rubric band",
    snippet: "features",
  },
  {
    id: "collegebot", name: "CollegeBot", repo: "collegebot-rag", href: "https://github.com/Techy-A/collegebot-rag", live: LINKS.collegebot, tags: ["live", "retrieval", "evaluation"],
    oneLine: "Ask about Thapar Institute. Every answer cites its source, or says it does not know.",
    metric: { v: "88.6%", unit: "answer facts reach the context" },
    problem: "Answer questions about admissions, fees, hostels and placements only from source documents, cite the document and page, and decline when the answer is not there.",
    result: "Hybrid dense and BM25 retrieval raised facts reaching the context from **77.1% to 88.6%**, matching a cross-encoder reranker with no added latency. 2,210 chunks from 27 documents, 161 offline tests.",
    limit: "Refusal accuracy is 0.87 to 0.97 against a 0.95 target. Older documents sometimes outrank current ones, so per-document authority weighting is the next measured change.",
    pipe: "question + previous question\n|\n+--> **FAISS** (dense)  top 30 ---+\n|                             +--> **rank fusion** (RRF)\n+--> **BM25** (sparse)  top 30 ---+     top 8 passages\n|\nv\n**Qwen3.8-27B** on Groq\n|\nv\ncited answer  or  refusal",
    video: { src: "rrf", caption: "Reciprocal rank fusion as written in rag.py, k = 60. A passage both retrievers find outranks one that only either finds. Passage names are illustrative.", phone: true },
    snippet: "rrf",
  },
  {
    id: "reporter", name: "Reporter", repo: "Reporter", href: LINKS.reporter, tags: ["retrieval", "evaluation"], status: "In progress",
    oneLine: "A free, self-hosted HR assistant that answers from HR's own policies and never invents a number.",
    metric: { v: "81", unit: "backend tests" },
    problem: "A free, self-hosted HR assistant for Indian organisations: book candidate interviews over WhatsApp or Telegram, and answer employees' questions in English or Hinglish from HR's own policies.",
    result: "The safest step runs first. Sensitive topics such as POSH skip the AI and go to a person, HR's own FAQ answers come next, and leave balances come from code, never a model. Any AI answer must cite real policy sections, and every number in it must appear in the cited text. Tool-calling agent, MCP server, optional local model through Ollama, **81** backend tests.",
    limit: "Not yet run against a real AI model, Postgres or the live WhatsApp and Telegram APIs, and hosting is not built yet.",
    pipe: "employee question\n|\n+--> **sensitive topic?** --> right contact, no AI\n+--> **HR FAQ match?** ----> HR's answer, word for word\n+--> **leave balance?** ---> uploaded CSV, no model\n+--> **AI agent / retrieval**\n|        |  citations real? numbers in source?\n|        v\n|     cited answer\n+--> otherwise: quote the policy, or \"Ask HR\"",
    snippet: "check",
  },
  {
    id: "grammar", name: "Spoken grammar scoring", repo: "shl-grammar-scoring", href: "https://github.com/Techy-A/shl-grammar-scoring", tags: ["speech", "evaluation"],
    oneLine: "Three readings of each clip, blended: the research behind INTUITY.",
    metric: { v: "0.915", unit: "out-of-fold Pearson r" },
    problem: "Predict a 0 to 5 grammar score from 45 to 60 seconds of spontaneous speech, when speech recognisers correct the errors by default.",
    result: "Each clip is read three ways: verbatim transcripts into DeBERTa-v3-large, speech encoder embeddings, and an audio language model with an attention-pooling head, combined in a non-negative blend. Out-of-fold Pearson r of **0.915** and RMSE 0.500 on speaker-grouped folds.",
    limit: "Test clips run shorter than training clips, so every model had to be retrained on test-length crops to stay calibrated.",
    pipe: "audio clip\n|\n+--> **Whisper**, verbatim --> **DeBERTa-v3-large** ---------+\n+--> **WavLM**, WavLM-large, Whisper enc --> ridge, SVR -+\n+--> **Voxtral-Mini-3B** --> ridge, attention pool ------+\n|                                                    |\n+--> **WavLM gate** --> noise clips = 0                  v\n                                      **non-negative blend**\n                                                    |\n                       test bias removed, full clips stretched\n                                                    |\n                                                    v\n                                                 0 to 5",
    video: { src: "listen", caption: "The attention-pooling head in the main model. Every epoch it sees a fresh test-length prefix of each clip and learns which frames carry the grammar evidence. Frames and weights are illustrative.", phone: true },
    snippet: "verbatim",
  },
  {
    id: "arena", name: "Text-to-image arena", repo: "IMAGE-LLP-VISION", href: "https://github.com/Techy-A/IMAGE-LLP-VISION", tags: ["evaluation"],
    oneLine: "Fair rankings for text-to-image models: compare only images made from the same prompt.",
    metric: { v: "225", unit: "matches instead of 1,225" },
    problem: "Rank images from text-to-image models fairly, comparing each image only with images made from the same prompt.",
    result: "Round-robin within prompt groups cuts 50 images from 1,225 matches to 225. Five scorers judge each match and Elo and Bradley-Terry MLE rank the results. Runs locally on Apple Silicon or CUDA, at zero API cost.",
    limit: "Ratings are comparable within a prompt group, not across groups.",
    pipe: "prompt group --> images A B C D\n|\nround-robin pairs  (A,B) (A,C) ...\n|\n+------------------+-------------------+\n**PickScore  HPSv2  ImageReward  VQAScore  VLM judge**\n+------------------+-------------------+\n|\n**Elo** + **Bradley-Terry MLE** --> ranking",
    video: { src: "arena", caption: "Round-robin inside prompt groups cuts 1,225 matches to 225. Inside a group, Elo with K = 32 from 1500 updates after every match; the outcomes shown are illustrative.", phone: true },
    snippet: "bt",
  },
  {
    id: "lora", name: "Audio LLM grammar scorer", repo: "LORA_for_GPU", href: "https://github.com/Techy-A/LORA_for_GPU", tags: ["speech"],
    oneLine: "Voxtral-Mini-3B fine-tuned with QLoRA on a consumer 8 GB GPU, then honestly rejected by validation.",
    metric: { v: "8 GB", unit: "GPU, 4-bit NF4 + LoRA" },
    problem: "Fine-tune Voxtral-Mini-3B, an audio language model, to score spoken grammar on a consumer GPU. It was built as a candidate for the spoken grammar blend; validation rejected it, so the blend keeps frozen Voxtral features with an attention-pooling head.",
    result: "4-bit NF4 weights with LoRA adapters fit an **8 GB GPU**. Speaker-grouped 5-fold cross-validation keeps the out-of-fold predictions honest.",
    limit: "A full run takes about 3 to 5 hours, and the model trains on 30-second crops, so longer test clips are scored in windows.",
    pipe: "30 s audio crop + grammar rubric\n|\nv\n**Voxtral-Mini-3B**      4-bit NF4, audio encoder frozen\n+ **LoRA** adapters    r = 16, attention projections\n|\nv\nmiddle layer: mean of audio tokens + last position\n|\nv\n**linear head** --> grammar score 0 to 5",
    video: { src: "lora", caption: "LoRA adds a trainable rank-16 product B A to a frozen 4-bit weight matrix. For an example 3,072 x 3,072 projection that trains 1.04% of the weights.", phone: true },
  },
  {
    id: "prune", name: "Self-pruning network", repo: "Self-Pruning-Neural-Network", href: "https://github.com/Techy-A/Self-Pruning-Neural-Network---Tredence-Analytics", tags: ["evaluation"],
    oneLine: "A CIFAR-10 network that switches off its own useless weights while it trains.",
    metric: { v: "0.01", unit: "gate threshold, L1 penalty" },
    problem: "Prune a CIFAR-10 network while it trains, instead of in a separate step afterwards. Case study for the Tredence AI Engineering internship.",
    result: "Every weight in the classifier head has a sigmoid gate with an L1 penalty, so weights that do not help the loss are switched off. Three lambda values map the sparsity-accuracy trade-off.",
    limit: "Only the fully connected head is gated, and the convolutional layers are left unpruned to keep features stable.",
    pipe: "effective w = w  x  sigmoid(g)      g is learned\n|\nloss = cross-entropy + lambda x sum(gates)\n|\n[##.#..#.##...#.#..##.#...#..]  surviving weights\n|\nsparse classifier head",
    video: { src: "prune", caption: "The three lambda runs from the report. Each prunes the classifier head fully; a stronger penalty prunes sooner and costs accuracy. Per-gate timing is illustrative.", phone: true },
    snippet: "gates",
  },
];

export const ALSO = [
  { name: "Stock market direction", href: "https://github.com/Techy-A/Stock-Market-Prediction-Analysis", text: "Random Forest, XGBoost and BiLSTM on 50+ features with time-aware validation and a backtester." },
  { name: "Plato Sniper", href: "https://github.com/Amritesh-Bhardwaj/Poker", text: "A team poker engine that compares Monte Carlo equity with pot odds over 1,500+ trials per decision." },
  { name: "Kaggle competition work", href: LINKS.kaggleRepo, text: "Including Enveda CASMI 2026, where a spectrum-to-fingerprint model with fragmentation scoring took my own pipeline's public MRR@25 from 0.150 to 0.272." },
  { name: "OptiVector", href: "https://github.com/Techy-A/OptiVector", text: "Turns PNG and JPG raster images into clean, scalable vector paths." },
];

export const EXPERIENCE = {
  role: "AI Research Intern, Data and Model Evaluation",
  org: "Appy Pie (Pixazo)",
  where: "Noida",
  when: "Jun to Jul 2026",
  readout: [
    { n: 1050, comma: true, l: "match-ups rated across 15 models" },
    { n: 3, l: "broken scoring signals caught before launch" },
    { n: 22, l: "panels in the cost dashboard" },
    { n: 73, l: "catalog models audited" },
  ],
  ledger: [
    ["Model leaderboard", "Built a statistical evaluation system using **Elo, Bradley-Terry MLE and bootstrap confidence intervals**. It caught three broken scoring signals and a leaderboard discrepancy before launch."],
    ["Cost analytics", "Shipped a React dashboard with live per-model cost, an **Elo-per-dollar ranking** and a quality-versus-cost Pareto frontier. It became the team's reference for model purchasing."],
    ["API forensics", "Probed more than six production model endpoints and documented hidden behaviour, including a 14-image input limit, async submit-then-poll and field-name mismatches. The public API reference was corrected as a result."],
    ["Docs audit", "Audited the 73-model catalog, surfaced a rendering bug present on every model page and fixed pricing inconsistencies."],
    ["Process", "Replaced manual reporting with an automated cost-tracking pipeline covering 15+ models across 6 modalities."],
  ],
};

export const DECISIONS = [
  { q: "Dense, sparse or hybrid retrieval?", src: "CollegeBot", video: "retrieval", opts: [["Dense MMR, k = 6: 77.1%", 0], ["BM25 only, top 8: 80.0%", 0], ["Dense + cross-encoder reranker: 88.6%, about 2.0 s per query", 0], ["Hybrid dense + BM25 with RRF: 88.6%, no added latency", 1]], why: "Chose hybrid with reciprocal rank fusion. It ties the best reranker at 88.6% with no added latency, and stacking a reranker on top made it worse (85.7%). The corpus is full of proper nouns and exact amounts, where lexical matching beats a 384-dimension dense embedding." },
  { q: "How do you keep a grammar error in the transcript?", src: "Spoken grammar scoring", video: "verbatim", opts: [["Default Whisper transcripts", 0], ["Whisper prompted with a verbatim transcript full of fillers and mistakes", 1], ["Audio models that never see a transcript (WavLM, Voxtral)", 1]], why: "Kept both picks. The verbatim prompt keeps the speaker's errors in the text, and the audio models judge how it was said, which turned out to be the strongest signal of all." },
  { q: "Random folds or speaker-grouped folds?", src: "Spoken grammar scoring", video: "folds", opts: [["Random cross-validation folds", 0], ["Folds grouped by speaker", 1]], why: "Chose speaker-grouped. Clips come in speaker twins, so random folds let a model recognise the voice and report a score it cannot reproduce on new speakers." },
  { q: "L1 or L2 penalty on the pruning gates?", src: "Self-pruning network", video: "gates", opts: [["L2 penalty on gate values", 0], ["L1 penalty on gate values, weight decay removed from the gates", 1]], why: "Chose L1. The L2 gradient shrinks with the gate, so the push weakens exactly as a gate nears zero. Weight decay on the gates creates an equilibrium that stops them crossing the pruning threshold, so it is switched off for them." },
  { q: "Who grades the chatbot's answers?", src: "CollegeBot", video: "judge", opts: [["The same model that wrote the answer", 0], ["A stronger, separate judge (gpt-oss-120b), at temperature 0.0", 1]], why: "Chose the separate judge. A model grading its own output invites self-preference bias. Temperature is pinned at 0.0 because run-to-run spread (about 0.10) was larger than some of the improvements being measured." },
  { q: "A ready-made conversation chain, or a plain pipeline?", src: "CollegeBot", video: "chain", opts: [["LangChain ConversationalRetrievalChain", 0], ["Retrieve, build the prompt, stream", 1]], why: "Chose the plain pipeline. The chain makes two sequential model calls per follow-up on a rate-limited tier and does not stream cleanly. Prepending the previous question keeps follow-ups retrievable at no extra cost." },
];

export const SKILLS = [
  ["ML and GenAI", "PyTorch, TensorFlow and Keras, scikit-learn, XGBoost, Hugging Face, LangChain, RAG, QLoRA and PEFT"],
  ["Statistics", "Elo and Bradley-Terry ratings, hypothesis testing, bootstrap confidence intervals, time-series evaluation, F1, ROC-AUC, precision and recall"],
  ["Data and BI", "SQL, PostgreSQL, MongoDB, BigQuery, Power BI, pandas, NumPy, Excel and Google Sheets automation"],
  ["Engineering", "Python, C++, JavaScript, React, FastAPI, Flask, Django, Streamlit, Docker, Kubernetes, AWS, Git"],
];

export function bold(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}
