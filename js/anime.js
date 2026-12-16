document.addEventListener("DOMContentLoaded", () => {
  const animeButton = document.getElementById("anime-button");

  if (animeButton) {
    animeButton.addEventListener("click", () => {
      const audio = new Audio("/music/4BGUpWlfFN0.mp3");
      audio.volume = 0.5;
      audio.play().catch((e) => {
        console.error("Audio play failed:", e);
      });

      animeButton.classList.add("fading-out");

      startFallingItems();
    });
  }
});

const madokaStickers = ["/stickers/HomuraPack/001.webp","/stickers/HomuraPack/002.webp","/stickers/HomuraPack/003.webp","/stickers/HomuraPack/004.webp","/stickers/HomuraPack/005.webp","/stickers/HomuraPack/006.webp","/stickers/HomuraPack/007.webp","/stickers/HomuraPack/008.webp","/stickers/HomuraPack/009.webp","/stickers/HomuraPack/010.webp","/stickers/HomuraPack/011.webp","/stickers/HomuraPack/012.webp","/stickers/HomuraPack/013.webp","/stickers/HomuraPack/014.webp","/stickers/HomuraPack/015.webp","/stickers/HomuraPack/016.webp","/stickers/HomuraPack/017.webp","/stickers/HomuraPack/018.webp","/stickers/HomuraPack/019.webp","/stickers/HomuraPack/020.webp","/stickers/HomuraPack/021.webp","/stickers/HomuraPack/022.webp","/stickers/HomuraPack/023.webp","/stickers/HomuraPack/024.webp","/stickers/HomuraPack/025.webp","/stickers/HomuraPack/026.webp","/stickers/HomuraPack/027.webp","/stickers/HomuraPack/028.webp","/stickers/HomuraPack/029.webp","/stickers/HomuraPack/030.webp","/stickers/HomuraPack/031.webp","/stickers/HomuraPack/032.webp","/stickers/HomuraPack/033.webp","/stickers/HomuraPack/034.webp","/stickers/HomuraPack/035.webp","/stickers/HomuraPack/036.webp","/stickers/HomuraPack/037.webp","/stickers/HomuraPack/038.webp","/stickers/HomuraPack/039.webp","/stickers/HomuraPack/040.webp","/stickers/HomuraPack/041.webp","/stickers/HomuraPack/042.webp","/stickers/HomuraPack/043.webp","/stickers/HomuraPack/044.webp","/stickers/HomuraPack/045.webp","/stickers/HomuraPack/046.webp","/stickers/HomuraPack/047.webp","/stickers/HomuraPack/048.webp","/stickers/HomuraPack/049.webp","/stickers/HomuraPack/050.webp","/stickers/HomuraPack/051.webp","/stickers/HomuraPack/052.webp","/stickers/HomuraPack/053.webp","/stickers/HomuraPack/054.webp","/stickers/HomuraPack/055.webp","/stickers/HomuraPack/056.webp","/stickers/HomuraPack/057.webp","/stickers/HomuraPack/058.webp","/stickers/HomuraPack/059.webp","/stickers/HomuraPack/060.webp","/stickers/HomuraPack/061.webp","/stickers/HomuraPack/062.webp","/stickers/HomuraPack/063.webp","/stickers/HomuraPack/064.webp","/stickers/HomuraPack/065.webp","/stickers/HomuraPack/066.webp","/stickers/HomuraPack/067.webp","/stickers/HomuraPack/068.webp","/stickers/HomuraPack/069.webp","/stickers/HomuraPack/070.webp","/stickers/HomuraPack/071.webp","/stickers/HomuraPack/072.webp","/stickers/HomuraPack/073.webp","/stickers/HomuraPack/074.webp","/stickers/HomuraPack/075.webp","/stickers/HomuraPack/076.webp","/stickers/HomuraPack/077.webp","/stickers/HomuraPack/078.webp","/stickers/HomuraPack/079.webp","/stickers/HomuraPack/080.webp","/stickers/HomuraPack/081.webp","/stickers/HomuraPack/082.webp","/stickers/HomuraPack/083.webp","/stickers/HomuraPack/084.webp","/stickers/HomuraPack/085.webp","/stickers/HomuraPack/086.webp","/stickers/HomuraPack/087.webp","/stickers/HomuraPack/088.webp","/stickers/HomuraPack/089.webp","/stickers/HomuraPack/090.webp","/stickers/HomuraPack/091.webp","/stickers/HomuraPack/092.webp","/stickers/HomuraPack/093.webp","/stickers/HomuraPack/094.webp","/stickers/HomuraPack/095.webp","/stickers/HomuraPack/096.webp","/stickers/HomuraPack/097.webp","/stickers/HomuraPack/098.webp","/stickers/HomuraPack/099.webp","/stickers/HomuraPack/100.webp","/stickers/HomuraPack/101.webp","/stickers/HomuraPack/102.webp","/stickers/HomuraPack/103.webp","/stickers/HomuraPack/104.webp","/stickers/HomuraPack/105.webp","/stickers/HomuraPack/106.webp","/stickers/HomuraPack/107.webp","/stickers/Madoka_Magica/001.webp","/stickers/Madoka_Magica/002.webp","/stickers/Madoka_Magica/003.webp","/stickers/Madoka_Magica/004.webp","/stickers/Madoka_Magica/005.webp","/stickers/Madoka_Magica/006.webp","/stickers/Madoka_Magica/007.webp","/stickers/Madoka_Magica/008.webp","/stickers/Madoka_Magica/009.webp","/stickers/Madoka_Magica/010.webp","/stickers/Madoka_Magica/011.webp","/stickers/Madoka_Magica/012.webp","/stickers/Madoka_Magica/013.webp","/stickers/Madoka_Magica/014.webp","/stickers/Madoka_Magica/015.webp","/stickers/Madoka_Magica/016.webp","/stickers/Madoka_Magica/017.webp","/stickers/Madoka_Magica/018.webp","/stickers/Madoka_Magica/019.webp","/stickers/Madoka_Magica/020.webp","/stickers/Madoka_Magica/021.webp","/stickers/Madoka_Magica/022.webp","/stickers/Madoka_Magica/023.webp","/stickers/Madoka_Magica/024.webp","/stickers/Madoka_Magica/025.webp","/stickers/Madoka_Magica/026.webp","/stickers/Madoka_Magica/027.webp","/stickers/Madoka_Magica/028.webp","/stickers/Madoka_Magica/029.webp","/stickers/Madoka_Magica/030.webp","/stickers/Madoka_Magica/031.webp","/stickers/Madoka_Magica/032.webp","/stickers/Madoka_Magica/033.webp","/stickers/Madoka_Magica/034.webp","/stickers/Madoka_Magica/035.webp","/stickers/Madoka_Magica/036.webp","/stickers/Madoka_Magica/037.webp","/stickers/Madoka_Magica/038.webp","/stickers/Madoka_Magica/039.webp","/stickers/Madoka_Magica/040.webp","/stickers/Madoka_Magica/041.webp","/stickers/Madoka_Magica/042.webp","/stickers/Madoka_Magica/043.webp","/stickers/Madoka_Magica/044.webp","/stickers/Madoka_Magica/045.webp","/stickers/Madoka_Magica/046.webp","/stickers/Madoka_Magica/047.webp","/stickers/Madoka_Magica/048.webp","/stickers/Madoka_Magica/049.webp","/stickers/Madoka_Magica/050.webp","/stickers/Madoka_Magica/051.webp","/stickers/Madoka_Magica/052.webp","/stickers/Madoka_Magica/053.webp","/stickers/Madoka_Magica/054.webp","/stickers/Madoka_Magica/055.webp","/stickers/Madoka_Magica/056.webp","/stickers/Madoka_Magica/057.webp","/stickers/Madoka_Magica/058.webp","/stickers/Madoka_Magica/059.webp","/stickers/Madoka_Magica/060.webp","/stickers/Madoka_Magica/061.webp","/stickers/Madoka_Magica/062.webp","/stickers/Madoka_Magica/063.webp","/stickers/Madoka_Magica/064.webp","/stickers/Madoka_Magica/065.webp","/stickers/Madoka_Magica/066.webp","/stickers/Madoka_Magica/067.webp","/stickers/Madoka_Magica/068.webp","/stickers/Madoka_Magica/069.webp","/stickers/Madoka_Magica/070.webp","/stickers/Madoka_Magica/071.webp","/stickers/Madoka_Magica/072.webp","/stickers/Madoka_Magica/073.webp","/stickers/Madoka_Magica/074.webp","/stickers/Madoka_Magica/075.webp","/stickers/Madoka_Magica/076.webp","/stickers/Madoka_Magica/077.webp","/stickers/Madoka_Magica/078.webp","/stickers/Madoka_Magica/079.webp","/stickers/Madoka_Magica/080.webp","/stickers/Madoka_Magica/081.webp","/stickers/Madoka_Magica/082.webp","/stickers/Madoka_Magica/083.webp","/stickers/Madoka_Magica/084.webp","/stickers/Madoka_Magica/085.webp","/stickers/Madoka_Magica/086.webp","/stickers/Madoka_Magica/087.webp","/stickers/Madoka_Magica/088.webp","/stickers/Madoka_Magica/089.webp","/stickers/Madoka_Magica/090.webp","/stickers/Madoka_Magica/091.webp","/stickers/Madoka_Magica/092.webp","/stickers/Madoka_Magica/093.webp","/stickers/Madoka_Magica/094.webp","/stickers/Madoka_Magica/095.webp","/stickers/Madoka_Magica/096.webp","/stickers/Madoka_Magica/097.webp","/stickers/Madoka_Magica/098.webp","/stickers/Madoka_Magica/099.webp","/stickers/Madoka_Magica/100.webp","/stickers/Madoka_Magica/101.webp","/stickers/nekostickerpack218/001.webp","/stickers/nekostickerpack218/002.webp","/stickers/nekostickerpack218/003.webp","/stickers/nekostickerpack218/004.webp","/stickers/nekostickerpack218/005.webp","/stickers/nekostickerpack218/006.webp","/stickers/nekostickerpack218/007.webp","/stickers/nekostickerpack218/008.webp","/stickers/nekostickerpack218/009.webp","/stickers/nekostickerpack218/010.webp","/stickers/nekostickerpack218/011.webp","/stickers/nekostickerpack218/012.webp","/stickers/nekostickerpack218/013.webp","/stickers/nekostickerpack218/014.webp","/stickers/nekostickerpack218/015.webp","/stickers/nekostickerpack218/016.webp","/stickers/nekostickerpack218/017.webp","/stickers/nekostickerpack218/018.webp","/stickers/nekostickerpack218/019.webp","/stickers/nekostickerpack218/020.webp","/stickers/nekostickerpack218/021.webp","/stickers/nekostickerpack218/022.webp","/stickers/nekostickerpack218/023.webp","/stickers/nekostickerpack218/024.webp","/stickers/nekostickerpack218/025.webp","/stickers/nekostickerpack218/026.webp","/stickers/nekostickerpack218/027.webp","/stickers/nekostickerpack218/028.webp","/stickers/nekostickerpack218/029.webp","/stickers/nekostickerpack218/030.webp","/stickers/nekostickerpack218/031.webp","/stickers/nekostickerpack218/032.webp","/stickers/nekostickerpack218/033.webp","/stickers/nekostickerpack218/034.webp","/stickers/nekostickerpack218/035.webp","/stickers/nekostickerpack218/036.webp","/stickers/nekostickerpack218/037.webp","/stickers/nekostickerpack218/038.webp","/stickers/nekostickerpack218/039.webp","/stickers/nekostickerpack218/040.webp"];
function startFallingItems() {
  const container = document.body;

  setInterval(() => {
    const choice = Math.random();
    let element;

    if (choice < 0.1) {
      element = document.createElement("div");
      element.innerText = "🐈";
    } else if (choice < 0.2) {
      element = document.createElement("div");
      element.innerText = "❄️";
    } else if (choice < 0.3) {
      element = document.createElement("img");
      element.src = "https://mc-heads.net/body/Madoka";
      element.alt = "Madoka";
    } else {
      element = document.createElement("img");
      element.src = madokaStickers[Math.floor(Math.random() * madokaStickers.length)];
      element.alt = "";
    }

    element.className = "falling-thing";

    // Random horizontal start position
    element.style.left = Math.random() * 100 + "vw";

    // Random size
    const size = Math.random() * 30 + 20; // 20px to 50px
    if (element.tagName === "IMG") {
      element.style.height = size * 2 + "px"; // Make images a bit taller
      element.style.width = "auto";
    } else {
      element.style.fontSize = size + "px";
    }

    // Random fall duration
    const duration = Math.random() * 3 + 2; // 2s to 5s
    element.style.animationDuration = duration + "s";

    container.appendChild(element);

    // Remove element after animation completes
    setTimeout(() => {
      if (element.parentNode) {
        element.remove();
      }
    }, duration * 1000);
  }, 300); // Create an item every 300ms
}
