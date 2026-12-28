# WebMiniData

WebMiniData is a lightweight scripting language for table processing and data analytics, designed as a simple alternative to VBA macros and Python for browser-based workflows. Write simple code, export it as an executable HTML file, and process tables in two clicks.

[Try the Live Editor →](https://username.github.io/webminidata/index.html)

## ✨ Key Features

- **Simple, readable syntax:** Designed for analysts, not programmers. No complex setup or environment required.
- **Table-first approach:** Built-in functions for filtering, sorting, grouping, joining, and aggregating data.
- **Runs entirely in the browser:** No installation, no server. Works offline after initial load.
- **Export to standalone HTML:** Package your script and the engine into a single `.html` file that runs anywhere.
- **Bilingual interface:** Supports both English and Russian.

## 🚀 Quick Example

Here is how you filter a table by a condition:
m = ["Name", "Dept", "Age";
"Ann", "IT", 25;
"Bob", "HR", 30;
"Vic", "IT", 35;
"Joe", "HR", 40]

r1 = filterif(m[:, "Dept"] == "IT")
print(r1)

text

Output:
Name Dept Age
Ann IT 25
Vic IT 35

text

Filter by a date range:
m = ["Name", "Date";
"Anna", "15.03.2024";
"Bob", "01.07.2024";
"Sveta", "abc";
"Gosha", "";
"Dasha", "28.12.2024"]

r = filterdate(m[:, "Date"], "DD.MM.YYYY", "01.01.2024", "31.12.2024")
print(r)

text

Output:
Name Date
Anna 15.03.2024
Bob 01.07.2024
Dasha 28.12.2024

text

## 📖 Capabilities

WebMiniData provides a comprehensive set of functions for data manipulation:

- **Slicing & Indexing:** Access columns by name, number, or with the `column` keyword.
- **Filtering:** `filterif`, `deleteif`, `sort`, `find`, `filterdate` / `datefilter` (filter rows by date range).
- **Aggregation:** `sum`, `avg`, `min`, `max`, `count`, `median`, `std`.
- **Grouping:** `groupby`, `groupagg`, `pivot`, `unpivot`.
- **Joins:** `join`, `joinarray` (vertical/horizontal).
- **String & Date:** `trim`, `split`, `year`, `datediff`, and more.
- **File I/O:** Open/save Excel, CSV, TXT, SQLite.
- **Charts:** Bar, line, pie, hist, scatter, box via Plotly.

## 🛠 Usage

1. Open the [Live Editor](https://username.github.io/webminidata/index.html).
2. Write your script in the editor (or load an example from the **Examples** menu).
3. Click **Run** to see the result instantly.
4. Click **Export HTML** to download a standalone `.html` file that includes your code and the engine.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome. Feel free to check the [issues page](https://github.com/username/webminidata/issues).

---

# WebMiniData (Русский)

WebMiniData — это простой скриптовый язык для обработки таблиц и аналитики данных, созданный как лёгкая альтернатива макросам VBA и Python для работы прямо в браузере. Пишите простой код, экспортируйте его в исполняемый HTML-файл и обрабатывайте таблицы в два клика.

[Попробовать в онлайн-редакторе →](https://username.github.io/webminidata/index.html)

## ✨ Главные особенности

- **Простой и понятный синтаксис:** Создан для аналитиков, а не программистов. Не требует сложной настройки окружения.
- **Ориентация на таблицы:** Встроенные функции для фильтрации, сортировки, группировки, объединения и агрегации данных.
- **Работает полностью в браузере:** Без установки и сервера. Работает офлайн после первой загрузки.
- **Экспорт в автономный HTML:** Упаковывает ваш скрипт и движок в один `.html` файл, который работает где угодно.
- **Двуязычный интерфейс:** Поддерживает русский и английский языки.

## 🚀 Быстрый пример

Вот как отфильтровать таблицу по условию:
m = ["Name", "Dept", "Age";
"Ann", "IT", 25;
"Bob", "HR", 30;
"Vic", "IT", 35;
"Joe", "HR", 40]

r1 = filterif(m[:, "Dept"] == "IT")
print(r1)

text

Вывод:
Name Dept Age
Ann IT 25
Vic IT 35

text

Фильтр по диапазону дат:
m = ["Name", "Date";
"Anna", "15.03.2024";
"Bob", "01.07.2024";
"Sveta", "abc";
"Gosha", "";
"Dasha", "28.12.2024"]

r = фильтрдат(m[:, "Date"], "DD.MM.YYYY", "01.01.2024", "31.12.2024")
print(r)

text

Вывод:
Name Date
Anna 15.03.2024
Bob 01.07.2024
Dasha 28.12.2024

text

## 📖 Возможности языка

WebMiniData предоставляет полный набор функций для работы с данными:

- **Срезы и индексация:** Доступ к столбцам по имени, номеру или через ключевое слово `column`.
- **Фильтрация:** `filterif`, `deleteif`, `sort`, `find`, `filterdate` / `datefilter` (фильтр строк по диапазону дат).
- **Агрегация:** `sum`, `avg`, `min`, `max`, `count`, `median`, `std`.
- **Группировка:** `groupby`, `groupagg`, `pivot`, `unpivot`.
- **Объединение:** `join`, `joinarray` (вертикальное/горизонтальное).
- **Строки и даты:** `trim`, `split`, `year`, `datediff` и другие.
- **Файлы:** Открытие/сохранение Excel, CSV, TXT, SQLite.
- **Графики:** Столбцы, линии, круговая, гистограмма, точки, ящик с усами через Plotly.

## 🛠 Использование

1. Откройте [Онлайн-редактор](https://username.github.io/webminidata/index.html).
2. Напишите скрипт в редакторе (или загрузите пример из меню **Примеры**).
3. Нажмите **Выполнить**, чтобы сразу увидеть результат.
4. Нажмите **Экспорт HTML**, чтобы скачать автономный `.html` файл, содержащий ваш код и движок.

## 🤝 Участие в разработке

Мы приветствуем вклад, сообщения об ошибках и предложения по улучшению. Создавайте issues на [странице проекта](https://github.com/username/webminidata/issues).
