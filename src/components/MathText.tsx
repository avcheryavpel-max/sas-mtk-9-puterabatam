import React from 'react';

interface MathTextProps {
  text: string;
  className?: string;
}

function readBracedGroup(str: string, startIndex: number): { content: string; nextIndex: number } {
  if (str[startIndex] !== '{') {
    return { content: str[startIndex] ?? '', nextIndex: startIndex + 1 };
  }
  let depth = 0;
  let i = startIndex;
  while (i < str.length) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') {
      depth--;
      if (depth === 0) {
        return { content: str.slice(startIndex + 1, i), nextIndex: i + 1 };
      }
    }
    i++;
  }
  return { content: str.slice(startIndex + 1), nextIndex: str.length };
}

function parseMathNodes(input: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let textBuffer = '';
  let tokenIdx = 0;

  const flushText = () => {
    if (textBuffer.length > 0) {
      nodes.push(<React.Fragment key={`${keyPrefix}-t-${tokenIdx++}`}>{textBuffer}</React.Fragment>);
      textBuffer = '';
    }
  };

  while (i < input.length) {
    const ch = input[i];

    // Newline
    if (ch === '\n') {
      flushText();
      nodes.push(<br key={`${keyPrefix}-br-${tokenIdx++}`} />);
      i++;
      continue;
    }

    // Backslash commands
    if (ch === '\\') {
      if (input.startsWith('\\frac{', i)) {
        flushText();
        const num = readBracedGroup(input, i + 5);
        const den = readBracedGroup(input, num.nextIndex);
        nodes.push(
          <span key={`${keyPrefix}-frac-${tokenIdx++}`} className="math-frac font-medium">
            <span className="math-frac-num">{parseMathNodes(num.content, `${keyPrefix}-fn-${tokenIdx}`)}</span>
            <span className="math-frac-den">{parseMathNodes(den.content, `${keyPrefix}-fd-${tokenIdx}`)}</span>
          </span>
        );
        i = den.nextIndex;
        continue;
      }

      if (input.startsWith('\\vec{', i)) {
        flushText();
        const top = readBracedGroup(input, i + 4);
        const bottom = readBracedGroup(input, top.nextIndex);
        nodes.push(
          <span key={`${keyPrefix}-vec-${tokenIdx++}`} className="math-vec font-medium">
            <span>{parseMathNodes(top.content, `${keyPrefix}-vt-${tokenIdx}`)}</span>
            <span>{parseMathNodes(bottom.content, `${keyPrefix}-vb-${tokenIdx}`)}</span>
          </span>
        );
        i = bottom.nextIndex;
        continue;
      }

      if (input.startsWith('\\sqrt[3]{', i)) {
        flushText();
        const rad = readBracedGroup(input, i + 8);
        nodes.push(
          <span key={`${keyPrefix}-cbrt-${tokenIdx++}`} className="math-sqrt">
            <sup className="text-[0.65em] mr-0.5 font-semibold">3</sup>
            <span aria-hidden="true">√</span>
            <span className="math-sqrt-radicand">
              {parseMathNodes(rad.content, `${keyPrefix}-cb-${tokenIdx}`)}
            </span>
          </span>
        );
        i = rad.nextIndex;
        continue;
      }

      if (input.startsWith('\\sqrt{', i)) {
        flushText();
        const rad = readBracedGroup(input, i + 5);
        nodes.push(
          <span key={`${keyPrefix}-sqrt-${tokenIdx++}`} className="math-sqrt">
            <span aria-hidden="true">√</span>
            <span className="math-sqrt-radicand">
              {parseMathNodes(rad.content, `${keyPrefix}-sq-${tokenIdx}`)}
            </span>
          </span>
        );
        i = rad.nextIndex;
        continue;
      }

      if (input.startsWith('\\text{', i)) {
        flushText();
        const grp = readBracedGroup(input, i + 5);
        nodes.push(
          <span key={`${keyPrefix}-txt-${tokenIdx++}`}>
            {parseMathNodes(grp.content, `${keyPrefix}-tx-${tokenIdx}`)}
          </span>
        );
        i = grp.nextIndex;
        continue;
      }

      const symbolMap: Array<[string, string]> = [
        ['\\leftrightarrow', '↔'],
        ['\\Leftrightarrow', '⇔'],
        ['\\xrightarrow', '→'],
        ['\\Rightarrow', '⇒'],
        ['\\times', '×'],
        ['\\cdot', '·'],
        ['\\neq', '≠'],
        ['\\approx', '≈'],
        ['\\cong', '≅'],
        ['\\perp', '⊥'],
        ['\\quad', '  '],
        ['\\pi', 'π'],
        ['\\pm', '±'],
        ['\\le', '≤'],
        ['\\ge', '≥'],
        ['\\to', '→'],
        ['\\,', ' '],
        ['\\;', ' '],
      ];

      let matchedSymbol = false;
      for (const [cmd, rep] of symbolMap) {
        if (input.startsWith(cmd, i)) {
          if (cmd === '\\xrightarrow' && input[i + cmd.length] === '{') {
            const label = readBracedGroup(input, i + cmd.length);
            flushText();
            nodes.push(
              <span key={`${keyPrefix}-xarrow-${tokenIdx++}`} className="inline-flex items-center mx-1 text-teal-800 font-medium">
                <span className="text-xs px-1 border-b border-current leading-tight">
                  {parseMathNodes(label.content, `${keyPrefix}-xa-${tokenIdx}`)}
                </span>
                <span aria-hidden="true" className="ml-0.5">→</span>
              </span>
            );
            i = label.nextIndex;
          } else {
            textBuffer += rep;
            i += cmd.length;
          }
          matchedSymbol = true;
          break;
        }
      }
      if (matchedSymbol) continue;
    }

    // Superscripts ^
    if (ch === '^') {
      flushText();
      if (input[i + 1] === '{') {
        const sup = readBracedGroup(input, i + 1);
        nodes.push(
          <sup key={`${keyPrefix}-sup-${tokenIdx++}`} className="text-[0.75em] leading-none">
            {parseMathNodes(sup.content, `${keyPrefix}-sp-${tokenIdx}`)}
          </sup>
        );
        i = sup.nextIndex;
      } else {
        const nextChar = input[i + 1] ?? '';
        nodes.push(
          <sup key={`${keyPrefix}-sup-${tokenIdx++}`} className="text-[0.75em] leading-none">
            {nextChar}
          </sup>
        );
        i += 2;
      }
      continue;
    }

    // Subscripts _
    if (ch === '_') {
      flushText();
      if (input[i + 1] === '{') {
        const sub = readBracedGroup(input, i + 1);
        nodes.push(
          <sub key={`${keyPrefix}-sub-${tokenIdx++}`} className="text-[0.72em] leading-none">
            {parseMathNodes(sub.content, `${keyPrefix}-sb-${tokenIdx}`)}
          </sub>
        );
        i = sub.nextIndex;
      } else {
        const nextChar = input[i + 1] ?? '';
        nodes.push(
          <sub key={`${keyPrefix}-sub-${tokenIdx++}`} className="text-[0.72em] leading-none">
            {nextChar}
          </sub>
        );
        i += 2;
      }
      continue;
    }

    textBuffer += ch;
    i++;
  }

  flushText();
  return nodes;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  return <span className={`leading-relaxed break-words ${className}`}>{parseMathNodes(text, 'm')}</span>;
};
