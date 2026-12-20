const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menuToggle?.addEventListener("click", () => {
  const isExpanded = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isExpanded));
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const partnerDialog = document.querySelector("#partner-dialog");
const partnerForm = document.querySelector("#partner-form");
const partnerName = document.querySelector("#partner-name");
const partnerTitle = document.querySelector("#partner-dialog-title");
const partnerIntro = document.querySelector("#partner-dialog-intro");
const partnerClose = partnerDialog?.querySelector(".dialog-close");

document.querySelectorAll("[data-partner]").forEach((logo) => {
  logo.addEventListener("click", () => {
    const name = logo.dataset.partner;
    partnerName.value = name;
    partnerTitle.textContent = `${name} — informations & devis`;
    partnerIntro.textContent = `Demandez des informations sur les solutions ${name} adaptées à vos besoins de protection cyber, à votre contexte et à vos contraintes budgétaires.`;
    partnerDialog.showModal();
  });
});

partnerClose?.addEventListener("click", () => partnerDialog.close());

partnerDialog?.addEventListener("click", (event) => {
  if (event.target === partnerDialog) partnerDialog.close();
});

partnerForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(partnerForm);
  const name = data.get("name");
  const email = data.get("email");
  const organisation = data.get("organisation");
  const partner = data.get("partner");
  const message = data.get("message");
  const subject = `Demande ${partner} — SYNERGIES IT`;
  const body = [
    `Solution partenaire : ${partner}`,
    `Nom : ${name}`,
    `E-mail : ${email}`,
    `Organisation : ${organisation || "Non renseignée"}`,
    "",
    "Besoin :",
    message,
  ].join("\n");

  window.location.href = `mailto:guillaume.poupa@synergies-it.fr?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
