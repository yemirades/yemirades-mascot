import { Duel, duration, makeGround, makeScene } from "./scene.js";

const stage = document.querySelector("#stage");
const footerCanvas = document.querySelector("#footer-canvas");
const idleCanvas = document.querySelector("#idle-canvas");
const mascotButton = document.querySelector("#mascot-button");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const desktop = matchMedia("(min-width: 1024px)");

async function loadImages() {
  const names = ["mascot", "band0", "band1", "band2", "band3", "collar", "tooth0", "tooth1", "tooth2"];
  return Object.fromEntries(await Promise.all(names.map(async (name) => {
    const image = new Image();
    image.decoding = "async";
    image.src = `./assets/${name}.webp`;
    await image.decode();
    return [name, image];
  })));
}

function start(images) {
  const scene = makeScene(images);
  const duel = new Duel();
  const footer = footerCanvas.getContext("2d");
  const idle = idleCanvas.getContext("2d");
  let state = "idle";
  let progress = 0;
  let previousTime = 0;
  let idleScale = 1;
  let footerScale = 1;
  let footerWidth = 0;
  let ground;
  let pointerTime = -Infinity;
  let targetX = 0, targetY = 0, lookX = 0, lookY = 0;

  function resize() {
    const density = Math.min(2, devicePixelRatio || 1);
    const width = stage.clientWidth;
    if (!width) return;
    idleScale = desktop.matches ? 1.055 : Math.min(.775, width / 415);
    idleCanvas.width = Math.round(210 * density);
    idleCanvas.height = Math.round(144 * density);
    idle.setTransform(idleCanvas.width / 210 * idleScale, 0, 0, idleCanvas.height / 144 * idleScale, 0, idleCanvas.height);
    footerScale = idleScale;
    footerWidth = width / footerScale;
    footerCanvas.style.height = `${Math.ceil(278 * footerScale)}px`;
    footerCanvas.width = Math.round(width * density);
    footerCanvas.height = Math.round(Math.ceil(278 * footerScale) * density);
    footer.setTransform(footerCanvas.width / footerWidth, 0, 0, footerCanvas.height / (278 * footerScale) * footerScale, 0, footerCanvas.height);
    ground = undefined;
  }

  function updateStage() {
    if (reducedMotion.matches) return;
    const atBottom = stage.getBoundingClientRect().bottom <= innerHeight + 12;
    if (atBottom && state === "idle") {
      state = "playing";
      progress = 0;
      previousTime = 0;
      mascotButton.hidden = true;
      idleCanvas.hidden = true;
    }
  }

  function frame(time) {
    if (reducedMotion.matches) return;
    const dt = previousTime ? Math.min(.06, Math.max(0, time - previousTime) / 1000) : 0;
    previousTime = time;
    if (state === "playing") progress += dt;
    if (state === "playing" && progress >= duration) {
      state = "done";
      footer.clearRect(0, -310, footerWidth, 312);
    }
    const isIdle = state === "idle";
    if (isIdle || state === "playing") {
      const seconds = time / 1000;
      const ease = 1 - Math.exp(-9 * dt);
      lookX += ease * ((time - pointerTime < 1900 ? targetX : .45 * Math.sin(1.08 * seconds)) - lookX);
      lookY += ease * ((time - pointerTime < 1900 ? targetY : .26 * Math.cos(.86 * seconds)) - lookY);
      const motion = {
        now: isIdle ? seconds : progress,
        x: lookX,
        y: lookY,
        blink: isIdle ? Math.exp(-(((seconds % 3.72 - 2.56) / .054) ** 2)) : 0,
        guard: isIdle ? duel.advance(dt, seconds) : desktop.matches ? duel.lower(progress) : undefined,
      };
      const context = isIdle ? idle : footer;
      const width = isIdle ? 210 / idleScale : footerWidth;
      if (!isIdle && !ground) ground = makeGround(width, Math.min(2, footerCanvas.width / width));
      context.clearRect(0, -310, width, 312);
      scene(context, width, isIdle ? idleScale : footerScale, desktop.matches ? 106 : 78, !desktop.matches, isIdle ? -1 : progress, motion, ground);
    }
    requestAnimationFrame(frame);
  }

  mascotButton.addEventListener("click", (event) => {
    if (state !== "idle" || !desktop.matches) return;
    if (event.shiftKey) duel.dark = !duel.dark;
    else duel.play();
  });
  document.querySelector("#play-move").addEventListener("click", () => {
    if (desktop.matches && state === "idle") {
      duel.play();
      mascotButton.focus();
    } else document.querySelector("#worm").scrollIntoView({ behavior: "smooth" });
  });
  document.querySelector("#replay").addEventListener("click", () => {
    state = "playing";
    progress = 0;
    previousTime = 0;
  });
  addEventListener("pointermove", (event) => {
    if (state !== "idle" || !desktop.matches) return;
    pointerTime = performance.now();
    targetX = -Math.tanh((event.clientX - innerWidth + 68) / 95);
    targetY = Math.tanh((event.clientY - innerHeight + 68) / 95);
  }, { passive: true });
  addEventListener("scroll", updateStage, { passive: true });
  addEventListener("resize", () => { resize(); updateStage(); }, { passive: true });
  resize();
  updateStage();
  requestAnimationFrame(frame);
}

if (!reducedMotion.matches) loadImages().then(start).catch((error) => console.error("Could not load the mascot", error));
