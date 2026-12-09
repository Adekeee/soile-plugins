# Soile plugins

Скилл для Claude Code: сборка макетов в Figma на дизайн-системе Soile (мобильное приложение для изучения казахского языка).

## Установка

    /plugin marketplace add Adekeee/soile-plugins
    /plugin install soile@soile-plugins

После установки перезапустите Claude Code. Скилл срабатывает сам,
когда речь идёт о сборке экрана Soile, выборе компонента или токена.
Нужен подключённый Figma MCP (официальный плагин Figma для Claude) с доступом к файлу `V0MurGqrHpKaJed3I56nNW`.

Материалы для защиты проекта (ссылки на макеты, собранные скиллом, сценарий демо, вопросы): [docs/DEFENSE.md](docs/DEFENSE.md) и PDF-гайд [docs/Soile-defense-guide.pdf](docs/Soile-defense-guide.pdf)

Подробная инструкция для нового пользователя (доступ к Figma, установка в десктопном приложении, примеры задач, проверка): [docs/HOW-TO-USE.md](docs/HOW-TO-USE.md)

## Обновление

    /plugin marketplace update soile-plugins
    /plugin update soile@soile-plugins

## Локальная проверка до публикации (Windows, PowerShell)

    New-Item -ItemType SymbolicLink -Path "$env:USERPROFILE\.claude\skills\soile-design-system" -Target "<путь к репо>\plugins\soile\skills\soile-design-system"

Перед установкой плагина удалите эту ссылку, иначе скилл загрузится дважды.

## Структура

```
.claude-plugin/marketplace.json          каталог плагинов (name: soile-plugins)
plugins/soile/.claude-plugin/plugin.json плагин soile, версия
plugins/soile/skills/soile-design-system/
  SKILL.md                               правила, каталог, размеры, порядок работы
  references/keys.md                     ключи компонентов
  references/tokens.md                   переменные и текстовые стили
  references/icons.md                    иконки
  references/layout.md                   сетка, анатомия экрана
  references/mobile-guidelines.md        мобильная навигация и адаптация
  references/ux-documentation.md         что входит в UX-проект (label, комментарии, стрелки, links, блок-схема)
  references/ux-project-scripts.md       как собрать весь проект с нуля скриптами
  scripts/01…12, export-keys.js          готовый код для Figma MCP: экраны, документация, Dark, блок-схема, Read me, аудит
  references/changelog.md                история версий
docs/                                    аудит, решения, прогресс, инструкция преподавателя
CLAUDE.md                                инструкции для сессий Claude в этом репозитории
```
