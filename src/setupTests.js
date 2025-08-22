// 📁 src/setupTests.js

// 🧪 Extend expect dengan matcher dari jest-dom
import '@testing-library/jest-dom';

// 🔧 Optional: global mock fallback (bisa ditambah nanti)
globalThis.__APP_ENV__ = 'test';
