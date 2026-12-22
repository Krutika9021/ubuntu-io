import { useEffect, useState } from 'react';
import { Delete } from 'lucide-react';

// Safe recursive-descent arithmetic expression parser (no eval / Function)
function evaluateExpression(expr: string): number {
  const tokens = tokenize(expr);
  let pos = 0;

  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];

  const parseExpression = (): number => {
    let left = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const op = consume();
      const right = parseTerm();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  };

  const parseTerm = (): number => {
    let left = parsePower();
    while (peek() === '*' || peek() === '/') {
      const op = consume();
      const right = parsePower();
      if (op === '/') {
        if (right === 0) throw new Error('Division by zero');
        left = left / right;
      } else {
        left = left * right;
      }
    }
    return left;
  };

  const parsePower = (): number => {
    let left = parseUnary();
    if (peek() === '^') {
      consume();
      const right = parsePower();
      left = Math.pow(left, right);
    }
    return left;
  };

  const parseUnary = (): number => {
    if (peek() === '+') {
      consume();
      return parseUnary();
    }
    if (peek() === '-') {
      consume();
      return -parseUnary();
    }
    return parsePrimary();
  };

  const parsePrimary = (): number => {
    const tok = peek();
    if (!tok) throw new Error('Unexpected end');
    if (tok === '(') {
      consume();
      const val = parseExpression();
      if (consume() !== ')') throw new Error('Missing )');
      return val;
    }
    const num = Number(tok);
    if (Number.isNaN(num)) throw new Error(`Invalid token ${tok}`);
    consume();
    return num;
  };

  const result = parseExpression();
  if (pos < tokens.length || !Number.isFinite(result)) {
    throw new Error('Invalid expression');
  }
  return result;
}

function tokenize(raw: string): string[] {
  const cleaned = raw
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/π/g, String(Math.PI))
    .replace(/\s+/g, '');

  const tokens: string[] = [];
  let i = 0;
  while (i < cleaned.length) {
    const ch = cleaned[i];
    if (/[0-9.]/.test(ch)) {
      let num = ch;
      i++;
      while (i < cleaned.length && /[0-9.]/.test(cleaned[i])) {
        num += cleaned[i++];
      }
      tokens.push(num);
    } else if ('+-*/^()'.includes(ch)) {
      tokens.push(ch);
      i++;
    } else {
      throw new Error(`Unsupported character ${ch}`);
    }
  }
  return tokens;
}

function formatResult(n: number): string {
  const rounded = Math.round(n * 1e10) / 1e10;
  return String(rounded);
}

export function CalculatorApp() {
  const [display, setDisplay] = useState('0');
  const [subLine, setSubLine] = useState('');
  const [memory, setMemory] = useState<number>(0);
  const [justEvaluated, setJustEvaluated] = useState(false);

  const append = (val: string) => {
    setDisplay((prev) => {
      if (prev === 'Error' || (justEvaluated && /[0-9.π]/.test(val))) {
        setJustEvaluated(false);
        return val === '.' ? '0.' : val;
      }
      setJustEvaluated(false);
      if (prev === '0' && /[0-9]/.test(val)) return val;
      return prev + val;
    });
  };

  const clearAll = () => {
    setDisplay('0');
    setSubLine('');
    setJustEvaluated(false);
  };

  const backspace = () => {
    setDisplay((prev) => {
      if (prev === 'Error' || prev.length <= 1) return '0';
      return prev.slice(0, -1);
    });
  };

  const evaluate = () => {
    try {
      const value = evaluateExpression(display);
      setSubLine(`${display} =`);
      setDisplay(formatResult(value));
      setJustEvaluated(true);
    } catch {
      setDisplay('Error');
      setJustEvaluated(true);
    }
  };

  const applyUnary = (fn: (n: number) => number, label: string) => {
    try {
      const val = evaluateExpression(display);
      const next = fn(val);
      if (!Number.isFinite(next)) throw new Error('Invalid');
      setSubLine(`${label}(${display})`);
      setDisplay(formatResult(next));
      setJustEvaluated(true);
    } catch {
      setDisplay('Error');
      setJustEvaluated(true);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') {
        return;
      }
      if (/^[0-9.]$/.test(e.key)) {
        append(e.key);
      } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/' || e.key === '(' || e.key === ')' || e.key === '^') {
        append(e.key);
      } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        evaluate();
      } else if (e.key === 'Backspace') {
        backspace();
      } else if (e.key === 'Escape') {
        clearAll();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const btnBase =
    'rounded-lg text-sm font-medium transition-colors flex items-center justify-center select-none active:scale-[0.98]';

  return (
    <div className="h-full flex flex-col bg-[#1e1d20] text-zinc-100 p-3 gap-2.5">
      {/* Display */}
      <div className="rounded-xl bg-[#141316] border border-white/10 px-4 py-3 text-right">
        <div className="text-[11px] font-mono text-zinc-500 h-4 truncate">
          {memory !== 0 ? `M=${formatResult(memory)}  ` : ''}
          {subLine}
        </div>
        <div className="text-3xl font-mono font-semibold text-white truncate tabular-nums mt-1">
          {display}
        </div>
      </div>

      {/* Memory row */}
      <div className="grid grid-cols-4 gap-1.5 text-[11px] font-mono">
        {[
          { label: 'MC', onClick: () => setMemory(0) },
          {
            label: 'MR',
            onClick: () => {
              setDisplay(formatResult(memory));
              setJustEvaluated(true);
            },
          },
          {
            label: 'M+',
            onClick: () => {
              try {
                setMemory((m) => m + evaluateExpression(display));
              } catch {
                // ignore
              }
            },
          },
          {
            label: 'M-',
            onClick: () => {
              try {
                setMemory((m) => m - evaluateExpression(display));
              } catch {
                // ignore
              }
            },
          },
        ].map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={item.onClick}
            className="py-1.5 rounded-md bg-white/5 hover:bg-white/12 text-zinc-300 transition-colors"
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-4 gap-1.5 flex-1">
        <button
          type="button"
          onClick={() => applyUnary((n) => Math.sqrt(n), '√')}
          className={`${btnBase} bg-[#2b292e] hover:bg-[#38363c] text-zinc-200`}
        >
          √
        </button>
        <button
          type="button"
          onClick={() => applyUnary((n) => n * n, 'sq')}
          className={`${btnBase} bg-[#2b292e] hover:bg-[#38363c] text-zinc-200`}
        >
          x²
        </button>
        <button
          type="button"
          onClick={() => applyUnary((n) => 1 / n, '1/')}
          className={`${btnBase} bg-[#2b292e] hover:bg-[#38363c] text-zinc-200`}
        >
          1/x
        </button>
        <button
          type="button"
          onClick={() => append('π')}
          className={`${btnBase} bg-[#2b292e] hover:bg-[#38363c] text-zinc-200`}
        >
          π
        </button>

        <button
          type="button"
          onClick={clearAll}
          className={`${btnBase} bg-[#3d2529] hover:bg-[#4e2d33] text-[#ffb0b0]`}
        >
          C
        </button>
        <button
          type="button"
          onClick={backspace}
          aria-label="Backspace"
          className={`${btnBase} bg-[#2b292e] hover:bg-[#38363c] text-zinc-200`}
        >
          <Delete className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => applyUnary((n) => n / 100, '%')}
          className={`${btnBase} bg-[#2b292e] hover:bg-[#38363c] text-zinc-200`}
        >
          %
        </button>
        <button
          type="button"
          onClick={() => append('÷')}
          className={`${btnBase} bg-[#3f2c27] hover:bg-[#523830] text-[#ffb199] text-lg`}
        >
          ÷
        </button>

        {['7', '8', '9'].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => append(n)}
            className={`${btnBase} bg-[#313036] hover:bg-[#3d3b43] text-white`}
          >
            {n}
          </button>
        ))}
        <button
          type="button"
          onClick={() => append('×')}
          className={`${btnBase} bg-[#3f2c27] hover:bg-[#523830] text-[#ffb199] text-lg`}
        >
          ×
        </button>

        {['4', '5', '6'].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => append(n)}
            className={`${btnBase} bg-[#313036] hover:bg-[#3d3b43] text-white`}
          >
            {n}
          </button>
        ))}
        <button
          type="button"
          onClick={() => append('−')}
          className={`${btnBase} bg-[#3f2c27] hover:bg-[#523830] text-[#ffb199] text-lg`}
        >
          −
        </button>

        {['1', '2', '3'].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => append(n)}
            className={`${btnBase} bg-[#313036] hover:bg-[#3d3b43] text-white`}
          >
            {n}
          </button>
        ))}
        <button
          type="button"
          onClick={() => append('+')}
          className={`${btnBase} bg-[#3f2c27] hover:bg-[#523830] text-[#ffb199] text-lg`}
        >
          +
        </button>

        <button
          type="button"
          onClick={() => applyUnary((n) => -n, '-')}
          className={`${btnBase} bg-[#313036] hover:bg-[#3d3b43] text-white`}
        >
          ±
        </button>
        <button
          type="button"
          onClick={() => append('0')}
          className={`${btnBase} bg-[#313036] hover:bg-[#3d3b43] text-white`}
        >
          0
        </button>
        <button
          type="button"
          onClick={() => append('.')}
          className={`${btnBase} bg-[#313036] hover:bg-[#3d3b43] text-white`}
        >
          .
        </button>
        <button
          type="button"
          onClick={evaluate}
          className={`${btnBase} bg-[#E95420] hover:bg-[#ff6630] text-white text-lg`}
        >
          =
        </button>
      </div>
    </div>
  );
}
