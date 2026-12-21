# Softmax and probability
Status: introduced, not assessed.
Logits are unnormalized scores. Softmax maps finite logits to positive probabilities summing to one.
$$p_i=\frac{e^{z_i}}{\sum_j e^{z_j}}$$
Stable implementation subtracts max logit before exponentiation. Temperature T > 0 scales logits by 1/T; higher T flattens distribution, lower T sharpens it. Not a truth or intelligence control.
Example logits [4,2,1,-1] for Warsaw, Krakow, Berlin, London are hypothetical.
## Resume exercise
Probabilities 70%, 20%, 10%. In 1000 independent samples from the same distribution, what counts do you expect? Must Warsaw always be chosen?
[[Interactive Labs]] · [[M0 - Foundations]]
