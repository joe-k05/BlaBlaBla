# PROMPT ENGINEERING FOR GENERATIVE AI — 23CI72

## Examination Question Bank: Model Answers

**103 questions · Units I–V · Original marks and wording preserved**

These are study answers, not an official marking scheme. References use PDF page numbers (counting from the first page). Supplementary examples, corrected equations and reconstructed diagrams are identified where relevant. The original question bank contains repeated questions; they are retained.

## UNIT 2 — LLM, Text Representation and GPT Models

## Q38. [4 Marks]

### Question

Describe the key features of Large Language Models (LLMs) and their role in Generative AI.

### Answer

An **LLM** is a neural network trained on large text corpora to learn language patterns. Key features: large parameter count, contextual token processing (typically Transformer attention), pretraining on extensive data, and ability to adapt to different tasks via prompting or fine-tuning. LLMs power generative AI by producing coherent text, summaries, translations and code. They may generate plausible but incorrect information, requiring verification.

**Reference:** Unit-2 PEGENAI.pdf, pp. 3–13.

---

## Q39. [4 Marks]

### Question

Illustrate the role of tokens in prompting LLMs.

### Answer

Tokens are units of text (words, subwords, characters or bytes). A prompt is converted into token IDs, then embeddings, before model processing. `"I love AI" → [I, love, AI] → IDs → Vectors → LLM`. Token counts determine context-window usage, processing cost and available space for output. Models generate text as successive tokens; tokenization affects representation of rare words and multilingual text. Actual tokens depend on tokenizer.

**Reference:** Unit-2 PEGENAI.pdf, pp. 20–23, 50–71.

---

## Q40. [5 Marks]

### Question

Outline the importance of pretrained word embeddings.

### Answer

**Pretrained word embeddings** are dense vectors learned from large corpora (e.g., Word2Vec, GloVe). They encode semantic relationships: similar words have nearby vectors. Benefits: (1) transfer existing linguistic knowledge, (2) reduce training time/data requirements, (3) replace high-dimensional one-hot vectors, (4) improve downstream tasks such as classification and search, (5) allow similarity calculations. Static embeddings cannot distinguish context-dependent meanings without additional modeling.

**Reference:** Unit-2 PEGENAI.pdf, pp. 75–81; unit 2 prompt engg.pdf, pp. 8–9.

---

## Q41. [6 Marks]

### Question

Define GenAI. Outline the characteristic elements of Large Language Models (LLMs).

### Answer

**GenAI** creates new content by learning patterns or distributions from existing data. **LLM characteristics:** extensive training corpora; large numbers of learnable parameters; tokenization and embeddings; Transformer-based contextual processing in modern LLMs; pretraining through language-modeling objectives; adaptability via instruction tuning, prompting or fine-tuning. LLMs can generate text and code, summarize and answer questions, but their outputs are not automatically verified facts.

**Reference:** GenAI U1.pdf, pp. 2–11; Unit-2 PEGENAI.pdf, pp. 3–13.

---

## Q42. [6 Marks]

### Question

Describe the characteristic elements of Large Language Models (LLMs) and list their major use cases.

### Answer

Characteristic elements: **large datasets**, **many trainable parameters**, extensive computational resources, large vocabulary/tokenization, contextual representations and transferable language capabilities. Transformer-based LLMs learn token relationships through attention. Use cases: content generation, question answering, summarization, translation, code generation, sentiment classification and information extraction. For example, an LLM can summarize a report and extract action items from the same text with different instructions.

**Reference:** Unit-2 PEGENAI.pdf, pp. 3–13.

---

## Q43. [6 Marks]

### Question

Illustrate the usecases of ChatGPT for various users.

### Answer

ChatGPT is a conversational AI application. **Students:** explanations, quizzes and revision. **Teachers:** lesson plans and practice questions. **Developers:** code generation, debugging and documentation. **Writers:** brainstorming, drafting and editing. **Businesses:** customer support, reports and marketing. **Researchers:** summarizing papers and identifying research questions. **Everyday users:** translation, planning and correspondence. Users should verify factual responses, review generated code and avoid providing confidential data unnecessarily.

**Reference:** Unit-2 PEGENAI.pdf, pp. 3, 13, 83–88; Atkinson textbook, PDF pp. 156–169.

---

## Q44. [6 Marks]

### Question

Discuss the key characteristics and capabilities of Large Language Models.

### Answer

**Characteristics:** large training data and parameter counts; token-based processing; Transformer attention; contextual representations; pretraining and adaptation to instructions. **Capabilities:** text generation, question answering, summarization, translation, classification, code generation and multi-step problem solving. A single model can perform many tasks without training a separate classifier for each. **Limitations:** hallucinations, finite context window, bias and dependence on training quality. Capabilities differ by model and version.

**Reference:** Unit-2 PEGENAI.pdf, pp. 3–19, 75–83.

---

## Q45. [6 Marks]

### Question

Describe various applications of LLMs in content generation, coding assistance, and logical reasoning.

### Answer

1. **Content generation:** produce articles, emails, stories and summaries; example: draft a product description for a specified audience.
2. **Coding assistance:** generate functions, explain existing code, suggest bug fixes and tests; example: generate a Python palindrome checker.
3. **Logical reasoning:** solve multi-step arithmetic, compare alternatives and plan tasks; example: calculate total cost from quantities and prices.

Clear constraints and examples improve usefulness. Verify facts, calculations and code rather than assuming output correctness.

**Reference:** Unit-2 PEGENAI.pdf, pp. 3–13, 83–85.

---

## Q46. [6 Marks]

### Question

Explain any three common types of LLMs.

### Answer

Three common architecture-based types: **Encoder-only** (e.g., BERT): bidirectional attention over input; suited to classification and feature extraction. **Decoder-only** (e.g., GPT): causal attention and next-token prediction; suited to open-ended generation and chat. **Encoder-decoder** (e.g., T5): encoder represents source, decoder generates output with cross-attention; suited to translation and summarization. These are architecture categories, not fixed parameter-size classes; the notes' small/medium/large thresholds overlap.

**Reference:** Unit-2 PEGENAI.pdf, pp. 9–10, 30, 83; unit 2 prompt engg.pdf, pp. 5–6.

---

## Q47. [6 Marks]

### Question

Discuss on how deep Learning assists in Learning Vectorial Representations of Words.

### Answer

Deep learning learns **dense word vectors** from context. (1) Tokenize corpus and construct vocabulary. (2) Represent target/context words as IDs or one-hot vectors. (3) Train a neural embedding model such as Word2Vec: CBOW predicts a target from surrounding words; Skip-gram predicts context from target. (4) Compute prediction loss and update weights. (5) Extract embedding matrix rows as word vectors. Words used in similar contexts acquire similar representations. Modern Transformers produce contextual representations, so “bank” in river and finance contexts can have different vectors.

**Reference:** Unit-2 PEGENAI.pdf, pp. 75–81; Atkinson textbook, PDF pp. 35–40.

---

## Q48. [6 Marks]

### Question

Demonstrate sub word tokenization algorithm for Byte Pair Encoding [BPE].

### Answer

**Byte Pair Encoding (BPE)** starts with base symbols and repeatedly merges the most frequent adjacent pair. Example (illustrative corpus): `low` ×2, `lower` ×1. Start: `[l,o,w]` ×2, `[l,o,w,e,r]` ×1. Pair `(l,o)` occurs 3 times (tied with `(o,w)`); choose `(l,o)` → `lo`. Next pair `(lo,w)` occurs 3 times → `low`. Corpus becomes `[low]` ×2, `[low,e,r]` ×1. Continue until vocabulary limit/merge count. Save merge rules and apply in learned order to new words. For example, `lower` becomes `[low,e,r]` at this stage. BPE handles frequent subwords and reduces unknown words.

**Reference:** Unit-2 PEGENAI.pdf, pp. 56–65; unit 2 prompt engg.pdf, p. 7.

---

## Q49. [6 Marks]

### Question

Discuss with an example on hot vector and word embeddings in NLP.

### Answer

A **one-hot vector** represents a word with one 1 and all other entries 0. Vocabulary `[cat,dog,car]`: cat=(1,0,0), dog=(0,1,0), car=(0,0,1). All distinct words are equally distant. **Word embeddings** use dense learned vectors; illustrative cat=(0.8,0.2), dog=(0.75,0.25), car=(0.1,0.9). Cat and dog are closer in vector space. One-hot is sparse and vocabulary-sized; embeddings are compact, learned and capture semantic relationships. Embedding values shown are illustrative, not actual trained vectors.

**Reference:** Atkinson textbook, PDF pp. 35–40; Unit-2 PEGENAI.pdf, pp. 75–81.

---

## Q50. [8 Marks]

### Question

Explain the different types of Large Language Models. Describe the modern applications of Generative AI, including text generation, image synthesis, and conversational systems.

### Answer

**LLM types:** encoder-only (BERT, input understanding); decoder-only (GPT, autoregressive generation); encoder-decoder (T5, source-to-target generation). **Applications of GenAI:** (1) text generation: emails, reports, creative writing and summaries; (2) image synthesis: GAN/VAE/diffusion or multimodal systems create images from noise or text; (3) conversational systems: chatbots maintain context and answer follow-up questions; (4) code generation and translation. An LLM primarily processes language; image generation generally requires a visual generative component, not an ordinary text-only LLM. Benefits include productivity and personalization; outputs require factual, safety and quality checks.

**Reference:** Unit-2 PEGENAI.pdf, pp. 3–13, 30, 83–88; GenAI U1.pdf, p. 79.

---

## Q51. [8 Marks]

### Question

How Open AI ChatGPT or LLama3 work with its benefits.

### Answer

**ChatGPT (GPT-style working):** (1) pretrain a Transformer-based language model on extensive data to predict next tokens; (2) instruction tuning and preference alignment improve helpful responses; (3) tokenize user prompt and map to embeddings with positional information; (4) causal self-attention/FFN process context; (5) linear layer and softmax give next-token probabilities; (6) select token, append and repeat until stop. `Prompt → Tokens → Embeddings → Transformer → Softmax → Generated tokens → Text`. Benefits: conversational interaction, fast drafting, code assistance, summarization, translation and tutoring. This is a general GPT-style explanation, not a claim about proprietary ChatGPT implementation details. Hallucinations require verification.

**Reference:** Unit-2 PEGENAI.pdf, pp. 11–23, 83–88; unit 2 prompt engg.pdf, pp. 10–12.

---

## Q52. [8 Marks]

### Question

Explain the importance of Context Token Size, Model Parameters, and Training Method when choosing an LLM.

### Answer

**Context token size:** maximum token budget a model can process in a request (input/output limits depend on implementation). Larger context helps long documents but may increase cost and latency. **Model parameters:** learned weights determining model capacity; larger models may perform complex tasks better but require more resources; data and architecture also matter. **Training method:** pretraining builds language knowledge; instruction tuning improves task following; preference alignment adjusts response behavior; domain tuning adapts specialized vocabulary. Consider accuracy, task complexity, privacy, hardware, latency and cost rather than parameter count alone. Example: use a smaller model for simple classification, a longer-context model for document QA, and a domain-adapted model for technical tasks.

**Reference:** Unit-2 PEGENAI.pdf, pp. 6–8, 65–71, 83–88; unit 2 prompt engg.pdf, pp. 10–12.

---

## Q53. [8 Marks]

### Question

Explain how conversational LLMs are revolutionizing human-computer interaction with real-world examples.

### Answer

Conversational LLMs change HCI from rigid commands/menu navigation to natural-language dialogue. They infer intent, respond contextually and accept follow-up instructions. Examples: (1) support assistant explains refund policies; (2) tutor adjusts explanation to learner level; (3) coding assistant generates and revises code; (4) enterprise assistant summarizes documents; (5) multilingual assistant translates and answers queries. Context tracking reduces repetitive input; flexible prompting supports personalization and accessibility. RAG/tool use can connect to external knowledge. Limitations: hallucinations, privacy, bias, context limitations and unpredictable responses; critical decisions require human review.

**Reference:** Unit-2 PEGENAI.pdf, pp. 3–19, 83–88; Atkinson textbook, PDF pp. 156–169.

---

## Q54. [8 Marks]

### Question

Define LLMs and Generative AI. Explain their working principles and illustrate your answer with examples.

### Answer

**GenAI:** AI that learns patterns in data and generates new content. **LLM:** a large neural language model trained on extensive token sequences; a generative LLM produces language. GenAI models learn a data distribution or conditional mapping (e.g., GANs map noise to images; VAEs sample latent distributions). LLM training predicts tokens, compares predictions with targets through cross-entropy and updates parameters by backpropagation. Inference: `Prompt → Token IDs → Embeddings → Transformer → Next-token probabilities → Repeated generation`. Examples: a text LLM writes an email; an image generator creates a landscape from a description. Not all LLMs are autoregressive (BERT is encoder-only). Outputs reflect learned patterns and may contain errors.

**Reference:** GenAI U1.pdf, pp. 2–13; Unit-2 PEGENAI.pdf, pp. 3–23, 83–85.

---

## Q55. [8 Marks]

### Question

With neat figure discuss word embeddings using deep learning in NLP.

### Answer

**Word embeddings** represent words as dense real-valued vectors learned from linguistic context.

```text
Target word ID / one-hot → Embedding matrix W → Hidden vector
                                     ↓
                         Output predicts context word(s)
                                     ↓
                         Loss → Backpropagation → Update W
```

Skip-gram predicts surrounding words given a target; CBOW predicts target from surrounding words. A neural network learns weights by minimizing prediction loss (negative sampling is one common optimization). The learned rows of W become word embeddings. Similar context produces nearby vectors, supporting cosine similarity, semantic search and downstream NLP. Example: “doctor” and “nurse” may be closer than “doctor” and “mountain.” Static embeddings (Word2Vec/GloVe) assign one vector per word; contextual Transformer embeddings depend on surrounding text.

**Reference:** Atkinson textbook, PDF pp. 35–40; Unit-2 PEGENAI.pdf, pp. 75–81.

---

## Q56. [10 Marks]

### Question

Differentiate between ChatGPT, Bard, LLAMA, Claude models.

### Answer

| Aspect | ChatGPT | Bard | LLaMA | Claude |
|---|---|---|---|---|
| Developer | OpenAI | Google | Meta | Anthropic |
| Category | Conversational product using GPT-family models | Historical conversational product | Model family with downloadable weights for many releases | Model family and assistant |
| Typical strengths | Writing, coding, dialogue | Search-integrated assistance (historical), content | Custom deployment, adaptation and research | Writing, document analysis and coding |
| Access | Hosted product/API for underlying models | Historical hosted product | Local/cloud subject to model license and hardware | Hosted product/API |
| Customization | Prompting; model-dependent APIs/fine-tuning | Google ecosystem; model-dependent | Weight-level adaptation possible for available releases | Prompting and model-dependent APIs |

All use learned language patterns and can hallucinate. Bard was renamed **Gemini on 8 February 2024**; retain the exam's historical name. Capabilities, multimodality, context size and licenses differ by version. Do not claim one is universally best or compare unspecified models with fixed benchmarks. Some vendor comparison details supplement the course notes.

**Reference:** Unit-2 PEGENAI.pdf, pp. 83–88; Atkinson textbook, PDF pp. 167–169; supplementary Google announcement: https://blog.google/products-and-platforms/products/gemini/bard-gemini-advanced-app/.

---

## Q57. [10 Marks]

### Question

Analyze the important features of large language models. Provide examples.

### Answer

Important LLM features: **(1) Scale:** extensive training corpus and parameters capture varied linguistic patterns. **(2) Tokenization:** transforms text into vocabulary units and IDs. **(3) Embeddings:** numerical vectors represent tokens and their meanings. **(4) Attention:** relates words across context (e.g., disambiguates “bank”). **(5) Language modeling:** predicts missing or next tokens, depending on architecture. **(6) Transfer/adaptation:** pretraining supports prompting, few-shot examples and fine-tuning. **(7) Generative capabilities:** drafts text/code, translates and summarizes. **(8) Context sensitivity:** follows instructions and uses provided information within context limit. **(9) Alignment:** instruction tuning/preference training can improve usability. **(10) Limitations:** hallucination, bias, computational cost and finite context. Example: the same model summarizes a report, answers questions and drafts a follow-up email; all outputs need checking.

**Reference:** Unit-2 PEGENAI.pdf, pp. 3–23, 50–88.

---
