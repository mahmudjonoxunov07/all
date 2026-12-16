/* Delay the Week 13 React widget (React runtime ~220 KB) until the visitor
   scrolls near its section. The rest of the portfolio becomes interactive
   without downloading or parsing that JavaScript on first load. */
(function () {
  var target = document.getElementById('react-skills-widget');
  if (!target) return;
  var started = false;

  function mount() {
    if (started) return;
    started = true;
    var css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'week13/dist/assets/portfolio-widget.css?v=1';
    document.head.appendChild(css);
    import('../../week13/dist/assets/portfolio-widget.js?v=1').catch(function () {
      target.textContent = 'The interactive widget could not load.';
    });
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        if (entries.some(function (entry) { return entry.isIntersecting; })) {
          io.disconnect();
          mount();
        }
      },
      { rootMargin: '400px' }
    );
    io.observe(target);
  } else {
    mount();
  }
})();
