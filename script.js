const correctPassword = "auliya123"; 
// GANTI PASSWORD SESUAI MAU KAMU

function checkPassword() {
  const input = document.getElementById("passwordInput").value;
  const errorText = document.getElementById("errorText");

  if (input === correctPassword) {
    window.location.href = "home.html";
  } else {
    errorText.textContent = "Password-nya belum benar, coba lagi ya ♡";
  }
}

function toggleMusic() {
  const music = document.getElementById("bgMusic");
  const btn = document.querySelector(".music-btn");

  if (!music) return;

  if (music.paused) {
    music.play();
    btn.textContent = "🎵 Pause Music";
  } else {
    music.pause();
    btn.textContent = "🎵 Play Music";
  }

<script>
  window.addEventListener("load", function () {
    const music = document.getElementById("galleryMusic");

    if (music) {
      music.volume = 0.5;
      music.play().catch(() => {
        console.log("Autoplay diblokir browser, perlu klik user dulu.");
      });
    }
  });
</script>


}