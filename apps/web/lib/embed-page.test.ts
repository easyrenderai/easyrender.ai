import { describe, expect, it } from 'vitest';
import { config } from '@/proxy';
import { embedMessagePage, embedPage } from './embed-page';

const input = {
  locale: 'es',
  name: 'Oak "chair" <script>alert(1)</script>',
  src: '/api/renders/r1/model?view=1&v=2',
  errorText: 'No se pudo cargar',
  noWebglText: 'Los "gráficos" están desactivados',
};

describe('the page a shop frames to show a model', () => {
  it('shows the model with its name, in the shop language', () => {
    const html = embedPage(input);
    expect(html).toContain('<html lang="es">');
    expect(html).toContain('src="/api/renders/r1/model?view=1&amp;v=2"');
    expect(html).toContain('No se pudo cargar');
    expect(html).toContain('data-no-webgl="Los &quot;gráficos&quot; están desactivados"');
  });

  it('never runs a product name as code', () => {
    for (const html of [embedPage(input), embedMessagePage('es', input.name)]) {
      expect(html).not.toContain('<script>alert');
      expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
    }
  });

  it('loads nothing from another site', () => {
    expect(embedPage(input)).not.toMatch(/https?:\/\//);
  });

  it('stays out of the proxy, which would set cookies inside the shop', () => {
    const matcher = new RegExp(`^${config.matcher[0]}$`);
    expect(matcher.test('/embed/r1')).toBe(false);
    expect(matcher.test('/embed/model-viewer.js')).toBe(false);
    expect(matcher.test('/ar/r1')).toBe(true);
  });
});
