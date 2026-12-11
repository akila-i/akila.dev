import { describe, expect, it } from 'vitest';
import { profile } from '../src/data/profile';
import { cardLines, cardToAnsi, cardToHtml } from '../src/lib/card';

describe('curl card', () => {
  const lines = cardLines(profile);

  it('matches the card shown on the page', () => {
    const plain = lines.map((l) => l.map((s) => s.text).join('')).join('\n');
    expect(plain).toBe(
      [
        '',
        '  akila induranga',
        '  senior software engineer, choreo labs (formerly wso2)',
        '  maintainer, openriti (formerly openchoreo)',
        '  observability · kubernetes · platform engineering',
        '',
        '  email     hello@akila.dev',
        '  github    github.com/akila-i',
        '  linkedin  linkedin.com/in/akila-i',
        '  medium    akila-i.medium.com',
        '  yaml      curl akila.dev/akila.yaml',
        '',
        '  ● Ready · OpenToConversations',
      ].join('\n'),
    );
  });

  it('fits an 80-column terminal', () => {
    for (const l of lines) expect(l.map((s) => s.text).join('').length).toBeLessThanOrEqual(80);
  });

  it('colors terminals with ANSI and never leaks HTML', () => {
    const ansi = cardToAnsi(lines);
    expect(ansi).toContain('\x1b[1;33makila induranga\x1b[0m');
    expect(ansi).not.toMatch(/<span/);
  });

  it('escapes HTML output', () => {
    expect(cardToHtml([[{ text: '<b>', tone: 'acc' }]])).toBe('<span class="t-acc">&lt;b&gt;</span>');
  });
});
