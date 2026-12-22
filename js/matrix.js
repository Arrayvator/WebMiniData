// matrix.js — класс матрицы
//
// ОБНОВЛЕНО:
//   • _binScalar: арифметика с несовместимыми типами (число + строка,
//     число * bool и т.п.) возвращает None, а не конкатенирует строки.
//     Исключение: строка + строка → конкатенация (это осознанное сложение строк).
//   • _binScalar: добавлен оператор '&' — конкатенация как строк.
//     None с любой стороны → пустая строка. bool → "true"/"false".
//     Числа — как в print (целые без .0, дробные до 4 знаков).
//   • Остальное без изменений.

function _specToString(spec) {
  if (spec === undefined) return "undefined";
  if (spec === null) return "null";
  if (typeof spec === "number") return String(spec);
  if (typeof spec === "string") return `"${spec}"`;
  try {
    return JSON.stringify(spec);
  } catch {
    return String(spec);
  }
}

// ============================================================
// СКАЛЯРНАЯ ОПЕРАЦИЯ
// None:
//   + / -   → как 0  (None + 5 = 5,  None - 5 = -5,  5 - None = 5)
//   * / % ** → None  (None * 5 = None, 5 * None = None)
//
// Несовместимые типы (число + строка, число * bool и т.п.) → None.
// Исключение: строка + строка → конкатенация.
//
// Оператор '&' — конкатенация как строк (не трогает '+').
// ============================================================
function _isNumScalar(v) { return typeof v === "number" && !Number.isNaN(v); }
function _isStrScalar(v) { return typeof v === "string"; }
function _isBoolScalar(v) { return typeof v === "boolean"; }

// true, если хотя бы один аргумент — число, а другой — не число и не None.
function _arithMismatch(x, y) {
  const xNum = _isNumScalar(x);
  const yNum = _isNumScalar(y);
  if (xNum && yNum) return false;
  if (!xNum && !yNum) return true;   // оба не числа (например, bool и строка)
  // один число, другой — не число
  if (xNum && (_isStrScalar(y) || _isBoolScalar(y))) return true;
  if (yNum && (_isStrScalar(x) || _isBoolScalar(x))) return true;
  return false;
}

// Преобразование значения в строку для оператора '&'.
// None → "" (пустая строка), bool → "true"/"false",
// числа — как в print (целые без .0, дробные до 4 знаков).
function _ampToString(v) {
  if (v === null || v === undefined) return "";
  if (typeof v === "boolean") return v ? "true" : "false";
  if (typeof v === "number") {
    return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e4) / 1e4);
  }
  if (typeof v === "string") return v;
  return String(v);
}

function _binScalar(op, x, y) {
  const isNone = (v) => v === null || v === undefined;

  switch (op) {
    case "+":
      if (isNone(x) && isNone(y)) return null;
      if (isNone(x)) return y;
      if (isNone(y)) return x;
      // строка + строка → конкатенация (осознанно)
      if (_isStrScalar(x) && _isStrScalar(y)) return x + y;
      if (_arithMismatch(x, y)) return null;
      return x + y;

    case "&":
      return _ampToString(x) + _ampToString(y);

    case "-":
      if (isNone(x) && isNone(y)) return null;
      if (isNone(x)) return -y;
      if (isNone(y)) return x;
      if (_arithMismatch(x, y)) return null;
      return x - y;

    case "*":
      if (isNone(x) || isNone(y)) return null;
      if (_arithMismatch(x, y)) return null;
      return x * y;

    case "/":
      if (isNone(x) || isNone(y)) return null;
      if (_arithMismatch(x, y)) return null;
      if (y === 0) return null;
      return x / y;

    case "%":
      if (isNone(x) || isNone(y)) return null;
      if (_arithMismatch(x, y)) return null;
      if (y === 0) return null;
      return x % y;

    case "**":
      if (isNone(x) || isNone(y)) return null;
      if (_arithMismatch(x, y)) return null;
      return x ** y;

    case "==":
      if (isNone(x) && isNone(y)) return true;
      if (isNone(x) || isNone(y)) return false;
      return x === y;
    case "!=":
      if (isNone(x) && isNone(y)) return false;
      if (isNone(x) || isNone(y)) return true;
      return x !== y;
    case "<":
      if (isNone(x) || isNone(y)) return false;
      return x < y;
    case ">":
      if (isNone(x) || isNone(y)) return false;
      return x > y;
    case "<=":
      if (isNone(x) || isNone(y)) return false;
      return x <= y;
    case ">=":
      if (isNone(x) || isNone(y)) return false;
      return x >= y;

    case "and": return Boolean(x) && Boolean(y);
    case "or":  return Boolean(x) || Boolean(y);

    default:
      throw new ScriptArError("UNEXPECTED_TOKEN", { got: op }, null);
  }
}

class Matr {
  constructor(rows) {
    if (!Array.isArray(rows)) rows = [];
    if (rows.length > 0 && !Array.isArray(rows[0])) {
      rows = rows.map(v => [v]);
    }
    this.rows = rows;
  }

  get rowCount() { return this.rows.length; }
  get colCount() { return this.rows.length ? this.rows[0].length : 0; }
  get header() { return this.rows.length ? this.rows[0] : []; }
  get data() { return this.rows.slice(1); }

  colIndexByName(name) {
    const h = this.header.map(x => String(x).toLowerCase().trim());
    return h.indexOf(String(name).toLowerCase().trim());
  }

  colIndex(spec) {
    if (typeof spec === "number") {
      const i = Math.trunc(spec) - 1;
      if (i < 0 || i >= this.colCount)
        throw new ScriptArError("COLUMN_OUT_OF_RANGE", { n: spec, max: this.colCount });
      return i;
    }
    if (spec && spec.type === "LastN") {
      const n = spec.n;
      if (n < 1 || n > this.colCount - 1)
        throw new ScriptArError("LAST_OUT_OF_RANGE_COL", { n, max: this.colCount });
      return this.colCount - 1;
    }
    if (typeof spec === "string") {
      const idx = this.colIndexByName(spec);
      if (idx < 0)
        throw new ScriptArError("COLUMN_NOT_FOUND", {
          name: spec,
          headers: this.header.join(", "),
        });
      return idx;
    }
    throw new ScriptArError("UNEXPECTED_TOKEN", { got: _specToString(spec) });
  }

  colRange(spec) {
    if (spec === null || spec === undefined) {
      return { start: 1, end: this.colCount };
    }
    if (typeof spec === "number") {
      const i = Math.trunc(spec);
      if (i < 1 || i > this.colCount)
        throw new ScriptArError("COLUMN_OUT_OF_RANGE", { n: spec, max: this.colCount });
      return { start: i, end: i };
    }
    if (typeof spec === "string") {
      const idx = this.colIndexByName(spec);
      if (idx < 0)
        throw new ScriptArError("COLUMN_NOT_FOUND", {
          name: spec,
          headers: this.header.join(", "),
        });
      return { start: idx + 1, end: idx + 1 };
    }
    if (spec && spec.type === "LastN") {
      const n = spec.n;
      if (n < 1 || n >= this.colCount)
        throw new ScriptArError("LAST_OUT_OF_RANGE_COL", { n, max: this.colCount });
      return { start: this.colCount - n + 1, end: this.colCount };
    }
    if (spec && spec.type === "Range") {
      const start = spec.start === null ? 1 : spec.start;
      const end = spec.end === null ? this.colCount : spec.end;
      if (start < 1 || start > this.colCount)
        throw new ScriptArError("RANGE_START_OUT_OF_RANGE", { n: start, max: this.colCount });
      if (end < 1 || end > this.colCount)
        throw new ScriptArError("RANGE_END_OUT_OF_RANGE", { n: end, max: this.colCount });
      return { start, end };
    }
    throw new ScriptArError("UNEXPECTED_TOKEN", { got: _specToString(spec) });
  }

  rowRange(spec) {
    if (spec === null || spec === undefined) {
      return { start: 1, end: this.rowCount };
    }
    if (typeof spec === "number") {
      if (spec < 1 || spec > this.rowCount)
        throw new ScriptArError("ROW_OUT_OF_RANGE", { n: spec, max: this.rowCount });
      return { start: spec, end: spec };
    }
    if (spec && spec.type === "LastN") {
      const n = spec.n;
      if (n < 1 || n >= this.rowCount)
        throw new ScriptArError("LAST_OUT_OF_RANGE_ROW", { n, max: this.rowCount });
      return { start: this.rowCount - n + 1, end: this.rowCount };
    }
    if (spec && spec.type === "Range") {
      const start = spec.start === null ? 1 : spec.start;
      const end = spec.end === null ? this.rowCount : spec.end;
      if (start < 1 || start > this.rowCount)
        throw new ScriptArError("RANGE_START_OUT_OF_RANGE", { n: start, max: this.rowCount });
      if (end < 1 || end > this.rowCount)
        throw new ScriptArError("RANGE_END_OUT_OF_RANGE", { n: end, max: this.rowCount });
      return { start, end };
    }
    throw new ScriptArError("UNEXPECTED_TOKEN", { got: _specToString(spec) });
  }

  colValues(colIdx) {
    const res = [];
    for (let i = 1; i < this.rowCount; i++) res.push(this.rows[i][colIdx]);
    return res;
  }

  colValuesRange(colIdx, start, end) {
    const res = [];
    const s = Math.max(1, start);
    const e = Math.min(this.rowCount, end);
    for (let i = s; i <= e; i++) res.push(this.rows[i - 1][colIdx]);
    return res;
  }

  sliceColumn(rowSpec, colSpec) {
    const { start, end } = this.rowRange(rowSpec);
    const colIdx = this.colIndex(colSpec);
    const values = [];
    for (let i = start; i <= end; i++) values.push(this.rows[i - 1][colIdx]);
    return values;
  }

  // ============================================================
  // Правило заголовка ArrayVator — единое место
  // ============================================================
  colIsByName(spec) {
    if (typeof spec !== "string") return false;
    return this.colIndexByName(spec) >= 0;
  }

  rowsForSlice(rowSpec, colSpec) {
    const rowR = this.rowRange(rowSpec);
    const byName = this.colIsByName(colSpec);
    return {
      start: byName ? Math.max(rowR.start, 2) : rowR.start,
      end: rowR.end,
      skipHeader: byName,
    };
  }

  colRangeForSlice(colSpec) {
    const colR = this.colRange(colSpec);
    const byName = this.colIsByName(colSpec);
    return {
      start: colR.start,
      end: colR.end,
      skipHeader: byName,
    };
  }

  // ============================================================
  // GROW: расширить до (targetRows, targetCols), заполнить null
  // ============================================================
  growTo(targetRows, targetCols) {
    for (const row of this.rows) {
      while (row.length < targetCols) row.push(null);
    }
    while (this.rows.length < targetRows) {
      this.rows.push(new Array(targetCols).fill(null));
    }
  }

  // ============================================================
  // ПОЭЛЕМЕНТНАЯ АРИФМЕТИКА
  // Работает по "объединению" размеров. Ячейки, которых нет
  // в одной из матриц, остаются как есть.
  // ============================================================
  static binOp(op, a, b) {
    const aM = a instanceof Matr;
    const bM = b instanceof Matr;

    if (aM && !bM) {
      return new Matr(a.rows.map(row => row.map(v => _binScalar(op, v, b))));
    }

    if (!aM && bM) {
      return new Matr(b.rows.map(row => row.map(v => _binScalar(op, a, v))));
    }

    if (aM && bM) {
      const R = Math.max(a.rowCount, b.rowCount);
      const C = Math.max(a.colCount, b.colCount);

      const out = [];
      for (let i = 0; i < R; i++) {
        const row = [];
        for (let j = 0; j < C; j++) {
          const inA = i < a.rowCount && j < a.colCount && a.rows[i] && j < a.rows[i].length;
          const inB = i < b.rowCount && j < b.colCount && b.rows[i] && j < b.rows[i].length;

          if (inA && inB) {
            row.push(_binScalar(op, a.rows[i][j], b.rows[i][j]));
          } else if (inA) {
            row.push(a.rows[i][j]);
          } else if (inB) {
            row.push(b.rows[i][j]);
          } else {
            row.push(null);
          }
        }
        out.push(row);
      }
      return new Matr(out);
    }

    return null;
  }
}