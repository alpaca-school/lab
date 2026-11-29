import { expect } from '@playwright/test';

// Full-ruby mode for child-facing screens. Call after every relevant state transition.
// Explicit scope and expected visibility prevent a vacuous pass.
export async function auditRuby(page, selector, { allowed = [] } = {}) {
  const report = await page.evaluate(({ selector, allowed }) => {
    const root = document.querySelector(selector);
    if (!root || !root.getClientRects().length) return ['missing or hidden scope: ' + selector];
    const issues = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let checked = 0;
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const el = node.parentElement;
      if (!el || el.closest('script,style,template,noscript,rt,rp,[hidden],[aria-hidden="true"]')) continue;
      if (!el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') continue;
      const value = node.nodeValue.trim();
      if (!value) continue;
      checked++;
      if (/[《》]/u.test(value)) issues.push('unconverted ruby notation: ' + value);
      const ruby = el.closest('ruby');
      if (ruby && [...ruby.querySelectorAll('rt')].some(rt => rt.textContent.trim())) continue;
      const remainder = allowed.reduce((s, word) => word ? s.split(word).join('') : s, value);
      if (/\p{Script=Han}|々/gu.test(remainder)) issues.push('unannotated kanji: ' + value);
    }
    if (!checked) issues.push('no visible text inspected');
    for (const ruby of root.querySelectorAll('ruby')) {
      if (!ruby.getClientRects().length || ruby.closest('[hidden],[aria-hidden="true"]')) continue;
      if (![...ruby.querySelectorAll('rt')].some(rt => rt.textContent.trim())) issues.push('empty or missing rt: ' + ruby.textContent);
    }
    return issues;
  }, { selector, allowed });
  expect(report, 'ruby audit: ' + selector).toEqual([]);
}
