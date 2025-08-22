import { getMenuLink } from './getMenuLink';

/**
 * Shortcut untuk ambil link menu admin di Sidebar.
 * Aman jika label berubah (Dashboard, Panel Admin, dsb).
 */
export function getAdminLink() {
  return getMenuLink(/(Dashboard|Panel Admin)/i);
}
