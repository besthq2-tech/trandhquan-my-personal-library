const ENTITIES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

export function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, (ch) => ENTITIES[ch])
}

const SYMBOLS = {
  times: '×',
  cdot: '·',
  div: '÷',
  approx: '≈',
  neq: '≠',
  ne: '≠',
  le: '≤',
  leq: '≤',
  ge: '≥',
  geq: '≥',
  gg: '≫',
  ll: '≪',
  pm: '±',
  mp: '∓',
  to: '→',
  rightarrow: '→',
  leftarrow: '←',
  Rightarrow: '⇒',
  Leftrightarrow: '⇔',
  infty: '∞',
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  delta: 'δ',
  Delta: 'Δ',
  epsilon: 'ε',
  varepsilon: 'ε',
  theta: 'θ',
  lambda: 'λ',
  mu: 'μ',
  pi: 'π',
  rho: 'ρ',
  sigma: 'σ',
  Sigma: 'Σ',
  tau: 'τ',
  phi: 'φ',
  Phi: 'Φ',
  omega: 'ω',
  Omega: 'Ω',
  chi: 'χ',
  max: '<span class="m-fn">max</span>',
  min: '<span class="m-fn">min</span>',
  ln: '<span class="m-fn">ln</span>',
  log: '<span class="m-fn">log</span>',
  exp: '<span class="m-fn">exp</span>',
  quad: '&emsp;',
}

const ACCENTS = {
  bar: { char: '\u0304', cls: 'm-over' },
  overline: { char: '\u0304', cls: 'm-over' },
  hat: { char: '\u0302', cls: 'm-hat' },
}

export function validateMath(expr) {
  if (typeof expr !== 'string' || !expr.trim()) {
    throw new Error('Math expression must be a non-empty string')
  }
  let depth = 0
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i]
    if (ch === '\\') {
      if (i + 1 >= expr.length) {
        throw new Error(`Trailing backslash in math expression: ${expr}`)
      }
      i++
      continue
    }
    if (ch === '{') depth++
    else if (ch === '}') {
      depth--
      if (depth < 0) {
        throw new Error(`Unbalanced '}' in math expression: ${expr}`)
      }
    }
  }
  if (depth !== 0) {
    throw new Error(`Unbalanced '{' in math expression: ${expr}`)
  }
}

export function renderMath(expr) {
  validateMath(expr)
  let pos = 0
  const len = expr.length

  function skipSpaces() {
    while (pos < len && /\s/.test(expr[pos])) pos++
  }

  function readBraced(cmdName) {
    skipSpaces()
    if (expr[pos] !== '{') {
      throw new Error(`Expected '{' after \\${cmdName} in: ${expr}`)
    }
    pos++
    const content = parseSequence('}')
    if (expr[pos] !== '}') {
      throw new Error(`Missing '}' for \\${cmdName} in: ${expr}`)
    }
    pos++
    return content
  }

  function readTextBraced() {
    skipSpaces()
    if (expr[pos] !== '{') {
      throw new Error(`Expected '{' after \\text in: ${expr}`)
    }
    pos++
    let out = ''
    let depth = 1
    while (pos < len && depth > 0) {
      const ch = expr[pos]
      if (ch === '\\') {
        const next = expr[pos + 1]
        if (next === '%' || next === '{' || next === '}' || next === '$') {
          out += escapeHtml(next)
          pos += 2
          continue
        }
        if (next === ' ') {
          out += '&nbsp;'
          pos += 2
          continue
        }
        pos++
        let cmd = ''
        while (pos < len && /[A-Za-z]/.test(expr[pos])) {
          cmd += expr[pos++]
        }
        out += SYMBOLS[cmd] ?? escapeHtml(cmd)
        continue
      }
      if (ch === '{') {
        depth++
        out += '{'
        pos++
      } else if (ch === '}') {
        depth--
        if (depth > 0) out += '}'
        pos++
      } else {
        out += escapeHtml(ch)
        pos++
      }
    }
    return `<span class="m-text">${out}</span>`
  }

  function readScriptArg() {
    skipSpaces()
    if (pos >= len) {
      throw new Error(`Unexpected end of expression after script marker in: ${expr}`)
    }
    if (expr[pos] === '{') {
      pos++
      const inner = parseSequence('}')
      if (expr[pos] !== '}') {
        throw new Error(`Unclosed '{' in script argument: ${expr}`)
      }
      pos++
      return inner
    }
    return parseAtom()
  }

  function parseCommand() {
    pos++ // skip '\'
    const ch = expr[pos]
    if (ch === '%' || ch === '{' || ch === '}' || ch === '|' || ch === '$' || ch === '&' || ch === '_') {
      pos++
      return ch === '|' ? '‖' : escapeHtml(ch)
    }
    if (ch === '\\') {
      pos++
      return '<br>'
    }
    if (ch === ',' || ch === ';' || ch === ':') {
      pos++
      return '&thinsp;'
    }
    if (ch === ' ') {
      pos++
      return '&nbsp;'
    }
    let cmd = ''
    while (pos < len && /[A-Za-z]/.test(expr[pos])) {
      cmd += expr[pos++]
    }
    if (!cmd) {
      return ''
    }
    if (cmd === 'left' || cmd === 'right') {
      if (pos < len && (expr[pos] === '(' || expr[pos] === ')' || expr[pos] === '[' || expr[pos] === ']' || expr[pos] === '|')) {
        return escapeHtml(expr[pos++])
      }
      if (expr.slice(pos, pos + 2) === '\\{' || expr.slice(pos, pos + 2) === '\\}') {
        const brace = expr[pos + 1]
        pos += 2
        return brace
      }
      return ''
    }
    if (cmd === 'frac') {
      const num = readBraced('frac')
      const den = readBraced('frac')
      return `<span class="m-frac"><span class="m-num">${num}</span><span class="m-den">${den}</span></span>`
    }
    if (cmd === 'sqrt') {
      const body = readBraced('sqrt')
      return `<span class="m-sqrt"><span class="m-rad-sym">√</span><span class="m-rad">${body}</span></span>`
    }
    if (cmd === 'text' || cmd === 'mathrm') {
      return readTextBraced()
    }
    if (cmd in ACCENTS) {
      const { char, cls } = ACCENTS[cmd]
      skipSpaces()
      let raw = ''
      let rendered = ''
      if (expr[pos] === '{') {
        const start = pos + 1
        rendered = readBraced(cmd)
        raw = expr.slice(start, pos - 1).trim()
      } else {
        raw = expr[pos] || ''
        rendered = parseAtom()
      }
      if (rendered.length === 1 && !rendered.includes('<')) {
        return `${rendered}${char}`
      }
      return `<span class="${cls}">${rendered}</span>`
    }
    if (cmd === 'sum' || cmd === 'prod') {
      const sym = cmd === 'sum' ? '∑' : '∏'
      let lo = ''
      let hi = ''
      for (let k = 0; k < 2; k++) {
        skipSpaces()
        if (expr[pos] === '_' && !lo) {
          pos++
          lo = readScriptArg()
        } else if (expr[pos] === '^' && !hi) {
          pos++
          hi = readScriptArg()
        } else {
          break
        }
      }
      return `<span class="m-op">${hi ? `<span class="m-hi">${hi}</span>` : ''}<span class="m-sym">${sym}</span>${lo ? `<span class="m-lo">${lo}</span>` : ''}</span>`
    }
    if (cmd in SYMBOLS) {
      return SYMBOLS[cmd]
    }
    return `<span class="m-fn">${escapeHtml(cmd)}</span>`
  }

  function parseAtom() {
    if (pos >= len) return ''
    const ch = expr[pos]
    if (ch === '\\') return parseCommand()
    if (ch === '{') {
      pos++
      const inner = parseSequence('}')
      if (expr[pos] !== '}') {
        throw new Error(`Unclosed '{' in: ${expr}`)
      }
      pos++
      return inner
    }
    pos++
    return escapeHtml(ch)
  }

  function parseSequence(stopChar = null) {
    let out = ''
    while (pos < len) {
      const ch = expr[pos]
      if (stopChar && ch === stopChar) break
      if (ch === '}') {
        throw new Error(`Unexpected '}' in: ${expr}`)
      }
      if (ch === '_' || ch === '^') {
        const tag = ch === '_' ? 'sub' : 'sup'
        pos++
        const arg = readScriptArg()
        out += `<${tag}>${arg}</${tag}>`
        continue
      }
      if (/\s/.test(ch)) {
        pos++
        if (out && !out.endsWith(' ')) out += ' '
        continue
      }
      out += parseAtom()
    }
    return out.trim()
  }

  return parseSequence(null)
}

export function extractInlineMath(str) {
  const parts = []
  const text = String(str ?? '')
  let i = 0
  while (i < text.length) {
    if (text[i] === '\\' && text[i + 1] === '$') {
      i += 2
      continue
    }
    if (text[i] === '$') {
      let j = i + 1
      let found = -1
      while (j < text.length) {
        if (text[j] === '\\' && text[j + 1] === '$') {
          j += 2
          continue
        }
        if (text[j] === '\n') break
        if (text[j] === '$') {
          found = j
          break
        }
        j++
      }
      if (found > i + 1) {
        parts.push(text.slice(i + 1, found))
        i = found + 1
        continue
      }
    }
    i++
  }
  return parts
}

function formatPlainWithFormatting(str) {
  let s = escapeHtml(str).replace(/\\\$/g, '$')
  s = s.replace(/\*\*([^\n]+?)\*\*(?!\*)/g, '<strong>$1</strong>')
  s = s.replace(/(^|[\s(>])\*([^*\s][^*\n]*?[^*\s]|[^*\s])\*(?=$|[\s.,;:!?)]|<)/g, '$1<em>$2</em>')
  return s.replace(/\n/g, '<br>')
}

export function renderRichText(str) {
  const text = String(str ?? '')
  const mathPlaceholders = []
  let out = ''
  let i = 0

  while (i < text.length) {
    if (text[i] === '\\' && text[i + 1] === '$') {
      out += '\\$'
      i += 2
      continue
    }
    if (text[i] === '$') {
      let j = i + 1
      let found = -1
      while (j < text.length) {
        if (text[j] === '\\' && text[j + 1] === '$') {
          j += 2
          continue
        }
        if (text[j] === '\n') break
        if (text[j] === '$') {
          found = j
          break
        }
        j++
      }
      if (found > i + 1) {
        const mathBody = text.slice(i + 1, found)
        let rendered
        try {
          rendered = `<span class="m-inline">${renderMath(mathBody)}</span>`
        } catch {
          rendered = `<span class="m-inline">${escapeHtml(mathBody)}</span>`
        }
        const idx = mathPlaceholders.length
        mathPlaceholders.push(rendered)
        out += `\u0000M${idx}\u0000`
        i = found + 1
        continue
      }
    }
    out += text[i++]
  }

  const formatted = formatPlainWithFormatting(out)
  return formatted.replace(/\u0000M(\d+)\u0000/g, (_, idx) => mathPlaceholders[Number(idx)])
}
