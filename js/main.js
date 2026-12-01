// Entry animation for the single-page (no iframe) build.
// The six destination pages are plain sections here, so their own
// scroll-driven animations run on this document's scroll, as they did
// when each page was opened on its own.

console.clear();

gsap.registerPlugin(ScrollTrigger);

const cssScrollDriven = CSS.supports("animation-timeline: scroll()");

window.addEventListener("load", () => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".wrapper",
      start: "top top",
      end: "+=150%",
      pin: true,
      scrub: true,
      markers: false
    }
  });

  if (!cssScrollDriven) {
    tl.to("img", {
      scale: 2,
      z: 250,
      transformOrigin: "center center",
      ease: "power1.inOut"
    }).to(
      ".section.hero",
      {
        scale: 1.2,
        transformOrigin: "center center",
        ease: "power1.inOut"
      },
      "<"
    );

    gsap.to(".image-container img", {
      scale: 3.6,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: true
      }
    });
  }

  ScrollTrigger.refresh();
});
