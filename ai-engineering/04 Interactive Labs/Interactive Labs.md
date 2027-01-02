# Интерактивные лаборатории
[[Home|⌂ Главная]]

Для встроенных тренажёров установи Dataview и включи Settings → Dataview → Enable JavaScript Queries. Код локальный, без сети. Включай JS только для доверенного Vault. Используй Reading view.

## Векторы
```dataviewjs
await dv.view("04 Interactive Labs/widget", {mode:"vectors"});
```
## Retrieval
```dataviewjs
await dv.view("04 Interactive Labs/widget", {mode:"retrieval"});
```
## Softmax
```dataviewjs
await dv.view("04 Interactive Labs/widget", {mode:"softmax"});
```

## Sampling

```dataviewjs
await dv.view("04 Interactive Labs/widget", {mode: "sampling"});
```

## Log Probability

```dataviewjs
await dv.view("04 Interactive Labs/widget", {mode: "logprob"});
```

## Cross-Entropy

```dataviewjs
await dv.view("04 Interactive Labs/widget", {mode: "loss"});
```

## Perplexity

```dataviewjs
await dv.view("04 Interactive Labs/widget", {mode: "perplexity"});
```

Резервная версия labs.html содержит исходные три тренажёра. Новые доступны в Dataview. Все данные синтетические.

## Gradient Descent — поверхность ошибки

```dataviewjs
await dv.view("04 Interactive Labs/widget", {mode: "gradient"});
```

## Производная и касательная

```dataviewjs
await dv.view("04 Interactive Labs/widget", {mode: "derivative"});
```

## Learning Rate — цикл обучения

```dataviewjs
await dv.view("04 Interactive Labs/widget", {mode: "learning-rate"});
```

## Вычисление производной — секущая и касательная

```dataviewjs
await dv.view("04 Interactive Labs/widget", {mode: "derivative-rule"});
```

## Chain Rule — вычислительный граф

```dataviewjs
await dv.view("04 Interactive Labs/widget", {mode: "chain-rule"});
```

## Частные производные и градиент

```dataviewjs
await dv.view("04 Interactive Labs/widget", {mode: "partial-gradient"});
```

## Backpropagation

```dataviewjs
await dv.view("04 Interactive Labs/widget", {mode: "backprop"});
```
