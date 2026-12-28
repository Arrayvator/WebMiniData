markdown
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

```js
m = ["Name", "Dept", "Age";
     "Ann", "IT", 25;
     "Bob", "HR", 30;
     "Vic", "IT", 35;
     "Joe", "HR", 40]

r1 = filterif(m[:, "Dept"] == "IT")
print(r1)
Output:

Name	Dept	Age
Ann	IT	25
Vic	IT	35
Filter by a date range:

js
m = ["Name", "Date";
     "Anna",  "15.03.2024";
     "Bob",   "01.07.2024";
     "Sveta", "abc";
     "Gosha", "";
     "Dasha", "28.12.2024"]

r = filterdate(m[:, "Date"], "DD.MM.YYYY", "01.01.2024", "31.12.2024")
print(r)
Output:

Name	Date
Anna	15.03.2024
Bob	01.07.2024
Dasha	28.12.2024
📖 Capabilities
WebMiniData provides a comprehensive set of functions for data manipulation:

Slicing & Indexing: Access columns by name, number, or with the column keyword.

Filtering: filterif, deleteif, sort, find, filterdate / datefilter (filter rows by date range).

Aggregation: sum, avg, min, max, count, median, std.

Grouping: groupby, groupagg, pivot, unpivot.

Joins: join, joinarray (vertical/horizontal).

String & Date: trim, split, year, datediff, and more.

File I/O: Open/save Excel, CSV, TXT, SQLite.

Charts: Bar, line, pie, hist, scatter, box via Plotly.

🛠 Usage
Open the Live Editor.

Write your script in the editor (or load an example from the Examples menu).

Click Run to see the result instantly.

Click Export HTML to download a standalone .html file that includes your code and the engine.

🤝 Contributing
Contributions, issues, and feature requests are welcome. Feel free to check the issues page.

WebMiniData (Русский)
WebMiniData — это простой скриптовый язык для обработки таблиц и аналитики данных, созданный как лёгкая альтернатива макросам VBA и Python для работы прямо в браузере. Пишите простой код, экспортируйте его в исполняемый HTML-файл и обрабатывайте таблицы в два клика.

Попробовать в онлайн-редакторе →

✨ Главные особенности
Простой и понятный синтаксис: Создан для аналитиков, а не программистов. Не требует сложной настройки окружения.

Ориентация на таблицы: Встроенные функции для фильтрации, сортировки, группировки, объединения и агрегации данных.

Работает полностью в браузере: Без установки и сервера. Работает офлайн после первой загрузки.

Экспорт в автономный HTML: Упаковывает ваш скрипт и движок в один .html файл, который работает где угодно.

Двуязычный интерфейс: Поддерживает русский и английский языки.

🚀 Быстрый пример
Вот как отфильтровать таблицу по условию:

js
m = ["Name", "Dept", "Age";
     "Ann", "IT", 25;
     "Bob", "HR", 30;
     "Vic", "IT", 35;
     "Joe", "HR", 40]

r1 = filterif(m[:, "Dept"] == "IT")
print(r1)
Вывод:

Name	Dept	Age
Ann	IT	25
Vic	IT	35
Фильтр по диапазону дат:

js
m = ["Name", "Date";
     "Anna",  "15.03.2024";
     "Bob",   "01.07.2024";
     "Sveta", "abc";
     "Gosha", "";
     "Dasha", "28.12.2024"]

r = фильтрдат(m[:, "Date"], "DD.MM.YYYY", "01.01.2024", "31.12.2024")
print(r)
Вывод:

Name	Date
Anna	15.03.2024
Bob	01.07.2024
Dasha	28.12.2024
📖 Возможности языка
WebMiniData предоставляет полный набор функций для работы с данными:

Срезы и индексация: Доступ к столбцам по имени, номеру или через ключевое слово column.

Фильтрация: filterif, deleteif, sort, find, filterdate / datefilter (фильтр строк по диапазону дат).

Агрегация: sum, avg, min, max, count, median, std.

Группировка: groupby, groupagg, pivot, unpivot.

Объединение: join, joinarray (вертикальное/горизонтальное).

Строки и даты: trim, split, year, datediff и другие.

Файлы: Открытие/сохранение Excel, CSV, TXT, SQLite.

Графики: Столбцы, линии, круговая, гистограмма, точки, ящик с усами через Plotly.

🛠 Использование
Откройте Онлайн-редактор.

Напишите скрипт в редакторе (или загрузите пример из меню Примеры).

Нажмите Выполнить, чтобы сразу увидеть результат.

Нажмите Экспорт HTML, чтобы скачать автономный .html файл, содержащий ваш код и движок.

🤝 Участие в разработке
Мы приветствуем вклад, сообщения об ошибках и предложения по улучшению. Создавайте issues на странице проекта.
