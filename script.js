const emotions = {
  feliz: {
    name: "FELIZ",
    code: "EMOTION 01",
    color: "#ffe000",
    rgb: "255, 224, 0",
    image: "assets/feliz.png",
    description: "Estado de alegria, leveza e energia positiva. Pode favorecer ações mais rápidas e otimistas.",
    effect: "+ DISPOSIÇÃO",
    effectText: "Melhora a disposição e favorece ações positivas.",
    attributes: ["Energia +3", "Velocidade +1"],
    evolution: [["Feliz", "Estado inicial"], ["Estático", "Equilíbrio emocional"], ["Eufórico", "Energia elevada"]]
  },
  triste: {
    name: "TRISTE",
    code: "EMOTION 02",
    color: "#1497ff",
    rgb: "20, 151, 255",
    image: "assets/triste.png",
    description: "Estado de baixa energia e introspecção. A percepção do ambiente pode ficar mais cautelosa.",
    effect: "- ENERGIA",
    effectText: "Reduz a disposição, mas pode aumentar a cautela.",
    attributes: ["Energia -2", "Defesa +1"],
    evolution: [["Triste", "Estado inicial"], ["Deprimido", "Baixa energia"], ["Vazio", "Apatia intensa"]]
  },
  raiva: {
    name: "RAIVA",
    code: "EMOTION 03",
    color: "#ff1717",
    rgb: "255, 23, 23",
    image: "assets/raiva.png",
    description: "Estado de forte irritação e agressividade. O indivíduo tende a priorizar ações ofensivas.",
    effect: "+ ATAQUE",
    effectText: "Aumenta o poder ofensivo, reduzindo a cautela.",
    attributes: ["Ataque +3", "Defesa -1"],
    evolution: [["Raiva", "Estado inicial"], ["Furioso", "Agressividade"], ["Enfurecido", "Pico de raiva"]]
  },
  medo: {
    name: "MEDO",
    code: "EMOTION 04",
    color: "#a900ff",
    rgb: "169, 0, 255",
    image: "assets/medo.png",
    description: "Estado de alerta provocado por ameaça ou incerteza. A sobrevivência se torna prioridade.",
    effect: "+ EVASIVA",
    effectText: "Aumenta a atenção e a tentativa de evitar perigos.",
    attributes: ["Evasiva +3", "Ataque -1"],
    evolution: [["Medo", "Estado inicial"], ["Pavor", "Alerta máximo"], ["Terror", "Bloqueio emocional"]]
  },
  confiante: {
    name: "CONFIANTE",
    code: "EMOTION 05",
    color: "#ff7600",
    rgb: "255, 118, 0",
    image: "assets/confiante.png",
    description: "Estado de segurança e convicção. O indivíduo age com maior estabilidade diante de desafios.",
    effect: "+ DEFESA",
    effectText: "Aumenta a estabilidade e reduz hesitações.",
    attributes: ["Defesa +2", "Ataque +1"],
    evolution: [["Confiante", "Estado inicial"], ["Seguro", "Controle"], ["Determinado", "Convicção"]]
  },
  insano: {
    name: "INSANO",
    code: "EMOTION 06",
    color: "#ffffff",
    rgb: "255, 255, 255",
    image: "assets/insano.png",
    description: "Estado extremo e instável. As decisões tornam-se imprevisíveis e difíceis de controlar.",
    effect: "± INSTABILIDADE",
    effectText: "Pode gerar grandes vantagens ou desvantagens.",
    attributes: ["Ataque +2", "Evasiva -2"],
    evolution: [["Insano", "Estado inicial"], ["Maníaco", "Instabilidade"], ["???", "Estado desconhecido"]]
  },
  motivado: {
    name: "MOTIVADO",
    code: "EMOTION 07",
    color: "#25e900",
    rgb: "37, 233, 0",
    image: "assets/motivado.png",
    description: "Estado de determinação e foco. O indivíduo mantém o objetivo mesmo sob pressão.",
    effect: "+ DESEMPENHO",
    effectText: "Aumenta o desempenho geral e a persistência.",
    attributes: ["Energia +2", "Ataque +1", "Velocidade +1"],
    evolution: [["Motivado", "Estado inicial"], ["Focado", "Concentração"], ["Implacável", "Determinação máxima"]]
  }
};

const order = ["feliz", "triste", "raiva", "medo", "confiante", "insano", "motivado"];

const root = document.documentElement;
const body = document.body;
const intro = document.getElementById("intro");
const app = document.getElementById("app");
const enterBtn = document.getElementById("enterBtn");
const menu = document.getElementById("emotionButtons");

function setTheme(key) {
  const e = emotions[key];
  root.style.setProperty("--accent", e.color);
  root.style.setProperty("--accent-rgb", e.rgb);
  body.dataset.emotion = key;
  document.querySelectorAll(".emotion-button").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.emotion === key);
  });

  document.getElementById("emotionImage").src = e.image;
  document.getElementById("emotionImage").alt = `Ícone da emoção ${e.name}`;
  document.getElementById("emotionCode").textContent = e.code;
  document.getElementById("emotionName").textContent = e.name;
  document.getElementById("emotionDescription").textContent = e.description;
  document.getElementById("effect").textContent = e.effect;
  document.getElementById("effectText").textContent = e.effectText;

  document.getElementById("attributes").innerHTML =
    e.attributes.map(a => `<span class="attribute-tag">${a}</span>`).join("");

  const track = document.getElementById("evolutionTrack");
  track.innerHTML = e.evolution.map((item, i) => `
    ${i ? '<span class="evolution-arrow">→</span>' : ""}
    <div class="evolution-node">
      <strong>${item[0]}</strong>
      <small>${item[1]}</small>
    </div>
  `).join("");

  document.querySelector(".intro-bg").style.background =
    `radial-gradient(circle at 50% 45%, rgba(${e.rgb}, .15), transparent 30%),
     linear-gradient(rgba(0,0,0,.66), rgba(0,0,0,.86)),
     url("${e.image}") center/cover no-repeat`;
}

order.forEach((key, index) => {
  const e = emotions[key];
  const button = document.createElement("button");
  button.className = "emotion-button";
  button.dataset.emotion = key;
  button.style.setProperty("--emotion-color", e.color);
  button.innerHTML = `<span class="emotion-dot"></span><span>${e.name}</span>`;
  button.addEventListener("click", () => setTheme(key));
  menu.appendChild(button);
});

enterBtn.addEventListener("click", () => {
  intro.classList.add("exit");
  setTimeout(() => {
    intro.style.display = "none";
    app.classList.remove("hidden");
  }, 800);
});

setTheme("feliz");
