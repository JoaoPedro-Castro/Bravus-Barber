// Atualiza ano automaticamente no rodapé.
const yearElement = document.getElementById("current-year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Agendamentos em modo demonstração (sem dados reais).
const demoButtons = document.querySelectorAll(".demo-booking");
const demoToast = document.getElementById("demo-toast");
let toastTimer;

function showDemoMessage(message) {
  if (!demoToast) return;

  demoToast.textContent = message;
  demoToast.classList.add("is-visible");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    demoToast.classList.remove("is-visible");
  }, 2200);
}

demoButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();

    const professional = button.dataset.professional;
    const service = button.dataset.service;

    if (professional) {
      showDemoMessage(`Demonstração: agendamento com ${professional}.`);
      return;
    }

    if (service && service !== "agendamento") {
      showDemoMessage(`Demonstração: agendamento para ${service}.`);
      return;
    }

    showDemoMessage("Demonstração: fluxo de agendamento.");
  });
});
