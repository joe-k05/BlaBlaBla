# Maintaining the question bank

Keep one UTF-8 Markdown file per unit. In each folder use `unit-1.md`, `unit-2.md`, `unit-3.md`, `unit-4.md` and `unit-5.md`, corresponding to Units I–V.

| Code | Subject | Folder under public/content |
| --- | --- | --- |
| 23CI71 | Multicore Architecture and Programming | 01-Multicore |
| 23CI72 | Prompt Engineering for Generative AI | 02-Prompt-Engineering |
| 23CIE734 | AI Ethics and Sustainability | 03-AI-Ethics |
| 23ADOE05 | Essentials of Quantum Computing | 04-Quantum-Computing |
| 23BTOE02 | Food Science and Technology | 05-Food-Science |

For example, edit `public/content/04-Quantum-Computing/unit-3.md` to change Quantum Computing Unit III. No registration step is needed.

## Structure

All examples below illustrate formatting only. Keep placeholders and examples out of the live bank.

```markdown
# Subject: [Subject name]
Subject Code: [Code]
# Unit 3: [Supplied title]

## Q17(b). [5 Marks]

### Question

[Original question]

### Answer

[Original answer]

---

## Q20. [Marks Not Specified]

### Question

[Original question]

### Answer

---
```

Keep original identifiers, question order, duplicates, marks and wording. A unit heading can also use an em dash. Marks may appear with or without brackets. Leave the answer empty or omit its section if unavailable. A metadata-only unit displays an empty state. Use the reserved question and section headings only for their stated roles. Within answers use fourth-level headings, blank lines between paragraphs and indented nested lists. A final horizontal rule separates entries. Interior rules remain part of the answer. Opening notes appear under Source notes.

## Formatting examples

Use Markdown emphasis, links, lists and blockquotes. HTML is disabled. Use Unicode symbols or math for superscripts and subscripts. Escape literal pipes in table cells with a backslash.

```markdown
| Label | Value |
| --- | --- |
| Symbol | $x_1^2$ |

Inline $E=mc^2$ or \(10^{-3}\,\mathrm{m}\). Temperature 25 °C.

$$
\begin{pmatrix}1&0\\0&1\end{pmatrix}
$$

\[\bra{0}\ket{1} \quad \braket{\psi|\phi}\]

$$
\ce{CO2 + H2O -> H2CO3}
$$
```

Use fenced blocks for code, pseudocode, circuits and ASCII figures. Keep line breaks and indentation. Supported highlighting includes c, cpp, openmp, cuda, java, python, javascript, bash and json. Use text for plain diagrams.

````markdown
```python
print("formatting example")
```

```text
[A] ---> [B]
```
````

## Images and diagrams

Use local PNG, JPG, JPEG, WebP, SVG or GIF files. Place shared images in `public/assets/images/` and diagrams in `public/assets/diagrams/`. References are relative to the Markdown file. Preserve the supplied description and add any supplied caption as a separate paragraph.

```markdown
![Supplied description](../../assets/diagrams/diagram.svg)
![Supplied description](../../assets/images/figure.png)
```

For existing links such as `assets/q5.svg` place the original file in the unit folder's assets subfolder. See [diagram inventory](MISSING_DIAGRAMS.md). Match capitalization exactly. Use descriptive alternative text. The site displays an unavailable message for missing files. Supply only trusted static images.

## Check an update

Run `npm run validate:content` and review file names, line numbers and warnings. Run `npm test`. Refresh the relevant unit with `npm run dev` and inspect the question, answer and any math or images. Run `npm run build` and `npm run preview` for a local production check. Deploy the updated files using the [README](README.md).
