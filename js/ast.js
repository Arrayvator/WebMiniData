// ast.js — узлы AST

const Num       = v => ({ type: "Num", v });
const Str       = v => ({ type: "Str", v });
const Var       = name => ({ type: "Var", name });
const Index     = (name, indices) => ({ type: "Index", name, indices });
const MatrixLit = rows => ({ type: "MatrixLit", rows });
const Call      = (fn, args) => ({ type: "Call", fn, args });
const BinOp     = (op, l, r) => ({ type: "BinOp", op, l, r });
const UnOp      = (op, e) => ({ type: "UnOp", op, e });
const Assign    = (name, e) => ({ type: "Assign", name, e });

// Print(args, isLn):
//   isLn = false → print(...)   — склейка через пробел
//   isLn = true  → println(...) — каждый аргумент поэлементно, с \n
const Print     = (args, isLn) => ({ type: "Print", args, isLn: !!isLn });

const AssignIndex = (name, indices, value) =>
  ({ type: "AssignIndex", name, indices, value });

const ExprStmt  = e => ({ type: "ExprStmt", e });

const Range     = (start, end) => ({ type: "Range", start, end });
const LastN     = n => ({ type: "LastN", n });

// ============================================================
// УСЛОВИЯ И ЦИКЛЫ
// ============================================================
const If    = (cond, thenBody, elseBody) =>
  ({ type: "If", cond, thenBody, elseBody: elseBody || null });
const While = (cond, body) => ({ type: "While", cond, body });
const For   = (varName, from, to, step, body) =>
  ({ type: "For", varName, from, to, step, body });
const Break = () => ({ type: "Break" });

// ============================================================
// === FORM ===  Формы (UI-виджеты)
// ============================================================

// form.NAME("title") { ... }
//   nameVar   — имя переменной, куда попадёт имя формы ("name1")
//   titleExpr — AST-выражение заголовка (обычно Str)
//   body      — массив WidgetCall
const FormDecl = (nameVar, titleExpr, body) =>
  ({ type: "FormDecl", nameVar, titleExpr, body });

// Виджет внутри тела формы:
//   edit("label", a)         → WidgetCall("edit", [Str, Var], null)
//   button("Run") { ... }    → WidgetCall("button", [Str], [stmts...])
const WidgetCall = (fn, args, body) =>
  ({ type: "WidgetCall", fn, args, body: body || null });