export function render(container, { user, modules, navigate }) {
  const otherModules = modules.filter((m) => m.id !== "overview");

  container.innerHTML = `
    <div class="welcome-banner">
      <h1>Welcome back, ${user.name || "Driver"}!</h1>
      <p>Select a module from the bar or jump straight in below.</p>
    </div>

    <div class="grid-cards">
      ${otherModules
        .map(
          (m) => `
          <div class="card">
            <h3>${m.icon} ${m.label}</h3>
            <p>${m.description}</p>
            <button class="btn" data-go="${m.id}">Open ${m.label}</button>
          </div>
        `
        )
        .join("")}
    </div>
  `;

  container.querySelectorAll("[data-go]").forEach((btn) => {
    btn.addEventListener("click", () => navigate(btn.dataset.go));
  });
}