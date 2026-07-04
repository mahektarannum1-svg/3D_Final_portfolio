import gsap from "gsap";

// initialFX: runs after the loading screen completes
// Rewritten to use free GSAP features only (no SplitText Club plugin)
export function initialFX() {
  document.body.style.overflowY = "auto";
  const mainEl = document.getElementsByTagName("main")[0];
  if (mainEl) {
    mainEl.classList.add("main-active");
  }

  gsap.to("body", {
    backgroundColor: "#0a0e17",
    duration: 0.5,
    delay: 0.5,
  });

  // Fade in landing text elements
  gsap.fromTo(
    [".landing-intro h2", ".landing-intro h1"],
    { opacity: 0, y: 60, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.15,
      delay: 0.2,
    }
  );

  gsap.fromTo(
    [".landing-info h3", ".landing-info-h2"],
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      y: 0,
      stagger: 0.2,
      delay: 0.5,
    }
  );

  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );

  // Profile image entrance
  gsap.fromTo(
    ".profile-image-wrapper",
    { opacity: 0, scale: 0.92, y: 30 },
    {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 1.4,
      ease: "power3.out",
      delay: 0.4,
    }
  );

  // Looping title animation (no SplitText - use opacity toggle)
  loopTitles();
}

function loopTitles() {
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 2 });

  gsap.set(".landing-h2-2", { opacity: 0, y: 40 });
  gsap.set(".landing-h2-info-1", { opacity: 0, y: 40 });

  tl.to(".landing-h2-1", { opacity: 0, y: -40, duration: 0.8, ease: "power2.in", delay: 3 })
    .to(".landing-h2-2", { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "<0.1")
    .to(".landing-h2-info", { opacity: 0, y: -40, duration: 0.8, ease: "power2.in" }, "<")
    .to(".landing-h2-info-1", { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "<0.1")

    .to(".landing-h2-2", { opacity: 0, y: -40, duration: 0.8, ease: "power2.in", delay: 3 })
    .to(".landing-h2-1", { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "<0.1")
    .to(".landing-h2-info-1", { opacity: 0, y: -40, duration: 0.8, ease: "power2.in" }, "<")
    .to(".landing-h2-info", { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "<0.1");
}
