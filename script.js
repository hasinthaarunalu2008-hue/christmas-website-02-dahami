const specialPersonName = "Dahami Akke";
const yourName = "Hasintha Arunalu";

document.getElementById("specialName").textContent = specialPersonName;
document.getElementById("popupText").textContent =
`Dear ${specialPersonName},
May this Christmas bring joy, peace,
and unforgettable moments ✨🎄
– With love, ${yourName}`;

const popup = document.getElementById("popup");
const santa = document.getElementById("santa");
const stars = document.getElementById("bgStars");

document.getElementById("openPopup").onclick = () => {
  popup.style.display = "flex";

  // Stop Santa movement
  santa.style.animationPlayState = "paused";

  // Remove background stars
  stars.style.display = "none";

  // Enable surprise snow
  document.querySelectorAll(".surprise").forEach(s => s.style.display = "block");

  // Falling Santas
  const fs = document.getElementById("fallingSantas");
  for (let i = 0; i < 20; i++) {
    const s = document.createElement("span");
    s.textContent = "🎅";
    s.style.left = Math.random() * 100 + "vw";
    s.style.animationDuration = 3 + Math.random() * 5 + "s";
    fs.appendChild(s);
  }

  // Falling Stars
  const fst = document.getElementById("fallingStars");
  for (let i = 0; i < 30; i++) {
    const st = document.createElement("span");
    st.textContent = "✨";
    st.style.left = Math.random() * 100 + "vw";
    st.style.animationDuration = 2 + Math.random() * 4 + "s";
    fst.appendChild(st);
  }
};

document.getElementById("closePopup").onclick = () => {
  popup.style.display = "none";
};

// 🎵 MUSIC
const music = document.getElementById("bgMusic");
document.body.addEventListener("click", () => music.play(), { once: true });
