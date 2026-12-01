const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const headerFrame = document.querySelector<HTMLElement>("[data-header-frame]");
if (headerFrame) {
  let pending = false;
  const syncHeader = () => {
    headerFrame.classList.toggle("is-scrolled", window.scrollY > 48);
    pending = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!pending) {
        pending = true;
        requestAnimationFrame(syncHeader);
      }
    },
    { passive: true },
  );
  new ResizeObserver(() => {
    document.documentElement.style.setProperty(
      "--header-offset",
      `${headerFrame.offsetHeight + 24}px`,
    );
  }).observe(headerFrame);
  syncHeader();
}

const trail = document.querySelector<HTMLElement>("[data-binary-trail]");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
if (trail) {
  let lastTime = 0;
  let lastX = -100;
  let lastY = -100;
  let bit = 0;
  const clearTrail = () => trail.replaceChildren();
  document.addEventListener(
    "pointermove",
    (event) => {
      if (
        event.pointerType !== "mouse" ||
        !finePointer.matches ||
        reducedMotion.matches ||
        document.hidden ||
        document.querySelector("dialog[open]")
      )
        return;
      const now = performance.now();
      if (
        now - lastTime < 45 ||
        Math.hypot(event.clientX - lastX, event.clientY - lastY) < 12
      )
        return;
      if (trail.childElementCount >= 12) trail.firstElementChild?.remove();
      const particle = document.createElement("span");
      particle.textContent = String(bit++ % 2);
      particle.style.left = `${event.clientX + 13}px`;
      particle.style.top = `${event.clientY + 10}px`;
      trail.append(particle);
      const animation = particle.animate(
        [
          { opacity: 0, transform: "translate3d(0, 0, 0)" },
          { opacity: 0.4, offset: 0.15 },
          { opacity: 0, transform: "translate3d(-10px, 14px, 0)" },
        ],
        { duration: 620, easing: "ease-out" },
      );
      animation.finished.then(
        () => particle.remove(),
        () => particle.remove(),
      );
      lastTime = now;
      lastX = event.clientX;
      lastY = event.clientY;
    },
    { passive: true },
  );
  reducedMotion.addEventListener("change", clearTrail);
  finePointer.addEventListener("change", clearTrail);
  document.addEventListener("visibilitychange", clearTrail);
  window.addEventListener("blur", clearTrail);
}

const study = document.querySelector<HTMLElement>("[data-ascii-study]");

if (study) {
  const canvas = study.querySelector("canvas");
  const context = canvas?.getContext("2d");
  const toggle = study.querySelector<HTMLButtonElement>("[data-motion-toggle]");
  const label = study.querySelector<HTMLElement>("[data-motion-label]");

  if (canvas && context && toggle && label) {
    let frame: number | null = null;
    let inView = true;
    let phase = 0.7;
    let previousTime: number | null = null;
    let width = 1;
    let height = 1;
    let userPaused = document.documentElement.dataset.motion === "paused";

    const draw = () => {
      context.clearRect(0, 0, width, height);
      const columns = Math.min(91, Math.floor(width / 5.8));
      const rows = Math.floor(height / 8.5);
      const cellWidth = width / columns;
      const cellHeight = height / rows;
      const scale = Math.min(width, height) * 0.395;
      const rotationX = 0.67 + Math.sin(phase * 0.35) * 0.16;
      const rotationY = phase * 0.44;
      const characters = ".,:;+*oO#@";
      const points = new Map<number, { z: number; light: number }>();

      // Sample a torus in 3D, then resolve its visible surface into a text grid.
      for (let u = 0; u < Math.PI * 2; u += 0.034) {
        for (let v = 0; v < Math.PI * 2; v += 0.068) {
          const ripple = 1 + Math.sin(u * 3 + phase * 0.7) * 0.055;
          const radius = 0.69 + 0.285 * Math.cos(v);
          const x = radius * Math.cos(u) * ripple;
          const y = radius * Math.sin(u) * ripple;
          const z = 0.285 * Math.sin(v);
          const y1 = y * Math.cos(rotationX) - z * Math.sin(rotationX);
          const z1 = y * Math.sin(rotationX) + z * Math.cos(rotationX);
          const x2 = x * Math.cos(rotationY) + z1 * Math.sin(rotationY);
          const z2 = -x * Math.sin(rotationY) + z1 * Math.cos(rotationY);
          const perspective = 3.6 / (3.6 - z2);
          const col = Math.floor(
            (width * 0.5 + x2 * scale * perspective) / cellWidth,
          );
          const row = Math.floor(
            (height * 0.5 + y1 * scale * perspective) / cellHeight,
          );
          if (col < 0 || col >= columns || row < 0 || row >= rows) continue;
          const key = row * columns + col;
          if ((points.get(key)?.z ?? -Infinity) > z2) continue;
          const light = Math.max(
            0,
            Math.min(1, 0.47 + z2 * 0.4 - y1 * 0.28 + Math.sin(v + u) * 0.12),
          );
          points.set(key, { z: z2, light });
        }
      }
      context.font = `${Math.max(7, cellHeight * 0.96)}px 'Cascadia Code', Consolas, monospace`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      for (const [key, point] of points) {
        const col = key % columns;
        const row = Math.floor(key / columns);
        const index = Math.min(
          characters.length - 1,
          Math.floor(point.light * characters.length),
        );
        const warm = point.light > 0.76;
        context.fillStyle = warm
          ? `rgba(255,190,145,${0.6 + point.light * 0.4})`
          : `rgba(251,120,79,${0.25 + point.light * 0.75})`;
        context.fillText(
          characters[index],
          (col + 0.5) * cellWidth,
          (row + 0.5) * cellHeight,
        );
      }
    };

    const shouldRun = () =>
      !userPaused && !reducedMotion.matches && inView && !document.hidden;
    const tick = (time: number) => {
      if (!shouldRun()) {
        frame = null;
        previousTime = null;
        return;
      }
      // Cap the study at 24fps; it should never compete with reading or scrolling.
      if (previousTime === null || time - previousTime >= 1000 / 24) {
        if (previousTime !== null)
          phase += Math.min(time - previousTime, 80) / 1000;
        previousTime = time;
        draw();
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      const paused = userPaused || reducedMotion.matches;
      toggle.disabled = reducedMotion.matches;
      toggle.setAttribute("aria-pressed", String(paused));
      toggle.setAttribute(
        "aria-label",
        paused ? "Resume rotating ASCII study" : "Pause rotating ASCII study",
      );
      label.hidden = false;
      label.textContent = reducedMotion.matches
        ? "Motion reduced"
        : paused
          ? "Click the study to resume"
          : "Click the study to pause";
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      previousTime = null;
      draw();
      if (shouldRun()) frame = requestAnimationFrame(tick);
    };
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
      study.dataset.ready = "true";
    };
    new ResizeObserver(resize).observe(canvas);
    new IntersectionObserver(
      (entries) => {
        inView = entries[0].isIntersecting;
        sync();
      },
      { threshold: 0.05 },
    ).observe(study);
    toggle.addEventListener("click", () => {
      userPaused = !userPaused;
      if (userPaused) document.documentElement.dataset.motion = "paused";
      else delete document.documentElement.dataset.motion;
      try {
        localStorage.setItem("lemar-motion", userPaused ? "paused" : "playing");
      } catch {}
      sync();
    });
    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
  }
}

const clock = document.querySelector<HTMLElement>("[data-ph-time]");
if (clock) {
  const update = () => {
    clock.textContent = `${new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Manila" }).format(new Date())} PHT`;
  };
  update();
  const interval = window.setInterval(() => {
    if (!document.hidden) update();
  }, 60_000);
  window.addEventListener("pagehide", () => clearInterval(interval), {
    once: true,
  });
}

const contactDialog =
  document.querySelector<HTMLDialogElement>("#contact-dialog");
if (contactDialog && typeof contactDialog.showModal === "function") {
  let previousFocus: HTMLElement | null = null;
  document
    .querySelectorAll<HTMLAnchorElement>("[data-contact-trigger]")
    .forEach((trigger) => {
      trigger.addEventListener("click", (event) => {
        event.preventDefault();
        if (contactDialog.open) return;
        previousFocus = trigger;
        // Older browsers need the scrollbar's space restored while scrolling is locked.
        if (!CSS.supports("scrollbar-gutter", "stable")) {
          const gap = Math.max(
            0,
            window.innerWidth - document.documentElement.clientWidth,
          );
          document.documentElement.style.setProperty(
            "--dialog-scrollbar-gap",
            `${gap}px`,
          );
        }
        contactDialog.showModal();
        document.documentElement.classList.add("dialog-open");
      });
    });
  contactDialog.addEventListener("click", (event) => {
    if (event.target !== contactDialog) return;
    const rect = contactDialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      contactDialog.close();
  });
  contactDialog.addEventListener("close", () => {
    document.documentElement.classList.remove("dialog-open");
    document.documentElement.style.removeProperty("--dialog-scrollbar-gap");
    previousFocus?.focus({ preventScroll: true });
  });
  contactDialog.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const targets = [
      ...contactDialog.querySelectorAll<HTMLElement>(
        "button:not([disabled]), a[href]",
      ),
    ];
    const first = targets[0];
    const last = targets[targets.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  });
}

const projectIndex = document.querySelector<HTMLElement>(
  "[data-projects-index]",
);
if (projectIndex) {
  const search = projectIndex.querySelector<HTMLInputElement>(
    "[data-project-search]",
  );
  const filters = [
    ...projectIndex.querySelectorAll<HTMLButtonElement>("[data-filter]"),
  ];
  const cards = [
    ...projectIndex.querySelectorAll<HTMLElement>(".project-card"),
  ];
  const count = projectIndex.querySelector<HTMLElement>("[data-project-count]");
  const empty = projectIndex.querySelector<HTMLElement>("[data-project-empty]");
  let active = "all";
  const update = () => {
    const query = search?.value.trim().toLocaleLowerCase() ?? "";
    let visible = 0;
    cards.forEach((card) => {
      const matches =
        (active === "all" || card.dataset.category === active) &&
        (card.dataset.search ?? "").includes(query);
      card.hidden = !matches;
      if (matches) visible++;
    });
    filters.forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.filter === active),
      ),
    );
    if (count)
      count.textContent = `Showing ${visible} of ${cards.length} projects`;
    if (empty) empty.hidden = visible !== 0;
  };
  filters.forEach((button) =>
    button.addEventListener("click", () => {
      active = button.dataset.filter ?? "all";
      update();
    }),
  );
  search?.addEventListener("input", update);
  projectIndex
    .querySelector("[data-project-reset]")
    ?.addEventListener("click", () => {
      active = "all";
      if (search) {
        search.value = "";
        search.focus();
      }
      update();
    });
}

const blogExplorer = document.querySelector<HTMLElement>(
  "[data-blog-explorer]",
);
if (blogExplorer) {
  const controls = blogExplorer.querySelector<HTMLFormElement>(
    "[data-blog-controls]",
  );
  const search =
    blogExplorer.querySelector<HTMLInputElement>("[data-blog-query]");
  const topic =
    blogExplorer.querySelector<HTMLSelectElement>("[data-blog-topic]");
  const results = blogExplorer.querySelector<HTMLElement>(
    "[data-blog-results]",
  );
  const archive = blogExplorer.querySelector<HTMLTemplateElement>(
    "[data-blog-archive]",
  );
  const count = blogExplorer.querySelector<HTMLElement>("[data-blog-count]");
  const pagination = blogExplorer.querySelector<HTMLElement>(
    "[data-blog-pagination]",
  );
  const empty = blogExplorer.querySelector<HTMLElement>("[data-blog-empty]");
  const resets = [
    ...blogExplorer.querySelectorAll<HTMLButtonElement>("[data-blog-reset]"),
  ];
  if (
    controls &&
    search &&
    topic &&
    results &&
    archive &&
    count &&
    pagination &&
    empty
  ) {
    const normalize = (value: string) =>
      value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase();
    const cards = [
      ...archive.content.querySelectorAll<HTMLElement>(".blog-post-card"),
    ].map((card) => ({
      element: card,
      text: normalize(card.dataset.blogSearch ?? ""),
      tags: JSON.parse(card.dataset.blogTags ?? "[]") as string[],
    }));
    const defaultResults = results.cloneNode(true) as HTMLElement;
    const defaultCount = count.textContent;
    const update = (writeUrl = true) => {
      const query = search.value.trim();
      const words = normalize(query).split(/\s+/).filter(Boolean);
      const filtering = words.length > 0 || topic.value !== "";
      if (filtering) {
        const matches = cards.filter(
          (card) =>
            words.every((word) => card.text.includes(word)) &&
            (!topic.value || card.tags.includes(topic.value)),
        );
        const list = document.createElement("div");
        list.className = "blog-post-list";
        matches.forEach(({ element }) => list.append(element.cloneNode(true)));
        results.replaceChildren(list);
        count.textContent = `${matches.length} of ${cards.length} notes${topic.value ? ` · ${topic.value}` : ""} · newest first`;
        empty.hidden = matches.length !== 0;
      } else {
        results.replaceChildren(
          ...[...defaultResults.childNodes].map((node) => node.cloneNode(true)),
        );
        count.textContent = defaultCount;
        empty.hidden = true;
      }
      pagination.hidden = filtering;
      resets[0].hidden = !filtering;
      if (writeUrl) {
        const url = new URL(window.location.href);
        if (query) url.searchParams.set("q", query);
        else url.searchParams.delete("q");
        if (topic.value) url.searchParams.set("topic", topic.value);
        else url.searchParams.delete("topic");
        window.history.replaceState(null, "", url);
      }
    };
    const readUrl = () => {
      const params = new URLSearchParams(window.location.search);
      search.value = params.get("q") ?? "";
      const selectedTopic = params.get("topic") ?? "";
      topic.value = [...topic.options].some(
        (option) => option.value === selectedTopic,
      )
        ? selectedTopic
        : "";
      update(false);
    };
    controls.hidden = false;
    readUrl();
    controls.addEventListener("submit", (event) => {
      event.preventDefault();
      update();
    });
    search.addEventListener("input", () => update());
    topic.addEventListener("change", () => update());
    window.addEventListener("popstate", readUrl);
    resets.forEach((reset) =>
      reset.addEventListener("click", () => {
        search.value = "";
        topic.value = "";
        update();
        search.focus();
      }),
    );
  }
}
