# PROMPT ENGINEERING FOR GENERATIVE AI — 23CI72

## Examination Question Bank: Model Answers

**103 questions · Units I–V · Original marks and wording preserved**

These are study answers, not an official marking scheme. References use PDF page numbers (counting from the first page). Supplementary examples, corrected equations and reconstructed diagrams are identified where relevant. The original question bank contains repeated questions; they are retained.

## UNIT 4 — LangChain

## Q87. [7 Marks]

### Question

Describe the mechanism of "OpenAI Function Calling." How does the LLM know which function to call, and does the LLM execute the code itself?

### Answer

**Function calling** allows a language model to request an external function using structured arguments. (1) Developer supplies tool names, descriptions and JSON parameter schemas. (2) Model interprets the user request and selects a suitable tool based on its purpose and schema. (3) It returns a structured tool call containing name and arguments. (4) Application validates arguments and permissions, then executes actual code. (5) Application sends result back to model, which generates the final answer or requests further tools.

`User → LLM + Tool schemas → Tool call → Application executes → Tool result → LLM → Answer`

Example: query “Weather in Bengaluru?” produces `get_weather({"city":"Bengaluru"})`; application fetches weather and returns data. **The LLM does not execute the function itself**; it only requests execution. Validate arguments and tool outputs.

**Reference:** LangChain.pdf, pp. 59–62; supplementary OpenAI function calling documentation: https://platform.openai.com/docs/guides/function-calling.

---

## Q88. [8 Marks]

### Question

Describe the mechanism of "OpenAI Function Calling." How does the LLM know which function to call, and does the LLM execute the code itself?

### Answer

**OpenAI Function Calling** connects the LLM to external functions/APIs using structured tool definitions. Developer registers function name, natural-language description and JSON schema for arguments. The LLM uses the user's intent, context and provided descriptions to choose a tool (or no tool). It returns a call with function name, arguments and a call identifier; the host validates inputs, checks authorization, executes code and returns the result associated with that call. The LLM incorporates the result into its response; multiple independent calls may be requested in parallel when supported.

```text
User + tool schemas → LLM → Structured function call
                               ↓
                      Host validates and executes
                               ↓
                   Tool result → LLM → Final answer
```

Example: `get_stock_price({"symbol":"ABC"})` retrieves a quote through application code, not model memory. **The model itself does not run the code.** Benefits: current data, structured extraction and actions. Risks: wrong arguments, failed calls or unauthorized actions; validation and permissions remain application responsibilities.

**Reference:** LangChain.pdf, pp. 59–62; supplementary OpenAI function calling documentation: https://platform.openai.com/docs/guides/function-calling.

---
