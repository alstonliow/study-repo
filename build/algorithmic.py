"""Pseudocode as lines (meta/SPEC.md §18.3).

Turns an algorithm block (LaTeX `algorithm` + `algorithmic`, the syntax that
pseudocode.js typesets on the website) into the lines an animation shows:
caption, then one entry per line with its number, depth and typed parts.
Keywords, numbering and indentation follow pseudocode.js with the site's
options (line numbers, Input/Output unnumbered, comments after " ▷ ").

    {"caption": [parts], "lines": [{"n": 1 | null, "depth": 0, "parts": [[kind, text], ...], "text": "..."}]}

Part kinds: kw (keyword), text, math (TeX source, typeset by MathJax), fn
(procedure name, small caps), bold, comment. `text` is the line as plain text
with maths as TeX source; scenes find lines by a substring of it.
"""
from __future__ import annotations

import re

Part = list[str]          # [kind, text]

# line commands: (opening words, closing words, number of brace arguments, depth change before, after)
BLOCK = {
    "WHILE": ("while", "do", 1, 0, 1), "FOR": ("for", "do", 1, 0, 1), "FORALL": ("for all", "do", 1, 0, 1),
    "IF": ("if", "then", 1, 0, 1), "ELSIF": ("else if", "then", 1, -1, 1), "ELSE": ("else", "", 0, -1, 1),
    "REPEAT": ("repeat", "", 0, 0, 1), "UNTIL": ("until", "", 1, -1, 0), "LOOP": ("loop", "", 0, 0, 1),
    "ENDWHILE": ("end while", "", 0, -1, 0), "ENDFOR": ("end for", "", 0, -1, 0), "ENDIF": ("end if", "", 0, -1, 0),
    "ENDLOOP": ("end loop", "", 0, -1, 0), "ENDFUNCTION": ("end function", "", 0, -1, 0),
    "ENDPROCEDURE": ("end procedure", "", 0, -1, 0),
}
CALLABLE = {"FUNCTION": "function", "PROCEDURE": "procedure"}
STATEMENT = {"STATE": "", "RETURN": "return", "PRINT": "print"}
IO = {"INPUT": "Input:", "OUTPUT": "Output:", "REQUIRE": "Require:", "ENSURE": "Ensure:"}
INLINE_KW = {"TO": "to", "AND": "and", "OR": "or", "NOT": "not", "TRUE": "true", "FALSE": "false", "NULL": "null"}
SPACES = {"quad": "  ", "qquad": "    ", ",": " ", " ": " "}
LINE_CMD = re.compile(r"\\(" + "|".join(sorted({*BLOCK, *CALLABLE, *STATEMENT, *IO}, key=len, reverse=True)) + r")(?![A-Za-z])")


class Unsupported(ValueError):
    pass


def group(s: str, i: int) -> tuple[str, int]:
    """The balanced {...} group starting at s[i] (after spaces): contents, index after it."""
    while i < len(s) and s[i] in " \t\n":
        i += 1
    if i >= len(s) or s[i] != "{":
        raise Unsupported(f"expected {{ at: {s[i:i + 30]!r}")
    depth = 0
    for j in range(i, len(s)):
        if s[j] == "\\":
            continue
        if s[j] == "{" and s[j - 1] != "\\":
            depth += 1
        elif s[j] == "}" and s[j - 1] != "\\":
            depth -= 1
            if depth == 0:
                return s[i + 1:j], j + 1
    raise Unsupported(f"unbalanced braces: {s[i:i + 30]!r}")


def add(parts: list[Part], kind: str, text: str) -> None:
    if not text:
        return
    if parts and parts[-1][0] == kind and kind != "math":
        parts[-1][1] += text
    else:
        parts.append([kind, text])


def inline(s: str, kind: str = "text") -> list[Part]:
    """Text with $maths$ and inline commands to parts; `kind` is the kind of plain text."""
    parts: list[Part] = []
    i = 0
    while i < len(s):
        c = s[i]
        if c == "$":
            j = s.find("$", i + 1)
            if j < 0:
                raise Unsupported(f"unclosed $ in {s!r}")
            parts.append(["math", s[i + 1:j].strip()])
            i = j + 1
        elif c == "\\":
            m = re.match(r"\\([A-Za-z]+|.)", s[i:])
            assert m
            cmd, i = m.group(1), i + m.end()
            if cmd in INLINE_KW:
                add(parts, "kw", INLINE_KW[cmd])
            elif cmd in SPACES:
                add(parts, kind, SPACES[cmd])
            elif cmd in ("textbf", "textsc", "textit", "emph", "text"):
                body, i = group(s, i)
                sub = {"textbf": "bold", "textsc": "fn"}.get(cmd, kind)
                parts += [[sub if k == "text" else k, t] for k, t in inline(body, kind)]
            elif cmd == "CALL":
                name, i = group(s, i)
                args, i = group(s, i)
                add(parts, "fn", name)
                add(parts, kind, "(")
                parts += inline(args, kind)
                add(parts, kind, ")")
            elif cmd == "COMMENT":
                body, i = group(s, i)
                if parts and parts[-1][0] != "math":
                    parts[-1][1] = parts[-1][1].rstrip()
                add(parts, "comment", "  ▷ ")
                parts += inline(body, "comment")
            elif cmd in ("{", "}", "_", "&", "%", "#"):
                add(parts, kind, cmd)
            else:
                raise Unsupported(f"\\{cmd} outside maths")
        elif c in "{}":
            i += 1
        else:
            j = i
            while j < len(s) and s[j] not in "$\\{}":
                j += 1
            add(parts, kind, re.sub(r"\s+", " ", s[i:j]))
            i = j
    # merge adjacent parts of one kind, trim the ends
    out: list[Part] = []
    for k, t in parts:
        add(out, k, t)
    if out and out[0][0] != "math":
        out[0][1] = out[0][1].lstrip()
    if out and out[-1][0] != "math":
        out[-1][1] = out[-1][1].rstrip()
    return [p for p in out if p[1]]


def plain(parts: list[Part]) -> str:
    return "".join(f"${t}$" if k == "math" else t for k, t in parts)


def typeset(source: str) -> dict:
    """An algorithm block to {caption, lines} (see the module docstring)."""
    cap = ""
    k = source.find("\\caption")
    if k >= 0:
        cap, _ = group(source, k + len("\\caption"))
    m = re.search(r"\\begin\{algorithmic\}(\[[^\]]*\])?(.*?)\\end\{algorithmic\}", source, re.S)
    if not m:
        raise Unsupported("no algorithmic environment")
    body = re.sub(r"(?<!\\)%[^\n]*", "", m.group(2))
    starts = list(LINE_CMD.finditer(body))
    if body[:starts[0].start() if starts else len(body)].strip():
        raise Unsupported(f"text before the first line command: {body.strip()[:40]!r}")
    lines, depth, n = [], 0, 0
    for a, b in zip(starts, starts[1:] + [None]):
        cmd = a.group(1)
        rest = body[a.end():b.start() if b else len(body)]
        parts: list[Part] = []
        numbered = True
        if cmd in IO:
            numbered = False
            add(parts, "kw", IO[cmd] + " ")
            parts += inline(rest)
        elif cmd in STATEMENT:
            if STATEMENT[cmd]:
                add(parts, "kw", STATEMENT[cmd] + " ")
            parts += inline(rest)
        elif cmd in CALLABLE:
            name, i = group(rest, 0)
            args, i = group(rest, i)
            add(parts, "kw", CALLABLE[cmd] + " ")
            add(parts, "fn", name)
            add(parts, "text", "(")
            parts += inline(args)
            add(parts, "text", ")")
            parts += inline(rest[i:])
        else:
            words, close, nargs, before, after = BLOCK[cmd]
            depth += before
            add(parts, "kw", words)
            i = 0
            if nargs:
                cond, i = group(rest, 0)
                add(parts, "text", " ")
                parts += inline(cond)
            if close:
                add(parts, "text", " ")
                add(parts, "kw", close)
            tail = inline(rest[i:])
            if tail:
                add(parts, "text", " ")
                parts += tail
        if depth < 0:
            raise Unsupported(f"\\{cmd} closes a block that was not opened")
        parts = [p for p in parts if p[1]]
        if parts and parts[-1][0] != "math":
            parts[-1][1] = parts[-1][1].rstrip()
        if numbered:
            n += 1
        lines.append({"n": n if numbered else None, "depth": depth, "parts": parts, "text": plain(parts)})
        if cmd in CALLABLE:
            depth += 1
        elif cmd in BLOCK:
            depth += BLOCK[cmd][4]
    return {"caption": inline(cap.strip()), "lines": lines}


def line(lines: list[dict], match: str) -> int:
    """Index of the one line whose text contains `match` (the rule scenes use)."""
    hits = [i for i, ln in enumerate(lines) if match in ln["text"]]
    if len(hits) != 1:
        raise Unsupported(f"{match!r} matches {len(hits)} lines")
    return hits[0]
