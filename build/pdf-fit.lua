-- PDF only (build/make_pdf.py, run after Quarto's own filters): keeping text
-- inside the margins, together with build/pdf-fit.tex. This filter only marks
-- things up; pdf-fit.tex measures them and decides.
--
-- Display maths. A display is cut before each top-level relation (outside
-- braces, \left...\right and \begin...\end) and written as
-- \fitdisplay{{lhs}{=rhs_1}{=rhs_2}...}; it is broken only if it is wider than
-- the line. Left as it is: a display with fewer than two such relations, its
-- own line breaks, \tag or \label, or an environment that cannot go inside
-- aligned (align, gather, ...).
--
-- Tables. Pandoc gives the columns of a wide table equal widths, so a column
-- of long formulas overflows while a column of short ones wastes space. Here
-- the table is written by Pandoc's LaTeX writer as usual, its column widths
-- replaced by \fitwidth{k}, and preceded by \fittable, which hands LaTeX what
-- each column holds: its lines (for the natural width) and the pieces that
-- cannot break (for the minimum). LaTeX measures them and shares out the line.

------------------------------------------------------------------------------
-- Display maths

local RELATION_CHARS = { ["="] = true, ["<"] = true, [">"] = true }
local RELATION_CMDS = { le = true, leq = true, ge = true, geq = true, lt = true, gt = true,
  ne = true, neq = true, approx = true, equiv = true }
local OPEN_CMDS = { left = true, begin = true }
local CLOSE_CMDS = { right = true, ["end"] = true }
local INNER_ENVS = { aligned = true, alignedat = true, gathered = true, array = true,
  cases = true, matrix = true, pmatrix = true, bmatrix = true, Bmatrix = true,
  vmatrix = true, Vmatrix = true, smallmatrix = true, subarray = true }
local UNBREAKABLE = { "\\tag", "\\label", "\\notag", "\\nonumber", "\\intertext" }

local function breakable(tex)
  if tex:find("^%%") or tex:find("[^\\]%%") then   -- a comment would swallow the closing brace
    return false
  end
  for _, cmd in ipairs(UNBREAKABLE) do
    if tex:find(cmd, 1, true) then
      return false
    end
  end
  for env in tex:gmatch("\\begin{(%a+)%*?}") do
    if not INNER_ENVS[env] then
      return false
    end
  end
  return true
end

-- Cut points: positions of the top-level relations; nil if the display has a
-- top-level line break.
local function relation_positions(tex)
  local cuts, depth, i = {}, 0, 1
  while i <= #tex do
    local c = tex:sub(i, i)
    if c == "\\" then
      local name = tex:match("^%a+", i + 1)
      if name then
        if OPEN_CMDS[name] then
          depth = depth + 1
        elseif CLOSE_CMDS[name] then
          depth = depth - 1
        elseif depth == 0 and RELATION_CMDS[name] then
          cuts[#cuts + 1] = i
        end
        i = i + 1 + #name
      else                                   -- \\, \{, \, and other one-character commands
        if depth == 0 and tex:sub(i + 1, i + 1) == "\\" then
          return nil
        end
        i = i + 2
      end
    else
      if c == "{" then
        depth = depth + 1
      elseif c == "}" then
        depth = depth - 1
      elseif depth == 0 and RELATION_CHARS[c] then
        cuts[#cuts + 1] = i
      end
      i = i + 1
    end
  end
  return cuts
end

local function pieces(tex, cuts)
  local out, start = {}, 1
  for _, pos in ipairs(cuts) do
    out[#out + 1] = tex:sub(start, pos - 1)
    start = pos
  end
  out[#out + 1] = tex:sub(start)
  return out
end

local function fit_display(el)
  if el.mathtype ~= "DisplayMath" or not breakable(el.text) then
    return nil
  end
  local cuts = relation_positions(el.text)
  if not cuts or #cuts < 2 or el.text:sub(1, cuts[1] - 1):match("^%s*$") then
    return nil
  end
  local groups = {}
  for _, piece in ipairs(pieces(el.text, cuts)) do
    groups[#groups + 1] = "{" .. piece .. "}"
  end
  return pandoc.RawInline("latex", "\\[\\fitdisplay{" .. table.concat(groups) .. "}\\]")
end

------------------------------------------------------------------------------
-- Tables

-- LaTeX for a list of inlines. Inline code is written plain (\texttt): the
-- highlighted form cannot go in a macro argument. Footnotes are left out.
local function latex(inlines)
  local plain = pandoc.Inlines(inlines):walk({
    Code = function(c) return pandoc.Code(c.text) end,
    Note = function() return {} end,
  })
  return (pandoc.write(pandoc.Pandoc({ pandoc.Plain(plain) }), "latex"):gsub("%s+$", ""))
end

local RIGID_INLINES = { Math = true, Code = true, Image = true }

local function rigid(inlines)
  local found = false
  pandoc.Inlines(inlines):walk({
    Inline = function(el)
      if RIGID_INLINES[el.t] then found = true end
    end,
  })
  return found
end

-- What a cell holds: lines, and units (what lies between two spaces), each
-- unit hard (a formula or code) or soft (words TeX may hyphenate).
local function cell_parts(cell, parts)
  for _, block in ipairs(cell.contents) do
    if block.t == "Plain" or block.t == "Para" then
      local line, unit = pandoc.Inlines({}), pandoc.Inlines({})
      local function end_unit()
        if #unit > 0 then
          local kind = rigid(unit) and parts.hard or parts.soft
          kind[#kind + 1] = latex(unit)
          unit = pandoc.Inlines({})
        end
      end
      local function end_line()
        end_unit()
        if #line > 0 then
          parts.lines[#parts.lines + 1] = latex(line)
          line = pandoc.Inlines({})
        end
      end
      for _, el in ipairs(block.content) do
        if el.t == "Space" or el.t == "SoftBreak" then
          end_unit()
          line:insert(pandoc.Space())
        elseif el.t == "LineBreak" then
          end_line()
        else
          unit:insert(el)
          line:insert(el)
        end
      end
      end_line()
    end                                      -- other blocks (lists, ...): not measured
  end
end

local function braced(items)
  local out = {}
  for k, item in ipairs(items) do
    out[k] = "{" .. item .. "}"
  end
  return "{" .. table.concat(out) .. "}"
end

-- TeX hyphenates only after glue, so a cell's first word could not break:
-- zero glue at the start of each paragraph lets it.
local function allow_first_hyphenation(cell)
  for _, block in ipairs(cell.contents) do
    if block.t == "Plain" or block.t == "Para" then
      block.content:insert(1, pandoc.RawInline("latex", "\\hspace{0pt}"))
    end
  end
end

local function each_row(tbl, f)
  for _, row in ipairs(tbl.head.rows) do f(row) end
  for _, body in ipairs(tbl.bodies) do
    for _, row in ipairs(body.head) do f(row) end
    for _, row in ipairs(body.body) do f(row) end
  end
  for _, row in ipairs(tbl.foot.rows) do f(row) end
end

local WIDTH = "p{%(\\linewidth %- %d+\\tabcolsep%) %* \\real{[%d.]+}}"

local function fit_table(tbl)
  local n = #tbl.colspecs
  local columns = {}
  for k = 1, n do
    columns[k] = { lines = {}, hard = {}, soft = {} }
    tbl.colspecs[k] = { tbl.colspecs[k][1], 1 / n }   -- any width: Pandoc then writes p columns
  end
  each_row(tbl, function(row)
    local col = 1
    for _, cell in ipairs(row.cells) do
      if cell.col_span == 1 and col <= n then
        cell_parts(cell, columns[col])
      end
      allow_first_hyphenation(cell)
      col = col + cell.col_span
    end
  end)
  local k = 0
  local body, count = pandoc.write(pandoc.Pandoc({ tbl }), "latex"):gsub(WIDTH, function()
    k = k + 1
    return "p{\\fitwidth{" .. k .. "}}"
  end)
  if count ~= n then                         -- not the layout this expects: leave the table to Pandoc
    return nil
  end
  local spec = {}
  for j, c in ipairs(columns) do
    spec[j] = "{" .. braced(c.lines) .. braced(c.hard) .. braced(c.soft) .. "}"
  end
  return pandoc.RawBlock("latex", "\\fittable{" .. table.concat(spec) .. "}\n" .. body)
end

------------------------------------------------------------------------------

return {
  { Math = fit_display, Table = fit_table },
}
