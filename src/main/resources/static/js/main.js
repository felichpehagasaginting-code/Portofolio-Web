(function () {
    const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const EASE = 'cubic-bezier(.2,.8,.2,1)';

    const stage = document.getElementById('stage');
    const frame = document.getElementById('frame');
    const plate = document.getElementById('plate');
    const wm = document.getElementById('wm');
    const cut = document.getElementById('cut');
    const badge = document.getElementById('badge');
    const badgeHit = document.getElementById('badge-hit');
    const scriptEl = document.getElementById('script');
    const caseplate = document.getElementById('caseplate');
    const laptopRig = document.querySelector('.laptop-rig');
    const screen = document.getElementById('screen');
    const flash = document.getElementById('flash');

    const mWm = document.getElementById('m-wm');
    const mScript = document.getElementById('m-script');
    const mBadge = document.getElementById('m-badge');
    const scrollHint = document.getElementById('scroll-hint');

    const ticket = document.getElementById('ticket');
    const ticketTitle = document.getElementById('ticket-title');
    const ticketR1 = document.getElementById('ticket-r1');
    const ticketR2 = document.getElementById('ticket-r2');
    const ticketR3 = document.getElementById('ticket-r3');

    const caseDesc = document.getElementById('case-desc');
    const descKey = document.getElementById('desc-key');
    const descText = document.getElementById('desc-text');
    const descNum = document.getElementById('desc-num');
    const caseDotsWrap = document.getElementById('case-dots');
    const btnJsonMobile = document.getElementById('btn-json-mobile');

    const shelfTrack = document.getElementById('shelf-track');
    const shelfCount = document.getElementById('shelf-count');
    const captionTitle = document.getElementById('caption-title');
    const captionHint = document.getElementById('caption-hint');

    const bookReader = document.getElementById('book-reader');
    const readerVol = document.getElementById('reader-vol');
    const readerEndpoint = document.getElementById('reader-endpoint');
    const readerTitle = document.getElementById('reader-title');
    const readerDesc = document.getElementById('reader-desc');
    const readerChips = document.getElementById('reader-chips');
    const readerCmd = document.getElementById('reader-cmd');
    const readerJsonBtn = document.getElementById('reader-json-btn');
    const readerJsonBox = document.getElementById('reader-json-box');
    const readerJsonStatus = document.getElementById('reader-json-status');
    const readerJsonPre = document.getElementById('reader-json-pre');
    const readerJsonClose = document.getElementById('reader-json-close');
    const btnReaderClose = document.getElementById('btn-reader-close');

    const btnAddBook = document.getElementById('btn-add-book');
    const addBookModal = document.getElementById('add-book-modal');
    const addBookForm = document.getElementById('add-book-form');
    const addBookStatus = document.getElementById('add-book-status');
    const btnAddClose = document.getElementById('btn-add-close');
    const btnAddSubmit = document.getElementById('btn-add-submit');

    const btnStudio = document.getElementById('btn-studio');
    const btnPortfolio = document.getElementById('btn-portfolio');
    const btnDossier = document.getElementById('btn-dossier');
    const btnContact = document.getElementById('btn-contact');
    const centreLogo = document.getElementById('centre-logo');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');

    const bioDesc = document.getElementById('hero-bio-desc');
    const btnBioMore = document.getElementById('btn-bio-more');
    const sheetDossier = document.getElementById('sheet-dossier');
    const sheetContact = document.getElementById('sheet-contact');
    const portraitImg = document.getElementById('hero-portrait-img');

    function buildCaseEntry(el, idx) {
        const id = el.getAttribute('data-id') || String(idx + 1);
        const judul = el.getAttribute('data-judul') || `Proyek ${idx + 1}`;
        const deskripsi = el.getAttribute('data-deskripsi') || '';
        const teknologi = el.getAttribute('data-teknologi') || 'Spring Boot';
        const words = judul.replace(/[-_]+/g, ' ').trim().split(/\s+/);
        const shortTitle = words.slice(0, 2).join(' ').toUpperCase();
        const slug = words.slice(0, 2).join(' ').toLowerCase();
        return {
            el,
            id,
            rawTitle: judul,
            rawDesc: deskripsi,
            rawTech: teknologi,
            title: shortTitle,
            rows: [`PROYEK #${id}`, 'D4 TRPL / PORTOFOLIO', teknologi.toUpperCase()],
            key: `// ${slug}`,
            text: `— ${deskripsi}`
        };
    }

    const cases = Array.from(document.querySelectorAll('.book-item')).map(buildCaseEntry);
    const caseDots = [];

    function addCaseDot(idx, c) {
        if (!caseDotsWrap) return;
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'case-dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Proyek ${idx + 1}: ${c.title}`);
        dot.addEventListener('click', (e) => {
            e.stopPropagation();
            if (mode === 'case' && !activeSheet) {
                swapTo(idx, idx > cur ? 1 : -1);
            }
        });
        caseDotsWrap.appendChild(dot);
        caseDots.push(dot);
    }

    cases.forEach((c, idx) => addCaseDot(idx, c));

    // Clone badge for mobile UI layer
    if (badge && mBadge) {
        const clone = badge.cloneNode(true);
        clone.removeAttribute('id');
        clone.classList.remove('pre');
        const hitClone = clone.querySelector('.hit');
        if (hitClone) hitClone.remove();
        mBadge.appendChild(clone);
    }

    let mode = 'hero';
    let cur = 0;
    let busy = false;
    let activeSheet = null;
    let swayAnim = null;
    let wheelLockUntil = 0;
    let lastFocusedEl = null;

    function dur(ms) {
        return RM ? 0 : ms;
    }

    function setBusy(state) {
        busy = state;
        document.body.classList.toggle('busy', state);
    }

    function runAnim(el, keyframes, opts, keepCancelable) {
        if (!el) return { finished: Promise.resolve() };
        el.getAnimations().forEach((a) => {
            if (a === swayAnim) return;
            try {
                a.commitStyles();
            } catch (e) {
                // ignore
            }
            a.cancel();
        });
        const anim = el.animate(keyframes, opts);
        if (!keepCancelable && opts && opts.fill === 'forwards') {
            anim.finished.then(() => {
                try {
                    anim.commitStyles();
                    anim.cancel();
                } catch (e) {
                    // ignore
                }
            }).catch(() => {});
        }
        return anim;
    }

    function syncHash() {
        let nextHash = '';
        if (activeSheet === 'dossier') nextHash = '#dossier';
        else if (activeSheet === 'contact') nextHash = '#contacts';
        else if (mode === 'case') nextHash = '#portfolio';

        const base = window.location.pathname + window.location.search;
        if (window.location.hash !== nextHash) {
            window.history.replaceState(null, '', base + nextHash);
        }
    }

    function updateNavCurrent() {
        btnStudio.classList.toggle('is-current', !activeSheet && mode === 'hero');
        btnPortfolio.classList.toggle('is-current', !activeSheet && mode === 'case');
        btnDossier.classList.toggle('is-current', activeSheet === 'dossier');
        btnContact.classList.toggle('is-current', activeSheet === 'contact');
    }

    function isMobile() {
        return window.innerWidth <= 820;
    }

    function updateViewportUnit() {
        const W = window.innerWidth;
        const H = window.innerHeight;
        const n = isMobile() ? (W / 430) : Math.min(W / 1440, H / 900);
        document.documentElement.style.setProperty('--n', `${n}px`);
    }

    function fitHero(p) {
        if (isMobile()) return;
        const W = window.innerWidth;
        const H = window.innerHeight;
        const { x, y, s } = p;
        const vl = Math.max(0, -x / s);
        const vr = Math.min(1440, (W - x) / s);
        const pad = 18 / s;

        wm.style.left = `${vl + 0.6 * pad}px`;
        wm.style.width = `${Math.max(400, vr - vl - 1.2 * pad)}px`;

        const badgeLeft = Math.min(986, vr - pad - 417);
        const vb = Math.min(810, (H - y) / s);
        const badgeTop = Math.min(-165, vb - 56 / s - 935);
        badge.style.left = `${badgeLeft}px`;
        badge.style.top = `${badgeTop}px`;

        scriptEl.style.left = `${vl + pad + 70}px`;
    }

    function pose(m) {
        const W = window.innerWidth;
        const H = window.innerHeight;
        if (!isMobile()) {
            const cover = Math.max(W / 1440, H / 810);
            const u = Math.min(W / 1440, H / 900);
            if (m === 'hero') {
                const s = cover;
                const x = (W - 1440 * s) / 2;
                const y = 0;
                return { x, y, s };
            }
            const top = 74 * u;
            const fitH = (H - top - 34 * u) / (762 - 79);
            const fitW = Math.max(0.45, (W - 560 * u) / 1056);
            const s = Math.min(fitH, fitW);
            const x = (W - 1440 * s) / 2;
            const y = top - 79 * s + Math.max(0, (H - top - 34 * u - (762 - 79) * s) * 0.4);
            return { x, y, s };
        }

        if (m === 'hero') {
            const s = Math.min(W / 650, (0.62 * H) / 810);
            const x = W / 2 - 720 * s;
            const y = H - 790 * s;
            return { x, y, s };
        }

        const navH = 0.022 * H + 42 + 22;
        const th = ticket.offsetHeight || 150;
        const dh = caseDesc.offsetHeight || 110;
        const uiBottom = 58 + th + 14 + Math.max(76, dh) + 14;
        const s = Math.min((W - 28) / 960, Math.max(0.24, (H - navH - uiBottom) / (762 - 84)));
        const x = W / 2 - 720 * s;
        const y = H - navH - 762 * s;
        return { x, y, s };
    }

    function place(m) {
        updateViewportUnit();
        const mob = isMobile();
        frame.classList.toggle('d-fade', !mob);
        frame.classList.toggle('m-fade', mob);

        if (mob) {
            const th = ticket.offsetHeight || 150;
            document.documentElement.style.setProperty('--th', `${th}px`);
            const mbW = mBadge ? mBadge.offsetWidth : window.innerWidth * 0.27;
            document.documentElement.style.setProperty('--mbs', String(mbW / 582));
        }

        const p = pose(m);
        frame.style.transform = `translate(${p.x}px, ${p.y}px) scale(${p.s})`;
        frame.classList.toggle('m-case', m === 'case');
        stage.classList.toggle('m-case', m === 'case');
        if (m === 'hero') {
            fitHero(p);
        }
    }

    // Hero Bio Expand Toggle
    if (btnBioMore && bioDesc) {
        btnBioMore.addEventListener('click', (e) => {
            e.stopPropagation();
            const expanded = bioDesc.classList.toggle('is-expanded');
            btnBioMore.setAttribute('aria-expanded', String(expanded));
            btnBioMore.textContent = expanded ? 'Ringkas' : 'Selengkapnya';
        });
    }

    // Lanyard Idle Sway + Drag-Spring Physics + Tap to Contact
    function startSway() {
        if (RM || !badge) return;
        if (swayAnim) swayAnim.cancel();
        swayAnim = badge.animate(
            [{ transform: 'rotate(-1.1deg)' }, { transform: 'rotate(1.1deg)' }],
            { duration: 3200, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' }
        );
    }

    function stopSway() {
        if (swayAnim) {
            swayAnim.cancel();
            swayAnim = null;
        }
    }

    if (badgeHit) {
        let dragging = false;
        let dragStartX = 0;
        let dragStartY = 0;
        let maxMoved = 0;
        let curRot = 0;
        let curPull = 0;

        badgeHit.addEventListener('pointerenter', () => {
            if (RM || mode !== 'hero' || busy || activeSheet || dragging) return;
            badge.animate(
                [
                    { transform: 'rotate(0deg)' },
                    { transform: 'rotate(-5deg)', offset: 0.28 },
                    { transform: 'rotate(3.5deg)', offset: 0.6 },
                    { transform: 'rotate(-1.5deg)', offset: 0.82 },
                    { transform: 'rotate(0deg)' }
                ],
                { duration: 1200, easing: 'ease-out', composite: 'add' }
            );
        });

        badgeHit.addEventListener('pointerdown', (e) => {
            if (mode !== 'hero' || busy || activeSheet) return;
            dragging = true;
            dragStartX = e.clientX;
            dragStartY = e.clientY;
            maxMoved = 0;
            curRot = 0;
            curPull = 0;
            stopSway();
            badgeHit.style.cursor = 'grabbing';
            badgeHit.setPointerCapture(e.pointerId);
        });

        badgeHit.addEventListener('pointermove', (e) => {
            if (!dragging) return;
            const dx = e.clientX - dragStartX;
            const dy = e.clientY - dragStartY;
            maxMoved = Math.max(maxMoved, Math.hypot(dx, dy));
            curRot = Math.max(-14, Math.min(14, -dx / 16));
            curPull = Math.max(-8, Math.min(18, dy * 0.12));
            badge.style.transform = `translateY(${curPull}px) rotate(${curRot}deg)`;
        });

        function releaseBadge() {
            if (!dragging) return;
            dragging = false;
            badgeHit.style.cursor = 'grab';
            const wasTap = maxMoved < 6;
            badge.style.transform = '';

            if (!RM && !wasTap) {
                const rebound = badge.animate(
                    [
                        { transform: `translateY(${curPull}px) rotate(${curRot}deg)` },
                        { transform: `translateY(${-curPull * 0.25}px) rotate(${-curRot * 0.45}deg)`, offset: 0.45 },
                        { transform: `translateY(0px) rotate(${curRot * 0.18}deg)`, offset: 0.75 },
                        { transform: 'translateY(0px) rotate(0deg)' }
                    ],
                    { duration: 760, easing: 'cubic-bezier(.2,.8,.2,1)' }
                );
                rebound.onfinish = () => {
                    if (!isMobile() && mode === 'hero') startSway();
                };
            } else {
                if (!isMobile() && mode === 'hero') startSway();
                if (wasTap) openSheet('contact', badgeHit);
            }
        }

        badgeHit.addEventListener('pointerup', releaseBadge);
        badgeHit.addEventListener('pointercancel', releaseBadge);
    }

    if (mBadge) {
        mBadge.addEventListener('click', () => {
            if (mode === 'hero' && !busy && !activeSheet) {
                openSheet('contact', mBadge);
            }
        });
    }

    // Initial Entrance (WAAPI)
    function runEntrance() {
        if (document.body.dataset.in === '1') return;
        document.body.dataset.in = '1';

        const tags = [btnStudio, btnPortfolio, btnDossier, btnContact];
        document.querySelectorAll('.pre').forEach((el) => el.classList.remove('pre'));

        if (RM) {
            scrollHint.style.opacity = '0.85';
            updateNavCurrent();
            return;
        }

        tags.forEach((tag, i) => {
            runAnim(
                tag,
                [
                    { opacity: 0, transform: 'translateY(-40px) rotate(-4deg)' },
                    { opacity: 1, transform: 'none' }
                ],
                { duration: 700, delay: 120 + i * 80, easing: 'cubic-bezier(.3,1.5,.5,1)', fill: 'both' }
            );
        });

        const activeWm = isMobile() ? mWm : wm;
        const activeScript = isMobile() ? mScript : scriptEl;
        const activeBadge = isMobile() ? mBadge : badge;

        runAnim(
            activeWm,
            [
                { opacity: 0, transform: 'translateY(60px)', clipPath: 'inset(100% 0 0 0)' },
                { opacity: 1, transform: 'none', clipPath: 'inset(0 0 0 0)' }
            ],
            { duration: 1100, delay: 260, easing: EASE, fill: 'both' }
        );

        runAnim(
            activeScript,
            [
                { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
                { opacity: 1, clipPath: 'inset(0 0 0 0)' }
            ],
            { duration: 900, delay: 900, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both' }
        );

        const drop = runAnim(
            activeBadge,
            [
                { opacity: 0, transform: 'translateY(-120%) rotate(8deg)', offset: 0 },
                { opacity: 1, transform: 'translateY(0) rotate(-3deg)', offset: 0.6 },
                { opacity: 1, transform: 'translateY(0) rotate(1.6deg)', offset: 0.8 },
                { opacity: 1, transform: 'translateY(0) rotate(0deg)', offset: 1 }
            ],
            { duration: 1400, delay: 620, easing: EASE, fill: 'both' }
        );
        drop.onfinish = () => {
            if (!isMobile() && mode === 'hero') startSway();
        };

        runAnim(
            scrollHint,
            [{ opacity: 0 }, { opacity: 0.85 }],
            { duration: 600, delay: 1450, easing: EASE, fill: 'both' }
        );

        updateNavCurrent();
    }

    // Bookshelf & Ticket Sync
    function pullBook(i) {
        cases.forEach((c, idx) => {
            const pulled = idx === i;
            c.el.classList.toggle('is-pulled', pulled);
            c.el.setAttribute('aria-selected', String(pulled));
        });

        const active = cases[i];
        if (active) {
            if (captionTitle) captionTitle.textContent = active.rawTitle;
            if (captionHint) captionHint.textContent = `VOL. ${String(i + 1).padStart(2, '0')} · Klik "Buka README" untuk dokumentasi lengkap`;
            active.el.scrollIntoView({ inline: 'center', block: 'nearest', behavior: RM ? 'auto' : 'smooth' });
        }

        if (bookReader && !bookReader.hidden) {
            populateReader(i);
        }
    }

    function fillCase(i) {
        if (!cases.length) return;
        const c = cases[i];
        ticketTitle.textContent = c.title;
        ticketR1.textContent = c.rows[0];
        ticketR2.textContent = c.rows[1];
        ticketR3.textContent = c.rows[2];
        descKey.textContent = c.key;
        descText.textContent = c.text;
        const total = String(cases.length).padStart(2, '0');
        const idxStr = String(i + 1).padStart(2, '0');
        descNum.textContent = `${idxStr} / ${total}`;
        btnPrev.classList.toggle('dim', i === 0);

        if (shelfCount) {
            shelfCount.textContent = `${cases.length} BUKU`;
        }

        caseDots.forEach((dot, idx) => {
            const active = idx === i;
            dot.classList.toggle('is-active', active);
            dot.setAttribute('aria-selected', String(active));
        });

        pullBook(i);

        if (isMobile()) {
            requestAnimationFrame(() => place('case'));
        }
    }

    function populateReader(i) {
        const c = cases[i];
        if (!c) return;
        const vol = String(i + 1).padStart(2, '0');
        readerVol.textContent = `README.md · VOL. ${vol}`;
        readerEndpoint.textContent = `GET /api/projects/${c.id}`;
        readerTitle.textContent = c.rawTitle;
        readerDesc.textContent = c.rawDesc;
        readerCmd.textContent = `http GET :8080/api/projects/${c.id}`;

        readerChips.innerHTML = '';
        c.rawTech.split(',').map((t) => t.trim()).filter(Boolean).forEach((tech) => {
            const chip = document.createElement('span');
            chip.className = 'reader-chip';
            chip.textContent = tech;
            readerChips.appendChild(chip);
        });

        if (readerJsonBox) readerJsonBox.hidden = true;
    }

    function openBookReader(i) {
        if (!bookReader || !cases[i]) return;
        populateReader(i);
        bookReader.hidden = false;
        if (!RM) {
            runAnim(
                bookReader,
                [{ opacity: 0, transform: 'translateY(18px) scale(0.97)' }, { opacity: 1, transform: 'none' }],
                { duration: 340, easing: EASE, fill: 'both' }
            );
        }
    }

    function closeBookReader() {
        if (!bookReader || bookReader.hidden) return;
        bookReader.hidden = true;
        if (readerJsonBox) readerJsonBox.hidden = true;
    }

    async function inspectCurrentJson() {
        const c = cases[cur];
        if (!c) return;
        if (bookReader && bookReader.hidden) {
            openBookReader(cur);
        }
        if (!readerJsonBox || !readerJsonStatus || !readerJsonPre) return;

        readerJsonBox.hidden = false;
        readerJsonStatus.textContent = `GET /api/projects/${c.id} ...`;
        readerJsonPre.textContent = 'Memuat respons JSON...';

        try {
            const res = await fetch(`/api/projects/${c.id}`);
            const data = await res.json();
            readerJsonStatus.textContent = `HTTP ${res.status} · GET /api/projects/${c.id}`;
            readerJsonPre.textContent = JSON.stringify(data, null, 2);
        } catch (err) {
            readerJsonStatus.textContent = `ERR · GET /api/projects/${c.id}`;
            readerJsonPre.textContent = 'Gagal mengambil respons dari server.';
        }
    }

    function attachBookListeners(el) {
        el.addEventListener('click', (e) => {
            if (mode !== 'case' || activeSheet) return;
            const openBtn = e.target.closest('.btn-open-readme');
            const idx = Number(el.getAttribute('data-case-index'));
            if (openBtn) {
                e.stopPropagation();
                if (idx !== cur) swapTo(idx, idx > cur ? 1 : -1);
                openBookReader(idx);
                return;
            }
            if (idx === cur) {
                openBookReader(idx);
            } else {
                swapTo(idx, idx > cur ? 1 : -1);
            }
        });

        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const idx = Number(el.getAttribute('data-case-index'));
                if (idx === cur) openBookReader(idx);
                else swapTo(idx, idx > cur ? 1 : -1);
            }
        });
    }

    cases.forEach((c) => attachBookListeners(c.el));

    if (btnReaderClose) btnReaderClose.addEventListener('click', closeBookReader);
    if (readerJsonBtn) readerJsonBtn.addEventListener('click', inspectCurrentJson);
    if (readerJsonClose) {
        readerJsonClose.addEventListener('click', () => {
            if (readerJsonBox) readerJsonBox.hidden = true;
        });
    }
    if (btnJsonMobile) {
        btnJsonMobile.addEventListener('click', (e) => {
            e.stopPropagation();
            if (mode === 'case') inspectCurrentJson();
        });
    }

    // Quick Add Book Modal (POST /api/projects)
    if (btnAddBook && addBookModal) {
        btnAddBook.addEventListener('click', () => {
            addBookModal.hidden = false;
            if (addBookStatus) {
                addBookStatus.className = 'add-status';
                addBookStatus.textContent = '';
            }
            const firstInput = addBookModal.querySelector('input');
            if (firstInput) requestAnimationFrame(() => firstInput.focus());
        });
    }
    if (btnAddClose && addBookModal) {
        btnAddClose.addEventListener('click', () => {
            addBookModal.hidden = true;
        });
    }

    if (addBookForm && addBookStatus && btnAddSubmit) {
        addBookForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const payload = {
                judul: addBookForm.judul.value.trim(),
                deskripsi: addBookForm.deskripsi.value.trim(),
                teknologi: addBookForm.teknologi.value.trim()
            };

            addBookStatus.className = 'add-status';
            addBookStatus.textContent = 'Menyimpan ke server...';
            btnAddSubmit.disabled = true;

            try {
                const res = await fetch('/api/projects', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                if (res.status === 201) {
                    const created = await res.json();
                    const newIdx = cases.length;
                    const vol = String(newIdx + 1).padStart(2, '0');
                    const el = document.createElement('article');
                    el.className = 'book-item';
                    el.setAttribute('data-case-index', String(newIdx));
                    el.setAttribute('data-id', String(created.id));
                    el.setAttribute('data-judul', created.judul);
                    el.setAttribute('data-deskripsi', created.deskripsi);
                    el.setAttribute('data-teknologi', created.teknologi);
                    el.setAttribute('data-tone', String(newIdx % 5));
                    el.setAttribute('tabindex', '0');
                    el.setAttribute('role', 'option');
                    el.setAttribute('aria-selected', 'false');
                    el.innerHTML = `
                        <div class="book-spine">
                            <span class="spine-vol">VOL. ${vol}</span>
                            <span class="spine-title"></span>
                            <span class="spine-mark">#${created.id}</span>
                        </div>
                        <div class="book-cover">
                            <div class="cover-top">
                                <span class="cover-vol">PROYEK ${vol}</span>
                                <span class="cover-id">ID #${created.id}</span>
                            </div>
                            <h3 class="cover-title"></h3>
                            <p class="cover-tech"></p>
                            <button type="button" class="btn-open-readme" data-open-index="${newIdx}">Buka README &nearr;</button>
                        </div>
                    `;
                    el.querySelector('.spine-title').textContent = created.judul;
                    el.querySelector('.cover-title').textContent = created.judul;
                    el.querySelector('.cover-tech').textContent = created.teknologi;

                    shelfTrack.appendChild(el);
                    attachBookListeners(el);

                    const entry = buildCaseEntry(el, newIdx);
                    cases.push(entry);
                    addCaseDot(newIdx, entry);

                    addBookForm.reset();
                    addBookModal.hidden = true;
                    swapTo(newIdx, 1);
                } else if (res.status === 400) {
                    addBookStatus.textContent = 'Validasi gagal (HTTP 400): semua field wajib diisi.';
                } else {
                    addBookStatus.textContent = `Gagal menyimpan (HTTP ${res.status}).`;
                }
            } catch (err) {
                addBookStatus.textContent = 'Gagal terhubung ke server.';
            } finally {
                btnAddSubmit.disabled = false;
            }
        });
    }

    function caseIn(i, first, dir) {
        fillCase(i);
        const d = dir || 1;
        runAnim(
            ticket,
            [
                { opacity: 0, transform: isMobile() ? `translateX(-50%) translateY(-44px) rotate(${-4 * d}deg)` : `translateY(-54px) rotate(${-5 * d}deg)`, offset: 0 },
                { opacity: 1, transform: isMobile() ? `translateX(-50%) translateY(5px) rotate(${1 * d}deg)` : `translateY(6px) rotate(${1.2 * d}deg)`, offset: 0.7 },
                { opacity: 1, transform: isMobile() ? 'translateX(-50%)' : 'none', offset: 1 }
            ],
            { duration: dur(720), delay: first ? dur(140) : 0, easing: EASE, fill: 'forwards' }
        );

        Array.from(caseDesc.children).forEach((child, k) => {
            runAnim(
                child,
                [
                    { opacity: 0, transform: `translateY(${14 * d}px)` },
                    { opacity: 1, transform: 'none' }
                ],
                { duration: dur(540), delay: (first ? dur(220) : dur(80)) + k * dur(60), easing: EASE, fill: 'forwards' }
            );
        });
    }

    function caseOut(dir) {
        const d = dir || 1;
        const anims = [];
        anims.push(
            runAnim(
                ticket,
                [
                    { opacity: 1, transform: isMobile() ? 'translateX(-50%)' : 'none' },
                    { opacity: 0, transform: isMobile() ? `translateX(-50%) translateY(-34px) rotate(${4 * d}deg)` : `translateY(-38px) rotate(${4 * d}deg)` }
                ],
                { duration: dur(280), easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' }
            )
        );
        Array.from(caseDesc.children).forEach((child, k) => {
            anims.push(
                runAnim(
                    child,
                    [
                        { opacity: 1, transform: 'none' },
                        { opacity: 0, transform: `translateY(${-10 * d}px)` }
                    ],
                    { duration: dur(240), delay: k * dur(30), easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' }
                )
            );
        });
        return Promise.all(anims.map((a) => a.finished.catch(() => {})));
    }

    // Hero -> Laptop Dive (toCase)
    async function toCase(instant) {
        if (busy || mode === 'case' || !cases.length) return;
        closeSheets(true);
        closeBookReader();
        setBusy(true);
        stopSway();

        const activeWm = isMobile() ? mWm : wm;
        const activeScript = isMobile() ? mScript : scriptEl;
        const activeBadge = isMobile() ? mBadge : badge;
        const skipAnim = RM || instant;

        if (!skipAnim) {
            runAnim(activeWm, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-40px)' }],
                { duration: 340, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' });
            runAnim(activeScript, [{ opacity: 1 }, { opacity: 0 }],
                { duration: 300, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' });
            runAnim(activeBadge, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-110%) rotate(-6deg)' }],
                { duration: 340, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' });
            await new Promise((r) => setTimeout(r, 280));
        } else {
            runAnim(wm, [{ opacity: 0 }], { duration: 0, fill: 'forwards' });
            runAnim(scriptEl, [{ opacity: 0 }], { duration: 0, fill: 'forwards' });
            runAnim(badge, [{ opacity: 0 }], { duration: 0, fill: 'forwards' });
            runAnim(mWm, [{ opacity: 0 }], { duration: 0, fill: 'forwards' });
            runAnim(mScript, [{ opacity: 0 }], { duration: 0, fill: 'forwards' });
            runAnim(mBadge, [{ opacity: 0 }], { duration: 0, fill: 'forwards' });
        }

        document.documentElement.style.setProperty('--glide', skipAnim ? '0s' : '1.15s');
        if (!skipAnim) frame.classList.add('glide');
        place('case');

        if (!skipAnim) {
            const cutFade = runAnim(
                cut,
                [{ opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' }, { opacity: 0, transform: 'scale(1.12)', filter: 'blur(8px)' }],
                { duration: 620, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }
            );
            const cpIn = runAnim(
                caseplate,
                [{ opacity: 0, transform: 'scale(0.88)' }, { opacity: 1, transform: 'scale(1)' }],
                { duration: 820, easing: EASE, fill: 'forwards' }
            );
            await Promise.all([cutFade.finished.catch(() => {}), cpIn.finished.catch(() => {})]);
        } else {
            cut.style.opacity = '0';
            caseplate.style.opacity = '1';
        }
        plate.style.visibility = 'hidden';

        mode = 'case';
        cur = 0;
        document.body.classList.add('is-case');
        updateNavCurrent();
        syncHash();

        screen.style.opacity = '1';
        if (!skipAnim) {
            flash.animate(
                [{ opacity: 0 }, { opacity: 0.45, offset: 0.25 }, { opacity: 0 }],
                { duration: 520, easing: 'ease-out' }
            );
        }

        caseIn(0, true, 1);

        setTimeout(() => {
            frame.classList.remove('glide');
            setBusy(false);
        }, skipAnim ? 0 : 660);
    }

    // Switch Book in place (swapTo)
    async function swapTo(nextIdx, dir) {
        if (busy || mode !== 'case' || !cases.length) return;
        const target = ((nextIdx % cases.length) + cases.length) % cases.length;
        if (target === cur) return;
        const d = dir || (target > cur ? 1 : -1);
        setBusy(true);

        await caseOut(d);
        cur = target;
        caseIn(cur, false, d);

        setTimeout(() => setBusy(false), dur(420));
    }

    // Back to Hero (toHero)
    async function toHero() {
        if (busy) return;
        closeSheets(true);
        closeBookReader();
        if (addBookModal) addBookModal.hidden = true;
        if (mode === 'hero') return;
        setBusy(true);

        await Promise.all([
            caseOut(-1),
            runAnim(screen, [{ opacity: 1 }, { opacity: 0 }], { duration: dur(280), fill: 'forwards' }).finished.catch(() => {})
        ]);

        mode = 'hero';
        document.body.classList.remove('is-case');
        if (laptopRig) laptopRig.style.transform = '';
        updateNavCurrent();
        syncHash();

        document.documentElement.style.setProperty('--glide', '0.9s');
        frame.classList.add('glide');
        place('hero');

        plate.style.visibility = 'visible';

        runAnim(
            caseplate,
            [{ opacity: 1, filter: 'blur(0px)' }, { opacity: 0, filter: 'blur(12px)' }],
            { duration: dur(740), easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }
        );
        runAnim(
            plate,
            [{ transform: 'scale(1.12)', filter: 'blur(8px)' }, { transform: 'scale(1)', filter: 'blur(0px)' }],
            { duration: dur(840), easing: EASE, fill: 'forwards' }
        );
        runAnim(
            cut,
            [{ opacity: 0, transform: 'scale(1.06)', filter: 'blur(6px)' }, { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' }],
            { duration: dur(660), delay: dur(140), easing: EASE, fill: 'forwards' }
        );

        setTimeout(() => {
            const activeWm = isMobile() ? mWm : wm;
            const activeScript = isMobile() ? mScript : scriptEl;
            const activeBadge = isMobile() ? mBadge : badge;
            runAnim(activeWm, [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }],
                { duration: dur(660), easing: EASE, fill: 'forwards' });
            runAnim(activeScript, [{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }, { opacity: 1, clipPath: 'inset(0 0 0 0)' }],
                { duration: dur(660), delay: dur(180), easing: EASE, fill: 'forwards' });
            const dropBack = runAnim(
                activeBadge,
                [
                    { opacity: 0, transform: 'translateY(-110%) rotate(6deg)', offset: 0 },
                    { opacity: 1, transform: 'translateY(0) rotate(-2deg)', offset: 0.7 },
                    { opacity: 1, transform: 'translateY(0) rotate(0deg)', offset: 1 }
                ],
                { duration: dur(960), easing: EASE, fill: 'forwards' }
            );
            dropBack.onfinish = () => {
                if (!isMobile() && mode === 'hero') startSway();
            };
        }, dur(200));

        setTimeout(() => {
            frame.classList.remove('glide');
            setBusy(false);
        }, dur(920));
    }

    // Studio Sheets (Dossier & Contact) with Focus Management & Trap
    function getFocusable(container) {
        return Array.from(
            container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
        ).filter((el) => !el.hidden && el.offsetParent !== null);
    }

    function openSheet(name, triggerEl) {
        const target = name === 'dossier' ? sheetDossier : sheetContact;
        const other = name === 'dossier' ? sheetContact : sheetDossier;
        if (!target) return;
        lastFocusedEl = triggerEl || document.activeElement;
        if (other) other.hidden = true;
        target.hidden = false;
        activeSheet = name;
        document.body.classList.add('sheet-open');
        updateNavCurrent();
        syncHash();

        const card = target.querySelector('.sheet-card');
        if (card && !RM) {
            runAnim(
                card,
                [{ opacity: 0, transform: 'translateY(28px) scale(0.98)' }, { opacity: 1, transform: 'none' }],
                { duration: 360, easing: EASE, fill: 'both' }
            );
        }

        const closeBtn = target.querySelector('.sheet-close');
        if (closeBtn) {
            requestAnimationFrame(() => closeBtn.focus());
        }
    }

    function closeSheets(skipHash) {
        if (!activeSheet) return;
        if (sheetDossier) sheetDossier.hidden = true;
        if (sheetContact) sheetContact.hidden = true;
        activeSheet = null;
        document.body.classList.remove('sheet-open');
        updateNavCurrent();
        if (!skipHash) syncHash();

        if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
            lastFocusedEl.focus();
            lastFocusedEl = null;
        }
    }

    document.querySelectorAll('[data-close-sheet]').forEach((btn) => {
        btn.addEventListener('click', () => closeSheets(false));
    });

    [sheetDossier, sheetContact].forEach((backdrop) => {
        if (!backdrop) return;
        backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) closeSheets(false);
        });
    });

    // Laptop Micro-Tilt on Desktop Case Mode
    if (laptopRig && !RM && window.matchMedia('(pointer: fine)').matches) {
        window.addEventListener('pointermove', (e) => {
            if (mode !== 'case' || activeSheet || busy || isMobile()) return;
            const rx = ((e.clientY / window.innerHeight) - 0.5) * -1.8;
            const ry = ((e.clientX / window.innerWidth) - 0.5) * 2.2;
            laptopRig.style.transform = `perspective(1400px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        });
    }

    // Navigation Clicks
    btnStudio.addEventListener('click', () => {
        closeSheets(false);
        if (mode !== 'hero') toHero();
    });
    centreLogo.addEventListener('click', () => {
        closeSheets(false);
        if (mode !== 'hero') toHero();
    });
    btnPortfolio.addEventListener('click', () => {
        closeSheets(false);
        if (mode === 'hero') toCase(false);
    });
    btnDossier.addEventListener('click', () => {
        if (activeSheet === 'dossier') closeSheets(false);
        else openSheet('dossier', btnDossier);
    });
    btnContact.addEventListener('click', () => {
        if (activeSheet === 'contact') closeSheets(false);
        else openSheet('contact', btnContact);
    });

    btnNext.addEventListener('click', () => swapTo(cur + 1, 1));
    btnPrev.addEventListener('click', () => {
        if (cur === 0) toHero();
        else swapTo(cur - 1, -1);
    });

    // Wheel, Touch, & Keyboard Input Capture + Focus Trap
    window.addEventListener('wheel', (e) => {
        if (activeSheet) return;
        if (mode === 'case' && e.target && e.target.closest('.book-reader, .add-book-modal, .shelf-track')) return;
        e.preventDefault();
        const now = Date.now();
        if (busy || now < wheelLockUntil || Math.abs(e.deltaY) < 18) return;
        wheelLockUntil = now + 900;
        if (e.deltaY > 0) {
            if (mode === 'hero') toCase(false);
            else swapTo(cur + 1, 1);
        } else {
            if (mode === 'case') {
                if (cur === 0) toHero();
                else swapTo(cur - 1, -1);
            }
        }
    }, { passive: false });

    let touchStartX = 0;
    let touchStartY = 0;
    window.addEventListener('touchstart', (e) => {
        if (activeSheet || e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    }, { passive: true });

    window.addEventListener('touchend', (e) => {
        if (activeSheet || busy || !e.changedTouches.length) return;
        if (mode === 'case' && e.target && e.target.closest('.book-reader, .add-book-modal')) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 40) return;

        if (mode === 'hero' && dy < -40) {
            toCase(false);
        } else if (mode === 'case') {
            if (dy < -40 || dx < -40) swapTo(cur + 1, 1);
            else if (dy > 40 || dx > 40) {
                if (cur === 0) toHero();
                else swapTo(cur - 1, -1);
            }
        }
    }, { passive: true });

    window.addEventListener('keydown', (e) => {
        if (activeSheet) {
            if (e.key === 'Escape') {
                closeSheets(false);
                return;
            }
            if (e.key === 'Tab') {
                const targetSheet = activeSheet === 'dossier' ? sheetDossier : sheetContact;
                const focusables = targetSheet ? getFocusable(targetSheet) : [];
                if (!focusables.length) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
            return;
        }

        if (e.key === 'Escape') {
            if (addBookModal && !addBookModal.hidden) {
                addBookModal.hidden = true;
                return;
            }
            if (bookReader && !bookReader.hidden) {
                closeBookReader();
                return;
            }
        }

        if (addBookModal && !addBookModal.hidden) return;

        if (['ArrowDown', 'PageDown', ' '].includes(e.key)) {
            if (e.key === ' ' && e.target && ['BUTTON', 'A', 'INPUT', 'TEXTAREA', 'ARTICLE'].includes(e.target.tagName)) return;
            e.preventDefault();
            if (mode === 'hero') toCase(false);
            else swapTo(cur + 1, 1);
        } else if (['ArrowUp', 'PageUp'].includes(e.key)) {
            e.preventDefault();
            if (mode === 'case') {
                if (cur === 0) toHero();
                else swapTo(cur - 1, -1);
            }
        } else if (e.key === 'ArrowRight' && mode === 'case') {
            e.preventDefault();
            swapTo(cur + 1, 1);
        } else if (e.key === 'ArrowLeft' && mode === 'case') {
            e.preventDefault();
            if (cur === 0) toHero();
            else swapTo(cur - 1, -1);
        }
    });

    // Skill Filter inside Dossier Sheet
    const sfButtons = document.querySelectorAll('[data-skill-filter]');
    const skillItems = document.querySelectorAll('#skills-list .skill-item');
    sfButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const level = btn.getAttribute('data-skill-filter');
            sfButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
            skillItems.forEach((item) => {
                const show = level === 'all' || item.getAttribute('data-level') === level;
                item.classList.toggle('is-hidden', !show);
            });
        });
    });

    // Copy Email & Contact Form Submit -> POST /api/contact
    const copyBtn = document.getElementById('btn-copy-email');
    if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
            const val = copyBtn.getAttribute('data-copy');
            if (!val) return;
            try {
                await navigator.clipboard.writeText(val);
                copyBtn.textContent = 'Tersalin';
                setTimeout(() => { copyBtn.textContent = 'Salin'; }, 1800);
            } catch (err) {
                copyBtn.textContent = val;
            }
        });
    }

    const contactForm = document.getElementById('contact-form');
    const contactSubmit = document.getElementById('contact-submit');
    const contactStatus = document.getElementById('contact-status');

    if (contactForm && contactSubmit && contactStatus) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const payload = {
                nama: contactForm.nama.value.trim(),
                email: contactForm.email.value.trim(),
                pesan: contactForm.pesan.value.trim()
            };

            contactStatus.className = 'form-status';
            contactStatus.textContent = 'Mengirim pesan...';
            contactSubmit.disabled = true;

            try {
                const res = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                if (res.status === 201) {
                    contactStatus.classList.add('is-success');
                    contactStatus.textContent = 'Pesan berhasil dikirim (HTTP 201 Created).';
                    contactForm.reset();
                } else if (res.status === 400) {
                    contactStatus.classList.add('is-error');
                    contactStatus.textContent = 'Validasi gagal (HTTP 400): lengkapi nama, email valid, dan pesan.';
                } else {
                    contactStatus.classList.add('is-error');
                    contactStatus.textContent = `Gagal mengirim pesan (HTTP ${res.status}).`;
                }
            } catch (err) {
                contactStatus.classList.add('is-error');
                contactStatus.textContent = 'Gagal terhubung ke server.';
            } finally {
                contactSubmit.disabled = false;
            }
        });
    }

    // Resize handling (no glide)
    window.addEventListener('resize', () => {
        frame.classList.remove('glide');
        place(mode);
    });

    // Boot + Hash Deep-Link Restore
    place('hero');

    const imgReady = !portraitImg || portraitImg.complete
        ? Promise.resolve()
        : new Promise((res) => {
            portraitImg.addEventListener('load', res, { once: true });
            portraitImg.addEventListener('error', res, { once: true });
        });
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    const timeoutCap = new Promise((res) => setTimeout(res, 2500));

    let hashHandled = false;
    function handleInitialHash() {
        if (hashHandled) return;
        hashHandled = true;
        const hash = window.location.hash;
        if (hash === '#portfolio') {
            toCase(true);
        } else if (hash === '#dossier') {
            openSheet('dossier', btnDossier);
        } else if (hash === '#contacts') {
            openSheet('contact', btnContact);
        }
    }

    Promise.race([Promise.all([fontsReady, imgReady]), timeoutCap]).then(() => {
        requestAnimationFrame(() => {
            runEntrance();
            handleInitialHash();
        });
    });
    setTimeout(() => {
        runEntrance();
        handleInitialHash();
    }, 4000);
})();
