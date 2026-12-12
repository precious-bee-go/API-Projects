// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import userEvent from '@testing-library/user-event';
import { renderMenu } from '../menu/render-dom';
import { sampleMenu } from './sample-menu';

let root: HTMLElement;

beforeEach(() => {
  document.body.innerHTML = '<div id="app"></div>';
  root = document.querySelector<HTMLElement>('#app')!;
  renderMenu(root, sampleMenu);
});

const visibleItems = () =>
  [...root.querySelectorAll('li')].filter((li) => !li.hidden);

describe('step 08: render', () => {
  it('the client builds the landmarks, heading and list', () => {
    expect(root.querySelector('header')).not.toBeNull();
    expect(root.querySelector('main')).not.toBeNull();
    expect(root.querySelector('footer')).not.toBeNull();
    expect(root.querySelector('h1')?.textContent).toBe('Chez Maman Suzanne');
    expect(root.querySelector('h2')?.textContent).toBe('Menu');
    expect(root.querySelectorAll('main ul li').length).toBe(4);
  });

  it("keyboard: Tab, Enter on 'Spicy only' keeps the two spicy meals", async () => {
    const user = userEvent.setup();

    await user.tab();
    const button = document.activeElement as HTMLElement;
    expect(button.textContent).toBe('Spicy only');
    expect(button.getAttribute('aria-pressed')).toBe('false');

    await user.keyboard('{Enter}');
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(visibleItems().length).toBe(2);

    await user.keyboard(' ');
    expect(button.getAttribute('aria-pressed')).toBe('false');
    expect(visibleItems().length).toBe(4);
  });
});