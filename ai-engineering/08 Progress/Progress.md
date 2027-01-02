# Progress
Updated 2026-12-26. Status is evidence-based, not percent complete.
| Topic | Status |
|---|---|
| Vectors | Understood at basic level |
| Dot product | Applied in guided calculation |
| L2 norm | Applied in guided calculation |
| Cosine similarity | Applied in guided calculation |
| Normalization | Reading; independent check pending |
| Retrieval ranking | Reading; correction pending recall |
| Precision/recall | Applied formulas; arithmetic correction |
| Logits, Softmax, Temperature | Understood in guided discussion |
| Sampling, Top-k, Top-p | Applied in guided scenarios |
| Numerical stability | Explained overflow and underflow independently |
| Log Probability | Correct qualitative comparison |
| NLL, Cross-Entropy, Perplexity | Correct qualitative reasoning; implementation and delayed recall pending |
M0 in progress; M1–M10 not started as formal modules. Review after 1, 7, 30 days; dates 2026-12-22, 2026-12-28, 2027-01-20 are suggested, not scheduled reminders.
26 декабря: пять блоков повторены, устная самопроверка пройдена. Закрепить связь dot product с углом и длиной, нормализацию, неизменность ранжирования при temperature и математическое обоснование численной стабильности. Практическая независимая валидация ещё не выполнена. Начат [[Gradient Descent]]; производные и обновление весов впереди. M0 не валидирован целиком.

M0.21: направление изменения веса определено правильно для двух примеров; M0.22 начат, проверка понимания производной впереди.

30 декабря: знак производной и направление изменения веса определены самостоятельно. Размер шага — новый материал M0.23, проверка впереди.

M0.23: компромисс скорости и стабильности объяснён самостоятельно; арифметика шага исправлена (2.08 вместо 2.8). M0.24 начат, самостоятельное дифференцирование ещё не проверено.

M0.24: самостоятельная производная 6x+5 и значение 17 при x=2 верны. M0.25 начат; проверка Chain Rule впереди.

M0.25: forward pass, произведение локальных производных и направление обновления верны. M0.26 начат.

M0.26: число компонентов градиента понято; вычисления частных производных и обновление из общего snapshot требуют закрепления. M0.27 начат.
