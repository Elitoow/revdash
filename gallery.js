(() => {
  const cards = [...document.querySelectorAll("[data-mode]")];
  const frame = document.getElementById("dash-frame");
  const label = document.getElementById("panel-label");
  const safePanels = new Set(cards.map(card => card.dataset.mode));
  const setPanel = (mode, title) => {
    if (!safePanels.has(mode)) return;
    frame.src = `main-assets/dashboard/index.html?mode=demo&panel=${encodeURIComponent(mode)}`;
    label.textContent = `${title} · simulated`;
    cards.forEach(card => card.setAttribute("aria-current", String(card.dataset.mode === mode)));
    try { localStorage.setItem("revdash:selected-panel", mode); } catch (_) {}
  };
  let selected = "oem";
  try { const saved = localStorage.getItem("revdash:selected-panel"); if (safePanels.has(saved)) selected = saved; } catch (_) {}
  cards.forEach(card => card.addEventListener("click", () => setPanel(card.dataset.mode, card.dataset.title)));
  setPanel(selected, cards.find(card => card.dataset.mode === selected).dataset.title);
  document.querySelectorAll("[data-tool]").forEach(button => button.addEventListener("click", () => {
    const tool = button.dataset.tool;
    if (!["workshop", "datalog", "modular"].includes(tool)) return;
    frame.src = `main-assets/dashboard/index.html?mode=demo&panel=${tool}`;
    label.textContent = `${button.textContent.trim().split("\n")[0]} · simulated`;
  }));
  document.querySelectorAll("[data-heritage]").forEach(button => button.addEventListener("click", () => {
    frame.src = button.dataset.heritage;
    label.textContent = `${button.textContent.trim()} · isolated historical prototype`;
  }));
  document.getElementById("fullscreen").addEventListener("click", () => {
    const el = document.querySelector(".panel");
    if (document.fullscreenElement) document.exitFullscreen?.(); else el.requestFullscreen?.();
  });
  document.getElementById("demo").addEventListener("click", () => setPanel("oem", "OEM"));
})();
