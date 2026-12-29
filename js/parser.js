// parser.js — рекурсивный спуск
//
// CHANGED (эта версия):
//   • all / last теперь принимаются и как IDENT, и как KEYWORD
//   • Оператор '&' (конкатенация) — на уровне additive(), левоассоциативный.
//   • === FORM === поддержка `form.NAME("title") { ... }` и виджетов
//     (edit / memo / button / close) внутри тела формы.
//   • FIX: form теперь KEYWORD (лексере), поэтому проверка в statement()
//     смотрит и на KEYWORD, и на IDENT.
//   • Остальное без изменений.

const BARE_STRING_WORDS = new Set([
  "before", "after", "inside", "ignore", "rows", "cols", "az", "za", "all",
  "bar", "line", "pie", "hist", "scatter", "box",
]);

const DIRECTION_WORDS = new Set([
  "vertical", "horizontal",
]);

const FLAG_OPTIONS = new Set([
  "plotly", "static",
]);

const VALUE_OPTIONS = new Set([
  "coef", "only", "approx", "percent", "skip",
  "title", "xlabel", "ylabel", "color", "colors", "save", "bins",
]);

class Parser {
  constructor(tokens) { this.t = tokens; this.i = 0; }

  peek() { return this.t[this.i]; }
  peekAt(off) { return this.t[this.i + off] || { kind: "EOF", value: null, line: 0 }; }

  eat(kind, value) {
    const tok = this.t[this.i];
    if (kind && tok.kind !== kind) {
      throw new ScriptArError("EXPECTED_TOKEN", { expected: kind, got: `${tok.kind}(${tok.value})` }, tok.line);
    }
    if (value !== undefined && tok.value !== value) {
      throw new ScriptArError("EXPECTED_TOKEN", { expected: value, got: tok.value }, tok.line);
    }
    this.i++;
    return tok;
  }

  match(kind, value) {
    const tok = this.peek();
    if (kind && tok.kind !== kind) return false;
    if (value !== undefined && tok.value !== value) return false;
    this.i++;
    return true;
  }

  isKeyword(v) {
    const tok = this.peek();
    return tok.kind === "KEYWORD" && tok.value === v;
  }

  isIdentOrKeyword(v) {
    const tok = this.peek();
    return (tok.kind === "IDENT" || tok.kind === "KEYWORD") && tok.value === v;
  }

  // === column "X" / column N / column all ===
  parseColumnRef() {
    this.eat(); // "column"
    const t = this.peek();
    if (t.kind === "NUMBER") { this.i++; return { type: "ColRef", spec: Num(t.value) }; }
    if (t.kind === "STRING") { this.i++; return { type: "ColRef", spec: Str(t.value) }; }
    if ((t.kind === "KEYWORD" || t.kind === "IDENT") && t.value === "all") {
      this.i++;
      return { type: "ColRef", spec: { type: "All" } };
    }
    throw new ScriptArError("UNEXPECTED_TOKEN", { got: `${t.kind}(${t.value})` }, t.line);
  }

  program() {
    const stmts = [];
    while (this.peek().kind !== "EOF") {
      stmts.push(this.statement());
      this.match("OP", ";");
    }
    return stmts;
  }

  statement() {
    const tok = this.peek();
    if (tok.kind === "KEYWORD" && tok.value === "if") return this.ifStatement();
    if (tok.kind === "KEYWORD" && tok.value === "while") return this.whileStatement();
    if (tok.kind === "KEYWORD" && tok.value === "for") return this.forStatement();
    if (tok.kind === "KEYWORD" && tok.value === "break") { this.eat(); return Break(); }

    if (tok.kind === "KEYWORD" && (tok.value === "print" || tok.value === "println")) {
      const isLn = tok.value === "println";
      this.eat();
      this.eat("OP", "(");
      const args = [];
      if (!this.match("OP", ")")) {
        args.push(this.expr());
        while (this.match("OP", ",")) args.push(this.expr());
        this.eat("OP", ")");
      }
      return Print(args, isLn);
    }

    // === FORM === form.NAME("title") { ... }
    // FIX: form — KEYWORD, поэтому проверяем и KEYWORD, и IDENT.
    if ((tok.kind === "KEYWORD" || tok.kind === "IDENT") && tok.value === "form"
        && this.peekAt(1).kind === "OP" && this.peekAt(1).value === "."
        && this.peekAt(2).kind === "IDENT"
        && this.peekAt(3).kind === "OP" && this.peekAt(3).value === "(") {
      return this.formDeclaration();
    }

    if (tok.kind === "IDENT") {
      const name = this.eat().value;
      if (this.match("OP", "[")) {
        const first = this.indexBoundary();

        if (first && first.type === "ColRef") {
          this.eat("OP", "]");
          this.eat("OP", "=");
          const value = this.expr();
          return AssignIndex(name, [Range(null, null), first.spec], value);
        }

        if (!this.match("OP", ",")) {
          const t = this.peek();
          throw new ScriptArError("INDEX_TWO_REQUIRED", { name }, t.line);
        }
        const second = this.indexBoundary();
        this.eat("OP", "]");
        this.eat("OP", "=");
        const value = this.expr();

        const secondNorm = (second && second.type === "ColRef") ? second.spec : second;
        return AssignIndex(name, [first, secondNorm], value);
      }

      if (this.match("OP", "=")) {
        return Assign(name, this.expr());
      }
      this.i -= 1;
    }

    const e = this.expr();
    return ExprStmt(e);
  }

  // ============================================================
  // === FORM ===  form.NAME("title") { ... }
  // ============================================================
  formDeclaration() {
    this.eat(); // form (KEYWORD или IDENT)
    this.eat("OP", ".");
    const nameVar = this.eat("IDENT").value;
    this.eat("OP", "(");
    const titleExpr = this.expr();
    this.eat("OP", ")");
    const body = this.formBody();
    return FormDecl(nameVar, titleExpr, body);
  }

  formBody() {
    this.eat("OP", "{");
    const body = [];
    while (!(this.peek().kind === "OP" && this.peek().value === "}")) {
      if (this.peek().kind === "EOF") {
        throw new ScriptArError("UNEXPECTED_EOF", {}, this.peek().line);
      }
      body.push(this.formItem());
    }
    this.eat("OP", "}");
    return body;
  }

  formItem() {
    const tok = this.peek();

    // Виджет: IDENT ( args ) [ { block } ]
    // edit / memo / button / close — всё это KEYWORD в лексере,
    // поэтому принимаем и KEYWORD, и IDENT.
    if ((tok.kind === "IDENT" || tok.kind === "KEYWORD")
        && this.peekAt(1).kind === "OP"
        && this.peekAt(1).value === "(") {
      const fn = this.eat().value;
      this.eat("OP", "(");
      const args = [];
      if (!this.match("OP", ")")) {
        args.push(this.funcArg());
        while (this.match("OP", ",")) args.push(this.funcArg());
        this.eat("OP", ")");
      }
      let handler = null;
      if (this.peek().kind === "OP" && this.peek().value === "{") {
        handler = this.block();
      }
      return WidgetCall(fn, args, handler);
    }

    return this.statement();
  }

  ifStatement() {
    this.eat("KEYWORD", "if");
    const cond = this.expr();
    if (this.isKeyword("then")) this.eat();
    const thenBody = this.bodyOrStatement();
    let elseBody = null;
    if (this.isKeyword("else")) {
      this.eat();
      if (this.isKeyword("if")) {
        elseBody = [this.ifStatement()];
      } else {
        elseBody = this.bodyOrStatement();
      }
    }
    return If(cond, thenBody, elseBody);
  }

  whileStatement() {
    this.eat("KEYWORD", "while");
    const cond = this.expr();
    if (this.isKeyword("do")) this.eat();
    const body = this.bodyOrStatement();
    return While(cond, body);
  }

  forStatement() {
    this.eat("KEYWORD", "for");
    const varTok = this.eat("IDENT");
    const varName = varTok.value;
    this.eat("OP", "=");
    const from = this.expr();
    if (!this.isKeyword("to")) throw new ScriptArError("FOR_MISSING_TO", {}, this.peek().line);
    this.eat("KEYWORD", "to");
    const to = this.expr();
    let step = null;
    if (this.isKeyword("step")) { this.eat(); step = this.expr(); }
    if (this.isKeyword("do")) this.eat();
    const body = this.bodyOrStatement();
    return For(varName, from, to, step, body);
  }

  bodyOrStatement() {
    if (this.peek().kind === "OP" && this.peek().value === "{") return this.block();
    const stmt = this.statement();
    return stmt ? [stmt] : [];
  }

  block() {
    this.eat("OP", "{");
    const body = [];
    while (!(this.peek().kind === "OP" && this.peek().value === "}")) {
      if (this.peek().kind === "EOF") throw new ScriptArError("UNEXPECTED_EOF", {}, this.peek().line);
      body.push(this.statement());
    }
    this.eat("OP", "}");
    return body;
  }

  expr() { return this.orExpr(); }

  orExpr() {
    let left = this.andExpr();
    while (this.isKeyword("or")) { this.eat(); left = BinOp("or", left, this.andExpr()); }
    return left;
  }

  andExpr() {
    let left = this.notExpr();
    while (this.isKeyword("and")) { this.eat(); left = BinOp("and", left, this.notExpr()); }
    return left;
  }

  notExpr() {
    if (this.isKeyword("not")) { this.eat(); return UnOp("not", this.notExpr()); }
    return this.comparison();
  }

  comparison() {
    let left = this.power();
    while (true) {
      const tok = this.peek();
      if (tok.kind !== "OP") break;
      const op = tok.value;
      if (!["==", "!=", "<", ">", "<=", ">="].includes(op)) break;
      this.eat();
      left = BinOp(op, left, this.power());
    }
    return left;
  }

  power() {
    let left = this.additive();
    while (true) {
      const tok = this.peek();
      if (tok.kind === "OP" && (tok.value === "**" || tok.value === "^")) {
        this.eat();
        const right = this.power();
        left = BinOp("**", left, right);
        continue;
      }
      break;
    }
    return left;
  }

  additive() {
    let left = this.multiplicative();
    while (this.peek().kind === "OP" &&
           (this.peek().value === "+" || this.peek().value === "-" || this.peek().value === "&")) {
      const op = this.eat().value;
      left = BinOp(op, left, this.multiplicative());
    }
    return left;
  }

  multiplicative() {
    let left = this.unary();
    while (this.peek().kind === "OP" && (this.peek().value === "*" || this.peek().value === "/" || this.peek().value === "%")) {
      const op = this.eat().value;
      left = BinOp(op, left, this.unary());
    }
    return left;
  }

  unary() {
    if (this.match("OP", "-")) return UnOp("-", this.unary());
    return this.primary();
  }

  primary() {
    const tok = this.peek();

    if ((tok.kind === "IDENT" || tok.kind === "KEYWORD") &&
        String(tok.value).toLowerCase() === "column") {
      const nxt = this.peekAt(1);
      if (nxt.kind === "NUMBER" || nxt.kind === "STRING" ||
          ((nxt.kind === "KEYWORD" || nxt.kind === "IDENT") && nxt.value === "all")) {
        return this.parseColumnRef();
      }
    }

    if (tok.kind === "NUMBER") { this.eat(); return Num(tok.value); }
    if (tok.kind === "STRING") { this.eat(); return Str(tok.value); }
    if (tok.kind === "OP" && tok.value === "[") return this.matrixLiteral();
    if (tok.kind === "OP" && tok.value === "(") { this.eat(); const e = this.expr(); this.eat("OP", ")"); return e; }

    if ((tok.kind === "IDENT" || tok.kind === "KEYWORD") && (tok.value === "true" || tok.value === "false")) {
      this.i++;
      return { type: "Bool", v: tok.value === "true" };
    }

    if ((tok.kind === "IDENT" || tok.kind === "KEYWORD") &&
        DIRECTION_WORDS.has(String(tok.value).toLowerCase())) {
      this.i++;
      return Str(String(tok.value).toLowerCase());
    }

    if (tok.kind === "IDENT" && tok.value.toLowerCase() === "case" && this.peekAt(1).kind === "OP" && this.peekAt(1).value === "(") {
      this.eat();
      return this.parseCase();
    }

    if (tok.kind === "IDENT" && tok.value.toLowerCase() === "join" && this.peekAt(1).kind === "OP" && this.peekAt(1).value === "(") {
      this.eat();
      return this.parseJoin();
    }

    if (tok.kind === "IDENT" && tok.value.toLowerCase() === "groupby" && this.peekAt(1).kind === "OP" && this.peekAt(1).value === "(") {
      this.eat();
      return this.parseGroupby();
    }

    // === FORM === close(name1) — специальная обработка:
    // close теперь KEYWORD; принимаем и KEYWORD, и IDENT.
    if ((tok.kind === "IDENT" || tok.kind === "KEYWORD") &&
        String(tok.value).toLowerCase() === "close" &&
        this.peekAt(1).kind === "OP" && this.peekAt(1).value === "(") {
      this.eat(); // close
      this.eat("OP", "(");
      const nameTok = this.eat("IDENT"); // имя формы (или переменная)
      this.eat("OP", ")");
      return Call("close", [Str(nameTok.value)]);
    }

    // Обычный вызов функции: IDENT или KEYWORD (edit/memo/button/close и т.п.)
    if ((tok.kind === "IDENT" || tok.kind === "KEYWORD")
        && this.peekAt(1).kind === "OP" && this.peekAt(1).value === "(") {
      const fn = this.eat().value;
      this.eat("OP", "(");
      const args = [];
      if (!this.match("OP", ")")) {
        const pushArg = (a) => {
          if (a && a.type === "OptPair") {
            args.push(Str(a.key));
            args.push(a.value);
          } else {
            args.push(a);
          }
        };
        pushArg(this.funcArg());
        while (this.match("OP", ",")) pushArg(this.funcArg());
        this.eat("OP", ")");
      }
      return Call(fn, args);
    }

    if (tok.kind === "IDENT") {
      const lower = tok.value.toLowerCase();
      if (BARE_STRING_WORDS.has(lower)) { this.eat(); return Str(lower); }

      const name = this.eat().value;
      if (this.match("OP", "[")) {
        const first = this.indexBoundary();

        if (first && first.type === "ColRef") {
          this.eat("OP", "]");
          return Index(name, [Range(null, null), first.spec]);
        }

        if (!this.match("OP", ",")) {
          const t = this.peek();
          throw new ScriptArError("INDEX_TWO_REQUIRED", { name }, t.line);
        }
        const second = this.indexBoundary();
        this.eat("OP", "]");

        const secondNorm = (second && second.type === "ColRef") ? second.spec : second;
        return Index(name, [first, secondNorm]);
      }
      return Var(name);
    }

    if (tok.kind === "KEYWORD") {
      if (tok.value === "end") { this.eat(); return Var("end"); }
      if (tok.value === "all") { this.eat(); return Str("all"); }
      if (tok.value === "az" || tok.value === "za") { this.eat(); return Str(tok.value); }
      if (tok.value === "none") { this.eat(); return Num(null); }
      if (tok.value === "last") {
        this.eat();
        if (this.peek().kind === "NUMBER") {
          const n = this.eat("NUMBER").value;
          return LastN(n);
        }
        return Str("last");
      }
      const lower = String(tok.value).toLowerCase();
      if (BARE_STRING_WORDS.has(lower)) { this.eat(); return Str(lower); }
    }

    throw new ScriptArError("UNEXPECTED_TOKEN", { got: `${tok.kind}(${tok.value})` }, tok.line);
  }

  funcArg() {
    const tok = this.peek();

    if (this.isIdentOrKeyword("by")) {
      const next = this.peekAt(1);
      if (!(next.kind === "OP" && next.value === "(")) {
        this.i++;
        const slice = this.expr();
        return { type: "By", slices: [slice] };
      }
    }
    if (this.isIdentOrKeyword("order")) {
      const next = this.peekAt(1);
      if (!(next.kind === "OP" && next.value === "(")) {
        this.i++;
        const slice = this.expr();
        return { type: "Order", expr: slice };
      }
    }
    if (this.isIdentOrKeyword("agg")) {
      this.i++;
      const items = [this.expr()];
      while (true) {
        const savePos = this.i;
        if (!this.match("OP", ",")) break;
        const nxt = this.peek();
        if (!nxt) { this.i = savePos; break; }
        if (nxt.kind === "IDENT" || nxt.kind === "KEYWORD") {
          const nl = nxt.value.toLowerCase();
          if (nl === "having" || nl === "names") { this.i = savePos; break; }
        }
        items.push(this.expr());
      }
      return { type: "Agg", items };
    }
    if (this.isIdentOrKeyword("having")) {
      this.i++;
      const aggExpr = this.expr();
      return { type: "Having", expr: aggExpr };
    }
    if (this.isIdentOrKeyword("names")) {
      this.i++;
      const items = [this.expr()];
      while (true) {
        const savePos = this.i;
        if (!this.match("OP", ",")) break;
        const nxt = this.peek();
        if (!nxt) { this.i = savePos; break; }
        if (nxt.kind === "OP" && nxt.value === ")") { this.i = savePos; break; }
        items.push(this.expr());
      }
      return { type: "Names", items };
    }

    if ((tok.kind === "IDENT" || tok.kind === "KEYWORD") && String(tok.value).toLowerCase() === "colors") {
      const nxt = this.peekAt(1);
      if (nxt.kind === "OP" && nxt.value === "[") {
        this.i++;
        const value = this.expr();
        return { type: "OptPair", key: "colors", value };
      }
    }

    if ((tok.kind === "IDENT" || tok.kind === "KEYWORD") && FLAG_OPTIONS.has(String(tok.value).toLowerCase())) {
      const key = String(tok.value).toLowerCase();
      const nxt = this.peekAt(1);
      if (nxt.kind === "OP" && (nxt.value === "," || nxt.value === ")")) {
        this.i++;
        return Str(key);
      }
    }
    if ((tok.kind === "IDENT" || tok.kind === "KEYWORD") && VALUE_OPTIONS.has(String(tok.value).toLowerCase())) {
      const key = String(tok.value).toLowerCase();
      this.i++;
      const value = this.funcArg();
      return { type: "OptPair", key, value };
    }

    if (tok.kind === "OP" && tok.value === "%") {
      this.i++;
      return Str("%");
    }
    if ((tok.kind === "IDENT" || tok.kind === "KEYWORD")) {
      const lower = String(tok.value).toLowerCase();
      if (BARE_STRING_WORDS.has(lower)) { this.i++; return Str(lower); }
      if (DIRECTION_WORDS.has(lower)) { this.i++; return Str(lower); }
    }
    if (tok.kind === "KEYWORD" || tok.kind === "IDENT") {
      const lower = String(tok.value).toLowerCase();
      if (lower === "last") {
        this.i++;
        if (this.peek().kind === "NUMBER") { const n = this.eat("NUMBER").value; return LastN(n); }
        return Str("last");
      }
      if (lower === "az" || lower === "za") { this.i++; return Str(lower); }
      if (lower === "all") { this.i++; return Str("all"); }
      if (lower === "none") { this.i++; return Num(null); }
      if (lower === "end") { this.i++; return Var("end"); }
    }
    return this.expr();
  }

  parseCase() {
    this.eat("OP", "(");
    const data = this.expr();
    if (!this.match("OP", ",")) throw new ScriptArError("CASE_BAD_SYNTAX", {}, this.peek().line);
    const whens = [];
    let elseExpr = null;
    let seenElse = false;
    while (!(this.peek().kind === "OP" && this.peek().value === ")")) {
      if (this.isIdentOrKeyword("when") || this.isIdentOrKeyword("then")) {
        if (seenElse) throw new ScriptArError("CASE_BAD_ELSE", {}, this.peek().line);
        this.i++;
        const opTok = this.peek();
        if (!(opTok.kind === "OP" && ["<", ">", "<=", ">=", "==", "!="].includes(opTok.value))) {
          throw new ScriptArError("CASE_BAD_SYNTAX", { got: opTok.value }, opTok.line);
        }
        this.i++;
        const op = opTok.value;
        const val = this.expr();
        if (!this.isIdentOrKeyword("then")) throw new ScriptArError("EXPECTED_TOKEN", { expected: "then", got: this.peek().value }, this.peek().line);
        this.i++;
        const res = this.expr();
        whens.push({ op, val, res });
      } else if (this.isIdentOrKeyword("else")) {
        if (seenElse) throw new ScriptArError("CASE_BAD_ELSE", {}, this.peek().line);
        this.i++;
        elseExpr = this.expr();
        seenElse = true;
      } else {
        const tok = this.peek();
        throw new ScriptArError("CASE_BAD_SYNTAX", { got: `${tok.kind}(${tok.value})` }, tok.line);
      }
      if (this.peek().kind === "OP" && this.peek().value === ",") this.i++;
    }
    if (!whens.length) throw new ScriptArError("CASE_NO_WHEN", {}, this.peek().line);
    this.eat("OP", ")");
    return { type: "Case", data, whens, elseExpr };
  }

  parseJoin() {
    this.eat("OP", "(");
    const left = this.expr();
    this.eat("OP", ",");
    const right = this.expr();
    this.eat("OP", ",");
    if (!this.isIdentOrKeyword("on")) throw new ScriptArError("EXPECTED_TOKEN", { expected: "on", got: this.peek().value }, this.peek().line);
    this.i++;
    const onKeys = [];
    if (this.peek().kind === "OP" && this.peek().value === "[") {
      this.eat("OP", "[");
      while (true) { onKeys.push(this.parseOnKey()); if (!this.match("OP", ",")) break; }
      this.eat("OP", "]");
    } else {
      onKeys.push(this.parseOnKey());
    }
    let how = "left";
    let suffixes = null;
    while (this.match("OP", ",")) {
      if (this.isIdentOrKeyword("how")) {
        this.i++;
        const hv = this.expr();
        const hStr = String(hv.v ?? hv.value ?? "left").toLowerCase();
        if (!["left", "inner", "right", "outer"].includes(hStr)) throw new ScriptArError("JOIN_BAD_HOW", { got: hStr }, this.peek().line);
        how = hStr;
      } else if (this.isIdentOrKeyword("suffixes")) {
        this.i++;
        if (!(this.peek().kind === "OP" && this.peek().value === "[")) throw new ScriptArError("JOIN_BAD_SUFFIXES", {}, this.peek().line);
        this.eat("OP", "[");
        const s1 = this.expr();
        this.eat("OP", ",");
        const s2 = this.expr();
        this.eat("OP", "]");
        suffixes = [String(s1.v ?? s1.value ?? "_1"), String(s2.v ?? s2.value ?? "_2")];
      } else { this.i -= 1; break; }
    }
    this.eat("OP", ")");
    const joinKeys = { type: "JoinKeys", keys: onKeys };
    const howNode = { type: "Str", v: how };
    const suffixesNode = suffixes ? { type: "Suffixes", values: suffixes } : null;
    const args = [left, right, joinKeys, howNode];
    if (suffixesNode) args.push(suffixesNode);
    return Call("join", args);
  }

  parseOnKey() {
    const left = this.expr();
    const leftName = left.v ?? left.value ?? String(left);
    if (this.peek().kind === "OP" && this.peek().value === "==") {
      this.i++;
      const right = this.expr();
      const rightName = right.v ?? right.value ?? String(right);
      return { left: leftName, right: rightName };
    }
    return { left: leftName, right: leftName };
  }

  parseGroupby() {
    this.eat("OP", "(");
    if (!this.isIdentOrKeyword("by")) throw new ScriptArError("GROUPBY_NEED_BY", {}, this.peek().line);
    this.i++;
    const bySlices = [this.expr()];
    while (true) {
      const savePos = this.i;
      if (!this.match("OP", ",")) break;
      const nxt = this.peek();
      if (!nxt) { this.i = savePos; break; }
      if (nxt.kind === "IDENT" || nxt.kind === "KEYWORD") {
        const nl = nxt.value.toLowerCase();
        if (nl === "agg" || nl === "having" || nl === "names") { this.i = savePos; break; }
      }
      bySlices.push(this.expr());
    }
    const byNode = { type: "By", slices: bySlices };
    if (!this.match("OP", ",")) throw new ScriptArError("GROUPBY_NEED_AGG", {}, this.peek().line);
    if (!this.isIdentOrKeyword("agg")) throw new ScriptArError("GROUPBY_NEED_AGG", {}, this.peek().line);
    this.i++;
    const aggItems = [this.expr()];
    while (true) {
      const savePos = this.i;
      if (!this.match("OP", ",")) break;
      const nxt = this.peek();
      if (!nxt) { this.i = savePos; break; }
      if (nxt.kind === "IDENT" || nxt.kind === "KEYWORD") {
        const nl = nxt.value.toLowerCase();
        if (nl === "having" || nl === "names") { this.i = savePos; break; }
      }
      aggItems.push(this.expr());
    }
    const aggNode = { type: "Agg", items: aggItems };
    let havingNode = null;
    let namesNode = null;
    while (this.match("OP", ",")) {
      if (this.isIdentOrKeyword("having")) { this.i++; havingNode = { type: "Having", expr: this.expr() }; continue; }
      if (this.isIdentOrKeyword("names")) {
        this.i++;
        const items = [this.expr()];
        while (this.match("OP", ",")) {
          if (this.peek().kind === "OP" && this.peek().value === ")") break;
          items.push(this.expr());
        }
        namesNode = { type: "Names", items };
        continue;
      }
      this.i -= 1;
      break;
    }
    this.eat("OP", ")");
    const args = [byNode, aggNode];
    if (havingNode) args.push(havingNode);
    if (namesNode) args.push(namesNode);
    return Call("groupby", args);
  }

  indexBoundary() {
    if ((this.peek().kind === "IDENT" || this.peek().kind === "KEYWORD") &&
        String(this.peek().value).toLowerCase() === "column") {
      const nxt = this.peekAt(1);
      if (nxt.kind === "NUMBER" || nxt.kind === "STRING" ||
          ((nxt.kind === "KEYWORD" || nxt.kind === "IDENT") && nxt.value === "all")) {
        return this.parseColumnRef();
      }
    }

    if (this.peek().kind === "OP" && this.peek().value === ":") {
      this.eat();
      if (this.indexEndsHere()) return Range(null, null);
      const end = this.expr();
      return Range(null, end);
    }
    if (this.isIdentOrKeyword("all")) { this.eat(); return Str("all"); }
    if (this.isIdentOrKeyword("last")) { this.eat(); const n = this.eat("NUMBER").value; return LastN(n); }
    const left = this.expr();
    if (this.peek().kind === "OP" && this.peek().value === ":") {
      this.eat();
      if (this.indexEndsHere()) return Range(left, null);
      const end = this.expr();
      return Range(left, end);
    }
    return left;
  }

  indexEndsHere() {
    const k = this.peek().kind;
    const v = this.peek().value;
    return (k === "OP" && (v === "," || v === "]"));
  }

  matrixLiteral() {
    this.eat("OP", "[");
    const rows = [];
    if (this.match("OP", "]")) return MatrixLit([]);
    let row = [this.expr()];
    while (true) {
      if (this.match("OP", ",")) row.push(this.expr());
      else if (this.match("OP", ";")) { rows.push(row); row = [this.expr()]; }
      else if (this.match("OP", "]")) { rows.push(row); return MatrixLit(rows); }
      else { const tok = this.peek(); throw new ScriptArError("MATRIX_EXPECTED_SEP", {}, tok.line); }
    }
  }
}