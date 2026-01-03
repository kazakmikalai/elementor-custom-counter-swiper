# Elementor Custom Swiper Counter

Этот репозиторий содержит небольшой JavaScript-скрипт для показа кастомного счётчика слайдов (текущий / всего) для Swiper, используемого в Elementor.

Скрипт отслеживает Swiper, и обновляет HTML-элементы счётчика при смене слайда. Работает с дублированными слайдами (loop) — считает только уникальные слайды.

## Пример HTML

Структура счётчика, используемая в проекте:

```html
<div class="loop-events-counter loop-counter">
  <span class="cur">01</span>
  <span class="sep">-</span>
  <span class="total">08</span>
</div>
```

И контейнер Swiper в Elementor должен находиться в обёртке с id, например `#loop-events`:

```html
<div id="loop-events">
  <div class="swiper">
    <div class="swiper-wrapper">
      <div class="swiper-slide">...</div>
      <!-- ... -->
    </div>
  </div>
</div>
```

## Как подключить

1. Через виджет HTML в Elementor
   - Вставьте HTML-разметку счётчика и Swiper-разметку в нужное место.
   - Подключите файл `js.js` (например, через тег `<script>` в футере или через виджет HTML).

2. Через functions.php в теме (лучше для продакшна)

```php
function theme_enqueue_custom_swiper_counter() {
    wp_enqueue_script( 'custom-swiper-counter', get_stylesheet_directory_uri() . '/path/to/js.js', array(), '1.0', true );
}
add_action( 'wp_enqueue_scripts', 'theme_enqueue_custom_swiper_counter' );
```

3. Убедитесь, что библиотека Swiper инициализирована и доступна как `swiper` на DOM-элементе `.swiper` внутри соответствующей обёртки.

## Поддерживаемые селекторы в скрипте

По умолчанию в `js.js` инициализируются счётчики для следующих обёрток:

- `#loop-promo` -> селектор счётчика `.loop-promo-counter`
- `#loop-events` -> селектор счётчика `.loop-events-counter`
- `#loop-gallery` -> селектор счётчика `.loop-gallery-counter`
- `#loop-heroblock` -> селектор счётчика `.loop-heroblock-counter`

Если у вас другая структура, можно добавить вызов `initSwiperCounter(wrapperSelector, counterSelector)` с нужными селекторами.

## Примечания и советы

- Скрипт ждёт появления DOM-элементов до ~10 секунд (интервал 200ms × 50 попыток). Если ваш Swiper загружается позже (например, при ленивой загрузке или через AJAX), увеличьте число попыток или инициализируйте счётчик вручную после загрузки Swiper.
- Счёт отображается с лидирующим нулём (например, `01`). Измените форматирование в функции `update()` внутри `js.js`, если нужен другой формат.
- Скрипт пропускает `.swiper-slide-duplicate`, поэтому корректно считает слайды при параметре `loop: true`.

## Лицензия

MIT
