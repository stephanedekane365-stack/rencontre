const screens = document.querySelectorAll('.screen');
const envelopeWrap = document.getElementById('envelopeWrap');
const openLetterBtn = document.getElementById('openLetterBtn');
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const responseText = document.getElementById('responseText');
const calendarGrid = document.getElementById('calendarGrid');
const chooseDateBtn = document.getElementById('chooseDateBtn');
const chooseTimeBtn = document.getElementById('chooseTimeBtn');
const meetingTime = document.getElementById('meetingTime');
const locationGrid = document.getElementById('locationGrid');
const chooseLocationBtn = document.getElementById('chooseLocationBtn');
const chooseMessageBtn = document.getElementById('chooseMessageBtn');
const messageInput = document.getElementById('messageInput');
const chooseNameBtn = document.getElementById('chooseNameBtn');
const nameInput = document.getElementById('nameInput');
const summaryList = document.getElementById('summaryList');
const celebration = document.getElementById('celebration');
const phonePrefix = document.getElementById('phonePrefix');
const phoneInput = document.getElementById('phoneInput');
const savePhoneBtn = document.getElementById('savePhoneBtn');
const phoneError = document.getElementById('phoneError');
const whatsAppBtn = document.getElementById('whatsAppBtn');
const editPhoneBtn = document.getElementById('editPhoneBtn');
const deletePhoneBtn = document.getElementById('deletePhoneBtn');

let stageIndex = 0;
let nonScale = 1;
let yesScale = 1;
let responseIndex = 0;
let selectedDate = null;
let selectedLocation = null;
let selectionData = {
  date: '',
  time: '19:30',
  location: '',
  message: '',
  name: ''
};
let savedWhatsApp = null;

const responses = [
  'Tu es sûre ? 🥺',
  'Réfléchis encore 😅',
  'J\'avais pourtant tout préparé...',
  'Ça me rend un peu triste 😔',
  'Tu peux encore changer d\'avis ❤️',
  'Le "Oui" commence à devenir une bonne idée non ? 😏',
  'Je promets une belle soirée si tu dis oui 😊'
];

const lockScreen = (index) => {
  screens.forEach((screen, idx) => {
    screen.classList.toggle('active', idx === index);
  });
};

const goToStage = (index) => {
  if (index < 0 || index >= screens.length) return;
  stageIndex = index;
  lockScreen(index);
};

const createFloatingHearts = () => {
  const container = document.querySelector('.ambient-hearts');
  for (let i = 0; i < 10; i++) {
    const heart = document.createElement('span');
    const size = 10 + Math.random() * 10;
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.top = `${Math.random() * 90}%`;
    heart.style.left = `${Math.random() * 95}%`;
    heart.style.animationDuration = `${12 + Math.random() * 10}s`;
    heart.style.animationDelay = `${-Math.random() * 10}s`;
    container.appendChild(heart);
  }
};

const animateConfetti = (count = 24) => {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${50 + (Math.random() - 0.5) * 80}%`;
    piece.style.background = Math.random() > 0.5 ? 'var(--pink-main)' : 'var(--pink-light)';
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    frag.appendChild(piece);
    celebration.appendChild(piece);
    requestAnimationFrame(() => {
      piece.style.opacity = '1';
      piece.style.transition = 'transform 1.4s ease-out, opacity 1.2s ease';
      piece.style.transform = `translate(${(Math.random() - 0.5) * 140}px, ${120 + Math.random() * 180}px) rotate(${Math.random() * 720}deg)`;
    });
    setTimeout(() => piece.remove(), 1500);
  }
};

const animateHearts = (count = 16) => {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart-piece';
    heart.style.left = `${50 + (Math.random() - 0.5) * 80}%`;
    heart.style.opacity = '0';
    celebration.appendChild(heart);
    requestAnimationFrame(() => {
      heart.style.opacity = '1';
      heart.style.transition = 'transform 1.6s ease-out, opacity 1.2s ease';
      heart.style.transform = `translate(${(Math.random() - 0.5) * 80}px, ${130 + Math.random() * 160}px) scale(1.1)`;
    });
    setTimeout(() => heart.remove(), 1700);
  }
};

const makeConfettiBurst = () => {
  animateConfetti(12);
  animateHearts(10);
};

const buildCalendar = () => {
  const today = new Date();
  const start = new Date(today);
  start.setDate(start.getDate() - 3);
  calendarGrid.innerHTML = '';

  for (let i = 0; i < 14; i++) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    const button = document.createElement('button');
    button.className = 'day-button';
    button.type = 'button';
    const dayLabel = date.toLocaleDateString('fr-FR', { weekday: 'short' });
    const dayNum = date.getDate();
    button.innerHTML = `<strong>${dayNum}</strong><span>${dayLabel}</span>`;
    const isPast = date < today.setHours(0, 0, 0, 0);

    if (isPast) {
      button.classList.add('disabled');
      button.disabled = true;
    } else {
      button.addEventListener('click', () => selectDate(button, date));
    }
    calendarGrid.appendChild(button);
  }
};

const selectDate = (btn, date) => {
  document.querySelectorAll('.day-button').forEach((item) => item.classList.remove('selected'));
  btn.classList.add('selected');
  selectedDate = date;
  chooseDateBtn.disabled = false;
};

const updateSummary = () => {
  summaryList.innerHTML = '';
  const entries = [
    { icon: '📅', label: 'Jour sélectionné', value: selectionData.date },
    { icon: '🕒', label: 'Heure choisie', value: selectionData.time },
    { icon: '📍', label: 'Lieu choisi', value: selectionData.location },
    { icon: '💬', label: 'Message laissé', value: selectionData.message || 'Aucun message' },
    { icon: '👤', label: 'Prénom', value: selectionData.name || 'Anonyme' }
  ];
  entries.forEach(item => {
    const row = document.createElement('div');
    row.className = 'summary-item';
    row.innerHTML = `<span>${item.icon}</span><div><strong>${item.label}</strong><div>${item.value}</div></div>`;
    summaryList.appendChild(row);
  });
};

const goToNext = () => goToStage(stageIndex + 1);

const getWhatsAppNumber = () => localStorage.getItem('invitationWhatsApp');
const setWhatsAppNumber = (value) => localStorage.setItem('invitationWhatsApp', value);
const clearWhatsAppNumber = () => localStorage.removeItem('invitationWhatsApp');

const validatePhone = (prefix, number) => {
  const cleanNumber = number.replace(/[^0-9]/g, '');
  return cleanNumber.length >= 8 && cleanNumber.length <= 15 ? `${prefix}${cleanNumber}` : null;
};

const setPhoneForm = () => {
  const existing = getWhatsAppNumber();
  if (existing) {
    const match = existing.match(/^([+][0-9]+)([0-9]{8,15})$/);
    if (match) {
      phonePrefix.value = match[1];
      phoneInput.value = match[2];
    }
  }
};

const showWelcomeScreen = () => {
  const welcomeScreen = document.getElementById('screen-0');
  goToStage(0);
  setPhoneForm();
};

const openMainFlow = () => {
  goToStage(1);
};

savePhoneBtn.addEventListener('click', () => {
  const validated = validatePhone(phonePrefix.value, phoneInput.value);
  if (!validated) {
    phoneError.textContent = 'Merci de saisir un numéro valide.';
    phoneInput.classList.add('input-error');
    return;
  }
  phoneError.textContent = '';
  phoneInput.classList.remove('input-error');
  setWhatsAppNumber(validated);
  savedWhatsApp = validated;
  openMainFlow();
});

openLetterBtn.addEventListener('click', () => {
  envelopeWrap.classList.add('open');
  document.body.style.cursor = 'default';
  setTimeout(() => goToNext(), 1000);
});

yesBtn.addEventListener('click', () => {
  yesBtn.style.transform = 'scale(1.05)';
  setTimeout(() => yesBtn.style.transform = '', 260);
  makeConfettiBurst();
  setTimeout(goToNext, 700);
});

noBtn.addEventListener('click', () => {
  responseIndex = Math.min(responseIndex + 1, responses.length - 1);
  responseText.textContent = responses[responseIndex];

  nonScale *= 0.8;
  yesScale = Math.min(1.68, yesScale + 0.12);

  noBtn.style.transform = `scale(${nonScale})`;
  yesBtn.style.transform = `scale(${yesScale})`;
  yesBtn.style.transition = 'transform 0.4s ease';

  if (nonScale < 0.22) {
    noBtn.style.pointerEvents = 'none';
    noBtn.style.opacity = '0.24';
  }
});

chooseDateBtn.addEventListener('click', () => {
  if (!selectedDate) return;
  selectionData.date = selectedDate.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  goToNext();
});

chooseTimeBtn.addEventListener('click', () => {
  selectionData.time = meetingTime.value || '19:30';
  goToNext();
});

locationGrid.addEventListener('click', (event) => {
  const button = event.target.closest('.location-card');
  if (!button) return;
  document.querySelectorAll('.location-card').forEach((card) => card.classList.remove('active'));
  button.classList.add('active');
  selectedLocation = button.dataset.location;
  chooseLocationBtn.disabled = false;
});

chooseLocationBtn.addEventListener('click', () => {
  if (!selectedLocation) return;
  selectionData.location = selectedLocation;
  goToNext();
});

chooseMessageBtn.addEventListener('click', () => {
  selectionData.message = messageInput.value.trim();
  goToNext();
});

chooseNameBtn.addEventListener('click', () => {
  selectionData.name = nameInput.value.trim() || 'Toi';
  updateSummary();
  makeConfettiBurst();
  setTimeout(goToNext, 300);
});

whatsAppBtn.addEventListener('click', () => {
  const stored = getWhatsAppNumber();
  if (!stored) return;
  const message = `❤️ Salut !\n\nJ'ai accepté ton invitation 🥰\n\n📅 Jour : ${selectionData.date}\n\n🕒 Heure : ${selectionData.time}\n\n📍 Lieu : ${selectionData.location}\n\n💬 Mon message :\n${selectionData.message || '...' }\n\n👤 Prénom :\n${selectionData.name}\n\n❤️ À très bientôt !`;
  const url = `https://wa.me/${stored.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
});

editPhoneBtn.addEventListener('click', () => {
  const stored = getWhatsAppNumber();
  if (!stored) return;
  phoneError.textContent = '';
  const match = stored.match(/^([+][0-9]+)([0-9]{8,15})$/);
  if (match) {
    phonePrefix.value = match[1];
    phoneInput.value = match[2];
  }
  goToStage(0);
});

deletePhoneBtn.addEventListener('click', () => {
  clearWhatsAppNumber();
  savedWhatsApp = null;
  phonePrefix.value = '+237';
  phoneInput.value = '';
  phoneError.textContent = '';
  goToStage(0);
});

window.addEventListener('DOMContentLoaded', () => {
  createFloatingHearts();
  buildCalendar();
  meetingTime.value = '19:30';
  savedWhatsApp = getWhatsAppNumber();
  if (savedWhatsApp) {
    openMainFlow();
  } else {
    showWelcomeScreen();
  }
});
