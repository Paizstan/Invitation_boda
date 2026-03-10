// Configuracion editable principal.
const weddingConfig = {
  coupleNames: "Katherine & Stanley",
  weddingDate: "2026-09-26T16:00:00", // Cambia esta fecha y hora para el contador.
  romanticMessage:
    '"Despues de tantos momentos compartidos, elegimos darnos el si para siempre. Queremos vivir esta alegria junto a ti. Vamos a celebrarlo a lo grande."',
  ceremony: {
    place: "Restaurante y Hotel Finca Agustina",
    address: "Carretera Troncal Del Norte km 69, Las Cuevitas, Chalatenango",
    time: "4:00 p. m.",
    mapsUrl: "https://maps.app.goo.gl/P7tZHbehChDUaeCMA",
  },
  reception: {
    place: "Restaurante y Hotel Finca Agustina",
    time: "6:00 p. m. - 12:00 a. m.",
  },
  whatsapp: {
    phone: "50377967607", // Formato internacional sin +
    message: "Hola, confirmo mi asistencia a su boda. Felicidades!",
  },
  gift: {
    bank: "FEDE CREDITO",
    accountNumber: "330000315158",
  },
};

const btnVerInvitacion = document.getElementById("btnVerInvitacion");
const portadaSection = document.getElementById("portada");
const romanticMessageEl = document.getElementById("romanticMessage");
const ceremonyPlaceEl = document.getElementById("ceremonyPlace");
const ceremonyAddressEl = document.getElementById("ceremonyAddress");
const ceremonyTimeEl = document.getElementById("ceremonyTime");
const mapsLinkEl = document.getElementById("mapsLink");
const receptionPlaceEl = document.getElementById("receptionPlace");
const receptionTimeEl = document.getElementById("receptionTime");
const giftAccountNumberEl = document.getElementById("giftAccountNumber");
const copyGiftAccountBtn = document.getElementById("copyGiftAccount");
const giftCopyMessage = document.getElementById("giftCopyMessage");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const rsvpForm = document.getElementById("rsvpForm");
const formMessage = document.getElementById("formMessage");

const musicToggle = document.getElementById("musicToggle");
const weddingAudio = document.getElementById("weddingAudio");

let musicStartedByUser = false;

function buildWhatsAppUrl(message) {
  const whatsappText = encodeURIComponent(message);
  return `https://wa.me/${weddingConfig.whatsapp.phone}?text=${whatsappText}`;
}

// Aplica el contenido editable desde un solo objeto de configuracion.
function applyEditableContent() {
  romanticMessageEl.textContent = weddingConfig.romanticMessage;

  ceremonyPlaceEl.textContent = weddingConfig.ceremony.place;
  ceremonyAddressEl.textContent = weddingConfig.ceremony.address;
  ceremonyTimeEl.textContent = weddingConfig.ceremony.time;
  mapsLinkEl.href = weddingConfig.ceremony.mapsUrl;

  receptionPlaceEl.textContent = weddingConfig.reception.place;
  receptionTimeEl.textContent = weddingConfig.reception.time;

  if (giftAccountNumberEl) {
    giftAccountNumberEl.textContent = weddingConfig.gift.accountNumber;
  }
}

function setupGiftAccountCopy() {
  if (!copyGiftAccountBtn || !giftAccountNumberEl || !giftCopyMessage) {
    return;
  }

  copyGiftAccountBtn.addEventListener("click", async () => {
    const account = giftAccountNumberEl.textContent.trim();

    try {
      await navigator.clipboard.writeText(account);
      giftCopyMessage.textContent = "Numero de cuenta copiado.";
    } catch (error) {
      giftCopyMessage.textContent = "No se pudo copiar automaticamente.";
    }
  });
}

function scrollToInvitation() {
  portadaSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function startCountdown() {
  const targetDate = new Date(weddingConfig.weddingDate).getTime();

  function updateCountdown() {
    const now = Date.now();
    const distance = targetDate - now;

    if (distance <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      return;
    }

    const dayMs = 1000 * 60 * 60 * 24;
    const hourMs = 1000 * 60 * 60;
    const minuteMs = 1000 * 60;

    const days = Math.floor(distance / dayMs);
    const hours = Math.floor((distance % dayMs) / hourMs);
    const minutes = Math.floor((distance % hourMs) / minuteMs);
    const seconds = Math.floor((distance % minuteMs) / 1000);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

function setupRevealOnScroll() {
  const revealElements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 },
  );

  revealElements.forEach((el) => observer.observe(el));
}

function setupRsvpForm() {
  const STORAGE_KEY = "wedding-rsvp-data";

  rsvpForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(rsvpForm);
    const data = {
      nombre: formData.get("nombre"),
      asistencia: formData.get("asistencia"),
      cantidad: formData.get("cantidad"),
      fechaRegistro: new Date().toISOString(),
    };

    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    saved.push(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));

    const detailLines = [
      weddingConfig.whatsapp.message,
      "",
      `Nombre: ${data.nombre}`,
      `Asistencia: ${data.asistencia}`,
      `Cantidad de personas: ${data.cantidad}`,
    ];

    const whatsappUrl = buildWhatsAppUrl(detailLines.join("\n"));
    // Abre WhatsApp con el mensaje ya armado desde la accion del usuario.
    window.open(whatsappUrl, "_blank", "noopener");

    formMessage.textContent =
      "Gracias. Tu confirmacion fue guardada y enviada por WhatsApp.";
    rsvpForm.reset();
    rsvpForm.cantidad.value = 1;
  });
}

function setupMusicToggle() {
  async function playMusic() {
    try {
      await weddingAudio.play();
      musicToggle.textContent = "Pausar musica";
      return true;
    } catch (error) {
      musicToggle.textContent = "Toca para reproducir musica";
      return false;
    }
  }

  musicToggle.addEventListener("click", async () => {
    if (weddingAudio.paused) {
      const played = await playMusic();
      if (played) {
        musicStartedByUser = true;
      }
    } else {
      weddingAudio.pause();
      musicToggle.textContent = "Reproducir musica";
    }
  });

  // Intenta autoplay al cargar (puede fallar por politicas del navegador).
  window.addEventListener("load", () => {
    playMusic();
  });

  // En la primera interaccion del usuario, intenta iniciar musica automaticamente.
  async function startOnFirstInteraction() {
    if (musicStartedByUser || !weddingAudio.paused) {
      return;
    }

    const played = await playMusic();
    if (played) {
      musicStartedByUser = true;
    }
  }

  ["click", "touchstart", "keydown"].forEach((eventName) => {
    document.addEventListener(eventName, startOnFirstInteraction, {
      once: true,
      passive: true,
    });
  });
}

function setupEnvelopeOverlay() {
  const overlay = document.getElementById("envelopeOverlay");
  const box = document.getElementById("envelopeBox");

  if (!overlay || !box) return;

  box.addEventListener("click", () => {
    // Abre la solapa y hace subir la tarjeta
    box.classList.add("is-open");
    box.style.pointerEvents = "none";

    // Despues de la animacion, desvanece y elimina el overlay
    setTimeout(() => {
      overlay.classList.add("is-hiding");
      overlay.addEventListener(
        "transitionend",
        () => {
          overlay.remove();
          document.body.style.overflow = "";
        },
        { once: true },
      );
    }, 1500);
  });

  // Bloquea scroll mientras el sobre esta visible
  document.body.style.overflow = "hidden";
}

applyEditableContent();
startCountdown();
setupRevealOnScroll();
setupRsvpForm();
setupMusicToggle();
setupGiftAccountCopy();
setupEnvelopeOverlay();
btnVerInvitacion.addEventListener("click", async () => {
  if (weddingAudio.paused) {
    try {
      await weddingAudio.play();
      musicToggle.textContent = "Pausar musica";
      musicStartedByUser = true;
    } catch (error) {
      musicToggle.textContent = "Toca para reproducir musica";
    }
  }

  scrollToInvitation();
});
