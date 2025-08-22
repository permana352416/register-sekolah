import { screen } from '@testing-library/react';

/**
 * Ambil link berdasarkan nama menu atau regex.
 * @param {string|RegExp} menuName - teks atau pola regex untuk nama menu.
 * @param {boolean} [exact=false] - match persis atau tidak.
 */
export function getMenuLink(menuName, exact = false) {
  const matcher = menuName instanceof RegExp ? menuName : new RegExp(menuName, 'i');
  return screen.getByRole('link', { name: matcher, exact });
}
