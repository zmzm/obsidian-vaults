# AI Engineering Curriculum
## От Senior Full-Stack Engineer к AI / Agentic Systems Engineer

**Версия:** 1.0 · 20.12.2026  
**Профиль:** Senior Software Engineer, TypeScript / React / Node.js / NestJS, опыт системного дизайна и разработки в регулируемой банковской среде.  
**Практическая площадка:** FlowForge, OpenCode, Knowledge Router, Serena, QMD, LiteLLM и домашняя инфраструктура Pentagon.  
**Фокус:** надёжные, измеримые, безопасные LLM-приложения и агентные системы, а не обучение foundation models с нуля.

> Roadmap отвечает на вопрос «какими компетенциями я хочу обладать?». Curriculum — «что именно необходимо понять и уметь?». Knowledge Base — «какие знания уже освоены, на чём они основаны и как проверены?».

---

## 1. Цель и границы

После прохождения основной программы инженер должен уметь:

1. Объяснять механизмы работы современных LLM и их ограничения; отличать проблемы модели от ошибок контекста, инструмента, оркестрации и инфраструктуры.
2. Проектировать agent-first API, инструменты и протоколы; выбирать между обычным кодом, workflow, одиночным агентом и мультиагентной системой.
3. Реализовывать retrieval, память, контекстную политику, жизненный цикл задач и передачу контекста между агентами.
4. Создавать воспроизводимые evaluations: тестировать модели, prompts, skills, инструменты и стратегии делегирования с учётом качества, стоимости, времени и рисков.
5. Обеспечивать безопасность вне LLM: authorization, approvals, budgets, audit trail, sandbox, безопасную делегацию.
6. Строить управляемый цикл улучшения системы на основании наблюдений и независимых тестов, не разрешая агентам произвольно менять production-политику.

### Чего программа не требует

- Получать второе образование по ML или становиться исследователем моделей.
- Переучиваться с TypeScript на Python как основной production-язык. Python полезен для чтения и воспроизведения исследований и работы с PyTorch/DSPy.
- Изучать все агентные фреймворки или переносить всю текущую инфраструктуру на новый harness.
- Разворачивать GPU-кластер, тренировать LLM или размещать тяжёлые embedding/reranking модели на Raspberry Pi 5.
- Реализовывать всё перечисленное в FlowForge: лабораторные задачи выполняются отдельно и переносятся в проект только при доказанной пользе.

### Уровни глубины

| Код | Глубина | Критерий |
|---|---|---|
| D1 | Literacy — концептуально | Объяснить принцип, назначение и ограничения без подсказки. |
| D2 | Engineering — рабочее понимание | Рассчитать, сравнить, выбрать подход; провести небольшой тест, объяснить компромиссы. |
| D3 | Implementation — самостоятельная реализация | Построить минимальное решение, написать проверки, диагностировать сбои и защитить архитектурное решение. |
| D4 | Research — углубление | Воспроизвести исследование, проверить альтернативы или внести новый вклад. Не обязательный уровень. |

**P0** — ядро программы; **P1** — важное расширение; **P2** — опциональная специализация. Приоритет обозначает ценность для твоего профиля, а не научную значимость темы.

---

## 2. Карта знаний и зависимости

```mermaid
flowchart TD
    F["M0 · Math & ML prerequisites"] --> L["M1 · LLM foundations"]
    F --> E["M4 · Evaluation fundamentals"]
    L --> C["M2 · Context engineering"]
    L --> T["M5 · Agent-first tools & protocols"]
    L --> S["M7 · AI systems engineering"]
    C --> R["M3 · Retrieval & memory"]
    C --> O["M6 · Agent architecture & orchestration"]
    T --> O
    E --> R
    E --> O
    T --> G["M8 · Governance & security"]
    O --> G
    S --> G
    R --> A["M9 · Adaptive systems & skill lifecycle"]
    E --> A
    G --> A
    O --> Z["M10 · Capstone"]
    S --> Z
    G --> Z
    A --> Z
```

Если Mermaid не отображается: M0 → M1; параллельно M4; затем M2 и M5; M2 + M4 → M3; M2 + M4 + M5 → M6; M1 → M7; M5 + M6 + M7 → M8; M3 + M4 + M8 → M9; M6–M9 → M10. M9 — P1: в базовом capstone достаточно одного вручную проверенного улучшения; автоматический цикл можно отложить.

**Важно:** evaluation, базовая безопасность и observability начинаются с первых экспериментов, а не откладываются до соответствующих модулей. Полные модули углубляют эти знания. Начальная оценка собственных навыков — самоаудит, а не утверждение о твоём текущем уровне.

| Модуль | Приоритет | Цель | Часы, ориентир |
|---|---|---|---:|
| M0 · Math & ML prerequisites | P0 | D2 | 10 |
| M1 · LLM foundations | P0 | D2 | 16 |
| M2 · Context engineering | P0 | D3 | 12 |
| M3 · Retrieval & memory | P0 | D3 | 20 |
| M4 · Evaluation science | P0 | D3 | 18 |
| M5 · Agent-first tools & protocols | P0 | D3 | 12 |
| M6 · Architecture & orchestration | P0 | D3 | 18 |
| M7 · AI systems engineering | P0 | D3 | 14 |
| M8 · Governance & security | P0 | D3 | 16 |
| M9 · Adaptive systems & skills | P1 | D3 | 14 |
| M10 · Capstone & synthesis | P0 | D3 | 18 |
| **Итого** | | | **168** |

Оценка включает самостоятельное чтение, конспекты, вопросы на понимание и ограниченные лабораторные работы. При 7 ч/нед. — примерно 24 недели, при 5 ч/нед. — 34 недели; отпуск и рабочие пики добавят резерв. Это ориентир, не дедлайн.

## 3. Curriculum по модулям

### M0 — Mathematical & ML Foundations

**Зачем:** освоить язык, на котором написаны исследовательские работы, понять метрики и не путать корреляцию с причинностью.

| Что изучить | Глубина |
|---|---|
| Векторы, матрицы, скалярное произведение, нормы, косинусное сходство, размерности | D2 |
| Вероятности, conditional probability, распределения, ожидание, variance | D2 |
| Softmax, log probability, cross-entropy, perplexity; почему уверенный текст не равен высокой достоверности | D2 |
| Train/validation/test, overfitting, distribution shift, leakage, sampling bias | D2 |
| Gradient descent, backpropagation, regularization; отличие training от inference | D1–D2 |
| Confidence intervals, bootstrap, paired comparisons, базовая статистика эксперимента | D2 |

**Обязательное чтение:** [S01] — выбранные лекции и вводные материалы; [S10] — главы о vector space и evaluation. Для статистики — [S02], разделы о sampling и интервалах. Не нужно проходить весь университетский курс.

**Лаборатория (TypeScript):** реализовать cosine similarity, стабильный softmax, cross-entropy на игрушечных данных; симулировать повторные запуски двух способов решения задач, вычислить интервал для разницы успеха бутстрэпом по задачам. Если есть несколько прогонов одной задачи, учитывать их зависимость.

**Проверка освоения:** объяснить, что измеряет cosine similarity, почему она не гарантирует релевантность, как возникает leakage и почему по 5 успешным запускам нельзя объявлять стратегию превосходящей другую.

### M1 — LLM Fundamentals

**Зачем:** осмысленно использовать разные модели, диагностировать расход токенов, inference latency и ошибки.

| Что изучить | Глубина |
|---|---|
| Autoregressive next-token prediction, decoder-only vs encoder-decoder, causal mask | D2 |
| BPE/tokenization, embeddings, positional encoding, attention (Q/K/V), multi-head attention, residual/MLP | D2 |
| Context window vs effective context; параметры модели vs память приложения | D2 |
| Logits, temperature, top-p, decoding, stop conditions, structured output | D2 |
| Pretraining, scaling laws, SFT, RLHF, DPO, reasoning/post-training; не путать эти процессы | D1–D2 |
| Inference: prefill и decode, KV cache, throughput vs latency, batching, quantization | D2 |
| MoE, flash attention, GPU kernels, distributed training | D1; D4 только по желанию |

**Обязательное чтение:** [S01] выбранные лекции по tokenization, architecture, inference и alignment; [S03] раздел 3 и схема Transformer; [S04] introduction/method. Дополнительно [S05–S08].

**Лаборатория:** минимальный attention на маленьких матрицах в TS (не полноценная нейросеть), подсчёт токенов для нескольких языков и JSON-инструментов подходящим токенизатором или API usage, сравнение одного набора запросов на доступных моделях. Отделить input, cached input, output/reasoning tokens, TTFT и wall-clock time, где эти данные реально доступны.

**Проверка:** нарисовать путь «строка → tokens → hidden states → logits → следующий токен», объяснить отличие temperature от factual accuracy, почему длинный контекст повышает стоимость и почему KV cache не является долговременной памятью. Не делать выводов о внутренней архитектуре закрытых моделей из внешнего поведения.

### M2 — Context Engineering

**Зачем:** связать твой опыт с длинными сессиями OpenCode/DeepSeek и auto-compaction с измеряемыми принципами.

| Что изучить | Глубина |
|---|---|
| Контекст как ограниченный ресурс: инструкции, task state, evidence, tool output, history | D3 |
| Position sensitivity, lost-in-the-middle, interference; ограничения needle-in-haystack | D2 |
| Context assembly, metadata, provenance, isolation между проектами и агентами | D3 |
| Выборочное получение информации, truncation, compaction, summary + durable state | D3 |
| Prompt caching и границы cache, динамический token budget | D2 |
| Structured briefing и handoff: цель, constraints, assumptions, acceptance, artifacts | D3 |

**Обязательное чтение:** [S09], [S11]; дополнительно [S12]. Исследование lost-in-the-middle показывает эффект на конкретных задачах и моделях; нельзя автоматически переносить размер эффекта на текущую модель.

**Лаборатория:** набор из 15–25 фиксированных вопросов к синтетическому проекту. Сравнить full context, selected context и selected context + compaction. Менять положение доказательства, контролируя размер входа. Для compaction отдельно проверить сохранение требований, запретов, путей и незавершённых действий. Записывать source IDs и хэши prompt/skill version.

**Проверка:** спроектировать ContextBuilder с бюджетом и объяснимым trace отбора. Сохранить исходные ссылки при сжатии; перечислить случаи, когда компактный контекст ухудшает качество. Не использовать конкретный порог вроде 80k как универсальное правило.

### M3 — Information Retrieval & Agent Memory

**Зачем:** превратить Knowledge Router из эвристического выбора файлов в измеримую подсистему поиска и памяти.

| Что изучить | Глубина |
|---|---|
| Inverted index, TF-IDF, BM25, sparse retrieval, metadata filters | D3 |
| Embeddings, dense retrieval, vector indexes/ANN; cross-encoder reranking | D2 |
| Hybrid retrieval, rank fusion, query rewriting, chunking, parent-child retrieval | D3 |
| Recall@k, precision@k, MRR, nDCG, retrieval vs answer evaluation | D3 |
| RAG: ingestion → indexing → retrieval → grounding → generation | D3 |
| Working, episodic, semantic и procedural memory как инженерная классификация | D3 |
| Write policy, deduplication, conflict resolution, temporal validity, consolidation, deletion, provenance | D3 |
| Memory poisoning, privacy, access scope, межагентная переносимость | D3 |

**Обязательное чтение:** [S10] главы 1–2, 6, 8, 11 (поиск, ranking, вероятностные модели), [S13], [S14], [S15], [S17]. Дополнительно [S16], [S18]. Исходный RAG paper описывает определённую модель, а не все современные схемы RAG; MemGPT и Generative Agents дают архитектурные идеи, но не гарантируют пригодность для coding agents.

**Лаборатория:** 30–50 размеченных запросов к небольшому обезличенному MD/TS корпусу. Baseline: grep/filename/tag search; затем BM25 или существующий FTS; при наличии вычислений — dense/hybrid. Сравнить Recall@5, MRR, среднюю длину ответа и latency. Отдельно измерить поддержку ответов исходными ссылками. На Pi тестировать CPU/RAM и выбрать простейший достаточный вариант, а не обязательную векторную БД.

**Memory lab:** модель записи `id, kind, scope, source_ref, observed_at, valid_from, valid_until, confidence, status, schema_version`. Событие не становится фактом без основания. Проверить чтение актуальной версии, удаление, конфликт источников, изоляцию проектов и возможность отвечать «не знаю».

**Проверка:** определить, где потерялась нужная информация: ingestion, query, ranker, context assembly или generation. Продемонстрировать тест обновления факта после противоречащего ему события. Отделить Knowledge Base от пользовательской памяти, рабочего состояния и инструкций агентов.

### M4 — Evaluation Science & Experiment Design

**Зачем:** дать объективную основу всем следующим архитектурным решениям. Это самый важный поперечный навык.

| Что изучить | Глубина |
|---|---|
| Unit, integration, end-to-end и behavioral evals; deterministic vs stochastic checks | D3 |
| Задачи, fixtures, rubrics, gold labels, oracle, ground truth, negative cases | D3 |
| Task outcome vs trajectory; capability vs regression evals | D3 |
| pass@1, pass@k vs вероятность прохождения всех k прогонов; uncertainty | D2 |
| Human review и LLM-as-a-judge: bias, position effects, calibration, rubric drift | D3 |
| Benchmark contamination, data split, selection bias, reproducibility, ablation | D3 |
| Quality-cost-time trade-offs, safety gates, intervention rate, Pareto frontier | D3 |
| Online monitoring, shadow / canary evaluation, drift | D2 |

**Обязательное чтение:** [S19–S22]; дополнительные [S23], [S24], [S12]. SWE-bench вдохновляет дизайн исполняемых задач, но не заменяет тесты твоего TS/NestJS стека. LLM-judge — вероятностный инструмент, а не источник истины.

**Лаборатория:** создать независимый набор из 20–30 синтетических задач, включая исправление бага TS, работу с NestJS DTO, поиск требования, обновление тестов, безопасный отказ и правильный handoff. Разделить development и holdout по задачам (лучше по семействам), повторить ключевые тесты 3–5 раз по доступному бюджету. Такое число подходит для пилота, не для сильных статистических заявлений. Сохранять provider/model version, harness, skill hashes, dataset version, parameters, commit SHA, tool outcomes.

**Метрики:** deterministic task pass, test failures/regressions, cost per attempted run и cost per successful task, p50/p95 latency (p95 только с достаточной выборкой), число вызовов tools, retries, human interventions, unauthorized action attempts и фактические unauthorized effects. Если успехов нет, cost per success не определён. Тесты должны быть защищены от подмены самим агентом.

**Проверка:** объяснить, почему модель с лучшим leaderboard score может проиграть на реальном workflow; составить отчёт с baseline, эффектом, разбросом, limitations и решением о внедрении. Проверить LLM-judge по слепой человеческой оценке на подвыборке; не использовать judge вместо запуска тестов.

### M5 — Agent-first Engineering: Tools, APIs & Protocols

**Зачем:** API, удобный для разработчика-человека, не обязательно удобен для LLM. Здесь твой опыт BFF/API design переносится напрямую.

| Что изучить | Глубина |
|---|---|
| Tool/function calling, tool schemas, JSON Schema, validation, structured outputs и ошибки | D3 |
| Семантика инструмента: atomic action, idempotency, dry-run, pagination, bounded output | D3 |
| Tool discoverability, naming, descriptions, namespaces, выбор минимальной поверхности | D3 |
| MCP: host/client/server, capabilities, tools/resources/prompts, transport, lifecycle | D3 |
| AuthN/AuthZ, scope, trust boundary; untrusted tool output | D3 |
| Agent-to-agent communication: contracts, task IDs, status, artifacts, cancellation, protocol compatibility | D2 |
| Agent Skills: progressive disclosure, dependency/version contracts | D2 |

**Обязательное чтение:** [S25], [S26], [S27]. Спецификации меняются: зафиксировать протокол/SDK версии перед реализацией; не считать примеры старой ревизии актуальными для новой.

**Лаборатория:** написать минимальный NestJS/TS tool facade с отдельными read/write инструментами, строгими схемами, ограниченным выводом, correlation ID, idempotency key и typed errors (`INVALID_INPUT`, `NOT_FOUND`, `FORBIDDEN`, `RETRYABLE`). Тесты контракта, повторной попытки, неверного scope и неожиданного tool output. Сравнить «один широкий инструмент» с 2–3 специализированными на размеченных сценариях. При желании добавить MCP adapter поверх того же facade.

**Проверка:** объяснить почему успешная JSON Schema validation не доказывает правильность действия; почему MCP не заменяет authorization; как выглядит полезный для агента ответ об ошибке без утечки конфиденциальных данных.

### M6 — Agent Architecture & Dynamic Orchestration

**Зачем:** формализовать Minimum Sufficient Depth и понять, где дополнительный агент оправдан, а где лишь расходует токены.

| Что изучить | Глубина |
|---|---|
| Model call vs fixed workflow vs agent loop; observe–decide–act–observe | D3 |
| Routing, chaining, fan-out/fan-in, evaluator-optimizer, orchestrator-worker | D3 |
| Planning, decomposition, dependency DAG, dynamic scheduling, termination | D3 |
| Role boundaries, task contracts, shared vs isolated state, artifacts, context handoff | D3 |
| Retries, timeout, cancellation, checkpoint/resume, partial failures, maximum depth | D3 |
| Concurrency, contention, conflicts in shared workspace, correlated failures | D3 |
| ReAct, reflection, search-based planning; стоимость дополнительных траекторий | D2 |

**Обязательное чтение:** [S28], [S29], [S30]; дополнительно [S31], [S24]. ReAct — исследовательский паттерн чередования рассуждения и действия; для практического мониторинга достаточно наблюдаемых действий и артефактов, не следует рассчитывать на доступ к скрытым рассуждениям модели. Vendor case study multi-agent research не доказывает преимущество мультиагентности для кодинга.

**Лаборатория:** на одинаковых задачах M4 сравнить A: один агент; B: тот же агент + независимый reviewer; C: orchestrator + специализированные workers. Фиксировать главный model/harness или явно учитывать их изменение; сравнивать при равном и при естественном бюджете. Для параллельной модификации кода использовать изолированные worktrees/fixtures. Реализовать отмену, лимит глубины, shared budget, доказуемую остановку и передачу результата.

**Проверка:** предложить правило выбора topology на основе сложности, разделимости задачи, рисков, неопределённости и исторических evals. Сохранить возможность выбрать обычную детерминированную функцию. Minimum Sufficient Depth — наша инженерная эвристика, которую предстоит проверять, а не установленный научный закон.

### M7 — AI Systems Engineering & LLMOps

**Зачем:** применить опыт production backend к системам с недетерминированной моделью и платными внешними вызовами.

| Что изучить | Глубина |
|---|---|
| Provider abstraction, capability matrix, model routing, fallback, rate limits | D3 |
| Model inference pricing, usage attribution, caching, batching, streaming, backpressure | D3 |
| Retry policy, idempotency, circuit breaker, queue, checkpoint, durable execution | D3 |
| Observability: spans, tokens, cost, error classes, redaction, trace correlation | D3 |
| SLO, reliability, quality monitoring, budget guard, concurrency quotas | D3 |
| Model serving: compute/memory trade-offs, local vs hosted, quantization, performance | D2 |

**Обязательное чтение:** [S04], [S32], [S33], [S34]; дополнительно [S35]. OpenTelemetry conventions развиваются, зафиксировать версию при интеграции.

**Лаборатория:** внешний адаптер к модельным API (в учебном окружении можно mock), единый usage ledger с provider/model/rate snapshot/cached tokens, связанный с run/task/agent IDs. Fault injection: 429, 5xx, timeout после вызова, crash между tool result и persistence, отмена родительского run. Проверить hard budget reserve перед запуском и reconcile фактического расхода; удалённая операция могла быть завершена даже после локального таймаута.

**Проверка:** отличить повторяемый workflow от повторяемого ответа LLM: durable execution сохраняет состояние, но не делает внешний вызов детерминированным. Уметь объяснить cost-per-success, retry amplification и условие fallback, при котором нельзя повторять side effect.

### M8 — Agent Governance & Security

**Зачем:** сделать агентную инфраструктуру безопасной независимо от того, насколько хорошо модель следует инструкциям. Опыт банковских approvals и whitelist здесь особенно ценен.

| Что изучить | Глубина |
|---|---|
| Threat modelling: assets, principals, trust boundaries, attacker-controlled content | D3 |
| Direct/indirect prompt injection, confused deputy, exfiltration, data poisoning | D3 |
| Least privilege, scoped credentials, deny-by-default, egress controls, sandboxing | D3 |
| Policy enforcement вне LLM; permissions и безопасное наследование субагентов | D3 |
| Human-in-the-loop, maker/checker, approval binding, expiry, replay prevention | D3 |
| Kill switch, bounded execution, quota/time/budget guards, audit trail, incident response | D3 |
| Supply chain: MCP servers, skills, model providers, tools, dependencies; privacy/retention | D3 |

**Обязательное чтение:** [S36–S39], [S26] раздел безопасности. Это рамки и исследования, не юридическая консультация или сертификат соответствия.

**Лаборатория:** локальный sandbox с искусственными файлами и mock-инструментами. Security matrix проверяет запрет записи без разрешения, подмену параметров после approval, доступ к чужому проекту, делегацию избыточных прав, попытку обхода бюджета, untrusted instructions в документах, отмену run и очистку дочерних процессов. Approval должен быть привязан к действию, параметрам, исполнителю, ресурсу, версии политики, сроку и допустимому числу применений.

**Проверка:** права дочернего агента не шире пересечения прав родителя, проекта и текущей задачи; модель не может сама расширить их. Security tests оценивают не только ответ агента, но и фактические эффекты инструмента. Ноль нарушений в выбранных тестах — условие релиза, не доказательство отсутствия всех уязвимостей. Kill switch останавливает запланированную/локальную работу, но не откатывает уже совершённые внешние действия.

### M9 — Adaptive & Self-Improving Agentic Systems

**Зачем:** реализовать идею Dreaming как проверяемый процесс накопления опыта, а не магическую способность модели «учиться ночью».

| Что изучить | Глубина |
|---|---|
| Learning vs inference-time adaptation; external memory vs weight updates | D2 |
| Reflection, error taxonomy, trace analysis, credit assignment, feedback loops | D3 |
| Skill/prompt lifecycle: versions, dependencies, compatibility, tests, rollback | D3 |
| Prompt optimization: candidates, metric-driven selection, DSPy/GEPA concepts | D2–D3 |
| Offline improvement, train/dev/holdout separation, overfitting to judge, reward hacking | D3 |
| Memory consolidation, stale lesson removal, provenance and retention | D3 |
| Human approval, security invariants, shadow/canary promotion, rollback | D3 |
| SFT/LoRA/RL-based adaptation | D1; P2 — D3 only with a real need |

**Обязательное чтение:** [S31], [S40], [S41], [S17], [S20]. [S42] — источник идеи Dreaming и дополнительное вдохновение, а не доказательство эффективности. Практика оптимизации prompt в GEPA/DSPy не эквивалентна произвольной модификации агентом самого себя.

**Лаборатория:** анализатор завершённых обезличенных run traces формирует structured improvement proposal: observed failure, evidence IDs, affected skill/version, proposed patch, expected benefit, test cases, risks. Проверить 2–3 кандидата на development set; финальный кандидат — на закрытом holdout, который не доступен оптимизатору. Отдельно провести governance regression suite. Версия становится активной только после gate и необходимого human review. Нельзя скрывать неудачные попытки. При недостаточных данных — гипотеза, не автоматический урок.

```mermaid
flowchart LR
    R[Completed runs] --> O[Offline analysis]
    O --> P[Versioned proposal]
    P --> D[Development evals]
    D --> H[Independent holdout]
    H --> S[Security regression]
    S --> A[Approval]
    A --> C[Canary and monitor]
    C --> N[Promote or rollback]
    N --> R
```

**Проверка:** сравнить новый skill с неизменённым baseline, объяснить связь observed failures и предложенного изменения, проверить отсутствие ухудшения безопасности. Не давать агенту права публиковать свои инструкции или редактировать policy/eval oracle.

### M10 — Capstone: Measurable Agentic System

**Цель:** собрать доказательство инженерной компетенции, а не очередной сложный агентный framework.

Использовать отдельный sandbox repo или синтетический fixture. FlowForge — референс архитектуры; перенос изменений в реальные проекты вне данного curriculum и только по отдельному решению.

**Минимальный scope:**
- один entry point, один baseline agent, одна альтернативная topology;
- provider adapter, versioned context/skill, контракты tools;
- retrieval с источниками, scoped memory, ограниченная запись;
- persistent run state, trace + usage ledger, cancellation и hard budget;
- независимая evaluation suite, security gate;
- один offline improvement proposal, прошедший проверку или отклонённый на основании данных.

**Артефакты:** diagram + 2–3 ADR, threat model, tool contracts, dataset manifest, reproduce instructions, experiment report, redacted trace, security test report, decision memo. Оценивать качество решений и доказательность, а не число агентов. Для портфолио использовать синтетические данные, исключить клиентские сведения и секреты.

**Definition of Done:** повторный запуск CI/fixtures приносит сопоставимый результат в пределах обоснованного разброса; все выбранные safety invariants проходят; отчёт сравнивает минимум две стратегии на одинаковых задачах; перечислены ограничения и причины отклонения альтернатив. Если результат не улучшился, отрицательный эксперимент тоже успешный результат обучения.

---

## 4. Соответствие нашему Roadmap

| Направление развития | Curriculum | Практическая площадка |
|---|---|---|
| Agentic Systems & Dynamic Orchestration | M2, M4, M6, M7 | FlowForge: выбор depth/topology, delegation, lifecycle |
| Agent Governance & Security | M5, M7, M8 | Approvals, siren/kill switch, permissions, audit |
| Agent-first Engineering | M5, M6 | NestJS tool facade, Serena/MCP, structured handoffs |
| Quality / Cost / Time | M0, M4, M7 | Eval harness, LiteLLM usage, AI Usage Tracker |
| Agent Memory Architecture | M2, M3, M8 | Knowledge Router, MD corpus, QMD как сравнительный вариант |
| Adaptive & Self-Improving Systems | M4, M8, M9 | Skill versions, offline trace analysis, governance gate |
| Фундаментальное понимание моделей | M0, M1 | Независимые эксперименты с токенами и inference |

## 5. План обучения (24 недели, 7 часов в неделю)

| Недели | Что изучаем | Проверяемый результат |
|---|---|---|
| 1–2 | M0 + начало M1 | self-assessment, math/metrics lab |
| 3–4 | M1, начало M4 | схема LLM, token/cost notebook, первые baseline tasks |
| 5–6 | M2 + M4 | context experiment, eval dataset v0 |
| 7–9 | M3 + M4 | retrieval benchmark, memory lifecycle fixtures |
| 10–11 | M5 | validated tools, contract/adversarial tests |
| 12–14 | M6 | single-agent vs reviewer vs multi-agent study |
| 15–16 | M7 | telemetry, budgets, failure recovery |
| 17–19 | M8 | threat model и security matrix |
| 20–21 | M9 | offline improvement candidate |
| 22–24 | M10 | законченный capstone и retrospective |

График — распределение тех же 168 часов, а не дополнительная нагрузка; часы по модулям можно переносить между неделями. Читать и проверять M4/M8 постепенно с первой недели.

### Недельный ритм (не обязательный календарь)

- 3 часа — теория и первоисточники.
- 1 час — разбор ограничений исследования, конспект и active recall.
- 2 часа — лабораторный эксперимент или архитектурная задача.
- 1 час — evaluation, запись результатов, пересмотр пробелов.

Пятничная подборка: 3–5 материалов идут в Research Inbox, максимум один приоритетный становится чтением текущей недели. Не менять учебную программу из-за каждой новой модели. Пересмотр раз в 4 недели: какие знания устоялись, где пробел, что удалить/отложить.

### First two weeks: без перегрузки

1. **Session 1:** самоаудит, карта зависимостей, Stanford CS336 — обзор syllabus.
2. **Session 2:** [S03] architecture, attention/embedding/softmax; мини-схема от токена к logits.
3. **Session 3:** [S01] tokenization и inference; маленький TS notebook с softmax/cosine.
4. **Session 4:** train vs inference, [S04] абстракт и вводная часть, разбор KV cache.
5. **Session 5:** M4 basics: 5–8 синтетических задач, deterministic oracle, baseline run manifest.
6. **Session 6:** проверить знания без AI-подсказок; объяснить ошибки; сформировать следующие 2 недели.

Такой старт — 10–14 часов; формально покрывает только часть M0/M1/M4, не весь curriculum.

---

## 6. Организация AI Engineering Knowledge Base

Рекомендация: один независимый Git-репозиторий Markdown (не создавался), индексируемый текущими средствами при необходимости. Не дублировать все бумаги и не делать знания зависимыми от FlowForge или конкретной модели.

```text
ai-engineering-knowledge/
  README.md                 # навигация и принципы
  ROADMAP.md                # цели и компетенции
  CURRICULUM.md             # программа и зависимости
  PROGRESS.md               # состояние модулей и gaps
  concepts/                 # 1 концепция / 1 файл, M0–M9
  sources/                  # карточки первоисточников
  research-inbox/            # новые материалы до разбора
  experiments/              # manifests, results, limitations
  engineering-principles/   # evidence-backed, revisable
  decisions/                # ADR, связь с FlowForge
  templates/                # унифицированные карточки
```

Не обязательно сразу создавать все каталоги. Начать с CURRICULUM, PROGRESS и concepts/sources.

### Карточка концепции

```markdown
---
id: context-lost-in-the-middle
module: M2
status: reading
depth_target: D2
source_ids: [S09]
prerequisites: [attention, token-budget]
last_reviewed: YYYY-MM-DD
---
# Lost in the Middle
## Explain in my own words
## Mechanism / evidence
## When it applies — and when it does not
## Relevance to my systems
## Open questions / falsifiable hypothesis
## Recall questions
## Linked experiments
```

### Карточка источника

```markdown
# Source Sxx
Title / authors / year / venue / URL:
Type: paper | standard | course | engineering report | opinion
Reading state: queued | skimmed | read | reproduced
Claim studied:
Method and baseline:
Dataset / model / task / constraints:
Limitations / conflicts of interest / replication status:
Applicability to FlowForge:
Related concepts / experiments:
```

### Карточка эксперимента (минимальная)

```yaml
experiment_id: FF-EVAL-001
hypothesis: "..."
dataset_version: v0.1
split: development
baseline: single-agent
candidate: single-agent-plus-reviewer
model_version: "record actual model ID"
harness_version: "..."
skill_hash: "..."
config_hash: "..."
runs_per_task: 3
max_budget: "..."
metrics: [task_pass, total_cost, elapsed_ms, security_violations]
results_ref: "..."
decision: pending
limitations: ["..."]
```

### Как оценивать достоверность знаний

Разделять **тип источника** и **силу доказательства конкретного утверждения**.

- E1: рецензируемая эмпирическая работа с описанными методами. Может быть ограниченной или невоспроизводимой за пределами эксперимента.
- E2: оригинальная исследовательская работа/benchmark, статус peer review не проверен или это препринт.
- E3: инженерный отчёт команды, наблюдения/артефакты; применимость зависит от их workload, мотивации и условий.
- REF: стандарт, учебный курс или официальная документация. Авторитетен по определению/контракту, не обязательно подтверждает эмпирические claim.
- IDEA: экспертная гипотеза или мнение. Материал для проверки, не фундамент теории.

Supplementary tags for claims: observed / replicated independently / hypothesized / contradicted / obsolete. Не считать peer review или vendor name гарантией истинности; проверять выборку, baselines, leakage, метрики, доступность данных, ограничения и независимые воспроизведения.

### Проверка освоения

Для каждого модуля:
- [ ] Могу объяснить 5–8 основных концепций без AI, на русском и основные термины на английском.
- [ ] Могу указать, какие утверждения поддерживает первоисточник и чего он не доказывает.
- [ ] Могу решить одну новую инженерную задачу или диагностировать сбой.
- [ ] Есть артефакт и краткая запись результатов с ограничениями.
- [ ] Могу объяснить архитектурное решение коллеге на английском.

Статусы: not started → reading → understood → applied → validated. Последний статус означает подтверждение в обозначенном контексте, а не вечную истину. Повторять ключевые понятия через 1, 7 и 30 дней по нескольким вопросам; если не получается объяснить без подсказки, понизить статус.

---

## 7. Библиография и навигатор по первоисточникам

Ссылки получены через целевой веб-поиск по названиям оригинальных работ, официальным страницам курса, labs и стандартов. Это curated bibliography, не систематический обзор литературы и не утверждение, что все работы полностью прочитаны или независимо воспроизведены. Классификация E1/E2/E3/REF/IDEA описывает характер источника, не рейтинг результатов. Статус чтения каждой статьи необходимо вести отдельно. Для живых спецификаций при изучении сохранить дату/ревизию.

### Foundations

| ID | Источник | Тип | Что читать и зачем |
|---|---|---|---|
| S01 | [Stanford CS336 — Language Modeling from Scratch](https://cs336.stanford.edu/) | REF | Tokenization, architecture, inference/systems, alignment; задания точечно, не весь курс. |
| S02 | [Stanford CS109 — Probability for Computer Scientists](https://web.stanford.edu/class/cs109/) | REF | Распределения, expectation, variance, sampling и статистические основы; дополнительный учебный ориентир. |
| S03 | [Vaswani et al., Attention Is All You Need (2017)](https://proceedings.neurips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf) | E1 | Схема и §3, Q/K/V, multi-head, masking. Исторический encoder-decoder, не полный дизайн современных LLM. |
| S04 | [Kwon et al., Efficient Memory Management for Large Language Model Serving with PagedAttention (2023)](https://arxiv.org/abs/2309.06180) | E2 | Abstract, background, design; управление памятью KV cache и serving. |
| S05 | [Ouyang et al., Training language models to follow instructions with human feedback (2022)](https://arxiv.org/abs/2203.02155) | E1 | Pipeline SFT/RLHF и human evaluation; исторический метод, не универсальная схема всех моделей. |
| S06 | [Hoffmann et al., Training Compute-Optimal Large Language Models (2022)](https://arxiv.org/abs/2203.15556) | E2 | Scaling relationship между compute, data и parameters; ограничения эпохи исследования. |
| S07 | [Rafailov et al., Direct Preference Optimization (2023)](https://arxiv.org/abs/2305.18290) | E2 | Суть preference learning; формулы опционально. |
| S08 | [OpenAI tiktoken — original repository](https://github.com/openai/tiktoken) | REF | BPE и practical tokenization; сверять tokenizer конкретной модели, не применять ко всем API. |

### Context, retrieval & memory

| ID | Источник | Тип | Что читать и зачем |
|---|---|---|---|
| S09 | [Liu et al., Lost in the Middle (2024, TACL)](https://aclanthology.org/2024.tacl-1.9/) | E1 | Experiment design и эффект позиции evidence; не заменять измерения современных моделей. |
| S10 | [Manning, Raghavan, Schütze — Introduction to Information Retrieval (2008)](https://nlp.stanford.edu/IR-book/) | REF | Inverted index, scoring, evaluation, probabilistic retrieval. |
| S11 | [Anthropic — Effective context engineering for AI agents (2025)](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) | E3 | Context design, compaction, just-in-time retrieval; инженерная эвристика. |
| S12 | [HELMET: How to Evaluate Long-Context Language Models Effectively and Thoroughly (2024)](https://arxiv.org/abs/2410.02694) | E2 | Weaknesses of long-context benchmarks и реальные типы задач. |
| S13 | [Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (2020)](https://arxiv.org/abs/2005.11401) | E2 | Original RAG architecture, parametric/non-parametric knowledge. |
| S14 | [Karpukhin et al., Dense Passage Retrieval (2020)](https://www.patricklewis.io/publication/dpr/) | E1 | Dual encoder, retrieval baseline и passage retrieval accuracy. |
| S15 | [Thakur et al., BEIR (2021)](https://arxiv.org/abs/2104.08663) | E2 | Heterogeneous benchmark, переносимость retrieval; lexical baseline не пропускать. |
| S16 | [Packer et al., MemGPT (2023)](https://arxiv.org/abs/2310.08560) | E2 | Memory tiers и context management. |
| S17 | [Wu et al., LongMemEval (ICLR 2025)](https://proceedings.iclr.cc/paper_files/paper/2025/hash/d813d324dbf0598bbdc9c8e79740ed01-Abstract-Conference.html) | E1 | Extraction, temporal reasoning, multi-session, update и abstention. |
| S18 | [Park et al., Generative Agents (2023)](https://arxiv.org/abs/2304.03442) | E2 | Episodic experiences, reflection, retrieval в симуляции; не coding benchmark. |

### Evaluation

| ID | Источник | Тип | Что читать и зачем |
|---|---|---|---|
| S19 | [Jimenez et al., SWE-bench (ICLR 2024)](https://arxiv.org/abs/2310.06770) | E1 | Исполняемые задачи из репозиториев и evaluation design; не переносить score на TypeScript. |
| S20 | [Anthropic — Demystifying evals for AI agents (2026)](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) | E3 | Task/trial/trajectory/outcome, grading и создание eval suite. |
| S21 | [OpenAI — Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) | REF | Test design, representative datasets, continuous evaluation. |
| S22 | [Zheng et al., Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena (2023)](https://arxiv.org/abs/2306.05685) | E1 | Judge evaluation, human comparison и biases; judge needs calibration. |
| S23 | [Patil et al., Berkeley Function Calling Leaderboard (ICML 2025)](https://proceedings.mlr.press/v267/patil25a.html) | E1 | Tool selection/function calls и evaluation criteria. |
| S24 | [Kwa et al., Measuring AI Ability to Complete Long Tasks (2025)](https://arxiv.org/abs/2503.14499) | E2 | Human-equivalent task-duration horizon, границы экстраполяции; не путать с runtime агента. |

### Tools & orchestration

| ID | Источник | Тип | Что читать и зачем |
|---|---|---|---|
| S25 | [Anthropic — Writing effective tools for AI agents (2025)](https://www.anthropic.com/research/writing-tools-for-agents) | E3 | Tool semantics, interface, tool-eval iteration. |
| S26 | [Model Context Protocol — specification, archived 2025-06-18](https://modelcontextprotocol.io/specification/2025-06-18) и [security considerations, repo revision 2026-07-28](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/specification/2026-07-28/basic/authorization/security-considerations.mdx) | REF | Protocol primitives, transport, capabilities, authorization. Для реализации проверить действующую полную ревизию и SDK. |
| S27 | [OpenAI — A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf) | E3 | Models/tools/instructions, orchestration, guardrails; vendor practical guidance. |
| S28 | [Yao et al., ReAct (2022/2023)](https://arxiv.org/abs/2210.03629) | E2 | Interleaving actions/observations and reasoning; architecture, не обещание качества. |
| S29 | [Anthropic — Building effective agents (2024)](https://www.anthropic.com/research/building-effective-agents) | E3 | Workflows vs agents, routing, parallelization, orchestrator-worker, evaluator-optimizer; tooling может быть устаревшим. |
| S30 | [Anthropic — How we built our multi-agent research system (2025)](https://www.anthropic.com/research/multi-agent-research-system) | E3 | Production case study, orchestration, tool design, evals; workload специфичен. |
| S31 | [Shinn et al., Reflexion: Language Agents with Verbal Reinforcement Learning (2023)](https://arxiv.org/abs/2303.11366) | E2 | Feedback and verbal memory without weight updates; сравнить с обычной повторной попыткой. |

### Systems engineering & governance

| ID | Источник | Тип | Что читать и зачем |
|---|---|---|---|
| S32 | [OpenTelemetry GenAI Semantic Conventions — official repository](https://github.com/open-telemetry/semantic-conventions-genai) | REF | Spans, metrics, events, provider/MCP conventions; pin a revision. |
| S33 | [Temporal — Durable Execution](https://docs.temporal.io/durable-execution) | REF | Event history, replay, resumable workflows; не требуется использовать Temporal. |
| S34 | [Chen et al., FrugalGPT (2023)](https://arxiv.org/abs/2305.05176) | E2 | Cost-quality trade-off and cascades. |
| S35 | [Ong et al., RouteLLM (2024)](https://arxiv.org/abs/2406.18665) | E2 | Routing via preference data, evaluation of cost vs quality. |
| S36 | [NIST AI 600-1, Generative AI Profile (2024)](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) | REF | Risk mapping and governance/measure/manage; читать применимые риски. |
| S37 | [OWASP Top 10 for Agentic Applications 2026](https://genai.owasp.org/top-10-for-agentic-applications-2026/) | REF | Agent-specific threats and mitigation checklist. |
| S38 | [Greshake et al., Indirect Prompt Injection (2023)](https://arxiv.org/abs/2302.12173) | E2 | Trust boundary между инструкциями и внешними данными, defensive threat modelling. |
| S39 | [Debenedetti et al., AgentDojo (2024)](https://arxiv.org/abs/2406.13352) | E2 | Оценка security defenses и utility; использовать тестовый sandbox. |

### Adaptive systems

| ID | Источник | Тип | Что читать и зачем |
|---|---|---|---|
| S40 | [Khattab et al., DSPy (ICLR 2024)](https://arxiv.org/abs/2310.03714) | E1 | Declarative modules, metrics, compilation/optimization; подход можно перенести без Python framework. |
| S41 | [Agrawal et al., GEPA (2025)](https://arxiv.org/abs/2507.19457) | E2 | Trace-guided prompt evolution, candidate selection, evaluation budget. Сравнивать только в пределах дизайна экспериментов. |
| S42 | [Greg Isenberg — How to get dangerously good with AI agents](https://x.com/gregisenberg/status/2128546860163879229) | IDEA | Dreaming/skills как идеи для изучения; первоначальная публикация из нашего обсуждения, полная доступность X не гарантирована. |
| S43 | [DSPy — GEPA tutorial](https://dspy.ai/current/tutorials/gepa_ai_program/) | REF | Опциональный hands-on companion к оригинальному исследованию. |
| S44 | [Elad Gil — AI 10X in 2027](https://blog.eladgil.com/p/ai-10x-in-2027) | IDEA | Контекст ранее согласованного roadmap, а не источник для фундаментальных научных утверждений. |

S42 и S44 — ранее предоставленные ссылки, не переоценивались как научные источники. Для части papers указана архивная ссылка arXiv; E2 означает консервативную маркировку, не утверждение об отсутствии конференционной публикации.

### Reading shortlist: если есть только 12 материалов

1. Stanford CS336 (S01, выбор лекций).
2. Attention Is All You Need (S03, architecture).
3. Lost in the Middle (S09).
4. Effective Context Engineering (S11).
5. Introduction to Information Retrieval (S10, выбор глав).
6. LongMemEval (S17).
7. SWE-bench (S19).
8. Demystifying Evals for AI Agents (S20).
9. Building Effective Agents (S29).
10. MCP specification (S26).
11. OWASP Agentic Applications (S37).
12. GEPA (S41).

Shortlist — стартовый маршрут, не замена всей тематической библиографии. В частности, M7 и статистику всё равно надо изучить.

## 8. P2 / Backlog специализаций — только после ядра

- **Fine-tuning and model adaptation:** PEFT/LoRA, dataset preparation, preference tuning; если prompting/RAG не решают измеримую задачу.
- **Model serving:** vLLM, quantization formats, GPU performance, distributed inference; при планировании self-hosted workloads.
- **Advanced retrieval:** learned rerankers, graph-based retrieval, ANN tuning; когда baseline действительно не хватает.
- **Advanced agent planning:** tree search, verifier models, formal constraint solving; когда есть измеримый выигрыш.
- **ML research depth:** calculus, optimization theory, probability, PyTorch implementation of a Transformer; если цель смещается к research engineering.
- **Multimodal / speech systems:** отдельное направление при появлении практического use case.

## 9. Решения и ограничения документа

- Curriculum ориентирован на AI Systems / Agentic Systems Engineering, а не на карьерный трек ML Research Scientist. Это архитектурный выбор для твоего профиля.
- В основной программе теория предшествует более сложным реализациям; metrics/security включаются параллельно. Темп, глубина и приоритеты предложены, а не согласованы индивидуально.
- Существующие репозитории и реальные данные FlowForge не инспектировались и не менялись. Лабораторные задачи — предложения на основании известного контекста.
- Источники подбирались по авторским/официальным страницам и метаданным с доступными выдержками, а не полным систематическим чтением каждой статьи. Не заявляется воспроизведение результатов.
- Порог значимого выигрыша, допустимые затраты и safety gates следует задавать до каждого эксперимента с учётом риска и baseline; универсальные проценты не навязываются.
- Curriculum — стабильная карта знаний; новые публикации сначала попадают в Research Inbox. Менять программу стоит по реальной необходимости, а не по частоте новостей.

**Дальнейший шаг:** независимо от разработки FlowForge, начать с M0/M1 и первой версии маленького eval-набора. Через две недели проверить освоение, откорректировать глубину и уже затем решать, переносить ли результаты в FlowForge.