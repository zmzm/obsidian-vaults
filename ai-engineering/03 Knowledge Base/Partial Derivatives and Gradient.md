---
cssclasses: [lab-lesson]
module: M0
---
[[Home|⌂ Главная]] · [[M0 - Foundations|M0]]

# M0.26 — Partial Derivatives & Gradient

## Несколько параметров

До сих пор модель имела один обучаемый вес. Добавим Bias (смещение).

```typescript
function predict(x: number, w: number, b: number) {
  return x * w + b;
}
```

Weight меняет наклон прямой, Bias сдвигает её независимо от входа. При x=2, w=1, b=1 и ожидаемом ответе 6 предсказание равно 3, ошибка −3, Loss=9.

```dataviewjs
await dv.view("04 Interactive Labs/widget", {mode: "partial-gradient"});
```

## Частные производные

$$
L(w,b)=(2w+b-6)^2
$$

Чтобы определить влияние каждого параметра, вычисляем производную по нему, считая остальные параметры константами. Такие производные называются partial derivatives и обозначаются ∂.

## Chain Rule для двух параметров

```mermaid
flowchart TD
 W["Weight = 1"] --> P["Prediction = 3"]
 B["Bias = 1"] --> P
 P --> E["Error = −3"]
 E --> L["Loss = 9"]
```

Общая часть цепочки: dL/de=2e=−6, de/dp=1. Для веса ∂p/∂w=2, для смещения ∂p/∂b=1.

$$
\frac{\partial L}{\partial w}=(-6)\cdot1\cdot2=-12
$$

$$
\frac{\partial L}{\partial b}=(-6)\cdot1\cdot1=-6
$$

Оба параметра нужно увеличивать небольшим шагом. При одинаковом learning rate изменение веса вдвое больше.

## Gradient

Собираем частные производные в вектор:

$$
\nabla L=[-12,-6]
$$

Символ ∇ называется nabla. Градиент задаёт направление наиболее быстрого локального увеличения дифференцируемой функции в евклидовом пространстве параметров. Gradient Descent движется в противоположную сторону. Полный градиент содержит по одному числу на обучаемый скалярный параметр.

Для нашего единственного примера любая комбинация 2w+b=6 даёт нулевой Loss. Это не означает, что все такие модели одинаково хороши на других данных.

## Обновляем параметры

```typescript
const x = 2;
const target = 6;
let w = 1;
let b = 1;
const learningRate = 0.1;
const prediction = x * w + b;
const error = prediction - target;
const dw = 2 * error * x;
const db = 2 * error;
w -= learningRate * dw;
b -= learningRate * db;
console.log(w, b); // 2.2, 1.6
```

Обе производные вычислены до обновления параметров, в одной исходной точке. Новое предсказание 6, Loss математически равен нулю (в JS возможна погрешность округления). Это простой пример с одним обучающим наблюдением, не гарантия сходимости за один шаг в общем случае.

> [!question] Самопроверка
> При x=2, target=6, w=2, b=1 и learning rate=0.1 вычисли prediction, error, loss, обе частные производные и новые параметры.

> [!success]- Ответ
> Prediction=5, error=−1, loss=1, dw=−4, db=−2. Новые w=2.4, b=1.2.

[[Chain Rule|← Предыдущий урок]] · [[M0 - Foundations|К оглавлению M0]]
