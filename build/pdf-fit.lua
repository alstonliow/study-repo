-- PDF only (build/make_pdf.py): marks where a display may break, for
-- \fitdisplay in build/pdf-fit.tex, which measures it and breaks it only if it
-- is wider than the line. The display is cut before each top-level relation
-- (outside braces, \left...\right and \begin...\end) and written as
-- \fitdisplay{{lhs}{=rhs_1}{=rhs_2}...}. Left as it is: a display with fewer
-- than two such relations, its own line breaks, \tag or \label, or an
-- environment that cannot go inside aligned (align, gather, ...).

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

function Math(el)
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
