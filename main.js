/* ============================================================
   Dolci Barby - script principale
   ============================================================ */

// Numero WhatsApp (formato internazionale senza spazi)
const WA_NUMBER = "393408396496";
const PHONE_DISPLAY = "340 8396496";

// Costruisce link WhatsApp con testo precompilato
function waLink(text) {
  const encoded = encodeURIComponent(text);
  return `https://wa.me/${WA_NUMBER}?text=${encoded}`;
}

// Apre WhatsApp con messaggio
function openWhatsApp(text) {
  window.open(waLink(text), "_blank", "noopener");
}

// Menu mobile
document.addEventListener("DOMContentLoaded", () => {
  const burger = document.querySelector(".burger");
  const navLinks = document.querySelector(".nav-links");
  if (burger && navLinks) {
    burger.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));
  }

  // Evidenzia pagina attiva
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    const href = a.getAttribute("href");
    if (href === current) a.classList.add("active");
  });
});

// --- Pagina Contatto: gestione form ---
function buildContactMessage(data) {
  const lines = [];
  lines.push("📩 *Messaggio dal sito*");
  lines.push("");
  lines.push(`👤 Nome: ${data.nome}`);
  if (data.email) lines.push(`✉️ Email: ${data.email}`);
  lines.push("");
  lines.push("📝 Messaggio:");
  lines.push(data.messaggio || "(nessun messaggio)");
  lines.push("");
  lines.push("Inviato dal sito. Grazie! 🌸");
  return lines.join("\n");
}

function handleContactForm(e) {
  e.preventDefault();
  const form = e.target;
  const data = {
    nome: form.nome.value.trim(),
    email: form.email.value.trim(),
    messaggio: form.messaggio.value.trim(),
  };
  if (!data.nome || !data.email || !data.messaggio) {
    alert("Per favore compila tutti i campi.");
    return;
  }
  const msg = buildContactMessage(data);
  // Aggiorna anteprima
  const preview = document.getElementById("wa-preview-text");
  if (preview) preview.textContent = msg;
  // Apri WhatsApp
  openWhatsApp(msg);
}

// Inizializza form se presente
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  if (form) form.addEventListener("submit", handleContactForm);
});

// --- Logo modal (click sul logo per ingrandire) ---
document.addEventListener("DOMContentLoaded", () => {
  const logo = document.querySelector(".logo");
  if (!logo) return;

  if (!document.getElementById("logo-modal")) {
    const modal = document.createElement("div");
    modal.id = "logo-modal";
    modal.className = "logo-modal";
    modal.innerHTML = `
      <button type="button" class="logo-modal-close" aria-label="Chiudi">&times;</button>
      <img src="LogoBarby.png" alt="Logo Barby">
    `;
    document.body.appendChild(modal);

    const close = () => modal.classList.remove("open");
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.classList.contains("logo-modal-close")) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  const modal = document.getElementById("logo-modal");
  logo.addEventListener("click", (e) => {
    e.preventDefault();
    modal.classList.add("open");
  });
});

// --- Cookie banner ---
document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("cookieConsent") === "accepted") return;
  const banner = document.createElement("div");
  banner.className = "cookie-banner";
  banner.id = "cookie-banner";
  banner.innerHTML = `<span>Questo sito utilizza cookie tecnici. Continuando la navigazione accetti l'uso dei cookie. <a href="privacy.html">Privacy</a></span><button type="button" id="cookie-accept">Accetta</button>`;
  document.body.appendChild(banner);
  const btn = document.getElementById("cookie-accept");
  if (btn) btn.addEventListener("click", () => {
    localStorage.setItem("cookieConsent", "accepted");
    banner.remove();
  });
});
