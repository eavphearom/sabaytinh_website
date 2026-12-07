import { useEffect } from "react";

// Capture scroll events so nested galleries and panels get the same behavior.
export default function Scrollbars() {
  useEffect(() => {
    const timers = new Map();

    const handleScroll = (event) => {
      const element = event.target === document
        ? document.documentElement
        : event.target;
      if (!(element instanceof Element)) return;

      element.classList.add("is-scrolling");
      clearTimeout(timers.get(element));
      timers.set(element, setTimeout(() => {
        element.classList.remove("is-scrolling");
        timers.delete(element);
      }, 900));
    };

    document.addEventListener("scroll", handleScroll, { capture: true, passive: true });
    return () => {
      document.removeEventListener("scroll", handleScroll, true);
      timers.forEach((timer, element) => {
        clearTimeout(timer);
        element.classList.remove("is-scrolling");
      });
    };
  }, []);

  return null;
}
