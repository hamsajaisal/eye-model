/**
 * The Human Eye: Path of Light (Class 10 Biology)
 * Interactive 3D Cutaway Eye Model & Light Pathway Simulation
 */

// --- Educational Data based on Textbook Flowchart 3.2 ---
const EYE_STEPS = [
  {
    id: 'object',
    title: 'Light from Object',
    shortName: 'Object (Candle)',
    badge: 'Light Source',
    desc: 'Light rays radiate in all directions from the object (the candle flame) and travel through the air towards the eye.',
    facts: [
      'Every visible object either emits light (like a candle flame or sun) or reflects light into our eyes.',
      'Light travels in straight lines through a uniform medium like air.'
    ],
    cameraPos: { x: -3.5, y: 1.5, z: 8.5 },
    targetPos: { x: -1.5, y: 0, z: 0 },
    activePart: 'candle',
    progressFraction: 0.15
  },
  {
    id: 'cornea',
    title: 'Cornea (First Refraction)',
    shortName: 'Cornea',
    badge: 'Front Window',
    desc: 'Light enters the eye through the cornea, a transparent, bulging curved membrane. The cornea bends (refracts) most of the incoming light rays.',
    facts: [
      'The cornea is the transparent anterior continuation of the sclera.',
      'It has no blood vessels; it absorbs oxygen directly from the air and nutrients from the aqueous humor.',
      'Because of its steep curve, the cornea provides nearly 70% to 80% of the eye’s total focusing power.'
    ],
    cameraPos: { x: -1.2, y: 0.8, z: 5.2 },
    targetPos: { x: -0.5, y: 0, z: 0 },
    activePart: 'cornea',
    progressFraction: 0.28
  },
  {
    id: 'aqueous',
    title: 'Aqueous Humor',
    shortName: 'Aqueous Humor',
    badge: 'Anterior Chamber Fluid',
    desc: 'Light passes through the watery aqueous humor filling the anterior chamber between the cornea and the lens.',
    facts: [
      'A watery fluid oozes out from blood capillaries and is reabsorbed back into the blood to maintain eye pressure.',
      'It supplies oxygen and vital nutrients to both the lens and the cornea.',
      'Maintains the front curvature and optical clarity of the eye.'
    ],
    cameraPos: { x: -0.8, y: 0.7, z: 4.8 },
    targetPos: { x: -0.3, y: 0, z: 0 },
    activePart: 'aqueous',
    progressFraction: 0.38
  },
  {
    id: 'pupil',
    title: 'Pupil & Iris Regulation',
    shortName: 'Pupil / Iris',
    badge: 'Light Aperture',
    desc: 'Light passes through the pupil, the circular opening in the center of the colored iris. The iris adjusts pupil diameter depending on light intensity.',
    facts: [
      'In dim light: Radial muscles of the iris contract, dilating (widening) the pupil to let more light in.',
      'In intense/bright light: Circular muscles contract, constricting (narrowing) the pupil to protect the retina.',
      'Normal human pupil size ranges from 2 mm to 3 mm in bright light, up to 7-8 mm in darkness.'
    ],
    cameraPos: { x: -0.5, y: 0.6, z: 4.5 },
    targetPos: { x: 0, y: 0, z: 0 },
    activePart: 'iris',
    progressFraction: 0.48
  },
  {
    id: 'lens',
    title: 'Crystalline Lens (Fine Focusing)',
    shortName: 'Crystalline Lens',
    badge: 'Biconvex Refractor',
    desc: 'The transparent, flexible biconvex lens fine-tunes the refraction, bending the light rays so they converge precisely onto the retina.',
    facts: [
      'Composed of elastic transparent fibers and proteins enclosed within a capsule.',
      'Ciliary muscles change the curvature of the lens (accommodation) to focus on near or distant objects.',
      'Forms a real, inverted (upside-down) and diminished image on the retina.'
    ],
    cameraPos: { x: 0.2, y: 0.5, z: 4.2 },
    targetPos: { x: 0.3, y: 0, z: 0 },
    activePart: 'lens',
    progressFraction: 0.60
  },
  {
    id: 'vitreous',
    title: 'Vitreous Humor',
    shortName: 'Vitreous Humor',
    badge: 'Posterior Chamber Gel',
    desc: 'Light travels through the large vitreous chamber filled with transparent, jelly-like vitreous humor.',
    facts: [
      'A clear, gelatinous fluid filling the space between the lens and the retina.',
      'Maintains the spherical shape and structural firmness of the eyeball.',
      'Allows light rays to pass freely without distortion.'
    ],
    cameraPos: { x: 1.0, y: 0.6, z: 4.6 },
    targetPos: { x: 1.0, y: 0, z: 0 },
    activePart: 'vitreous',
    progressFraction: 0.72
  },
  {
    id: 'retina',
    title: 'Image Formation on Retina',
    shortName: 'Retina',
    badge: 'Photoreceptor Screen',
    desc: 'Light rays converge on the retina to form an inverted, real image. Photoreceptor cells (rods & cones) convert light into electrical impulses.',
    facts: [
      'Rod cells: Contain rhodopsin; sensitive to dim light and darkness perception.',
      'Cone cells: Contain photopsin (iodopsin); detect colors and provide sharp vision in bright light.',
      'Yellow Spot (Macula): Center of the retina with maximum cone cells; provides greatest visual acuity.',
      'Blind Spot: Where the optic nerve begins; has no photoreceptors, hence no vision.'
    ],
    cameraPos: { x: 1.8, y: 0.6, z: 4.4 },
    targetPos: { x: 1.8, y: 0, z: 0 },
    activePart: 'retina',
    progressFraction: 0.86
  },
  {
    id: 'brain',
    title: 'Optic Nerve to Brain',
    shortName: 'Optic Nerve & Brain',
    badge: 'Sensory Perception',
    desc: 'Electrical impulses travel along optic nerve fibers to the visual cortex of the cerebrum in the brain, where the image is interpreted upright!',
    facts: [
      'The optic nerve carries impulses from about 125 million photoreceptor cells to the brain.',
      'The cerebrum decodes and processes binocular visual data, allowing depth perception (3D vision).',
      'The brain flips the upside-down retinal image so we perceive the world right-side up!'
    ],
    cameraPos: { x: 3.5, y: 1.2, z: 6.8 },
    targetPos: { x: 3.0, y: 0, z: 0 },
    activePart: 'optic_nerve',
    progressFraction: 1.0
  }
];

// All eye anatomical structures for quick browsing
const ANATOMY_PARTS = {
  candle: {
    name: 'Object (Candle)',
    role: 'Luminous Source of Light',
    summary: 'The source that emits light rays. Used in optics to demonstrate image formation, focal points, and inverted real images.',
    facts: ['Emits divergent light rays that enter through the pupil.', 'Inverted on the retina screen at the focal plane.']
  },
  cornea: {
    name: 'Cornea',
    role: 'Primary Refracting Window',
    summary: 'The clear, curved front dome of the eye. It protects internal structures and accounts for about 75% of the eye’s light-bending power.',
    facts: ['Transparent extension of the outer sclera.', 'Nourished by aqueous humor, avoiding light-scattering blood vessels.']
  },
  sclera: {
    name: 'Sclera',
    role: 'Outer Protective Coat',
    summary: 'The tough, white fibrous outer layer that covers the rear 5/6th of the eyeball, giving the eye its strength and shape.',
    facts: ['Known as the "white of the eye".', 'Provides attachment points for muscles that move the eye.']
  },
  iris: {
    name: 'Iris & Pupil',
    role: 'Aperture Diaphragm',
    summary: 'The colored muscular ring behind the cornea. Its central opening—the pupil—widens or narrows to regulate the amount of light entering.',
    facts: ['Circular muscles constrict the pupil in intense light.', 'Radial muscles dilate the pupil in dim light.']
  },
  aqueous: {
    name: 'Aqueous Humor',
    role: 'Front Chamber Fluid',
    summary: 'A clear, watery fluid that fills the anterior and posterior chambers between the cornea and the lens.',
    facts: ['Continuously produced from blood capillaries and reabsorbed.', 'Maintains intraocular pressure and provides nutrients.']
  },
  lens: {
    name: 'Crystalline Lens',
    role: 'Fine-Tuning Biconvex Lens',
    summary: 'A transparent, flexible biconvex structure made of proteins and fibers. It provides adjustable refraction for sharp focusing.',
    facts: ['Controlled by ciliary muscles and suspensory ligaments.', 'Flattens for distant vision and thickens for near vision (accommodation).']
  },
  vitreous: {
    name: 'Vitreous Humor',
    role: 'Main Chamber Jelly',
    summary: 'A transparent jelly-like substance filling the large cavity behind the lens, keeping the retina pressed flat against the choroid.',
    facts: ['Occupies about 80% of the eyeball’s volume.', 'Unlike aqueous humor, vitreous humor is not continuously replaced.']
  },
  choroid: {
    name: 'Choroid',
    role: 'Middle Vascular & Pigmented Layer',
    summary: 'A dark, vascular layer between the sclera and retina. It absorbs stray light to prevent reflections and nourishes the retina.',
    facts: ['Rich in blood vessels and dark melanin pigment.', 'Prevents internal reflection that would blur vision.']
  },
  retina: {
    name: 'Retina',
    role: 'Sensory Light Receptor Screen',
    summary: 'The innermost multi-layered tunic of the eye containing millions of photoreceptor cells (rods and cones).',
    facts: ['Forms an inverted, real, diminished image.', 'Rods function in dim light; Cones provide high acuity and color vision.']
  },
  yellow_spot: {
    name: 'Yellow Spot (Macula / Fovea)',
    role: 'Area of Sharpest Vision',
    summary: 'A small yellowish depression on the retina directly aligned with the visual axis, packed densely with cone photoreceptors.',
    facts: ['Provides maximum visual clarity and fine detail.', 'No rod cells are present at the center (fovea centralis).']
  },
  blind_spot: {
    name: 'Blind Spot (Optic Disc)',
    role: 'Area with No Vision',
    summary: 'The point on the retina where optic nerve fibers gather and exit the eyeball. Because there are no rods or cones here, it cannot sense light.',
    facts: ['Located slightly medial to the yellow spot.', 'Any light falling on this exact spot is not detected.']
  },
  optic_nerve: {
    name: 'Optic Nerve & Brain',
    role: 'Information Highway & Visual Processing',
    summary: 'A thick bundle of more than a million nerve fibers transmitting electrochemical signals from the retina to the cerebrum of the brain.',
    facts: ['Signals travel to the visual cortex in the occipital lobe.', 'The cerebrum processes and flips the inverted image upright!']
  }
};

// --- Application State ---
const state = {
  currentStepIndex: 0,
  isPlaying: false,
  playSpeed: 0.0035,
  rayProgress: 0.15,
  pupilMode: 'normal', // 'dim', 'normal', 'bright'
  pupilRadius: 0.42,   // normal: 0.42, dim: 0.65, bright: 0.22
  narrationEnabled: false,
  activePartKey: 'candle'
};

// --- DOM References ---
const canvasWrapper = document.getElementById('canvas-wrapper');
const srAnnouncements = document.getElementById('sr-announcements');
const flowchartTrack = document.getElementById('flowchart-track');
const stepNumberBadge = document.getElementById('step-number-badge');
const stepTitle = document.getElementById('step-title');
const stepDesc = document.getElementById('step-desc');
const anatomyName = document.getElementById('anatomy-name');
const anatomyRoleBadge = document.getElementById('anatomy-role-badge');
const anatomySummary = document.getElementById('anatomy-summary');
const anatomyFacts = document.getElementById('anatomy-facts');
const partsPillGrid = document.getElementById('parts-pill-grid');
const partTag = document.getElementById('part-tag');

const btnPrev = document.getElementById('btn-prev-step');
const btnPlayPause = document.getElementById('btn-play-pause');
const btnNext = document.getElementById('btn-next-step');
const btnNarrate = document.getElementById('btn-narrate');
const btnFullscreen = document.getElementById('btn-fullscreen');

const modeDim = document.getElementById('mode-dim');
const modeNormal = document.getElementById('mode-normal');
const modeBright = document.getElementById('mode-bright');

const viewCutaway = document.getElementById('view-cutaway');
const viewFront = document.getElementById('view-front');
const viewAngle = document.getElementById('view-angle');

// --- Three.js Globals ---
let scene, camera, renderer, controls;
let eyeGroup, candleGroup, brainGroup, rayGroup;
let pupilMesh, lensMesh, retinaMesh, invertedFlameMesh;
let rayTopLine, rayBottomLine, rayCenterLine;
let nervePulses = [];
let cameraTargetPos = new THREE.Vector3();
let cameraCurrentTarget = new THREE.Vector3();

// --- Initialize Scene ---
function initThree() {
  const width = canvasWrapper.clientWidth || window.innerWidth * 0.65;
  const height = canvasWrapper.clientHeight || window.innerHeight - 61;

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a0f1d);

  camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
  camera.position.set(-3.5, 1.5, 8.5);

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  canvasWrapper.appendChild(renderer.domElement);

  // OrbitControls for smooth inspection
  controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.maxDistance = 25;
  controls.minDistance = 2;
  controls.target.set(-1.5, 0, 0);
  cameraCurrentTarget.copy(controls.target);
  cameraTargetPos.copy(controls.target);

  // Lighting
  setupLighting();

  // Build 3D Models
  eyeGroup = new THREE.Group();
  candleGroup = new THREE.Group();
  brainGroup = new THREE.Group();
  rayGroup = new THREE.Group();

  scene.add(eyeGroup);
  scene.add(candleGroup);
  scene.add(brainGroup);
  scene.add(rayGroup);

  buildEyeModel();
  buildCandleModel();
  buildBrainModel();
  setupLightRays();

  // Window resize handler
  window.addEventListener('resize', onWindowResize);
}

// Lighting setup
function setupLighting() {
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);

  const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.9);
  dirLight1.position.set(5, 8, 8);
  scene.add(dirLight1);

  const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 0.4);
  dirLight2.position.set(-6, -4, 4);
  scene.add(dirLight2);

  // Soft warm glow from candle
  const candleLight = new THREE.PointLight(0xfbbf24, 1.8, 8);
  candleLight.position.set(-6.5, 1.0, 0);
  scene.add(candleLight);
}

// --- 3D Eye Model Construction ---
function buildEyeModel() {
  const eyeRadius = 2.0;

  // 1. Sclera (White Outer Coat, Cutaway Half Sphere)
  // Theta from 0 to PI cuts along the horizontal/sagittal plane so students see inside!
  const scleraGeo = new THREE.SphereGeometry(eyeRadius, 48, 32, 0, Math.PI * 2, Math.PI * 0.12, Math.PI * 0.88);
  const scleraMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.35,
    metalness: 0.05,
    side: THREE.DoubleSide
  });
  const scleraMesh = new THREE.Mesh(scleraGeo, scleraMat);
  scleraMesh.rotation.z = Math.PI * 0.5;
  scleraMesh.position.set(1.0, 0, 0);

  // 2. Cornea (Bulging transparent front dome)
  // Steeper curvature than sclera, protruding towards x = -0.8
  const corneaGeo = new THREE.SphereGeometry(1.25, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.38);
  const corneaMat = new THREE.MeshPhysicalMaterial({
    color: 0x93c5fd,
    transparent: true,
    opacity: 0.45,
    roughness: 0.1,
    transmission: 0.9,
    ior: 1.376, // Human cornea refractive index
    side: THREE.DoubleSide
  });
  const corneaMesh = new THREE.Mesh(corneaGeo, corneaMat);
  corneaMesh.rotation.z = -Math.PI * 0.5;
  corneaMesh.position.set(-0.35, 0, 0);
  corneaMesh.scale.set(1.0, 0.9, 0.9);

  // 3. Choroid (Dark Vascular Middle Layer)
  const choroidGeo = new THREE.SphereGeometry(eyeRadius - 0.05, 40, 24, 0, Math.PI * 2, Math.PI * 0.14, Math.PI * 0.84);
  const choroidMat = new THREE.MeshStandardMaterial({
    color: 0x271914,
    roughness: 0.8,
    side: THREE.BackSide
  });
  const choroidMesh = new THREE.Mesh(choroidGeo, choroidMat);
  choroidMesh.rotation.z = Math.PI * 0.5;
  choroidMesh.position.set(1.0, 0, 0);

  // 4. Retina (Inner sensory screen)
  const retinaGeo = new THREE.SphereGeometry(eyeRadius - 0.1, 40, 24, 0, Math.PI * 2, Math.PI * 0.16, Math.PI * 0.72);
  const retinaMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.6,
    metalness: 0.1,
    side: THREE.BackSide
  });
  retinaMesh = new THREE.Mesh(retinaGeo, retinaMat);
  retinaMesh.rotation.z = Math.PI * 0.5;
  retinaMesh.position.set(1.0, 0, 0);

  // Yellow Spot (Macula) at the exact optical focal center of the retina
  const maculaGeo = new THREE.CircleGeometry(0.22, 24);
  const maculaMat = new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide });
  const maculaMesh = new THREE.Mesh(maculaGeo, maculaMat);
  maculaMesh.rotation.y = -Math.PI * 0.5;
  maculaMesh.position.set(2.88, 0, 0); // At back wall

  // Blind Spot (Optic Disc) slightly off-center where optic nerve exits
  const blindSpotGeo = new THREE.CircleGeometry(0.18, 24);
  const blindSpotMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, side: THREE.DoubleSide });
  const blindSpotMesh = new THREE.Mesh(blindSpotGeo, blindSpotMat);
  blindSpotMesh.rotation.y = -Math.PI * 0.5;
  blindSpotMesh.position.set(2.82, -0.45, 0.3);

  // 5. Iris (Colored circular disc with variable pupil hole)
  const irisOuterRadius = 1.0;
  const irisGeo = new THREE.RingGeometry(state.pupilRadius, irisOuterRadius, 36);
  const irisMat = new THREE.MeshStandardMaterial({
    color: 0x3b82f6, // Vibrant blue/hazel iris
    roughness: 0.4,
    side: THREE.DoubleSide
  });
  pupilMesh = new THREE.Mesh(irisGeo, irisMat);
  pupilMesh.rotation.y = Math.PI * 0.5;
  pupilMesh.position.set(0.15, 0, 0);

  // 6. Crystalline Lens (Biconvex transparent lens)
  // We model a lathe biconvex lens geometry
  const lensProfile = [];
  const lensRadius = 0.75;
  const lensThickness = 0.45;
  for (let i = 0; i <= 24; i++) {
    const t = (i / 24) * Math.PI;
    const r = Math.sin(t) * lensRadius;
    const x = -Math.cos(t) * (lensThickness * 0.5);
    lensProfile.push(new THREE.Vector2(r, x));
  }
  const lensGeo = new THREE.LatheGeometry(lensProfile, 36);
  const lensMat = new THREE.MeshPhysicalMaterial({
    color: 0xa7f3d0,
    transparent: true,
    opacity: 0.65,
    roughness: 0.05,
    transmission: 0.95,
    ior: 1.41, // Human lens refractive index
    side: THREE.DoubleSide
  });
  lensMesh = new THREE.Mesh(lensGeo, lensMat);
  lensMesh.rotation.z = Math.PI * 0.5;
  lensMesh.position.set(0.65, 0, 0);

  // Ciliary body ring holding the lens
  const ciliaryGeo = new THREE.TorusGeometry(0.82, 0.08, 16, 36);
  const ciliaryMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.6 });
  const ciliaryMesh = new THREE.Mesh(ciliaryGeo, ciliaryMat);
  ciliaryMesh.rotation.y = Math.PI * 0.5;
  ciliaryMesh.position.set(0.65, 0, 0);

  // 7. Vitreous Humor (Transparent subtle gel filler)
  const vitreousGeo = new THREE.SphereGeometry(eyeRadius - 0.15, 32, 24);
  const vitreousMat = new THREE.MeshPhysicalMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: 0.12,
    roughness: 0.1,
    transmission: 0.9
  });
  const vitreousMesh = new THREE.Mesh(vitreousGeo, vitreousMat);
  vitreousMesh.position.set(1.0, 0, 0);

  // 8. Optic Nerve (Cylinder exiting from the blind spot towards the brain)
  const nerveCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(2.82, -0.45, 0.3),
    new THREE.Vector3(3.6, -0.6, 0.25),
    new THREE.Vector3(4.5, -0.4, 0.1),
    new THREE.Vector3(5.5, 0.2, 0.0)
  ]);
  const nerveGeo = new THREE.TubeGeometry(nerveCurve, 24, 0.22, 16, false);
  const nerveMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.6,
    metalness: 0.1
  });
  const nerveMesh = new THREE.Mesh(nerveGeo, nerveMat);

  // Inverted Flame Image on Retina Screen
  const invFlameGeo = new THREE.ConeGeometry(0.14, 0.35, 16);
  const invFlameMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
  invertedFlameMesh = new THREE.Mesh(invFlameGeo, invFlameMat);
  invertedFlameMesh.rotation.z = Math.PI; // Inverted (upside down)!
  invertedFlameMesh.position.set(2.85, -0.15, 0);
  invertedFlameMesh.visible = false; // Appears when light reaches retina

  // Add all parts to eye group
  eyeGroup.add(scleraMesh);
  eyeGroup.add(corneaMesh);
  eyeGroup.add(choroidMesh);
  eyeGroup.add(retinaMesh);
  eyeGroup.add(maculaMesh);
  eyeGroup.add(blindSpotMesh);
  eyeGroup.add(pupilMesh);
  eyeGroup.add(lensMesh);
  eyeGroup.add(ciliaryMesh);
  eyeGroup.add(vitreousMesh);
  eyeGroup.add(nerveMesh);
  eyeGroup.add(invertedFlameMesh);

  // Section Cutaway Slice Ring (showing textbook cross-section rim)
  const rimGeo = new THREE.RingGeometry(1.85, 2.0, 48);
  const rimMat = new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide });
  const rimMesh = new THREE.Mesh(rimGeo, rimMat);
  rimMesh.position.set(1.0, 0, 0);
}

// --- 3D Candle (Object) Model ---
function buildCandleModel() {
  const candleBaseX = -6.5;

  // Candle Body
  const bodyGeo = new THREE.CylinderGeometry(0.25, 0.28, 1.6, 24);
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.4 });
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  bodyMesh.position.set(candleBaseX, -0.4, 0);

  // Wick
  const wickGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.2, 8);
  const wickMat = new THREE.MeshBasicMaterial({ color: 0x1f2937 });
  const wickMesh = new THREE.Mesh(wickGeo, wickMat);
  wickMesh.position.set(candleBaseX, 0.45, 0);

  // Upright Flame (Yellow/Orange teardrop cone)
  const flameGeo = new THREE.ConeGeometry(0.18, 0.55, 16);
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
  const flameMesh = new THREE.Mesh(flameGeo, flameMat);
  flameMesh.position.set(candleBaseX, 0.75, 0);

  // Inner flame core (blue base)
  const coreGeo = new THREE.ConeGeometry(0.08, 0.22, 16);
  const coreMat = new THREE.MeshBasicMaterial({ color: 0x60a5fa });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  coreMesh.position.set(candleBaseX, 0.62, 0);

  candleGroup.add(bodyMesh);
  candleGroup.add(wickMesh);
  candleGroup.add(flameMesh);
  candleGroup.add(coreMesh);
}

// --- 3D Brain Visual Model ---
function buildBrainModel() {
  const brainX = 6.2;
  const brainY = 0.5;

  // Stylized Brain Cerebrum
  const brainGeo1 = new THREE.SphereGeometry(0.9, 24, 24);
  brainGeo1.scale(1.2, 0.9, 0.8);
  const brainMat = new THREE.MeshStandardMaterial({
    color: 0xc084fc, // Soft violet cerebrum
    roughness: 0.5,
    metalness: 0.1
  });
  const brainMesh = new THREE.Mesh(brainGeo1, brainMat);
  brainMesh.position.set(brainX, brainY, 0);

  // Visual cortex indicator glow
  const cortexGeo = new THREE.SphereGeometry(0.35, 16, 16);
  const cortexMat = new THREE.MeshBasicMaterial({ color: 0xa855f7 });
  const cortexMesh = new THREE.Mesh(cortexGeo, cortexMat);
  cortexMesh.position.set(brainX - 0.5, brainY - 0.1, 0);

  // Upright perceived candle icon inside the brain!
  const brainCandleGeo = new THREE.ConeGeometry(0.12, 0.35, 16);
  const brainCandleMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
  const brainCandle = new THREE.Mesh(brainCandleGeo, brainCandleMat);
  brainCandle.position.set(brainX, brainY + 0.15, 0.75); // Facing camera

  brainGroup.add(brainMesh);
  brainGroup.add(cortexMesh);
  brainGroup.add(brainCandle);

  // Neural pulse sparks along optic nerve
  for (let i = 0; i < 8; i++) {
    const pulseGeo = new THREE.SphereGeometry(0.08, 12, 12);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
    pulseMesh.visible = false;
    brainGroup.add(pulseMesh);
    nervePulses.push(pulseMesh);
  }
}

// --- Refracted Light Rays Setup ---
// We trace 2 main rays showing authentic optical refraction and image inversion:
// Ray 1: From Tip of Flame (y = 0.95)
// Ray 2: From Base of Flame / Candle top (y = 0.45)
// Ray 3: Optical axis center ray (y = 0.0)
let rayPointsTop = [];
let rayPointsBottom = [];
let rayPointsCenter = [];

function calculateRayTrajectories() {
  const objX = -6.5;
  const corneaX = -0.35;
  const lensFrontX = 0.55;
  const lensBackX = 0.75;
  const retinaX = 2.88;

  // Ray Top: starts at flame tip (y = +0.9)
  // Refracts at cornea -> through pupil -> refracts at lens -> crosses axis to retina at y = -0.3 (Inverted!)
  rayPointsTop = [
    new THREE.Vector3(objX, 0.9, 0),        // 0. Object
    new THREE.Vector3(corneaX, 0.42, 0),    // 1. Cornea surface
    new THREE.Vector3(0.15, 0.28, 0),       // 2. Aqueous / Pupil
    new THREE.Vector3(lensFrontX, 0.22, 0), // 3. Lens front
    new THREE.Vector3(lensBackX, 0.16, 0),  // 4. Lens back
    new THREE.Vector3(1.7, -0.05, 0),       // 5. Crossing axis in Vitreous
    new THREE.Vector3(retinaX, -0.28, 0)    // 6. Retina (Inverted flame tip)
  ];

  // Ray Bottom: starts at flame base (y = +0.45)
  // Refracts at cornea -> through pupil -> refracts at lens -> reaches retina at y = -0.05
  rayPointsBottom = [
    new THREE.Vector3(objX, 0.45, 0),
    new THREE.Vector3(corneaX, 0.15, 0),
    new THREE.Vector3(0.15, 0.08, 0),
    new THREE.Vector3(lensFrontX, 0.04, 0),
    new THREE.Vector3(lensBackX, 0.02, 0),
    new THREE.Vector3(1.7, -0.02, 0),
    new THREE.Vector3(retinaX, -0.05, 0)
  ];

  // Ray Center (Principal axis ray)
  rayPointsCenter = [
    new THREE.Vector3(objX, 0.65, 0),
    new THREE.Vector3(corneaX, 0.28, 0),
    new THREE.Vector3(0.15, 0.18, 0),
    new THREE.Vector3(lensFrontX, 0.13, 0),
    new THREE.Vector3(lensBackX, 0.09, 0),
    new THREE.Vector3(1.7, -0.03, 0),
    new THREE.Vector3(retinaX, -0.16, 0)
  ];
}

function setupLightRays() {
  calculateRayTrajectories();

  // Ray Top Line (Golden Yellow)
  const geoTop = new THREE.BufferGeometry().setFromPoints(rayPointsTop.slice(0, 2));
  const matTop = new THREE.LineBasicMaterial({ color: 0xfacc15, linewidth: 3 });
  rayTopLine = new THREE.Line(geoTop, matTop);

  // Ray Bottom Line (Warm Orange)
  const geoBottom = new THREE.BufferGeometry().setFromPoints(rayPointsBottom.slice(0, 2));
  const matBottom = new THREE.LineBasicMaterial({ color: 0xf97316, linewidth: 3 });
  rayBottomLine = new THREE.Line(geoBottom, matBottom);

  // Ray Center Line (Cyan)
  const geoCenter = new THREE.BufferGeometry().setFromPoints(rayPointsCenter.slice(0, 2));
  const matCenter = new THREE.LineBasicMaterial({ color: 0x38bdf8, linewidth: 2, transparent: true, opacity: 0.6 });
  rayCenterLine = new THREE.Line(geoCenter, matCenter);

  rayGroup.add(rayTopLine);
  rayGroup.add(rayBottomLine);
  rayGroup.add(rayCenterLine);
}

// Update light rays as they advance along the trajectory
function updateRayProgress(fraction) {
  state.rayProgress = Math.max(0.01, Math.min(1.0, fraction));

  function getInterpolatedPoints(points, progress) {
    const totalSegments = points.length - 1;
    const currentProgress = progress * totalSegments;
    const fullSegments = Math.floor(currentProgress);
    const remainder = currentProgress - fullSegments;

    const result = [];
    for (let i = 0; i <= fullSegments && i < points.length; i++) {
      result.push(points[i].clone());
    }

    if (fullSegments < totalSegments && remainder > 0) {
      const pA = points[fullSegments];
      const pB = points[fullSegments + 1];
      const pInterp = new THREE.Vector3().lerpVectors(pA, pB, remainder);
      result.push(pInterp);
    }
    return result;
  }

  const ptsTop = getInterpolatedPoints(rayPointsTop, state.rayProgress);
  const ptsBottom = getInterpolatedPoints(rayPointsBottom, state.rayProgress);
  const ptsCenter = getInterpolatedPoints(rayPointsCenter, state.rayProgress);

  rayTopLine.geometry.dispose();
  rayTopLine.geometry = new THREE.BufferGeometry().setFromPoints(ptsTop);

  rayBottomLine.geometry.dispose();
  rayBottomLine.geometry = new THREE.BufferGeometry().setFromPoints(ptsBottom);

  rayCenterLine.geometry.dispose();
  rayCenterLine.geometry = new THREE.BufferGeometry().setFromPoints(ptsCenter);

  // Show inverted image on retina once light reaches step >= 6
  if (state.rayProgress >= 0.85) {
    invertedFlameMesh.visible = true;
  } else {
    invertedFlameMesh.visible = false;
  }

  // Animate neural pulses along optic nerve to brain once light reaches retina
  if (state.rayProgress >= 0.88) {
    const nerveTime = Date.now() * 0.003;
    nervePulses.forEach((pulse, idx) => {
      pulse.visible = true;
      const t = ((nerveTime + idx * 0.14) % 1.0);
      // Interpolate along optic nerve to brain: x from 2.85 to 6.2
      const nx = 2.85 + t * 3.35;
      const ny = -0.45 + Math.sin(t * Math.PI) * 0.7;
      pulse.position.set(nx, ny, 0);
    });
  } else {
    nervePulses.forEach(p => p.visible = false);
  }
}

// --- Pupil Diameter Adjustment (Dim vs Normal vs Bright) ---
function setPupilMode(mode) {
  state.pupilMode = mode;
  let targetRadius = 0.42;

  if (mode === 'dim') {
    targetRadius = 0.65; // Wide pupil in dim light (radial muscles contract)
  } else if (mode === 'bright') {
    targetRadius = 0.22; // Narrow pupil in intense light (circular muscles contract)
  }

  state.pupilRadius = targetRadius;

  // Re-generate Iris RingGeometry
  pupilMesh.geometry.dispose();
  pupilMesh.geometry = new THREE.RingGeometry(targetRadius, 1.0, 36);

  // Update button active states
  [modeDim, modeNormal, modeBright].forEach(btn => {
    const isActive = btn.dataset.mode === mode;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });

  const modeDescriptions = {
    dim: 'Dim Light Mode: Radial muscles contract, dilating (widening) the pupil to let more light reach the retina.',
    normal: 'Normal Light Mode: Pupil is at normal resting aperture (2 to 3 mm).',
    bright: 'Intense Light Mode: Circular muscles contract, constricting (narrowing) the pupil to protect the retina from damage.'
  };

  announceForScreenReader(modeDescriptions[mode]);
}

// --- UI & Step Management ---
function renderFlowchart() {
  flowchartTrack.innerHTML = '';
  EYE_STEPS.forEach((step, idx) => {
    const node = document.createElement('button');
    node.className = `flow-node ${idx === state.currentStepIndex ? 'active' : ''}`;
    node.setAttribute('role', 'tab');
    node.setAttribute('aria-selected', idx === state.currentStepIndex ? 'true' : 'false');
    node.setAttribute('aria-label', `Step ${idx + 1}: ${step.shortName}`);
    node.id = `flow-node-${idx}`;

    node.innerHTML = `
      <span class="flow-num">Step ${idx + 1}</span>
      <span class="flow-title">${step.shortName}</span>
    `;

    node.addEventListener('click', () => {
      goToStep(idx);
    });

    flowchartTrack.appendChild(node);

    if (idx < EYE_STEPS.length - 1) {
      const arrow = document.createElement('span');
      arrow.className = 'flow-arrow';
      arrow.innerHTML = '➔';
      arrow.setAttribute('aria-hidden', 'true');
      flowchartTrack.appendChild(arrow);
    }
  });
}

function renderAnatomyPills() {
  partsPillGrid.innerHTML = '';
  Object.keys(ANATOMY_PARTS).forEach(key => {
    const part = ANATOMY_PARTS[key];
    const pill = document.createElement('button');
    pill.className = `part-pill ${key === state.activePartKey ? 'active' : ''}`;
    pill.textContent = part.name;
    pill.setAttribute('aria-label', `Inspect ${part.name}`);

    pill.addEventListener('click', () => {
      selectAnatomyPart(key);
    });

    partsPillGrid.appendChild(pill);
  });
}

function selectAnatomyPart(key) {
  state.activePartKey = key;
  const part = ANATOMY_PARTS[key];
  if (!part) return;

  anatomyName.textContent = part.name;
  anatomyRoleBadge.textContent = part.role;
  anatomySummary.textContent = part.summary;

  anatomyFacts.innerHTML = '';
  part.facts.forEach(fact => {
    const li = document.createElement('li');
    li.textContent = fact;
    anatomyFacts.appendChild(li);
  });

  // Highlight pill
  document.querySelectorAll('.part-pill').forEach(pill => {
    pill.classList.toggle('active', pill.textContent === part.name);
  });

  announceForScreenReader(`Inspecting ${part.name}: ${part.role}. ${part.summary}`);
}

function goToStep(index) {
  if (index < 0 || index >= EYE_STEPS.length) return;
  state.currentStepIndex = index;
  const step = EYE_STEPS[index];

  // Update UI text
  stepNumberBadge.textContent = `Step ${index + 1} of ${EYE_STEPS.length}`;
  stepTitle.textContent = step.title;
  stepDesc.textContent = step.desc;

  // Synchronize detailed anatomy card
  selectAnatomyPart(step.activePart);

  // Update Ray Progress fraction
  updateRayProgress(step.progressFraction);

  // Update Flowchart tabs
  document.querySelectorAll('.flow-node').forEach((node, idx) => {
    node.classList.toggle('active', idx === index);
    node.classList.toggle('passed', idx < index);
    node.setAttribute('aria-selected', idx === index ? 'true' : 'false');
  });

  // Scroll active flowchart node into view
  const activeNode = document.getElementById(`flow-node-${index}`);
  if (activeNode) {
    activeNode.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  // Camera smooth transition
  cameraTargetPos.set(step.targetPos.x, step.targetPos.y, step.targetPos.z);
  camera.position.set(step.cameraPos.x, step.cameraPos.y, step.cameraPos.z);
  controls.target.copy(cameraTargetPos);

  // Voice Narration
  if (state.narrationEnabled) {
    speakNarration(`${step.title}. ${step.desc}`);
  }

  // Screen reader announcement
  announceForScreenReader(`Step ${index + 1}: ${step.title}. ${step.desc}`);
}

// --- Screen Reader & Narration Accessibility ---
function announceForScreenReader(message) {
  srAnnouncements.textContent = '';
  setTimeout(() => {
    srAnnouncements.textContent = message;
  }, 50);
}

function speakNarration(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel(); // Stop any ongoing speech
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.95; // Clear teaching pace
  utterance.pitch = 1.0;
  window.speechSynthesis.speak(utterance);
}

function toggleNarration() {
  state.narrationEnabled = !state.narrationEnabled;
  btnNarrate.classList.toggle('active', state.narrationEnabled);
  btnNarrate.setAttribute('aria-pressed', state.narrationEnabled ? 'true' : 'false');
  btnNarrate.querySelector('.btn-text').textContent = state.narrationEnabled ? 'Voice Narration: ON' : 'Voice Narration: Off';

  if (state.narrationEnabled) {
    const currentStep = EYE_STEPS[state.currentStepIndex];
    speakNarration(`Voice narration turned on. ${currentStep.title}. ${currentStep.desc}`);
    announceForScreenReader('Voice narration turned on.');
  } else {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    announceForScreenReader('Voice narration turned off.');
  }
}

// --- Preset Camera Angles ---
function setViewPreset(preset) {
  [viewCutaway, viewFront, viewAngle].forEach(btn => btn.classList.remove('active'));

  if (preset === 'cutaway') {
    viewCutaway.classList.add('active');
    camera.position.set(0.5, 0.8, 6.5);
    controls.target.set(0.8, 0, 0);
  } else if (preset === 'front') {
    viewFront.classList.add('active');
    camera.position.set(-5.5, 0, 0.1);
    controls.target.set(0, 0, 0);
  } else if (preset === 'angle') {
    viewAngle.classList.add('active');
    camera.position.set(-2.5, 3.2, 5.8);
    controls.target.set(0.5, 0, 0);
  }
}

// --- Play / Pause Animation Loop ---
function togglePlayPause() {
  state.isPlaying = !state.isPlaying;
  btnPlayPause.textContent = state.isPlaying ? '⏸ Pause' : '▶ Play Animation';
  btnPlayPause.classList.toggle('active', state.isPlaying);
  announceForScreenReader(state.isPlaying ? 'Animation playing' : 'Animation paused');
}

// --- Event Listeners Setup ---
function setupEventListeners() {
  btnPrev.addEventListener('click', () => {
    if (state.currentStepIndex > 0) goToStep(state.currentStepIndex - 1);
  });

  btnNext.addEventListener('click', () => {
    if (state.currentStepIndex < EYE_STEPS.length - 1) goToStep(state.currentStepIndex + 1);
  });

  btnPlayPause.addEventListener('click', togglePlayPause);
  btnNarrate.addEventListener('click', toggleNarration);

  // Pupil light condition buttons
  modeDim.addEventListener('click', () => setPupilMode('dim'));
  modeNormal.addEventListener('click', () => setPupilMode('normal'));
  modeBright.addEventListener('click', () => setPupilMode('bright'));

  // View presets
  viewCutaway.addEventListener('click', () => setViewPreset('cutaway'));
  viewFront.addEventListener('click', () => setViewPreset('front'));
  viewAngle.addEventListener('click', () => setViewPreset('angle'));

  // Fullscreen presentation toggle
  btnFullscreen.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      btnFullscreen.querySelector('.btn-text').textContent = 'Exit Fullscreen';
    } else {
      document.exitFullscreen().catch(() => {});
      btnFullscreen.querySelector('.btn-text').textContent = 'Fullscreen';
    }
  });

  // Keyboard navigation for classroom presentation
  window.addEventListener('keydown', (e) => {
    // Avoid interfering if focus is in an input
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    if (e.code === 'Space') {
      e.preventDefault();
      togglePlayPause();
    } else if (e.code === 'ArrowRight') {
      e.preventDefault();
      if (state.currentStepIndex < EYE_STEPS.length - 1) goToStep(state.currentStepIndex + 1);
    } else if (e.code === 'ArrowLeft') {
      e.preventDefault();
      if (state.currentStepIndex > 0) goToStep(state.currentStepIndex - 1);
    } else if (e.key === '1') {
      setPupilMode('dim');
    } else if (e.key === '2') {
      setPupilMode('normal');
    } else if (e.key === '3') {
      setPupilMode('bright');
    }
  });
}

function onWindowResize() {
  const width = canvasWrapper.clientWidth || window.innerWidth * 0.65;
  const height = canvasWrapper.clientHeight || window.innerHeight - 61;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}

// --- Animation Render Loop ---
let lastStepAdvanceTime = Date.now();

function animate() {
  requestAnimationFrame(animate);

  // Subtle candle flame flicker animation
  const time = Date.now() * 0.005;
  if (candleGroup.children[2]) {
    candleGroup.children[2].scale.y = 1.0 + Math.sin(time * 3) * 0.08;
    candleGroup.children[2].scale.x = 1.0 + Math.cos(time * 2.5) * 0.05;
  }

  // Auto-play progress
  if (state.isPlaying) {
    state.rayProgress += state.playSpeed;
    if (state.rayProgress > 1.0) {
      state.rayProgress = 0.05;
      goToStep(0);
    } else {
      updateRayProgress(state.rayProgress);

      // Check if ray progress entered the next step boundary
      const now = Date.now();
      if (now - lastStepAdvanceTime > 1500) {
        for (let i = 0; i < EYE_STEPS.length; i++) {
          if (state.rayProgress <= EYE_STEPS[i].progressFraction) {
            if (i !== state.currentStepIndex) {
              goToStep(i);
              lastStepAdvanceTime = now;
            }
            break;
          }
        }
      }
    }
  }

  controls.update();
  renderer.render(scene, camera);
}

// --- Application Entry Point ---
document.addEventListener('DOMContentLoaded', () => {
  initThree();
  renderFlowchart();
  renderAnatomyPills();
  setupEventListeners();
  goToStep(0);
  animate();
});
