// Real excerpts from his public repositories (trimmed for length, comments shortened, ASCII only).
// The Run panels execute a line-for-line JavaScript port in the browser; the page says so.
import type { SnippetId } from "./data";

export type Snippet = { file: string; href: string; code: string; io: "redact" | "check" | "features" | "button" | "none" };

export const SNIPPETS: Record<SnippetId, Snippet> = {
  verbatim: {
    file: "shl-grammar-scoring/src/01_transcribe.py",
    href: "https://github.com/Techy-A/shl-grammar-scoring/blob/main/src/01_transcribe.py",
    io: "none",
    code: `MAX_CHUNK = 30 * SR   # Whisper's encoder sees at most 30 s of audio
MODEL = "openai/whisper-large-v3-turbo"

# Verbatim-style prompt: deliberately full of fillers, repetitions and grammar errors so
# Whisper keeps the speaker's mistakes instead of correcting them.
PROMPT = ("Umm, so I goes to the, uh, the market yesterday and, like, he don't have "
          "no apples. Hmm, I mean... I was, I was think that it are good.")`,
  },
  features: {
    file: "shl-grammar-scoring/src/02_text_features.py",
    href: "https://github.com/Techy-A/shl-grammar-scoring/blob/main/src/02_text_features.py",
    io: "features",
    code: `FILLERS = {"uh", "um", "umm", "uhm", "hmm", "mm", "er", "ah", "eh"}

def text_features(text, duration):
    words = re.findall(r"[a-z']+", text.lower())
    n = max(len(words), 1)
    sents = [s for s in re.split(r"[.?!]+", text) if s.strip()]
    return dict(
        words_per_sec=len(words) / duration,                       # speaking rate
        filler_rate=sum(w in FILLERS for w in words) / n,          # hesitation
        repeat_rate=sum(a == b for a, b in zip(words, words[1:])) / n,
        mattr=mattr(words),                                        # vocabulary richness
        mean_word_len=np.mean([len(w) for w in words]) if words else 0.0,
        mean_sent_len=n / max(len(sents), 1),
        comma_rate=text.count(",") / n,          # Whisper inserts commas at pauses
        ellipsis_rate=text.count("...") / n,     # trailing off / unclear speech
    )`,
  },
  rrf: {
    file: "collegebot-rag/rag.py",
    href: "https://github.com/Techy-A/collegebot-rag/blob/main/rag.py",
    io: "button",
    code: `RRF_K = 60  # standard RRF damping constant

def _rrf(ranked_lists: List[List[Document]]) -> List[Document]:
    """
    Reciprocal Rank Fusion: score each document by sum(1 / (K + rank)) across the
    ranked lists it appears in.  Rank-based, so it needs no score normalisation
    between two retrievers with incomparable scales (cosine vs BM25).
    """
    scores: Dict[str, float] = {}
    docs: Dict[str, Document] = {}
    for ranked in ranked_lists:
        for rank, doc in enumerate(ranked):
            key = doc.page_content[:160]
            docs[key] = doc
            scores[key] = scores.get(key, 0.0) + 1.0 / (RRF_K + rank + 1)
    return [docs[k] for k, _ in sorted(scores.items(), key=lambda kv: -kv[1])]`,
  },
  check: {
    file: "Reporter/backend/peoplepilot/assist/answer.py",
    href: "https://github.com/Techy-A/Reporter/blob/main/backend/peoplepilot/assist/answer.py",
    io: "check",
    code: `_NUM = re.compile(r"\\d+(?:\\.\\d+)?")

def check_answer(answer: str, cited_texts: list[str], extra_facts: str = "") -> str | None:
    """Return a cleaned answer, or None if it isn't grounded. Rules:
    - non-empty and not absurdly long;
    - every number in the answer appears in the cited clauses (or tool facts like leave balances);
    - PII patterns are redacted from the output (output DLP)."""
    answer = (answer or "").strip()
    if not answer or len(answer) > MAX_ANSWER_CHARS * 2:
        return None
    haystack = " ".join(cited_texts) + " " + extra_facts
    allowed = set(_NUM.findall(haystack))
    for n in _NUM.findall(answer):
        if n not in allowed and n.rstrip("0").rstrip(".") not in allowed:
            return None
    return redact(answer)[:MAX_ANSWER_CHARS]`,
  },
  redact: {
    file: "Reporter/backend/peoplepilot/security/redact.py",
    href: "https://github.com/Techy-A/Reporter/blob/main/backend/peoplepilot/security/redact.py",
    io: "redact",
    code: `_PATTERNS: list[tuple[re.Pattern[str], str]] = [
    (re.compile(r"[\\w.+-]+@[\\w-]+\\.[\\w.-]+"), "[EMAIL]"),
    (re.compile(r"\\b[A-Z]{5}[0-9]{4}[A-Z]\\b"), "[PAN]"),  # PAN is 10 chars
    (re.compile(r"\\b(?:UAN|uan)[\\s:#-]*\\d{12}\\b"), "[UAN]"),
    (re.compile(r"\\b\\d{4}[\\s-]?\\d{4}[\\s-]?\\d{4}\\b"), "[AADHAAR]"),
    (re.compile(r"\\b[A-Z]{4}0[A-Z0-9]{6}\\b"), "[IFSC]"),
    (re.compile(r"(?:\\+?91[\\s-]?)?\\b[6-9]\\d{4}[\\s-]?\\d{5}\\b"), "[PHONE]"),
    (re.compile(r"\\+\\d{1,3}[\\s-]?\\d{6,12}\\b"), "[PHONE]"),
    (re.compile(r"\\b\\d{9,18}\\b"), "[NUMBER]"),  # long numbers: bank accounts etc.
]

def redact(text: str) -> str:
    for pattern, repl in _PATTERNS:
        text = pattern.sub(repl, text)
    return text`,
  },
  bt: {
    file: "IMAGE-LLP-VISION/src/bradley_terry_mle.py",
    href: "https://github.com/Techy-A/IMAGE-LLP-VISION/blob/main/src/bradley_terry_mle.py",
    io: "button",
    code: `# Hunter (2004) MM update:  skill_i = (wins_i + beta) / sum_j [ n_ij / (skill_i + skill_j) ]
for iteration in range(self.max_iterations):
    old_skills = skills.copy()
    for image_id in image_ids_list:
        denominator = 0.0
        for opponent_id in image_ids_list:
            if opponent_id == image_id:
                continue
            n_comparisons = (
                comparisons.get((image_id, opponent_id), 0) +
                comparisons.get((opponent_id, image_id), 0)
            )
            if n_comparisons > 0:
                denominator += n_comparisons / (skills[image_id] + skills[opponent_id])
        numerator = wins.get(image_id, 0.0) + self.beta
        skills[image_id] = numerator / (denominator + self.beta)
    total_skill = sum(skills.values())
    for image_id in skills:
        skills[image_id] = (skills[image_id] / total_skill) * n_images
    max_change = max(abs(skills[i] - old_skills[i]) for i in image_ids_list)
    if max_change < self.tolerance:
        break`,
  },
  gates: {
    file: "Self-Pruning-Neural-Network.ipynb, PrunableLinear",
    href: "https://github.com/Techy-A/Self-Pruning-Neural-Network---Tredence-Analytics",
    io: "button",
    code: `class PrunableLinear(nn.Module):
    def forward(self, x):
        gates = torch.sigmoid(self.gate_scores)
        pruned_weights = self.weight * gates
        return F.linear(x, pruned_weights, self.bias)

    def get_sparsity_loss(self):
        # SUM, not mean: the per-gate gradient stays lambda * sigma'(s),
        # independent of layer size (mean would shrink it by 1 / 4,194,304 in fc1)
        gates = torch.sigmoid(self.gate_scores)
        return gates.sum()

# in SelfPruningNet
def calculate_sparsity(self, threshold=1e-2):
    total = pruned = 0
    for m in self.modules():
        if isinstance(m, PrunableLinear):
            g = m.get_gates()
            total += g.numel()
            pruned += (g < threshold).sum().item()
    return 100.0 * pruned / total if total else 0.0`,
  },
};
