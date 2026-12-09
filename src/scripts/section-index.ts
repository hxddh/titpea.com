import { sectionIndexPolicy } from "./section-index-policy";

type SectionLink = {
  id: string;
  link: HTMLAnchorElement;
  section: HTMLElement;
};

const decodeHash = (hash: string) => {
  const raw = hash.replace(/^#/, "");
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
};

function collectSections(index: HTMLElement): SectionLink[] {
  return Array.from(index.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
    .map((link) => {
      const id = decodeHash(link.hash);
      const section = document.getElementById(id);
      return section ? { id, link, section } : null;
    })
    .filter((item): item is SectionLink => item !== null);
}

function setActive(sections: SectionLink[], id: string) {
  sections.forEach((item) => {
    if (item.id === id) {
      item.link.setAttribute("aria-current", "location");
    } else {
      item.link.removeAttribute("aria-current");
    }
  });
}

function activeSection(index: HTMLElement, sections: SectionLink[]) {
  const indexRect = index.getBoundingClientRect();
  const lowerEdge = indexRect.bottom + 2;
  const readingLine = Math.min(
    window.innerHeight - 1,
    indexRect.bottom +
      Math.max(
        sectionIndexPolicy.minimumActivationOffsetPx,
        window.innerHeight * sectionIndexPolicy.activationViewportRatio,
      ),
  );
  const hashed = sections.find((item) => item.id === decodeHash(window.location.hash));

  if (hashed) {
    const rect = hashed.section.getBoundingClientRect();
    // A section parked on the sticky edge still counts: lowerEdge is index
    // bottom + 2px, and short sections (padding-bottom: 0) sit exactly on
    // scroll-margin. Keep the hashed target while it remains in view.
    if (rect.top >= indexRect.bottom - 2 && rect.top < window.innerHeight - 24) return hashed;
  }

  return sections.reduce((active, item) => {
    const rect = item.section.getBoundingClientRect();
    return rect.top <= readingLine && rect.bottom > lowerEdge ? item : active;
  }, sections[0]);
}

function mountSectionIndex(index: HTMLElement) {
  const sections = collectSections(index);
  if (sections.length === 0) return;
  const toggle = index.querySelector<HTMLButtonElement>("[data-section-index-toggle]");
  const symbol = index.querySelector<HTMLElement>("[data-section-index-symbol]");

  const setOpen = (open: boolean) => {
    index.toggleAttribute("data-menu-open", open);
    toggle?.setAttribute("aria-expanded", String(open));
    if (symbol) symbol.textContent = open ? "−" : "+";
  };

  toggle?.addEventListener("click", () => setOpen(!index.hasAttribute("data-menu-open")));
  document.addEventListener("click", (event) => {
    if (index.hasAttribute("data-menu-open") && !index.contains(event.target as Node)) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !index.hasAttribute("data-menu-open")) return;
    setOpen(false);
    toggle?.focus();
  });

  let scheduled = false;
  const update = () => {
    scheduled = false;
    setActive(sections, activeSection(index, sections).id);
  };
  const scheduleUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(update);
  };

  sections.forEach((item) => {
    item.link.addEventListener("click", (event) => {
      event.preventDefault();
      setActive(sections, item.id);
      setOpen(false);

      const sectionTop = item.section.getBoundingClientRect().top + window.scrollY;
      const scrollMargin = Number.parseFloat(getComputedStyle(item.section).scrollMarginTop) || 0;

      window.scrollTo({ top: Math.max(0, sectionTop - scrollMargin), left: 0, behavior: "instant" });
      history.pushState(null, "", `#${encodeURIComponent(item.id)}`);
      // The jump replaces the link's own, so move focus as it would have:
      // the next Tab continues inside the section, not back in the header.
      if (!item.section.hasAttribute("tabindex")) item.section.setAttribute("tabindex", "-1");
      item.section.focus({ preventScroll: true });
      window.setTimeout(scheduleUpdate, sectionIndexPolicy.clickStabilizeDelayMs);
    });
  });

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("hashchange", scheduleUpdate);
  setActive(sections, sections[0].id);
  scheduleUpdate();
}

/** The local nav shows only once the site header has scrolled out of view,
 * so a product page never stacks two bars (chrome.css hides it until then). */
function mountPin(index: HTMLElement) {
  const header = document.querySelector(".site-header");
  if (!header || !("IntersectionObserver" in window)) {
    index.setAttribute("data-pinned", "");
    return;
  }
  // An open section menu keeps the bar in place, so it never vanishes under the
  // pointer; closing the menu settles the bar against the header again.
  let headerInView = true;
  const update = () => index.toggleAttribute("data-pinned", !headerInView || index.hasAttribute("data-menu-open"));
  new IntersectionObserver(([entry]) => {
    headerInView = entry.isIntersecting;
    update();
  }).observe(header);
  new MutationObserver(update).observe(index, { attributes: true, attributeFilter: ["data-menu-open"] });
}

document.querySelectorAll<HTMLElement>("[data-section-index]").forEach((index) => {
  mountPin(index);
  mountSectionIndex(index);
});
