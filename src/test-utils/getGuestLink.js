import { getMenuLink } from './getMenuLink';

/**
 * Shortcut untuk ambil link guest (login) di Sidebar.
 */
export function getGuestLink() {
  return getMenuLink(/Masuk|Login/i);
}
