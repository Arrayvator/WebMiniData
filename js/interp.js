// interp.js — интерпретатор ScriptAr (async)
//
// CHANGED (эта версия):
//   • Index с ОДНИМ индексом → умная ошибка AMBIGUOUS_SLICE
//   • ExprStmt с вызовом «чистой» функции → ошибка RESULT_NOT_ASSIGNED
//   • print() без аргументов печатает "\n"
//   • Все ScriptArError получают line
//   • НОВОЕ: ctx.warn + ctx.currentLine — для statistical.js
//   • НОВОЕ: скалярный BinOp — несовместимые типы (число + строка и т.п.)
//     возвращают None, а не конкатенируют. Исключение: строка + строка.
//   • НОВОЕ: оператор '&' — конкатенация как строк (None → "").

class BreakSignal { constructor() {} }
const _PRINT_MAX_ROWS = 50;

// ============================================================
// «ЧИСТЫЕ» ФУНКЦИИ — возвращают НОВУЮ матрицу, не мутируют.
// Их вызов без присваивания = ошибка RESULT_NOT_ASSIGNED.
// ============================================================
const _PURE_FUNCS = new Set([
  "filterif", "sort", "groupby", "groupagg", "deduplicate",
  "pivot", "unpivot",
  "vlookup", "впр", "join", "append", "insert", "copy",
  "addcolumn", "addrows",
  "rownumber", "rank", "denserank", "percentrank", "cumedist",
  "ntile", "lag", "lead", "firstvalue", "lastvalue", "nthvalue",
  "winsum", "winavg", "wincount", "winmin", "winmax",
  "winmedian", "winstdev", "qualify",
  "transpose", "filldown",
  "sumif", "avgif", "countif", "minif", "maxif",
  "describe", "corr", "covar",
]);

class Interp {
  constructor(out) {
    this.env = {};
    this.out = out;
    this._currentLine = 0;
  }

  async run(prog) {
    try {
      for (const s of prog) await this.exec(s);
    } catch (e) {
      if (e instanceof BreakSignal) throw new ScriptArError("BREAK_OUTSIDE_LOOP", {}, null);
      throw e;
    }
  }

  _lineOf(node) {
    return (node && node.line) ? node.line : this._currentLine;
  }

  async exec(s) {
    this._currentLine = s.line || this._currentLine;
    switch (s.type) {
      case "If": {
        if (await this.eval(s.cond)) {
          for (const stmt of s.thenBody) await this.exec(stmt);
        } else if (s.elseBody) {
          for (const stmt of s.elseBody) await this.exec(stmt);
        }
        break;
      }
      case "While": {
        while (await this.eval(s.cond)) {
          try {
            for (const stmt of s.body) await this.exec(stmt);
          } catch (e) {
            if (e instanceof BreakSignal) break;
            throw e;
          }
        }
        break;
      }
      case "For": {
        const from = await this.eval(s.from);
        const to = await this.eval(s.to);
        const step = s.step !== null ? await this.eval(s.step) : null;
        if (!Number.isInteger(from) || !Number.isInteger(to)) throw new ScriptArError("FOR_BAD_END", {}, this._lineOf(s));
        if (step !== null && !Number.isInteger(step)) throw new ScriptArError("FOR_BAD_STEP", {}, this._lineOf(s));
        if (step !== null && step === 0) throw new ScriptArError("FOR_BAD_STEP", {}, this._lineOf(s));
        const actualStep = step !== null ? step : (from <= to ? 1 : -1);
        if (from <= to && actualStep < 0) throw new ScriptArError("FOR_BAD_STEP", {}, this._lineOf(s));
        if (from > to && actualStep > 0) throw new ScriptArError("FOR_BAD_STEP", {}, this._lineOf(s));
        for (let i = from; actualStep > 0 ? i <= to : i >= to; i += actualStep) {
          this.env[s.varName] = i;
          try {
            for (const stmt of s.body) await this.exec(stmt);
          } catch (e) {
            if (e instanceof BreakSignal) return;
            throw e;
          }
        }
        break;
      }
      case "Break": throw new BreakSignal();
      case "Assign":
        this.env[s.name] = this._cloneValue(await this.eval(s.e));
        break;
      case "AssignIndex":
        await this.assignIndex(s);
        break;
      case "ExprStmt": {
        const e = s.e;
        if (e && e.type === "Call") {
          const fnName = String(e.fn || "").toLowerCase();
          if (_PURE_FUNCS.has(fnName)) {
            throw new ScriptArError("RESULT_NOT_ASSIGNED", {
              name: e.fn,
            }, this._lineOf(s));
          }
        }
        await this.eval(e);
        break;
      }
      case "Print": {
        const isLn = !!s.isLn;
        const args = s.args || [];

        if (!isLn && args.length === 0) { this.out("\n"); break; }
        if (isLn && args.length === 0) { this.out("\n"); break; }

        if (!isLn) {
          const parts = [];
          for (const a of args) {
            const v = await this.eval(a);
            const varName = (a && a.type === "Var") ? a.name : null;
            if (v instanceof Matr && parts.length > 0) {
              parts.push("\n" + this.format(v, varName));
            } else {
              parts.push(this.format(v, varName));
            }
          }
          this.out(parts.join(" "));
          break;
        }

        let first = true;
        for (const a of args) {
          const v = await this.eval(a);
          const varName = (a && a.type === "Var") ? a.name : null;

          if (v instanceof Matr) {
            if (v.colCount === 1) {
              for (let i = 0; i < v.rowCount; i++) {
                this.out(this._printScalar(v.rows[i][0]) + "\n");
              }
              first = false;
            } else {
              const text = this.format(v, varName);
              this.out(text + "\n");
              first = false;
            }
            continue;
          }

          if (Array.isArray(v)) {
            for (const el of v) {
              this.out(this._printScalar(el) + "\n");
            }
            first = false;
            continue;
          }

          this.out(this._printScalar(v) + "\n");
          first = false;
        }
        break;
      }
      default: throw new ScriptArError("SYNTAX_ERROR", { msg: s.type }, this._lineOf(s));
    }
  }

  _printScalar(v) {
    if (v instanceof Matr) {
      return this.format(v);
    }
    if (v === null || v === undefined) return "None";
    if (typeof v === "boolean") return v ? "true" : "false";
    if (typeof v === "number") return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e4) / 1e4);
    if (typeof v === "string") return v;
    return String(v);
  }

  _cloneValue(v) {
    if (v instanceof Matr) {
      const copy = new Matr(v.rows.map(r => r.slice()));
      if (v.__vlookupHeader != null) copy.__vlookupHeader = v.__vlookupHeader;
      return copy;
    }
    if (Array.isArray(v)) return v.slice();
    return v;
  }

  _resolveColRef(rowNode, colNode) {
    if (rowNode && rowNode.type === "ColRef") {
      const spec = rowNode.spec;
      if (spec && spec.type === "All") {
        return { rowSpec: Range(null, null), colSpec: Range(null, null), wholeCol: false, byName: false };
      }
      const byName = (spec && spec.type === "Str");
      return { rowSpec: Range(null, null), colSpec: spec, wholeCol: true, byName };
    }
    if (colNode && colNode.type === "ColRef") {
      const spec = colNode.spec;
      if (spec && spec.type === "All") {
        return { rowSpec: rowNode, colSpec: Range(null, null), wholeCol: false, byName: false };
      }
      const rowIsSingleNum = rowNode && rowNode.type === "Num";
      if (rowIsSingleNum) {
        return { rowSpec: rowNode, colSpec: spec, wholeCol: false, byName: (spec && spec.type === "Str") };
      }
      const byName = (spec && spec.type === "Str");
      return { rowSpec: rowNode, colSpec: spec, wholeCol: true, byName };
    }
    return { rowSpec: rowNode, colSpec: colNode, wholeCol: false, byName: false };
  }

  async assignIndex(s) {
    const m = this.env[s.name];
    if (!(m instanceof Matr)) throw new ScriptArError("NOT_A_MATRIX", { name: s.name }, this._lineOf(s));
    if (s.indices.length !== 2) {
      const idxText = this._indexText(s.indices, s.name);
      throw new ScriptArError("AMBIGUOUS_SLICE", {
        name: s.name,
        indexText: idxText,
      }, this._lineOf(s));
    }

    const resolved = this._resolveColRef(s.indices[0], s.indices[1]);
    const rNode = resolved.rowSpec;
    const cNode = resolved.colSpec;
    const byName = resolved.byName;

    let rowSpec = await this._evalAssignIndexSpec(rNode, m.rowCount, m, "row");
    let colSpec = await this._evalAssignIndexSpec(cNode, m.colCount, m, "col");

    const value = await this.eval(s.value);
    const grow = this._computeGrow(m, rowSpec, colSpec);
    if (grow) m.growTo(grow.rows, grow.cols);

    const row = this._normalizeSpec(rowSpec, m.rowCount);
    const col = this._normalizeSpec(colSpec, m.colCount);

    if (byName) col.byName = true;
    this._doAssign(m, row, col, value);
  }

  async _evalAssignIndexSpec(node, endVal, m, which) {
    if (node === null || node === undefined) return null;
    const full = which === "col" ? m.colCount : m.rowCount;
    if (node.type === "Range") {
      const start = node.start === null ? 1 : await this.eval(node.start, endVal);
      const end = node.end === null ? full : await this.eval(node.end, endVal);
      return Range(start, end);
    }
    if (node.type === "LastN") return LastN(node.n);
    if (node.type === "BinOp" && node.op === "+" && node.l.type === "Var" && node.l.name === "end" && node.r.type === "Num") {
      return full + node.r.v;
    }
    if (node.type === "BinOp" && node.op === "-" && node.l.type === "Var" && node.l.name === "end" && node.r.type === "Num") {
      return full - node.r.v;
    }
    const v = await this.eval(node, endVal);
    if (typeof v === "string" && v.toLowerCase() === "all") return null;
    if (which === "col" && typeof v === "string" && v !== "") return v;
    return v;
  }

  _computeGrow(m, rowSpec, colSpec) {
    const numOrRange = (spec, full) => {
      if (spec === null) return null;
      if (typeof spec === "number") return { start: spec, end: spec };
      if (spec && spec.type === "Range") return { start: spec.start ?? 1, end: spec.end ?? full };
      if (spec && spec.type === "LastN") return { start: full - spec.n + 1, end: full };
      return null;
    };
    const r = numOrRange(rowSpec, m.rowCount);
    const c = numOrRange(colSpec, m.colCount);
    let targetRows = m.rowCount;
    let targetCols = m.colCount;
    if (r && r.end > targetRows) targetRows = r.end;
    if (c && c.end > targetCols) targetCols = c.end;
    if (targetRows === m.rowCount && targetCols === m.colCount) return null;
    return { rows: targetRows, cols: targetCols };
  }

  _normalizeSpec(spec, full) {
    if (spec === null) return { kind: "all" };
    if (typeof spec === "number") return { kind: "single", start: spec, end: spec };
    if (spec && spec.type === "Range") return { kind: "range", start: spec.start ?? 1, end: spec.end ?? full };
    if (spec && spec.type === "LastN") return { kind: "range", start: full - spec.n + 1, end: full };
    if (typeof spec === "string") return { kind: "name", name: spec };
    return { kind: "all" };
  }

  _doAssign(m, row, col, value) {
    let colIsByName = (col.kind === "name") || !!col.byName;
    if (col.kind === "name") {
      const ci = m.colIndexByName(col.name);
      if (ci < 0) {
        m.growTo(m.rowCount, m.colCount + 1);
        if (m.rows[0]) m.rows[0][m.colCount - 1] = col.name;
        col = { kind: "single", start: m.colCount, end: m.colCount, byName: true };
        colIsByName = true;
      } else {
        col = { kind: "single", start: ci + 1, end: ci + 1, byName: true };
        colIsByName = true;
      }
    }
    if (colIsByName && row.kind === "range" && row.start === 1) row = { ...row, start: 2 };
    if (colIsByName && row.kind === "all") row = { kind: "range", start: 2, end: m.rowCount };

    const isOneCell = row.kind === "single" && col.kind === "single";
    const isOneCol = row.kind === "all" && col.kind !== "all";
    const isOneRow = col.kind === "all" && row.kind !== "all";
    const isBlock = row.kind !== "all" && col.kind !== "all";

    if (isOneCell && (value instanceof Matr || Array.isArray(value))) {
      if (value instanceof Matr) m.rows[row.start - 1][col.start - 1] = value.rowCount > 0 ? value.rows[0][0] : null;
      else m.rows[row.start - 1][col.start - 1] = value.length > 0 ? value[0] : null;
      return;
    }
    const isScalar = !(value instanceof Matr || Array.isArray(value));

    if (row.kind === "all" && col.kind === "all") {
      if (isScalar) { for (let i = 0; i < m.rowCount; i++) for (let j = 0; j < m.colCount; j++) m.rows[i][j] = value; return; }
      throw new ScriptArError("ASSIGN_ALL_ALL_MATRIX", {}, null);
    }
    if (isOneCell) {
      if (row.start > m.rowCount) m.growTo(row.start, m.colCount);
      if (col.start > m.colCount) m.growTo(m.rowCount, col.start);
      m.rows[row.start - 1][col.start - 1] = value;
      return;
    }
    if (isOneCol || (row.kind === "all" && col.kind !== "all")) {
      const cs = col.kind === "all" ? 1 : col.start;
      const ce = col.kind === "all" ? m.colCount : col.end;
      const startRow = colIsByName ? 1 : 0;
      const endRow = m.rowCount;
      if (isScalar) { for (let i = startRow; i < endRow; i++) for (let j = cs; j <= ce; j++) m.rows[i][j - 1] = value; return; }
      if (value instanceof Matr) {
        const colValues = value.colCount === 1 ? value.rows.map(r => r[0]) : value.rows[0] || [];
        let k = 0;
        for (let i = startRow; i < endRow; i++) { m.rows[i][cs - 1] = k < colValues.length ? colValues[k] : null; k++; }
        return;
      }
      if (Array.isArray(value)) {
        let k = 0;
        for (let i = startRow; i < endRow; i++) { m.rows[i][cs - 1] = k < value.length ? value[k] : null; k++; }
        return;
      }
      return;
    }
    if (isOneRow || (col.kind === "all" && row.kind !== "all")) {
      const rs = row.kind === "all" ? 1 : row.start;
      const re = row.kind === "all" ? m.rowCount : row.end;
      if (isScalar) { for (let i = rs; i <= re; i++) for (let j = 0; j < m.colCount; j++) m.rows[i - 1][j] = value; return; }
      if (value instanceof Matr) {
        const rowValues = value.rowCount === 1 ? value.rows[0] : value.rows.map(r => r[0]);
        for (let k = 0; k < m.colCount; k++) m.rows[rs - 1][k] = k < rowValues.length ? rowValues[k] : null;
        return;
      }
      if (Array.isArray(value)) {
        for (let k = 0; k < m.colCount; k++) m.rows[rs - 1][k] = k < value.length ? value[k] : null;
        return;
      }
      return;
    }
    if (isBlock) {
      const rs = row.start, re = row.end;
      const cs = col.start, ce = col.end;
      if (isScalar) { for (let i = rs; i <= re; i++) for (let j = cs; j <= ce; j++) m.rows[i - 1][j - 1] = value; return; }
      if (value instanceof Matr) {
        for (let i = rs; i <= re; i++) for (let j = cs; j <= ce; j++) {
          const vi = i - rs, vj = j - cs;
          m.rows[i - 1][j - 1] = vi < value.rowCount && vj < value.colCount ? value.rows[vi][vj] : null;
        }
        return;
      }
      if (Array.isArray(value)) {
        for (let i = rs; i <= re; i++) for (let j = cs; j <= ce; j++) {
          const vi = i - rs, vj = j - cs;
          m.rows[i - 1][j - 1] = vi < value.length && vj < value[vi].length ? value[vi][vj] : null;
        }
        return;
      }
      return;
    }
    throw new ScriptArError("ASSIGN_UNSUPPORTED", {}, null);
  }

  format(v, varName) {
    if (v instanceof Matr) return this.formatMatrix(v, varName);
    if (v === null || v === undefined) return "None";
    if (typeof v === "boolean") return v ? "true" : "false";
    if (typeof v === "number") return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e4) / 1e4);
    if (typeof v === "string") return v;
    if (Array.isArray(v)) return v.map(x => this.format(x)).join(" ");
    return String(v);
  }

  formatMatrix(m, varName) {
    if (m.rowCount === 0) return "(пусто)";
    const total = m.rowCount;
    const limit = Math.min(total, _PRINT_MAX_ROWS);
    const nCols = m.colCount;
    const widths = new Array(nCols).fill(4);
    for (let i = 0; i < limit && i < m.rows.length; i++) {
      const row = m.rows[i];
      for (let j = 0; j < nCols; j++) {
        const s = this.format(row[j] ?? null);
        if (s.length > widths[j]) widths[j] = s.length;
      }
    }
    const aligns = new Array(nCols).fill("<");
    for (let j = 0; j < nCols; j++) {
      let hasStr = false, hasNum = false;
      for (let i = 0; i < limit && i < m.rows.length; i++) {
        const v = m.rows[i][j];
        if (v === null || v === undefined) continue;
        if (typeof v === "string") hasStr = true;
        else if (typeof v === "number") hasNum = true;
      }
      aligns[j] = (hasStr && !hasNum) ? "<" : (hasNum ? ">" : "<");
    }
    const lines = [];
    for (let i = 0; i < limit; i++) {
      const row = m.rows[i];
      const cells = [];
      for (let j = 0; j < nCols; j++) {
        const v = row[j] ?? null;
        const s = this.format(v);
        const w = widths[j];
        cells.push(aligns[j] === ">" ? s.padStart(w) : s.padEnd(w));
      }
      lines.push(cells.join("  "));
    }
    if (total > limit) {
      const hint = varName ? `  → используйте printshow(${varName}) для полного просмотра.` : `  → используйте printshow(...) для полного просмотра.`;
      lines.push(`… ещё ${total - limit} строк(и) (всего ${total}, показано ${limit})`);
      lines.push(hint);
    }
    return lines.join("\n");
  }

  _indexText(indices, name) {
    if (!indices || !indices.length) return "?";
    const one = indices[0];
    if (!one) return "?";
    if (one.type === "Num") return String(one.v);
    if (one.type === "Str") return JSON.stringify(one.v);
    if (one.type === "Var") return one.name;
    if (one.type === "Range") {
      const s = one.start == null ? "" : (one.start.type === "Num" ? String(one.start.v) : "...");
      const e = one.end == null ? "" : (one.end.type === "Num" ? String(one.end.v) : "...");
      return `${s}:${e}`;
    }
    if (one.type === "LastN") return `end-${one.n}+1:end`;
    return "...";
  }

  async eval(e, endValue = undefined) {
    switch (e.type) {
      case "Num": return e.v;
      case "Str": return e.v;
      case "Bool": return e.v;
      case "Var": {
        if (e.name === "end" && endValue !== undefined) return endValue;
        if (!(e.name in this.env)) throw new ScriptArError("VAR_NOT_DEFINED", { name: e.name }, this._lineOf(e));
        return this.env[e.name];
      }
      case "MatrixLit": {
        const rows = [];
        for (const r of e.rows) {
          const outRow = [];
          for (const x of r) {
            const v = await this.eval(x);
            if (Array.isArray(v)) { for (const item of v) outRow.push(item); }
            else if (v instanceof Matr) {
              if (v.rowCount === 1) { for (const item of v.rows[0]) outRow.push(item); }
              else throw new ScriptArError("MATRIX_BAD_SHAPE", {}, this._lineOf(e));
            } else outRow.push(v);
          }
          rows.push(outRow);
        }
        const w = rows[0]?.length || 0;
        for (const r of rows) if (r.length !== w) throw new ScriptArError("MATRIX_BAD_SHAPE", {}, this._lineOf(e));
        return new Matr(rows);
      }
      case "Index": {
        const m = this.env[e.name];
        if (!(m instanceof Matr)) throw new ScriptArError("NOT_A_MATRIX", { name: e.name }, this._lineOf(e));
        if (e.indices.length !== 2) {
          const idxText = this._indexText(e.indices, e.name);
          throw new ScriptArError("AMBIGUOUS_SLICE", {
            name: e.name,
            indexText: idxText,
          }, this._lineOf(e));
        }
        const resolved = this._resolveColRef(e.indices[0], e.indices[1]);
        const rowSpec = await this.evalIndexSpec(resolved.rowSpec, m.rowCount, m, "row");
        const colSpec = await this.evalIndexSpec(resolved.colSpec, m.colCount, m, "col");
        return this.indexTwo(m, rowSpec, colSpec);
      }
      case "Call": return await this.callFunction(e);
      case "Case": {
        const dataVal = await this.eval(e.data);
        const whensComputed = [];
        for (const w of e.whens) {
          const valV = await this.eval(w.val);
          const resV = await this.eval(w.res);
          whensComputed.push({ op: w.op, val: valV, res: resV });
        }
        const elseVal = e.elseExpr ? await this.eval(e.elseExpr) : null;
        const pick = (v, i, j) => {
          if (v instanceof Matr) {
            if (i >= 0 && i < v.rowCount && j >= 0 && j < v.colCount) return v.rows[i][j];
            return null;
          }
          if (Array.isArray(v)) {
            if (i < 0 || i >= v.length) return null;
            const row = v[i];
            if (Array.isArray(row)) return j >= 0 && j < row.length ? row[j] : null;
            return row;
          }
          return v;
        };
        const matchOne = (v, wc) => {
          const valV = wc.val;
          try {
            if (wc.op === "<") return v < valV;
            if (wc.op === ">") return v > valV;
            if (wc.op === "<=") return v <= valV;
            if (wc.op === ">=") return v >= valV;
            if (wc.op === "==") return v === valV;
            if (wc.op === "!=") return v !== valV;
          } catch (err) {}
          return false;
        };
        if (dataVal instanceof Matr) {
          const out = [];
          for (let i = 0; i < dataVal.rowCount; i++) {
            const row = [];
            for (let j = 0; j < dataVal.colCount; j++) {
              const v = dataVal.rows[i][j];
              let matched = false;
              for (const wc of whensComputed) {
                if (matchOne(v, wc)) { row.push(pick(wc.res, i, j)); matched = true; break; }
              }
              if (!matched) row.push(elseVal !== null ? pick(elseVal, i, j) : null);
            }
            out.push(row);
          }
          return new Matr(out);
        }
        if (Array.isArray(dataVal)) {
          const out = [];
          for (let i = 0; i < dataVal.length; i++) {
            const v = dataVal[i];
            let res = null, matched = false;
            for (const wc of whensComputed) {
              if (matchOne(v, wc)) { res = pick(wc.res, i, 0); matched = true; break; }
            }
            if (!matched) res = elseVal !== null ? pick(elseVal, i, 0) : null;
            out.push([res]);
          }
          return new Matr(out);
        }
        let matched = false, result = null;
        for (const wc of whensComputed) {
          if (matchOne(dataVal, wc)) { result = wc.res; matched = true; break; }
        }
        if (!matched) result = elseVal;
        return result;
      }
      case "BinOp": {
        const l = await this.eval(e.l, endValue);
        const r = await this.eval(e.r, endValue);
        if (l instanceof Matr || r instanceof Matr) return Matr.binOp(e.op, l, r);

        const isNone = (v) => v === null || v === undefined;
        const isNum = (v) => typeof v === "number" && !Number.isNaN(v);
        const isStr = (v) => typeof v === "string";
        const isBool = (v) => typeof v === "boolean";

        const arithMismatch = (a, b) => {
          if (isNone(a) || isNone(b)) return false;
          const aN = isNum(a), bN = isNum(b);
          if (aN && bN) return false;
          if (!aN && !bN) return true;
          if (aN && (isStr(b) || isBool(b))) return true;
          if (bN && (isStr(a) || isBool(a))) return true;
          return false;
        };

        // '&' — конкатенация как строк. None → "", bool → "true"/"false",
        // числа — как в print (целые без .0, дробные до 4 знаков).
        const ampToString = (v) => {
          if (v === null || v === undefined) return "";
          if (typeof v === "boolean") return v ? "true" : "false";
          if (typeof v === "number") return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e4) / 1e4);
          if (typeof v === "string") return v;
          return String(v);
        };
        if (e.op === "&") {
          return ampToString(l) + ampToString(r);
        }

        const arith = (op) => {
          if (op === "+" && isStr(l) && isStr(r)) return l + r;
          if (arithMismatch(l, r)) return null;
          switch (op) {
            case "+": return l + r;
            case "-": return l - r;
            case "*": return l * r;
            case "/": return r === 0 ? null : l / r;
            case "%": return r === 0 ? null : l % r;
            case "**": return l ** r;
          }
          return null;
        };

        switch (e.op) {
          case "+": if (isNone(l) && isNone(r)) return null; if (isNone(l)) return r; if (isNone(r)) return l; return arith("+");
          case "-": if (isNone(l) && isNone(r)) return null; if (isNone(l)) return -r; if (isNone(r)) return l; return arith("-");
          case "*": if (isNone(l) || isNone(r)) return null; return arith("*");
          case "/": if (isNone(l) || isNone(r)) return null; return arith("/");
          case "%": if (isNone(l) || isNone(r)) return null; return arith("%");
          case "**": if (isNone(l) || isNone(r)) return null; return arith("**");
          case "==": return l === r;
          case "!=": return l !== r;
          case "<": return l < r;
          case ">": return l > r;
          case "<=": return l <= r;
          case ">=": return l >= r;
          case "and": return Boolean(l) && Boolean(r);
          case "or": return Boolean(l) || Boolean(r);
        }
        throw new ScriptArError("UNEXPECTED_TOKEN", { got: e.op }, this._lineOf(e));
      }
      case "UnOp": {
        const v = await this.eval(e.e, endValue);
        if (e.op === "-") {
          if (v instanceof Matr) return new Matr(v.rows.map(row => row.map(x => x === null ? null : -x)));
          if (v === null || v === undefined) return null;
          return -v;
        }
        if (e.op === "not") return !v;
        throw new ScriptArError("UNEXPECTED_TOKEN", { got: e.op }, this._lineOf(e));
      }
      case "LastN": return LastN(e.n);
      case "Range": {
        const start = e.start === null ? null : await this.eval(e.start, endValue);
        const end = e.end === null ? null : await this.eval(e.end, endValue);
        return Range(start, end);
      }
    }
    throw new ScriptArError("UNEXPECTED_TOKEN", { got: e.type }, this._lineOf(e));
  }

  async evalIndexSpec(node, endVal, m, which) {
    if (node === null || node === undefined) return null;
    const full = which === "col" ? m.colCount : m.rowCount;
    if (node.type === "Range") {
      const start = node.start === null ? 1 : await this.eval(node.start, endVal);
      const end = node.end === null ? endVal : await this.eval(node.end, endVal);
      if (start === 1 && end === full) return null;
      if (which === "col" && start === end) return start;
      return Range(start, end);
    }
    if (node.type === "LastN") return LastN(node.n);
    const v = await this.eval(node, endVal);
    if (typeof v === "string" && v.toLowerCase() === "all") return null;
    if (which === "col" && typeof v === "string" && v !== "") return v;
    return v;
  }

  indexTwo(m, rowSpec, colSpec) {
    const { start: rStart, end: rEnd } = m.rowRange(rowSpec);
    const { start: cStart, end: cEnd } = m.colRange(colSpec);
    const oneRow = (rStart === rEnd);
    const oneCol = (cStart === cEnd);
    let rStartEff = rStart;
    if (rowSpec === null && m.colIsByName(colSpec)) rStartEff = Math.max(rStartEff, 2);
    if (oneRow && oneCol) return m.rows[rStartEff - 1][cStart - 1];
    if (oneCol) {
      const cIdx = cStart - 1;
      const out = [];
      for (let i = rStartEff; i <= rEnd; i++) out.push(m.rows[i - 1][cIdx] ?? null);
      return out;
    }
    if (oneRow) {
      const out = [];
      for (let j = cStart; j <= cEnd; j++) out.push(m.rows[rStartEff - 1][j - 1] ?? null);
      return out;
    }
    const result = [];
    for (let i = rStartEff; i <= rEnd; i++) {
      const row = [];
      for (let j = cStart; j <= cEnd; j++) row.push(m.rows[i - 1][j - 1] ?? null);
      result.push(row);
    }
    return new Matr(result);
  }

  async callFunction(e) {
    const name = e.fn.toLowerCase();
    const entry = (typeof registry !== "undefined") ? registry.get(name) : undefined;
    if (!entry) throw new ScriptArError("UNKNOWN_FUNCTION", { name: e.fn }, this._lineOf(e));
    const ctx = {
      env: this.env,
      evalNode: (node) => this.eval(node),
      evalIndexSpec: (node, endVal, m, which) => this.evalIndexSpec(node, endVal, m, which),
      out: this.out,
      astNode: e,
      line: this._lineOf(e),
      currentLine: this._lineOf(e),
      warn: (msg) => { this.out(msg + "\n"); },
    };
    let args;
    if (entry.opts && entry.opts.rawArgs) args = e.args;
    else {
      args = [];
      for (const a of e.args) args.push(await this.eval(a));
    }
    return await entry.fn(args, ctx);
  }
}