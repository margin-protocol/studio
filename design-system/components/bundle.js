/* @ds-bundle: {"format":4,"namespace":"MP","components":[{"name":"Heading"},{"name":"Button"},{"name":"IconButton"},{"name":"Field"},{"name":"Choice"},{"name":"Segmented"},{"name":"Card"},{"name":"Rows"},{"name":"Nav"},{"name":"Dialog"},{"name":"Toast"},{"name":"Empty"},{"name":"Loading"},{"name":"Reveal"}]} */
/* MARGIN PROTOCOL 元件的行為。沒有相依套件，一般 <script> 載入就好。
   只補 HTML 自己做不到的部分：焦點回到哪裡、念給報讀軟體聽、跳過動畫。 */
(function () {
  'use strict';

  function calm() { return matchMedia('(prefers-reduced-motion: reduce)').matches; }

  /* 目前最上層的地方：對話框打開時，外面的東西都不能按，所以 Toast 要放進對話框裡 */
  function top() {
    var open = document.querySelectorAll('dialog[open].mp-dialog');
    for (var i = open.length - 1; i >= 0; i--) if (open[i].matches(':modal')) return open[i];
    return document.querySelector('.mp') || document.body;
  }

  /* ---- 對話框 ---- */
  function dialog(el, options) {
    var o = options || {}, from = o.opener || document.activeElement, root = document.documentElement;
    if (el.open) return el;
    var close = function () { if (!o.canClose || o.canClose() !== false) el.close(); };
    var onCancel = function (e) { e.preventDefault(); close(); };            /* Esc、手機返回手勢 */
    var onClick = function (e) {
      if (e.target.closest('[data-mp-close]')) return close();
      if (e.target !== el) return;                                           /* 點到外面的遮罩 */
      var r = el.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
    };
    var was = root.style.overflow;
    el.addEventListener('cancel', onCancel);
    el.addEventListener('click', onClick);
    el.addEventListener('close', function () {
      el.removeEventListener('cancel', onCancel);
      el.removeEventListener('click', onClick);
      root.style.overflow = was;
      if (from && from.isConnected && from.focus) from.focus();              /* iPhone 點按鈕不會拿到焦點，所以要自己還回去 */
    }, { once: true });
    el.showModal();
    root.style.overflow = 'hidden';
    return el;
  }

  /* ---- Toast：一次一則 ---- */
  var box, timer;
  function region() {
    if (!box) {
      box = document.createElement('div');
      box.className = 'mp-toasts';
      box.setAttribute('role', 'status');
    }
    var host = top();
    if (box.parentNode !== host) host.appendChild(box);
    return box;
  }
  function toast(message, options) {
    var o = options || {}, r = region(), t = document.createElement('div'), text = document.createElement('span');
    clearTimeout(timer);
    r.setAttribute('role', o.tone === 'danger' ? 'alert' : 'status');
    t.className = 'mp-toast';
    if (o.icon) { var i = document.createElement('i'); i.className = 'mp-i mp-i--' + o.icon; i.setAttribute('aria-hidden', 'true'); t.appendChild(i); }
    text.textContent = message;
    t.appendChild(text);
    var gone = function () {
      clearTimeout(timer);
      if (!t.parentNode) return;
      t.classList.add('is-out');
      setTimeout(function () { t.remove(); }, calm() ? 0 : 160);
    };
    if (o.action) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = o.action;
      b.addEventListener('click', function () { gone(); if (o.onAction) o.onAction(); });
      t.appendChild(b);
    }
    var wait = function () { clearTimeout(timer); if (o.tone !== 'danger' || !o.action) timer = setTimeout(gone, o.ms || (o.action ? 8000 : 4000)); };
    t.addEventListener('pointerenter', function () { clearTimeout(timer); });
    t.addEventListener('pointerleave', wait);
    t.addEventListener('focusin', function () { clearTimeout(timer); });
    t.addEventListener('focusout', wait);
    r.replaceChildren(t);
    wait();
    return gone;
  }

  /* ---- 按鈕：處理中、完成 ---- */
  function busy(btn, work, options) {
    var o = options || {}, html = btn.innerHTML, w = btn.getBoundingClientRect().width;
    btn.style.minWidth = w + 'px';                                           /* 字變短，按鈕也不縮 */
    btn.setAttribute('aria-busy', 'true');
    if (o.busy) btn.textContent = o.busy;
    return Promise.resolve(typeof work === 'function' ? work() : work).then(function (value) {
      btn.removeAttribute('aria-busy');
      btn.innerHTML = '<i class="mp-i" aria-hidden="true"></i><span></span>';
      btn.firstChild.classList.add('mp-i--check');
      btn.lastChild.textContent = o.done || '完成';
      setTimeout(function () { btn.innerHTML = html; btn.style.minWidth = ''; }, 1600);
      return value;
    }, function (error) {
      btn.removeAttribute('aria-busy');
      btn.innerHTML = html;
      btn.style.minWidth = '';
      throw error;
    });
  }

  /* ---- 揭曉：點一下打開，動畫中再點一下直接看結果 ---- */
  function reveal(btn, options) {
    var o = options || {};
    btn.addEventListener('click', function () {
      if (btn.hasAttribute('data-open')) { btn.setAttribute('data-skip', ''); return; }
      btn.setAttribute('data-open', '');
      btn.removeAttribute('aria-label');                                     /* 打開後改念裡面的名字 */
      if (o.onOpen) o.onOpen(btn);
    });
  }

  /* ---- 橫滑的導覽和篩選：把目前那一格捲進來 ---- */
  function center(scroller) {
    var on = scroller.querySelector('[aria-current="page"],[aria-pressed="true"],[aria-selected="true"]');
    if (on) scroller.scrollLeft = on.offsetLeft - scroller.offsetLeft - (scroller.clientWidth - on.offsetWidth) / 2;
  }

  /* 提示文字：Esc 可以先關掉（WCAG 1.4.13） */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.mp-tipbox').forEach(function (b) {
      if (!b.matches(':hover') && !b.contains(document.activeElement)) return;
      b.classList.add('is-off');
      var on = function () { b.classList.remove('is-off'); b.removeEventListener('pointerleave', on); b.removeEventListener('focusout', on); };
      b.addEventListener('pointerleave', on);
      b.addEventListener('focusout', on);
    });
  });

  window.MP = { dialog: dialog, toast: toast, busy: busy, reveal: reveal, center: center, calm: calm };
})();
