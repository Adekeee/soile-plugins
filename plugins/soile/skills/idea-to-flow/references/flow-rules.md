# Блок-схема экранов в FigJam

Рисуй через `generate_diagram`, тип `flowchart LR`. Перед вызовом загрузи навык `figma-generate-diagram` из плагина Figma. **Одна фича — одна новая доска** «Soile — <Feature> flow» (`create_new_file`, editorType `figjam`, или доска, которую создал `generate_diagram`). Не рисуй вторую фичу на занятой доске: коды A1, A2 повторятся, и сверка сломается.

| Фигура | Что значит | Mermaid |
|---|---|---|
| Овал | начало или конец сценария | `start(["Opened the app"])` |
| Прямоугольник | экран, всегда с кодом | `a1["A1 · Menu"]` |
| Ромб | проверка или решение системы, без кода | `paid{"Payment OK?"}` |
| Параллелограмм | внешнее событие: пуш, SMS, письмо | `push[/Push: coffee is ready/]` |
| Рамка | дорожка: один сценарий | `subgraph laneA ["A · Pick a drink"]` |
| Стрелка с подписью | действие пользователя | `a1 -->|"picked a cappuccino"| a2` |

1. Дорожка = `subgraph`: id `laneA`, `laneB`; заголовок «A · Name». Порядок — по пути пользователя. Рамке — светлая заливка (`style laneA fill:#C2E5FF,stroke:#3DADFF`), ромбам — жёлтая (`#FFECBD`, `#FFC943`).
2. Код и название прямоугольника — как в brief.md, символ в символ.
3. Ромб = решает система (сервер, банк, счётчик). Код ему не давать: скилл дизайна попробует нарисовать для него экран.
4. Подписана **каждая** стрелка, 2–4 слова: действие («tapped Pay»), после ромба — исход («payment declined», а не просто «no»).
5. После ромба подпись исхода станет подписью стрелки в Figma, поэтому она должна быть понятна без ромба.
6. Ветки и исключения — после основного пути той же дорожки.
7. Возврат дальше чем на один экран назад не рисуй стрелкой через всю схему: заверши путь овалом («Back to Home»). Кнопка «назад» в шапке — стандартная навигация, её не рисуют.
8. id узлов латиницей в camelCase. Не `end`, `graph`, `subgraph`.
9. Без эмодзи, HTML и `\n`. Подписи в кавычках.
10. После генерации запусти `scripts/check-flowchart.js`. Не исправляй стрелки вручную: старые линии помнят точки изгиба и идут через блоки, скрипт создаёт их заново.

## Пример
```
flowchart LR
  start(["Opened the app"])
  subgraph laneA ["A · Pick a drink"]
    a1["A1 · Menu"]
    a2["A2 · Drink"]
  end
  subgraph laneB ["B · Payment"]
    b1["B1 · Cart"]
    b2["B2 · Payment"]
    paid{"Payment OK?"}
    b3["B3 · Order accepted"]
    b4["B4 · Payment failed"]
  end
  start -->|"opened the app"| a1
  a1 -->|"picked a cappuccino"| a2
  a2 -->|"tapped Add to cart"| b1
  b1 -->|"tapped Checkout"| b2
  b2 -->|"tapped Pay"| paid
  paid -->|"payment accepted"| b3
  paid -->|"payment declined"| b4
  b4 -->|"tapped Try again"| b2
```
