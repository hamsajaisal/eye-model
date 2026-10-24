# The Human Eye: Path of Light (Interactive 3D Model & Simulation)

An interactive, accessible 3D simulation of the human eye and the pathway of light, specifically designed for 10th Standard Biology (Kerala State / CBSE syllabus, based on Chapter 3 & Flowchart 3.2).

## Key Features

- **3D Cutaway Anatomical Model**: Visualizes the internal layers and chambers of the eyeball:
  - **Sclera & Cornea** (outer protective coat and primary refracting dome)
  - **Choroid, Iris & Pupil** (vascular tunic and light aperture regulation)
  - **Aqueous & Vitreous Chambers** (humors that nourish tissues and maintain spherical shape)
  - **Crystalline Biconvex Lens & Ciliary Muscles** (fine-focus accommodation)
  - **Retina with Yellow Spot (Macula) and Blind Spot** (photoreceptor screen and optic disc)
  - **Optic Nerve & Cerebrum (Brain)** (transmission of impulses and upright image perception)
- **Refracted Ray Optics**: Traces dynamic light rays originating from a lit candle through each refractive medium, showing genuine optical convergence and the **inverted real image** formed on the retina.
- **Iris & Pupil Light Adaptation (Page 80)**: Live demonstration of pupil dilation in dim light (radial muscle contraction) and constriction in intense light (circular muscle contraction).
- **Synchronized Flowchart Navigation**: Direct interactive link with the textbook's Flowchart 3.2:
  `Object → Cornea → Aqueous Humor → Pupil → Lens → Vitreous Humor → Retina → Optic Nerve → Brain`
- **Full Accessibility**:
  - Screen-reader announcements (`aria-live="polite"` and ARIA roles) for every step and interaction.
  - Built-in Voice Narration toggle using the Web Speech API to read explanations aloud during classroom presentations.
  - Keyboard navigation (<kbd>Space</kbd> for play/pause, <kbd>→</kbd> / <kbd>←</kbd> to change steps, <kbd>1</kbd>/<kbd>2</kbd>/<kbd>3</kbd> for pupil modes).
- **100% Offline Capable**: Bundled with local Three.js and OrbitControls libraries in the `lib/` directory.

## How to Run Locally

Simply double-click `index.html` to open it in any modern browser (Chrome, Edge, Firefox, Safari). No web server or installation is required!

## Deployment on GitHub Pages

1. Push this repository to GitHub.
2. In your repository settings, navigate to **Pages**.
3. Under **Build and deployment > Branch**, select `main` (or `master`) and `/ (root)`.
4. Click **Save**. Within a minute, your interactive eye simulation will be live at:
   `https://<your-username>.github.io/<repo-name>/`
