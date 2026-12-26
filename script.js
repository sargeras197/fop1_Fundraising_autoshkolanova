const toast = document.querySelector(".toast");
let toastTimeout;

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const temporaryInput = document.createElement("textarea");
  temporaryInput.value = text;
  temporaryInput.setAttribute("readonly", "");
  temporaryInput.style.position = "fixed";
  temporaryInput.style.opacity = "0";
  document.body.append(temporaryInput);
  temporaryInput.select();
  const copied = document.execCommand("copy");
  temporaryInput.remove();

  if (!copied) {
    throw new Error("The browser could not copy the text.");
  }
}

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const feedback = button.closest(".donation-card").querySelector(".copy-feedback");

    try {
      await copyText(button.dataset.copy);
      feedback.textContent = "Скопійовано";
      toast.textContent = "Реквізити скопійовано";
      toast.classList.add("is-visible");
      window.clearTimeout(toastTimeout);
      toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
    } catch (error) {
      feedback.textContent = "Не вдалося скопіювати. Спробуйте виділити реквізити вручну.";
      console.error("Could not copy donation details.", error);
    }
  });
});
