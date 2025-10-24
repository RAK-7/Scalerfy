// TRUSTED BY SECTION
document.addEventListener("DOMContentLoaded", function () {
  gsap.registerPlugin(ScrollTrigger);

  const marquee = document.querySelector('.logo-track');
  const totalWidth = marquee.scrollWidth / 2; // Since logos are duplicated

  gsap.to(marquee, {
    x: `-${totalWidth}px`,
    ease: "none",
    duration: 20,
    repeat: -1
  });
});





// CASE STUDIES SECTION
gsap.registerPlugin(ScrollTrigger);

const wrappers = document.querySelectorAll(".image-wrapper");

wrappers.forEach((wrapper, index) => {
  const image = wrapper.querySelector("img");
  const origin = (index % 2 === 0) ? "bottom left" : "bottom right";

  // Main scale up timeline (tied to scroll)
  gsap.fromTo(image,
    {
      scaleX: 0,
      scaleY: 0,
      transformOrigin: origin
    },
    {
      scaleX: 1,
      scaleY: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: wrapper,
        start: "top 85%",
        end: "top 50%",
        scrub: 1.5,

        // Scroll DOWN: shrink previous
        onEnter: () => {
          if (index > 0) {
            const prevImage = wrappers[index - 1].querySelector("img");
            gsap.to(prevImage, {
              scaleX: 0,
              scaleY: 0,
              duration: 3,
              ease: "power2.inOut"
            });
          }
        },

        // Scroll UP: shrink current (to re-grow previous)
        onEnterBack: () => {
          gsap.to(image, {
            scaleX: 0,
            scaleY: 0,
            duration: 3,
            ease: "power2.inOut"
          });

          if (index > 0) {
            const prevImage = wrappers[index - 1].querySelector("img");
            gsap.to(prevImage, {
              scaleX: 1,
              scaleY: 1,
              duration: 3,
              ease: "power2.out"
            });
          }
        }
      }
    }
  );
});





// MARKETING SOLUTIONS SECTION
// Initialize AOS (Animate On Scroll)
AOS.init({
  duration: 1000,
  once: true,
});

document.addEventListener("DOMContentLoaded", function () {
  gsap.registerPlugin(ScrollTrigger);

  // Animate cards from left to center
  gsap.utils.toArray(".from-left").forEach(card => {
    gsap.fromTo(card,
      { x: -500, opacity: 1 },
      {
        x: 150,
        opacity: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          end: "top 40%",
          scrub: true,
        }
      }
    );
  });

  // Animate cards from right to center
  gsap.utils.toArray(".from-right").forEach(card => {
    gsap.fromTo(card,
      { x: 300, opacity: 1 },
      {
        x: -300,
        opacity: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          end: "top 40%",
          scrub: true,
        }
      }
    );
  });
});




// RING PICTURES


const logoRing = document.getElementById("logoRing");
const images = document.querySelectorAll(".circle-img");
const totalImages = images.length;
let angleOffset = 0;
let scale = 120;
const scaleFactor = 1;
const maxSize = 180;
const minSize = 100;

function getDynamicRadius(size) {
  // Calculates minimum radius to avoid overlap between images
  const angleBetween = (2 * Math.PI) / totalImages;
  const safeSpacing = size / Math.sin(angleBetween / 2);
  return safeSpacing / 2;
}

function positionImages() {
  const radius = getDynamicRadius(scale);

  images.forEach((img, i) => {
    const angle = (360 / totalImages) * i + angleOffset;
    const rad = angle * (Math.PI / 180);
    const x = 200 + radius * Math.cos(rad);
    const y = 200 + radius * Math.sin(rad);
    img.style.left = `${x}px`;
    img.style.top = `${y}px`;
  });
}

// Initial layout
positionImages();

let lastScrollTop = 0;

window.addEventListener("scroll", () => {
  const st = window.pageYOffset || document.documentElement.scrollTop;

  // Scroll direction controls rotation
  angleOffset += (st > lastScrollTop) ? 2 : -2;

  // Resize images smoothly
  if (st > lastScrollTop) {
    scale = Math.min(maxSize, scale + scaleFactor);
  } else {
    scale = Math.max(minSize, scale - scaleFactor);
  }

  // Apply size and reposition
  images.forEach(img => {
    img.style.width = `${scale}px`;
    img.style.height = `${scale}px`;
  });

  positionImages();

  lastScrollTop = st <= 0 ? 0 : st;
});

