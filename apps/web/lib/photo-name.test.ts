import { describe, expect, it } from 'vitest';
import { nameFromPhoto } from './photo-name';

describe('nameFromPhoto', () => {
  it('turns a product file name into a readable name', () => {
    expect(nameFromPhoto('oak-side-table.jpg')).toBe('oak side table');
    expect(nameFromPhoto('Velvet_Armchair_Green.PNG')).toBe('Velvet Armchair Green');
  });

  it('gives no name for camera, paste and screenshot defaults', () => {
    expect(nameFromPhoto('IMG_4021.jpg')).toBeNull();
    expect(nameFromPhoto('image.png')).toBeNull();
    expect(nameFromPhoto('PXL_20261202_101244.webp')).toBeNull();
    expect(nameFromPhoto('Screenshot 2026-12-02 at 10.12.44.png')).toBeNull();
    expect(nameFromPhoto('1234.jpg')).toBeNull();
    expect(nameFromPhoto('.jpg')).toBeNull();
  });

  it('keeps a real name that starts with a generic word', () => {
    expect(nameFromPhoto('photo-studio-lamp.jpg')).toBe('photo studio lamp');
  });

  it('caps the name at 120 characters', () => {
    expect(nameFromPhoto(`${'a'.repeat(200)}.jpg`)).toHaveLength(120);
  });
});
