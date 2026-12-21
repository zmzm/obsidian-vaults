# Precision and recall
TP = returned relevant documents. Precision = TP / returned. Recall = TP / all relevant.
Example: 15 relevant among 20 returned, 50 relevant total: precision 75%, recall 30%.
Returning all documents gives recall 100% (if relevant documents exist), precision equals prevalence. For a fixed ranking, increasing K cannot reduce recall; precision can rise or fall.
Component evaluation measures retrieval; end-to-end evaluation measures task success, cost per success, latency and retries. Example hypothetical V1 precision 90%, recall 40%, 4k tokens; V2 60%, 90%, 12k tokens. Insufficient evidence to choose without downstream evaluation.
[[Retrieval and ranking]] · [[Assessment]] · [[Interactive Labs]]
