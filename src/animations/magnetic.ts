import gsap from "gsap";

/**
 * Magnetic hover: the element eases toward the cursor while hovered, and
 * springs back on leave. Strength is the max travel in px.
 */
export function initMagnetic(strength = 0.4): void {
  const targets = document.querySelectorAll<HTMLElement>("[data-magnetic]");

  targets.forEach((el) => {
    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });

    el.addEventListener("mousemove", (event) => {
      const rect = el.getBoundingClientRect();
      const relX = event.clientX - rect.left - rect.width / 2;
      const relY = event.clientY - rect.top - rect.height / 2;
      xTo(relX * strength);
      yTo(relY * strength);
    });

    el.addEventListener("mouseleave", () => {
      xTo(0);
      yTo(0);
    });
  });
}
