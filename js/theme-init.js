/* Runs before the page paints so there is no light/dark flash.
   Order of preference: saved choice, then the visitor's system setting. */
(function () {
  var theme = 'light';
  try {
    theme = localStorage.getItem('theme') ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  } catch (e) {}
  document.documentElement.setAttribute('data-theme', theme);
})();
