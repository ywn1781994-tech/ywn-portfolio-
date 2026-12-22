(function () {
  const GH_CFG_KEY = 'portfolio_gh_sync_cfg_v12';
  const SESSION_KEY = 'ak_admin_session_v1';
  const PIN_KEY = 'ak_admin_pin_v1';
  const DATA_KEY_CANDIDATES = ['ak_portfolio_data_v1', 'portfolioData', 'portfolio_data', 'ywn_portfolio_data', 'portfolioState'];

  function isUnlocked() {
    return sessionStorage.getItem(SESSION_KEY) === '1';
  }

  function setDrawerOpen(open) {
    const drawer = document.getElementById('ghSyncDrawer');
    if (!drawer) return;
    drawer.style.setProperty('display', open ? 'block' : 'none', 'important');
  }

  function syncVisibility() {
    const panel = document.getElementById('ghSyncPanel');
    const pinModal = document.getElementById('pinModal');
    const editorDrawer = document.getElementById('editorDrawer');
    if (!panel) return;

    const unlocked = isUnlocked();
    document.body.classList.toggle('admin-unlocked', unlocked);

    const modalOpen = Boolean(pinModal && pinModal.classList.contains('open'));
    const drawerOpen = Boolean(editorDrawer && editorDrawer.classList.contains('open'));

    if (!unlocked) {
      panel.style.setProperty('display', 'none', 'important');
      setDrawerOpen(false);
      return;
    }

    if (drawerOpen && !modalOpen) {
      const editorBody = document.getElementById('editorBody');
      if (editorBody && !editorBody.contains(panel)) {
        editorBody.prepend(panel);
      }
      panel.style.setProperty('display', 'block', 'important');
    } else if (modalOpen) {
      const passForm = document.getElementById('changePassModalForm');
      if (passForm && passForm.parentNode && panel.parentNode !== passForm.parentNode) {
        passForm.parentNode.insertBefore(panel, passForm);
      }
      panel.style.setProperty('display', 'block', 'important');
    } else {
      panel.style.setProperty('display', 'none', 'important');
    }
  }

  function findStoredDataKey() {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || k === GH_CFG_KEY) continue;
      try {
        const val = JSON.parse(localStorage.getItem(k));
        if (val && typeof val === 'object' && (val.profile || val.certificates || val.projects || val.skills)) {
          return k;
        }
      } catch (_) {}
    }
    return DATA_KEY_CANDIDATES[0];
  }

  function loadCfg() {
    try {
      return Object.assign(
        { owner: 'ywn1781994-tech', repo: 't1', branch: 'main', path: 'assets/data/data.json', token: '' },
        JSON.parse(localStorage.getItem(GH_CFG_KEY) || '{}')
      );
    } catch (_) {
      return { owner: 'ywn1781994-tech', repo: 't1', branch: 'main', path: 'assets/data/data.json', token: '' };
    }
  }

  function saveCfg(cfg) {
    try {
      localStorage.setItem(GH_CFG_KEY, JSON.stringify(cfg));
    } catch (_) {}
  }

  function setStatus(msg, isError) {
    const el = document.getElementById('ghSyncStatus');
    if (!el) return;
    el.textContent = msg;
    el.style.color = isError ? '#f87171' : '#34d399';
  }

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary);
  }

  async function pullStaticData(forceReload) {
    const cfg = loadCfg();
    const res = await fetch(`./${cfg.path}?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status} while loading ${cfg.path}`);
    const remoteData = await res.json();
    localStorage.setItem(findStoredDataKey(), JSON.stringify(remoteData));
    if (forceReload) location.reload();
    return remoteData;
  }

  async function commitToGitHub() {
    const cfg = {
      owner: document.getElementById('ghOwner').value.trim(),
      repo: document.getElementById('ghRepo').value.trim(),
      branch: document.getElementById('ghBranch').value.trim() || 'main',
      path: document.getElementById('ghPath').value.trim() || 'assets/data/data.json',
      token: document.getElementById('ghToken').value.trim(),
    };
    saveCfg(cfg);

    if (!cfg.owner || !cfg.repo || !cfg.token) {
      setStatus('Owner, Repo နှင့် GitHub Token ကို ဖြည့်ပေးပါ။', true);
      return;
    }

    const raw = localStorage.getItem(findStoredDataKey());
    const dataObj = raw
      ? JSON.parse(raw)
      : await (await fetch(`./${cfg.path}?t=${Date.now()}`, { cache: 'no-store' })).json();

    const savedPin = localStorage.getItem(PIN_KEY) || '1234';
    dataObj.adminPin = savedPin;

    setStatus('GitHub ဆီသို့ Commit လုပ်နေပါသည်...', false);
    const apiUrl = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents/${cfg.path}`;
    const headers = {
      Authorization: `Bearer ${cfg.token}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
    };

    let sha;
    const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(cfg.branch)}`, { headers });
    if (getRes.ok) {
      sha = (await getRes.json()).sha;
    } else if (getRes.status !== 404) {
      const err = await getRes.json().catch(() => ({}));
      throw new Error(`GET ${getRes.status}: ${err.message || 'Check token/repo access'}`);
    }

    const putRes = await fetch(apiUrl, {
      method: 'PUT',
      headers,
      body: JSON.stringify({
        message: `Update ${cfg.path} via Portfolio Easy Editor (v12)`,
        content: utf8ToBase64(JSON.stringify(dataObj, null, 2)),
        branch: cfg.branch,
        ...(sha ? { sha } : {}),
      }),
    });
    if (!putRes.ok) {
      const err = await putRes.json().catch(() => ({}));
      throw new Error(`PUT ${putRes.status}: ${err.message || 'Commit failed'}`);
    }

    setStatus('Success! GitHub data.json update ဖြစ်ပါပြီ (Vercel auto-deploy စတင်နေပါပြီ)။', false);
  }

  // Document-level click delegation (works even when panel moves between #pinModal and #editorDrawer)
  document.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('#ghSyncToggle');
    if (toggleBtn) {
      e.preventDefault();
      e.stopPropagation();
      if (!isUnlocked()) {
        setStatus('အရင် Admin PIN / Password ဖြင့် Unlock လုပ်ပါ။', true);
        return;
      }
      const drawer = document.getElementById('ghSyncDrawer');
      const isOpen = drawer && getComputedStyle(drawer).display !== 'none';
      setDrawerOpen(!isOpen);
      return;
    }

    if (e.target.closest('#ghSyncClose')) {
      e.preventDefault();
      setDrawerOpen(false);
      return;
    }

    if (e.target.closest('#ghCommitBtn')) {
      e.preventDefault();
      commitToGitHub().catch((err) => setStatus(err.message, true));
      return;
    }

    if (e.target.closest('#ghPullBtn')) {
      e.preventDefault();
      setStatus('Live data.json ဖတ်နေပါသည်...', false);
      pullStaticData(true).catch((err) => setStatus(err.message, true));
    }
  });

  document.addEventListener('DOMContentLoaded', async () => {
    const cfg = loadCfg();
    const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ''; };
    setVal('ghOwner', cfg.owner);
    setVal('ghRepo', cfg.repo);
    setVal('ghBranch', cfg.branch);
    setVal('ghPath', cfg.path);
    setVal('ghToken', cfg.token);

    // Auto-hydrate from static assets/data/data.json if localStorage was cleared
    const key = findStoredDataKey();
    if (!localStorage.getItem(key) && (location.protocol === 'http:' || location.protocol === 'https:')) {
      try {
        await pullStaticData(true);
      } catch (e) {
        console.warn('v12 auto-load data.json skipped:', e.message);
      }
    }

    const pinForm = document.getElementById('pinForm');
    const pinInput = document.getElementById('pinInput');
    if (pinForm && pinInput) {
      pinForm.addEventListener('submit', () => {
        const expected = localStorage.getItem(PIN_KEY) || '1234';
        if (pinInput.value.trim() === expected) {
          sessionStorage.setItem(SESSION_KEY, '1');
          setTimeout(syncVisibility, 0);
        }
      });
    }

    ['pinModal', 'editorDrawer'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        new MutationObserver(syncVisibility).observe(el, { attributes: true, attributeFilter: ['class'] });
      }
    });

    syncVisibility();
  });
})();
