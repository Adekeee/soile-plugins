---
name: soile-design-system
description: "v1.1.0 — Сборка макетов в Figma на дизайн-системе Soile (приложение для изучения казахского языка): каталог компонентов с ключами, токены Dark/Light и Mobile/Desktop, типографика Nunito, мобильные правила, правила консистентности, UX-документация флоу (лейблы, комментарии, стрелки, prototype links, блок-схема). Use when building or editing any Soile screen, form, onboarding, lesson, paywall, profile, bottom sheet or mobile/desktop layout in the Soile Figma file (Soile_Adilet_Maxim, Mobile-Soile) or a product file that uses the Soile library; when choosing a Soile component, color, size, icon or token; when reviewing a Soile mockup for consistency. Собери экран Soile, мобильный макет, регистрация, вход, урок, экран тарифа, проверь макет по дизайн-системе, сделай флоу, user flow, прототип, блок-схема."
---

# Дизайн-система Soile — как собирать макеты

Soile — приложение для изучения казахского: короткие уроки, дневная цель и серия, юниты, тариф Free/Plus, профиль. Стиль: **тёмно-синий, спокойный и минималистичный, одна жёлтая главная кнопка на экран**, индиго для прогресса и выбора, мятный/коралловый только для верно/неверно, скруглённый Nunito, карточки с радиусом 16 и тонкой рамкой. Казахская фраза — заголовок момента («Қош келдің!», «Дұрыс!»), английский — пояснение.

Файл-источник: **Soile_Adilet_Maxim**, fileKey `V0MurGqrHpKaJed3I56nNW` — **опубликованная библиотека** (libraryKey `lk-443e1da72425e659c86cf19f5f5b569616bcf4c63edd94d9990aae19179c0098b15b159adcc61d1f8cef24d22f248b143ffc3f3c4f96c6c57429ab5fbc67e1dc`); иконки на странице Icons в этом же файле.
Тестовый продуктовый файл: **Mobile-Soile**, fileKey `5x8jwAUBX2DS5DtNuxfN70` (страница Skill Test).

## Как устроен скилл

| Справочник | Что внутри | Когда открывать |
|---|---|---|
| references/keys.md | node id и ключи компонентов, варианты, свойства, сколько экранов их используют | пишешь скрипт сборки, выбираешь вариант |
| references/tokens.md | переменные Theme/Dimensions/Platform с ключами и значениями в модах, текстовые стили с ключами | красишь, ставишь отступы, текст |
| references/icons.md | имена и ключи иконок, стиль, цвета | нужна иконка |
| references/layout.md | анатомия мобильного экрана, сетка, брейкпоинты | собираешь экран |
| references/mobile-guidelines.md | навигация, правила адаптации desktop → mobile, список экранов | мобильный экран или адаптация |
| references/ux-documentation.md | label, note, стрелки, prototype links, flow, блок-схема, Read me — состав UX-проекта | **задача больше чем на один экран**, «флоу», «весь дизайн», «прототип» |
| references/changelog.md | история версий | дописываешь версию |

## Железные правила

1. **Сначала компоненты системы.** Всё, что есть в keys.md, берётся только оттуда — инстансом, не копией. Причина: Claude, собравший кнопку из прямоугольника, ломает связь с системой и темой.
2. **Не детачить инстансы.** Нужного состояния/свойства нет — скажи об этом пользователю и предложи добавить его в мастер-компонент; не перерисовывай сам.
3. **Никаких сырых значений.** Цвет — только Theme-переменная, отступ/радиус/высота — Dimensions, текст — только текстовым стилем. Ни HEX, ни «на глаз» 13 px. Причина: иначе ломаются Light-тема и Desktop-размеры.
4. **Тема и платформа — моды на корневом фрейме.** Theme: Dark (по умолчанию) / Light. Platform: Mobile (по умолчанию) / Desktop. Не делать отдельные «светлые» или «десктопные» макеты и компоненты.
5. **Иконки только из страницы Icons**, один стиль (outline, один залитый вектор, цвет — fill через `icon/*`). Не рисовать иконки в экране.
6. **В одной строке лейаута — один размер контролов.** Поле 56 рядом с кнопкой L 56; не ставить Button M рядом с Input.
7. **Одна Primary (жёлтая) кнопка на экран.** Причина: жёлтый — единственный сигнал «главное действие».
8. **Страницы `——— Archive` (sandbox, draft) и стили `_Legacy/…` — не образец.** Не брать оттуда компоненты/стили и не редактировать `draft (original desktop — do not edit)`.
9. **Компонент с 0–1 использованием (keys.md, «Used on») не выбирать по умолчанию** — только если задача требует именно его.
10. **Флоу из нескольких экранов сдаётся только с UX-документацией**: label и note у каждого экрана, стрелки и prototype links между экранами, Sections по флоу, блок-схема и Read me (references/ux-documentation.md). Причина: без этого никто, кроме автора, не поймёт путь пользователя.

## Каталог: что когда брать

| Задача | Компонент | По умолчанию |
|---|---|---|
| Главное действие экрана | Button, Variant=Primary | Size=L, на всю ширину, внизу экрана |
| Второстепенное действие, вход через Google/Apple | Button, Variant=Outline | Size=L (в форме) / M (inline) |
| Текстовое действие: «Забыли пароль?», «Войти», «Пропустить» | Button, Variant=Ghost | Size=M |
| Кнопка после проверки ответа | Feedback sheet (внутри уже Success/Danger) | Type=Correct / Wrong |
| Ввод текста | Input | State=Default, Show helper по необходимости |
| Выбор одного варианта (урок, онбординг) | Answer | State=Default, выбранный — Selected |
| Плитка выбора (способ оплаты, дневная цель на desktop) | Chip | State=Default/Selected |
| Переключатель в настройках | List item (Show chevron=false) + Toggle | — |
| Навигация мобильная | Tab bar | Active = текущий раздел |
| Навигация desktop (≥1024) | Top nav (desktop) | Active = текущий раздел |
| Заголовок вкладки / вложенного экрана | Top bar | Type=Title / Back |
| Шапка урока | Lesson header | — |
| Иконка-кнопка (назад, закрыть, звук) | Icon button | Style=Plain (Filled для звука) |
| Прогресс | Progress bar | Tone=Accent (урок), Success (цель выполнена) |
| Следующий урок на главной | Lesson card | один на экран |
| Список юнитов | Unit row | Done / Current / Locked |
| Метрика (цель, серия, XP) | Stat card | Type=Progress / Value; в ряду из 3 — Show icon=false |
| Строка настроек/профиля | List item, группа в контейнере surface/card radius 16 | — |
| Выбор тарифа | Plan card | Selected=On у рекомендуемого |
| Брендовый акцент | Sticker | максимум 1 на экран, поворот −3°, не в плотных экранах |
| Верх мобильного макета | Status bar | первый ребёнок фрейма |
| Заголовок экрана | текстовый слой стиля Heading/H1 | компонента Heading нет — это осознанно (стиль + токен цвета) |

## Размеры

| Size | Высота | Токен | Где |
|---|---|---|---|
| L | 56 | size/control-l | Button L, Input — формы и главное действие на мобилке |
| M | 48 | size/control-m | Button M — inline-действия, Ghost-ссылки |
| S | 40 | size/control-s | только desktop inline (в системе пока нет такого варианта Button) |
| Тач-зона | ≥ 44 | size/tap-min | Icon button, иконка в Input |
| Шапки | 56 / 64+24 | size/top-bar, size/tab-bar | Top bar, Lesson header / Tab bar |

Отступы: экран 20 по бокам, блоки 16 (секции 24), список 12, низ липкой панели `space/safe-bottom` 34. Радиусы: контролы 12, карточки 16, шторки 24, круг full.

## Мобильный экран (390 × 844)
```
Frame "Mobile / <Name>"  VERTICAL, fill surface/page, clip
├─ Status bar
├─ [Top bar | Lesson header]            — по контексту
├─ content     VERTICAL, Fill×Fill, padding 20/8/20/24, gap 16–24, clip (скролл)
├─ [bottom actions]  padding 20/12/20/safe-bottom, gap 12 — Primary L на всю ширину
└─ [Tab bar]   только на экранах-вкладках (Home, Lessons, Plans, Profile)
```
Desktop: фрейм 1440, Top nav (desktop), контейнер 1040 по центру, основная колонка + сайдбар 320, Platform=Desktop. Подробнее — layout.md и mobile-guidelines.md.

## Чего в системе нет

Нет: Heading-компонента, Checkbox, Radio (кроме Plan card), Tag/Badge, Avatar (сейчас — круг surface decor/avatar), Modal/Bottom sheet общего вида, Select, Search, Empty state, Skeleton, Toast, Button Size=S, иконок Eye / Alert / Arrow / Plus / Search в основной библиотеке.
Для уроков нет: **Word tile** (плитка слова для «собери предложение»), **Match pair** (пары «сопоставь»), **Dialogue bubble** (реплика диалога). Принятые замены (проверено в тесте 10 вопросов): плитки слов и пары — `Chip` (Selected = выбранное, высота 56 через `size/control-l`, слова в обёртке с `layoutWrap=WRAP`, gap 8); реплика — группа surface/card + border/default, radius 16, padding 16, текст Label/S (имя) + H3 (фраза) + Body/S (перевод). Всегда упоминай в отчёте, что это замена.

### Известные ограничения библиотеки (сообщай пользователю, не обходи)
- **Progress bar / Lesson header: значение прогресса нельзя менять в экране.** Ширина вложенного слоя `fill` в инстансе не переопределяется (Figma молча игнорирует resize), а свойства Value нет → во всех экранах урока одинаковый прогресс. Не детачить. Предложи добавить в Progress bar вариант `Value=0…10` (или свойство) и опубликовать библиотеку.
- **Input: helper text во всех состояниях окрашен `text/error`.** Для обычной подсказки ставь `Show helper=false` (или используй только в State=Error) и предложи исправить мастер: Default/Focus → `text/secondary`.
- **Chip** изначально задуман как плитка способа оплаты — для слов урока это замена (см. выше), не новый смысл компонента.
Если задаче нужно что-то из этого: **не собирать из фреймов в экране.** Сказать, чего не хватает, предложить ближайший существующий компонент (например, Feedback sheet вместо диалога выхода) и, с согласия пользователя, добавить новый компонент в библиотеку по правилам ниже, затем обновить keys.md и changelog.

### Если нужно добавить компонент в систему
Только если он стоит минимум на двух экранах. Auto layout на всех уровнях, padding/gap/радиусы/высоты — переменные, цвета — Theme, текст — стили. Variant/Size/State — вариантами, остальное — свойствами (Boolean, Instance swap, Text), матрица ≤ 30. Слои названы (`label`, `icon`, `field`, `badge`). Description на наборе. Варианты разложить сеткой. Проверить в Light и при ширине 320.

## Порядок работы

1. Прочитай правила и каталог здесь; открой keys.md / tokens.md / icons.md по мере надобности.
2. Figma MCP: `create_session` с fileKey, загрузи навык `figma-use` (и `figma-generate-design` для экранов).
3. Проверь, есть ли в целевом файле библиотека Soile: `get_libraries` → `search_design_system`. Есть — вставляй по ключам (`importComponentSetByKeyAsync`, `importVariableByKeyAsync`, `importStyleByKeyAsync`). Работаешь в самом файле-источнике — `getNodeByIdAsync(nodeId)`.
   Проверь, что вставленные инстансы и стили — из библиотеки (`(await inst.getMainComponentAsync()).remote === true`). В Mobile-Soile есть старые локальные копии (страница `Soile components`) — их не использовать.
   **Библиотеки нет в файле** → скажи пользователю: «опубликуйте Soile (Assets → Publish) и подключите её к файлу». Не копируй систему в файл молча; локальную копию делай только по явной просьбе и отметь это в отчёте.
4. Собери экран сверху вниз по анатомии выше, только инстансами + auto-layout-обёртками (у `createAutoLayout()` убирай белую заливку). Свойства — `setProperties` по имени до `#`.
5. Снимок экрана → сверка: одна Primary, нет сырых HEX/чисел (все fills/strokes/padding/gap привязаны), текст ≥ 13 и только стили, тач-зоны ≥ 44, ничего не обрезано. Проверь Light: клон фрейма + Theme=Light.
6. **Несколько экранов → UX-проект** (references/ux-documentation.md): label над каждым экраном, note под ним, стрелки переходов с подписями, prototype links + flow starting points, Sections по флоу, страница блок-схемы, страница Read me с таблицей экранов. Без этого флоу не считается готовым.
7. Отчитайся: что создано (id фреймов), флоу и переходы, какие несоответствия нашёл, что исправил.

## Подводные камни Figma API (встречались в этом файле)
- Скрытый инстанс (свойство visible=false) возвращает 0 детей — временно покажи его, чтобы изменить.
- `resize()` после `primaryAxisSizingMode='AUTO'` возвращает FIXED — ставь AUTO после resize.
- Клонированные варианты могут потерять `componentPropertyReferences` — перепривяжи.
- `outlineStroke`/`flatten` внутри компонента сдвигают вектор — после этого центрируй его в 24×24.
- Переключай страницу `await figma.setCurrentPageAsync(page)` один раз на вызов.
