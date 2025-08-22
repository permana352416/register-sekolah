import { getMenuLink } from './getMenuLink';

/**
 * Shortcut untuk ambil link menu guru (teacher) di Sidebar.
 * Sesuaikan regex dengan label yang dipakai di UI.
 */
export function getTeacherLink() {
  return getMenuLink(/(Menu Guru|Teacher Panel)/i);
}
