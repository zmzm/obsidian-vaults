# Norm and cosine similarity
$$\|a\|_2=\sqrt{\sum_i a_i^2}$$
$$\cos(a,b)=\frac{a\cdot b}{\|a\|_2\|b\|_2}$$
[3,4] has norm 5; [6,8] norm 10; dot=50; cosine=1. L2 normalization divides each coordinate by norm, yielding [0.6,0.8] for both. Zero vectors cannot be normalized.
```ts
const norm = (v:number[]) => Math.sqrt(v.reduce((s,x)=>s+x*x,0));
function normalize(v:number[]) {
  const n=norm(v);
  if (!n) throw Error("Zero vector");
  return v.map(x=>x/n);
}
```
For unit vectors dot equals cosine. Cosine is in [-1,1], not a probability of relevance. Metric choice depends on embedding model.
[[Vectors and dot product]] · [[Retrieval and ranking]] · [[Interactive Labs]]
