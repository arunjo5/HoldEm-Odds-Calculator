import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, afterEach, vi } from 'vitest';
import { Info } from './Info.jsx';

// jsdom lays nothing out, so the icon's box and the viewport width are given
function renderAt({ left, viewport }) {
  vi.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(viewport);
  render(<Info label="VPIP" text="How often you put chips in." />);
  const wrap = document.querySelector('.st-info');
  wrap.getBoundingClientRect = () => ({ left, width: 14, top: 0, right: left + 14, bottom: 14, height: 14, x: left, y: 0 });
  return wrap;
}
const shift = (wrap) => wrap.style.getPropertyValue('--tip-shift');

afterEach(() => { vi.restoreAllMocks(); });

describe('Info', () => {
  it('names the button after the figure and points it at the tip', () => {
    renderAt({ left: 600, viewport: 1440 });
    const btn = screen.getByRole('button', { name: 'How VPIP is calculated' });
    const tip = screen.getByRole('tooltip');
    expect(tip.textContent).toBe('How often you put chips in.');
    expect(btn).toHaveAttribute('aria-describedby', tip.id);
  });

  it('leaves the tip centered when there is room on both sides', () => {
    const wrap = renderAt({ left: 600, viewport: 1440 });
    fireEvent.mouseEnter(wrap);
    expect(shift(wrap)).toBe('0px');
  });

  it('slides it right when the icon sits near the left edge', () => {
    const wrap = renderAt({ left: 70, viewport: 393 }); // centered, the 250px tip would start at -48
    fireEvent.mouseEnter(wrap);
    expect(shift(wrap)).toBe('56px'); // to 8px from the edge
  });

  it('slides it left when the icon sits near the right edge', () => {
    const wrap = renderAt({ left: 330, viewport: 393 }); // centered, it would end at 462
    fireEvent.mouseEnter(wrap);
    expect(shift(wrap)).toBe('-77px'); // ends 8px short of the edge
  });

  it('places it on keyboard focus as well', () => {
    const wrap = renderAt({ left: 70, viewport: 393 });
    fireEvent.focus(screen.getByRole('button'));
    expect(shift(wrap)).toBe('56px');
  });

  it('pins a tip wider than the screen to the left margin', () => {
    const wrap = renderAt({ left: 100, viewport: 200 }); // the tip caps at 184px
    fireEvent.mouseEnter(wrap);
    expect(shift(wrap)).toBe('-7px'); // 107 - 92 = 15, back to 8
  });
});
