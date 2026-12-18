import './globals.css'

export const metadata = {
  title: 'Masaba Ian Samuel',
  description: 'Portfolio of Masaba Ian Samuel — COO, frontend developer, and UI designer.',
  icons: {
    icon: '/icon.svg',
  },
}

// Tiny script that runs synchronously before the body paints. A saved manual
// preference wins; otherwise the visitor's device preference is used. This
// prevents a theme flash while still allowing the toggle to override system
// preference on every later visit.
const themeBootstrap = `
(function () {
  try {
    var saved = localStorage.getItem('theme');
    var hasSavedTheme = saved === 'light' || saved === 'dark';
    var systemPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = hasSavedTheme ? saved : (systemPrefersDark ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
