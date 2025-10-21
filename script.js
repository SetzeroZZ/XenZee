const SNOW_COUNT = 60;

for (let i = 0; i < SNOW_COUNT; i++) {
    const snowflake = document.createElement("div");
    snowflake.classList.add("snowflake");

    snowflake.style.left = Math.random() * 100 + "vw";

    const duration = 5 + Math.random() * 5;
    snowflake.style.animationDuration = duration + "s";
    snowflake.style.fontSize = 8 + Math.random() * 12 + "px";

    const delay = Math.random() * duration * -1;
    snowflake.style.animationDelay = delay + "s";

    snowflake.style.opacity = Math.random() * 0.8 + 0.2;

    document.body.appendChild(snowflake);
}

window.onload = function() {
    if (window.innerWidth <= 768) {
        document.getElementById('profile-skills-text').innerHTML = 'อาหวัง • Promax';
    } else {
        document.getElementById('profile-skills-text').innerHTML = 'อาหวัง • Promax';
    }
document.addEventListener('DOMContentLoaded', () => {
  const audio = document.getElementById('bgMusic');
  audio.play().catch(() => {
    console.log('Autoplay blocked. User interaction required.');
  });
});

};