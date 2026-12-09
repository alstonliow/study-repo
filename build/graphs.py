"""Prerequisite graphs as plain SVG (no external libraries).

Layered layout, top to bottom (or left to right): a note sits one layer after
its furthest prerequisite; the order inside a column is improved by a few barycentre sweeps.
Nodes are links with data-item="<note id>", so site/_assets/progress.html can colour
them by progress state. Used by make_site.py (branch pages, the global map and
chapter summaries).
"""

from __future__ import annotations

import html
import textwrap

NODE_W, NODE_H = 172, 46
COL_GAP, ROW_GAP = 64, 16
PAD = 12


def layout(nodes: list[str], edges: list[tuple[str, str]]) -> dict[str, tuple[int, int]]:
    """(column, row) for every node. edges are (prerequisite, dependent)."""
    preds = {n: [a for a, b in edges if b == n] for n in nodes}
    col: dict[str, int] = {}

    def depth(n: str, stack=()) -> int:
        if n in col:
            return col[n]
        if n in stack:                      # a cycle (check.py reports it); break it here
            return 0
        col[n] = 1 + max((depth(p, stack + (n,)) for p in preds[n]), default=-1)
        return col[n]

    for n in nodes:
        depth(n)
    columns: dict[int, list[str]] = {}
    for n in nodes:                         # keep the given (topic) order as the start
        columns.setdefault(col[n], []).append(n)
    row = {n: k for c in columns.values() for k, n in enumerate(c)}
    succs = {n: [b for a, b in edges if a == n] for n in nodes}
    for sweep in range(6):                  # barycentre ordering, alternating direction
        order = sorted(columns) if sweep % 2 == 0 else sorted(columns, reverse=True)
        for c in order:
            nbrs = preds if sweep % 2 == 0 else succs
            def key(n):
                ns = [row[m] for m in nbrs[n] if m in row]
                return (sum(ns) / len(ns)) if ns else row[n]
            columns[c].sort(key=key)
            for k, n in enumerate(columns[c]):
                row[n] = k
    return {n: (col[n], row[n]) for n in nodes}


def svg(nodes: list[str], edges: list[tuple[str, str]], label: dict[str, str], href: dict[str, str],
        faded: set[str] | frozenset[str] = frozenset(), css_class: str = "dep-graph", across: bool = False,
        placed: tuple[dict[str, tuple[float, float]], dict[tuple[str, str], str], float, float] | None = None) -> str:
    """An SVG drawing of the graph. `faded` nodes (e.g. prerequisites from other
    branches) are drawn lighter. `placed` = (top-left of each node, path of each
    edge, width, height) from a layout made elsewhere (web.part_graph); the
    drawing is then those plus PAD."""
    if not nodes:
        return ""
    if placed:
        return _svg_placed(nodes, edges, label, href, faded, css_class, *placed)
    layer_pos = layout(nodes, edges)
    # across=True: layers are columns (left to right); otherwise layers are rows
    pos = layer_pos if across else {n: (r, c) for n, (c, r) in layer_pos.items()}
    col_gap, row_gap = (COL_GAP, ROW_GAP) if across else (ROW_GAP + 8, COL_GAP - 22)
    ncols = max(c for c, _ in pos.values()) + 1
    nrows = max(r for _, r in pos.values()) + 1
    width = PAD * 2 + ncols * NODE_W + (ncols - 1) * col_gap
    height = PAD * 2 + nrows * NODE_H + (nrows - 1) * row_gap

    def xy(n):
        c, r = pos[n]
        return PAD + c * (NODE_W + col_gap), PAD + r * (NODE_H + row_gap)

    out = [f'<svg class="{css_class}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" '
           f'width="{width}" height="{height}" role="img" aria-label="Prerequisite graph">']
    for a, b in edges:
        if a not in pos or b not in pos:
            continue
        x1, y1 = xy(a)
        x2, y2 = xy(b)
        cls = "dep-edge faded" if a in faded or b in faded else "dep-edge"
        if across:
            x1 += NODE_W
            y1 += NODE_H / 2
            y2 += NODE_H / 2
            m = (x1 + x2) / 2
            d = f"M{x1:.0f},{y1:.0f} C{m:.0f},{y1:.0f} {m:.0f},{y2:.0f} {x2 - 4:.0f},{y2:.0f}"
        else:
            x1 += NODE_W / 2
            x2 += NODE_W / 2
            y1 += NODE_H
            m = (y1 + y2) / 2
            d = f"M{x1:.0f},{y1:.0f} C{x1:.0f},{m:.0f} {x2:.0f},{m:.0f} {x2:.0f},{y2 - 4:.0f}"
        out.append(f'<path class="{cls}" data-a="{html.escape(a)}" data-b="{html.escape(b)}" d="{d}"/>')
    out += _svg_nodes(nodes, xy, label, href, faded)
    out.append("</svg>")
    out.append(NAV_SCRIPT)
    return "\n".join(out)


def _svg_placed(nodes, edges, label, href, faded, css_class, place, curves, width, height) -> str:
    w, h = round(width) + 2 * PAD, round(height) + 2 * PAD
    out = [f'<svg class="{css_class}" xmlns="http://www.w3.org/2000/svg" viewBox="{-PAD} {-PAD} {w} {h}" '
           f'width="{w}" height="{h}" role="img" aria-label="Prerequisite graph">']
    for a, b in edges:
        cls = "dep-edge faded" if a in faded or b in faded else "dep-edge"
        out.append(f'<path class="{cls}" data-a="{html.escape(a)}" data-b="{html.escape(b)}" d="{curves[(a, b)]}"/>')
    out += _svg_nodes(nodes, lambda n: (round(place[n][0]), round(place[n][1])), label, href, faded)
    out.append("</svg>")
    out.append(NAV_SCRIPT)
    return "\n".join(out)


def _svg_nodes(nodes, xy, label, href, faded) -> list[str]:
    out = []
    for n in nodes:
        x, y = xy(n)
        lines = textwrap.wrap(label[n], 24)[:2]
        if len(textwrap.wrap(label[n], 24)) > 2:
            lines[1] = lines[1][:22] + "…"
        cls = "dep-node faded" if n in faded else "dep-node"
        texts = "".join(
            f'<text x="{x + 10}" y="{y + (18 if len(lines) == 2 else 28) + 15 * k}">{html.escape(t)}</text>'
            for k, t in enumerate(lines))
        out.append(f'<g data-href="{html.escape(href[n])}" role="link" tabindex="0" style="cursor:pointer" class="{cls}" data-item="{html.escape(n)}">'
                   f'<title>{html.escape(label[n])}</title>'
                   f'<rect x="{x}" y="{y}" width="{NODE_W}" height="{NODE_H}" rx="4"/>{texts}</g>')
    return out


# SVG <a> elements make Quarto's nav script fail (their .href is an SVGAnimatedString, not
# a string: "links[i].href.replace is not a function"), so a node is a <g data-href> and
# one delegated handler (installed once per page) follows it.
NAV_SCRIPT = ("<script>if(!window.__depNav){window.__depNav=1;const go=(e,g)=>{if(!g)return;const u=g.dataset.href;"
              "if(e.ctrlKey||e.metaKey||e.shiftKey)window.open(u,'_blank');else location.href=u};"
              "document.addEventListener('click',e=>go(e,e.target.closest&&e.target.closest('g[data-href]')));"
              "document.addEventListener('keydown',e=>{if(e.key==='Enter')go(e,e.target.closest&&e.target.closest('g[data-href]'))})}</script>")


# ---------------------------------------------------------------- the map of parts
def acyclic(edges: dict[tuple[str, str], int]) -> list[tuple[str, str]]:
    """The edges of a weighted graph with each 2-cycle broken: of a->b and b->a
    only the heavier is kept (ties keep both; layout() breaks longer cycles)."""
    return [(a, b) for (a, b), w in edges.items() if w > edges.get((b, a), 0) or
            (w == edges.get((b, a)) and a < b)]


def reduction(nodes: list[str], edges: list[tuple[str, str]]) -> set[tuple[str, str]]:
    """Transitive reduction of a DAG: the edges not implied by a longer path."""
    succ = {n: [b for a, b in edges if a == n] for n in nodes}

    def reach(start: str, skip: tuple[str, str]) -> set[str]:
        seen: set[str] = set()
        stack = [b for b in succ[start] if (start, b) != skip]
        while stack:
            x = stack.pop()
            if x not in seen:
                seen.add(x)
                stack += succ.get(x, [])
        return seen

    return {(a, b) for a, b in edges if b not in reach(a, (a, b))}
