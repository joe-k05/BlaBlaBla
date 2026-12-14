# PROMPT ENGINEERING FOR GENERATIVE AI — 23CI72

## Examination Question Bank: Model Answers

**103 questions · Units I–V · Original marks and wording preserved**

These are study answers, not an official marking scheme. References use PDF page numbers (counting from the first page). Supplementary examples, corrected equations and reconstructed diagrams are identified where relevant. The original question bank contains repeated questions; they are retained.

## UNIT 5 — Retrieval Augmented Generation (RAG)

## Q89. [4 Marks]

### Question

How does semantic data retrieval in vector databases differ from keyword-based search?

### Answer

| Semantic vector retrieval | Keyword search |
|---|---|
| Compares embeddings by meaning | Matches terms or lexical relevance |
| Uses cosine/dot-product/distance | Uses inverted index, TF-IDF or BM25 |
| Can find paraphrases and synonyms | Strong for exact names/keywords |
| Depends on embedding quality | Can miss differently worded concepts |

Example: query “car repair” may retrieve “automobile maintenance” via semantic search. Hybrid retrieval combines both approaches.

**Reference:** Unit-5 Gen AI RAG.pdf, pp. 18–24, 37–38.

---

## Q90. [4 Marks]

### Question

The process of converting data into vectors enhance the semantic understanding of GenAI models. Justify.

### Answer

Embeddings transform data into dense numerical vectors representing learned semantic features. Related concepts often occupy nearby regions of vector space (e.g., “car” and “automobile”). Similarity metrics such as cosine similarity compare meaning rather than exact spelling. This enables semantic retrieval, clustering and context selection in RAG. For an LLM, token embeddings and contextual layers encode linguistic relationships; for RAG, retrieved document vectors help supply relevant text to the model. Embeddings approximate semantic relationships; they do not guarantee understanding or factual accuracy.

**Reference:** Unit-5 Gen AI RAG.pdf, pp. 20–24, 37.

---

## Q91. [4 Marks]

### Question

Differentiate between traditional databases and vector databases.

### Answer

| Traditional relational database | Vector database |
|---|---|
| Stores rows and structured fields | Stores high-dimensional vectors plus metadata |
| SQL predicates and joins | Nearest-neighbor similarity search |
| B-tree/hash indexes commonly used | Vector indexes such as HNSW/IVF |
| Example: find exact customer ID | Find semantically similar passages |

A relational database can also support vector search through extensions; the distinction concerns primary retrieval style, not mutually exclusive storage abilities.

**Reference:** Unit-5 Gen AI RAG.pdf, pp. 20–24.

---

## Q92. [4 Marks]

### Question

Explain the primary function of a vector database in data storage and retrieval.

### Answer

A **vector database** stores embedding vectors, identifiers and associated metadata/content references and retrieves vectors most similar to a query. It indexes high-dimensional representations to support efficient nearest-neighbor search using cosine similarity, dot product or distance. In RAG, a user query is embedded and compared with stored document-chunk embeddings; top-k matching text is returned as context for generation. Example: retrieving policy passages related to “refund eligibility.”

**Reference:** Unit-5 Gen AI RAG.pdf, pp. 20–24, 49.

---

## Q93. [4 Marks]

### Question

Explain the concept of Vector Similarity Search.

### Answer

**Vector similarity search** retrieves stored vectors closest to a query vector in embedding space. First embed query; compute similarity against indexed vectors; rank and return top-k matches. A common metric is cosine similarity $s(a,b)=\frac{a\cdot b}{\|a\|\|b\|}$ (nonzero vectors). Higher cosine indicates closer direction, not guaranteed semantic correctness. Example: a query for “automobile” may retrieve text about “car.” Approximate nearest-neighbor indexing can accelerate large-scale retrieval.

**Reference:** Unit-5 Gen AI RAG.pdf, pp. 23–24, 37–38.

---

## Q94. [6 Marks]

### Question

Give the comparison among ‘Vector Embedding’s’, ‘Vector Similarity Search’ and ‘Vector Database’.

### Answer

| Feature | Vector embedding | Vector similarity search | Vector database |
|---|---|---|---|
| Meaning | Numerical representation | Algorithm to find nearest vectors | Storage/retrieval system |
| Input | Text/image/data | Query and stored vectors | Vectors + metadata |
| Output | Dense vector | Ranked similar items | Stored/retrieved records |
| Purpose | Capture semantic features | Measure relevance | Efficient indexing and querying |
| Example | Encode “car” | Find “automobile” | Qdrant stores chunk vectors |

In RAG: document → embedding → database; query → embedding → similarity search → relevant chunks. All three are complementary, not alternative concepts.

**Reference:** Unit-5 Gen AI RAG.pdf, pp. 20–24, 37, 49–52.

---

## Q95. [6 Marks]

### Question

Illustrate how similarity scores are used to retrieve relevant data in vector databases. Demonstrate with a step-by-step example.

### Answer

**Cosine similarity** ranks stored vectors according to their directional closeness to a query: $s(q,d)=\frac{q\cdot d}{\|q\|\|d\|}$. Use the lecture's example: query $A=[1,2,1]$ (King); candidates $B=[2,1,1]$ (Queen), $C=[-1,1,2]$ (Apple). All norms are $\sqrt6$. $A\cdot B=2+2+1=5$, so $s(A,B)=5/6=0.8333$. $A\cdot C=-1+2+2=3$, so $s(A,C)=3/6=0.5$. Rank B above C; for top-1 return Queen. A vector database indexes stored vectors, embeds the query with the same compatible model, scores candidates and returns their associated records. Values are illustrative, not actual learned word embeddings.

**Reference:** Unit-5 Gen AI RAG.pdf, pp. 37–38.

---

## Q96. [7 Marks]

### Question

Elaborate the text splitting process in RAG and its impact.

### Answer

**Text splitting** divides documents into manageable chunks before embedding/indexing. Steps: load/extract text, normalize, split by characters, tokens, paragraphs or recursively chosen boundaries, optionally overlap adjacent chunks, preserve metadata and embed/store chunks.

`Document → Clean text → Chunks with overlap → Embeddings → Vector index`

**Character-based:** measures chunk length in characters; simple but token count varies. **Token-based:** measures using a tokenizer; helps respect token budget. Small chunks improve specificity but may lose surrounding context; large chunks preserve context but can introduce irrelevant material and increase token cost. Overlap reduces boundary loss but increases redundancy/storage. Select chunk size, overlap and top-k using retrieval precision, recall and answer quality. Example: split a manual by section rather than arbitrarily cutting a procedure. Character splitting does not normally mean one-character chunks (the lecture wording is imprecise).

**Reference:** Unit-5 Gen AI RAG.pdf, pp. 32–35, 48, 57–62.

---

## Q97. [8 Marks]

### Question

Explain the Challenges associated with building a good RAG system.

### Answer

Challenges in building a good RAG system: **(1) Data quality:** noisy, incomplete, biased or stale documents. **(2) Ingestion:** PDF layout, tables and OCR errors. **(3) Chunking:** balance local relevance and broader context. **(4) Retrieval:** low precision returns irrelevant chunks; low recall misses needed evidence. **(5) Embedding/domain mismatch:** jargon or exact identifiers may not retrieve well. **(6) Generation:** hallucination, bias or failure to use context. **(7) Integration/scalability:** maintain indexes, compatible models, latency and compute cost. **(8) Evaluation:** representative ground truth and retrieval/generation metrics are difficult to obtain. Mitigate with source cleaning, metadata, tuned chunking, hybrid retrieval/reranking, grounded prompts, access controls, index updates and end-to-end testing. RAG improves grounding but cannot guarantee correctness.

**Reference:** Unit-5 Gen AI RAG.pdf, pp. 27–30, 57–62.

---

## Q98. [8 Marks]

### Question

Explain the architecture of RAG.

### Answer

**RAG** combines retrieval of external information with LLM-based answer generation.

```text
Offline: Documents → Load/clean → Split → Embed → Vector DB
                                                        │
Online:  Question → Query embedding → Retriever ←───────┘
             │                           ↓
             │                    Relevant text chunks
             └──────────────┬────────────┘
                            ↓
                    Prompt → LLM → Answer
```

Retriever embeds query and searches indexed document embeddings (or uses lexical/hybrid retrieval), returning relevant text. Generator receives question and retrieved context and produces a contextual answer. Example: a PDF chatbot retrieves relevant course-note passages before answering. Advantages: updatable external knowledge, source grounding and reduced hallucinations. Limitations: incorrect retrieval, context budget, additional latency and unfaithful generation. It does not require retraining the LLM whenever documents change.

**Reference:** Unit-5 Gen AI RAG.pdf, pp. 5–17, 25, 48–56.

---

## Q99. [8 Marks]

### Question

Outline the four main steps in storing documents for retrieval using LangChain. Draw the architecture diagram.

### Answer

Four main **document ingestion** steps in LangChain: (1) **Load:** use a PDF loader (e.g., PDFMinerLoader) to extract documents with page metadata. (2) **Split:** divide text into manageable overlapping chunks with a text splitter. (3) **Embed:** convert each chunk into a numerical vector using an embedding model (e.g., Cohere embeddings). (4) **Store/index:** insert vectors with text/metadata into vector store (e.g., Qdrant) for similarity search.

`PDF → PDFMinerLoader → Documents → CharacterTextSplitter → Chunks → Cohere Embeddings → Qdrant vector DB`

During retrieval, embed user query with the compatible embedding model, search nearest vectors and return associated text. The diagram describes ingestion rather than actual execution of version-specific code.

**Reference:** Unit-5 Gen AI RAG.pdf, pp. 31–36, 48–49, 55–56.

---

## Q100. [10 Marks]

### Question

With a neat diagram, explain the RAG Pipeline by giving details of Retrieval and Generation component.

### Answer

**Retrieval-Augmented Generation (RAG)** grounds generation in externally retrieved documents.

```text
INGESTION
PDFs → Load/extract → Clean/split → Embed → Vector store
                                                │
RETRIEVAL                                       ↓
Question → Query embedding → Similarity search → Top-k chunks
    │                                                  │
    └────────────────────────┬─────────────────────────┘
                             ↓
GENERATION         Prompt (question + context + instructions)
                             ↓
                            LLM → Answer
```

**Retrieval:** load and preprocess PDFs, keep metadata; split into chunks; generate embeddings and index them. At query time embed question with compatible model, compute similarity (e.g., cosine), select top-k passages and optionally rerank/filter. **Generation:** form prompt containing question and retrieved evidence; LLM generates response conditioned on context; return answer and source references where available. Example: user asks a syllabus question, system retrieves relevant lecture pages and generates a grounded answer. Benefits: current domain knowledge, reduced need for retraining, traceability. Limitations: missing/irrelevant chunks, hallucinations, context limits and latency; answer should acknowledge insufficient evidence.

**Reference:** Unit-5 Gen AI RAG.pdf, pp. 5–17, 25, 31–36, 48–56.

---

## Q101. [10 Marks]

### Question

Explain the Vector embedding’s process and concept of embedding data into a Vector Database.

### Answer

**Vector embeddings** encode text/data as numerical vectors whose geometry captures learned semantic relationships. **Embedding and storage workflow:** (1) collect documents; (2) extract/clean text; (3) split into chunks with metadata; (4) pass each chunk through a pretrained embedding model, obtaining fixed-dimensional vector $v_i$; (5) store $v_i$, ID, source text and metadata in vector database; (6) create index for efficient nearest-neighbor search.

`Document → Chunk → Embedding model → [v₁,…,v_d] + metadata → Vector DB/index`

For retrieval, embed query using compatible model, compute cosine similarity $\frac{q\cdot v_i}{\|q\|\|v_i\|}$ or another metric, rank and retrieve top-k matching text. Example: query “return policy” can match a “refund conditions” chunk even without exact keywords. Benefits: semantic search, scalability and RAG grounding. Limitations: embedding quality, chunking, index maintenance, storage costs and domain mismatch. Raw associated text, not just vector values, is supplied to the LLM.

**Reference:** Unit-5 Gen AI RAG.pdf, pp. 20–25, 37–38, 48–49, 52, 55–56.

---

## Q102. [10 Marks]

### Question

Use the four LangChain steps to outline how documents are stored for retrieval with architecture.

### Answer

**Four LangChain steps for document storage:** **Load:** PDFMinerLoader (or suitable loader) reads PDF and extracts text into Document objects with source/page metadata. **Split:** CharacterTextSplitter/TokenTextSplitter produces manageable chunks; overlap helps maintain context. **Embed:** Cohere/Hugging Face or another embedding model converts chunks to dense vectors. **Store:** Qdrant or another vector store indexes embeddings with associated text and metadata.

```text
PDF files → Loader → Document objects
                        ↓ Text splitter
                    Chunks + metadata
                        ↓ Embedding model
                    Vector representations
                        ↓ Store/index
                    Qdrant vector store
                        ↓
Query embedding → Similarity search → Top-k text chunks
```

At runtime use the same compatible embedding model for query, retrieve nearest chunk vectors and pass text to generation prompt. Example: lecture PDF pages are indexed and retrieved for student questions. Update/reindex changed documents and tune chunking to improve relevance. Loader, splitter and vector store are modular; exact APIs depend on installed versions.

**Reference:** Unit-5 Gen AI RAG.pdf, pp. 31–36, 48–49, 52–56.

---

## Q103. [10 Marks]

### Question

Discuss the advantages and limitations of RAG-based systems.

### Answer

**Advantages:** (1) retrieves external/domain-specific knowledge not necessarily in model weights; (2) enables updates by refreshing indexes rather than retraining; (3) can reduce hallucination through grounding; (4) supports source attribution when metadata is retained; (5) improves contextual QA and personalization with approved sources; (6) retrieves only relevant portions rather than entire corpora. **Limitations:** (1) low retrieval precision/recall and poor chunking; (2) stale, biased or inaccurate source data; (3) LLM may still hallucinate or ignore evidence; (4) added latency, infrastructure and indexing cost; (5) context limits and integration complexity; (6) privacy/access-control risks and difficult evaluation. Example: a PDF chatbot may retrieve a correct policy paragraph but misinterpret it. Use validated sources, tuned retrieval, evidence checks and uncertainty handling. RAG is not a substitute for independent verification.

**Reference:** Unit-5 Gen AI RAG.pdf, pp. 10–17, 27–30, 57–66.

---
