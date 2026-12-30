---
cssclasses: [lab-lesson]
module: M0
---
[[Home|⌂ Главная]] · [[M0 - Foundations|M0]]

# M0.25 — Chain Rule

## 1. Зачем ещё одно правило?

В предыдущем уроке мы нашли производную L(w)=(2w−6)², раскрыв скобки. Но глазами программиста эта функция — цепочка операций.

```typescript
function loss(w: number) {
  const prediction = 2 * w;
  const error = prediction - 6;
  return error ** 2;
}
```

Результат каждой операции становится входом следующей. При w=2 получаем:

```mermaid
flowchart TD
 W["Вес w = 2"] --> P["Prediction = 4"]
 P --> E["Error = −2"]
 E --> L["Loss = 4"]
```

Это Computational Graph — вычислительный граф. В сложной нейронной сети раскрывать все вложенные выражения вручную неудобно. Нам нужен способ вычислять общую производную из локальных производных.

## 2. Интуиция

```typescript
function first(x: number) { return x * 2; }
function second(y: number) { return y * 3; }
function combined(x: number) { return second(first(x)); }
```

Если увеличить x на единицу, first увеличится на 2, second — на 6. Общая производная равна 2×3=6. Скорости изменения последовательных операций перемножаются. Для нелинейных дифференцируемых функций правило тоже работает, но локальные производные зависят от текущих значений.

## 3. Математическая запись

Пусть y=g(x), z=f(y). Тогда:

$$
\frac{dz}{dx}=\frac{dz}{dy}\cdot\frac{dy}{dx}
$$

dy/dx показывает изменение y относительно x, dz/dy — изменение z относительно y, dz/dx — изменение конечного результата относительно первоначального входа. Это другая форма записи производной, которую мы уже изучили.

## 4. Применяем к модели

При w=2 прямой проход (Forward Pass) даёт p=4, e=−2, L=4.

| Операция | Локальная производная |
|---|---|
| p=2w | dp/dw=2 |
| e=p−6 | de/dp=1 |
| L=e² | dL/de=2e=−4 |

$$
\frac{dL}{dw}=\frac{dL}{de}\cdot\frac{de}{dp}\cdot\frac{dp}{dw}=(-4)\cdot1\cdot2=-8
$$

Получили тот же результат, что и при раскрытии скобок.

```dataviewjs
await dv.view("04 Interactive Labs/widget", {mode: "chain-rule"});
```

Меняй вес и наблюдай за прямым проходом и локальными производными. Производная квадрата зависит от текущей ошибки, остальные две постоянны.

## 5. TypeScript

```typescript
function lossAndGradient(w: number) {
  const p = 2 * w;
  const e = p - 6;
  const loss = e ** 2;
  const dLde = 2 * e;
  const dedp = 1;
  const dpdw = 2;
  const gradient = dLde * dedp * dpdw;
  return { loss, gradient };
}
console.log(lossAndGradient(2)); // { loss: 4, gradient: -8 }
```

Сначала вычисляем значения операций, затем производные. Это ручное применение Chain Rule к простой цепочке, а не полноценная реализация автоматического дифференцирования. Позже разберём Backpropagation для графов с несколькими параметрами.

> [!question] Самопроверка
> При w=4 вычисли prediction, error, loss, затем три локальные производные и их произведение. В какую сторону нужно изменить вес?

> [!success]- Ответ
> p=8, e=2, L=4. Локальные производные в обратном порядке: 4, 1, 2. Общая производная 8, вес нужно уменьшить небольшим шагом.

[[Calculating Derivatives|← Предыдущий урок]] · [[M0 - Foundations|К оглавлению M0]]

[[Partial Derivatives and Gradient|Следующий урок →]]
