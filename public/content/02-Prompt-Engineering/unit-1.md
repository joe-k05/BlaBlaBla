# PROMPT ENGINEERING FOR GENERATIVE AI — 23CI72

## Examination Question Bank: Model Answers

**103 questions · Units I–V · Original marks and wording preserved**

These are study answers, not an official marking scheme. References use PDF page numbers (counting from the first page). Supplementary examples, corrected equations and reconstructed diagrams are identified where relevant. The original question bank contains repeated questions; they are retained.

## UNIT 1 — Generative AI, Autoencoders, GAN, Attention Models and Transformers

## Q1. [6 Marks]

### Question

Explain the sift from traditional AI to GenAI. Outline the unique challenges of generative models.

### Answer

Traditional AI mainly classifies, predicts or makes decisions from existing data. Generative AI learns patterns or distributions of training data and produces new content such as text, images or code. A spam detector predicts a label; a generative model writes an email. The transition was enabled by deep learning, autoencoders, GANs and Transformers. **Challenges:** large training resources, data quality and bias, hallucination, evaluation of output quality/diversity, copyright/privacy risks and controllability.

**Reference:** GenAI U1.pdf, pp. 2–13.

---

## Q2. [6 Marks]

### Question

Explain the fundamental concept of Generative AI and distinguish it from Traditional AI with suitable examples.

### Answer

**Generative AI** learns the underlying patterns in data to produce new samples. It can model $p(x)$ or conditional $p(x\mid c)$.

| Traditional AI (predictive) | Generative AI |
|---|---|
| Predicts labels/values | Creates new content |
| Often models $p(y\mid x)$ | Models data or conditional distributions |
| Example: spam classification | Example: generating an email |
| Evaluated by accuracy/error | Evaluated by quality, relevance and diversity |

Generative and predictive approaches can coexist in one system.

**Reference:** GenAI U1.pdf, pp. 2–11.

---

## Q3. [6 Marks]

### Question

Describe the basic architecture of a GAN. What are the roles of the Generator and the discriminator?

### Answer

A **GAN** consists of two neural networks trained competitively.

`Random noise z → Generator G → Fake sample ─┐`  
`Real training sample x ────────────────────┴→ Discriminator D → Real/fake`

**Generator:** maps latent noise into synthetic samples and attempts to fool D. **Discriminator:** estimates the probability that an input is real rather than generated. D learns to classify both sources; G learns through D's feedback. After training, G generates new samples without requiring D.

**Reference:** GenAI U1.pdf, pp. 60–66.

---

## Q4. [6 Marks]

### Question

How does the training process of a GAN work? Explain the concept of adversarial training in simple terms.

### Answer

1. Draw real data $x$ and random noise $z$.
2. Generate fake data $G(z)$.
3. Train D to label real samples as 1 and fake as 0.
4. Hold D fixed and train G to make D classify generated samples as real.
5. Alternate updates until generated data resembles real data.

**Adversarial training** is a competition: D improves detection while G improves generation. Ideally the generated distribution matches the real one and D outputs 0.5. Training may be unstable or suffer mode collapse.

**Reference:** GenAI U1.pdf, pp. 63–70.

---

## Q5. [6 Marks]

### Question

Distinguish between Generative Models and Predictive/Classification Models. Explain how an LLM uses data and architecture (with diagram).

### Answer

| Generative models | Predictive/classification models |
|---|---|
| Learn $p(x)$ or $p(x\mid c)$ | Learn $p(y\mid x)$ or predict values |
| Generate samples | Assign labels or predict outcomes |
| GAN, VAE, autoregressive GPT | Classifier, regression model |

**LLM:** training text is tokenized, converted into embeddings and processed by Transformer attention and feed-forward layers. During training, predicted token probabilities are compared with actual tokens; backpropagation updates weights. At inference the model repeatedly generates next tokens.

`Training text → Tokens → Embeddings + positions → Transformer → Linear + softmax → Next-token prediction → Loss → Weight updates`.

**Reference:** GenAI U1.pdf, pp. 8–13, 71–77, 172–175; Unit-2 PEGENAI.pdf, pp. 11–23.

---

## Q6. [6 Marks]

### Question

Discuss three most common types of VAE.

### Answer

Three representative **VAE variants** are: (1) **Standard VAE:** encoder estimates a latent distribution; decoder reconstructs samples; reconstruction loss plus KL divergence regularizes latent space. (2) **Conditional VAE (CVAE):** conditions encoder/decoder on a label or other input, allowing controlled generation, e.g. a chosen digit. (3) **β-VAE:** multiplies KL loss by β (often greater than 1) to encourage disentangled features, potentially trading reconstruction quality for interpretability.

*Source limitation:* slides describe the standard VAE but do not establish an official list of the three most common VAE types. These are established examples, not a ranking.

**Reference:** GenAI U1.pdf, pp. 21–24; supplementary: Sohn et al. (2015), https://proceedings.neurips.cc/paper/2015/hash/8d55a249e6baa5c06772297520da2051-Abstract.html ; Higgins et al. (2017), https://openreview.net/pdf/9fcd6616f4c4e9985552865eb0d2383e4fd55a26.pdf.

---

## Q7. [6 Marks]

### Question

Illustrate the working of a stochastic Autoencoder, with the help of the neat structure diagram.

### Answer

A stochastic autoencoder represents an input by a **probability distribution** instead of a fixed latent vector.

`x → Encoder → (μ, σ) → Sample z → Decoder → x̂`  
`                         ε ~ N(0,I) ↗`

The encoder computes $q_\phi(z\mid x)$. For a Gaussian, sample $z=\mu+\sigma\odot\epsilon$, where $\epsilon\sim N(0,I)$. The decoder reconstructs data or parameterizes $p_\theta(x\mid z)$. Train using expected reconstruction error; a VAE additionally regularizes the latent distribution using KL divergence. Random sampling allows diversity and uncertainty representation.

**Reference:** GenAI U1.pdf, pp. 49–55, 21–24.

---

## Q8. [6 Marks]

### Question

Explain the concept of Under-complete and sparse auto-encoder representing their training computing model.

### Answer

**Undercomplete AE:** latent dimension $m<n$, restricting capacity and forcing extraction of useful features. `x(n) → Encoder → h(m<n) → Decoder → x̂(n)`. Minimize $L=\|x-\hat{x}\|^2$.

**Sparse AE:** only a small fraction of hidden neurons activate for each input; hidden size need not be smaller than input. `x → Encoder → Sparse h → Decoder → x̂`. Minimize $L=\|x-\hat{x}\|^2+\lambda\|h\|_1$. Both train with backpropagation; the first restricts dimensions while the second restricts activation.

**Reference:** GenAI U1.pdf, pp. 28–42.

---

## Q9. [6 Marks]

### Question

List and explain applications of Autoencoders.

### Answer

1. **Dimensionality reduction:** learn compact nonlinear representations.
2. **Feature extraction:** obtain latent features for classifiers.
3. **Denoising:** recover clean signals from corrupted input.
4. **Anomaly detection:** unusually large reconstruction error flags potential abnormal data.
5. **Compression:** encode input as a smaller latent code for reconstruction.
6. **Unsupervised pretraining:** initialize weights using unlabeled data. VAEs can additionally generate new samples by latent sampling.

**Reference:** GenAI U1.pdf, pp. 16, 59.

---

## Q10. [6 Marks]

### Question

Briefly explain single head and multi head attention scoring functions used in attention models.

### Answer

**Single-head attention:** computes one set of weights from query Q, key K and value V. Scores $S=QK^T/\sqrt{d_k}$; weights $A=\mathrm{softmax}(S)$; output $AV$. **Multi-head attention:** independently projects Q, K and V into h subspaces. Each head uses the same scaled dot-product scoring, but different learned projections. Outputs are concatenated and linearly projected: $\mathrm{MHA}=\mathrm{Concat}(head_1,\dots,head_h)W^O$. One head learns one attention pattern; multiple heads can capture distinct semantic and syntactic relationships in parallel.

**Reference:** GenAI U1.pdf, pp. 94–96, 103–116.

---

## Q11. [6 Marks]

### Question

Describe the role of residual connection and layer normalization in transformers.

### Answer

**Residual connection:** adds the input to the sublayer output, $y=x+F(x)$. Preserves original embeddings and creates a direct gradient path, reducing vanishing-gradient difficulty in deep networks. **Layer normalization:** for each token, normalizes across its features, $\mathrm{LN}(y)=\gamma (y-\mu)/\sqrt{\sigma^2+\epsilon}+\beta$. The learned scale and shift retain flexibility. In the original post-norm Transformer, $\mathrm{LN}(x+F(x))$ follows each attention/FFN sublayer. Together they stabilize activation scales, facilitate optimization and improve information flow.

**Reference:** GenAI U1.pdf, pp. 159–165.

---

## Q12. [6 Marks]

### Question

Describe how does the Decoder differ from the Encoder in the Transformer architecture?

### Answer

| Encoder | Decoder |
|---|---|
| Reads source sequence | Generates target sequence |
| Unmasked self-attention over source | Causal masked self-attention over target prefix |
| No cross-attention | Cross-attention to encoder outputs |
| Self-attention + FFN | Masked attention + cross-attention + FFN |
| Produces contextual representations | Produces next-token scores via linear + softmax |

Both use positional information, residual connections and layer normalization. Decoder masking prevents future-token leakage during training.

**Reference:** GenAI U1.pdf, pp. 117–128, 159–167.

---

## Q13. [6 Marks]

### Question

Illustrate the different steps involved in self- attention mechanism in encoding transformer with suitable example.

### Answer

1. Embed input tokens and include positional information in $X$.
2. Compute $Q=XW_Q$, $K=XW_K$, $V=XW_V$.
3. Calculate scaled scores $S=QK^T/\sqrt{d_k}$.
4. Apply row-wise softmax to obtain attention weights.
5. Compute $Y=\mathrm{softmax}(S)V$; each output is a contextual weighted sum.

`X → Q,K,V → QKᵀ/√dₖ → Softmax → ×V → Context vectors`

Example: in “The cat sat on the mat”, the token “sat” can attend strongly to “cat” and “mat”, capturing subject and location relationships. Encoder attention allows all input positions to interact.

**Reference:** GenAI U1.pdf, pp. 72–75, 94–96, 102–103.

---

## Q14. [6 Marks]

### Question

Explain the concept of a residual connection used in Transformer architectures. Why is it important during training the deep networks?

### Answer

A **residual connection** is a shortcut around a neural sublayer. Instead of learning the entire transformation directly, the sublayer learns $F(x)$ and outputs $y=x+F(x)$. In the original Transformer, $y=\mathrm{LN}(x+F(x))$ wraps attention and FFN sublayers. During backpropagation the addition provides an identity path for gradients ($\partial y/\partial x=I+J_F$ before normalization). It preserves earlier information, reduces optimization difficulty, helps train deep stacks and allows layers to refine rather than overwrite representations.

**Reference:** GenAI U1.pdf, pp. 161–165.

---

## Q15. [6 Marks]

### Question

Discuss in brief on: (i) undercomplete autoencoders (ii) overcomplete autoencoders (iii) denoising autoencoders.

### Answer

**Undercomplete:** latent layer smaller than input; learns compressed essential features by minimizing reconstruction error. **Overcomplete:** latent layer larger than input; allows expressive representations but can learn a trivial identity mapping without constraints such as sparsity. **Denoising:** corrupts input $\tilde{x}$ and trains decoder to recover clean $x$; learns robust features.

`Undercomplete: 100 → 10 → 100`  
`Overcomplete: 100 → 200 → 100 (regularized)`  
`Denoising: x → corruption → encoder → decoder → x̂ ≈ x`.

**Reference:** GenAI U1.pdf, pp. 20–21, 28–47; supplementary: https://www.deeplearningbook.org/contents/autoencoders.html.

---

## Q16. [6 Marks]

### Question

What is the role of Encoder-Decoder attention mechanism in the Decoder block?

### Answer

**Encoder-decoder attention** (cross-attention) connects the target decoder to the encoded source. Queries come from the decoder's masked self-attention representations; keys and values come from encoder outputs. $\mathrm{Attention}(Q_d,K_e,V_e)=\mathrm{softmax}(Q_dK_e^T/\sqrt{d_k})V_e$. This enables each target position to select relevant source information. In translation, when predicting a target word, the decoder attends to corresponding source words. It improves source-target alignment and preserves input context while generating output.

**Reference:** GenAI U1.pdf, pp. 121–128, 166.

---

## Q17. [6 Marks]

### Question

Describe the architecture of Generative Adversarial Network (GAN) and identify any three applications of GAN.

### Answer

A GAN uses two competing networks. `z → G → Fake sample → D → Real/fake`; real samples also enter D. G maps random noise to synthetic data. D distinguishes real samples from generated ones. Alternate training of D and G drives G to approximate the real data distribution. **Applications:** (1) realistic image synthesis, (2) image enhancement/super-resolution, (3) synthetic training-data augmentation. D is generally discarded for generation once G is trained.

**Reference:** GenAI U1.pdf, pp. 60–66.

---

## Q18. [7 Marks]

### Question

Explain how does the Multi-Head Attention mechanism enhance the performance of Self-Attention?

### Answer

Self-attention uses one set of Q, K and V projections to produce contextual representations. **Multi-head attention** runs h learned projections in parallel: $head_i=\mathrm{softmax}((QW_i^Q)(KW_i^K)^T/\sqrt{d_k})(VW_i^V)$. Then $\mathrm{MHA}=\mathrm{Concat}(head_1,\ldots,head_h)W^O$.

`Q,K,V → [Head 1 | Head 2 | … | Head h] → Concatenate → Linear → Output`

Each head can attend to different positions and relationships (syntax, meaning, long-range references). Parallel subspaces increase representational flexibility without requiring each head to use full model dimension. Example: one head relates a noun to its verb; another relates it to an adjective. Multiple heads can improve context modeling, although improvement is not guaranteed in every task.

**Reference:** GenAI U1.pdf, pp. 104–116.

---

## Q19. [7 Marks]

### Question

Explain the architecture of a Variational Autoencoder with a neat diagram.

### Answer

A **VAE** is a probabilistic generative autoencoder.

`Input x → Encoder → μ, log σ² → Sample z → Decoder → Reconstructed x̂`  
`                               ε ~ N(0,I) ↗`

Encoder estimates $q_\phi(z\mid x)=N(\mu,\mathrm{diag}(\sigma^2))$. Reparameterization $z=\mu+\sigma\odot\epsilon$ permits gradient-based training. Decoder models $p_\theta(x\mid z)$. Minimize negative ELBO: $L=\mathbb E_q[-\log p_\theta(x\mid z)]+D_{KL}(q\|p)$. For standard normal prior, $D_{KL}=\tfrac12\sum_i(\mu_i^2+\sigma_i^2-\log\sigma_i^2-1)$. Reconstruction preserves input detail; KL encourages a regular latent space. To generate, sample $z\sim N(0,I)$ and decode.

**Reference:** GenAI U1.pdf, pp. 21–24, 49–51 (KL formula corrected).

---

## Q20. [7 Marks]

### Question

Why is positional encoding necessary in Transformers, and how does it compensate for the lack of sequential order in the architecture?

### Answer

Self-attention processes all tokens in parallel and does not inherently encode order. Without position information, rearranging tokens simply rearranges corresponding outputs in unmasked self-attention. **Positional encoding** adds a position-dependent vector to each embedding: $X_{pos}=E_{pos}+PE_{pos}$. Original sinusoidal encoding: $PE(pos,2i)=\sin(pos/10000^{2i/d})$ and $PE(pos,2i+1)=\cos(pos/10000^{2i/d})$, where d is embedding dimension. Different frequencies encode positions and allow the model to learn relative distances. Example: “dog bites man” differs from “man bites dog.” Position vectors preserve this distinction while retaining parallel processing. Learned positional embeddings are another approach.

**Reference:** GenAI U1.pdf, pp. 131–155.

---

## Q21. [8 Marks]

### Question

Discuss the modern applications of GenAI in image synthesis.

### Answer

Image synthesis uses models such as GANs, VAEs and diffusion models to create visual content from learned data patterns. **Applications:** (1) text-to-image illustration and graphic design; (2) realistic faces and environments for games/film; (3) product mock-ups and advertising; (4) synthetic images for training computer vision models; (5) super-resolution and image restoration; (6) inpainting or filling missing regions; (7) virtual fashion and architectural visualization; (8) medical research data augmentation, subject to validation. Models may be conditioned on text, images or class labels. Limitations include inconsistent details, bias, consent/copyright issues and the need to validate synthetic medical images. These application examples extend the introductory lecture material.

**Reference:** GenAI U1.pdf, pp. 60–66, 79; Atkinson, Large Language Models ConceptsAtkinson.pdf, PDF pp. 18–22.

---

## Q22. [8 Marks]

### Question

Explain the architecture and working of Generative Adversarial Networks (GANs). Discuss the roles of Generator and Discriminator in image generation.

### Answer

A GAN contains a generator G and discriminator D.

`Noise z → Generator → Synthetic image ─┐`  
`Real training images ─────────────────┴→ Discriminator → P(real)`

G learns a mapping from latent noise to image pixels. D outputs the probability an image is real. Training alternates: sample real images and noise, generate fake images, update D using real/fake binary labels, then update G using D's feedback while D remains fixed. Objective: $\min_G\max_D[\mathbb E_x\log D(x)+\mathbb E_z\log(1-D(G(z)))]$. A common practical G loss is $-\mathbb E_z\log D(G(z))$. With successful learning, generated images resemble training data. GANs can synthesize faces, augment datasets and enhance images; mode collapse and unstable training are limitations.

**Reference:** GenAI U1.pdf, pp. 60–70.

---

## Q23. [8 Marks]

### Question

Describe the working of Vanilla GAN with suitable mathematical formulation and architecture diagram.

### Answer

**Vanilla GAN** is the basic adversarial generative model, often implemented with fully connected networks.

`z ~ p(z) → G(z) → Fake x ─┐`  
`x ~ p_data ───────────────┴→ D(x or G(z)) → Real probability`

The discriminator maximizes $V(D,G)=\mathbb E_{x\sim p_{data}}\log D(x)+\mathbb E_{z\sim p_z}\log(1-D(G(z)))$. G minimizes this objective; D loss is $-V$. Practical non-saturating generator loss: $L_G=-\mathbb E_z\log D(G(z))$. Steps: initialize networks; sample real x/noise z; update D on real and fake; freeze D and update G; repeat. At ideal equilibrium $p_g=p_{data}$ and $D(x)=1/2$. Inference uses G alone. Example: generating handwritten digit images from noise.

**Reference:** GenAI U1.pdf, pp. 60–70; supplementary: Goodfellow et al. (2014), https://proceedings.neurips.cc/paper_files/paper/2014/hash/f033ed80deb0234979a61f95710dbe25-Abstract.html.

---

## Q24. [8 Marks]

### Question

Explain the following regularized Autoencoders: i) Sparse Autoencoders ii) Denoising Autoencoders iii) Regularizing by penalizing derivatives.

### Answer

Regularization prevents an autoencoder from simply copying inputs. **(i) Sparse AE:** penalizes activations, $L=L_{rec}+\lambda\|h\|_1$, encouraging a few active features. **(ii) Denoising AE:** corrupt input $\tilde{x}\sim q(\tilde{x}\mid x)$, encode and reconstruct clean x; minimize $\mathbb E\|x-g(f(\tilde{x}))\|^2$. It learns robustness to noise. **(iii) Contractive AE (penalizing derivatives):** minimize $L=L_{rec}+\lambda\|J_f(x)\|_F^2$, where $J_f=\partial f/\partial x$ is encoder Jacobian. Small derivatives make latent features insensitive to small input changes.

`Sparse: x → sparse h → x̂; Denoising: x → x̃ → h → x̂; Contractive: x → h (Jacobian penalty) → x̂`. The third method is supplemented by the contractive AE literature.

**Reference:** GenAI U1.pdf, pp. 38–48; supplementary: Rifai et al. (2011), https://mlanthology.org/icml/2011/rifai2011icml-contractive/.

---

## Q25. [8 Marks]

### Question

Explain the purpose of using stochastic encoders and decoders in autoencoders.

### Answer

Deterministic encoders/decoders map to fixed outputs; **stochastic** versions model distributions. Encoder: $z\sim q_\phi(z\mid x)$; decoder: $\hat{x}\sim p_\theta(x\mid z)$. Gaussian encoder predicts μ and σ and samples $z=\mu+\sigma\odot\epsilon$. A decoder may output probabilities (e.g. Bernoulli for binary pixels) rather than only point estimates. This captures uncertainty, allows multiple plausible reconstructions, encourages smooth latent representations when properly regularized, and enables new data generation by sampling latent variables. VAE training uses reconstruction negative log-likelihood plus KL regularization. Example: a face image can encode variations in expression and pose rather than a single fixed latent point. Stochasticity alone does not guarantee meaningful sampling; distributional training is required.

**Reference:** GenAI U1.pdf, pp. 21–24, 49–55.

---

## Q26. [8 Marks]

### Question

Explain the Transformer architecture with a neat block diagram.

### Answer

The original **Transformer** is an attention-based encoder-decoder architecture without recurrence.

```text
ENCODER                         DECODER
Source tokens                   Shifted target tokens
    ↓                                ↓
Embedding + position            Embedding + position
    ↓                                ↓
┌─ Encoder block ──────────┐    ┌─ Decoder block ──────────┐
│ Self-attention            │    │ Masked self-attention    │
│ Add & Norm                │    │ Add & Norm               │
│ Feed-forward network      │    │ Cross-attention ← K,V    │
│ Add & Norm                │    │ Add & Norm               │
└──────────┬───────────────┘    │ Feed-forward network     │
           ↓ (repeat N)         │ Add & Norm               │
      Encoder memory ──K,V─────→└──────────┬───────────────┘
             (to cross-attention)           ↓ (repeat N)
                                       Linear + Softmax
                                            ↓
                                   Next-token probabilities
```

Encoder self-attention models source relationships. Decoder causal masking prevents access to future target tokens; cross-attention uses decoder Q and encoder K,V. FFNs transform each token independently. Residual connections and normalization support stable training. Positional encodings provide order. Train using cross-entropy on target tokens; generate autoregressively until an end condition.

**Reference:** GenAI U1.pdf, pp. 94–96, 117–155, 159–175.

---

## Q27. [8 Marks]

### Question

Write and explain the steps of self-attention mechanism.

### Answer

**Self-attention algorithm:** (1) Input embedding matrix $X\in\mathbb R^{n\times d}$. (2) Compute learned projections $Q=XW_Q,K=XW_K,V=XW_V$. (3) Compute pairwise similarity scores $QK^T$. (4) Divide by $\sqrt{d_k}$ to prevent extreme logits. (5) Apply row-wise softmax to obtain normalized weights $A$. (6) Multiply $A$ with V to obtain contextual output $Z$. Thus $Z=\mathrm{softmax}(QK^T/\sqrt{d_k})V$. (7) Pass to next layer (typically projection, residual and normalization).

`X → Q/K/V → Scaled scores → Softmax → Weighted sum → Z`

Example: “bank” attends to “river” in “river bank,” but to “money” in “bank account.” Each output represents a token in context.

**Reference:** GenAI U1.pdf, pp. 94–96, 102–103.

---

## Q28. [10 Marks]

### Question

Describe the architecture of an Autoencoder, highlighting the encoder and decoder components. How does the network reconstruct input data?

### Answer

An **autoencoder** is a neural network trained to reproduce its input, learning a useful latent representation without external labels.

`Input x (n) → Encoder fθ → Latent h (m) → Decoder gφ → Reconstruction x̂ (n)`

**Encoder:** transforms input through learned layers, e.g. $h=f_\theta(x)$. **Bottleneck:** stores compact or regularized features. **Decoder:** reconstructs $\hat{x}=g_\phi(h)$. Training: forward-pass input, compute reconstruction error $L=\frac1n\sum_j(x_j-\hat{x}_j)^2$ (or suitable likelihood loss), backpropagate gradients and update encoder/decoder weights. Repeat until reconstruction improves. Example: image dimensions 784→256→64→32→64→256→784. Undercomplete bottleneck prevents easy copying; sparse and denoising variants impose other constraints. Applications include compression, denoising, feature extraction and anomaly detection. Ordinary AE reconstruction is not the same as reliable generation from random latent samples.

**Reference:** GenAI U1.pdf, pp. 14–20, 25–37, 59.

---

## Q29. [10 Marks]

### Question

Discuss the concept of Generative Adversarial Networks (GANs) in deep learning. How do GANs enable the generation of new data that is indistinguishable from real data?

### Answer

GANs are generative deep-learning models that train G and D in a two-player adversarial game.

`Noise z → G → Generated samples ─┐`  
`Real samples x ──────────────────┴→ D → Probability real`

G learns to create plausible data; D learns to distinguish generated from real. Objective $\min_G\max_D V(D,G)$ with $V=\mathbb E_{p_{data}}\log D(x)+\mathbb E_{p_z}\log(1-D(G(z)))$. Alternate training: sample both types of data, update D's binary classification loss, freeze D and update G using its feedback. Repeat. When $p_g=p_{data}$ under ideal conditions, optimal D cannot distinguish sources and predicts 0.5. At inference only G is required. Example: a GAN trained on digit images can generate unseen digit-like images. Advantages: realistic samples and no explicit data likelihood. Limitations: mode collapse, instability, sensitivity to tuning and possible memorization; real training does not guarantee perfect equilibrium.

**Reference:** GenAI U1.pdf, pp. 60–70.

---

## Q30. [10 Marks]

### Question

Explore the generation of images using Variational Autoencoders (VAEs). How do VAEs differ from traditional Autoencoders in generating diverse and realistic images?

### Answer

VAE generates images by learning a probabilistic latent space.

`Image x → Encoder → μ,σ → z = μ+σ⊙ε → Decoder → x̂`

Encoder estimates $q_\phi(z\mid x)$; decoder models $p_\theta(x\mid z)$. Optimize reconstruction loss plus $D_{KL}(q_\phi(z\mid x)\|N(0,I))$. At generation time sample $z\sim N(0,I)$ and decode; different z produce varied images. Smooth latent interpolation can change attributes such as digit shape.

| Traditional AE | VAE |
|---|---|
| Deterministic latent code | Latent distribution |
| Reconstruction objective | Reconstruction + KL |
| Latent space not necessarily regular | Regularized toward prior |
| Mainly reconstruction/features | Reconstruction and generation |

VAEs enable diversity and controlled interpolation but may produce blurrier images than GANs depending on decoder and objective. A standard AE can reconstruct accurately yet generate unrealistic samples from random codes.

**Reference:** GenAI U1.pdf, pp. 21–24, 49–55.

---

## Q31. [10 Marks]

### Question

Illustrate the under-completeness with respect to auto-encoders and explain by considering the general structure of an autoencoder.

### Answer

An **undercomplete autoencoder** restricts latent dimension to less than input dimension: $m<n$.

`x₁…xₙ → Encoder layers → h₁…hₘ (m<n) → Decoder layers → x̂₁…x̂ₙ`

Encoder $h=f_\theta(x)$ compresses data; decoder $\hat{x}=g_\phi(h)$ reconstructs it. Train end-to-end with $L=\|x-g_\phi(f_\theta(x))\|^2$. The bottleneck prevents trivial copying of arbitrary inputs, encouraging retention of major features; capacity still matters because a powerful model can memorize training examples. Example: 784→256→64→32→64→256→784 for a 28×28 image. A linear AE with squared loss learns a principal subspace under suitable conditions; nonlinear AEs can learn more complex manifolds. Advantages: compact codes, feature extraction, compression. Limitation: an excessively narrow bottleneck loses details.

**Reference:** GenAI U1.pdf, pp. 28–37.

---

## Q32. [10 Marks]

### Question

Mention the use of de-noising auto-encoders. Explain with computational graph that learns from reconstruction distribution.

### Answer

A **denoising autoencoder (DAE)** learns to reconstruct clean data from a corrupted input. Uses: image denoising, signal restoration, robust representation learning and preprocessing.

```text
Clean x ───────────────────────────────────────────┐
   ↓ corruption q(x̃|x)                             │ target
Noisy x̃ → Encoder f → h → Decoder p(x|h) ─────────→ Loss
                                  (distribution)     ↓
                                              Backpropagation
```

Sample corrupted $\tilde{x}$ using Gaussian noise or masking. Compute $h=f_\theta(\tilde{x})$. Decoder estimates reconstruction distribution $p_\phi(x\mid h)$. Minimize $-\mathbb E_{x,\tilde{x}}\log p_\phi(x\mid f_\theta(\tilde{x}))$ (MSE for fixed-variance Gaussian). Backpropagate against clean x, not noisy input. The network learns to remove corruption and preserve meaningful features. During inference, noisy input produces a cleaned reconstruction; unfamiliar corruption may reduce performance.

**Reference:** GenAI U1.pdf, pp. 43–48; supplementary: https://www.deeplearningbook.org/contents/autoencoders.html.

---

## Q33. [10 Marks]

### Question

Explain in detail the self-attention and multi head attention mechanisms in transformers.

### Answer

**Self-attention** contextualizes each token by attending to tokens in the same sequence. Given X, compute $Q=XW_Q,K=XW_K,V=XW_V$. Scores $S=QK^T/\sqrt{d_k}$, row-wise weights $A=\mathrm{softmax}(S)$ and context $Z=AV$. Scaling avoids saturated softmax. Encoder attention is unmasked; decoder self-attention uses a causal mask.

`X → Q,K,V → Scaled dot products → Softmax → Weighted V`

**Multi-head attention:** for head i, $head_i=\mathrm{Attention}(QW_i^Q,KW_i^K,VW_i^V)$; concatenate and project: $\mathrm{MHA}=\mathrm{Concat}(head_1,\ldots,head_h)W^O$.

`Q,K,V → Parallel attention heads → Concatenate → Linear projection`

Different heads can focus on grammatical, semantic or long-range relationships. Example: in “The cat sat on the mat,” heads may model subject-verb and location associations. Advantages: parallel sequence processing, richer context and direct long-range interactions. Standard full attention requires quadratic score storage in sequence length.

**Reference:** GenAI U1.pdf, pp. 94–116.

---

## Q34. [10 Marks]

### Question

What is a Denoising Autoencoder? Explain its architecture and how it helps in learning robust feature representations.

### Answer

A **DAE** is a regularized autoencoder trained to restore uncorrupted inputs from noisy versions.

`Clean x → Add noise/mask → x̃ → Encoder → Latent h → Decoder → x̂`  
`Clean x ───────────────────────────────────────────────→ Compare with x̂`

Training: (1) take clean training samples; (2) corrupt each using Gaussian noise, masking or another noise process; (3) encode noisy inputs; (4) reconstruct with decoder; (5) minimize $L=\mathbb E\|x-g(f(\tilde{x}))\|^2$ against clean samples; (6) update parameters by backpropagation. Because noise changes across examples, identity copying is insufficient; the model learns stable structural patterns. Example: removing pixel noise from handwritten digits. Applications: image/audio restoration, feature learning and anomaly detection. Limitations: excessive or unfamiliar noise can destroy information; reconstruction is not guaranteed.

**Reference:** GenAI U1.pdf, pp. 42–48.

---

## Q35. [10 Marks]

### Question

Describe Encoder-Decoder Sequence-to-Sequence Architectures with the help of block diagram.

### Answer

An **encoder-decoder sequence-to-sequence model** maps an input sequence of length n to an output sequence of potentially different length m.

```text
Source x₁, x₂, …, xₙ → Encoder → Context / source states
                                           ↓
<BOS>, y₁, …, yₜ₋₁ ───────────────→ Decoder → yₜ
                                           ↖ repeat until EOS
```

Encoder reads source tokens and constructs contextual states (RNN/LSTM or Transformer). A basic recurrent model passes a fixed context; attention-based models allow the decoder to access all encoder states. Decoder uses the context and previous target tokens to predict $p(y_t\mid y_{<t},x)$. Sequence probability $p(y\mid x)=\prod_t p(y_t\mid y_{<t},x)$. Training commonly uses teacher forcing and cross-entropy; inference uses generated tokens. Example: English sentence → French sentence. Applications: translation, summarization and question answering. Attention reduces the fixed-context bottleneck.

**Reference:** GenAI U1.pdf, pp. 117–130; Atkinson textbook, sequence-to-sequence architecture discussion.

---

## Q36. [10 Marks]

### Question

Explain the concept of positional encoding in transformers and state their importance.

### Answer

**Positional encoding** supplies sequence-order information to attention-based models. Unlike RNNs, unmasked self-attention does not inherently distinguish permutations of token positions. The original Transformer adds a position vector to each token embedding: $x_{pos}=e_{pos}+PE(pos)$. For model dimension d, $PE(pos,2i)=\sin(pos/10000^{2i/d})$ and $PE(pos,2i+1)=\cos(pos/10000^{2i/d})$. Different frequencies encode positions; learned attention can exploit relative offsets.

`Tokens → Embeddings + positional vectors → Attention layers`

Example: “man bites dog” and “dog bites man” contain the same tokens but mean different things. Position signals enable order, syntax, sequence alignment and distance modeling while permitting parallel computation. Learned positional embeddings are an alternative. Encoding positions is important for both encoder input and decoder target sequences.

**Reference:** GenAI U1.pdf, pp. 131–155.

---

## Q37. [10 Marks]

### Question

What are Generative adversarial networks (GAN)? Explain the working principle of GAN with an example.

### Answer

A **Generative Adversarial Network** is a model that learns to produce synthetic samples through competition between generator and discriminator. G transforms random vector z into a fake sample; D estimates whether it is real.

`Noise z → G → Fake image ─┐`  
`Real image ───────────────┴→ D → Real/fake`

Train D using real and fake labels; then train G to fool D. Repeat alternating updates to improve both networks. Original objective: $\min_G\max_D[\mathbb E_x\log D(x)+\mathbb E_z\log(1-D(G(z)))]$. Ideally generated and real distributions match and D returns 0.5. **Example:** train on handwritten digit images; G initially outputs noise-like images, then learns digit strokes as D provides feedback. After training, sample random z to generate new digits. Applications: image synthesis, enhancement and augmentation. Limitations: mode collapse and unstable training.

**Reference:** GenAI U1.pdf, pp. 60–70.

---
