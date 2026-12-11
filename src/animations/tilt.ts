import gsap from "gsap";

/**
 * 3D tilt: cards rotate toward the cursor on hover for a sense of depth,
 * and ease back to flat on leave.
 */
export function initTilt(maxDeg = 8): void {
  const cards = document.querySelectorAll<HTMLElement>("[data-tilt]");

  cards.forEach((card) => {
    const rotX = gsap.quickTo(card, "rotationX", { duration: 0.4, ease: "power2.out" });
    const rotY = gsap.quickTo(card, "rotationY", { duration: 0.4, ease: "power2.out" });

    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      rotY(px * maxDeg * 2);
      rotX(-py * maxDeg * 2);
    });

    card.addEventListener("mouseleave", () => {
      rotX(0);
      rotY(0);
    });
  });
}
