// script.js

const podcastEpisodes = [
  {
    title: "Capítulo 1: Barrio",
    description: "No es solo una dirección. Es cómo caminas, saludas y desconfías. Te protege y te pesa, aunque ya te hayas mudado muy lejos.",
    cover: "imagen1.jpeg",
    youtubeUrl: "https://open.spotify.com/episode/2hanw2Zb01f1GqGhVhuvOZ?si=gSWTZ6KqSzuhaghPAAr44A"
  },
  {
    title: "Capítulo 2: Crew",
    description: "No se arma con contrato. Se arma con quien te presta el micro, te corrige sin burlarse y aparece a las 2 AM. Lealtad sin público ni éxito.",
    cover: "imagen2.jpeg",
    youtubeUrl: "https://open.spotify.com/episode/4lED5jWuRD5DeCngSt4lJE?si=2J53kXE1RFufGXh3BXOKfA"
  },
  {
    title: "Capítulo 3: Flow",
    description: "No es lo que dices, es cómo lo dices. Tu manera de pararte en el beat, de respirar, de sonar a ti. No se copia, se forma con tu barrio, tu familia y tu casa.",
    cover: "imagen3.jpeg",
    youtubeUrl: "https://open.spotify.com/episode/1I9hJj8IWR8MLSde2NVXbA?si=Zq8fw0EvSGeANtwn4e1TEw"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const coverImg = document.getElementById("podcast-cover");
  const epTitle = document.getElementById("ep-title");
  const epDesc = document.getElementById("ep-desc");
  const epLink = document.getElementById("ep-link");
  const buttons = document.querySelectorAll(".ep-btn");

  // Cambia el capítulo al instante y lo deja fijo
  function selectEpisode(index) {
    const episode = podcastEpisodes[index];

    coverImg.src = episode.cover;
    epTitle.textContent = episode.title;
    epDesc.textContent = episode.description;
    epLink.href = episode.youtubeUrl;

    buttons.forEach((b, i) => b.classList.toggle("active", i === index));
  }

  // Carga inicial (Capítulo 1)
  selectEpisode(0);

  buttons.forEach((btn) => {
    const epIndex = parseInt(btn.getAttribute("data-ep"), 10);

    // Hover: el último capítulo sobre el que pasó el mouse se queda
    btn.addEventListener("mouseenter", () => selectEpisode(epIndex));

    // Click / tap (para celulares)
    btn.addEventListener("click", () => selectEpisode(epIndex));
  });
});