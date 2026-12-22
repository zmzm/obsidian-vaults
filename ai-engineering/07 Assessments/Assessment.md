# Assessment — initial diagnostic
Qualitative, six oral scenarios; not a certification or code audit.
- Monitoring: identified hybrid deterministic/LLM approach, read-only tools and approval boundary.
- Restart crash: identified durable single-use approval and reconciliation; reviewed unknown outcomes and idempotency.
- Retrieval: identified lexical ambiguity and replay tests; reviewed ground truth and ranking.
- Context: identified context growth and lossy compaction; reviewed durable external state.
- LLM: understood training differences and variability intuitively; corrected temperature versus factual accuracy.
- Evaluation: identified cost and failure investigation; reviewed controlled repeated trials and independent criteria.
## M0 exercises
Dot product and norm computed correctly; cosine 1 for proportional vectors. Initially confused coordinate sum with pairwise similarity; corrected in lesson. Precision/recall formulas correctly applied on second exercise (15/50 and 15/20); arithmetic correction 75%, not 85%. Engineering trade-offs understood; independent implementation and delayed recall pending.

## 2026-12-22 — Probability & Loss
- Sampling: understood expected frequencies; corrected Berlin 10→100.
- Temperature: correctly identified concentration versus flattening.
- Softmax: correctly explained uniform probabilities for equal logits and max-shift overflow prevention.
- Top-p: after explanation correctly selected A/B at p=0.7; independently explained why k=1 defeats high temperature.
- Log Probability: identified underflow and correctly compared -15 versus -40.
- NLL/Cross-Entropy: understood zero loss at p=1 and penalty for a very unlikely target; correctly chose lower-loss model in guided example.
- Perplexity: correctly distinguished token prediction from coding-agent quality.
- No independent implementation or delayed recall yet. Review before Gradient Descent.
