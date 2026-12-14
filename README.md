# МойДетейл — Нижнекамск

Локальный запуск — `npm ci`, затем `npm run dev`. Проверка сборки — `npm run build` и `npm run preview`. В production используется базовый путь `/auto_pere/`.

- `src/config.ts` — услуги, описания и пути к медиа.
- `src/main.tsx` — меню, услуги и запись через WhatsApp, Telegram или звонок. Время подтверждает администратор.
- `src/prices.ts` и `src/PriceList.tsx` — цены по классам авто из [прайса студии](https://yandex.ru/maps/org/moydeteyl/163630949735/prices/). Обновляются вручную.
- `src/HeroExperience.tsx` и `src/useScrollVideo.ts` — пролёт от общего плана до салона, привязанный к прокрутке. Обе версии MP4 в `public/media/hero` содержат 190 кадров при 24 кадрах/с. На iPhone и iPad вместо перемотки MP4 используется Canvas. При ошибке MP4 на других устройствах включается тот же режим. Если кадры недоступны, остаётся постер.
- `src/PerformanceStatement.tsx` — три BMW сверху. Положение рассчитывается по прогрессу ScrollTrigger, без накопления смещений.
- `src/ClosingSection.tsx` — финальная сцена и переход к записи.
- `src/style.css` — типографика, мобильная композиция и режим уменьшенного движения.

Изображения в `public/media/detail` и машины в `public/media/statement` сгенерированы для демонстрации. Это иллюстрации, а не фотографии работ студии.

Для обновления кадров после замены mobile.mp4 с теми же размерами (960×540) и длительностью выполните из корня проекта

```sh
ffmpeg -y -i public/media/hero/mobile.mp4 -vf tile=2x5 -c:v libwebp -quality 83 -start_number 0 public/media/hero/frames/%d.webp
```
