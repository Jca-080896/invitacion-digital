(() => {
  const config = window.INVITATION_CONFIG || {};
  const target = new Date(config.countdownDate || "2027-10-24T17:00:00").getTime();
  const ids = ["days", "hours", "minutes", "seconds"];
  function update() {
    let distance = target - Date.now();
    if (!Number.isFinite(target) || distance <= 0) {
      ids.forEach(id => document.getElementById(id).textContent = "00");
      return;
    }
    const values = [
      Math.floor(distance / 86400000),
      Math.floor((distance % 86400000) / 3600000),
      Math.floor((distance % 3600000) / 60000),
      Math.floor((distance % 60000) / 1000)
    ];
    values.forEach((value, index) => {
      document.getElementById(ids[index]).textContent = String(value).padStart(index === 0 ? 3 : 2, "0");
    });
  }
  update();
  setInterval(update, 1000);
})();
