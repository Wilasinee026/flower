onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    clearTimeout(c);
  }, 1000);
};
// สร้างหัวใจจำนวนมาก
function createHearts() {
  const flowers = document.querySelectorAll(".flower__leafs");

  flowers.forEach(flower => {
    for (let i = 0; i < 3; i++) {
      const heart = document.createElement("div");
      heart.className = "flower__light";

      // สุ่มตำแหน่งเริ่มต้น
      heart.style.left = "50%";
      heart.style.bottom = "0";

      // สุ่มทิศทาง
      const randomX = (Math.random() - 0.5) * 40; 
      const randomDuration = 3 + Math.random() * 3;

      heart.style.setProperty("--x", randomX + "vmin");
      heart.style.animationDuration = randomDuration + "s";

      flower.appendChild(heart);
    }
  });
}

window.addEventListener("load", () => {
  createHearts();
});