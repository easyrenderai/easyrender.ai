import { describe, expect, it } from 'vitest';
import { readShellLayout } from './shell-layout';

describe('saved shell layout', () => {
  it.each([0, 22, 28.8, 48])('restores a valid %s percent drawer at 1000px', (left) => {
    const layout = { left, main: 100 - left };
    expect(readShellLayout(JSON.stringify(layout), 1000)).toEqual(layout);
  });

  it.each([
    null,
    '{broken',
    'null',
    '[]',
    '{}',
    '{"main":100}',
    '{"left":0,"main":80,"right":20}',
    '{"left,main,right":{"layout":[0,80,20]}}',
    '{"left":"28.8","main":71.2}',
    '{"left":null,"main":100}',
    '{"left":1e999,"main":0}',
    '{"left":-1,"main":101}',
    '{"left":101,"main":-1}',
    '{"left":0,"main":0}',
    '{"left":20,"main":60}',
    '{"left":5,"main":95}',
    '{"left":21.999,"main":78.001}',
    '{"left":50,"main":50}',
  ])('ignores malformed, stale or out-of-bounds layout %s', (raw) => {
    expect(readShellLayout(raw, 1000)).toBeNull();
  });

  it('checks percentage sizes against the current group, not the viewport or a previous width', () => {
    const raw = '{"left":20,"main":80}';
    expect(readShellLayout(raw, 1600)).toEqual({ left: 20, main: 80 });
    expect(readShellLayout(raw, 1000)).toBeNull();
    expect(readShellLayout('{"left":40,"main":60}', 550)).toBeNull();
    expect(readShellLayout(raw, 0)).toBeNull();
  });
});
