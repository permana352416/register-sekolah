# 🧰 Test Utilities

Kumpulan helper untuk mempermudah *testing* komponen dengan pendekatan **modular** dan **role-based**.  
Semua helper di-*export* lewat [`index.js`](./index.js) sehingga bisa diimpor dari satu pintu.

---

## 📦 Daftar Helper

| Helper             | Deskripsi Singkat                                            | Contoh Penggunaan                                    |
|--------------------|--------------------------------------------------------------|------------------------------------------------------|
| `getMenuLink`      | Ambil `<a>`/`<Link>` berdasarkan teks atau regex              | `getMenuLink(/Dashboard/i)`                          |
| `getAdminLink`     | Shortcut link untuk role **admin** di menu                    | `getAdminLink()`                                     |
| `getGuestLink`     | Shortcut link untuk role **guest** (*login*) di menu          | `getGuestLink()`                                     |
| `getUserLink`      | Ambil link sesuai role (`admin`, `guest`, atau custom role)   | `getUserLink('editor')`                              |
| `getTeacherLink`   | Shortcut link untuk role **guru** (*teacher*) di menu         | `getTeacherLink()`                                   |

---

## 🚀 Cara Pakai

```js
import {
  getMenuLink,
  getAdminLink,
  getGuestLink,
  getUserLink,
  getTeacherLink,
} from '../test-utils';
import userEvent from '@testing-library/user-event';

test('navigasi menu sesuai role', async () => {
  await userEvent.click(getAdminLink());      // klik menu admin
  await userEvent.click(getGuestLink());      // klik menu guest
  await userEvent.click(getUserLink('editor'));// klik menu custom role
  await userEvent.click(getTeacherLink());    // klik menu guru
});
