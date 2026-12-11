/**
 * Split an element's text into per-character <span>s (inline-block) so each
 * character can be animated independently. Spaces are preserved. Returns the
 * created character spans in order.
 */
export function splitToChars(el: HTMLElement): HTMLElement[] {
  const text = el.textContent ?? "";
  el.textContent = "";
  el.setAttribute("aria-label", text);
  const spans: HTMLElement[] = [];

  for (const char of text) {
    const span = document.createElement("span");
    span.className = "inline-block will-change-transform";
    span.setAttribute("aria-hidden", "true");
    span.textContent = char === " " ? " " : char;
    el.appendChild(span);
    spans.push(span);
  }
  return spans;
}
