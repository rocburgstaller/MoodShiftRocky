/* Seleccions */
const app = document.querySelector('.app');
const estatText = document.getElementById('estatText');
const img = document.getElementById('imatgeEstat');
const favicon = document.getElementById('favicon');
const botoList = document.querySelectorAll('.m-btn');

/* Definim informació de cada estat */
const ESTATS = {
  neutre: {
    text: "Avui em sento neutre 🙂",
    img: "img/neutre.jpg",
    favicon: "https://cdn-icons-png.flaticon.com/512/4319/4319100.png",
    class: "neutre",
  },
  felic: {
    text: "Avui em sento feliç 😄",
    img: "img/happy.jpg",
    favicon: "https://cdn-icons-png.flaticon.com/512/742/742751.png",
    class: "felic",
  },
  trist: {
    text: "Avui em sento trist 😢",
    img: "img/sad.jpg",
    favicon: "https://cdn-icons-png.flaticon.com/512/742/742774.png",
    class: "trist",
  },
  enfadat: {
    text: "Avui em sento enfadat 😡",
    img: "img/angry.jpg",
    favicon: "https://cdn-icons-png.flaticon.com/512/742/742795.png",
    class: "enfadat",
  },
  relaxat: {
    text: "Avui em sento relaxat 😌",
    img: "img/chill.jpg",
    favicon: "https://cdn-icons-png.flaticon.com/512/742/742773.png",
    class: "relaxat",
  },
};

/* Funció per aplicar un estat (transicions suaus incloses) */
function aplicaEstat(clau) {
  const info = ESTATS[clau] || ESTATS['neutre'];

  // --- 1) Transició de la imatge ---
  img.style.opacity = 0;
  img.style.transform = "scale(0.96) rotate(-0.6deg)";
  setTimeout(() => {
    img.src = info.img;
    img.alt = info.text;
    img.style.opacity = 1;
    img.style.transform = "scale(1) rotate(0deg)";
  }, 260);

  // --- 2) Canvia el text ---
  estatText.textContent = info.text;

  // --- 3) Canvia la classe de l’app (canvia tot el tema CSS) ---
  app.classList.remove('neutre', 'felic', 'trist', 'enfadat', 'relaxat');
  app.classList.add(info.class);

  // --- 4) Canvia el favicon ---
  if (favicon) favicon.href = info.favicon;

  // --- 5) Guarda a localStorage ---
  try {
    localStorage.setItem('estatActual', clau);
  } catch (e) {
    console.warn('No s’ha pogut guardar a localStorage:', e);
  }
}

/* Assignem esdeveniments als botons */
botoList.forEach(btn => {
  btn.addEventListener('click', () => {
    const estat = btn.dataset.estat;
    aplicaEstat(estat);

    // Microinteracció del botó
    btn.animate(
      [
        { transform: 'scale(1)' },
        { transform: 'scale(0.94)' },
        { transform: 'scale(1.05)' },
        { transform: 'scale(1)' }
      ],
      { duration: 320, easing: 'ease-out' }
    );
  });
});

/* Al carregar la pàgina, restaura l’estat guardat */
window.addEventListener('load', () => {
  const guardat = localStorage.getItem('estatActual') || 'neutre';
  aplicaEstat(guardat);
});
