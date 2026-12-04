(() => {
  const config = window.INVITATION_CONFIG || {};
  document.querySelectorAll("[data-config]").forEach(el => {
    const key = el.dataset.config;
    if (config[key] !== undefined) el.textContent = config[key];
  });
  const mapLink = document.querySelector("[data-map-link]");
  if (mapLink && config.mapUrl) mapLink.href = config.mapUrl;
  const receptionMapLink = document.querySelector("[data-reception-map-link]");
  if (receptionMapLink && config.receptionMapUrl) receptionMapLink.href = config.receptionMapUrl;

  const openButton = document.getElementById("openInvitation");
  openButton?.addEventListener("click", () => {
    document.getElementById("mensaje").scrollIntoView({ behavior: "smooth" });
  });

  const audio = document.getElementById("backgroundMusic");
  const musicToggle = document.getElementById("musicToggle");
  const musicPlayer = document.querySelector(".music-player");

  const syncMusicState = () => {
    const playing = !audio.paused && !audio.muted;
    musicToggle?.setAttribute("aria-pressed", String(playing));
    musicToggle?.setAttribute("aria-label", playing ? "Pausar música" : "Activar música");
    musicPlayer?.classList.toggle("is-playing", playing);
  };

  const startMusicWithSound = async () => {
    try {
      audio.muted = false;
      await audio.play();
    } catch (error) {
      console.error("No se pudo reproducir el archivo de música.", error);
    }
    syncMusicState();
  };

  musicToggle?.addEventListener("click", async () => {
    if (audio.paused || audio.muted) {
      await startMusicWithSound();
    } else {
      audio.pause();
    }
    syncMusicState();
  });
  openButton?.addEventListener("click", startMusicWithSound);
  audio?.addEventListener("play", syncMusicState);
  audio?.addEventListener("pause", syncMusicState);
  audio?.addEventListener("volumechange", syncMusicState);

  audio?.play().then(syncMusicState).catch(error => {
    syncMusicState();
    console.info("El navegador bloqueó el autoplay. Toca «Descubrir invitación» para iniciar la música.", error);
  });
})();
