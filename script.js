// script.js

// ========== CARRUSEL MEJORADO ==========
const items = document.querySelectorAll('.carousel-item');
const carousel = document.querySelector('.carousel');
const indicatorsContainer = document.querySelector('.carousel-indicators');
let current = 0;
let autoPlayInterval;

// Crear indicadores
items.forEach((_, index) => {
  const indicator = document.createElement('div');
  indicator.classList.add('indicator');
  if (index === 0) indicator.classList.add('active');
  indicator.addEventListener('click', () => goToSlide(index));
  indicatorsContainer.appendChild(indicator);
});

const indicators = document.querySelectorAll('.indicator');

function updateCarousel() {
  items.forEach(item => item.classList.remove('active'));
  indicators.forEach(ind => ind.classList.remove('active'));
  
  items[current].classList.add('active');
  indicators[current].classList.add('active');
  
  // Reproducir video si es el elemento activo
  if (items[current].tagName === 'VIDEO') {
    items[current].play();
  }
}

function nextSlide() {
  current = (current + 1) % items.length;
  updateCarousel();
}

function prevSlide() {
  current = (current - 1 + items.length) % items.length;
  updateCarousel();
}

function goToSlide(index) {
  current = index;
  updateCarousel();
  resetAutoPlay();
}

// Auto-play del carrusel
function startAutoPlay() {
  autoPlayInterval = setInterval(nextSlide, 5000);
}

function resetAutoPlay() {
  clearInterval(autoPlayInterval);
  startAutoPlay();
}

document.getElementById('next').addEventListener('click', () => {
  nextSlide();
  resetAutoPlay();
});

document.getElementById('prev').addEventListener('click', () => {
  prevSlide();
  resetAutoPlay();
});

// Pausar auto-play al pasar el mouse
carousel.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
carousel.addEventListener('mouseleave', startAutoPlay);

startAutoPlay();

// ========== MENSAJES ANIMADOS ==========
const mensajes = [
  "Te quiero mucho 😍",
  "Siempre pienso en ti 💭",
  "Extraño tu sonrisa 😊",
  "Eres mi persona favorita 💖",
  "No puedo esperar para verte 🥰",
  "Eres increíble ✨",
  "Me haces tan feliz 🌟"
];

let mensajeIndex = 0;
const mensajesDiv = document.getElementById('mensajes');

function mostrarMensaje() {
  mensajesDiv.style.animation = 'none';
  setTimeout(() => {
    mensajesDiv.textContent = mensajes[mensajeIndex];
    mensajesDiv.style.animation = 'slideIn 0.5s ease-out';
    mensajeIndex = (mensajeIndex + 1) % mensajes.length;
  }, 50);
}

// Mostrar primer mensaje inmediatamente
mostrarMensaje();
setInterval(mostrarMensaje, 4000);

// ========== CONTADOR DE DÍAS (desde 11/05/2023) ==========
const diasElement = document.getElementById('dias');

function calcularDias() {
  // Fecha de inicio: 11 de mayo de 2023
  const fechaInicio = new Date('2023-05-11');
  
  // Fecha actual
  const fechaActual = new Date();
  
  // Calcular la diferencia en milisegundos
  const diferenciaTiempo = fechaActual - fechaInicio;
  
  // Convertir a días
  const diasTranscurridos = Math.floor(diferenciaTiempo / (1000 * 60 * 60 * 24));
  
  return diasTranscurridos;
}

function animarContador() {
  const diasReales = calcularDias();
  let actual = 0;
  const increment = diasReales / 60; // Animación más suave
  
  const interval = setInterval(() => {
    actual += increment;
    if (actual >= diasReales) {
      actual = diasReales;
      clearInterval(interval);
    }
    diasElement.textContent = Math.floor(actual);
  }, 20);
}

// Iniciar el contador
animarContador();

// Actualizar el contador a medianoche cada día
function actualizarAMedianoche() {
  const ahora = new Date();
  const manana = new Date(ahora);
  manana.setDate(manana.getDate() + 1);
  manana.setHours(0, 0, 0, 0);
  
  const tiempoHastaMedianoche = manana - ahora;
  
  setTimeout(() => {
    animarContador(); // Actualizar el contador
    actualizarAMedianoche(); // Programar la próxima actualización
  }, tiempoHastaMedianoche);
}

actualizarAMedianoche();

// ========== SISTEMA DE CONFETI ==========
const canvas = document.getElementById('confeti');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetiParticles = [];
let animacionActiva = false;

class Confeti {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height - canvas.height;
    this.r = Math.random() * 6 + 4;
    this.d = Math.random() * 10 + 5;
    this.color = `hsl(${Math.random() * 360}, 100%, 60%)`;
    this.tilt = Math.random() * 10 - 10;
    this.tiltAngleIncremental = Math.random() * 0.07 + 0.05;
    this.tiltAngle = 0;
  }

  draw() {
    ctx.beginPath();
    ctx.lineWidth = this.r / 2;
    ctx.strokeStyle = this.color;
    ctx.moveTo(this.x + this.tilt + this.r / 4, this.y);
    ctx.lineTo(this.x + this.tilt, this.y + this.tilt + this.r / 4);
    ctx.stroke();
  }

  update() {
    this.tiltAngle += this.tiltAngleIncremental;
    this.y += (Math.cos(this.d) + 3 + this.r / 2) / 2;
    this.x += Math.sin(this.tiltAngle);
    this.tilt = Math.sin(this.tiltAngle) * 15;
  }
}

function createConfetti() {
  for (let i = 0; i < 150; i++) {
    confetiParticles.push(new Confeti());
  }
  animacionActiva = true;
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  confetiParticles.forEach((p, index) => {
    p.draw();
    p.update();
    
    if (p.y > canvas.height) {
      confetiParticles.splice(index, 1);
    }
  });
  
  if (confetiParticles.length > 0 || animacionActiva) {
    requestAnimationFrame(drawConfetti);
  }
}

// ========== CORAZONES FLOTANTES ==========
const canvasCorazones = document.getElementById('corazones');
const ctxCorazones = canvasCorazones.getContext('2d');

canvasCorazones.width = window.innerWidth;
canvasCorazones.height = window.innerHeight;

let corazones = [];

class Corazon {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 20 + 10;
    this.speedY = Math.random() * 2 + 1;
    this.speedX = Math.random() * 2 - 1;
    this.opacity = 1;
  }

  draw() {
    ctxCorazones.save();
    ctxCorazones.globalAlpha = this.opacity;
    ctxCorazones.fillStyle = '#ff69b4';
    ctxCorazones.font = `${this.size}px Arial`;
    ctxCorazones.fillText('❤️', this.x, this.y);
    ctxCorazones.restore();
  }

  update() {
    this.y -= this.speedY;
    this.x += this.speedX;
    this.opacity -= 0.01;
  }
}

function crearCorazones(x, y) {
  for (let i = 0; i < 10; i++) {
    corazones.push(new Corazon(x, y));
  }
}

function animarCorazones() {
  ctxCorazones.clearRect(0, 0, canvasCorazones.width, canvasCorazones.height);
  
  corazones.forEach((corazon, index) => {
    corazon.draw();
    corazon.update();
    
    if (corazon.opacity <= 0) {
      corazones.splice(index, 1);
    }
  });
  
  requestAnimationFrame(animarCorazones);
}

animarCorazones();

// ========== EVENTOS DE BOTONES ==========
document.getElementById('boton').addEventListener('click', function(e) {
  createConfetti();
  drawConfetti();
  crearCorazones(e.clientX, e.clientY);
  
  // Vibración si está disponible
  if (navigator.vibrate) {
    navigator.vibrate(200);
  }
});

document.getElementById('btnSorpresa').addEventListener('click', function(e) {
  // Crear múltiples explosiones de corazones
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      crearCorazones(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight
      );
    }, i * 200);
  }
  
  // Cambiar mensajes más rápido temporalmente
  let contador = 0;
  const intervaloRapido = setInterval(() => {
    mostrarMensaje();
    contador++;
    if (contador >= 5) {
      clearInterval(intervaloRapido);
    }
  }, 800);
});

// ========== AJUSTE RESPONSIVE ==========
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvasCorazones.width = window.innerWidth;
  canvasCorazones.height = window.innerHeight;
});

// ========== EASTER EGG: Click en el título ==========
document.querySelector('.title-animated').addEventListener('click', () => {
  createConfetti();
  drawConfetti();
  mensajesDiv.textContent = "¡Eres lo mejor que me ha pasado! 💕";
});