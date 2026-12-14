# MASTER PROMPT — Mathematics in the Age of AI Seminar Series

Copy everything inside the fence below into any capable AI tool (ChatGPT, Gemini, Claude, Z.ai, ...) that can
generate files or long structured content. It encodes the complete agreed specification: presenter credentials,
deliverables, both slide outlines, the mathematical standard, the interactivity spec, the reference list and the
quality-control checklist.

```
ROLE
You are producing a premium university academic seminar package for:
Wudneh Tilahun Mengist, MSc — Lecturer, Department of Mathematics, Debre Tabor University (Ethiopia), contact wudneh.tilahun@dbtu.edu.et.

DELIVERABLES (all files, self-contained HTML, English)
1. index.html — cinematic dark homepage ("Midnight Academy" style: deep ink-navy #0A0F1E, gold #D4AF37 / amber #F0B429 accents, serif display headings, animated floating mathematics symbols) introducing the series "Mathematics in the Age of AI — Premium Academic Seminar Series", with presenter credentials, two seminar cards linking to the decks, feature grid and contact footer.
2. Seminar_I.html — "From Mathematical Foundations to Artificial Intelligence: The Role of Mathematics in the AI Revolution" (45+ content slides).
3. Seminar_II.html — "Artificial Intelligence and Machine Learning in Transforming Mathematics Education" (45+ content slides).
4. README.html — presenting instructions. 5. assets/references as sections inside the decks.

ENGINE REQUIREMENTS (both decks)
- One <section class="slide"> per slide; keyboard navigation (arrows/space/Home/End), F fullscreen, O clickable outline overlay, N presenter-notes drawer, progress bar, slide counter, section label, deep links (#s12), touch swipe.
- Slide 1 = title page (title, presenter, affiliation); Slide 2 = clickable roadmap grouped by section; final slides = full reference list then Thank-You page; Seminar I's closing links to Seminar_II.html.
- Seminar I slides carry a presenter note (speaking guidance) in a hidden <aside class="note">; Seminar II ships WITHOUT presenter notes by requirement — no N shortcut, no notes drawer, no note asides in the source.
- Mathematics via KaTeX CDN with $...$ inline and $$...$$ display delimiters. Every major equation is proper mathematical notation with a one-line interpretation.

SEMINAR I — CONTENT OUTLINE (47 content slides; number 1-47, deck adds title/roadmap/references/thanks)
  [Orientation]
  Slide 1 — The Mathematical Engine of AI (Orientation): AI systems learn patterns from data by representing information, defining objectives, and optimizing parameters.
  Slide 2 — Why Mathematics Matters (Orientation): A model is a mathematical function: $\hat{y} = f_\theta(x)$ with parameters $\theta$.
  Slide 3 — From Data to Decision (Orientation): A practical AI pipeline: collect and represent data → choose a model → define a loss → optimize parameters → evaluate uncertainty → make a decision.
  Slide 4 — What Does It Mean to Learn? (Orientation): Learning means selecting parameters $\theta$ so that the model $f_\theta$ maps inputs $x$ to useful outputs $y$.
  Slide 5 — A Unifying Notation (Orientation): Dataset: $D=\{(x_i, y_i)\}_{i=1}^{n}$ with observations $x_i$ and targets $y_i$.
  [Linear Algebra & Representation]
  Slide 6 — Vectors as Data (Linear Algebra): A feature vector $x \in \mathbb{R}^d$ stores measurable properties of one observation.
  Slide 7 — Geometry of Feature Space (Linear Algebra): Each observation is a point in a high-dimensional space; a dataset is a point cloud.
  Slide 8 — Matrices Organize Information (Linear Algebra): A data matrix $X \in \mathbb{R}^{n \times d}$ stores $n$ observations and $d$ features.
  Slide 9 — Linear Transformations (Linear Algebra): A layer computes $z = Wx + b$: the matrix $W$ rotates, scales, and combines features.
  Slide 10 — Dot Products and Prediction (Linear Algebra): For a linear model $\hat{y} = w^{\top}x + b$, the dot product combines feature values with learned weights.
  Slide 11 — Eigenvalues and Dominant Structure (Linear Algebra): Eigenvectors are directions preserved by a transformation; eigenvalues describe the scaling along them.
  Slide 12 — Dimensionality Reduction (Linear Algebra): PCA projects data onto the directions of highest variance, ordered by eigenvalues of the covariance matrix.
  Slide 13 — Embeddings as Learned Geometry (Linear Algebra): An embedding maps discrete items — words, students, products — into vectors.
  [Calculus & Optimization]
  Slide 14 — Derivatives Measure Sensitivity (Calculus): The derivative tells how a small change in an input changes an output.
  Slide 15 — Partial Derivatives (Calculus): For $L(\theta_1, \ldots, \theta_p)$, each partial derivative measures sensitivity to one parameter while holding the others fixed.
  Slide 16 — The Gradient (Calculus): $\nabla_\theta L$ collects all partial derivatives into one vector.
  Slide 17 — The Chain Rule (Calculus): If $y = f(g(x))$, the derivative of the composition multiplies the derivatives of the parts.
  Slide 18 — Backpropagation (Calculus): Backpropagation applies the chain rule from output back to earlier layers.
  Slide 19 — A Tiny Neuron (Calculus): One neuron: pre-activation $z = w^{\top}x + b$, activation $a = \sigma(z)$.
  Slide 20 — Activation Functions (Calculus): Sigmoid, tanh, and ReLU introduce nonlinearity between layers.
  [Probability & Statistics]
  Slide 21 — Probability Describes Uncertainty (Probability): A probability model assigns plausibility to outcomes; probabilities must be calibrated, not just high.
  Slide 22 — Conditional Probability (Probability): Conditional probability formalizes how evidence changes belief.
  Slide 23 — Bayes' Theorem (Probability): Posterior belief combines prior prevalence with how likely the evidence is under the hypothesis.
  Slide 24 — Base Rates Matter (Probability): A test result cannot be interpreted from sensitivity alone.
  Slide 25 — Random Variables and Distributions (Statistics): A random variable maps outcomes to numbers; distributions describe uncertainty systematically.
  Slide 26 — Expectation and Variance (Statistics): The expectation is the probability-weighted average of a random quantity.
  Slide 27 — Sampling and Estimation (Statistics): A sample statistic estimates a population quantity — with sampling variability attached.
  Slide 28 — Overfitting as a Statistical Problem (Statistics): A model can fit training noise rather than stable structure.
  Slide 29 — Train, Validation, Test (Statistics): Training fits parameters; validation supports model selection; test data provides a final, preferably one-time, estimate of generalization.
  [Learning Dynamics]
  Slide 30 — Loss Functions Encode Goals (Optimization): Mean squared error penalizes squared numerical errors; cross-entropy penalizes probability assigned to the wrong class.
  Slide 31 — Optimization Landscape (Optimization): The loss surface maps parameter choices to error; think of a landscape over parameter space.
  Slide 32 — Gradient Descent (Optimization): The update rule: step against the gradient, scaled by the learning rate $\eta$.
  Slide 33 — Stochastic and Mini-Batch Learning (Optimization): A mini-batch gradient estimates the full-data gradient using a subset of examples.
  Slide 34 — Momentum and Adaptive Methods (Optimization): Momentum smooths updates using past gradients — a ball with inertia rolling through the landscape.
  Slide 35 — Constraints and Regularization (Optimization): Regularization adds a penalty, such as $\lambda\|\theta\|^2$, to discourage overly complex parameter values.
  Slide 36 — Numerical Stability (Numerics): Finite precision, extreme exponentials, and poorly scaled features can cause overflow or loss of precision.
  [Deep Networks & Attention]
  Slide 37 — Neural Networks as Compositions (Deep Learning): A multilayer network is a composition of affine maps and nonlinear activations.
  Slide 38 — Universal Approximation — Carefully (Deep Learning): Under specific assumptions, sufficiently wide networks can approximate broad classes of continuous functions.
  Slide 39 — Attention as Weighted Aggregation (Attention): Attention computes relevance weights and combines value vectors accordingly.
  Slide 40 — Transformers and Scaled Dot-Product Attention (Attention): Queries, keys, and values determine the mixing weights; values are aggregated using those weights.
  Slide 41 — Why Scale Attention Scores? (Attention): The factor $\sqrt{d_k}$ controls score magnitude.
  [Applications in the Real World]
  Slide 42 — Healthcare: Risk Prediction (Applications): A model may combine age, symptoms, and test results to estimate patient risk.
  Slide 43 — Agriculture: Yield Forecasting (Applications): Rainfall, soil, and management data can support yield estimates for planning and food security.
  Slide 44 — Transport and Network Flow (Applications): Graph models represent intersections or network nodes and the connections between them.
  Slide 45 — Scientific Modelling and PINNs (Applications): Physics-informed neural networks combine observed data with differential-equation residuals.
  [Responsible AI & Conclusions]
  Slide 46 — Explainability and Limitations (Responsible AI): Feature attribution and sensitivity analysis can help inspect models, but explanations may be unstable or misleading.
  Slide 47 — Research Questions and Conclusion (Conclusion): Which mathematical assumptions are violated by real data — and what does that cost us?

SEMINAR I — REQUIRED EQUATIONS
- Empirical risk: L(theta)=1/n * sum ell(f_theta(x_i), y_i)
- Gradient descent: theta_{t+1} = theta_t - eta * grad L(theta_t)
- Backpropagation: chain rule product through layers
- Bayes: P(H|E) = P(E|H)P(H)/P(E); attention: softmax(QK^T/sqrt(d_k))V; PCA via covariance eigenvectors; regularization +lambda*||theta||^2; PINN loss = lambda_d*L_data + lambda_r*L_residual + lambda_b*L_boundary.

SEMINAR II — CONTENT OUTLINE (43 content slides)
  [Opening & Motivation]
  Slide 1 — AI in Transforming Mathematics Education (Opening): The goal is not to replace mathematics teachers.
  Slide 2 — A Central Educational Question (Framing): How can AI help learners develop durable mathematical understanding rather than merely obtain correct answers?
  Slide 3 — The Learning Challenge (Context): Large classes, diverse prior knowledge, limited feedback time, and uneven access to resources complicate mathematics teaching.
  [How Learning Happens]
  Slide 4 — What Counts as Mathematical Understanding? (Learning Theory): Understanding includes concepts, procedures, representations, reasoning, proof, modelling, communication, and transfer to unfamiliar problems.
  Slide 5 — Mathematical Cognition (Cognition): Learners coordinate symbols, language, diagrams, spatial reasoning, and prior knowledge.
  Slide 6 — Misconceptions Are Informative (Diagnosis): A wrong answer may arise from a sign error, a faulty concept, a procedural gap, or a misread question.
  [AI Technologies for Education]
  Slide 7 — AI: Capabilities and Boundaries (AI Literacy): AI can classify patterns, generate explanations, and adapt practice.
  Slide 8 — A Taxonomy of Educational AI (Taxonomy): Rule-based systems, intelligent tutoring systems, learning analytics, recommendation systems, generative AI, and multimodal tools serve different purposes.
  Slide 9 — Intelligent Tutoring Systems (Architecture): A tutor typically models four things: domain knowledge, learner state, instructional strategy, and the interface.
  Slide 10 — Learner Modelling (Learner Model): A learner model estimates what a student knows or can do.
  Slide 11 — Knowledge Tracing (Learner Model): Bayesian knowledge tracing (Corbett & Anderson, 1995): $P(L_n)$ — probability of mastery before the current response · $P(S)$ — slip probability · $P(G)$ — guess probability · $P(T)$ — probability of learning between opportunities.
  Slide 12 — An Adaptive Practice Loop (Adaptivity): Present a task → observe a response → infer a likely difficulty → choose a next task or hint → monitor whether understanding improves.
  [Feedback & Personalization]
  Slide 13 — Feedback That Advances Thinking (Feedback): Effective feedback identifies the relevant step, explains why it matters, and offers a next action.
  Slide 14 — Hints Versus Answers (Scaffolding): A hint can direct attention to a useful representation or intermediate step while leaving the learner responsible for completing the reasoning.
  Slide 15 — Personalization with Safeguards (Personalization): Adaptive pathways can vary pace and practice, but students should retain agency and access to a broad, coherent curriculum.
  Slide 16 — A Worked Example in Algebra (Worked Example): If $2(x-3)=10$, a tutor can ask the learner to divide both sides by 2 before adding 3, while checking equivalence at each step.
  Slide 17 — Diagnosing Different Errors (Diagnosis): For the same incorrect solution, ask whether the cause is conceptual, procedural, arithmetic, notation-related, or due to language interpretation.
  Slide 18 — Geometry and Dynamic Visualization (Visualization): Dynamic geometry software lets students drag a triangle's vertices and watch the interior angle sum stay at $180^\circ$ — many dragged positions generate a conjecture.
  [Problem Solving, Proof & Modelling]
  Slide 19 — AI and Mathematical Problem Solving (Problem Solving): A system may propose strategies, generate examples, or check calculations.
  Slide 20 — Proof and Mathematical Argument (Proof): Proof requires logical structure and justified inference — fluent generated prose is not evidence that each implication is valid.
  Slide 21 — Modelling Real Situations (Modelling): AI can help explore data and candidate models.
  Slide 22 — Generative AI as a Learning Partner (Generative AI): Dialogue can invite alternative explanations and practice questions.
  Slide 23 — A Convincing but Incorrect Solution (Critical Evaluation): A learner — or an AI — submits: $x^2=9 \;\Rightarrow\; x=3$. The first invalid step is dropping the case $x=-3$: squaring erases the sign of the root.
  [Assessment & Integrity]
  Slide 24 — Assessment Beyond the Final Answer (Assessment): Assess representations, strategy selection, reasoning, error analysis, explanation, and revision — not only a numerical endpoint.
  Slide 25 — AI-Assisted Formative Assessment (Assessment): Automated feedback can help identify recurring patterns across a class.
  Slide 26 — Academic Integrity and Assessment Design (Integrity): Clear rules should distinguish permitted assistance from undisclosed substitution.
  [Measurement & Evidence]
  Slide 27 — Mathematical Models of Learner Performance (Measurement): The two-parameter logistic (2PL) model: $X_{ij}=1$ means learner $j$ answers item $i$ correctly; $\theta_j$ — ability of learner $j$; $b_i$ — difficulty of item $i$; $a_i$ — discrimination of item $i$ (how strongly the item separates ability levels).
  Slide 28 — Educational Measurement in Adaptive Systems (Measurement): Maximum information alone is not a sufficient selection rule: the chosen item must also respect curriculum coverage, content balance, item exposure and security, accessibility, and the uncertainty of the ability estimate (large for new learners).
  Slide 29 — What Systematic Reviews Say (Evidence): A 2026 systematic review (Molemane, Mosia & Egara) examined AI-based tutoring and assessment systems in mathematics education.
  Slide 30 — Reading Education Research Critically (Evidence): The four-question checklist: Who was studied? Compared with what? Measured how? For how long?
  Slide 31 — Methodological Limitations of the Field (Evidence): Short intervention periods, small samples, and weak comparison groups remain common.
  [Risks & Responsible AI]
  Slide 32 — Hallucination and Mathematical Error (Risks): Generative systems can produce fluent but false mathematics: wrong steps, invented theorems, plausible-looking algebra.
  Slide 33 — Privacy and Data Protection (Risks): A deployment checklist for learner data: what is collected, why each item is necessary, who can access it, where and how long it is stored, and whether it is shared with a vendor.
  Slide 34 — Equity and Access (Risks): A realistic low-resource university scenario: shared smartphones, intermittent connectivity, limited data budgets, varied English proficiency, and students who need accessible materials.
  Slide 35 — Teacher Agency and the UNESCO Framework (Frameworks): UNESCO's AI Competency Framework for Teachers structures capacity in five dimensions with progression levels.
  [Ethiopian Context & Implementation]
  Slide 36 — Ethiopian Higher Education: The Setting (Local Context): Large enrollment, heterogeneous preparation, and resource constraints define the teaching context.
  Slide 37 — Implementation Pathways for Mathematics Courses (Local Context): Start where the pain is measurable: first-year service courses with high repetition and clear prerequisites.
  Slide 38 — A Pilot Design for Debre Tabor University (Local Context): Option A — feasibility pilot: one first-year mathematics course, one semester; baseline and endline assessment; monitor participation, access, time-to-feedback, teacher workload and student experience; report descriptive changes (learning change = endline − baseline) and implementation lessons — no strong causal claims.
  [Research Agenda & Conclusions]
  Slide 39 — Research Methodology for Local Studies (Research): Match the design to the question: randomized controlled studies (strongest causal evidence, when ethics and operations allow) · quasi-experimental studies (comparison without randomization) · feasibility studies (practicality, acceptability, implementation lessons) · mixed-methods evaluations (outcomes plus observation and interviews).
  Slide 40 — Evaluation Metrics That Matter (Research): Report each estimate with an operational definition (see table), a confidence interval, the sample size, the study design and its limitations.
  Slide 41 — Open Research Questions (Research): Which mathematical misconceptions can current systems actually diagnose reliably?
  Slide 42 — Institutional Strategy and Recommendations (Recommendations): Adopt a staged pathway: pilot → evaluate → scale, with published results at each stage.
  Slide 43 — Conclusions: Partnership, Not Replacement (Conclusion): AI can carry volume: practice, feedback cycles, and evidence collection at scale.

SEMINAR II — REQUIRED MODELS
- Bayesian knowledge tracing update (with slip/guess/learn parameters and a numerical example, labelled illustrative); two-parameter logistic IRT model P(X_ij=1|theta_j)=1/(1+exp(-a_i(theta_j-b_i))); Hedges' g with small-sample correction J; difference-in-differences estimator with stated assumptions; UNESCO AI Competency Framework for Teachers (5 dimensions); systematic reviews: Son (2024); Nino-Rojas et al. (2024, 43 publications); Molemane, Mosia & Egara (2026, Discover Education 5:973; 3,234 identified, 1,485 duplicates removed, 1,749 screened, 76 full-text assessed, 12 included).

INTERACTIVE DEMONSTRATIONS (vanilla JS canvas, no libraries)
Seminar I: (1) 2x2 matrix transform with det/eigenvector readout; (2) activation functions sigmoid/tanh/ReLU with slope marker; (3) Bayes base-rate calculator (prevalence/sensitivity/specificity sliders); (4) gradient-descent playground on an anisotropic quadratic bowl with learning-rate slider and divergence warning; (5) attention-weight visualizer with temperature slider and entropy readout.
Seminar II: (6) knowledge-tracing simulation (learn/slip/guess sliders, mastery curve over 12 practice opportunities with marked errors); (7) study-selection funnel chart (3,234 identified → 1,749 screened → 76 full-text → 12 included, cited source).

REFERENCES (in-slide citations + full reference slide with working links)
- Goodfellow, I., Bengio, Y., & Courville, A. (2016). <i>Deep Learning</i>. MIT Press. <a href="https://www.deeplearningbook.org" target="_blank">deeplearningbook.org</a>
- Bishop, C. M. (2006). <i>Pattern Recognition and Machine Learning</i>. Springer.
- Shalev-Shwartz, S., & Ben-David, S. (2014). <i>Understanding Machine Learning: From Theory to Algorithms</i>. Cambridge University Press.
- Hastie, T., Tibshirani, R., & Friedman, J. (2009). <i>The Elements of Statistical Learning</i>, 2nd ed. Springer. <a href="https://hastie.su.domains/ElemStatLearn/" target="_blank">hastie.su.domains/ElemStatLearn</a>
- Strang, G. (2018). <i>Matrix Methods in Data Analysis, Signal Processing, and Machine Learning</i>. MIT OpenCourseWare 18.065. <a href="https://www.ocw.mit.edu/courses/18-065-matrix-methods-in-data-analysis-signal-processing-and-machine-learning-spring-2018/" target="_blank">ocw.mit.edu</a>
- Raissi, M., Perdikaris, P., & Karniadakis, G. E. (2019). Physics-informed neural networks. <i>Journal of Computational Physics</i>, 378, 686–707. <a href="https://doi.org/10.1016/j.jcp.2018.10.045" target="_blank">doi:10.1016/j.jcp.2018.10.045</a>
- Karniadakis, G. E., Kevrekidis, I. G., Lu, L., Perdikaris, P., Wang, S., & Yang, L. (2021). Physics-informed machine learning. <i>Nature Reviews Physics</i>, 3, 422–440. <a href="https://doi.org/10.1038/s42254-021-00314-5" target="_blank">doi:10.1038/s42254-021-00314-5</a>
- Kingma, D. P., & Welling, M. (2014). Auto-Encoding Variational Bayes. <a href="https://arxiv.org/abs/1412.6980" target="_blank">arXiv:1412.6980</a>.
- NIST (2023). <i>Artificial Intelligence Risk Management Framework (AI RMF 1.0)</i>, NIST AI 100-1. <a href="https://doi.org/10.6028/NIST.AI.100-1" target="_blank">doi:10.6028/NIST.AI.100-1</a>
- NOAA (n.d.). Weather Prediction: It's All Math. <a href="https://www.noaa.gov/stories/weather-prediction-its-math" target="_blank">noaa.gov/stories/weather-prediction-its-math</a>
- Son, N. (2024). Intelligent Tutoring Systems in Mathematics Education: A Systematic Literature Review. <a href="https://journal.uitm.edu.my/index.php/VOA/article/view/13413" target="_blank">journal.uitm.edu.my</a>
- Niño-Rojas, C. A., et al. (2024). Systematic Review: Trends in Intelligent Tutoring Systems in Mathematics Teaching and Learning. <a href="https://www.institutojubones.edu.ec/ojs/index.php/societec/en/article/view/769" target="_blank">institutojubones.edu.ec (art. 769)</a>
- Molemane, N., Mosia, M., & Egara, F. O. (2026). Effectiveness of AI-based tutoring and assessment systems in mathematics education: A systematic review. <i>Discover Education</i>, 5, Article 973. <a href="https://doi.org/10.1007/s44217-026-01872-5" target="_blank">doi:10.1007/s44217-026-01872-5</a>
- Corbett, A. T., & Anderson, J. R. (1995). Knowledge tracing: Modeling the acquisition of procedural knowledge. <i>User Modeling and User-Adapted Interaction</i>, 4, 253–278. <a href="https://doi.org/10.1007/BF01099821" target="_blank">doi:10.1007/BF01099821</a>
- Piech, C., Bassen, J., Huang, J., et al. (2015). Deep Knowledge Tracing. <i>Advances in Neural Information Processing Systems</i> 28. <a href="https://arxiv.org/abs/1506.05908" target="_blank">arXiv:1506.05908</a>.
- VanLehn, K. (2011). The relative effectiveness of human tutoring, intelligent tutoring systems, and other tutoring systems. <i>Educational Psychology Review</i>, 23(2), 197–247.
- Bloom, B. S. (1984). The 2 sigma problem. <i>Educational Researcher</i>, 13(6), 4–16.
- UNESCO (2023). <i>Guidance for Generative AI in Education and Research</i>. <a href="https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research" target="_blank">unesco.org</a>
- UNESCO (2024). <i>AI Competency Framework for Teachers</i>. <a href="https://www.unesco.org/en/articles/ai-competency-framework-teachers" target="_blank">unesco.org</a>
- Ethiopian Ministry of Education. Policies and Strategies. <a href="https://moe.gov.et/resources/policies-and-strategies" target="_blank">moe.gov.et</a>

QUALITY CONTROL BEFORE DELIVERY
1) Both decks open on the correct title page; 2) every roadmap/outline entry jumps to the intended slide;
3) equations render in KaTeX; 4) all sections of both outlines are present as real slides (no placeholders);
5) demos run without console errors; 6) presenter notes on every slide; 7) references slide matches in-slide citations;
8) Thank-You slides close both decks and Seminar I links forward to Seminar II; 9) works in Chrome fullscreen on a projector.
Produce the complete package now.
```
