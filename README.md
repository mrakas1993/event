# Романтичное приглашение на свидание

Готовый одностраничный сайт-приглашение для публикации на GitHub Pages.

## Как выложить на GitHub и получить ссылку

### Вариант 1 — самая короткая ссылка
Если хочешь красивую и короткую ссылку, создай репозиторий с именем:

`YOUR_USERNAME.github.io`

Тогда сайт будет доступен по адресу:

`https://YOUR_USERNAME.github.io/`

### Вариант 2 — обычный репозиторий
Если репозиторий называется, например, `invite-for-wife`, ссылка будет такой:

`https://YOUR_USERNAME.github.io/invite-for-wife/`

## Что уже настроено
- автоматическая публикация через GitHub Actions;
- сборка сайта при каждом пуше в ветку `main`;
- публикация готовой версии на GitHub Pages.

## Пошагово

### 1. Создай новый репозиторий на GitHub
Можно назвать его:
- `YOUR_USERNAME.github.io` — если хочешь короткую ссылку;
- или любым другим именем.

### 2. Загрузи проект в репозиторий
В терминале в папке проекта выполни:

```bash
git init
git add .
git commit -m "romantic invite site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

### 3. Включи GitHub Pages
Открой репозиторий на GitHub:

**Settings → Pages → Build and deployment → Source → GitHub Actions**

Если GitHub сам подхватит workflow автоматически, ничего дополнительно менять не понадобится.

### 4. Дождись публикации
Открой вкладку **Actions** и дождись успешного выполнения workflow `Deploy to GitHub Pages`.

После этого сайт появится по ссылке:
- `https://YOUR_USERNAME.github.io/` — если репозиторий называется `YOUR_USERNAME.github.io`;
- `https://YOUR_USERNAME.github.io/YOUR_REPOSITORY/` — если это обычный репозиторий.

## Совет
Если хочешь сразу отправить жене красивую короткую ссылку без названия репозитория в адресе, лучше всего создать репозиторий формата:

`YOUR_USERNAME.github.io`
