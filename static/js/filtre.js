// Recherche, filtre et tri des articles (page Articles). Pas de dépendance.
(function () {
  var finder = document.querySelector('.finder');
  var list = document.getElementById('list');
  if (!finder || !list) return;
  finder.hidden = false; // sans JavaScript, la liste reste simplement complète

  var items = Array.prototype.slice.call(list.children);
  var q = document.getElementById('q');
  var sort = document.getElementById('sort');
  var n = document.getElementById('n');
  var empty = document.getElementById('empty');
  var state = { cat: '', tag: '', q: '' };

  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  function render() {
    var words = norm(state.q).split(/\s+/).filter(Boolean);
    var shown = 0;
    items.forEach(function (li) {
      var ok = (!state.cat || li.dataset.cat === state.cat)
        && (!state.tag || li.dataset.tags.split('|').indexOf(state.tag) !== -1)
        && words.every(function (w) { return norm(li.dataset.text).indexOf(w) !== -1; });
      li.hidden = !ok;
      if (ok) shown++;
    });
    var key = sort.value;
    items.slice().sort(function (a, b) {
      if (key === 'titre') return a.dataset.titre.localeCompare(b.dataset.titre, 'fr');
      if (key === 'cat') return a.dataset.cat.localeCompare(b.dataset.cat, 'fr') || a.dataset.rang - b.dataset.rang;
      return a.dataset.rang - b.dataset.rang;
    }).forEach(function (li) { list.appendChild(li); });
    var i = 0;
    Array.prototype.forEach.call(list.children, function (li) {
      if (!li.hidden) li.querySelector('.n').textContent = String(++i).padStart(2, '0');
    });
    n.textContent = shown;
    empty.hidden = shown !== 0;
  }

  function choose(group, attr, value) {
    finder.querySelectorAll('[data-' + attr + ']').forEach(function (b) {
      b.classList.toggle('on', b.dataset[attr] === value && (value !== '' || attr === 'cat'));
      b.setAttribute('aria-pressed', b.classList.contains('on'));
    });
  }

  finder.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if ('cat' in b.dataset) { state.cat = b.dataset.cat; choose(null, 'cat', state.cat); }
    if ('tag' in b.dataset) { state.tag = state.tag === b.dataset.tag ? '' : b.dataset.tag; choose(null, 'tag', state.tag); }
    render();
  });
  q.addEventListener('input', function () { state.q = q.value; render(); });
  sort.addEventListener('change', render);
  document.getElementById('reset').addEventListener('click', function () {
    state = { cat: '', tag: '', q: '' }; q.value = ''; choose(null, 'cat', ''); choose(null, 'tag', ''); render();
  });
  choose(null, 'cat', '');
})();
