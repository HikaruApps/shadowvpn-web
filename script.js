(function () {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
})();

(function () {
  const copyButtons = document.querySelectorAll("[data-copy-wallet]");
  if (!copyButtons.length) return;

  copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const value = button.closest(".donate-card")?.querySelector(".wallet-address")?.textContent.trim();
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        const originalText = button.textContent;
        button.textContent = "Скопировано";
        button.classList.add("copied");

        window.setTimeout(() => {
          button.textContent = originalText;
          button.classList.remove("copied");
        }, 1600);
      } catch {
        button.textContent = "Не скопировано";
      }
    });
  });
})();
