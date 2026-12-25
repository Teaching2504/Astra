const panels = [...document.querySelectorAll("[data-translation-locale]")];
const modes = [...document.querySelectorAll('input[type="radio"][name$="[translation_mode]"]')];

function setup() {
  const tabs = document.createElement("div");
  tabs.className = "translation-tabs";
  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", "Ngôn ngữ");

  const buttons = panels.map((panel) => {
    const { translationLocale: locale, missing } = panel.dataset;
    const button = document.createElement("button");
    button.type = "button";
    button.id = `translation-tab-${locale}`;
    button.className = "translation-tab";
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", `translation-panel-${locale}`);
    button.textContent = panel.querySelector("legend").textContent.trim();
    if (missing === "true") {
      const note = document.createElement("span");
      note.className = "translation-tab-note";
      note.textContent = "Còn thiếu";
      button.append(" ", note);
    }
    button.addEventListener("click", () => select(panel));
    panel.id = `translation-panel-${locale}`;
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", button.id);
    tabs.append(button);
    return button;
  });

  const select = (selected) => {
    panels.forEach((panel, index) => {
      const active = panel === selected;
      panel.hidden = !active;
      buttons[index].setAttribute("aria-selected", String(active));
      buttons[index].tabIndex = active ? 0 : -1;
    });
  };

  tabs.addEventListener("keydown", (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const index = (buttons.indexOf(document.activeElement) + step + buttons.length) % buttons.length;
    select(panels[index]);
    buttons[index].focus();
  });

  const applyMode = () => {
    const ai = modes.some((mode) => mode.checked && mode.value === "ai");
    tabs.hidden = ai;
    panels.slice(1).forEach((panel) => { panel.disabled = ai; });
    if (ai) select(panels[0]);
  };

  panels[0].before(tabs);
  const failed = panels.find((panel) => panel.querySelector(".inline-errors"));
  const requested = new URLSearchParams(window.location.search).get("translation_mode") === "manual";
  const missing = requested && panels.find((panel) => panel.dataset.missing === "true");
  select(failed || missing || panels[0]);
  modes.forEach((mode) => mode.addEventListener("change", applyMode));
  applyMode();
}

if (panels.length > 0) setup();
