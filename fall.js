// The mi falling across the top of the home page, moved as the game moves them: they speed up under gravity, and one
// that reaches the bottom stops where it touched, puffs out a few sparks of its own colour and fades in a quarter of a
// second, as in GameScene.miHitFloor. It is then taken away and, a moment later, a new one falls from the top. Nothing
// is looped by the stylesheet, so a mi cannot be left half faded. For those who prefer reduced motion nothing moves.
(() => {
  const field = document.querySelector(".falling");
  if (!field || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const FADE = 250, SPARK = 500, SPARKS = 7, REACH = 26;       // milliseconds, count, pixels
  const colours = { red: "#D55E00", green: "#00805D", blue: "#7FD0F7", gold: "#F0E442" };
  const rand = (low, high) => low + Math.random() * (high - low);

  const mi = [...field.querySelectorAll(".mi")].map((node) => {
    node.style.top = "0";
    const name = Object.keys(colours).find((c) => node.classList.contains("mi-" + c));
    return { node, colour: colours[name], y: 0, v: 0, g: 1, state: "wait" };
  });

  const size = (m) => m.node.offsetWidth;
  const height = () => field.clientHeight;

  // A fall of about five seconds across the picture, a little different for each mi.
  const gravity = (m) => (2 * height()) / (5 * 5) * m.g;

  function place(m) {
    m.node.style.transform = `translateY(${m.y}px)`;
  }

  function release(m, fallen = 0) {
    m.node.getAnimations().forEach((a) => a.cancel());
    m.node.style.visibility = "visible";
    m.g = rand(0.75, 1.3);
    // Start somewhere along the way: a position, with the speed gravity would have given by then.
    const drop = fallen * (height() - size(m));
    m.y = -size(m) + drop;
    m.v = Math.sqrt(2 * gravity(m) * Math.max(drop, 0));
    m.state = "fall";
    place(m);
  }

  function spark(m) {
    const x = m.node.offsetLeft + size(m) / 2, y = height() - 3;
    for (let i = 0; i < SPARKS; i++) {
      const angle = ((i + rand(-0.25, 0.25)) / SPARKS) * 2 * Math.PI, reach = REACH * rand(0.7, 1.3);
      const dot = document.createElement("i");
      dot.className = "spark";
      dot.style.cssText = `left:${x}px;top:${y}px;background:${m.colour}`;
      field.append(dot);
      dot.animate(
        [
          { transform: "translate(0, 0)", opacity: 0.9 },
          { transform: `translate(${Math.cos(angle) * reach}px, ${-Math.sin(angle) * reach}px)`, opacity: 0 },
        ],
        { duration: SPARK * rand(0.8, 1.2), easing: "ease-out", fill: "forwards" },
      ).finished.then(() => dot.remove(), () => dot.remove());
    }
  }

  function land(m) {
    m.state = "fade";
    m.y = height() - size(m);
    m.v = 0;
    place(m);
    spark(m);
    const fade = m.node.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE, fill: "forwards" });
    const gone = () => {
      m.node.style.visibility = "hidden";
      m.state = "wait";
      setTimeout(() => release(m), rand(300, 1500));
    };
    fade.finished.then(gone, () => {});
  }

  let last = performance.now();
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    for (const m of mi) {
      if (m.state !== "fall") continue;
      m.v += gravity(m) * dt;
      m.y += m.v * dt;
      if (m.y >= height() - size(m)) land(m);
      else place(m);
    }
    requestAnimationFrame(frame);
  }

  mi.forEach((m, i) => release(m, [0.3, 0.05, 0.55, 0.2][i % 4]));
  requestAnimationFrame(frame);
})();
