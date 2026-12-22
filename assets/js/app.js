(function () {
    const DATA_KEY = 'ak_portfolio_data_v1';
    const THEME_KEY = 'ak_portfolio_theme_v1';
    const LANG_KEY = 'ak_portfolio_lang_v1';
    const PIN_KEY = 'ak_admin_pin_v1';
    const SESSION_KEY = 'ak_admin_session_v1';

    const blockedOrgs = new Set([
        'independent studio',
        'yangon digital labs',
        'company',
        'ကုမ္ပဏီ'
    ]);

    function cleanOrg(val) {
        const s = String(val || '').trim();
        return blockedOrgs.has(s.toLowerCase()) ? '' : s;
    }

    // __BAKED_DATA_START__
    const defaultData = {
        profile: {
            nameEn: 'Ye Win Naing',
            nameMy: 'ရဲဝင်းနိုင်',
            roleEn: 'Brand & Digital Strategist',
            roleMy: 'Brand & Digital Strategist',
            locationEn: 'Yangon, Myanmar',
            locationMy: 'ရန်ကုန်၊ မြန်မာ',
            badgeEn: 'Ready for selected projects',
            badgeMy: 'ရွေးချယ်ထားသော ပရောဂျက်များအတွက် အဆင်သင့်',
            bioEn: 'I am a Senior Product Designer and Creative Strategist transforming complex ideas into fast web experiences and clear brand systems.',
            bioMy: 'ရှုပ်ထွေးသော အိုင်ဒီယာများကို မြန်ဆန်သော ဝဘ်အတွေ့အကြုံများနှင့် ရှင်းလင်းသော Brand System များအဖြစ် ပြောင်းလဲပေးနေသူ ဖြစ်ပါသည်။',
            email: 'hello@yewinnaing.dev',
            phone: '+95 9 000 000 000',
            viber: '+95 9 000 000 000',
            footerEn: 'Crafted with bilingual support and local-first editing.',
            footerMy: 'မြန်မာ-အင်္ဂလိပ် နှစ်ဘာသာဖြင့် အလွယ်တကူ ပြင်ဆင်နိုင်ရန် တည်ဆောက်ထားသည်။',
            avatarUrl: '',
            stats: { years: '10+', projects: '20+', satisfaction: '98%' }
        },
        skills: [
            { titleEn: 'Product & UI Systems', titleMy: 'Product & UI Systems', descEn: 'Design tokens, accessible components, and responsive web architecture.', descMy: 'Design token များ၊ အသုံးပြုရလွယ်ကူသော Component များနှင့် Responsive ဝဘ်တည်ဆောက်ပုံ။' },
            { titleEn: 'Brand Strategy', titleMy: 'Brand Strategy', descEn: 'Visual identity, typography hierarchy, and bilingual storytelling.', descMy: 'Visual identity၊ စာလုံးအချိုးအစားနှင့် နှစ်ဘာသာ ဇာတ်လမ်းတည်ဆောက်မှု။' },
            { titleEn: 'Frontend Engineering', titleMy: 'Frontend Engineering', descEn: 'Clean HTML/CSS/JS, performance tuning, and offline-ready tools.', descMy: 'သန့်ရှင်းသော HTML/CSS/JS၊ စွမ်းဆောင်ရည်မြှင့်တင်မှုနှင့် Local Tool များ။' }
        ],
        projects: [
            { id: 'p1', category: 'Web', titleEn: 'Yangon Fintech Portal', titleMy: 'ရန်ကုန် Fintech Portal', summaryEn: 'Bilingual merchant dashboard with instant statement exports.', summaryMy: 'မြန်မာ/အင်္ဂလိပ် နှစ်ဘာသာသုံး Dashboard နှင့် Report ထုတ်ယူစနစ်။', outcomeEn: '+42% faster onboarding', outcomeMy: 'Onboarding ၄၂% ပိုမြန်လာသည်' },
            { id: 'p2', category: 'Brand', titleEn: 'Khin Studio Identity', titleMy: 'Khin Studio Identity', summaryEn: 'Editorial brand system and print-ready guidelines.', summaryMy: 'Editorial Brand System နှင့် ပုံနှိပ်လမ်းညွှန်စာအုပ်။', outcomeEn: 'Adopted across 6 markets', outcomeMy: 'ဈေးကွက် ၆ ခုတွင် အသုံးပြုနေသည်' },
            { id: 'p3', category: 'Tools', titleEn: 'Local CV Builder', titleMy: 'Local CV Builder', summaryEn: 'Zero-backend portfolio editor with ZIP export.', summaryMy: 'Server မလိုဘဲ ZIP ဖြင့် Export ထုတ်နိုင်သော Portfolio Editor။', outcomeEn: '100% client-side', outcomeMy: '၁၀၀% Browser ထဲတွင် အလုပ်လုပ်သည်' }
        ],
        experience: [
            { period: '2023 — Present', roleEn: 'Lead Product Designer', roleMy: 'Lead Product Designer', orgEn: '', orgMy: '', detailEn: 'Leading bilingual product design and design systems.', detailMy: 'နှစ်ဘာသာသုံး Product Design နှင့် Design System များကို ဦးဆောင်နေသည်။' },
            { period: '2020 — 2023', roleEn: 'Senior UI/UX Engineer', roleMy: 'Senior UI/UX Engineer', orgEn: '', orgMy: '', detailEn: 'Built responsive web apps and component libraries.', detailMy: 'Responsive ဝဘ်အက်ပ်များနှင့် Component Library များ တည်ဆောက်ခဲ့သည်။' }
        ],
        certificates: [
            { nameEn: 'Google UX Design Certificate', nameMy: 'Google UX Design Certificate', issuerEn: 'Coursera / Google', issuerMy: 'Coursera / Google', year: '2024', credentialUrl: '', imageUrl: '', imagePath: '' },
            { nameEn: 'Meta Front-End Developer', nameMy: 'Meta Front-End Developer', issuerEn: 'Meta', issuerMy: 'Meta', year: '2023', credentialUrl: '', imageUrl: '', imagePath: '' }
        ]
    };
    // __BAKED_DATA_END__

    const i18n = {
        en: {
            navAbout: 'About myself', navSkills: 'Know how', navProjects: 'Projects', navExperience: 'Experience', navCertificates: 'Certificates', navContact: 'Contact',
            viewProjects: 'View projects', printCv: 'Print / Save CV', copyEmail: 'Copy Email',
            skillsHeading: 'Know How & Expertise', projectsHeading: 'Selected Projects', experienceHeading: 'Experience & Education', certificatesHeading: 'Certificates',
            contactHeading: 'Get in Touch', contactSub: "Let's build something meaningful", sendMessage: 'Send Message',
            statYearsLabel: 'Years', statProjectsLabel: 'Projects', statSatisfactionLabel: 'Satisfaction',
            viewCert: 'View Certificate'
        },
        my: {
            navAbout: 'ကိုယ်ရေးအကျဉ်း', navSkills: 'ကျွမ်းကျင်မှု', navProjects: 'ပရောဂျက်များ', navExperience: 'အတွေ့အကြုံ', navCertificates: 'အောင်လက်မှတ်များ', navContact: 'ဆက်သွယ်ရန်',
            viewProjects: 'ပရောဂျက်ကြည့်ရန်', printCv: 'CV Print / သိမ်းရန်', copyEmail: 'Email ကူးယူရန်',
            skillsHeading: 'ကျွမ်းကျင်မှုနှင့် နည်းပညာ', projectsHeading: 'ရွေးချယ်ထားသော ပရောဂျက်များ', experienceHeading: 'လုပ်ငန်းအတွေ့အကြုံနှင့် ပညာရေး', certificatesHeading: 'အောင်လက်မှတ်များ',
            contactHeading: 'ဆက်သွယ်ရန်', contactSub: 'အကျိုးရှိသော ပရောဂျက်တစ်ခု အတူတူတည်ဆောက်ကြမယ်', sendMessage: 'မက်ဆေ့ချ်ပို့မည်',
            statYearsLabel: 'နှစ်အတွေ့အကြုံ', statProjectsLabel: 'ပရောဂျက်များ', statSatisfactionLabel: 'ကျေနပ်မှု',
            viewCert: 'Certificate ကြည့်ရန်'
        }
    };

    let stateData = loadData();
    let currentLang = localStorage.getItem(LANG_KEY) || 'en';
    let currentTheme = localStorage.getItem(THEME_KEY) || 'navy';
    let activeCategory = 'All';
    let activeEditorTab = 'personal';
    let inlineEditEnabled = false;
    let logoClicks = 0;
    let logoTimer = null;

    let imagesDirHandle = null;
    let dataFileHandle = null;

    function sanitizeState(data) {
        const merged = Object.assign(structuredClone(defaultData), data || {});
        merged.profile = Object.assign(structuredClone(defaultData.profile), data?.profile || {});
        merged.profile.stats = Object.assign(structuredClone(defaultData.profile.stats), data?.profile?.stats || {});
        if (Array.isArray(merged.experience)) {
            merged.experience = merged.experience.map(ex => ({
                ...ex,
                orgEn: cleanOrg(ex.orgEn),
                orgMy: cleanOrg(ex.orgMy)
            }));
        }
        if (Array.isArray(merged.certificates)) {
            merged.certificates = merged.certificates.map(c => ({
                ...c,
                imageUrl: c.imageUrl || '',
                imagePath: c.imagePath || ''
            }));
        }
        return merged;
    }

    function loadData() {
        try {
            const raw = localStorage.getItem(DATA_KEY);
            if (!raw) return structuredClone(defaultData);
            const cleaned = sanitizeState(JSON.parse(raw));
            localStorage.setItem(DATA_KEY, JSON.stringify(cleaned));
            return cleaned;
        } catch {
            return structuredClone(defaultData);
        }
    }

    async function writeToDataJsonFile() {
        if (!dataFileHandle) return false;
        try {
            const writable = await dataFileHandle.createWritable();
            await writable.write(JSON.stringify(stateData, null, 2));
            await writable.close();
            return true;
        } catch (err) {
            console.warn('Direct data.json auto-save failed:', err);
            return false;
        }
    }

    function saveData() {
        try {
            stateData = sanitizeState(stateData);
            localStorage.setItem(DATA_KEY, JSON.stringify(stateData));
            const el = document.getElementById('autoSaveStatus');
            if (el) el.textContent = '• Auto-saved (Browser)';
            if (dataFileHandle) {
                writeToDataJsonFile().then(ok => {
                    if (el && ok) el.textContent = '• Auto-saved to data.json ✅';
                });
            }
        } catch (e) {
            console.warn(e);
            showToast('Storage full! Try linking assets/data/data.json or using smaller JPGs.');
        }
    }

    function buildBakedAppJs() {
        const start = '// __BAKED_DATA_START__';
        const end = '// __BAKED_DATA_END__';
        const bakedBlock = `${start}
    const defaultData = ${JSON.stringify(sanitizeState(stateData), null, 8)};
    ${end}`;
        const replaceInCode = (srcCode) => {
            const i1 = srcCode.indexOf(start);
            const i2 = srcCode.indexOf(end);
            if (i1 === -1 || i2 === -1) return null;
            return srcCode.slice(0, i1) + bakedBlock + srcCode.slice(i2 + end.length);
        };
        if (location.protocol === 'http:' || location.protocol === 'https:') {
            return fetch('assets/js/app.js')
                .then(r => r.ok ? r.text() : Promise.reject())
                .then(replaceInCode)
                .catch(() => null);
        }
        return Promise.resolve(bakedBlock);
    }

    function moveArrayItem(arr, index, direction) {
        const newIndex = index + direction;
        if (newIndex < 0 || newIndex >= arr.length) return false;
        const temp = arr[index];
        arr[index] = arr[newIndex];
        arr[newIndex] = temp;
        return true;
    }

    function slugifyFileName(name, index) {
        const base = String(name || ('certificate-' + (index + 1)))
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '')
            .slice(0, 40) || ('cert-' + (index + 1));
        return `cert-${base}.jpg`;
    }

    async function saveFileToImagesFolder(file, fileName) {
        if (imagesDirHandle) {
            const fileHandle = await imagesDirHandle.getFileHandle(fileName, { create: true });
            const writable = await fileHandle.createWritable();
            await writable.write(file);
            await writable.close();
            return true;
        }
        return false;
    }

    function triggerDownloadBlob(blob, fileName) {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = fileName;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    }

    function getAdminPin() { return localStorage.getItem(PIN_KEY) || '1234'; }
    function setAdminPin(pin) { localStorage.setItem(PIN_KEY, pin); }
    function isAdminUnlocked() { return sessionStorage.getItem(SESSION_KEY) === '1'; }
    function unlockEditorSession() {
        sessionStorage.setItem(SESSION_KEY, '1');
        document.body.classList.add('admin-unlocked');
    }
    function lockEditorSession() {
        sessionStorage.removeItem(SESSION_KEY);
        inlineEditEnabled = false;
        document.querySelectorAll('[contenteditable]').forEach(el => el.removeAttribute('contenteditable'));
        document.body.classList.remove('admin-unlocked');
        closeEditorDrawer();
        showToast(currentLang === 'my' ? 'Admin Session Lock ချပြီးပါပြီ။' : 'Admin session locked.');
    }

    function showToast(msg) {
        const toast = document.getElementById('toast');
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(showToast._t);
        showToast._t = setTimeout(() => toast.classList.remove('show'), 3200);
    }

    function copyTextValue(val) {
        const text = String(val || '').trim();
        if (!text) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).catch(() => {});
        }
        showToast('Copied: ' + text);
    }

    function normalizeTel(val) {
        return String(val || '').replace(/[^\d+]/g, '');
    }

    function setTheme(theme) {
        currentTheme = theme === 'forest' ? 'forest' : 'navy';
        document.documentElement.setAttribute('data-theme', currentTheme);
        try { localStorage.setItem(THEME_KEY, 'navy'); } catch {}
    }

    function setLanguage(lang) {
        currentLang = lang === 'my' ? 'my' : 'en';
        document.documentElement.lang = currentLang;
        try { localStorage.setItem(LANG_KEY, currentLang); } catch {}
        document.querySelectorAll('[data-lang-btn]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.langBtn === currentLang);
        });
        renderAll();
    }

    function pick(en, my) {
        return currentLang === 'my' ? (my || en) : (en || my);
    }

    function escapeHtml(str) {
        return String(str || '').replace(/[&<>"']/g, m => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[m]));
    }

    function openCertModal(cert) {
        const imgSrc = cert.imageUrl || cert.imagePath || '';
        if (!imgSrc) return;
        const name = pick(cert.nameEn, cert.nameMy);
        const issuer = pick(cert.issuerEn, cert.issuerMy);
        const year = cert.year ? ' · ' + cert.year : '';
        document.getElementById('certModalTitle').textContent = name;
        document.getElementById('certModalMeta').textContent = issuer + year;
        document.getElementById('certModalImg').src = imgSrc;
        document.getElementById('certModal').classList.add('open');
    }

    function closeCertModal() {
        document.getElementById('certModal').classList.remove('open');
        document.getElementById('certModalImg').src = '';
    }

    function renderAll() {
        const dict = i18n[currentLang];
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            if (dict[key]) el.textContent = dict[key];
        });

        const p = stateData.profile;
        const name = pick(p.nameEn, p.nameMy);
        const role = pick(p.roleEn, p.roleMy);
        const loc = pick(p.locationEn, p.locationMy);
        const badge = pick(p.badgeEn, p.badgeMy);
        const bio = pick(p.bioEn, p.bioMy);

        document.getElementById('navName').textContent = name;
        document.getElementById('cardName').textContent = name;
        document.getElementById('cardRole').textContent = role;
        document.getElementById('cardLocation').textContent = loc;
        document.getElementById('heroBadge').textContent = badge;
        document.getElementById('heroBio').textContent = bio;

        const emailLink = document.getElementById('contactEmailLink');
        emailLink.textContent = p.email;
        emailLink.href = 'mailto:' + encodeURIComponent(p.email);

        const phoneLink = document.getElementById('contactPhoneLink');
        phoneLink.textContent = p.phone || '-';
        phoneLink.href = p.phone ? 'tel:' + normalizeTel(p.phone) : '#contact';

        const viberLink = document.getElementById('contactViberLink');
        viberLink.textContent = p.viber || '-';
        viberLink.href = p.viber ? 'viber://chat?number=' + encodeURIComponent(normalizeTel(p.viber)) : '#contact';

        document.getElementById('footerNote').textContent = pick(p.footerEn, p.footerMy);

        const initials = (p.nameEn || 'YW').split(' ').map(s => s[0]).join('').slice(0, 2).toUpperCase();
        document.getElementById('navBadge').textContent = initials;
        const img = document.getElementById('profileAvatarImg');
        const fallback = document.getElementById('profileAvatarFallback');
        if (p.avatarUrl) {
            img.src = p.avatarUrl;
            img.style.display = 'block';
            fallback.style.display = 'none';
        } else {
            img.style.display = 'none';
            fallback.style.display = 'grid';
            fallback.textContent = initials;
        }

        document.getElementById('statYears').textContent = p.stats.years;
        document.getElementById('statProjects').textContent = p.stats.projects;
        document.getElementById('statSatisfaction').textContent = p.stats.satisfaction;
        document.getElementById('statYearsLabel').textContent = dict.statYearsLabel;
        document.getElementById('statProjectsLabel').textContent = dict.statProjectsLabel;
        document.getElementById('statSatisfactionLabel').textContent = dict.statSatisfactionLabel;

        const skillsGrid = document.getElementById('skillsGrid');
        skillsGrid.innerHTML = stateData.skills.map(s => `
            <article class="card">
                <h3 style="margin:0 0 0.45rem;">${escapeHtml(pick(s.titleEn, s.titleMy))}</h3>
                <p class="muted" style="margin:0;">${escapeHtml(pick(s.descEn, s.descMy))}</p>
            </article>
        `).join('');

        const cats = ['All', ...new Set(stateData.projects.map(pr => pr.category))];
        if (!cats.includes(activeCategory)) activeCategory = 'All';
        const filtersEl = document.getElementById('projectFilters');
        filtersEl.innerHTML = cats.map(c => `
            <button class="filter-btn ${activeCategory === c ? 'active' : ''}" data-cat="${escapeHtml(c)}" type="button">${escapeHtml(c)}</button>
        `).join('');
        filtersEl.querySelectorAll('[data-cat]').forEach(btn => {
            btn.addEventListener('click', () => {
                activeCategory = btn.dataset.cat;
                renderAll();
            });
        });

        const list = activeCategory === 'All'
            ? stateData.projects
            : stateData.projects.filter(pr => pr.category === activeCategory);
        const projectsGrid = document.getElementById('projectsGrid');
        projectsGrid.innerHTML = list.map((pr, idx) => `
            <article class="card" style="cursor:pointer;" data-proj-idx="${idx}">
                <div class="muted" style="font-size:0.78rem;">${escapeHtml(pr.category)}</div>
                <h3 style="margin:0.25rem 0 0.45rem;">${escapeHtml(pick(pr.titleEn, pr.titleMy))}</h3>
                <p class="muted" style="margin:0;">${escapeHtml(pick(pr.summaryEn, pr.summaryMy))}</p>
                <span class="tag" style="align-self:flex-start;margin-top:0.75rem;">${escapeHtml(pick(pr.outcomeEn, pr.outcomeMy))}</span>
            </article>
        `).join('');
        projectsGrid.querySelectorAll('[data-proj-idx]').forEach(card => {
            card.addEventListener('click', () => {
                const pr = list[Number(card.dataset.projIdx)];
                if (!pr) return;
                document.getElementById('modalTitle').textContent = pick(pr.titleEn, pr.titleMy);
                document.getElementById('modalCategory').textContent = pr.category;
                document.getElementById('modalSummary').textContent = pick(pr.summaryEn, pr.summaryMy);
                document.getElementById('modalOutcome').textContent = pick(pr.outcomeEn, pr.outcomeMy);
                document.getElementById('projectModal').classList.add('open');
            });
        });

        const expEl = document.getElementById('experienceList');
        expEl.innerHTML = stateData.experience.map(ex => {
            const org = cleanOrg(pick(ex.orgEn, ex.orgMy));
            const orgHtml = org ? ` · <span class="muted">${escapeHtml(org)}</span>` : '';
            return `
                <div class="timeline-item">
                    <div class="timeline-top">
                        <strong>${escapeHtml(pick(ex.roleEn, ex.roleMy))}${orgHtml}</strong>
                        <span class="muted">${escapeHtml(ex.period)}</span>
                    </div>
                    <p class="muted" style="margin:0.45rem 0 0;">${escapeHtml(pick(ex.detailEn, ex.detailMy))}</p>
                </div>
            `;
        }).join('');

        const certEl = document.getElementById('certificatesGrid');
        const certs = Array.isArray(stateData.certificates) ? stateData.certificates : [];
        certEl.innerHTML = certs.map((c, idx) => {
            const name = escapeHtml(pick(c.nameEn, c.nameMy));
            const issuer = escapeHtml(pick(c.issuerEn, c.issuerMy));
            const year = escapeHtml(c.year || '');
            const url = (c.credentialUrl || '').trim();
            const safeUrl = /^https?:\/\//i.test(url) ? escapeHtml(url) : '';
            const imgSrc = (c.imageUrl || c.imagePath || '').trim();
            const thumbHtml = imgSrc
                ? `<div class="cert-thumb-wrap" data-view-cert="${idx}" title="Click to view full certificate">
                       <img class="cert-thumb" src="${escapeHtml(imgSrc)}" alt="${name}" loading="lazy" />
                   </div>`
                : '';
            const viewBtnHtml = imgSrc
                ? `<button type="button" class="tag" data-view-cert="${idx}">${escapeHtml(dict.viewCert)}</button>`
                : '';
            const credHtml = safeUrl
                ? `<a class="tag" href="${safeUrl}" target="_blank" rel="noopener noreferrer">Credential</a>`
                : '';
            return `
                <article class="card">
                    ${thumbHtml}
                    <div class="muted" style="font-size:0.78rem;">${issuer}${year ? ' · ' + year : ''}</div>
                    <h3 style="margin:0.3rem 0 0.25rem;">${name}</h3>
                    ${(viewBtnHtml || credHtml) ? `<div class="cert-actions">${viewBtnHtml}${credHtml}</div>` : ''}
                </article>
            `;
        }).join('');
        certEl.querySelectorAll('[data-view-cert]').forEach(el => {
            el.addEventListener('click', () => {
                const c = certs[Number(el.dataset.viewCert)];
                if (c) openCertModal(c);
            });
        });
    }

    function openPinModal() {
        document.getElementById('pinInput').value = '';
        document.getElementById('pinForm').style.display = 'grid';
        document.getElementById('changePassModalForm').style.display = 'none';
        document.getElementById('toggleChangePassBtn').textContent = 'Change Password';
        document.getElementById('pinModal').classList.add('open');
        document.getElementById('pinInput').focus();
    }

    function closePinModal() {
        document.getElementById('pinModal').classList.remove('open');
        document.getElementById('changePassModalForm')?.reset();
    }

    function changeAdminPassword(currentVal, nextVal, confirmVal, statusEl) {
        const cur = (currentVal || '').trim();
        const next = (nextVal || '').trim();
        const conf = (confirmVal || '').trim();
        if (cur !== getAdminPin()) {
            const msg = currentLang === 'my' ? 'လက်ရှိ Password / PIN မှားနေပါသည်။' : 'Current PIN / Password is incorrect.';
            if (statusEl) statusEl.textContent = msg;
            showToast(msg);
            return false;
        }
        if (next.length < 4) {
            const msg = currentLang === 'my' ? 'Password အသစ်သည် အနည်းဆုံး ၄ လုံး ရှိရပါမည်။' : 'New PIN / Password must be at least 4 characters.';
            if (statusEl) statusEl.textContent = msg;
            showToast(msg);
            return false;
        }
        if (next !== conf) {
            const msg = currentLang === 'my' ? 'Password အသစ် နှစ်ခု မတူညီပါ။' : 'New PIN / Password confirmation does not match.';
            if (statusEl) statusEl.textContent = msg;
            showToast(msg);
            return false;
        }
        setAdminPin(next);
        const okMsg = currentLang === 'my' ? 'Admin Password ပြောင်းပြီးပါပြီ။' : 'Admin PIN / Password updated.';
        if (statusEl) statusEl.textContent = okMsg;
        showToast(okMsg);
        return true;
    }

    async function linkDataJsonFile() {
        if (!window.showOpenFilePicker) {
            showToast('Browser does not support direct file linking. Use Export JSON instead.');
            return;
        }
        try {
            const [handle] = await window.showOpenFilePicker({
                types: [{ description: 'JSON Data File', accept: { 'application/json': ['.json'] } }],
                multiple: false
            });
            const perm = await handle.requestPermission({ mode: 'readwrite' });
            if (perm !== 'granted') {
                showToast('Write permission denied.');
                return;
            }
            dataFileHandle = handle;
            const ok = await writeToDataJsonFile();
            const statusEl = document.getElementById('dataJsonStatus');
            if (statusEl) {
                statusEl.textContent = ok
                    ? `✅ Auto-saving directly to: ${handle.name}`
                    : `Linked: ${handle.name} (failed to write)`;
            }
            if (ok) showToast(`Linked & auto-saved to ${handle.name}`);
        } catch (err) {
            if (err && err.name !== 'AbortError') showToast('Could not link data.json file.');
        }
    }

    async function linkImagesFolder() {
        if (!window.showDirectoryPicker) {
            showToast('This browser does not support direct folder linking. Uploads will auto-download.');
            return;
        }
        try {
            imagesDirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
            const el = document.getElementById('imagesFolderStatus');
            if (el) el.textContent = `✅ Linked folder: ${imagesDirHandle.name}`;
            showToast(`Linked folder: ${imagesDirHandle.name}`);
        } catch (err) {
            if (err && err.name !== 'AbortError') showToast('Could not link folder.');
        }
    }

    function openEditorDrawer() {
        if (!isAdminUnlocked()) { openPinModal(); return; }
        document.getElementById('editorDrawer').classList.add('open');
        renderEditorTab();
    }
    function closeEditorDrawer() { document.getElementById('editorDrawer').classList.remove('open'); }

    function renderEditorTab() {
        document.querySelectorAll('[data-ed-tab]').forEach(t => {
            t.classList.toggle('active', t.dataset.edTab === activeEditorTab);
        });
        const body = document.getElementById('editorBody');
        const p = stateData.profile;

        if (activeEditorTab === 'personal') {
            body.innerHTML = `
                <div class="ed-group">
                    <div class="ed-group-head"><span class="ed-group-title">Profile Photo</span></div>
                    <div style="display:flex;align-items:center;gap:0.75rem;">
                        ${p.avatarUrl ? `<img src="${escapeHtml(p.avatarUrl)}" alt="Preview" style="width:52px;height:52px;border-radius:14px;object-fit:cover;border:1px solid var(--border);" />` : `<div class="avatar" style="width:52px;height:52px;font-size:1rem;">YW</div>`}
                        <div class="ed-actions-row">
                            <label class="ed-btn ed-btn-ghost" style="cursor:pointer;">Upload Photo<input type="file" id="edAvatarFile" accept="image/*" style="display:none;" /></label>
                            <button class="ed-btn ed-btn-danger" id="edRemoveAvatarBtn" type="button">Remove</button>
                        </div>
                    </div>
                    <input id="edAvatarUrl" value="${escapeHtml(p.avatarUrl || '')}" placeholder="Or paste image URL (https://... or assets/images/avatar.jpg)" />
                </div>
                <div class="ed-group">
                    <div class="ed-group-head"><span class="ed-group-title">Profile (EN / မြန်မာ)</span></div>
                    <input id="edNameEn" value="${escapeHtml(p.nameEn)}" placeholder="Name (EN)" />
                    <input id="edNameMy" value="${escapeHtml(p.nameMy)}" placeholder="Name (MY)" />
                    <input id="edRoleEn" value="${escapeHtml(p.roleEn)}" placeholder="Role (EN)" />
                    <input id="edRoleMy" value="${escapeHtml(p.roleMy)}" placeholder="Role (MY)" />
                    <input id="edLocationEn" value="${escapeHtml(p.locationEn || '')}" placeholder="Location (EN)" />
                    <input id="edLocationMy" value="${escapeHtml(p.locationMy || '')}" placeholder="Location (MY)" />
                    <input id="edEmail" value="${escapeHtml(p.email)}" placeholder="Email" />
                    <input id="edPhone" value="${escapeHtml(p.phone || '')}" placeholder="Phone No" />
                    <input id="edViber" value="${escapeHtml(p.viber || '')}" placeholder="Viber No" />
                    <textarea id="edBioEn" rows="2" placeholder="Bio (EN)">${escapeHtml(p.bioEn)}</textarea>
                    <textarea id="edBioMy" rows="2" placeholder="Bio (MY)">${escapeHtml(p.bioMy)}</textarea>
                    <div class="ed-group-title" style="margin-top:0.25rem;">Stats</div>
                    <div class="ed-grid-3">
                        <input id="edStatYears" value="${escapeHtml(p.stats.years || '')}" placeholder="Years" />
                        <input id="edStatProjects" value="${escapeHtml(p.stats.projects || '')}" placeholder="Projects" />
                        <input id="edStatSatisfaction" value="${escapeHtml(p.stats.satisfaction || '')}" placeholder="Satisfaction" />
                    </div>
                    <button class="ed-btn ed-btn-primary" id="savePersonalBtn" type="button">Save Profile</button>
                </div>
            `;
            document.getElementById('edAvatarFile')?.addEventListener('change', (e) => {
                const file = e.target.files && e.target.files[0];
                if (!file) return;
                if (file.size > 2 * 1024 * 1024) { showToast('Image must be 2MB or smaller.'); return; }
                const reader = new FileReader();
                reader.onload = () => { p.avatarUrl = String(reader.result || ''); saveData(); renderAll(); renderEditorTab(); showToast('Photo uploaded.'); };
                reader.readAsDataURL(file);
            });
            document.getElementById('edRemoveAvatarBtn')?.addEventListener('click', () => {
                p.avatarUrl = ''; saveData(); renderAll(); renderEditorTab(); showToast('Photo removed.');
            });
            document.getElementById('savePersonalBtn').addEventListener('click', () => {
                p.avatarUrl = document.getElementById('edAvatarUrl')?.value.trim() || '';
                p.nameEn = document.getElementById('edNameEn').value.trim() || p.nameEn;
                p.nameMy = document.getElementById('edNameMy').value.trim() || p.nameMy;
                p.roleEn = document.getElementById('edRoleEn').value.trim() || p.roleEn;
                p.roleMy = document.getElementById('edRoleMy').value.trim() || p.roleMy;
                p.locationEn = document.getElementById('edLocationEn').value.trim();
                p.locationMy = document.getElementById('edLocationMy').value.trim();
                p.email = document.getElementById('edEmail').value.trim() || p.email;
                p.phone = document.getElementById('edPhone').value.trim();
                p.viber = document.getElementById('edViber').value.trim();
                p.bioEn = document.getElementById('edBioEn').value.trim() || p.bioEn;
                p.bioMy = document.getElementById('edBioMy').value.trim() || p.bioMy;
                p.stats.years = document.getElementById('edStatYears').value.trim() || p.stats.years;
                p.stats.projects = document.getElementById('edStatProjects').value.trim() || p.stats.projects;
                p.stats.satisfaction = document.getElementById('edStatSatisfaction').value.trim() || p.stats.satisfaction;
                saveData(); renderAll(); showToast(dataFileHandle ? 'Profile saved & synced to data.json!' : 'Profile saved.');
            });
        } else if (activeEditorTab === 'skills') {
            body.innerHTML = `
                <div class="ed-group">
                    <div class="ed-group-head">
                        <span class="ed-group-title">Know How / Skills</span>
                        <button class="ed-btn ed-btn-ghost ed-btn-sm" id="addSkillBtn" type="button">+ Add</button>
                    </div>
                    ${stateData.skills.map((s, i) => `
                        <input data-sk-en="${i}" value="${escapeHtml(s.titleEn)}" placeholder="Title (EN)" />
                        <input data-sk-my="${i}" value="${escapeHtml(s.titleMy)}" placeholder="Title (MY)" />
                        <input data-sk-den="${i}" value="${escapeHtml(s.descEn)}" placeholder="Description (EN)" />
                        <input data-sk-dmy="${i}" value="${escapeHtml(s.descMy)}" placeholder="Description (MY)" />
                        <div class="ed-item-actions">
                            <div class="ed-move-group">
                                <button class="ed-btn ed-btn-ghost ed-btn-sm" data-move-skill-up="${i}" type="button" ${i === 0 ? 'disabled' : ''} title="Move Up">↑</button>
                                <button class="ed-btn ed-btn-ghost ed-btn-sm" data-move-skill-down="${i}" type="button" ${i === stateData.skills.length - 1 ? 'disabled' : ''} title="Move Down">↓</button>
                            </div>
                            <button class="ed-btn ed-btn-danger ed-btn-sm" data-del-skill="${i}" type="button">Remove</button>
                        </div>
                        <hr style="border:0;border-top:1px solid var(--border);width:100%;" />
                    `).join('')}
                    <button class="ed-btn ed-btn-primary" id="saveSkillsBtn" type="button">Save Skills</button>
                </div>
            `;
            document.getElementById('addSkillBtn').addEventListener('click', () => { stateData.skills.push({ titleEn: 'New Skill', titleMy: 'ကျွမ်းကျင်မှုအသစ်', descEn: 'Description', descMy: 'ဖော်ပြချက်' }); saveData(); renderAll(); renderEditorTab(); });
            body.querySelectorAll('[data-move-skill-up]').forEach(btn => btn.addEventListener('click', () => { if (moveArrayItem(stateData.skills, Number(btn.dataset.moveSkillUp), -1)) { saveData(); renderAll(); renderEditorTab(); } }));
            body.querySelectorAll('[data-move-skill-down]').forEach(btn => btn.addEventListener('click', () => { if (moveArrayItem(stateData.skills, Number(btn.dataset.moveSkillDown), 1)) { saveData(); renderAll(); renderEditorTab(); } }));
            body.querySelectorAll('[data-del-skill]').forEach(btn => btn.addEventListener('click', () => { stateData.skills.splice(Number(btn.dataset.delSkill), 1); saveData(); renderAll(); renderEditorTab(); }));
            document.getElementById('saveSkillsBtn').addEventListener('click', () => { stateData.skills.forEach((s, i) => { s.titleEn = document.querySelector(`[data-sk-en="${i}"]`).value; s.titleMy = document.querySelector(`[data-sk-my="${i}"]`).value; s.descEn = document.querySelector(`[data-sk-den="${i}"]`).value; s.descMy = document.querySelector(`[data-sk-dmy="${i}"]`).value; }); saveData(); renderAll(); showToast('Skills saved.'); });
        } else if (activeEditorTab === 'experience') {
            body.innerHTML = `
                <div class="ed-group">
                    <div class="ed-group-head">
                        <span class="ed-group-title">Experience</span>
                        <button class="ed-btn ed-btn-ghost ed-btn-sm" id="addExpBtn" type="button">+ Add</button>
                    </div>
                    ${stateData.experience.map((ex, i) => `
                        <input data-ex-p="${i}" value="${escapeHtml(ex.period)}" placeholder="Period" />
                        <input data-ex-ren="${i}" value="${escapeHtml(ex.roleEn)}" placeholder="Role (EN)" />
                        <input data-ex-rmy="${i}" value="${escapeHtml(ex.roleMy)}" placeholder="Role (MY)" />
                        <input data-ex-den="${i}" value="${escapeHtml(ex.detailEn)}" placeholder="Detail (EN)" />
                        <input data-ex-dmy="${i}" value="${escapeHtml(ex.detailMy || '')}" placeholder="Detail (MY)" />
                        <div class="ed-item-actions">
                            <div class="ed-move-group">
                                <button class="ed-btn ed-btn-ghost ed-btn-sm" data-move-exp-up="${i}" type="button" ${i === 0 ? 'disabled' : ''} title="Move Up">↑</button>
                                <button class="ed-btn ed-btn-ghost ed-btn-sm" data-move-exp-down="${i}" type="button" ${i === stateData.experience.length - 1 ? 'disabled' : ''} title="Move Down">↓</button>
                            </div>
                            <button class="ed-btn ed-btn-danger ed-btn-sm" data-del-exp="${i}" type="button">Remove</button>
                        </div>
                        <hr style="border:0;border-top:1px solid var(--border);width:100%;" />
                    `).join('')}
                    <button class="ed-btn ed-btn-primary" id="saveExpBtn" type="button">Save Experience</button>
                </div>
            `;
            document.getElementById('addExpBtn').addEventListener('click', () => { stateData.experience.unshift({ period: '2026', roleEn: 'Role', roleMy: 'ရာထူး', orgEn: '', orgMy: '', detailEn: 'Details', detailMy: 'အသေးစိတ်' }); saveData(); renderAll(); renderEditorTab(); });
            body.querySelectorAll('[data-move-exp-up]').forEach(btn => btn.addEventListener('click', () => { if (moveArrayItem(stateData.experience, Number(btn.dataset.moveExpUp), -1)) { saveData(); renderAll(); renderEditorTab(); } }));
            body.querySelectorAll('[data-move-exp-down]').forEach(btn => btn.addEventListener('click', () => { if (moveArrayItem(stateData.experience, Number(btn.dataset.moveExpDown), 1)) { saveData(); renderAll(); renderEditorTab(); } }));
            body.querySelectorAll('[data-del-exp]').forEach(btn => btn.addEventListener('click', () => { stateData.experience.splice(Number(btn.dataset.delExp), 1); saveData(); renderAll(); renderEditorTab(); }));
            document.getElementById('saveExpBtn').addEventListener('click', () => { stateData.experience.forEach((ex, i) => { ex.period = document.querySelector(`[data-ex-p="${i}"]`).value; ex.roleEn = document.querySelector(`[data-ex-ren="${i}"]`).value; ex.roleMy = document.querySelector(`[data-ex-rmy="${i}"]`).value; ex.detailEn = document.querySelector(`[data-ex-den="${i}"]`).value; ex.detailMy = document.querySelector(`[data-ex-dmy="${i}"]`).value; }); saveData(); renderAll(); showToast('Experience saved.'); });
        } else if (activeEditorTab === 'certificates') {
            const folderStatus = imagesDirHandle
                ? `✅ Linked folder: ${escapeHtml(imagesDirHandle.name)}`
                : 'Not linked yet (uploads will auto-download .jpg so you can drop it in assets/images/)';
            body.innerHTML = `
                <div class="ed-group">
                    <div class="ed-group-head">
                        <span class="ed-group-title">Auto-Save Folder (assets/images)</span>
                    </div>
                    <div class="ed-actions-row">
                        <button class="ed-btn ed-btn-ghost ed-btn-sm" id="linkImagesFolderBtn" type="button">📁 Link assets/images Folder</button>
                    </div>
                    <div class="ed-help" id="imagesFolderStatus">${folderStatus}</div>
                </div>
                <div class="ed-group">
                    <div class="ed-group-head">
                        <span class="ed-group-title">Certificates</span>
                        <button class="ed-btn ed-btn-ghost ed-btn-sm" id="addCertBtn" type="button">+ Add</button>
                    </div>
                    ${stateData.certificates.map((c, i) => {
                        const previewSrc = c.imageUrl || c.imagePath || '';
                        return `
                        <input data-cert-nen="${i}" value="${escapeHtml(c.nameEn)}" placeholder="Certificate Name (EN)" />
                        <input data-cert-nmy="${i}" value="${escapeHtml(c.nameMy)}" placeholder="Certificate Name (MY)" />
                        <input data-cert-ien="${i}" value="${escapeHtml(c.issuerEn)}" placeholder="Issuer (EN)" />
                        <input data-cert-imy="${i}" value="${escapeHtml(c.issuerMy)}" placeholder="Issuer (MY)" />
                        <input data-cert-yr="${i}" value="${escapeHtml(c.year || '')}" placeholder="Year" />
                        <input data-cert-url="${i}" value="${escapeHtml(c.credentialUrl || '')}" placeholder="Credential URL (optional)" />
                        <div class="ed-cert-upload-row">
                            ${previewSrc ? `<img class="ed-cert-preview" src="${escapeHtml(previewSrc)}" alt="Preview" />` : `<div class="ed-cert-preview" style="display:grid;place-items:center;font-size:0.65rem;color:var(--text-muted);">NO IMG</div>`}
                            <div style="flex:1;min-width:140px;display:grid;gap:0.35rem;">
                                <div class="ed-actions-row">
                                    <label class="ed-btn ed-btn-ghost ed-btn-sm" style="cursor:pointer;">
                                        Upload .jpg
                                        <input type="file" data-cert-file="${i}" accept=".jpg,.jpeg,image/jpeg" style="display:none;" />
                                    </label>
                                    ${previewSrc ? `<button class="ed-btn ed-btn-danger ed-btn-sm" data-clear-cert-img="${i}" type="button">Clear Img</button>` : ''}
                                </div>
                                <input data-cert-path="${i}" value="${escapeHtml(c.imagePath || '')}" placeholder="assets/images/cert-example.jpg" style="padding:0.4rem 0.6rem;font-size:0.78rem;" />
                            </div>
                        </div>
                        <div class="ed-item-actions">
                            <div class="ed-move-group">
                                <button class="ed-btn ed-btn-ghost ed-btn-sm" data-move-cert-up="${i}" type="button" ${i === 0 ? 'disabled' : ''} title="Move Up">↑</button>
                                <button class="ed-btn ed-btn-ghost ed-btn-sm" data-move-cert-down="${i}" type="button" ${i === stateData.certificates.length - 1 ? 'disabled' : ''} title="Move Down">↓</button>
                            </div>
                            <button class="ed-btn ed-btn-danger ed-btn-sm" data-del-cert="${i}" type="button">Remove</button>
                        </div>
                        <hr style="border:0;border-top:1px solid var(--border);width:100%;" />
                    `;
                    }).join('')}
                    <button class="ed-btn ed-btn-primary" id="saveCertBtn" type="button">Save Certificates</button>
                </div>
            `;

            document.getElementById('linkImagesFolderBtn')?.addEventListener('click', linkImagesFolder);

            body.querySelectorAll('[data-cert-file]').forEach(input => {
                input.addEventListener('change', async (e) => {
                    const idx = Number(input.dataset.certFile);
                    const file = e.target.files && e.target.files[0];
                    if (!file) return;
                    if (!/jpe?g$/i.test(file.name) && file.type !== 'image/jpeg') {
                        showToast('Please select a .jpg / .jpeg image file.');
                        return;
                    }
                    if (file.size > 3 * 1024 * 1024) {
                        showToast('Image must be 3MB or smaller.');
                        return;
                    }
                    const cert = stateData.certificates[idx];
                    const fileName = slugifyFileName(cert.nameEn || cert.nameMy, idx);
                    const relPath = `assets/images/${fileName}`;

                    let savedToFolder = false;
                    try {
                        savedToFolder = await saveFileToImagesFolder(file, fileName);
                    } catch (err) {
                        console.warn('Direct folder save failed:', err);
                    }

                    const reader = new FileReader();
                    reader.onload = () => {
                        cert.imageUrl = String(reader.result || '');
                        cert.imagePath = relPath;
                        saveData();
                        renderAll();
                        renderEditorTab();
                        if (savedToFolder) {
                            showToast(`Auto-saved to ${imagesDirHandle.name}/${fileName}`);
                        } else {
                            triggerDownloadBlob(file, fileName);
                            showToast(`Uploaded! Saved copy as ${fileName} (move to assets/images/).`);
                        }
                    };
                    reader.readAsDataURL(file);
                });
            });

            body.querySelectorAll('[data-clear-cert-img]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const idx = Number(btn.dataset.clearCertImg);
                    stateData.certificates[idx].imageUrl = '';
                    stateData.certificates[idx].imagePath = '';
                    saveData(); renderAll(); renderEditorTab();
                    showToast('Certificate image cleared.');
                });
            });

            document.getElementById('addCertBtn').addEventListener('click', () => { stateData.certificates.unshift({ nameEn: 'New Certificate', nameMy: 'အောင်လက်မှတ်အသစ်', issuerEn: 'Organization', issuerMy: 'အဖွဲ့အစည်း', year: '2026', credentialUrl: '', imageUrl: '', imagePath: '' }); saveData(); renderAll(); renderEditorTab(); });
            body.querySelectorAll('[data-move-cert-up]').forEach(btn => btn.addEventListener('click', () => { if (moveArrayItem(stateData.certificates, Number(btn.dataset.moveCertUp), -1)) { saveData(); renderAll(); renderEditorTab(); } }));
            body.querySelectorAll('[data-move-cert-down]').forEach(btn => btn.addEventListener('click', () => { if (moveArrayItem(stateData.certificates, Number(btn.dataset.moveCertDown), 1)) { saveData(); renderAll(); renderEditorTab(); } }));
            body.querySelectorAll('[data-del-cert]').forEach(btn => btn.addEventListener('click', () => { stateData.certificates.splice(Number(btn.dataset.delCert), 1); saveData(); renderAll(); renderEditorTab(); }));
            document.getElementById('saveCertBtn').addEventListener('click', () => {
                stateData.certificates.forEach((c, i) => {
                    c.nameEn = document.querySelector(`[data-cert-nen="${i}"]`).value;
                    c.nameMy = document.querySelector(`[data-cert-nmy="${i}"]`).value;
                    c.issuerEn = document.querySelector(`[data-cert-ien="${i}"]`).value;
                    c.issuerMy = document.querySelector(`[data-cert-imy="${i}"]`).value;
                    c.year = document.querySelector(`[data-cert-yr="${i}"]`).value;
                    c.credentialUrl = document.querySelector(`[data-cert-url="${i}"]`).value;
                    c.imagePath = document.querySelector(`[data-cert-path="${i}"]`).value.trim();
                });
                saveData(); renderAll(); showToast('Certificates saved.');
            });
        } else if (activeEditorTab === 'projects') {
            body.innerHTML = `
                <div class="ed-group">
                    <div class="ed-group-head">
                        <span class="ed-group-title">Projects</span>
                        <button class="ed-btn ed-btn-ghost ed-btn-sm" id="addProjBtn" type="button">+ Add</button>
                    </div>
                    ${stateData.projects.map((pr, i) => `
                        <input data-pr-c="${i}" value="${escapeHtml(pr.category)}" placeholder="Category" />
                        <input data-pr-ten="${i}" value="${escapeHtml(pr.titleEn)}" placeholder="Title (EN)" />
                        <input data-pr-tmy="${i}" value="${escapeHtml(pr.titleMy)}" placeholder="Title (MY)" />
                        <input data-pr-sen="${i}" value="${escapeHtml(pr.summaryEn || '')}" placeholder="Summary (EN)" />
                        <input data-pr-smy="${i}" value="${escapeHtml(pr.summaryMy || '')}" placeholder="Summary (MY)" />
                        <input data-pr-oen="${i}" value="${escapeHtml(pr.outcomeEn)}" placeholder="Outcome (EN)" />
                        <input data-pr-omy="${i}" value="${escapeHtml(pr.outcomeMy || '')}" placeholder="Outcome (MY)" />
                        <div class="ed-item-actions">
                            <div class="ed-move-group">
                                <button class="ed-btn ed-btn-ghost ed-btn-sm" data-move-proj-up="${i}" type="button" ${i === 0 ? 'disabled' : ''} title="Move Up">↑</button>
                                <button class="ed-btn ed-btn-ghost ed-btn-sm" data-move-proj-down="${i}" type="button" ${i === stateData.projects.length - 1 ? 'disabled' : ''} title="Move Down">↓</button>
                            </div>
                            <button class="ed-btn ed-btn-danger ed-btn-sm" data-del-proj="${i}" type="button">Remove</button>
                        </div>
                        <hr style="border:0;border-top:1px solid var(--border);width:100%;" />
                    `).join('')}
                    <button class="ed-btn ed-btn-primary" id="saveProjBtn" type="button">Save Projects</button>
                </div>
            `;
            document.getElementById('addProjBtn').addEventListener('click', () => { stateData.projects.unshift({ id: 'p_' + Date.now(), category: 'Web', titleEn: 'New Project', titleMy: 'ပရောဂျက်အသစ်', summaryEn: 'Summary', summaryMy: 'အကျဉ်းချုပ်', outcomeEn: 'Impact', outcomeMy: 'ရလဒ်' }); saveData(); renderAll(); renderEditorTab(); });
            body.querySelectorAll('[data-move-proj-up]').forEach(btn => btn.addEventListener('click', () => { if (moveArrayItem(stateData.projects, Number(btn.dataset.moveProjUp), -1)) { saveData(); renderAll(); renderEditorTab(); } }));
            body.querySelectorAll('[data-move-proj-down]').forEach(btn => btn.addEventListener('click', () => { if (moveArrayItem(stateData.projects, Number(btn.dataset.moveProjDown), 1)) { saveData(); renderAll(); renderEditorTab(); } }));
            body.querySelectorAll('[data-del-proj]').forEach(btn => btn.addEventListener('click', () => { stateData.projects.splice(Number(btn.dataset.delProj), 1); saveData(); renderAll(); renderEditorTab(); }));
            document.getElementById('saveProjBtn').addEventListener('click', () => { stateData.projects.forEach((pr, i) => { pr.category = document.querySelector(`[data-pr-c="${i}"]`).value || 'Web'; pr.titleEn = document.querySelector(`[data-pr-ten="${i}"]`).value; pr.titleMy = document.querySelector(`[data-pr-tmy="${i}"]`).value; pr.summaryEn = document.querySelector(`[data-pr-sen="${i}"]`).value; pr.summaryMy = document.querySelector(`[data-pr-smy="${i}"]`).value; pr.outcomeEn = document.querySelector(`[data-pr-oen="${i}"]`).value; pr.outcomeMy = document.querySelector(`[data-pr-omy="${i}"]`).value; }); saveData(); renderAll(); showToast('Projects saved.'); });
        } else {
            const dataStatusText = dataFileHandle
                ? `✅ Auto-saving directly to: ${escapeHtml(dataFileHandle.name)}`
                : 'Not linked yet. Link assets/data/data.json or use Baked app.js for file:// persistence.';
            body.innerHTML = `
                <div class="ed-group">
                    <div class="ed-group-head"><span class="ed-group-title">Direct Auto-Save (assets/data/data.json)</span></div>
                    <div class="ed-actions-row">
                        <button class="ed-btn ed-btn-primary" id="linkDataJsonBtn" type="button">🔗 Link data.json (Auto-Save)</button>
                        <button class="ed-btn ed-btn-ghost" id="edImportJsonBtn" type="button">Import JSON</button>
                    </div>
                    <input type="file" id="edImportJsonFile" accept=".json,application/json" style="display:none;" />
                    <div class="ed-help" id="dataJsonStatus">${dataStatusText}</div>
                </div>
                <div class="ed-group">
                    <div class="ed-group-head"><span class="ed-group-title">Permanent Default (Zero History Loss)</span></div>
                    <div class="ed-actions-row">
                        <button class="ed-btn ed-btn-primary" id="edDownloadBakedJsBtn" type="button">💾 Download app.js (Baked Data)</button>
                    </div>
                    <div class="ed-help">Replaces assets/js/app.js so even clearing browser history on file:// keeps your data.</div>
                </div>
                <div class="ed-group">
                    <div class="ed-group-head"><span class="ed-group-title">Admin PIN / Password</span></div>
                    <input type="password" id="edCurrentPin" placeholder="Current PIN / Password" />
                    <input type="password" id="edNewPin" placeholder="New PIN / Password (min 4 chars)" />
                    <input type="password" id="edConfirmPin" placeholder="Confirm New PIN / Password" />
                    <div class="ed-actions-row">
                        <button class="ed-btn ed-btn-primary" id="edChangePinBtn" type="button">Update PIN</button>
                        <button class="ed-btn ed-btn-ghost" id="edResetPinDefaultBtn" type="button">Reset to Default (1234)</button>
                    </div>
                    <div class="ed-help" id="edPinStatus">Default PIN is 1234. Saved in this browser.</div>
                </div>
                <div class="ed-group">
                    <div class="ed-group-head"><span class="ed-group-title">Admin Session</span></div>
                    <button class="ed-btn ed-btn-danger" id="edLockSessionBtn" type="button">🔒 Lock Editor Session</button>
                </div>
                <div class="ed-group">
                    <div class="ed-group-head"><span class="ed-group-title">Export &amp; Backup</span></div>
                    <div class="ed-actions-row">
                        <button class="ed-btn ed-btn-primary" id="edDownloadHtmlBtn" type="button">Download HTML</button>
                        <button class="ed-btn ed-btn-ghost" id="edExportJsonBtn" type="button">Export JSON</button>
                    </div>
                </div>
            `;
            document.getElementById('linkDataJsonBtn')?.addEventListener('click', linkDataJsonFile);
            document.getElementById('edImportJsonBtn')?.addEventListener('click', () => document.getElementById('edImportJsonFile')?.click());
            document.getElementById('edImportJsonFile')?.addEventListener('change', (e) => {
                const file = e.target.files && e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                    try {
                        const imported = JSON.parse(String(reader.result || '{}'));
                        stateData = sanitizeState(imported);
                        saveData();
                        renderAll();
                        showToast('Imported data.json successfully!');
                    } catch {
                        showToast('Invalid JSON file.');
                    }
                };
                reader.readAsText(file);
            });
            document.getElementById('edDownloadBakedJsBtn')?.addEventListener('click', async () => {
                const baked = await buildBakedAppJs();
                if (!baked) {
                    showToast('Could not build baked app.js. Use Export JSON instead.');
                    return;
                }
                const isSnippetOnly = (location.protocol !== 'http:' && location.protocol !== 'https:');
                const fileName = isSnippetOnly ? 'defaultData-snippet.js' : 'app.js';
                triggerDownloadBlob(new Blob([baked], { type: 'application/javascript;charset=utf-8' }), fileName);
                showToast(isSnippetOnly
                    ? 'Downloaded defaultData-snippet.js! Paste it into assets/js/app.js between __BAKED_DATA_START__ & END.'
                    : 'Downloaded app.js with your data baked in!');
            });
            const pinStatus = document.getElementById('edPinStatus');
            document.getElementById('edChangePinBtn')?.addEventListener('click', () => {
                if (changeAdminPassword(document.getElementById('edCurrentPin')?.value, document.getElementById('edNewPin')?.value, document.getElementById('edConfirmPin')?.value, pinStatus)) {
                    document.getElementById('edCurrentPin').value = '';
                    document.getElementById('edNewPin').value = '';
                    document.getElementById('edConfirmPin').value = '';
                }
            });
            document.getElementById('edResetPinDefaultBtn')?.addEventListener('click', () => {
                if ((document.getElementById('edCurrentPin')?.value || '').trim() !== getAdminPin()) { pinStatus.textContent = 'Enter your current PIN first.'; return; }
                setAdminPin('1234'); pinStatus.textContent = 'PIN reset to default (1234).'; showToast('PIN reset to 1234.');
            });
            document.getElementById('edLockSessionBtn')?.addEventListener('click', lockEditorSession);
            document.getElementById('edDownloadHtmlBtn')?.addEventListener('click', () => {
                const blob = new Blob(['<!DOCTYPE html>\n' + document.documentElement.outerHTML], { type: 'text/html;charset=utf-8' });
                triggerDownloadBlob(blob, 'index.html');
            });
            document.getElementById('edExportJsonBtn')?.addEventListener('click', () => {
                const blob = new Blob([JSON.stringify(stateData, null, 2)], { type: 'application/json' });
                triggerDownloadBlob(blob, 'data.json');
            });
        }
    }

    // Events
    document.querySelectorAll('[data-lang-btn]').forEach(btn => btn.addEventListener('click', () => setLanguage(btn.dataset.langBtn)));
    document.getElementById('printCvBtn').addEventListener('click', () => window.print());
    document.getElementById('copyEmailBtn').addEventListener('click', () => copyTextValue(stateData.profile.email));
    document.querySelectorAll('[data-copy-target]').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.copyTarget;
            if (target === 'phone') copyTextValue(stateData.profile.phone);
            else if (target === 'viber') copyTextValue(stateData.profile.viber);
            else copyTextValue(stateData.profile.email);
        });
    });
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault(); e.target.reset();
        showToast(currentLang === 'my' ? 'မက်ဆေ့ချ် ပို့ပြီးပါပြီ။' : 'Message sent.');
    });
    document.getElementById('closeModalBtn').addEventListener('click', () => document.getElementById('projectModal').classList.remove('open'));
    document.getElementById('closeCertModalBtn').addEventListener('click', closeCertModal);
    document.getElementById('certModal').addEventListener('click', (e) => { if (e.target.id === 'certModal') closeCertModal(); });
    document.getElementById('openEditorBtn').addEventListener('click', openEditorDrawer);
    document.getElementById('closeEditorBtn').addEventListener('click', closeEditorDrawer);
    document.getElementById('pinCancelBtn').addEventListener('click', closePinModal);
    document.getElementById('toggleChangePassBtn').addEventListener('click', () => {
        const passForm = document.getElementById('changePassModalForm');
        const loginForm = document.getElementById('pinForm');
        const btn = document.getElementById('toggleChangePassBtn');
        const showChange = passForm.style.display === 'none';
        passForm.style.display = showChange ? 'grid' : 'none';
        loginForm.style.display = showChange ? 'none' : 'grid';
        btn.textContent = showChange ? 'Back to Login' : 'Change Password';
    });
    document.getElementById('changePassModalForm').addEventListener('submit', (e) => {
        e.preventDefault();
        if (changeAdminPassword(document.getElementById('modalCurrentPin').value, document.getElementById('modalNewPin').value, document.getElementById('modalConfirmPin').value, document.getElementById('modalPassStatus'))) {
            e.target.reset();
            setTimeout(() => document.getElementById('toggleChangePassBtn').click(), 700);
        }
    });
    document.getElementById('modalResetPinBtn').addEventListener('click', () => {
        if ((document.getElementById('modalCurrentPin').value || '').trim() !== getAdminPin()) { document.getElementById('modalPassStatus').textContent = 'Enter your current PIN first.'; return; }
        setAdminPin('1234'); document.getElementById('modalPassStatus').textContent = 'PIN reset to default (1234).'; showToast('PIN reset to 1234.');
    });
    document.getElementById('pinForm').addEventListener('submit', (e) => {
        e.preventDefault();
        if (document.getElementById('pinInput').value.trim() === getAdminPin()) {
            closePinModal(); unlockEditorSession(); openEditorDrawer(); showToast('Admin unlocked.');
        } else { showToast('Incorrect PIN / Password.'); }
    });
    document.querySelectorAll('[data-ed-tab]').forEach(tab => tab.addEventListener('click', () => { activeEditorTab = tab.dataset.edTab; renderEditorTab(); }));
    document.getElementById('toggleInlineEditBtn').addEventListener('click', () => {
        inlineEditEnabled = !inlineEditEnabled;
        ['heroTitle', 'heroBio', 'cardName', 'cardRole', 'cardLocation'].forEach(id => {
            const el = document.getElementById(id);
            if (inlineEditEnabled) el.setAttribute('contenteditable', 'true');
            else el.removeAttribute('contenteditable');
        });
        showToast(inlineEditEnabled ? 'Inline edit enabled.' : 'Inline edit disabled.');
    });

    document.getElementById('brandLogo').addEventListener('click', () => {
        logoClicks += 1; clearTimeout(logoTimer);
        logoTimer = setTimeout(() => { logoClicks = 0; }, 700);
        if (logoClicks >= 3) { logoClicks = 0; openPinModal(); }
    });
    window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'e') { e.preventDefault(); openPinModal(); }
        if (e.key === 'Escape') { closePinModal(); closeEditorDrawer(); closeCertModal(); document.getElementById('projectModal').classList.remove('open'); }
    });

    async function init() {
        setTheme(currentTheme);
        try {
            const res = await fetch('assets/data/data.json?t=' + Date.now(), { cache: 'no-store' });
            if (res.ok) {
                const ext = await res.json();
                if (ext.adminPin) {
                    localStorage.setItem(PIN_KEY, String(ext.adminPin));
                }
                if (!localStorage.getItem(DATA_KEY)) {
                    stateData = sanitizeState(ext);
                }
            }
        } catch (e) {}
        setLanguage(currentLang);
        if (isAdminUnlocked() || new URLSearchParams(location.search).get('admin') === 'true') {
            if (isAdminUnlocked()) document.body.classList.add('admin-unlocked');
            else openPinModal();
        }
    }
    init();
})();
