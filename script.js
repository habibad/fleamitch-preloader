// Data Array (Tomar deya structure onujayi)
const preloaderData = [
  {
    word: "Careful",
    letters: [
      { char: "C", img: "/images/C-01.png" },
      { char: "a", img: "/images/A-01.png" },
      { char: "r", img: "/images/R-01.png" },
      { char: "e", img: "/images/E-01.png" },
      { char: "f", img: "/images/F-01.png" },
      { char: "u", img: "/images/F-01.png" },
      { char: "l", img: "/images/L-01.png" },
    ],
  },
  {
    word: "What",
    letters: [
      { char: "W", img: "/images/W-01.png" },
      { char: "h", img: "/images/H-01.png" },
      { char: "a", img: "/images/A-01.png" },
      { char: "t", img: "/images/T-01.png" },
    ],
  },
  {
    word: "You",
    letters: [
      { char: "Y", img: "/images/Y-01.png" },
      { char: "o", img: "/images/O-01.png" },
      { char: "u", img: "/images/U-01.png" },
    ],
  },
  {
    word: "Consume",
    letters: [
      { char: "C", img: "/images/C-01.png" },
      { char: "o", img: "/images/O-01.png" },
      { char: "n", img: "/images/N-01.png" },
      { char: "s", img: "/images/S-01.png" },
      { char: "u", img: "/images/U-01.png" },
      { char: "m", img: "/images/M-01.png" },
      { char: "e", img: "/images/M-01.png" },
    ],
  },
];

const container = document.getElementById("welcome-container");

// 1. Inject Images into DOM
preloaderData.forEach((wordObj) => {
  const wordDiv = document.createElement("div");
  wordDiv.classList.add("word-wrapper");
  wordObj.letters.forEach((item) => {
    const img = document.createElement("img");
    img.src = item.img;
    img.alt = item.char;
    img.classList.add("letter-img");
    wordDiv.appendChild(img);
  });
  container.appendChild(wordDiv);
});

// 2. Animation Logic
window.addEventListener("load", () => {
  const letters = document.querySelectorAll(".letter-img");

  // Array of different eases to make it natural
  const eases = [
    "bounce.out",
    "elastic.out(1, 0.5)",
    "power4.out",
    "back.out(1.7)",
  ];

  letters.forEach((letter, index) => {
    // Random choices for each letter
    const randomEase = eases[Math.floor(Math.random() * eases.length)];
    const randomRotation = (Math.random() - 0.5) * 720; // -360 to +360
    const randomDelay = Math.random() * 1.5; // Stagger ta manual korlam natural feel er jonno
    const randomDuration = 2 + Math.random() * 1.5; // 2s theke 3.5s porjonto

    gsap.from(letter, {
      duration: randomDuration,
      opacity: 0,
      scale: 0,

      // Screen er baire random dik theke asbe
      x: () => (Math.random() - 0.5) * window.innerWidth * 2.5,
      y: () => (Math.random() - 0.5) * window.innerHeight * 2.5,

      rotation: randomRotation,
      delay: randomDelay,
      ease: randomEase,

      // Landing point e ektu shake effect thakbe
      onComplete: () => {
        gsap.to(letter, { rotation: 0, duration: 0.5 });
      },
    });
  });

  // Preloader Out Animation (optional - 5s por hobe jate animation dekha jay)
    gsap.to("#preloader", {
      y: "-100%",
      duration: 1.5,
      delay: 5,
      ease: "power4.inOut",
      onStart: () => {
        document.body.style.overflow = "auto";
      },
    });
});
