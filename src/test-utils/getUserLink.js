import { getMenuLink } from './getMenuLink';

/**
 * Ambil link sesuai role user.
 * @param {string} role - misalnya 'admin', 'guest', 'user'
 */
export function getUserLink(role) {
  switch (role.toLowerCase()) {
    case 'admin':
      return getMenuLink(/(Dashboard|Panel Admin)/i);
    case 'guest':
      return getMenuLink(/Masuk|Login/i);
    default:
      // fallback: coba match role di label link
      return getMenuLink(new RegExp(role, 'i'));
  }
}
