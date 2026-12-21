# Vectors and dot product
A vector is an ordered array of coordinates. Embedding dimensions generally encode distributed features, not individual named concepts. Equal sums do not imply equal direction: [1,0] and [0,1].
$$a\cdot b=\sum_i a_i b_i$$
Example [2,3,4] · [5,6,7] = 56. [2,1] · [4,2] = 10; doubling B yields 20 without changing direction.
```ts
function dot(a: number[], b: number[]): number {
  if (a.length !== b.length) throw Error("Dimension mismatch");
  return a.reduce((s,x,i)=>s+x*b[i],0);
}
```
![[vectors.svg]]
Next: [[Norm and cosine similarity]]. Applications: attention, retrieval.
