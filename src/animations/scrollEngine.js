let lenisInstance = null;

export function setLenis(l) {
  lenisInstance = l;
}

export function getLenis() {
  return lenisInstance;
}

export function stopScroll() {
  lenisInstance?.stop();
  document.documentElement.classList.add("lenis-stopped");
}

export function startScroll() {
  lenisInstance?.start();
  document.documentElement.classList.remove("lenis-stopped");
}
