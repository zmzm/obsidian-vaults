# Retrieval and ranking
Exact search: embed query using compatible model, normalize, compute dot with each normalized document, rank descending, return up to K above threshold. Never sum coordinates independently.
```mermaid
flowchart TD
Q[Query] --> E[Embedding and normalization] --> D[Pairwise dot product] --> R[Ranking] --> K[Top K and threshold]
```
No universal threshold: tune on labeled queries. Lower threshold can admit useful and irrelevant documents; fixed K may still exclude useful results. Larger K increases context cost and may hurt downstream quality. Adaptive retrieval is a hypothesis, not a guarantee: expand only when evidence suggests insufficient context, test against fixed baseline.
[[Precision and recall]] · [[Norm and cosine similarity]]
