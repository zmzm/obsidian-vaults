---
cssclasses: [lab-lesson]
module: M0
---
[[Home|⌂ Главная]] · [[M0 - Foundations|Модуль M0]]

# Precision & Recall

## 01 · Интуиция
Precision — какая доля возвращённых документов полезна? Recall — какую долю всех полезных документов мы нашли?

![[precision-recall.svg]]

$$Precision=\frac{TP}{TP+FP}$$
$$Recall=\frac{TP}{TP+FN}$$

TP — найденные полезные; FP — найденные лишние; FN — пропущенные полезные.

## 02 · Пример
Из 50 полезных документов найдено 15. Всего возвращено 20.
- Precision = 15/20 = 75%.
- Recall = 15/50 = 30%.

Если вернуть всю базу, recall = 100% при наличии релевантных документов, а precision равен доле полезных в базе. При фиксированном ранжировании увеличение K не снижает recall; precision может меняться в обе стороны.

## 03 · Инженерный компромисс
| Метрика | V1 | V2 |
|---|---:|---:|
| Precision | 90% | 60% |
| Recall | 40% | 90% |
| Контекст | 4k | 12k |

Это учебные данные. Для выбора нужны downstream task success, стоимость успешной задачи, время и повторные попытки.

> [!important] Component vs End-to-end
> Хороший retrieval не гарантирует хороший итоговый ответ агента.

## 04 · Практика


```dataviewjs
await dv.view("04 Interactive Labs/widget", {mode: "retrieval"});
```

[[Interactive Labs|Изменить Top-K и threshold]] — автономная версия в браузере.
> [!question] Recall
> Из 20 полезных документов найдено 8; всего возвращено 10. Какие метрики?

> [!success]- Ответ
> Precision 80%, recall 40%.

---
[[Retrieval and ranking|← Предыдущий урок]] · [[Softmax and probability|Следующий урок →]]
