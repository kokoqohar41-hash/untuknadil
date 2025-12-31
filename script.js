document.addEventListener("DOMContentLoaded", () => {

  let slide = 1;

  function next() {
    if (slide >= 6) return;
    document.getElementById("s" + slide).classList.remove("active");
    slide++;
    document.getElementById("s" + slide).classList.add("active");
  }

  function showResult() {
    document.getElementById("s4").classList.remove("active");
    document.getElementById("s5").classList.add("active");

    document.getElementById("outNama").innerText =
      document.getElementById("nama").value || "-";

    document.getElementById("outCapai").innerText =
      document.getElementById("capai").value || "-";

    document.getElementById("outFavorit").innerText =
      document.getElementById("favorit").value || "-";

    document.getElementById("outHarapan").innerText =
      document.getElementById("harapan").value || "-";

    slide = 5;
  }

  const bgm = document.getElementById("bgm");
  window.playMusic = function () {
    bgm.currentTime = 0;
    bgm.play().catch(()=>{});
  };

  window.next = next;
  window.showResult = showResult;

  // bintang
  const stars = document.querySelector(".stars");
  for (let i = 0; i < 80; i++) {
    const star = document.createElement("span");
    star.style.left = Math.random() * 100 + "vw";
    star.style.animationDuration = (Math.random() * 3 + 2) + "s";
    stars.appendChild(star);
  }

});
