/* easyrender 3D & AR module page. Plain JS: no build step. */
(() => {
  // PrestaShop can load this file in the page head, before the button exists.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  function start() {
    var cfg = window.easyrenderAdmin;
    var button = document.getElementById('easyrender-generate');
    if (!cfg || !button) {
      return;
    }
    // Rows drawn at once. A big catalogue is found by searching, not by scrolling.
    var MAX_ROWS = 100;
    button.textContent = cfg.i18n.checking;
    var statusEl = document.getElementById('easyrender-status');
    var detailEl = document.getElementById('easyrender-detail');
    var balanceEl = document.getElementById('easyrender-balance');
    var scopeEl = document.getElementById('easyrender-scope');
    var pickerEl = document.getElementById('easyrender-picker');
    var searchEl = document.getElementById('easyrender-search');
    var listEl = document.getElementById('easyrender-list');
    var showingEl = document.getElementById('easyrender-showing');
    var products = [];
    var picked = new Set();
    var perModel = 0;
    var balance = 0;
    var approved = 0;
    // Models already sent that the balance still has to pay for.
    var owed = 0;
    var isShort = false;
    var isSending = false;
    var timer = null;

    function fmt(template, ...args) {
      return template.replace(/%(\d)\$s|%s/g, (_match, index) =>
        String(args[index ? Number(index) - 1 : 0]),
      );
    }

    function call(step, extra) {
      var body = new URLSearchParams(Object.assign({ step: step }, extra || {}));
      var url = `${cfg.ajaxUrl}${cfg.ajaxUrl.includes('?') ? '&' : '?'}ajax=1`;
      return fetch(url, { method: 'POST', body: body, credentials: 'same-origin' })
        .then((response) => response.json())
        .then((json) => {
          if (!json.success) {
            throw new Error(json.data?.message || 'Request failed');
          }
          return json.data;
        });
    }

    function isPicking() {
      return scopeEl.querySelector('input:checked').value === 'some';
    }

    /** The balance, and a way to top it up when it does not cover what was sent plus what is picked. */
    function showBalance() {
      var wanted = owed + (isPicking() ? picked.size : products.length);
      var covered = perModel ? Math.min(wanted, Math.floor(balance / perModel)) : wanted;
      var lines = [fmt(cfg.i18n.balance, balance)];
      isShort = covered < wanted;
      if (isShort) {
        lines.push(fmt(cfg.i18n.covers, covered, wanted));
      }
      balanceEl.textContent = `${lines.join('. ')} `;
      if (!isShort) {
        return;
      }
      var link = document.createElement('a');
      link.href = cfg.creditsUrl;
      link.target = '_blank';
      link.rel = 'noopener';
      link.className = 'btn btn-default';
      link.textContent = cfg.i18n.addCredits;
      balanceEl.append(link);
    }

    /** The button always states what the click sends and what it costs. */
    function price() {
      var count = isPicking() ? picked.size : products.length;
      pickerEl.hidden = !isPicking();
      approved = count * perModel;
      button.disabled = isSending || count === 0;
      if (products.length === 0) {
        button.textContent = cfg.i18n.nothing;
      } else if (count === 0) {
        button.textContent = cfg.i18n.pickOne;
      } else if (count === 1) {
        button.textContent = fmt(cfg.i18n.generateOne, approved);
      } else {
        button.textContent = fmt(cfg.i18n.generate, count, approved);
      }
      showBalance();
    }

    function draw() {
      var words = searchEl.value.trim().toLowerCase();
      var found = products.filter((product) => product.title.toLowerCase().includes(words));
      // Picked products first, so they stay in view while searching for more.
      found.sort((a, b) => Number(picked.has(b.id)) - Number(picked.has(a.id)));
      var rows = found.slice(0, MAX_ROWS).map((product) => {
        var label = document.createElement('label');
        var box = document.createElement('input');
        box.type = 'checkbox';
        box.value = product.id;
        box.checked = picked.has(product.id);
        label.style.display = 'block';
        label.style.padding = '4px 0';
        label.append(box, ` ${product.title}`);
        return label;
      });
      listEl.replaceChildren(...rows);
      if (found.length === 0) {
        showingEl.textContent = cfg.i18n.noMatch;
      } else {
        showingEl.textContent =
          found.length > rows.length ? fmt(cfg.i18n.showing, rows.length, found.length) : '';
      }
    }

    function show(summary) {
      var lines = [];
      var ready = summary.ready || 0;
      var running = (summary.drafting || 0) + (summary.building || 0);
      if (summary.total) {
        lines.push(fmt(cfg.i18n.progress, ready, running, summary.queued || 0));
      }
      if (summary.needs_credits) {
        lines.push(fmt(cfg.i18n.needsCredit, summary.needs_credits));
      }
      if (summary.needs_info) {
        lines.push(fmt(cfg.i18n.needsInfo, summary.needs_info));
      }
      if (summary.failed) {
        lines.push(fmt(cfg.i18n.failed, summary.failed));
      }
      statusEl.textContent = lines.join(' · ');
      owed = (summary.queued || 0) + (summary.drafting || 0) + (summary.needs_credits || 0);
      return (summary.queued || 0) + running > 0;
    }

    function poll() {
      clearTimeout(timer);
      call('sync')
        .then((data) => {
          var isRunning = show(data.summary);
          balance = data.balance;
          showBalance();
          if (isRunning) {
            timer = setTimeout(poll, 10000);
          } else {
            prepare();
          }
        })
        .catch((error) => {
          detailEl.textContent = `${cfg.i18n.error} ${error.message}`;
          timer = setTimeout(poll, 30000);
        });
    }

    function prepare(problem) {
      clearTimeout(timer);
      call('prepare')
        .then((data) => {
          var isRunning = show(data.summary);
          detailEl.textContent = [problem, data.noPhoto ? fmt(cfg.i18n.noPhoto, data.noPhoto) : '']
            .filter(Boolean)
            .join(' · ');
          products = data.products;
          perModel = data.quote.creditsPerModel;
          balance = data.quote.balance;
          // Drop products that got a model or lost their photo since they were picked.
          var known = new Set(products.map((product) => product.id));
          picked = new Set([...picked].filter((id) => known.has(id)));
          isSending = false;
          scopeEl.hidden = products.length === 0;
          draw();
          price();
          if (isRunning) {
            timer = setTimeout(poll, 10000);
          }
        })
        .catch((error) => {
          button.textContent = cfg.i18n.error;
          detailEl.textContent = error.message;
        });
    }

    function submit(run, isFirst, sentSoFar) {
      var body = { first: isFirst ? 1 : 0, approved: run.approved };
      if (run.ids) {
        body.products = run.ids.join(',');
      }
      return call('submit', body).then((data) => {
        var sent = sentSoFar + data.sent;
        statusEl.textContent = fmt(cfg.i18n.starting, sent);
        return data.remaining > 0 && data.sent > 0 ? submit(run, false, sent) : sent;
      });
    }

    scopeEl.addEventListener('change', price);
    searchEl.addEventListener('input', draw);
    listEl.addEventListener('change', (event) => {
      if (event.target.checked) {
        picked.add(event.target.value);
      } else {
        picked.delete(event.target.value);
      }
      price();
    });

    button.addEventListener('click', () => {
      // What the owner saw when they clicked, whatever they tick while it is being sent.
      var run = { approved: approved, ids: isPicking() ? [...picked] : null };
      clearTimeout(timer);
      isSending = true;
      button.disabled = true;
      submit(run, true, 0)
        .then(() => prepare())
        .catch((error) => prepare(`${cfg.i18n.error} ${error.message}`));
    });

    // Back from buying credits in the other tab: read the new balance and let the waiting models go on.
    window.addEventListener('focus', () => {
      if (isShort && !isSending) {
        prepare();
      }
    });

    prepare();
  }
})();
