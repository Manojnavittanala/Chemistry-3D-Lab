const atomColors = {
  H: 0xffffff,
  O: 0xef5f67,
  C: 0x4b5563,
  N: 0x72a7ff,
  Cl: 0x49d17d,
  Na: 0xa78bfa,
};

const atomNames = {
  H: "Hydrogen",
  O: "Oxygen",
  C: "Carbon",
  N: "Nitrogen",
  Cl: "Chlorine",
  Na: "Sodium",
};

const molecules = {
  water: {
    atoms: [
      { element: "O", position: [0, 0, 0], radius: 0.42 },
      { element: "H", position: [-0.86, 0.58, 0], radius: 0.24 },
      { element: "H", position: [0.86, 0.58, 0], radius: 0.24 },
    ],
    bonds: [
      [0, 1],
      [0, 2],
    ],
  },
  methane: {
    atoms: [
      { element: "C", position: [0, 0, 0], radius: 0.42 },
      { element: "H", position: [0.88, 0.88, 0.88], radius: 0.23 },
      { element: "H", position: [-0.88, -0.88, 0.88], radius: 0.23 },
      { element: "H", position: [-0.88, 0.88, -0.88], radius: 0.23 },
      { element: "H", position: [0.88, -0.88, -0.88], radius: 0.23 },
    ],
    bonds: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
    ],
  },
  sodiumChloride: {
    atoms: [
      { element: "Na", position: [-0.75, 0, 0], radius: 0.4 },
      { element: "Cl", position: [0.75, 0, 0], radius: 0.48 },
    ],
    bonds: [[0, 1]],
  },
};

const chapters = {
  matter: {
    badge: "Matter & Its Nature",
    title: "Particle Model of Matter",
    intro: "Matter is made of tiny particles that move, attract, and arrange differently in solids, liquids, and gases.",
    formula: "density = mass / volume",
    model: { type: "molecule", molecule: "water" },
    points: [
      "Particles are close together in solids and more spread out in gases.",
      "Heating gives particles more kinetic energy.",
      "Changes of state happen when particle arrangement changes.",
      "The same substance can exist in different physical states.",
    ],
    quiz: {
      question: "What happens to particles when a substance is heated?",
      options: ["They gain kinetic energy", "They disappear", "They stop moving", "They become new elements"],
      answer: 0,
      explain: "Heating increases particle motion. The substance may expand or change state.",
    },
  },
  atomic: {
    badge: "Atomic Structure",
    title: "Bohr's Atomic Model",
    intro: "Niels Bohr improved Rutherford's model by introducing fixed energy levels, or shells, around the nucleus.",
    formula: "Max electrons in shell = 2n^2",
    model: { type: "atom", shells: [2, 8, 3], protons: 13, neutrons: 14 },
    points: [
      "Red sphere: the dense nucleus containing protons and neutrons.",
      "First ring: the K shell, closest to the nucleus with a maximum of 2 electrons.",
      "Second ring: the L shell, farther out and able to hold more electrons.",
      "Electrons occupy shells and jump levels by absorbing or releasing energy.",
    ],
    quiz: {
      question: "In Bohr's model, where are electrons found?",
      options: ["In fixed energy levels", "Inside only the neutron", "Randomly in the nucleus", "Outside the atom entirely"],
      answer: 0,
      explain: "Bohr proposed that electrons occupy specific shells or energy levels.",
    },
  },
  periodic: {
    badge: "Periodic Classification",
    title: "Periodic Trends",
    intro: "The periodic table organizes elements by atomic number and repeating chemical properties.",
    formula: "atomic number = number of protons",
    model: { type: "atom", shells: [2, 8, 1], protons: 11, neutrons: 12 },
    points: [
      "Elements in the same group often have similar valence electrons.",
      "Atomic number increases from left to right across a period.",
      "Valence electrons strongly influence reactivity.",
      "Trends help predict element behavior before experiments.",
    ],
    quiz: {
      question: "What does atomic number represent?",
      options: ["Number of protons", "Number of shells", "Mass of only neutrons", "Number of compounds"],
      answer: 0,
      explain: "Atomic number equals the number of protons in the nucleus.",
    },
  },
  bonding: {
    badge: "Chemical Bonding",
    title: "Covalent Bonding",
    intro: "Atoms form bonds to become more stable. Covalent bonds share electron pairs between atoms.",
    formula: "shared pair = covalent bond",
    model: { type: "molecule", molecule: "water" },
    points: [
      "Atoms bond to reach a more stable electron arrangement.",
      "Covalent bonds involve sharing electrons.",
      "Molecular shape affects properties such as polarity.",
      "Bond strength depends on atoms and the number of shared pairs.",
    ],
    quiz: {
      question: "What happens in a covalent bond?",
      options: ["Atoms share electrons", "Atoms lose all protons", "Atoms become invisible", "Neutrons form shells"],
      answer: 0,
      explain: "A covalent bond is formed when atoms share one or more electron pairs.",
    },
  },
  acids: {
    badge: "Acids, Bases & Salts",
    title: "Neutralization",
    intro: "Acids and bases react to form salt and water. pH shows how acidic or basic a solution is.",
    formula: "acid + base -> salt + water",
    model: { type: "molecule", molecule: "sodiumChloride" },
    points: [
      "Acids have pH values below 7.",
      "Bases have pH values above 7.",
      "Neutralization produces salt and water.",
      "Indicators change color across different pH ranges.",
    ],
    quiz: {
      question: "A solution with pH 3 is:",
      options: ["Acidic", "Neutral", "Basic", "Always salty"],
      answer: 0,
      explain: "pH values below 7 are acidic.",
    },
  },
  metals: {
    badge: "Metals & Non-Metals",
    title: "Metallic Character",
    intro: "Metals tend to lose electrons, while non-metals often gain or share electrons.",
    formula: "metal -> cation + electron",
    model: { type: "atom", shells: [2, 8, 1], protons: 11, neutrons: 12 },
    points: [
      "Metals usually conduct heat and electricity well.",
      "Many metals form positive ions by losing electrons.",
      "Non-metals vary widely in state and reactivity.",
      "Metallic character generally increases down a group.",
    ],
    quiz: {
      question: "Metals commonly form ions by:",
      options: ["Losing electrons", "Losing protons", "Destroying shells", "Gaining nuclei"],
      answer: 0,
      explain: "Metals often lose valence electrons and become positive ions.",
    },
  },
  carbon: {
    badge: "Carbon & Its Compounds",
    title: "Tetrahedral Carbon",
    intro: "Carbon forms four covalent bonds, allowing long chains, rings, and many organic compounds.",
    formula: "carbon valency = 4",
    model: { type: "molecule", molecule: "methane" },
    points: [
      "Carbon can form four covalent bonds.",
      "Catenation lets carbon atoms link into chains and rings.",
      "Methane shows a tetrahedral arrangement around carbon.",
      "Functional groups give organic molecules distinct reactions.",
    ],
    quiz: {
      question: "Why can carbon form many compounds?",
      options: ["It has valency 4 and catenation", "It has no electrons", "It cannot bond", "It only forms salts"],
      answer: 0,
      explain: "Carbon's valency of 4 and ability to bond with itself create many structures.",
    },
  },
};

const chapterOrder = Object.keys(chapters);

const state = {
  currentChapter: "atomic",
  score: Number(localStorage.getItem("catalystScore") || 0),
  answered: false,
  spinning: true,
  sceneReady: false,
  dragging: false,
  lastPointer: null,
  fallbackRotation: 0,
  fallbackTilt: 0,
  fallbackZoom: 1,
  labelsVisible: false,
  completed: new Set(JSON.parse(localStorage.getItem("catalystCompleted") || "[]")),
  activityShells: [0, 0, 0],
  selectedElectron: null,
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

let renderer;
let scene;
let camera;
let modelGroup;
let fallbackContext;

function initScene() {
  if (state.sceneReady) {
    resizeRenderer();
    renderModel();
    return;
  }

  const canvas = $("#moleculeCanvas");
  if (!window.THREE || !canvas) {
    fallbackContext = canvas.getContext("2d");
    state.sceneReady = true;
    renderModel();
    animateFallback();
    return;
  }

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 5);

  const ambient = new THREE.AmbientLight(0xffffff, 1.75);
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(3, 4, 5);
  scene.add(ambient, key);

  modelGroup = new THREE.Group();
  scene.add(modelGroup);

  state.sceneReady = true;
  resizeRenderer();
  renderModel();
  animate();
}

function showLesson(chapterKey) {
  state.currentChapter = chapterKey;
  $("#homeView").hidden = true;
  $("#lessonView").hidden = false;
  $("#backButton").hidden = false;
  updateLesson();
  requestAnimationFrame(initScene);
}

function showHome() {
  $("#homeView").hidden = false;
  $("#lessonView").hidden = true;
  $("#backButton").hidden = true;
}

function updateLesson() {
  const chapter = chapters[state.currentChapter];
  $("#lessonBadge").textContent = chapter.badge;
  $("#lessonTitle").textContent = chapter.title;
  $("#lessonIntro").textContent = chapter.intro;
  $("#formulaText").textContent = chapter.formula;
  $("#modelMode").textContent = chapter.model.type === "atom" ? "Interactive 3D Atom" : "Interactive 3D Molecule";
  $("#lessonPoints").innerHTML = chapter.points.map((point) => `<div class="point"><i></i><span>${point}</span></div>`).join("");
  $("#lessonProgressPill").textContent = state.completed.has(state.currentChapter) ? "100% complete" : "In progress";
  renderQuestion();
  renderModelLabels();
  resetActivity();
  renderModel();
}

function renderModelLabels() {
  const chapter = chapters[state.currentChapter];
  const labels =
    chapter.model.type === "atom"
      ? [
          ["Nucleus", 49, 31],
          ["K shell", 30, 27],
          ["L shell", 62, 24],
          ["Electrons", 66, 35],
        ]
      : [
          ["Atom", 48, 32],
          ["Bond", 56, 44],
          ["Shared electrons", 35, 49],
        ];
  $("#modelLabels").innerHTML = labels
    .map(([text, left, top]) => `<span class="model-label" style="left:${left}%;top:${top}%">${text}</span>`)
    .join("");
  $("#modelLabels").classList.toggle("active", state.labelsVisible);
}

function createBond(start, end) {
  const startVector = new THREE.Vector3(...start);
  const endVector = new THREE.Vector3(...end);
  const midPoint = new THREE.Vector3().addVectors(startVector, endVector).multiplyScalar(0.5);
  const direction = new THREE.Vector3().subVectors(endVector, startVector);
  const geometry = new THREE.CylinderGeometry(0.055, 0.055, direction.length(), 24);
  const material = new THREE.MeshStandardMaterial({ color: 0x9bdde8, roughness: 0.42, metalness: 0.08 });
  const cylinder = new THREE.Mesh(geometry, material);
  cylinder.position.copy(midPoint);
  cylinder.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.clone().normalize());
  return cylinder;
}

function renderModel() {
  if (!state.sceneReady) return;
  const chapter = chapters[state.currentChapter];
  if (!window.THREE) {
    renderFallbackModel(chapter);
    return;
  }

  modelGroup.clear();
  if (chapter.model.type === "atom") {
    renderAtom3D(chapter.model);
  } else {
    renderMolecule3D(molecules[chapter.model.molecule]);
  }
}

function renderAtom3D(model) {
  const nucleusGeometry = new THREE.SphereGeometry(0.2, 48, 48);
  const protonMaterial = new THREE.MeshStandardMaterial({ color: 0xef5f67, roughness: 0.25 });
  const neutronMaterial = new THREE.MeshStandardMaterial({ color: 0x9aa8b8, roughness: 0.34 });
  const count = Math.min(16, model.protons + model.neutrons);

  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2;
    const layer = i % 3;
    const particle = new THREE.Mesh(nucleusGeometry, i % 2 ? neutronMaterial : protonMaterial);
    particle.position.set(Math.cos(angle) * 0.18 * layer, Math.sin(angle) * 0.18 * layer, (layer - 1) * 0.1);
    modelGroup.add(particle);
  }

  const electronMaterial = new THREE.MeshStandardMaterial({ color: 0x72a7ff, emissive: 0x193d78, roughness: 0.2 });
  model.shells.forEach((electronCount, shellIndex) => {
    const radius = 0.82 + shellIndex * 0.58;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.009, 12, 120),
      new THREE.MeshBasicMaterial({ color: 0x36d6cf, transparent: true, opacity: 0.62 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.rotation.z = shellIndex * 0.42;
    modelGroup.add(ring);

    for (let i = 0; i < electronCount; i += 1) {
      const angle = (i / electronCount) * Math.PI * 2 + shellIndex * 0.6;
      const electron = new THREE.Mesh(new THREE.SphereGeometry(0.055, 20, 20), electronMaterial);
      electron.position.set(Math.cos(angle) * radius, Math.sin(angle) * 0.16, Math.sin(angle) * radius);
      modelGroup.add(electron);
    }
  });
}

function renderMolecule3D(molecule) {
  molecule.atoms.forEach((atom) => {
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(atom.radius, 48, 48),
      new THREE.MeshStandardMaterial({ color: atomColors[atom.element], roughness: 0.28, metalness: 0.08 })
    );
    sphere.position.set(...atom.position);
    modelGroup.add(sphere);
  });

  molecule.bonds.forEach(([a, b]) => {
    modelGroup.add(createBond(molecule.atoms[a].position, molecule.atoms[b].position));
  });
}

function resizeRenderer() {
  if (!renderer) return;
  const canvas = renderer.domElement;
  const width = Math.max(320, canvas.clientWidth);
  const height = Math.max(260, canvas.clientHeight);
  if (canvas.width !== width || canvas.height !== height) {
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
}

function animate() {
  resizeRenderer();
  if (state.spinning && modelGroup) {
    modelGroup.rotation.y += 0.006;
    modelGroup.rotation.x = Math.sin(Date.now() * 0.0008) * 0.08;
  }
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

function sizeFallbackCanvas(canvas) {
  const rect = canvas.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.max(320, Math.floor(rect.width * ratio));
  const height = Math.max(260, Math.floor(rect.height * ratio));
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  fallbackContext.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { width: width / ratio, height: height / ratio };
}

function renderFallbackModel(chapter) {
  if (!fallbackContext) return;
  const canvas = $("#moleculeCanvas");
  const { width, height } = sizeFallbackCanvas(canvas);
  fallbackContext.clearRect(0, 0, width, height);
  fallbackContext.fillStyle = "#111727";
  fallbackContext.fillRect(0, 0, width, height);

  if (chapter.model.type === "atom") {
    drawFallbackAtom(chapter.model, width, height);
  } else {
    drawFallbackMolecule(molecules[chapter.model.molecule], width, height);
  }
}

function drawFallbackAtom(model, width, height) {
  const centerX = width / 2;
  const centerY = height / 2;
  const zoom = state.fallbackZoom;
  fallbackContext.strokeStyle = "rgba(54, 214, 207, 0.58)";
  fallbackContext.lineWidth = 2;

  model.shells.forEach((count, shellIndex) => {
    const radius = (54 + shellIndex * 42) * zoom;
    fallbackContext.beginPath();
    fallbackContext.ellipse(centerX, centerY, radius, radius * 0.22, state.fallbackTilt + shellIndex * 0.28, 0, Math.PI * 2);
    fallbackContext.stroke();

    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 + state.fallbackRotation + shellIndex * 0.7;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius * 0.22;
      fallbackContext.fillStyle = "#72a7ff";
      fallbackContext.beginPath();
      fallbackContext.arc(x, y, 4.2, 0, Math.PI * 2);
      fallbackContext.fill();
    }
  });

  const glow = fallbackContext.createRadialGradient(centerX - 8, centerY - 8, 3, centerX, centerY, 28);
  glow.addColorStop(0, "#ffffff");
  glow.addColorStop(0.24, "#ef5f67");
  glow.addColorStop(1, "#8d1f2a");
  fallbackContext.fillStyle = glow;
  fallbackContext.beginPath();
  fallbackContext.arc(centerX, centerY, 18, 0, Math.PI * 2);
  fallbackContext.fill();
}

function projectPoint(position, width, height) {
  const [x, y, z] = position;
  const cos = Math.cos(state.fallbackRotation);
  const sin = Math.sin(state.fallbackRotation);
  const rotatedX = x * cos - z * sin;
  const rotatedZ = x * sin + z * cos;
  const scale = (120 * state.fallbackZoom) / (3.4 + rotatedZ);
  return { x: width / 2 + rotatedX * scale, y: height / 2 - y * scale, z: rotatedZ, scale };
}

function drawFallbackMolecule(molecule, width, height) {
  molecule.bonds.forEach(([a, b]) => {
    const start = projectPoint(molecule.atoms[a].position, width, height);
    const end = projectPoint(molecule.atoms[b].position, width, height);
    fallbackContext.strokeStyle = "#9bdde8";
    fallbackContext.lineWidth = 8;
    fallbackContext.lineCap = "round";
    fallbackContext.beginPath();
    fallbackContext.moveTo(start.x, start.y);
    fallbackContext.lineTo(end.x, end.y);
    fallbackContext.stroke();
  });

  molecule.atoms
    .map((atom) => ({ atom, point: projectPoint(atom.position, width, height) }))
    .sort((a, b) => a.point.z - b.point.z)
    .forEach(({ atom, point }) => {
      const radius = atom.radius * point.scale * 1.08;
      const color = `#${atomColors[atom.element].toString(16).padStart(6, "0")}`;
      const glow = fallbackContext.createRadialGradient(point.x - radius * 0.35, point.y - radius * 0.35, 3, point.x, point.y, radius);
      glow.addColorStop(0, "#ffffff");
      glow.addColorStop(0.32, color);
      glow.addColorStop(1, "#111827");
      fallbackContext.fillStyle = glow;
      fallbackContext.beginPath();
      fallbackContext.arc(point.x, point.y, radius, 0, Math.PI * 2);
      fallbackContext.fill();
      fallbackContext.fillStyle = atom.element === "H" ? "#0b1220" : "#ffffff";
      fallbackContext.font = "800 13px system-ui";
      fallbackContext.textAlign = "center";
      fallbackContext.textBaseline = "middle";
      fallbackContext.fillText(atom.element, point.x, point.y);
    });
}

function animateFallback() {
  if (state.spinning) state.fallbackRotation += 0.012;
  renderFallbackModel(chapters[state.currentChapter]);
  requestAnimationFrame(animateFallback);
}

function renderQuestion() {
  const quiz = chapters[state.currentChapter].quiz;
  state.answered = false;
  $("#questionText").textContent = quiz.question;
  $("#quizFeedback").textContent = "Choose an answer to get instant feedback.";
  $("#answerOptions").innerHTML = quiz.options.map((option, index) => `<button type="button" data-answer="${index}">${option}</button>`).join("");
  $("#scorePill").textContent = `Score ${state.score}`;
}

function chooseAnswer(index, button) {
  if (state.answered) return;
  const quiz = chapters[state.currentChapter].quiz;
  const isCorrect = index === quiz.answer;
  state.answered = true;
  if (isCorrect) {
    state.score += 10;
    markChapterComplete();
  }
  $("#scorePill").textContent = `Score ${state.score}`;
  localStorage.setItem("catalystScore", String(state.score));
  $("#quizFeedback").textContent = `${isCorrect ? "Correct." : "Not quite."} ${quiz.explain}`;

  $$("#answerOptions button").forEach((optionButton) => {
    const optionIndex = Number(optionButton.dataset.answer);
    optionButton.disabled = true;
    optionButton.classList.toggle("correct", optionIndex === quiz.answer);
  });
  if (!isCorrect) button.classList.add("wrong");
}

function markChapterComplete() {
  state.completed.add(state.currentChapter);
  localStorage.setItem("catalystCompleted", JSON.stringify([...state.completed]));
  updateProgressUI();
  $("#lessonProgressPill").textContent = "100% complete";
}

function updateProgressUI() {
  const completed = state.completed.size;
  const percent = Math.round((completed / chapterOrder.length) * 100);
  $("#homeProgressText").textContent = `${completed} of ${chapterOrder.length} completed`;
  $("#progressPercent").textContent = `${percent}%`;
  $("#progressFill").style.width = `${percent}%`;
  $("#homeScore").textContent = state.score;
  $("#activityStatus").textContent = localStorage.getItem("catalystActivityDone") === "yes" ? "Completed" : "Not started";
}

function speakText(text) {
  if (!window.speechSynthesis) {
    addMessage("Voice explanation is not supported in this browser yet.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.92;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function simpleExplanation() {
  const chapter = chapters[state.currentChapter];
  const text = `${chapter.title} in simple words: ${chapter.points[0]} ${chapter.points[1]}`;
  addMessage(text);
  $("#coachPanel").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function getActivityTarget() {
  const chapter = chapters[state.currentChapter];
  if (chapter.model.type === "atom") return chapter.model.shells.slice(0, 3);
  const molecule = molecules[chapter.model.molecule];
  const atomCount = molecule.atoms.length;
  return [Math.min(2, atomCount), Math.min(8, atomCount + molecule.bonds.length + 2), 0];
}

function resetActivity() {
  const target = getActivityTarget();
  const totalElectrons = target.reduce((sum, value) => sum + value, 0);
  state.activityShells = [0, 0, 0];
  state.selectedElectron = null;
  $("#activityPrompt").textContent = `Build the model: ${target
    .map((value, index) => `${["K", "L", "M"][index]} = ${value}`)
    .filter((text) => !text.endsWith("= 0"))
    .join(", ")}.`;
  $("#electronBank").innerHTML = Array.from({ length: totalElectrons }, (_, index) => {
    return `<button class="electron-chip" type="button" draggable="true" data-electron="${index}" aria-label="Electron ${index + 1}">e</button>`;
  }).join("");
  updateShellDisplay();
  $("#activityFeedback").textContent = "Use drag-and-drop or tap an electron, then tap a shell.";
  $("#activityPill").textContent = "Build";
}

function updateShellDisplay() {
  const target = getActivityTarget();
  $$(".shell-drop").forEach((shell) => {
    const index = Number(shell.dataset.shell);
    shell.querySelector("strong").textContent = `${state.activityShells[index]} / ${target[index]}`;
    shell.classList.toggle("ready", state.activityShells[index] === target[index] && target[index] > 0);
  });
}

function placeElectron(shellIndex) {
  const target = getActivityTarget();
  const chip = state.selectedElectron ? $(`.electron-chip[data-electron="${state.selectedElectron}"]`) : $(".electron-chip");
  if (!chip || state.activityShells[shellIndex] >= target[shellIndex]) return;
  state.activityShells[shellIndex] += 1;
  chip.remove();
  state.selectedElectron = null;
  updateShellDisplay();
}

function checkActivity() {
  const target = getActivityTarget();
  const correct = target.every((value, index) => value === state.activityShells[index]);
  if (correct) {
    $("#activityFeedback").textContent = "Great build. Your shell arrangement matches this model.";
    $("#activityPill").textContent = "Complete";
    localStorage.setItem("catalystActivityDone", "yes");
    markChapterComplete();
  } else {
    $("#activityFeedback").textContent = "Almost. Compare each shell count with the target and adjust the missing electrons.";
  }
  updateProgressUI();
}

function nextChapter(step) {
  const currentIndex = chapterOrder.indexOf(state.currentChapter);
  const nextIndex = (currentIndex + step + chapterOrder.length) % chapterOrder.length;
  showLesson(chapterOrder[nextIndex]);
}

function addMessage(text, sender = "bot") {
  const message = document.createElement("div");
  message.className = `message ${sender}`;
  message.textContent = text;
  $("#chatLog").appendChild(message);
  $("#chatLog").scrollTop = $("#chatLog").scrollHeight;
}

function coachReply(question) {
  const q = question.toLowerCase();
  const chapter = chapters[state.currentChapter];
  $("#coachMood").textContent = "Thinking";
  if (q.includes("bohr") || q.includes("shell") || q.includes("electron")) {
    return "In Bohr's model, electrons sit in fixed shells. The first shell holds up to 2 electrons, and higher shells can hold more.";
  }
  if (q.includes("bond")) {
    return "Bonds form because atoms become more stable when they share, gain, or lose electrons.";
  }
  if (q.includes("ph") || q.includes("acid") || q.includes("base")) {
    return "pH below 7 is acidic, 7 is neutral, and above 7 is basic. Neutralization makes salt and water.";
  }
  if (q.includes("quiz") || q.includes("hint")) {
    return `Hint: connect the question to this idea: ${chapter.points[0]}`;
  }
  return `${chapter.title}: ${chapter.intro}`;
}

function wireEvents() {
  $$(".chapter-card").forEach((card) => {
    card.addEventListener("click", () => showLesson(card.dataset.chapter));
  });

  $("#startLearning").addEventListener("click", () => showLesson("atomic"));
  $("#backButton").addEventListener("click", showHome);
  $("#coachJump").addEventListener("click", () => {
    if ($("#lessonView").hidden) showLesson("atomic");
    $("#coachPanel").scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  $("#toggleMotion").addEventListener("click", () => {
    state.spinning = !state.spinning;
    $("#toggleMotion").textContent = state.spinning ? "Pause" : "Spin";
  });

  $("#labelToggle").addEventListener("click", () => {
    state.labelsVisible = !state.labelsVisible;
    $("#labelToggle").textContent = state.labelsVisible ? "Hide Labels" : "Labels";
    renderModelLabels();
  });

  $("#voiceExplain").addEventListener("click", () => {
    const chapter = chapters[state.currentChapter];
    speakText(`${chapter.title}. ${chapter.intro} ${chapter.points.join(" ")}`);
  });

  $("#simpleExplain").addEventListener("click", simpleExplanation);

  $("#prevChapter").addEventListener("click", () => nextChapter(-1));
  $("#nextChapter").addEventListener("click", () => nextChapter(1));
  $("#nextQuestion").addEventListener("click", renderQuestion);
  $("#checkActivity").addEventListener("click", checkActivity);
  $("#resetActivity").addEventListener("click", resetActivity);

  $("#electronBank").addEventListener("click", (event) => {
    const chip = event.target.closest(".electron-chip");
    if (!chip) return;
    $$(".electron-chip").forEach((button) => button.classList.remove("selected"));
    chip.classList.add("selected");
    state.selectedElectron = chip.dataset.electron;
  });

  $("#electronBank").addEventListener("dragstart", (event) => {
    const chip = event.target.closest(".electron-chip");
    if (!chip) return;
    state.selectedElectron = chip.dataset.electron;
    event.dataTransfer.setData("text/plain", chip.dataset.electron);
  });

  $$(".shell-drop").forEach((shell) => {
    shell.addEventListener("dragover", (event) => event.preventDefault());
    shell.addEventListener("drop", (event) => {
      event.preventDefault();
      state.selectedElectron = event.dataTransfer.getData("text/plain");
      placeElectron(Number(shell.dataset.shell));
    });
    shell.addEventListener("click", () => placeElectron(Number(shell.dataset.shell)));
  });

  $("#answerOptions").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    chooseAnswer(Number(button.dataset.answer), button);
  });

  $("#coachForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = $("#coachInput");
    const question = input.value.trim();
    if (!question) return;
    addMessage(question, "user");
    addMessage(coachReply(question));
    $("#coachMood").textContent = "Ready";
    input.value = "";
  });

  const canvas = $("#moleculeCanvas");
  canvas.addEventListener("pointerdown", (event) => {
    state.dragging = true;
    state.lastPointer = { x: event.clientX, y: event.clientY };
    state.spinning = false;
    $("#toggleMotion").textContent = "Spin";
    canvas.setPointerCapture(event.pointerId);
  });

  canvas.addEventListener("pointermove", (event) => {
    if (!state.dragging || !state.lastPointer) return;
    const dx = event.clientX - state.lastPointer.x;
    const dy = event.clientY - state.lastPointer.y;
    state.lastPointer = { x: event.clientX, y: event.clientY };
    state.fallbackRotation += dx * 0.012;
    state.fallbackTilt = Math.max(-1.2, Math.min(1.2, state.fallbackTilt + dy * 0.01));
    if (modelGroup) {
      modelGroup.rotation.y += dx * 0.01;
      modelGroup.rotation.x += dy * 0.01;
    }
  });

  canvas.addEventListener("pointerup", (event) => {
    state.dragging = false;
    state.lastPointer = null;
    canvas.releasePointerCapture(event.pointerId);
  });

  canvas.addEventListener("pointercancel", () => {
    state.dragging = false;
    state.lastPointer = null;
  });

  canvas.addEventListener("wheel", (event) => {
    event.preventDefault();
    state.fallbackZoom = Math.max(0.7, Math.min(1.5, state.fallbackZoom + (event.deltaY > 0 ? -0.05 : 0.05)));
    if (camera) {
      camera.position.z = Math.max(3.2, Math.min(7, camera.position.z + (event.deltaY > 0 ? 0.25 : -0.25)));
    }
  });

  window.addEventListener("resize", resizeRenderer);
}

wireEvents();
updateProgressUI();
addMessage("Open a chapter and ask me for a simpler explanation, a quiz hint, or a real-world example.");
