document.addEventListener("DOMContentLoaded", function () {

  function initSwiperCounter(wrapperSelector, counterSelector) {
    let tries = 0;

    const timer = setInterval(() => {
      tries++;

      const swiperEl  = document.querySelector(`${wrapperSelector} .swiper`);
      const counterEl = document.querySelector(counterSelector);

      if (!swiperEl || !swiperEl.swiper || !counterEl) {
        if (tries > 50) clearInterval(timer);
        return;
      }

      clearInterval(timer);

      const swiper  = swiperEl.swiper;
      const curEl   = counterEl.querySelector(".cur");
      const totalEl = counterEl.querySelector(".total");

      function update() {
        const cur = swiper.realIndex + 1;

        const total = swiperEl.querySelectorAll(
          ".swiper-slide:not(.swiper-slide-duplicate)"
        ).length;

        curEl.textContent   = String(cur).padStart(2, "0");
        totalEl.textContent = String(total).padStart(2, "0");
      }

      swiper.on("slideChange", update);
      update();

    }, 200);
  }

  // 🔽 список всех swiper’ов
  initSwiperCounter("#loop-promo", ".loop-promo-counter");
  initSwiperCounter("#loop-events", ".loop-events-counter");
  initSwiperCounter("#loop-gallery", ".loop-gallery-counter");
  initSwiperCounter("#loop-heroblock", ".loop-heroblock-counter");

});