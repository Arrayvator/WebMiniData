// help/examples.js — примеры кода для окна «Примеры»
// Все примеры сгруппированы по категориям.
// Код содержит только матрицы на английском.
// Все результаты сохраняются в переменные и выводятся.

window.SCRIPTAR_EXAMPLES = [
  // ============================================================
  // 1. БАЗОВЫЕ ОПЕРАЦИИ
  // ============================================================
  {
    id: "slices",
    category: { ru: "Базовые операции", en: "Basics" },
    title: { ru: "Срезы (диапазоны) колонок", en: "Column slices (ranges)" },
    desc: {
      ru: "Показывает все варианты получения столбца или диапазона из матрицы: по номеру, по имени, через column, с ограничением по строкам (2:end, 3:5, last 5). Результат каждого среза копируется в отдельную переменную и печатается.",
      en: "Shows all ways to get a column or range from a matrix: by number, by name, via column, with row limits (2:end, 3:5, last 5). The result of each slice is copied into a separate variable and printed."
    },
    code: `// Исходная матрица (6 строк: 1 заголовок + 5 данных)
// Source matrix (6 rows: 1 header + 5 data)
m = ["Name", "Dept", "Total";
     "Ann", "IT", 100;
     "Bob", "HR", 80;
     "Vic", "IT", 120;
     "Joe", "HR", 90;
     "Sue", "IT", 110]

print(m)
print("---")


// ------------------------------------------------------------
// 1. m[:, 2] — столбец по номеру (с заголовком)
//    column by number (with header)
// ------------------------------------------------------------
colByNum = m[:, 2]
print("1. m[:, 2]:")
print(colByNum)
print("---")


// ------------------------------------------------------------
// 2. m[:, "Total"] — столбец по имени (без заголовка)
//    column by name (without header)
// ------------------------------------------------------------
colByName = m[:, "Total"]
print("2. m[:, Total]:")
print(colByName)
print("---")


// ------------------------------------------------------------
// 3. m[column "Total"] — короткий синтаксис по имени
//    short syntax by name
// ------------------------------------------------------------
colShort = m[column "Total"]
print("3. m[column Total]:")
print(colShort)
print("---")


// ------------------------------------------------------------
// 4. m[column 2] — короткий синтаксис по номеру
//    short syntax by number
// ------------------------------------------------------------
colShort2 = m[column 2]
print("4. m[column 2]:")
print(colShort2)
print("---")


// ------------------------------------------------------------
// 5. m[2:end, 2] — со 2-й строки до конца, столбец 2
//    from row 2 to the end, column 2
// ------------------------------------------------------------
colRange = m[2:end, 2]
print("5. m[2:end, 2]:")
print(colRange)
print("---")


// ------------------------------------------------------------
// 6. m[3:5, 2] — строки 3..5, столбец 2
//    rows 3..5, column 2
//    (в матрице 6 строк, поэтому берём 3..5 — серединку)
// ------------------------------------------------------------
colRange2 = m[3:5, 2]
print("6. m[3:5, 2]:")
print(colRange2)
print("---")


// ------------------------------------------------------------
// 7. m[last 5, 2] — последние 5 строк, столбец 2
//    last 5 rows, column 2
//    (last 5 = строки 2..6, потому что заголовок тоже считается)
// ------------------------------------------------------------
colLast = m[last 5, 2]
print("7. m[last 5, 2]:")
print(colLast)
print("---")


// ------------------------------------------------------------
// 8. m[last 5, "Total"] — последние 5 строк, столбец по имени
//    last 5 rows, column by name
// ------------------------------------------------------------
colLast2 = m[last 5, "Total"]
print("8. m[last 5, Total]:")
print(colLast2)
print("---")`
  },
  {
    id: "sizes",
    category: { ru: "Базовые операции", en: "Basics" },
    title: { ru: "Размеры таблицы (lenrow, lencol)", en: "Table sizes (lenrow, lencol)" },
    desc: {
      ru: "Показывает, как получить количество строк (lenrow), количество столбцов (lencol) и значение одной ячейки матрицы.",
      en: "Shows how to get the number of rows (lenrow), the number of columns (lencol), and the value of a single cell."
    },
    code: `// Маленькая матрица
// A small matrix
m = ["Name", "Dept", "Total";
     "Ann", "IT", 100;
     "Bob", "HR", 80]

print(m)
print("---")

// Количество строк (включая заголовок)
// Number of rows (including the header)
r = lenrow(m)
print("lenrow(m):", r)      // 3

// Количество столбцов
// Number of columns
c = lencol(m)
print("lencol(m):", c)      // 3

// Одна ячейка — по номеру строки и столбца
// A single cell — by row and column index
v = m[2, 3]
print("m[2, 3]:", v)        // 100

// Одна ячейка — по имени столбца
// A single cell — by column name
v2 = m[2, "Name"]
print("m[2, Name]:", v2)    // "Ann"

// Одна ячейка — заголовок (строка 1)
// A single cell — header (row 1)
h = m[1, "Total"]
print("m[1, Total]:", h)    // "Total"`
  },
  {
    id: "new-column",
    category: { ru: "Базовые операции", en: "Basics" },
    title: { ru: "Новый столбец (4 способа)", en: "New column (4 ways)" },
    desc: {
      ru: "Показывает четыре способа добавить столбец: (1) присваивание по имени несуществующего столбца, (2) функция addcolumn, (3) расширение через end+1, (4) расширение через координату за пределами таблицы. Все способы дают одинаковый результат.",
      en: "Shows four ways to add a column: (1) assignment by a non-existent column name, (2) the addcolumn function, (3) growth via end+1, (4) growth via a coordinate beyond the table. All methods produce the same result."
    },
    code: `// Четыре способа добавить новый столбец
// Four ways to add a new column

// ------------------------------------------------------------
// Исходная матрица
// Source matrix
// ------------------------------------------------------------
m = ["Code", "Dept";
     1, "IT";
     2, "HR"]

print("Исходная матрица / Source matrix:")
print(m)
print("---")


// ------------------------------------------------------------
// 1. Присваивание по имени несуществующего столбца
//    Assignment by a non-existent column name
//    Столбец "Status" создаётся автоматически
//    The "Status" column is created automatically
// ------------------------------------------------------------
m1 = m
m1[:, "Status"] = "Active"
print("1. m[:, Status] = Active:")
print(m1)
print("---")


// ------------------------------------------------------------
// 2. Функция addcolumn
//    The addcolumn function
//    addcolumn(матрица, имя, значения)
//    addcolumn(matrix, name, values)
// ------------------------------------------------------------
m2 = addcolumn(m, "Status", "Active")
print("2. addcolumn(m, Status, Active):")
print(m2)
print("---")


// ------------------------------------------------------------
// 3. Расширение через end+1 (новая колонка справа)
//    Growth via end+1 (new column on the right)
//    end = последний столбец, end+1 = следующий
//    end = last column, end+1 = next one
// ------------------------------------------------------------
m3 = m
m3[1, end+1] = "Status"
m3[2, end] = "Active"
m3[3, end] = "Active"
print("3. m[1, end+1] = Status:")
print(m3)
print("---")


// ------------------------------------------------------------
// 4. Расширение через координату за пределами таблицы
//    Growth via a coordinate beyond the table
//    В таблице 2 столбца → пишем в столбец 3
//    The table has 2 columns → write to column 3
// ------------------------------------------------------------
m4 = m
m4[1, 3] = "Status"
m4[2, 3] = "Active"
m4[3, 3] = "Active"
print("4. m[1, 3] = Status:")
print(m4)
print("---")


// ------------------------------------------------------------
// Проверка: все четыре способа дают одинаковый результат
// Check: all four methods produce the same result
// ------------------------------------------------------------
print("Все способы дают одинаковый результат / All methods give the same result:")
print(m1 == m2)
print(m2 == m3)
print(m3 == m4)`
  },
  {
    id: "end+1",
    category: { ru: "Базовые операции", en: "Basics" },
    title: { ru: "Расширение таблицы", en: "Table growth" },
    desc: {
      ru: "Показывает, как добавить строку или столбец за пределами текущего размера таблицы, используя индексы end+1.",
      en: "Shows how to add a row or column beyond the current table size using end+1 indices."
    },
    code: `// Расширение таблицы за пределы
// Extending the table beyond bounds
m = ["Name", "Dept";
     "Ann", "IT";
     "Bob", "HR"]

m[1, end+1] = "Age"
m[2, end] = 25
m[3, end] = 30
print(m)`
  },
  {
    id: "random",
    category: { ru: "Базовые операции", en: "Basics" },
    title: { ru: "Случайные числа (random)", en: "Random numbers (random)" },
    desc: {
      ru: "Генерирует случайные числа. Если оба конца диапазона целые и третий аргумент не указан — возвращает целое (включительно). Если указан третий аргумент — возвращает дробное с N цифрами после точки. Русский алиас: случ.",
      en: "Generates random numbers. If both ends of the range are integers and the third argument is omitted — returns an integer (inclusive). If the third argument is given — returns a decimal with N digits after the point. Russian alias: случ."
    },
    code: `// Случайные числа: random и алиас случ
// Random numbers: random and alias случ

// 0..1 — дробное
a = random()
print("a =", a)

// Целое 0..100
b = random(100)
print("b =", b)

// Целое 1..100 (включительно)
c = random(1, 100)
print("c =", c)

// Дробное 1..10 с 1 цифрой после точки
d = random(1, 10, 1)
print("d =", d)

// Дробное 1.5..5.9 полной точности
e = random(1.5, 5.9)
print("e =", e)

// Дробное 1.5..5.9 с 2 цифрами после точки
f = random(1.5, 5.9, 2)
print("f =", f)

// Отрицательный диапазон, целое
g = random(-5, 5)
print("g =", g)

// Алиас «случ» — то же самое
h = случ(1, 100)
print("h =", h)

i = случ(1, 10, 2)
print("i =", i)

// В столбец: одно и то же число во все строки
// (random — скалярная функция, вызывается один раз)
m = ["X"; 1; 2; 3]
m2 = addcolumn(m, "R", random(1, 100))
print(m2)`
  },

  // ============================================================
  // 2. ФИЛЬТРАЦИЯ И СОРТИРОВКА
  // ============================================================
  {
    id: "filterif-vs-deleteif",
    category: { ru: "Фильтрация и сортировка", en: "Filtering & Sorting" },
    title: { ru: "filterif и deleteif — антиподы", en: "filterif and deleteif — opposites" },
    desc: {
      ru: "Обе функции дают одинаковый результат, если использовать их с противоположными условиями. filterif оставляет IT, deleteif удаляет не-IT. Плюс показан ручной цикл.",
      en: "Both functions give the same result if used with opposite conditions. filterif keeps IT, deleteif removes non-IT. A manual loop is also shown."
    },
    code: `// filterif и deleteif дают один и тот же результат
// filterif and deleteif give the same result
m = ["Name", "Dept", "Age";
     "Ann", "IT", 25;
     "Bob", "HR", 30;
     "Vic", "IT", 35;
     "Joe", "HR", 40]

print("=== filterif (Dept == IT) ===")
r1 = filterif(m[:, "Dept"] == "IT")
print(r1)
print("")

print("=== deleteif (Dept != IT) ===")
r2 = deleteif(m[:, "Dept"] != "IT")
print(r2)
print("")

// Способ: if + for
// Method: if + for
print("=== for loop (manual) ===")
r3 = [m[1, :]]
for i = 2 to lenrow(m) {
    if m[i, "Dept"] == "IT" {
        m1=append(r3, m[i, :])
    }
}
print(m1)`
  },
  {
    id: "sort",
    category: { ru: "Фильтрация и сортировка", en: "Filtering & Sorting" },
    title: { ru: "Сортировка", en: "Sort" },
    desc: {
      ru: "Сортирует строки по указанному столбцу: по возрастанию (AZ) или убыванию (ZA).",
      en: "Sorts rows by the specified column: ascending (AZ) or descending (ZA)."
    },
    code: `// Сортировка по возрасту
// Sorting by age
m = ["Name", "Age";
     "Ann", 25;
     "Bob", 30;
     "Vera", 20]

r = sort(m[:, "Age"], AZ)
print(r)`
  },
  {
    id: "find",
    category: { ru: "Фильтрация и сортировка", en: "Filtering & Sorting" },
    title: { ru: "Поиск координат", en: "Find coordinates" },
    desc: {
      ru: "Возвращает координаты ячеек (строка, столбец), которые удовлетворяют условию. Можно получить только строки, только столбцы или координаты.",
      en: "Returns cell coordinates (row, column) matching the condition. You can get rows only, columns only, or coordinates."
    },
    code: `// Поиск координат ячеек по условию
// Finding cell coordinates by condition
m = ["Name", "Dept", "Age";
     "Ann", "IT", 25;
     "Bob", "HR", 30;
     "Vic", "IT", 35]

r1 = find(m[:, "Dept"] == "IT")
print("Coordinates:", r1)
print("")

r2 = find(m[:, "Dept"] == "IT", rows)
print("Rows only:", r2)
print("")

r3 = find(m[:, "Age"] > 30, cols)
print("Cols only:", r3)`
  },

  // ============================================================
  // 3. ИЗМЕНЕНИЕ ЗНАЧЕНИЙ
  // ============================================================
  {
    id: "replace-case-vs-for",
    category: { ru: "Изменение значений", en: "Modifying values" },
    title: { ru: "Замена: case, if и replacetext", en: "Replace: case, if and replacetext" },
    desc: {
      ru: "Задача: заменить 'IT' на 'Techies' в столбце Dept. Три способа: условное выражение case, цикл с if и функция replacetext.",
      en: "Task: replace 'IT' with 'Techies' in the Dept column. Three ways: case expression, if loop, and replacetext."
    },
    code: `// Три способа заменить значение в столбце
// Three ways to replace a value in a column
m = ["Name", "Dept", "Age";
     "Ann", "IT", 25;
     "Bob", "HR", 30;
     "Vic", "IT", 35;
     "Joe", "HR", 40;
     "Sue", "IT", 22]

print("=== case ===")
m1 = m
m1[column "Dept"] = case(m1[column "Dept"],
    when == "IT" then "Techies",
    else m1[column "Dept"]
)
print(m1)
print("")

// Способ: if + for
// Method: if + for
print("=== if + for ===")
m2 = m
for i = 2 to lenrow(m2) {
    if m2[i, "Dept"] == "IT" {
        m2[i, "Dept"] = "Techies"
    }
}
print(m2)
print("")

print("=== replacetext ===")
m3 = m
m3[column "Dept"] = replacetext(m3[column "Dept"], "IT", "Techies")
print(m3)`
  },
  {
    id: "case",
    category: { ru: "Изменение значений", en: "Modifying values" },
    title: { ru: "Условное выражение case", en: "Case expression" },
    desc: {
      ru: "Создаёт новый столбец на основе условий. Аналог 'ЕСЛИ' в Excel, но работает сразу с целым столбцом.",
      en: "Creates a new column based on conditions. Similar to Excel's IF, but works on a whole column at once."
    },
    code: `// Новый столбец на основе условий
// A new column based on conditions
m = ["Name", "Age";
     "Ann", 25;
     "Bob", 15;
     "Vic", 32]

r = case(m[:, "Age"],
    when < 18 then "Child",
    when < 30 then "Young",
    else "Adult")

m2 = addcolumn(m, "Category", r)
print(m2)`
  },

  // ============================================================
  // 4. АГРЕГАЦИЯ И ГРУППИРОВКА
  // ============================================================
  {
    id: "aggregates",
    category: { ru: "Агрегация и группировка", en: "Aggregation & Grouping" },
    title: { ru: "Простые агрегаты", en: "Simple aggregates" },
    desc: {
      ru: "Считает сумму, среднее, минимум, максимум, медиану и стандартное отклонение по столбцу.",
      en: "Calculates sum, average, min, max, median, and standard deviation for a column."
    },
    code: `// Скалярные агрегаты по столбцу
// Scalar aggregates over a column
m = ["Name", "Salary";
     "Ann", 100;
     "Bob", 80;
     "Vic", 120;
     "Joe", 90;
     "Sue", 110]

total = sum(m[:, "Salary"])
print("Sum:", total)

average = avg(m[:, "Salary"])
print("Avg:", average)

minimum = min(m[:, "Salary"])
print("Min:", minimum)

maximum = max(m[:, "Salary"])
print("Max:", maximum)

med = median(m[:, "Salary"])
print("Median:", med)

dev = std(m[:, "Salary"])
print("Std:", dev)`
  },
  {
    id: "groupby",
    category: { ru: "Агрегация и группировка", en: "Aggregation & Grouping" },
    title: { ru: "Группировка (groupby)", en: "Grouping (groupby)" },
    desc: {
      ru: "Группирует строки по отделу и считает суммарную зарплату. Показывает базовую агрегацию и фильтрацию групп через having.",
      en: "Groups rows by department and calculates total salary. Shows basic aggregation and filtering groups via having."
    },
    code: `// Группировка с агрегатами
// Grouping with aggregates
m = ["Dept", "Salary";
     "IT", 80000;
     "IT", 95000;
     "HR", 60000;
     "HR", 72000;
     "Sales", 88000]

print("=== Simple aggregation ===")
r1 = groupby(by m[:, "Dept"], agg sum(m[:, "Salary"]))
print(r1)
print("")

print("=== with having (sum > 150000) ===")
r2 = groupby(by m[:, "Dept"], agg sum(m[:, "Salary"]), having sum(m[:, "Salary"]) > 150000)
print(r2)`
  },
  {
    id: "groupagg",
    category: { ru: "Агрегация и группировка", en: "Aggregation & Grouping" },
    title: { ru: "Блочная агрегация", en: "Block aggregation" },
    desc: {
      ru: "Оставляет исходные строки и вставляет под каждой группой строку с итогом.",
      en: "Keeps original rows and inserts a subtotal row under each group."
    },
    code: `// Итоги под каждой группой
// Subtotals under each group
m = ["Dept", "Employee", "Salary";
     "IT", "Ann", 85000;
     "IT", "Bob", 95000;
     "HR", "Gene", 65000;
     "HR", "Dasha", 72000]

r = groupagg(m[:, "Dept"], m[:, "Salary"], sum, "TOTAL")
print(r)`
  },
  {
    id: "pivot",
    category: { ru: "Агрегация и группировка", en: "Aggregation & Grouping" },
    title: { ru: "Сводная таблица", en: "Pivot table" },
    desc: {
      ru: "Строит сводную таблицу: по строкам — отделы, по столбцам — годы, в ячейках — сумма зарплат.",
      en: "Builds a pivot table: rows — departments, columns — years, cells — sum of salaries."
    },
    code: `// Сводная таблица: отделы × годы
// Pivot table: departments × years
m = ["Dept", "Year", "Salary";
     "IT", 2023, 80000;
     "IT", 2024, 95000;
     "HR", 2023, 60000;
     "HR", 2024, 72000;
     "Sales", 2023, 80000;
     "Sales", 2024, 88000]

r = pivot(m[:, "Dept"], m[:, "Year"], m[:, "Salary"], sum)
print(r)`
  },
  {
    id: "unpivot",
    category: { ru: "Агрегация и группировка", en: "Aggregation & Grouping" },
    title: { ru: "Обратная сводная", en: "Unpivot" },
    desc: {
      ru: "Превращает широкую таблицу в длинную (из столбцов делает строки).",
      en: "Turns a wide table into a long one (columns into rows)."
    },
    code: `// Широкая таблица → длинная
// Wide table → long table
m = ["Country", "2021", "2022";
     "USA", 331, 333;
     "UK", 67, 68]

r = unpivot(m[:, 2:end], by m[:, "Country"], names "Year", "Population")
print(r)`
  },

  // ============================================================
  // 5. ДУБЛИКАТЫ И УНИКАЛЬНЫЕ
  // ============================================================
  {
    id: "unique",
    category: { ru: "Дубликаты и уникальные", en: "Duplicates & Unique" },
    title: { ru: "Уникальные значения", en: "Unique values" },
    desc: {
      ru: "Оставляет только уникальные строки, удаляя повторяющиеся.",
      en: "Keeps only unique rows, removing duplicates."
    },
    code: `// Удаление дубликатов строк
// Removing duplicate rows
m = ["Name", "Dept", "Age";
     "Ann", "IT", 25;
     "Bob", "HR", 30;
     "Vic", "IT", 35;
     "Bob", "HR", 30]

r = unique(m)
print(r)`
  },
  {
    id: "countdistinct",
    category: { ru: "Дубликаты и уникальные", en: "Duplicates & Unique" },
    title: { ru: "Количество уникальных", en: "Count unique" },
    desc: {
      ru: "Возвращает одно число — сколько уникальных значений в столбце.",
      en: "Returns a single number — how many unique values are in the column."
    },
    code: `// Сколько уникальных значений
// How many unique values
m = ["Name", "Dept", "Age";
     "Ann", "IT", 25;
     "Bob", "HR", 30;
     "Vic", "IT", 35;
     "Joe", "HR", 40]

r = countdistinct(m[:, "Dept"])
print(r)`
  },
  {
    id: "valuecounts",
    category: { ru: "Дубликаты и уникальные", en: "Duplicates & Unique" },
    title: { ru: "Частота значений", en: "Value counts" },
    desc: {
      ru: "Считает, сколько раз встречается каждое уникальное значение.",
      en: "Counts how many times each unique value appears."
    },
    code: `// Частота каждого значения
// Frequency of each value
m = ["Name", "Dept", "Age";
     "Ann", "IT", 25;
     "Bob", "HR", 30;
     "Vic", "IT", 35;
     "Joe", "HR", 40]

r = valuecounts(m[:, "Dept"])
print(r)`
  },

  // ============================================================
  // 6. ОБЪЕДИНЕНИЕ
  // ============================================================
  {
    id: "join",
    category: { ru: "Объединение", en: "Joins" },
    title: { ru: "Объединение таблиц (join)", en: "Table join" },
    desc: {
      ru: "Соединяет две таблицы по общему столбцу (ключу). Слева и справа — одинаковые ID, поэтому строки склеиваются по ним.",
      en: "Joins two tables by a common column (key). Same IDs on both sides — rows are matched by them."
    },
    code: `// Соединение таблиц по ключу
// Joining tables by key
a = ["ID", "Dept"; 1, "IT"; 2, "HR"]
b = ["ID", "Name"; 1, "Ann"; 2, "Bob"]

r = join(a, b, on "ID")
print(r)`
  },
  {
    id: "joinarray-vertical",
    category: { ru: "Объединение", en: "Joins" },
    title: { ru: "Вертикальное слияние (joinarray)", en: "Vertical concat (joinarray)" },
    desc: {
      ru: "Склеивает две таблицы одну под другой: сначала шапка и строки первой, затем — второй. Число столбцов должно совпадать. Альтернатива — append(a, b), но он всегда вертикальный.",
      en: "Concatenates two tables one below another: header and rows of the first, then of the second. Column count must match. Alternative — append(a, b), but it's always vertical."
    },
    code: `// Две таблицы с одинаковыми 6 столбцами
// Two tables with the same 6 columns
a = ["Имя",   "Отдел", "Должность",   "Оклад",  "Стаж", "Город";
     "Анна",  "IT",    "Разработчик", 120000,   3,      "Москва";
     "Иван",  "IT",    "Тимлид",      180000,   7,      "Москва";
     "Мария", "IT",    "Тестировщик",  90000,   2,      "Санкт-Петербург"]

b = ["Имя",   "Отдел",      "Должность",        "Оклад",  "Стаж", "Город";
     "Пётр",  "Аналитика",  "Аналитик",         110000,   4,      "Казань";
     "Ольга", "Аналитика",  "Старший аналитик", 150000,   9,      "Москва"]

// Вертикальная склейка: строки b идут под строками a
// Vertical concat: rows of b go below rows of a
c = joinarray(a, b, vertical)
print(c)
print("")

// То же самое, но короче — append() всегда вертикальный
// Same thing, but shorter — append() is always vertical
d = append(a, b)
print(d)
print("")
// Дописать в тот же массив (in-place)
// Append to itself (in-place)
a = joinarray(a, b, vertical)
print(a)`
  },
  {
    id: "joinarray-horizontal",
    category: { ru: "Объединение", en: "Joins" },
    title: { ru: "Горизонтальное слияние (joinarray)", en: "Horizontal concat (joinarray)" },
    desc: {
      ru: "Добавляет столбцы второй таблицы справа от первой. Число строк должно совпадать. У append такого режима нет — только у joinarray с направлением horizontal.",
      en: "Adds columns of the second table to the right of the first. Row count must match. append() has no such mode — only joinarray with horizontal direction."
    },
    code: `// К таблице сотрудников добавляем столбцы с оценками
// Add score columns to the employee table
a = ["Имя",   "Отдел", "Должность",   "Оклад";
     "Анна",  "IT",    "Разработчик", 120000;
     "Боб",   "HR",    "Рекрутер",     80000]

b = ["Оценка", "Рейтинг";
     5,         "A";
     4,         "B"]

// Горизонтальная склейка: столбцы b идут справа от a
// Horizontal concat: columns of b go to the right of a
c = joinarray(a, b, horizontal)
print(c)`
  },

  // ============================================================
  // 7. ДАТЫ
  // ============================================================
  {
    id: "dates",
    category: { ru: "Даты", en: "Dates" },
    title: { ru: "Работа с датами", en: "Working with dates" },
    desc: {
      ru: "Показывает извлечение частей даты, прибавление дней/месяцев и расчёт разницы.",
      en: "Shows extracting date parts, adding days/months, and calculating differences."
    },
    code: `// Извлечение и арифметика дат
// Extracting and date arithmetic
y = year("25.12.2025", "DD.MM.YYYY")
print(y)

m = month("25.12.2025", "DD.MM.YYYY")
print(m)

d = adddays("01.01.2025", 10, "DD.MM.YYYY")
print(d)

diff = datediff("01.01.2020", "01.01.2025", "DD.MM.YYYY", "years")
print(diff)`
  },
  {
    id: "datediff",
    category: { ru: "Даты", en: "Dates" },
    title: { ru: "Разница дат в столбце", en: "Date difference in a column" },
    desc: {
      ru: "Добавляет новый столбец с количеством дней между двумя датами.",
      en: "Adds a new column with the number of days between two dates."
    },
    code: `// Разница дат в новом столбце
// Date difference in a new column
m = ["Date1", "Date2";
     "01.01.2020", "01.01.2025";
     "20.06.2024", "20.06.2025"]

m[:, "Days"] = datediff(m[:, "Date1"], m[:, "Date2"], "DD.MM.YYYY", "days")
print(m)`
  },
  {
    id: "dates-time",
    category: { ru: "Даты", en: "Dates" },
    title: { ru: "Время", en: "Time" },
    desc: {
      ru: "Показывает работу с часами, минутами и прибавление времени.",
      en: "Shows working with hours, minutes, and adding time."
    },
    code: `// Работа с временем
// Working with time
h = hour("14:30:15", "HH:MM:SS")
print(h)

m = minute("14:30:15", "HH:MM:SS")
print(m)

t = addhours("14:30:15", 2, "HH:MM:SS")
print(t)

v = is_valid_time("14:30:15")
print(v)`
  },

  {
    id: "filterdate",
    category: { ru: "Даты", en: "Dates" },
    title: { ru: "Фильтр по диапазону дат (filterdate)", en: "Filter by date range (filterdate)" },
    desc: {
      ru: "Оставляет строки, где дата попадает в диапазон «от … до …» (включительно). Поддерживает форматы DD.MM.YYYY, YYYY.MM.DD, DD.MM.YY, DD-MM-YYYY и спец-слово today. Пустые ячейки пропускаются молча, невалидные даты — с предупреждением.",
      en: "Keeps rows whose date falls within the 'from … to …' range (inclusive). Supports DD.MM.YYYY, YYYY.MM.DD, DD.MM.YY, DD-MM-YYYY formats and the special word 'today'. Empty cells are skipped silently, invalid dates — with a warning."
    },
    code: `// Фильтр строк по диапазону дат
// Filter rows by date range
m = ["Name", "Date";
     "Anna", "15.03.2024";
     "Bob",  "01.07.2024";
     "Sveta","abc";
     "Gosha","";
     "Dasha","28.12.2024"]

// Оставить только даты из 2024 года
// Keep only dates from 2024
r = filterdate(m[:, "Date"], "DD.MM.YYYY", "01.01.2024", "31.12.2024")
print(r)

// Алиасы: datefilter(...) и фильтрдат(...)
// Aliases: datefilter(...) and фильтрдат(...)
r2 = datefilter(m[:, "Date"], "DD.MM.YYYY", "01.01.2024", "31.12.2024")
print(r2)

// Спец-слово "today" в границах
// Special word "today" in bounds
m2 = ["Date";
      "01.01.2024";
      "01.01.2025"]
r3 = filterdate(m2[:, "Date"], "DD.MM.YYYY", "01.01.2020", "today")
print(r3)

// Другой формат: YYYY.MM.DD
// Another format: YYYY.MM.DD
m3 = ["Date";
      "2024.03.15";
      "2024.07.01";
      "2024.12.31";
      "2025.01.15"]
r4 = filterdate(m3[:, "Date"], "YYYY.MM.DD", "2024.01.01", "2024.12.31")
print(r4)`
  },

  // ============================================================
  // 8. СТРОКИ
  // ============================================================
  {
    id: "len",
    category: { ru: "Строки", en: "Strings" },
    title: { ru: "Длина значения (len)", en: "Length of a value (len)" },
    desc: {
      ru: "Считает количество символов в строке, числе или None. Работает с отдельными ячейками матрицы, но не с целыми матрицами и списками.",
      en: "Counts characters in a string, number, or None. Works on individual cells, but not on whole matrices or lists."
    },
    code: `// Длина скаляров
// Length of scalars
print(len(42))          // 2
print(len(1.23))        // 4
print(len(-1.5))        // 4
print(len("Ann"))       // 3
print(len(None))        // 0
print(len(true))        // 4

// Длина ячейки матрицы
// Length of a matrix cell
m = ["Name", "Age";
     "Ann", 25;
     "Bob", 15;
     "Vic", 32]

print(len(m[1, 1]))     // 4  — "Name"
print(len(m[2, 1]))     // 3  — "Ann"
print(len(m[2, 2]))     // 2  — "25"`
  },
  {
    id: "strings",
    category: { ru: "Строки", en: "Strings" },
    title: { ru: "Очистка и разбиение", en: "Cleaning & splitting" },
    desc: {
      ru: "Показывает удаление пробелов, разбиение по разделителю и замену подстрок.",
      en: "Shows trimming spaces, splitting by delimiter, and replacing substrings."
    },
    code: `// Очистка и разбиение строк
// Cleaning and splitting strings
text = "  apple, banana, orange  "

r1 = trim(text)
print(r1)

r2 = split(text, ",")
print(r2)

r3 = replacetext("I love Python", "Python", "WebMiniData")
print(r3)`
  },
  {
    id: "strings-column",
    category: { ru: "Строки", en: "Strings" },
    title: { ru: "Очистка столбца", en: "Cleaning a column" },
    desc: {
      ru: "Показывает, как применить строковые функции ко всему столбцу сразу.",
      en: "Shows how to apply string functions to an entire column at once."
    },
    code: `// Строковые функции к столбцу
// String functions to a column
m = ["Name", "Phone";
     "Ann", "  +7 (999) 123-45-67  ";
     "Bob", "  +7 (888) 765-43-21  "]

m[column "Phone"] = trim(m[column "Phone"])
m[column "Phone"] = clean(m[column "Phone"], "digits")

print(m)`
  },

  // ============================================================
  // 9. ВПР (VLOOKUP)
  // ============================================================
  {
    id: "vlookup",
    category: { ru: "ВПР (vlookup)", en: "VLOOKUP" },
    title: { ru: "ВПР по ключу", en: "Lookup by key" },
    desc: {
      ru: "Ищет значения в справочнике по ключу. Пример показывает, как добавить столбец 'Manager' из отдельной таблицы.",
      en: "Looks up values in a reference table by key. Example shows how to add a 'Manager' column from a separate table."
    },
    code: `// ВПР по ключу
// VLOOKUP by key
m = ["Name", "Dept";
     "Ann", "IT";
     "Bob", "HR";
     "Vic", "IT"]

dep = ["Dept", "Manager";
       "IT", "Petrov";
       "HR", "Sidorov"]

m[:, "Manager"] = vlookup(m[:, "Dept"], dep[:, "Dept"], dep[:, "Manager"])
print(m)`
  },

  // ============================================================
  // 10. ИЗМЕНЕНИЕ ТАБЛИЦ
  // ============================================================
  {
    id: "addcolumn",
    category: { ru: "Изменение таблиц", en: "Table modification" },
    title: { ru: "Добавление столбца", en: "Add column" },
    desc: {
      ru: "Добавляет новый столбец в конец таблицы. Можно заполнить его значением или списком.",
      en: "Adds a new column at the end of the table. You can fill it with a value or a list."
    },
    code: `// Добавление столбца разными способами
// Adding a column in different ways
m = ["A", "B"; 1, 2; 3, 4]

r1 = addcolumn(m, "C", [10, 20])
print(r1)
print("")

r2 = addcolumn(m, 2)
print(r2)
print("")

r3 = addcolumn(m, 2, 0)
print(r3)`
  },
  {
    id: "addrows",
    category: { ru: "Изменение таблиц", en: "Table modification" },
    title: { ru: "Добавление строк", en: "Add rows" },
    desc: {
      ru: "Добавляет пустые строки в конец таблицы.",
      en: "Adds empty rows at the end of the table."
    },
    code: `// Добавление пустых строк
// Adding empty rows
m = ["A", "B"; 1, 2; 3, 4]

r1 = addrows(m, 2)
print(r1)
print("")

r2 = addrows(m, 2, 99)
print(r2)`
  },
  {
    id: "append",
    category: { ru: "Изменение таблиц", en: "Table modification" },
    title: { ru: "Добавление строки в конец", en: "Append row" },
    desc: {
      ru: "Добавляет одну строку (или целую таблицу) в конец.",
      en: "Adds one row (or a whole table) at the end."
    },
    code: `// Добавление строки в конец
// Appending a row
m = ["Name", "Dept";
     "Ann", "IT"]

r = append(m, ["Bob", "HR"])
print(r)`
  },
  {
    id: "insert",
    category: { ru: "Изменение таблиц", en: "Table modification" },
    title: { ru: "Вставка строки или столбца", en: "Insert row or column" },
    desc: {
      ru: "Вставляет пустую строку или столбец в указанное место (before / after).",
      en: "Inserts an empty row or column at the specified position (before / after)."
    },
    code: `// Вставка пустой строки или столбца
// Inserting an empty row or column
m = ["A", "B"; 1, 2; 3, 4]

r1 = insert(m[2, :], before)
print(r1)
print("")

r2 = insert(m[:, "B"], after)
print(r2)`
  },
  {
    id: "delete",
    category: { ru: "Изменение таблиц", en: "Table modification" },
    title: { ru: "Удаление строки или столбца", en: "Delete row or column" },
    desc: {
      ru: "Полностью удаляет указанную строку или столбец.",
      en: "Completely removes the specified row or column."
    },
    code: `// Удаление строки или столбца
// Deleting a row or column
m = ["A", "B", "C"; 1, 2, 3; 4, 5, 6]

r1 = delete(m[2, :])
print(r1)
print("")

r2 = delete(m[:, "C"])
print(r2)`
  },
  {
    id: "copy",
    category: { ru: "Изменение таблиц", en: "Table modification" },
    title: { ru: "Копирование", en: "Copy" },
    desc: {
      ru: "Копирует строку или столбец и вставляет его в новое место (before / after).",
      en: "Copies a row or column and inserts it at a new position (before / after)."
    },
    code: `// Копирование строки или столбца
// Copying a row or column
m = ["A", "B", "C"; 1, 2, 3; 4, 5, 6]

r = copy(m[:, "A"], m[:, "C"], after)
print(r)`
  },
  {
    id: "move",
    category: { ru: "Изменение таблиц", en: "Table modification" },
    title: { ru: "Перемещение", en: "Move" },
    desc: {
      ru: "Перемещает строку или столбец на новое место (старое удаляется).",
      en: "Moves a row or column to a new position (the old one is removed)."
    },
    code: `// Перемещение строки или столбца
// Moving a row or column
m = ["A", "B", "C"; 1, 2, 3; 4, 5, 6]

r = move(m[:, "A"], m[:, "C"], after)
print(r)`
  },
  {
    id: "transpose",
    category: { ru: "Изменение таблиц", en: "Table modification" },
    title: { ru: "Транспонирование", en: "Transpose" },
    desc: {
      ru: "Меняет строки и столбцы местами (поворот на 90 градусов).",
      en: "Swaps rows and columns (rotates 90 degrees)."
    },
    code: `// Транспонирование таблицы
// Transposing a table
m = ["A", "B"; 1, 2; 3, 4]

r = transpose(m)
print(r)`
  },

  // ============================================================
  // 11. ОКОННЫЕ ФУНКЦИИ
  // ============================================================
  {
    id: "rownumber",
    category: { ru: "Оконные функции", en: "Window functions" },
    title: { ru: "Номер строки", en: "Row number" },
    desc: {
      ru: "Присваивает порядковый номер внутри каждой группы.",
      en: "Assigns a row number within each group."
    },
    code: `// Нумерация внутри группы
// Numbering within a group
m = ["Dept", "Salary"; "IT", 85000; "HR", 65000; "IT", 95000]

r = rownumber(m, by m[:, "Dept"], order m[:, "Salary"], ZA)
print(r)`
  },
  {
    id: "window",
    category: { ru: "Оконные функции", en: "Window functions" },
    title: { ru: "Накопительные агрегаты", en: "Running aggregates" },
    desc: {
      ru: "Показывает накопительные сумму, среднее и счётчик.",
      en: "Shows running sum, average, and count."
    },
    code: `// Накопительные агрегаты
// Running aggregates
m = ["Salary"; 100; 200; 300]

r1 = winsum(m[:, "Salary"])
print(r1)
print("")

r2 = winavg(m[:, "Salary"])
print(r2)
print("")

r3 = wincount(m[:, "Salary"])
print(r3)`
  },

  // ============================================================
  // 12. ФАЙЛЫ
  // ============================================================
  {
    id: "excel-read",
    category: { ru: "Файлы", en: "Files" },
    title: { ru: "Прочитать Excel (выбор листа)", en: "Read Excel (choose sheet)" },
    desc: {
      ru: "Открывает диалог выбора Excel-файла. Если в книге один лист — читает его сразу. Если несколько — появляется окно выбора листа. Можно передать имя листа или «all» для склейки.",
      en: "Opens a file picker for an Excel file. If the workbook has one sheet — reads it immediately. If several — a sheet picker appears. You can pass a sheet name or 'all' to concatenate."
    },
    code: `// Открываем Excel и выбираем лист
// Open Excel and choose a sheet
m = openexcel()
printshow(m, "Selected sheet")

// Можно сразу по имени:
// m = openexcel("Sheet2")

// Или склеить все листы:
// m = openexcel("all")`
  },
  {
    id: "excel-sheets-list",
    category: { ru: "Файлы", en: "Files" },
    title: { ru: "Список листов Excel", en: "List Excel sheets" },
    desc: {
      ru: "Открывает Excel-файл и возвращает список имён листов (без данных).",
      en: "Opens an Excel file and returns the list of sheet names (without data)."
    },
    code: `// Список листов Excel
// List of Excel sheets
sheets = excelsheets()
printshow(sheets, "Sheets")`
  },
  {
    id: "excelbook",
    category: { ru: "Файлы", en: "Files" },
    title: { ru: "Excel: чтение и сохранение нескольких листов", en: "Excel: read and save multiple sheets" },
    desc: {
      ru: "Открывает Excel-файл, автоматически создаёт переменные для каждого листа (sheet_1, sheet_2, ...), выводит их и сохраняет обратно в новый файл, переименовывая листы.",
      en: "Opens an Excel file, automatically creates variables for each sheet (sheet_1, sheet_2, ...), prints them, and saves back to a new file with renamed sheets."
    },
    code: `// Когда запустите код, откройте Excel-файл, в котором больше одного листа
// When you run the code, open an Excel file with more than one sheet

// Открываем Excel-таблицу. Переменная l сохранит названия листов
// (без самих таблиц). Сами таблицы попадут в sheet_1, sheet_2, ... sheet_n
// Opens the Excel file. Variable l stores the sheet names (without tables).
// The tables themselves go to sheet_1, sheet_2, ... sheet_n
l = openexcelbook()
print(l)

// Выводим таблицы. Переменные sheet_1, sheet_2, ... созданы автоматически
// Print the tables. Variables sheet_1, sheet_2, ... are created automatically
printshow(sheet_1)
printshow(sheet_2)

// Сохраняем 2 таблицы в новую книгу Excel по листам:
// "One" — имя первой вкладки, "Two" — имя второй вкладки
// Save 2 tables to a new Excel book, sheet by sheet:
// "One" — name of the first tab, "Two" — name of the second tab
saveexcel(sheet_1, "One", sheet_2, "Two")`
  },
  {
    id: "save-excelbook",
    category: { ru: "Файлы", en: "Files" },
    title: { ru: "Сохранить Excel с несколькими листами", en: "Save Excel with multiple sheets" },
    desc: {
      ru: "Сохраняет несколько матриц в один Excel-файл. Каждая матрица — отдельный лист.",
      en: "Saves several matrices into one Excel file. Each matrix is a separate sheet."
    },
    code: `// Сохранить несколько матриц в Excel
// Save multiple matrices to Excel
m1 = ["A", "B"; 1, 2; 3, 4]
m2 = ["X", "Y"; 5, 6; 7, 8]

saveexcel(m1, "First", m2, "Second")`
  },
  {
    id: "csv-read",
    category: { ru: "Файлы", en: "Files" },
    title: { ru: "Прочитать CSV", en: "Read CSV" },
    desc: {
      ru: "Открывает диалог выбора CSV-файла и читает его в матрицу.",
      en: "Opens a file picker for a CSV file and reads it into a matrix."
    },
    code: `// Открыть CSV
// Open CSV
m = opencsv()
printshow(m, "CSV")`
  },
  {
    id: "csv-save",
    category: { ru: "Файлы", en: "Files" },
    title: { ru: "Сохранить в CSV", en: "Save to CSV" },
    desc: {
      ru: "Сохраняет матрицу в CSV-файл (скачивается как result.csv).",
      en: "Saves a matrix to a CSV file (downloads as result.csv)."
    },
    code: `// Сохранить в CSV
// Save to CSV
m = ["Name", "Dept"; "Ann", "IT"; "Bob", "HR"]
savecsv(m)`
  },
  {
    id: "txt-read",
    category: { ru: "Файлы", en: "Files" },
    title: { ru: "Прочитать TXT", en: "Read TXT" },
    desc: {
      ru: "Открывает диалог выбора TXT-файла и читает его в матрицу.",
      en: "Opens a file picker for a TXT file and reads it into a matrix."
    },
    code: `// Открыть TXT
// Open TXT
m = opentxt()
printshow(m, "TXT")`
  },
  {
    id: "txt-save",
    category: { ru: "Файлы", en: "Files" },
    title: { ru: "Сохранить в TXT", en: "Save to TXT" },
    desc: {
      ru: "Сохраняет матрицу в TXT-файл. По умолчанию разделитель — «;».",
      en: "Saves a matrix to a TXT file. Default delimiter is ';'."
    },
    code: `// Сохранить в TXT
// Save to TXT
m = ["Name", "Dept"; "Ann", "IT"; "Bob", "HR"]
savetxt(m)         // delimiter ;
// savetxt(m, ",") // delimiter ,`
  },
  {
    id: "sqlite-read",
    category: { ru: "Файлы", en: "Files" },
    title: { ru: "Прочитать SQLite", en: "Read SQLite" },
    desc: {
      ru: "Открывает диалог выбора SQLite-файла и читает первую таблицу (или указанную).",
      en: "Opens a file picker for a SQLite file and reads the first table (or the specified one)."
    },
    code: `// Открыть SQLite — первая таблица
// Open SQLite — first table
m = opensqlite()
printshow(m, "SQLite")`
  },
  {
    id: "sqlite-save",
    category: { ru: "Файлы", en: "Files" },
    title: { ru: "Сохранить в SQLite", en: "Save to SQLite" },
    desc: {
      ru: "Сохраняет матрицу в SQLite-базу данных (скачивается как result.db).",
      en: "Saves a matrix to a SQLite database (downloads as result.db)."
    },
    code: `// Сохранить в SQLite
// Save to SQLite
m = ["Name", "Dept"; "Ann", "IT"; "Bob", "HR"]
savesqlite(m)`
  },

  // ============================================================
  // 13. ТИПЫ
  // ============================================================
  {
    id: "types",
    category: { ru: "Типы", en: "Types" },
    title: { ru: "Проверка типов", en: "Type checking" },
    desc: {
      ru: "Показывает, как проверить тип значения (число, строка, пустота).",
      en: "Shows how to check the type of a value (number, string, null)."
    },
    code: `// Проверка типа значений
// Checking value types
t1 = type(42)
print(t1)

t2 = type(3.14)
print(t2)

t3 = type("abc")
print(t3)

t4 = type(true)
print(t4)

t5 = type(None)
print(t5)`
  },
  {
    id: "isnone",
    category: { ru: "Типы", en: "Types" },
    title: { ru: "Пустота и замена", en: "Null and replace" },
    desc: {
      ru: "Показывает, как проверить на пустоту и заменить пустые значения.",
      en: "Shows how to check for null and replace empty values."
    },
    code: `// Пустота и замена
// Null and replace
r1 = isnone(None)
print(r1)

r2 = fillna(None, 0)
print(r2)

r3 = coalesce(None, None, 42)
print(r3)

r4 = noneif(42, true)
print(r4)`
  },

  // ============================================================
  // 14. УСЛОВНЫЕ АГРЕГАТЫ
  // ============================================================
  {
    id: "conditional_agg",
    category: { ru: "Условные агрегаты", en: "Conditional aggregates" },
    title: { ru: "Сумма, счёт, среднее по условию", en: "Sum, count, average by condition" },
    desc: {
      ru: "Считает агрегаты только для строк, которые удовлетворяют условию. Аналог СУММЕСЛИ в Excel.",
      en: "Calculates aggregates only for rows that satisfy a condition. Similar to SUMIF in Excel."
    },
    code: `// Агрегаты по условию (аналог СУММЕСЛИ)
// Aggregates by condition (like SUMIF)
m = ["Name", "Dept", "Salary";
     "Ann", "IT", 100;
     "Bob", "HR", 80;
     "Vic", "IT", 120;
     "Joe", "HR", 90]

r1 = sumif(m[:, "Dept"] == "IT", m[:, "Salary"])
print(r1)

r2 = countif(m[:, "Dept"] == "IT")
print(r2)

r3 = avgif(m[:, "Dept"] == "IT", m[:, "Salary"])
print(r3)

r4 = minif(m[:, "Dept"] == "IT", m[:, "Salary"])
print(r4)

r5 = maxif(m[:, "Dept"] == "IT", m[:, "Salary"])
print(r5)`
  },

  // ============================================================
  // 15. ГРАФИКИ
  // ============================================================
  {
    id: "chart-bar",
    category: { ru: "Графики", en: "Charts" },
    title: { ru: "Столбцы (bar)", en: "Bar chart" },
    desc: {
      ru: "Сгруппированные столбцы для нескольких серий (например, продажи и расходы) с разными цветами.",
      en: "Grouped bars for multiple series (e.g. sales and expenses) with different colors."
    },
    code: `// bar — сгруппированные столбцы, свои цвета
m = ["Месяц", "Продажи", "Расходы";
     "Янв", 100, 60;
     "Фев", 150, 80;
     "Мар", 200, 100]

chart(bar, m[:, "Месяц"], m[:, "Продажи"], m[:, "Расходы"],
      colors ["#27ae60", "#e74c3c"],
      title "Продажи vs Расходы")`
  },
  {
    id: "chart-line",
    category: { ru: "Графики", en: "Charts" },
    title: { ru: "Линии (line)", en: "Line chart" },
    desc: {
      ru: "Несколько линий на одном графике с заданными цветами.",
      en: "Multiple lines on one chart with custom colors."
    },
    code: `// line — несколько серий на одном графике
m = ["Месяц", "Продажи", "Расходы", "Прибыль";
     "Янв", 100, 60, 40;
     "Фев", 150, 80, 70;
     "Мар", 200, 100, 100;
     "Апр", 120, 90, 30]

chart(line, m[:, "Месяц"], m[:, "Продажи"], m[:, "Расходы"], m[:, "Прибыль"],
      colors ["#27ae60", "#e74c3c", "#2980b9"],
      title "Динамика", xlabel "Месяц", ylabel "Сумма")`
  },
  {
    id: "chart-pie",
    category: { ru: "Графики", en: "Charts" },
    title: { ru: "Круговая (pie)", en: "Pie chart" },
    desc: {
      ru: "Круговая диаграмма для отображения долей.",
      en: "Pie chart to display proportions."
    },
    code: `// pie — только одна серия
m = ["Отдел", "Доля";
     "IT", 45;
     "HR", 30;
     "Sales", 25]

chart(pie, m[:, "Отдел"], m[:, "Доля"], title "Доли отделов")`
  },
  {
    id: "chart-hist",
    category: { ru: "Графики", en: "Charts" },
    title: { ru: "Гистограмма (hist)", en: "Histogram" },
    desc: {
      ru: "Распределение значений. Параметр bins задаёт количество корзин.",
      en: "Value distribution. The bins parameter sets the number of bins."
    },
    code: `// hist — гистограмма
m = ["Возраст"; 22; 25; 27; 30; 32; 35; 38; 40; 42; 45]

chart(hist, m[:, "Возраст"], bins 5,
      colors ["#e67e22"],
      title "Распределение возрастов")`
  },
  {
    id: "chart-scatter",
    category: { ru: "Графики", en: "Charts" },
    title: { ru: "Точки (scatter)", en: "Scatter plot" },
    desc: {
      ru: "Точечный график с несколькими наборами точек.",
      en: "Scatter plot with multiple point sets."
    },
    code: `// scatter — несколько наборов точек
m = ["X", "Y1", "Y2";
     1, 2, 1;
     2, 4, 3;
     3, 6, 5;
     4, 8, 7]

chart(scatter, m[:, "X"], m[:, "Y1"], m[:, "Y2"],
      colors ["#2980b9", "#e67e22"],
      title "Две серии точек")`
  },
  {
    id: "chart-box",
    category: { ru: "Графики", en: "Charts" },
    title: { ru: "Ящик с усами (box)", en: "Box plot" },
    desc: {
      ru: "Распределение по группам с медианой и квартилями.",
      en: "Distribution by groups with median and quartiles."
    },
    code: `// box — ящик с усами (нужно много значений на группу)
m = ["Группа", "Значение";
     "A", 10; "A", 12; "A", 15; "A", 18; "A", 22;
     "B", 20; "B", 22; "B", 25; "B", 28; "B", 35]

chart(box, m[:, "Группа"], m[:, "Значение"],
      colors ["#8e44ad", "#16a085"],
      title "A vs B (настоящий box)")`
  }
];
