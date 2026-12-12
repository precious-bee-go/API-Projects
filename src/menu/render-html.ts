import type { MenuItem, VendorMenu } from '../lib/menu.ts';
import { tagline } from '../lib/menu.ts';
import { formatFcfa, formatPhone } from '../lib/money.ts';

const ENTITIES: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
};

// Data becomes text, never markup: "<" in a name turns into "&lt;".
export function escapeHtml(text: string): string {
    return text.replace(/[&<>"']/g, (char) => ENTITIES[char] ?? char);
}

function row(item: MenuItem): string {
    const price = formatFcfa(item.priceFcfa);
    return `<li>
  <span>${escapeHtml(item.name)}</span>
  <data value="${item.priceFcfa}">${escapeHtml(price)}</data>
</li>`;
}

export function renderMenuPage(menu: VendorMenu): string {
    const items = menu.items.map(row).join('\n');
    return `<header>
  <h1>${escapeHtml(menu.vendor.name)}</h1>
  <p>${escapeHtml(tagline(menu))}</p>
</header>
<main>
  <h2 id="menu-title">Menu</h2>
  <ul aria-labelledby="menu-title">
${items}
  </ul>
</main>
<footer>
  <p>Order by phone: ${escapeHtml(formatPhone(menu.vendor.phone))}</p>
</footer>`;
}