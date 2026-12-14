# PROMPT ENGINEERING FOR GENERATIVE AI — 23CI72

## Examination Question Bank: Model Answers

**103 questions · Units I–V · Original marks and wording preserved**

These are study answers, not an official marking scheme. References use PDF page numbers (counting from the first page). Supplementary examples, corrected equations and reconstructed diagrams are identified where relevant. The original question bank contains repeated questions; they are retained.

## UNIT 3 — Prompt Engineering

## Q58. [4 Marks]

### Question

Differentiate between open-ended and closed-ended prompts in LLM applications.

### Answer

| Open-ended prompt | Closed-ended prompt |
|---|---|
| Allows diverse responses | Restricts acceptable response |
| Useful for ideas and creative writing | Useful for classification and facts |
| Harder to evaluate automatically | Easier to validate |
| “Suggest five startup ideas.” | “Classify as positive or negative only.” |

Choose based on whether creativity or predictable output is required.

**Reference:** Unit-3 PE.pdf, pp. 16–29; Prompt_Engineering U3.pdf, pp. 6–14 (comparison application).

---

## Q59. [4 Marks]

### Question

Describe the process of refining a prompt to improve the output quality in LLMs.

### Answer

Prompt refinement is iterative: (1) define the task and expected output; (2) write a baseline prompt; (3) test on representative examples; (4) inspect errors for ambiguity or missing context; (5) revise instructions, examples and constraints; (6) retest against desired quality. Example: change “Explain AI” to “Explain generative AI in four points for first-year students, with one example.” Keep improvements that work consistently, not just on one input.

**Reference:** Unit-3 PE.pdf, pp. 72–75; Prompt_Engineering U3.pdf, pp. 46–48.

---

## Q60. [4 Marks]

### Question

Explain the concept of "zero-shot learning" in LLMs.

### Answer

**Zero-shot prompting** asks a pretrained LLM to perform a task without including demonstrations in the prompt. The model uses knowledge acquired during training and task instructions. Example: “Classify the review as positive or negative: The food was excellent.” Output: Positive. It is simple and token-efficient, but may be unreliable for unfamiliar or highly specific tasks compared with well-selected few-shot examples. Model weights are not updated.

**Reference:** Unit-3 PE.pdf, pp. 21–25, 34; Prompt_Engineering U3.pdf, pp. 18–20.

---

## Q61. [6 Marks]

### Question

Discuss different types of prompts and state their purpose. Provide specific examples and use cases of prompt engineering.

### Answer

**Types of prompts:** zero-shot (direct instruction, e.g., translate a sentence); one-shot (one example of desired output); few-shot (several labeled examples for classification); role prompting (“Act as a tutor” to adapt style); chain-of-thought (request stepwise solution to arithmetic); structured-output (require a JSON schema for extraction); prompt chaining (separate steps for summarizing and extracting tasks). Purpose: control task, format, style or reasoning. Select the technique based on complexity and output reliability requirements.

**Reference:** Unit-3 PE.pdf, pp. 21–29, 34–36; Prompt_Engineering U3.pdf, pp. 18–28.

---

## Q62. [6 Marks]

### Question

Illustrate with an example the nuances of prompting LLMs for optimal and precise outputs.

### Answer

Effective prompts account for **role, task, context, examples, format and constraints**. Vague prompt: “Explain networks.” Improved: “Act as a computer networks tutor. Explain TCP vs UDP to second-year students in a four-row comparison table with one use case for each. Avoid implementation details.” Explicit context fixes audience; comparison sets scope; table ensures format; constraints control length. Test output for correctness and relevance, refine unclear instructions and provide examples if needed. Clear prompts reduce ambiguity but do not guarantee correctness.

**Reference:** Unit-3 PE.pdf, pp. 18–20, 47–54, 72–74; Prompt_Engineering U3.pdf, pp. 8–15.

---

## Q63. [6 Marks]

### Question

With an example explain the process of crafting the prompts for content creation.

### Answer

**Content creation:** identify objective, audience, subject, tone and channel; provide verified background; specify length and format; include style example if useful; test and refine. Example prompt: “Act as a college newsletter editor. Write a 100-word formal announcement for a coding workshop on 20 January at 10 a.m. in Lab 2. Include title, eligibility and registration instruction. Use only supplied details; mark missing information as unspecified.” Review for facts, clarity and tone. Add missing registration details only when verified.

**Reference:** Unit-3 PE.pdf, pp. 27–29, 47–54, 72–74; Prompt_Engineering U3.pdf, pp. 46–50.

---

## Q64. [6 Marks]

### Question

With an example explain the process of crafting the prompts for customer support.

### Answer

**Customer support:** identify customer issue, supply approved policies, set polite role/tone, require clear steps, protect personal data and specify escalation. Example: “Act as a support agent. Customer received a damaged item. Policy: damaged items can be reported within 7 days. Respond in 80 words, apologize, request order reference and direct them to secure support for verification. Do not promise refunds outside policy; escalate exceptions.” Test against policy and refine for accuracy and empathy. Ground answers in current verified policies rather than invented details.

**Reference:** Unit-3 PE.pdf, pp. 27–29, 47–54, 72–74; Prompt_Engineering U3.pdf, pp. 46–50.

---

## Q65. [6 Marks]

### Question

Explain the key strategies for writing good prompts in prompt engineering. List the various types of prompts with examples.

### Answer

Strategies: give clear direction and task; provide relevant context/role; show examples; set constraints and output format; split complex tasks; evaluate and iterate. Types with examples: **zero-shot:** “Summarize in two sentences”; **one-shot:** “good→positive; classify excellent”; **few-shot:** several labeled reviews; **role:** “Act as an SQL tutor”; **CoT:** “Solve and show essential steps”; **structured output:** “Return name and date as JSON.” Strong prompts are specific, testable and unambiguous.

**Reference:** Unit-3 PE.pdf, pp. 5–6, 18–29, 47–74; Prompt_Engineering U3.pdf, pp. 6–15.

---

## Q66. [6 Marks]

### Question

Apply prompt engineering techniques to design effective prompts for a code generation task. Provide at least three example prompts with explanations.

### Answer

**Code generation prompts:** (1) “Write a Python 3 function `is_prime(n)` returning bool for integers; handle n<2; use trial division through √n.” Specifies language, contract and edge cases. (2) “Write three unit tests for the function: 2, 9 and −1, with expected outputs.” Adds verification. (3) “Review this function for correctness, explain one bug if present, and return a minimal corrected version without new dependencies.” Restricts changes and encourages validation. Use explicit inputs, outputs, constraints and examples; run tests to verify generated code.

**Reference:** Unit-3 PE.pdf, pp. 27–29, 47–74; Prompt_Engineering U3.pdf, pp. 10–15, 46–48.

---

## Q67. [6 Marks]

### Question

Illustrate the key elements of a prompt Engineering?

### Answer

Core prompt elements: **role/persona** (expert perspective), **task/instruction** (action required), **domain/context** (background and audience), **input data/examples** (material or expected pattern), **constraints** (scope, length, exclusions) and **output format** (table, JSON, bullets). Example: “Act as a database tutor [role]. Compare SQL and NoSQL [task] for beginners [context] in four rows [constraint/format], with one application each [requirement].” Clear elements align output with intent.

**Reference:** Unit-3 PE.pdf, pp. 8–12, 47, 74; Prompt_Engineering U3.pdf, pp. 6–15.

---

## Q68. [6 Marks]

### Question

Illustrate with example prompts for any two use cases in GenAI.

### Answer

**Education:** “Act as a mathematics tutor. Explain the quadratic formula to a Grade 10 student, show one solved example and give a concise final answer.” Purpose: audience-specific instruction and worked learning. **Business:** “Using the following approved product facts, write a 70-word email to prospective customers, professional tone, with one call to action. Do not invent features.” Purpose: controlled marketing content. Both specify role/task, context, audience, constraints and output; evaluate accuracy and refine after testing.

**Reference:** Unit-3 PE.pdf, pp. 27–29, 47–74; Prompt_Engineering U3.pdf, pp. 46–50.

---

## Q69. [6 Marks]

### Question

Describe the Self-Consistency Prompt Technique and explain when it is useful.

### Answer

**Self-consistency** samples several independent candidate reasoning paths and aggregates their final answers rather than trusting one generation. Steps: (1) prompt a reasoning task; (2) generate multiple diverse candidate solutions; (3) extract and normalize final answers; (4) select most frequent/consistent answer; (5) verify if possible. Example: answers 42,42,40,42,42 → majority 42. Useful in arithmetic, symbolic logic and multi-step tasks with comparable answers. It increases computation and can still be wrong if errors are correlated; agreement is not proof.

**Reference:** Prompt_Engineering U3.pdf, pp. 32–33, 39.

---

## Q70. [6 Marks]

### Question

Discuss different applications of prompt engineering in education and business.

### Answer

**Education:** personalized tutoring, lesson plans, quizzes, summarization and feedback on writing. Example: specify grade, topic and difficulty to generate practice material. **Business:** customer service, content marketing, document extraction, report writing, meeting summaries and coding assistance. Example: prompt a support model with verified policy and escalation rules. Effective prompting provides role, task, context, constraints and format. Human review is needed for academic accuracy, policy compliance, privacy and bias.

**Reference:** Unit-3 PE.pdf, pp. 27–29, 47–74; Prompt_Engineering U3.pdf, pp. 46–50.

---

## Q71. [6 Marks]

### Question

Analyze a scenario where poor prompting leads to incorrect output and suggest improvements.

### Answer

Scenario: customer asks about refund policy; prompt “Answer customer questions” supplies no policy. Model invents a 30-day refund period. **Cause:** missing trusted context, vague instruction and no uncertainty rule. **Improvement:** “Answer using only this policy: returns accepted within 7 days for unused items. If the case is unclear, say verification is needed and refer to support. Respond in two sentences.” Test typical, boundary and missing-data cases; review output against policy and refine. This reduces unsupported guesses but does not eliminate hallucination.

**Reference:** Unit-3 PE.pdf, pp. 18–20, 72–74; Prompt_Engineering U3.pdf, pp. 8–9, 47–48.

---

## Q72. [7 Marks]

### Question

Illustrate with an example the process of crafting, refining and testing prompts for GenAI applications.

### Answer

Prompt development: **define objective → craft baseline → test → evaluate → refine → retest**. Example: goal is customer-review classification. Baseline: “Analyze this review.” Test “Delivery was late but product excellent”; vague output mixes summary and sentiment. Refine: “Classify overall sentiment as Positive, Negative or Mixed; return label and one reason. Example: good product but late delivery → Mixed.” Test clear, mixed and ambiguous reviews with known labels; measure accuracy and format adherence; revise examples or decision criteria. Deploy the most reliable version and monitor failures. Iteration ensures measurable improvement, not just longer prompts.

**Reference:** Unit-3 PE.pdf, pp. 72–75; Prompt_Engineering U3.pdf, pp. 46–50, 55–56.

---

## Q73. [7 Marks]

### Question

Compare between standard prompting and chain of thought prompting.

### Answer

| Standard prompting | Chain-of-thought prompting |
|---|---|
| Direct instruction and response | Encourages intermediate reasoning steps |
| Best for simple tasks | Useful for multi-step reasoning |
| Usually shorter, cheaper | Often more tokens and latency |
| Intermediate errors less visible | Can expose checkable calculation steps |
| Example: “What is 12% of 250?” | “Calculate 12% of 250; show essential steps.” |

CoT example: $250×12/100=30$. CoT can improve some reasoning tasks but explanations may be incorrect; verify final calculations. It need not expose private model reasoning; concise derivations or evidence are sufficient.

**Reference:** Unit-3 PE.pdf, pp. 21–26; Prompt_Engineering U3.pdf, pp. 27–31, 39.

---

## Q74. [7 Marks]

### Question

Describe the lifecycle of prompt design in AI systems.

### Answer

**Lifecycle:** (1) requirements analysis: task, audience, success criteria; (2) prompt design: role, instructions, context and constraints; (3) prototype and test with varied inputs; (4) evaluate correctness, relevance, format and safety; (5) refine wording/examples or decompose tasks; (6) validate on held-out cases; (7) deploy/version prompt; (8) monitor errors and iterate. `Requirements → Design → Test → Evaluate → Refine → Validate → Deploy → Monitor ↺`. Example: a meeting summarizer is revised after it omits action owners, adding explicit output fields and evaluation cases.

**Reference:** Unit-3 PE.pdf, pp. 72–75; Prompt_Engineering U3.pdf, pp. 46–50, 55–56.

---

## Q75. [7 Marks]

### Question

Explain Zero-shot, One-shot, and Few-shot prompting techniques with practical use cases.

### Answer

**Zero-shot:** task without examples. “Classify: Excellent service. Positive/Negative.” Useful for common tasks. **One-shot:** one demonstration: “Terrible delivery → Negative. Excellent service → ?” Useful to demonstrate format. **Few-shot:** several demonstrations: “Great→Positive; Awful→Negative; Excellent service→?” Useful for complex classification, consistent formats or specialized labels. In all cases output is Positive. Zero-shot uses fewest tokens; one-shot gives a pattern; few-shot supplies stronger task context but consumes more context and can bias outputs. No parameter updates are required.

**Reference:** Unit-3 PE.pdf, pp. 21–25, 34; Prompt_Engineering U3.pdf, pp. 18–22.

---

## Q76. [7 Marks]

### Question

Describe the role of system prompts in controlling AI behavior.

### Answer

A **system prompt** is a high-priority instruction supplied by the application to define assistant role, behavior, response format and boundaries before user requests. It can set tone, allowed sources, policy and uncertainty handling consistently across interactions. Example: “You are a university tutor. Use supplied course notes, answer concisely, do not fabricate references, and identify missing evidence.” User prompt provides the specific question. System instructions help consistency but are not absolute enforcement; prompt injection and ambiguous inputs require additional validation, tool permissions and access controls. The exact role hierarchy depends on the model API.

**Reference:** Prompt_Engineering U3.pdf, pp. 6–15, 46, 49; LangChain.pdf, chat model and prompt template discussion.

---

## Q77. [8 Marks]

### Question

What is prompt and prompt engineering? Discuss the strategies for writing effective prompts.

### Answer

**Prompt:** input/instruction/context supplied to a generative model. **Prompt engineering:** systematic design, testing and refinement of prompts for useful and controllable output. Strategies: (1) state a clear objective; (2) assign appropriate role/audience; (3) provide verified context; (4) use representative examples; (5) specify constraints and format; (6) decompose complex tasks; (7) request checkable reasoning or output verification; (8) evaluate and iterate. Example: replace “Explain AI” with “As an engineering tutor, compare traditional and generative AI in four rows with one example each.” Good prompting improves relevance and consistency but does not guarantee truth.

**Reference:** Unit-3 PE.pdf, pp. 4–12, 18–29, 47–74; Prompt_Engineering U3.pdf, pp. 6–15, 46–48.

---

## Q78. [8 Marks]

### Question

With reference to Systematic Prompt Engineering, explain the “Cycle of Iteration and Evaluation.” Draw the “Systemic Method of Prompt Engineering” diagram.

### Answer

**Cycle of iteration and evaluation:** define desired output and evaluation criteria; create baseline prompt; generate outputs on representative test cases; evaluate accuracy, completeness and format; analyze failures; modify role, instructions, examples or context; retest and compare; retain validated improvements.

```text
Define goal + criteria → Design prompt → Generate outputs
                              ↑                 ↓
                           Refine ← Analyze ← Evaluate
                                               │
                                          If validated
                                               ↓
                                         Deploy → Monitor
```

Use a stable test set and held-out examples to distinguish genuine improvement from overfitting. Example: a summarization prompt misses action items; specify an action-item table, test again and measure coverage. *Diagram is a reconstructed systematic workflow, not a verified reproduction of an original named figure.*

**Reference:** Unit-3 PE.pdf, pp. 72–75; Prompt_Engineering U3.pdf, pp. 46–48, 55–56.

---

## Q79. [8 Marks]

### Question

Discuss the strategy of “Prompt Chaining” for reasoning. Explain how breaking a problem into steps (Decompose → Calculate → Solution) helps solve complex tasks.

### Answer

**Prompt chaining** divides a complex task into dependent prompts, passing validated output of one as input to the next.

`Question → Decompose → Calculate → Solution → Verify`

Example: “A product costs ₹800, discount 10%, then tax 5%. Find final cost.” **Decompose:** discount then tax on discounted price. **Calculate:** ₹800×0.10=₹80; ₹800−₹80=₹720; tax=₹720×0.05=₹36. **Solution:** ₹720+₹36=₹756. **Verify:** recompute ₹800×0.9×1.05=₹756. Chaining reduces instruction overload, makes intermediate results inspectable, supports specialized prompts and isolates errors. It may propagate unchecked errors and increases latency; validate each stage.

**Reference:** Unit-3 PE.pdf, p. 36; Prompt_Engineering U3.pdf, pp. 23–26.

---

## Q80. [8 Marks]

### Question

Explain “Zero-Shot Chain of Thought” (Zero-Shot CoT). What specific phrase in the text is called the “magic line” that triggers reasoning without examples?

### Answer

**Zero-shot CoT** encourages a pretrained LLM to solve a task in intermediate steps without giving worked examples. The classic **magic line** is **“Let's think step by step.”** Add it to the question (or ask for essential calculation steps); generate a solution, extract final answer and verify. Example: “A class has 48 students; 3/8 are absent. How many are present? Let's think step by step.” Absent=48×3/8=18; present=48−18=30. This can improve multi-step arithmetic and logical reasoning compared with a direct zero-shot response, but correctness is not guaranteed. Unlike few-shot CoT, no demonstration is supplied. The exact phrase is verified against the original 2022 paper.

**Reference:** Prompt_Engineering U3.pdf, pp. 28–31; supplementary Kojima et al. (2022), https://proceedings.neurips.cc/paper/2022/hash/8bb0d291acd4acf06ef112099c16f326-Abstract-Conference.html.

---

## Q81. [10 Marks]

### Question

Explain the concept of Few-Shot Prompting. How does it differ from Zero-Shot and One-Shot prompting? Give an example of using Few- Shot prompting to alter an LLM’s behavior.

### Answer

**Few-shot prompting** provides several input-output demonstrations within the prompt so the model infers the expected task, labeling or response style through in-context learning. It changes behavior without updating weights.

| Zero-shot | One-shot | Few-shot |
|---|---|---|
| No examples | One example | Multiple examples |
| Relies on instruction | Shows one pattern | Shows multiple cases |
| Lowest prompt cost | Moderate | More context usage |

Example: “Classify feedback as Product, Delivery or Billing. ‘Broken screen’→Product; ‘Arrived late’→Delivery; ‘Charged twice’→Billing. ‘Package not received’→?” Expected Delivery. This guides a general model toward the desired taxonomy rather than unconstrained sentiment analysis. Benefits: format consistency, handling specialized labels, reduced ambiguity. Limitations: example bias, context usage, sensitivity to ordering, poor generalization from unrepresentative examples. Use diverse correct examples and evaluate on unseen inputs.

**Reference:** Unit-3 PE.pdf, pp. 21–25, 34, 53; Prompt_Engineering U3.pdf, pp. 18–22.

---

## Q82. [10 Marks]

### Question

Explain Prompt Engineering techniques in detail with example.

### Answer

**Prompt engineering techniques:** (1) Zero-shot: direct instruction (“Translate to Kannada”). (2) One-shot: one demonstration (“Good→Positive; Bad→?”). (3) Few-shot: several labeled examples for consistent classification. (4) Role prompting: “Act as a database tutor.” (5) Structured output: request JSON fields name and date. (6) CoT: request essential steps for arithmetic. (7) Self-consistency: sample multiple solutions and choose consistent final answer. (8) Tree-of-thought: explore/evaluate branches for planning. (9) Prompt chaining: summarize → extract tasks → format. (10) Output verification/constrained generation: check facts, schema and allowed labels; enforce grammar with a compatible constrained decoder when needed. Choose technique based on task, cost and reliability, and refine using representative tests.

**Reference:** Unit-3 PE.pdf, pp. 21–36, 47–74; Prompt_Engineering U3.pdf, pp. 18–45.

---

## Q83. [10 Marks]

### Question

Explain “Tree of Thought” (ToT) prompting? Explain the difference between Breadth-First and Depth-First execution in ToT. Draw the execution diagrams.

### Answer

**Tree-of-Thought (ToT)** represents reasoning as a search tree of partial solutions. Generate alternative next thoughts, evaluate states, expand promising branches, prune invalid ones, backtrack as needed and select a valid solution.

```text
           Root
         /      \
        A        B
      /  \     /  \
     C    D    E    F
BFS: Root → A → B → C → D → E → F
DFS: Root → A → C → D → B → E → F
```

| Breadth-first | Depth-first |
|---|---|
| Expands all retained states at a depth | Explores one branch deeply before backtracking |
| Good for comparing alternatives early | Good when plausible solution paths can be explored sequentially |
| Higher frontier memory | Lower frontier memory in ordinary tree search |
| Often uses beam/pruning for cost control | Backtracks from invalid branches |

Example: solve a planning puzzle by trying alternate choices and checking constraints. ToT may improve search on complex tasks but consumes more model calls and tokens; state evaluation can be imperfect. The lecture's pp. 35–36 show self-consistency voting, not the ToT search algorithm.

**Reference:** Prompt_Engineering U3.pdf, pp. 34–39; supplementary standard BFS/DFS terminology.

---

## Q84. [10 Marks]

### Question

Explain the Iterative Approach to Refining Prompts. Why is data and analytics important in this process? Describe the cycle of continuous improvement for prompts.

### Answer

The iterative approach systematically improves prompts using observed performance. Steps: define objective and metrics; collect representative inputs/reference outputs; create baseline; test; analyze errors and failure categories; change one or more prompt elements; retest under comparable conditions; validate on unseen inputs; deploy/version and monitor. `Data → Baseline prompt → Outputs → Metrics/error analysis → Refine → Retest ↺`. **Data and analytics:** reveal common failures, quantify accuracy/relevance/format adherence, detect regressions and reduce subjective judgment. Example: an extractor misses invoice dates; add field definitions and examples, then compare extraction accuracy on held-out invoices. Keep the best validated prompt; continue improvement as inputs and requirements change. Do not use invented reference answers as verified ground truth.

**Reference:** Unit-3 PE.pdf, pp. 72–75; Prompt_Engineering U3.pdf, pp. 46–50, 55–56.

---

## Q85. [10 Marks]

### Question

Analyze the key elements of prompt engineering with examples.

### Answer

Key elements and significance: **Role:** sets perspective (“Act as a tutor”). **Task:** specifies action (“Compare TCP and UDP”). **Context/audience:** defines domain and level (“for second-year students”). **Input:** gives data to operate on (“use provided notes”). **Examples:** demonstrate expected output (“TCP→reliable transport”). **Constraints:** control scope/length (“four differences; no code”). **Format:** makes output usable (“two-column table”). **Verification:** request grounded claims and flag missing information. Combined prompt: “Act as a networks tutor. Using the provided notes, compare TCP and UDP for second-year students in four rows; include one use case each; flag unsupported facts.” Test the result for correctness, relevance and completeness; refine based on errors. Each component reduces ambiguity, not all are required for every prompt.

**Reference:** Unit-3 PE.pdf, pp. 8–12, 47, 74; Prompt_Engineering U3.pdf, pp. 6–17, 46–48.

---

## Q86. [10 Marks]

### Question

Explain the concept of prompt engineering and its role in improving LLM outputs.

### Answer

**Prompt engineering** is systematic formulation and optimization of model inputs to improve response usefulness, consistency and control. LLM outputs depend on supplied tokens and context; precise instructions help model infer intent. Key elements: role, task, context, data/examples, constraints and output format. Techniques: zero/one/few-shot, role prompting, CoT, self-consistency, chaining and structured output. Workflow: define goal → design → test → evaluate → refine. Example: “Explain ML” may yield a generic essay; “Explain supervised learning to first-year students in five points with one example” gives clearer scope. Benefits: task relevance, format adherence, reduced ambiguity, easier evaluation and reuse without retraining. Limitations: sensitivity to wording, hallucinations, bias, finite context and injection; use grounded sources, validation and human review where needed.

**Reference:** Unit-3 PE.pdf, pp. 4–12, 18–36, 72–75; Prompt_Engineering U3.pdf, pp. 3–17, 46–50.

---
