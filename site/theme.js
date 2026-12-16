function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
}
try {
  const preferred = localStorage.getItem('llmbenches.theme');
  setTheme(preferred ? preferred === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);
} catch { setTheme(false); }
