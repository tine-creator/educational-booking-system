(function () {
  const DRAFT_KEY = 'wefun_wetrip_draft';
  const BOOKINGS_KEY = 'wefun_wetrip_bookings';
  const USER_KEY = 'wefun_wetrip_user';
  const ACCOUNTS_KEY = 'wefun_wetrip_accounts';

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts
    }
  }

  function removeStorage(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text || '';
    return div.innerHTML;
  }

  /* =========================================================
     HOME LANDING PAGE
     ========================================================= */
  function initHomePage() {
    const openAccountsBtn = document.getElementById('openAccountsBtn');
    const accountsModal = document.getElementById('accountsModal');
    const closeAccountsBtn = document.getElementById('closeAccountsBtn');
    const accountsModalBody = document.getElementById('accountsModalBody');
    const accountsUserBanner = document.getElementById('accountsUserBanner');
    const clearBookingsBtn = document.getElementById('clearBookingsBtn');
    const modalDashboardBtn = document.getElementById('modalDashboardBtn');

    const infoSummaryModal = document.getElementById('infoSummaryModal');
    const infoSummaryTitle = document.getElementById('infoSummaryTitle');
    const infoSummaryBody = document.getElementById('infoSummaryBody');
    const closeInfoSummaryBtn = document.getElementById('closeInfoSummaryBtn');
    const doneInfoSummaryBtn = document.getElementById('doneInfoSummaryBtn');

    const DESTINATION_SUMMARIES = {
      'Campsite (Scout Limbaga Road, KM 5 Pasonanca Road)': {
        title: 'CAMPSITE',
        image: 'images/campsite.jpg',
        location: 'Scout Limbaga Road, KM 5 Pasonanca Road',
        summary:
          'A tree-shaded outdoor campsite in Pasonanca featuring iconic green huts and open grounds ideal for team-building activities, scouting drills, nature appreciation, and outdoor student workshops.'
      },
      'Aviary Park (Pasonanca Road)': {
        title: 'AVIARY PARK',
        image: 'images/aviary pask.jpeg',
        location: 'Pasonanca Road',
        summary:
          'An educational wildlife park and butterfly sanctuary along Pasonanca Road where students observe colorful birds, butterflies, and lush garden habitats up close.'
      },
      'Climaco Freedom Park (Abong-Abong Road)': {
        title: 'CLIMACO FREEDOM PARK',
        image: 'images/climaco freedom park.jpg',
        location: 'Abong-Abong Road',
        summary:
          'A scenic hilltop memorial park along Abong-Abong Road dedicated to local heritage, offering historic monuments, panoramic city views, and peaceful open spaces for reflection and history lessons.'
      },
      'Museum / Fort Pilar (W32J+FR9, N S Valderosa St)': {
        title: 'MUSEUM',
        image: 'images/museum park.jpg',
        location: 'W32J+FR9, N S Valderosa St',
        summary:
          'The National Museum at Fort Pilar, a 17th-century stone fortress preserving Zamboanga’s cultural, maritime, and historical artifacts for immersive heritage field trips.'
      }
    };

    const PACKAGE_SUMMARIES = {
      'Basic Field Trip Package': {
        title: 'Basic Field Trip Package',
        price: '₱ 50.00 per student',
        destinations: '2 Destinations',
        inclusions: ['Guide tour', 'Educational activities'],
        summary:
          'An affordable starter educational tour ideal for short half-day school trips covering 2 curated destinations with guided learning activities.'
      },
      'Standard Field Trip Package': {
        title: 'Standard Field Trip Package',
        price: '₱ 100.00 per student',
        destinations: '3 Destinations',
        inclusions: ['Guide tour', 'Educational activities', 'Lunch provided'],
        summary:
          'A balanced full-day educational trip covering 3 destinations complete with guided tours, interactive activities, and student lunch.'
      },
      'Premium Field Trip Package': {
        title: 'Premium Field Trip Package',
        price: '₱ 150.00 per student',
        destinations: '4–5 Destinations',
        inclusions: [
          'Guide tour',
          'Educational activities',
          'Lunch provided',
          'With freebies each destination'
        ],
        summary:
          'Our most comprehensive field trip experience covering 4 to 5 destinations, guided tours, educational activities, lunch, and souvenir freebies at every stop.'
      }
    };

    function updateAccountAccess() {
      const user = readStorage(USER_KEY, null);
      const isSignedIn = Boolean(user && user.email);
      if (modalDashboardBtn) {
        modalDashboardBtn.style.display = isSignedIn ? 'inline-block' : 'none';
      }
    }

    function renderBookings() {
      const user = readStorage(USER_KEY, null);
      if (accountsUserBanner) {
        if (user && user.email) {
          accountsUserBanner.innerHTML = `
            <div>Signed in as <strong>${escapeHtml(user.name || user.email)}</strong> (${escapeHtml(user.email)})</div>
            <button type="button" class="nav-pill" id="modalSignOutBtn" style="font-size:0.88rem;padding:0.2rem 0.9rem;">Sign Out</button>
          `;
          const modalSignOutBtn = document.getElementById('modalSignOutBtn');
          if (modalSignOutBtn) {
            modalSignOutBtn.addEventListener('click', () => {
              removeStorage(USER_KEY);
              updateAccountAccess();
              renderBookings();
            });
          }
        } else {
          accountsUserBanner.innerHTML = `
            <div>Not signed in yet.</div>
            <a href="signin.html" class="nav-pill" style="font-size:0.88rem;padding:0.2rem 0.9rem;">Sign In</a>
          `;
        }
      }

      const bookings = readStorage(BOOKINGS_KEY, []);
      if (!bookings.length) {
        accountsModalBody.innerHTML =
          '<p class="modal-empty">No submitted bookings yet. Click <strong>BOOK NOW!</strong> to sign in and start your field trip reservation.</p>';
        return;
      }

      accountsModalBody.innerHTML = bookings
        .slice()
        .reverse()
        .map(
          (b) => `
          <div class="booking-item">
            <div><strong>${escapeHtml(b.serviceType)}</strong> &mdash; <span>${escapeHtml(b.reference)}</span></div>
            <div>Name: ${escapeHtml(b.name)} (${escapeHtml(b.email)})</div>
            <div>Schedule: ${escapeHtml(b.date)} at ${escapeHtml(b.time)}</div>
            <div>Payment: ${escapeHtml(b.paymentMethod)} &bull; ${escapeHtml(b.accountName)}</div>
            ${b.request ? `<div>Request: ${escapeHtml(b.request)}</div>` : ''}
          </div>
        `
        )
        .join('');
    }

    if (openAccountsBtn && accountsModal) {
      openAccountsBtn.addEventListener('click', () => {
        renderBookings();
        accountsModal.classList.add('is-open');
      });

      closeAccountsBtn.addEventListener('click', () => {
        accountsModal.classList.remove('is-open');
      });

      accountsModal.addEventListener('click', (e) => {
        if (e.target === accountsModal) accountsModal.classList.remove('is-open');
      });
    }

    if (clearBookingsBtn) {
      clearBookingsBtn.addEventListener('click', () => {
        writeStorage(BOOKINGS_KEY, []);
        renderBookings();
      });
    }

    if (infoSummaryModal) {
      closeInfoSummaryBtn.addEventListener('click', () => infoSummaryModal.classList.remove('is-open'));
      doneInfoSummaryBtn.addEventListener('click', () => infoSummaryModal.classList.remove('is-open'));
      infoSummaryModal.addEventListener('click', (e) => {
        if (e.target === infoSummaryModal) infoSummaryModal.classList.remove('is-open');
      });
    }

    // Clicking a destination card shows only the photo and short summary of the place
    document.querySelectorAll('.destination-card').forEach((card) => {
      card.addEventListener('click', () => {
        const key = card.getAttribute('data-destination') || '';
        const info = DESTINATION_SUMMARIES[key];
        if (!info || !infoSummaryModal) return;

        infoSummaryTitle.textContent = info.title;
        infoSummaryBody.innerHTML = `
          <img src="${escapeHtml(info.image)}" alt="${escapeHtml(info.title)}" class="info-summary-photo" />
          <div class="info-summary-meta">Location: ${escapeHtml(info.location)}</div>
          <p class="info-summary-text">${escapeHtml(info.summary)}</p>
        `;
        infoSummaryModal.classList.add('is-open');
      });
    });

    // Clicking a package card shows only a short summary of the package
    document.querySelectorAll('.package-card').forEach((card) => {
      card.addEventListener('click', () => {
        const key = card.getAttribute('data-package') || '';
        const info = PACKAGE_SUMMARIES[key];
        if (!info || !infoSummaryModal) return;

        infoSummaryTitle.textContent = info.title;
        infoSummaryBody.innerHTML = `
          <div class="booking-item">
            <div><strong>Rate:</strong> ${escapeHtml(info.price)}</div>
            <div><strong>Coverage:</strong> ${escapeHtml(info.destinations)}</div>
          </div>
          <div class="booking-item">
            <strong>Inclusions:</strong>
            <ul style="margin: 0.35rem 0 0 1.2rem;">
              ${info.inclusions.map((inc) => `<li>${escapeHtml(inc)}</li>`).join('')}
            </ul>
          </div>
          <p class="info-summary-text">${escapeHtml(info.summary)}</p>
        `;
        infoSummaryModal.classList.add('is-open');
      });
    });

    updateAccountAccess();

    // Slow typing animation for hero title: pauses 10 seconds at "Adventures" then repeats
    const heroTypingTitle = document.getElementById('heroTypingTitle');
    if (heroTypingTitle) {
      const fullText = 'Your Partner in Every Educational Adventures';
      const charDelayMs = 105;
      const pauseAtEndMs = 10000;
      let charIndex = 0;

      function renderTypedTitle(text) {
        heroTypingTitle.textContent = text;
        const cursor = document.createElement('span');
        cursor.className = 'typing-cursor';
        cursor.setAttribute('aria-hidden', 'true');
        heroTypingTitle.appendChild(cursor);
      }

      function tickTyping() {
        if (charIndex <= fullText.length) {
          renderTypedTitle(fullText.slice(0, charIndex));
          if (charIndex === fullText.length) {
            charIndex = 0;
            setTimeout(tickTyping, pauseAtEndMs);
            return;
          }
          charIndex += 1;
          setTimeout(tickTyping, charDelayMs);
        }
      }

      tickTyping();
    }
  }

  /* =========================================================
     SIGN IN PAGE
     ========================================================= */
  function initSignInPage() {
    let mode = 'signin';

    const form = document.getElementById('signInForm');
    const tabSignIn = document.getElementById('tabSignIn');
    const tabRegister = document.getElementById('tabRegister');
    const nameWrap = document.getElementById('signInNameWrap');
    const nameInput = document.getElementById('signInName');
    const emailInput = document.getElementById('signInEmail');
    const passwordInput = document.getElementById('signInPassword');
    const togglePasswordBtn = document.getElementById('togglePasswordBtn');
    const submitBtn = document.getElementById('signInSubmitBtn');
    const feedbackEl = document.getElementById('signInFeedback');
    const headingEl = document.getElementById('signInHeading');
    const subtitleEl = document.getElementById('signInSubtitle');
    const modeTabs = document.querySelector('.signin-mode-tabs');
    const alreadyBox = document.getElementById('alreadySignedInBox');
    const alreadyText = document.getElementById('alreadySignedInText');
    const signOutBtn = document.getElementById('signOutBtn');

    function showSignInFeedback(msg) {
      feedbackEl.textContent = msg || '';
    }

    function setMode(nextMode) {
      mode = nextMode;
      showSignInFeedback('');
      const isReg = mode === 'register';
      tabSignIn.classList.toggle('is-active', !isReg);
      tabRegister.classList.toggle('is-active', isReg);
      tabSignIn.setAttribute('aria-selected', String(!isReg));
      tabRegister.setAttribute('aria-selected', String(isReg));
      headingEl.textContent = isReg ? 'Create Educator Account' : 'Welcome Educator!';
      subtitleEl.textContent = isReg
        ? 'Register your account to open your dashboard and start booking.'
        : 'Sign in to view your dashboard and start booking.';
      nameInput.placeholder = isReg
        ? 'Full Name (required)'
        : 'Full Name (optional if returning)';
      submitBtn.querySelector('span').textContent = isReg
        ? 'Create Account'
        : 'Sign In';
      nameWrap.style.display = 'flex';
    }

    function checkExistingSession() {
      const currentUser = readStorage(USER_KEY, null);
      if (currentUser && currentUser.email) {
        form.style.display = 'none';
        modeTabs.style.display = 'none';
        alreadyBox.style.display = 'block';
        alreadyText.innerHTML = `You are signed in as <strong>${escapeHtml(currentUser.name || currentUser.email)}</strong> (${escapeHtml(currentUser.email)}).`;
      } else {
        form.style.display = 'flex';
        modeTabs.style.display = 'flex';
        alreadyBox.style.display = 'none';
      }
    }

    if (tabSignIn && tabRegister) {
      tabSignIn.addEventListener('click', () => setMode('signin'));
      tabRegister.addEventListener('click', () => setMode('register'));
    }

    if (togglePasswordBtn && passwordInput) {
      togglePasswordBtn.addEventListener('click', () => {
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';
        togglePasswordBtn.textContent = isPassword ? 'Hide' : 'Show';
      });
    }

    if (signOutBtn) {
      signOutBtn.addEventListener('click', () => {
        removeStorage(USER_KEY);
        checkExistingSession();
        setMode('signin');
      });
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = nameInput.value.trim();
        const email = emailInput.value.trim().toLowerCase();
        const password = passwordInput.value;

        if (mode === 'register' && !name) {
          showSignInFeedback('Please enter your Name to create an account.');
          nameInput.focus();
          return;
        }
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          showSignInFeedback('Please enter a valid Email address.');
          emailInput.focus();
          return;
        }
        if (!password || password.length < 4) {
          showSignInFeedback('Please enter a password (at least 4 characters).');
          passwordInput.focus();
          return;
        }

        const accounts = readStorage(ACCOUNTS_KEY, []);
        const existingIndex = accounts.findIndex((a) => a.email === email);

        if (mode === 'register') {
          if (existingIndex !== -1) {
            showSignInFeedback('An account with that email already exists. Please use Sign In.');
            return;
          }
          accounts.push({ name, email, password });
          writeStorage(ACCOUNTS_KEY, accounts);
        } else if (existingIndex !== -1 && accounts[existingIndex].password !== password) {
          showSignInFeedback('Incorrect password for this email. Please try again.');
          passwordInput.focus();
          return;
        } else if (existingIndex === -1) {
          // Allow seamless first-time sign-in by saving the educator profile
          accounts.push({ name: name || email.split('@')[0], email, password });
          writeStorage(ACCOUNTS_KEY, accounts);
        }

        const resolvedAccount =
          existingIndex !== -1 ? accounts[existingIndex] : { name: name || email.split('@')[0], email };
        const resolvedName = name || resolvedAccount.name || email.split('@')[0];

        writeStorage(USER_KEY, {
          name: resolvedName,
          email,
          school: resolvedAccount.school || '',
          phone: resolvedAccount.phone || ''
        });

        const draft = readStorage(DRAFT_KEY, {});
        if (!draft.name) draft.name = resolvedName;
        if (!draft.email) draft.email = email;
        writeStorage(DRAFT_KEY, draft);

        window.location.href = 'dashboard.html';
      });
    }

    setMode('signin');
    checkExistingSession();
  }

  /* =========================================================
     DASHBOARD PAGE
     ========================================================= */
  function formatBookedDate(isoString) {
    if (!isoString) return 'Just now';
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return isoString;
    return d.toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  }

  function initDashboardPage() {
    let currentUser = readStorage(USER_KEY, null);
    if (!currentUser || !currentUser.email) {
      window.location.href = 'signin.html';
      return;
    }

    const sidebar = document.getElementById('dashboardSidebar');
    const sidebarBackdrop = document.getElementById('sidebarBackdrop');
    const openSidebarBtn = document.getElementById('openSidebarBtn');
    const closeSidebarBtn = document.getElementById('closeSidebarBtn');

    const sidebarUserName = document.getElementById('sidebarUserName');
    const sidebarUserEmail = document.getElementById('sidebarUserEmail');
    const dashboardWelcome = document.getElementById('dashboardWelcome');
    const navHistoryBtn = document.getElementById('navHistoryBtn');
    const navProfileBtn = document.getElementById('navProfileBtn');
    const panelHistory = document.getElementById('panelHistory');
    const panelProfile = document.getElementById('panelProfile');
    const sidebarLogoutBtn = document.getElementById('sidebarLogoutBtn');

    const statsEl = document.getElementById('dashboardStats');
    const countBadge = document.getElementById('historyCountBadge');
    const historyListEl = document.getElementById('dashboardHistoryList');

    const tripDetailModal = document.getElementById('tripDetailModal');
    const tripDetailModalTitle = document.getElementById('tripDetailModalTitle');
    const tripDetailModalBody = document.getElementById('tripDetailModalBody');
    const closeTripDetailBtn = document.getElementById('closeTripDetailBtn');
    const doneTripDetailBtn = document.getElementById('doneTripDetailBtn');

    function setSidebarOpen(open) {
      sidebar.classList.toggle('is-open', open);
      sidebarBackdrop.classList.toggle('is-open', open);
      sidebar.setAttribute('aria-hidden', String(!open));
      openSidebarBtn.setAttribute('aria-expanded', String(open));
    }

    openSidebarBtn.addEventListener('click', () => {
      setSidebarOpen(!sidebar.classList.contains('is-open'));
    });
    closeSidebarBtn.addEventListener('click', () => setSidebarOpen(false));
    sidebarBackdrop.addEventListener('click', () => setSidebarOpen(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sidebar.classList.contains('is-open')) {
        setSidebarOpen(false);
      }
    });

    // Profile form elements
    const profileForm = document.getElementById('profileForm');
    const profName = document.getElementById('profName');
    const profEmail = document.getElementById('profEmail');
    const profSchool = document.getElementById('profSchool');
    const profPhone = document.getElementById('profPhone');
    const profCurrentPassword = document.getElementById('profCurrentPassword');
    const profNewPassword = document.getElementById('profNewPassword');
    const profConfirmPassword = document.getElementById('profConfirmPassword');
    const profileFeedback = document.getElementById('profileFeedback');

    function syncUserHeader() {
      const displayName = currentUser.name || currentUser.email.split('@')[0];
      sidebarUserName.textContent = displayName;
      sidebarUserEmail.textContent = currentUser.email;
      dashboardWelcome.textContent = `Welcome back, ${displayName}!`;
    }

    function getUserBookings() {
      const allBookings = readStorage(BOOKINGS_KEY, []);
      const userEmail = currentUser.email.toLowerCase();
      return allBookings.filter((b) => {
        const owner = (b.userEmail || b.email || '').toLowerCase();
        return owner === userEmail;
      });
    }

    function buildBookingDetailHtml(b) {
      return `
        <div class="booking-item"><strong>Reference Number:</strong> ${escapeHtml(b.reference || 'BOOKING')}</div>
        <div class="booking-item"><strong>Date Booked:</strong> ${escapeHtml(formatBookedDate(b.createdAt))}</div>
        <div class="booking-item"><strong>Name:</strong> ${escapeHtml(b.name)}</div>
        <div class="booking-item"><strong>Email:</strong> ${escapeHtml(b.email)}</div>
        <div class="booking-item"><strong>Service Type / Package:</strong> ${escapeHtml(b.serviceType)}</div>
        <div class="booking-item"><strong>When (Trip Date):</strong> ${escapeHtml(b.date)}</div>
        <div class="booking-item"><strong>Time:</strong> ${escapeHtml(b.time)}</div>
        <div class="booking-item"><strong>Where / Request Notes:</strong> ${escapeHtml(b.request || 'Standard package destinations')}</div>
        <div class="booking-item"><strong>Account Name:</strong> ${escapeHtml(b.accountName)}</div>
        <div class="booking-item"><strong>Payment Method:</strong> ${escapeHtml(b.paymentMethod)}</div>
        <div class="booking-item"><strong>Account Number:</strong> ${escapeHtml(b.accountNumber || 'N/A (Cash)')}</div>
      `;
    }

    function openTripModal(title, htmlContent) {
      tripDetailModalTitle.textContent = title;
      tripDetailModalBody.innerHTML = htmlContent;
      tripDetailModal.classList.add('is-open');
    }

    if (closeTripDetailBtn && doneTripDetailBtn && tripDetailModal) {
      closeTripDetailBtn.addEventListener('click', () => tripDetailModal.classList.remove('is-open'));
      doneTripDetailBtn.addEventListener('click', () => tripDetailModal.classList.remove('is-open'));
      tripDetailModal.addEventListener('click', (e) => {
        if (e.target === tripDetailModal) tripDetailModal.classList.remove('is-open');
      });
    }

    function renderHistory() {
      const bookings = getUserBookings().slice().reverse();
      const total = bookings.length;
      const latestBooked = total ? formatBookedDate(bookings[0].createdAt) : 'No bookings yet';
      const latestTrip = total ? `${bookings[0].date} (${bookings[0].time})` : 'None scheduled';

      countBadge.textContent = `${total} ${total === 1 ? 'booking' : 'bookings'}`;

      statsEl.innerHTML = `
        <button type="button" class="stat-card" data-stat-action="total">
          <div class="stat-label">Total Bookings</div>
          <div class="stat-value">${total}</div>
          <div class="stat-hint">Click to view all bookings</div>
        </button>
        <button type="button" class="stat-card" data-stat-action="latest">
          <div class="stat-label">Latest Date Booked</div>
          <div class="stat-value" style="font-size:1.12rem;font-family:var(--font-serif);font-weight:700;">${escapeHtml(latestBooked)}</div>
          <div class="stat-hint">Click to view latest booked trip</div>
        </button>
        <button type="button" class="stat-card" data-stat-action="schedule">
          <div class="stat-label">Latest Trip Schedule</div>
          <div class="stat-value" style="font-size:1.12rem;font-family:var(--font-serif);font-weight:700;">${escapeHtml(latestTrip)}</div>
          <div class="stat-hint">Click to view trip details</div>
        </button>
      `;

      statsEl.querySelectorAll('.stat-card').forEach((card) => {
        card.addEventListener('click', () => {
          const action = card.getAttribute('data-stat-action');
          if (!total) {
            openTripModal(
              'No Bookings Yet',
              '<p class="modal-empty">You have no bookings yet. Click <strong>Start to Book</strong> below to create your first educational trip reservation.</p>'
            );
            return;
          }

          if (action === 'total') {
            const allHtml = bookings
              .map(
                (b) => `
                <div class="booking-item">
                  <div><strong>${escapeHtml(b.reference)}</strong> &mdash; ${escapeHtml(b.serviceType)}</div>
                  <div><strong>Booked on:</strong> ${escapeHtml(formatBookedDate(b.createdAt))}</div>
                  <div><strong>When &amp; Time:</strong> ${escapeHtml(b.date)} at ${escapeHtml(b.time)}</div>
                  <div><strong>Where / Request:</strong> ${escapeHtml(b.request || 'Standard package destinations')}</div>
                  <div><strong>Payment:</strong> ${escapeHtml(b.paymentMethod)} (${escapeHtml(b.accountName)})</div>
                </div>
              `
              )
              .join('');
            openTripModal(`All Bookings (${total})`, allHtml);
          } else {
            openTripModal('Latest Booked Trip Details', buildBookingDetailHtml(bookings[0]));
          }
        });
      });

      if (!total) {
        historyListEl.innerHTML = `
          <div class="history-empty">
            <p>You have not booked an educational field trip yet.</p>
            <a href="inquiry.html" class="gradient-pill-btn">
              <span class="circle-arrow-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M16 2v4M8 2v4M3 9h18M12 12.5v5M9.5 15h5" />
                </svg>
              </span>
              <span>Start a Book</span>
            </a>
          </div>
        `;
        return;
      }

      historyListEl.innerHTML = bookings
        .map(
          (b, idx) => `
          <article class="history-card" data-booking-index="${idx}" title="Click to inspect full details">
            <div class="history-card-top">
              <span class="history-ref-badge">${escapeHtml(b.reference || 'BOOKING')}</span>
              <span class="history-booked-date">Booked on: ${escapeHtml(formatBookedDate(b.createdAt))}</span>
            </div>
            <div class="history-details-grid">
              <div><strong>Name:</strong> ${escapeHtml(b.name)}</div>
              <div><strong>Email:</strong> ${escapeHtml(b.email)}</div>
              <div><strong>Service Type:</strong> ${escapeHtml(b.serviceType)}</div>
              <div><strong>Trip Date &amp; Time:</strong> ${escapeHtml(b.date)} at ${escapeHtml(b.time)}</div>
              <div><strong>Account Name:</strong> ${escapeHtml(b.accountName)}</div>
              <div><strong>Payment Method:</strong> ${escapeHtml(b.paymentMethod)}</div>
              <div><strong>Account Number:</strong> ${escapeHtml(b.accountNumber || 'N/A (Cash)')}</div>
              <div><strong>Request / Notes:</strong> ${escapeHtml(b.request || 'None')}</div>
            </div>
          </article>
        `
        )
        .join('');

      historyListEl.querySelectorAll('.history-card').forEach((card) => {
        card.addEventListener('click', () => {
          const idx = Number(card.getAttribute('data-booking-index'));
          if (bookings[idx]) {
            openTripModal(`Booking ${bookings[idx].reference || ''}`, buildBookingDetailHtml(bookings[idx]));
          }
        });
      });
    }

    function loadProfileForm() {
      const accounts = readStorage(ACCOUNTS_KEY, []);
      const stored = accounts.find((a) => a.email === currentUser.email.toLowerCase()) || {};
      profName.value = currentUser.name || stored.name || '';
      profEmail.value = currentUser.email || '';
      profSchool.value = currentUser.school || stored.school || '';
      profPhone.value = currentUser.phone || stored.phone || '';
      profCurrentPassword.value = '';
      profNewPassword.value = '';
      profConfirmPassword.value = '';
      profileFeedback.textContent = '';
      profileFeedback.classList.remove('is-success');
    }

    function switchTab(tab) {
      const isHistory = tab === 'history';
      panelHistory.classList.toggle('is-visible', isHistory);
      panelProfile.classList.toggle('is-visible', !isHistory);
      navHistoryBtn.classList.toggle('is-active', isHistory);
      navProfileBtn.classList.toggle('is-active', !isHistory);
      if (isHistory) {
        renderHistory();
      } else {
        loadProfileForm();
      }
    }

    navHistoryBtn.addEventListener('click', () => {
      switchTab('history');
      setSidebarOpen(false);
      const historySection = document.getElementById('historyCardSection');
      if (historySection) {
        historySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        historySection.classList.add('is-highlighted');
        setTimeout(() => historySection.classList.remove('is-highlighted'), 1200);
      }
    });
    navProfileBtn.addEventListener('click', () => {
      switchTab('profile');
      setSidebarOpen(false);
    });

    sidebarLogoutBtn.addEventListener('click', () => {
      removeStorage(USER_KEY);
      window.location.href = 'index.html';
    });

    document.querySelectorAll('[data-toggle-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.getAttribute('data-toggle-target'));
        if (!target) return;
        const isPw = target.type === 'password';
        target.type = isPw ? 'text' : 'password';
        btn.textContent = isPw ? 'Hide' : 'Show';
      });
    });

    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      profileFeedback.classList.remove('is-success');

      const newName = profName.value.trim();
      const newEmail = profEmail.value.trim().toLowerCase();
      const newSchool = profSchool.value.trim();
      const newPhone = profPhone.value.trim();
      const curPw = profCurrentPassword.value;
      const newPw = profNewPassword.value;
      const confPw = profConfirmPassword.value;

      if (!newName) {
        profileFeedback.textContent = 'Name cannot be empty.';
        profName.focus();
        return;
      }
      if (!newEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
        profileFeedback.textContent = 'Please enter a valid Email address.';
        profEmail.focus();
        return;
      }

      const accounts = readStorage(ACCOUNTS_KEY, []);
      const oldEmail = currentUser.email.toLowerCase();
      let idx = accounts.findIndex((a) => a.email === oldEmail);

      // Prevent duplicate email collision if user changed email
      if (newEmail !== oldEmail && accounts.some((a) => a.email === newEmail)) {
        profileFeedback.textContent = 'Another account already uses that email address.';
        profEmail.focus();
        return;
      }

      let updatedPassword = idx !== -1 ? accounts[idx].password : '';
      const wantsPasswordChange = Boolean(curPw || newPw || confPw);

      if (wantsPasswordChange) {
        if (idx !== -1 && accounts[idx].password && curPw !== accounts[idx].password) {
          profileFeedback.textContent = 'Current password is incorrect.';
          profCurrentPassword.focus();
          return;
        }
        if (!newPw || newPw.length < 4) {
          profileFeedback.textContent = 'New password must be at least 4 characters.';
          profNewPassword.focus();
          return;
        }
        if (newPw !== confPw) {
          profileFeedback.textContent = 'New password and confirmation do not match.';
          profConfirmPassword.focus();
          return;
        }
        updatedPassword = newPw;
      }

      const updatedAccount = {
        name: newName,
        email: newEmail,
        school: newSchool,
        phone: newPhone,
        password: updatedPassword
      };

      if (idx !== -1) {
        accounts[idx] = updatedAccount;
      } else {
        accounts.push(updatedAccount);
      }
      writeStorage(ACCOUNTS_KEY, accounts);

      // Keep bookings linked if email was updated
      if (newEmail !== oldEmail) {
        const allBookings = readStorage(BOOKINGS_KEY, []);
        const migrated = allBookings.map((b) => {
          const owner = (b.userEmail || b.email || '').toLowerCase();
          return owner === oldEmail ? { ...b, userEmail: newEmail } : b;
        });
        writeStorage(BOOKINGS_KEY, migrated);
      }

      currentUser = {
        name: newName,
        email: newEmail,
        school: newSchool,
        phone: newPhone
      };
      writeStorage(USER_KEY, currentUser);

      const draft = readStorage(DRAFT_KEY, {});
      draft.name = newName;
      draft.email = newEmail;
      writeStorage(DRAFT_KEY, draft);

      syncUserHeader();
      profCurrentPassword.value = '';
      profNewPassword.value = '';
      profConfirmPassword.value = '';
      profileFeedback.classList.add('is-success');
      profileFeedback.textContent = wantsPasswordChange
        ? 'Profile and password updated successfully!'
        : 'Profile updated successfully!';
    });

    syncUserHeader();
    renderHistory();
  }

  /* =========================================================
     INQUIRY FORM PAGE (3 STEPS)
     ========================================================= */
  function initInquiryPage() {
    let currentStep = 1;

    const stepSections = {
      1: document.getElementById('step1'),
      2: document.getElementById('step2'),
      3: document.getElementById('step3')
    };
    const stepIndicators = document.querySelectorAll('[data-step-indicator]');
    const feedbackEl = document.getElementById('formFeedback');
    const backBtn = document.getElementById('backBtn');
    const nextBtn = document.getElementById('nextBtn');
    const proceedStep1Btn = document.getElementById('proceedStep1Btn');
    const proceedStep2Btn = document.getElementById('proceedStep2Btn');
    const footerNav = document.getElementById('inquiryFooterNav');

    // Form fields
    const fields = {
      name: document.getElementById('regName'),
      date: document.getElementById('regDate'),
      timeSelect: document.getElementById('regTimeSelect'),
      timeOtherWrap: document.getElementById('regTimeOtherWrap'),
      timeOther: document.getElementById('regTimeOther'),
      email: document.getElementById('regEmail'),
      serviceType: document.getElementById('regService'),
      request: document.getElementById('regRequest'),
      accountName: document.getElementById('payAccountName'),
      accountNumber: document.getElementById('payAccountNumber')
    };

    const radioBook = document.getElementById('radioBook');
    const radioBackReg = document.getElementById('radioBackReg');

    // Review modal elements
    const openReviewBtn = document.getElementById('openReviewBtn');
    const confirmSummaryGrid = document.getElementById('confirmSummaryGrid');
    const reviewModal = document.getElementById('reviewModal');
    const closeReviewBtn = document.getElementById('closeReviewBtn');
    const confirmCloseReviewBtn = document.getElementById('confirmCloseReviewBtn');
    const editInfoBtn = document.getElementById('editInfoBtn');
    const reviewModalBody = document.getElementById('reviewModalBody');

    function getCheckedValue(name) {
      const el = document.querySelector(`input[name="${name}"]:checked`);
      return el ? el.value : '';
    }

    function setCheckedValue(name, value) {
      if (!value) return;
      const el = document.querySelector(`input[name="${name}"][value="${CSS.escape(value)}"]`);
      if (el) el.checked = true;
    }

    function showFeedback(message) {
      feedbackEl.textContent = message || '';
    }

    const PRESET_TIMES = [
      '7:00 AM to 3:00 PM',
      '8:00 AM to 4:00 PM',
      '9:00 AM to 5:00 PM'
    ];

    function syncTimeOtherVisibility() {
      const isOther = fields.timeSelect && fields.timeSelect.value === 'Other';
      if (fields.timeOtherWrap) {
        fields.timeOtherWrap.style.display = isOther ? 'flex' : 'none';
      }
    }

    function getSelectedTime() {
      if (!fields.timeSelect) return '';
      if (fields.timeSelect.value === 'Other') {
        return fields.timeOther ? fields.timeOther.value.trim() : '';
      }
      return fields.timeSelect.value;
    }

    function collectFormData() {
      return {
        name: fields.name.value.trim(),
        date: fields.date.value.trim(),
        time: getSelectedTime(),
        email: fields.email.value.trim(),
        serviceType: fields.serviceType.value,
        request: fields.request.value.trim(),
        accountName: fields.accountName.value.trim(),
        paymentMethod: getCheckedValue('paymentMethod'),
        accountNumber: fields.accountNumber.value.trim()
      };
    }

    function saveDraft() {
      writeStorage(DRAFT_KEY, collectFormData());
    }

    function loadDraft() {
      const draft = readStorage(DRAFT_KEY, {});
      const user = readStorage(USER_KEY, null);
      const params = new URLSearchParams(window.location.search);
      const pkgParam = params.get('package');
      const destParam = params.get('destination');

      if (draft.name) {
        fields.name.value = draft.name;
      } else if (user && user.name) {
        fields.name.value = user.name;
      }
      if (draft.date) fields.date.value = draft.date;
      if (draft.time) {
        if (PRESET_TIMES.includes(draft.time)) {
          fields.timeSelect.value = draft.time;
        } else {
          fields.timeSelect.value = 'Other';
          fields.timeOther.value = draft.time;
        }
      }
      syncTimeOtherVisibility();
      if (draft.email) {
        fields.email.value = draft.email;
      } else if (user && user.email) {
        fields.email.value = user.email;
      }
      if (pkgParam || draft.serviceType) {
        fields.serviceType.value = pkgParam || draft.serviceType;
      }
      if (destParam && !draft.request) {
        fields.request.value = `Interested destination: ${destParam}`;
      } else if (draft.request) {
        fields.request.value = draft.request;
      }
      if (draft.accountName) fields.accountName.value = draft.accountName;
      if (draft.paymentMethod) setCheckedValue('paymentMethod', draft.paymentMethod);
      if (draft.accountNumber) fields.accountNumber.value = draft.accountNumber;
    }

    function validateStep1() {
      const d = collectFormData();
      if (!d.name) {
        showFeedback('Please enter your Name.');
        fields.name.focus();
        return false;
      }
      if (!d.date) {
        showFeedback('Please enter your preferred Date (ex. 11-30-2024).');
        fields.date.focus();
        return false;
      }
      if (!d.time) {
        if (fields.timeSelect && fields.timeSelect.value === 'Other') {
          showFeedback('Please type your preferred custom time.');
          fields.timeOther.focus();
        } else {
          showFeedback('Please select your preferred Time.');
          fields.timeSelect.focus();
        }
        return false;
      }
      if (!d.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) {
        showFeedback('Please enter a valid Email address.');
        fields.email.focus();
        return false;
      }
      if (!d.serviceType) {
        showFeedback('Please select a Service Type.');
        fields.serviceType.focus();
        return false;
      }
      showFeedback('');
      return true;
    }

    function validateStep2() {
      const d = collectFormData();
      if (!d.accountName) {
        showFeedback('Please enter the Account Name.');
        fields.accountName.focus();
        return false;
      }
      if (!d.paymentMethod) {
        showFeedback('Please select a Payment Method.');
        return false;
      }
      if (d.paymentMethod !== 'Cash' && !d.accountNumber) {
        showFeedback('Please enter your Account Number for the selected payment method.');
        fields.accountNumber.focus();
        return false;
      }
      showFeedback('');
      return true;
    }

    function renderConfirmationSummary() {
      if (!confirmSummaryGrid) return;
      const d = collectFormData();
      confirmSummaryGrid.innerHTML = `
        <div><strong>Name:</strong> ${escapeHtml(d.name || '—')}</div>
        <div><strong>Date:</strong> ${escapeHtml(d.date || '—')}</div>
        <div><strong>Time:</strong> ${escapeHtml(d.time || '—')}</div>
        <div><strong>Email:</strong> ${escapeHtml(d.email || '—')}</div>
        <div><strong>Service Type:</strong> ${escapeHtml(d.serviceType || '—')}</div>
        <div><strong>Request:</strong> ${escapeHtml(d.request || 'None')}</div>
        <div><strong>Account Name:</strong> ${escapeHtml(d.accountName || '—')}</div>
        <div><strong>Payment Method:</strong> ${escapeHtml(d.paymentMethod || '—')}</div>
        <div><strong>Account Number:</strong> ${escapeHtml(d.accountNumber || (d.paymentMethod === 'Cash' ? 'N/A (Cash)' : '—'))}</div>
      `;
    }

    function goToStep(step) {
      currentStep = step;
      showFeedback('');

      Object.entries(stepSections).forEach(([num, section]) => {
        section.classList.toggle('is-visible', Number(num) === step);
      });

      stepIndicators.forEach((indicator) => {
        const num = Number(indicator.getAttribute('data-step-indicator'));
        indicator.classList.toggle('is-active', num === step);
        indicator.classList.toggle('is-completed', num < step);
      });

      // Step 1 (Registration): Back to dashboard/home + Proceed button inside card
      // Step 2 (Payment): Back to Registration + Proceed button inside card
      // Step 3 (Confirmation): Back to Payment only
      footerNav.style.display = 'flex';
      backBtn.style.display = 'inline-flex';
      nextBtn.style.display = 'none';

      if (step === 3) {
        renderConfirmationSummary();
      }

      if (radioBook) radioBook.checked = false;
      if (radioBackReg) radioBackReg.checked = false;
      saveDraft();
    }

    function submitBooking() {
      const cancelChoice = getCheckedValue('cancelPolicy');
      const detailsChoice = getCheckedValue('detailsCorrect');

      if (cancelChoice !== 'Agree') {
        showFeedback('Please select "Agree" to the 48-hour cancellation policy before booking.');
        if (radioBook) radioBook.checked = false;
        return;
      }

      if (detailsChoice !== 'Yes') {
        showFeedback('Please confirm "Yes" that your details are correct, or go back to edit.');
        if (radioBook) radioBook.checked = false;
        return;
      }

      const data = collectFormData();
      const user = readStorage(USER_KEY, null);
      const reference = 'WFWT-' + Date.now().toString().slice(-6);
      const bookingRecord = {
        ...data,
        userEmail: user && user.email ? user.email.toLowerCase() : data.email.toLowerCase(),
        reference,
        createdAt: new Date().toISOString()
      };

      const existing = readStorage(BOOKINGS_KEY, []);
      existing.push(bookingRecord);
      writeStorage(BOOKINGS_KEY, existing);
      writeStorage('wefun_wetrip_last_ref', reference);
      removeStorage(DRAFT_KEY);

      window.location.href = `success.html?ref=${encodeURIComponent(reference)}`;
    }

    // Event Listeners
    Object.values(fields).forEach((el) => {
      if (el && el !== fields.timeOtherWrap) {
        el.addEventListener('input', saveDraft);
        el.addEventListener('change', saveDraft);
      }
    });
    if (fields.timeSelect) {
      fields.timeSelect.addEventListener('change', () => {
        syncTimeOtherVisibility();
        if (fields.timeSelect.value === 'Other' && fields.timeOther) {
          fields.timeOther.focus();
        }
        saveDraft();
      });
    }
    document.querySelectorAll('input[name="paymentMethod"]').forEach((r) => {
      r.addEventListener('change', () => {
        saveDraft();
        if (r.value === 'Cash' && !fields.accountNumber.value.trim()) {
          fields.accountNumber.placeholder = 'Optional for Cash (e.g., Pay on-site)';
        } else {
          fields.accountNumber.placeholder = 'Enter account / reference number';
        }
      });
    });

    backBtn.addEventListener('click', () => {
      if (currentStep === 1) {
        saveDraft();
        const user = readStorage(USER_KEY, null);
        window.location.href = user && user.email ? 'dashboard.html' : 'index.html';
      } else {
        goToStep(currentStep - 1);
      }
    });

    // Allow pressing Enter inside Step 1 single-line inputs to proceed to Payment
    [fields.name, fields.date, fields.timeOther, fields.email].forEach((inputEl) => {
      if (!inputEl) return;
      inputEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && currentStep === 1) {
          e.preventDefault();
          if (validateStep1()) goToStep(2);
        }
      });
    });

    if (proceedStep1Btn) {
      proceedStep1Btn.addEventListener('click', () => {
        if (validateStep1()) {
          goToStep(2);
        }
      });
    }

    if (proceedStep2Btn) {
      proceedStep2Btn.addEventListener('click', () => {
        if (validateStep2()) {
          goToStep(3);
        }
      });
    }

    nextBtn.addEventListener('click', () => {
      if (currentStep === 1 && validateStep1()) {
        goToStep(2);
      } else if (currentStep === 2 && validateStep2()) {
        goToStep(3);
      }
    });

    // Allow clicking completed/previous step dots
    stepIndicators.forEach((indicator) => {
      indicator.addEventListener('click', () => {
        const target = Number(indicator.getAttribute('data-step-indicator'));
        if (target < currentStep) {
          goToStep(target);
        } else if (target === 2 && currentStep === 1 && validateStep1()) {
          goToStep(2);
        } else if (target === 3 && currentStep === 2 && validateStep2()) {
          goToStep(3);
        }
      });
    });

    // Confirmation step actions
    if (radioBook) {
      radioBook.addEventListener('change', () => {
        if (radioBook.checked) submitBooking();
      });
    }

    if (radioBackReg) {
      radioBackReg.addEventListener('change', () => {
        if (radioBackReg.checked) goToStep(1);
      });
    }

    document.querySelectorAll('input[name="detailsCorrect"]').forEach((r) => {
      r.addEventListener('change', () => {
        if (r.value === 'No' && r.checked) {
          showFeedback('Click "Back at registration form", the "Back" button below, or "Popup view" -> "Edit Details" to update your info.');
        } else {
          showFeedback('');
        }
      });
    });

    // Review Summary Modal
    function openReviewModal() {
      const d = collectFormData();
      reviewModalBody.innerHTML = `
        <div class="booking-item"><strong>Name:</strong> ${escapeHtml(d.name)}</div>
        <div class="booking-item"><strong>Date &amp; Time:</strong> ${escapeHtml(d.date)} at ${escapeHtml(d.time)}</div>
        <div class="booking-item"><strong>Email:</strong> ${escapeHtml(d.email)}</div>
        <div class="booking-item"><strong>Service Type:</strong> ${escapeHtml(d.serviceType)}</div>
        <div class="booking-item"><strong>Request:</strong> ${escapeHtml(d.request || 'None')}</div>
        <div class="booking-item"><strong>Account Name:</strong> ${escapeHtml(d.accountName)}</div>
        <div class="booking-item"><strong>Payment Method:</strong> ${escapeHtml(d.paymentMethod)}</div>
        <div class="booking-item"><strong>Account Number:</strong> ${escapeHtml(d.accountNumber || 'N/A (Cash)')}</div>
      `;
      reviewModal.classList.add('is-open');
    }

    if (openReviewBtn && reviewModal) {
      openReviewBtn.addEventListener('click', openReviewModal);
      closeReviewBtn.addEventListener('click', () => reviewModal.classList.remove('is-open'));
      confirmCloseReviewBtn.addEventListener('click', () => reviewModal.classList.remove('is-open'));
      editInfoBtn.addEventListener('click', () => {
        reviewModal.classList.remove('is-open');
        goToStep(1);
      });
      reviewModal.addEventListener('click', (e) => {
        if (e.target === reviewModal) reviewModal.classList.remove('is-open');
      });
    }

    loadDraft();
    goToStep(1);
  }

  /* =========================================================
     SUCCESS PAGE
     ========================================================= */
  function initSuccessPage() {
    const refEl = document.getElementById('successRef');
    const dashBtn = document.getElementById('successDashboardBtn');
    const user = readStorage(USER_KEY, null);
    if (dashBtn && user && user.email) {
      dashBtn.style.display = 'inline-flex';
    }
    if (!refEl) return;
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref') || readStorage('wefun_wetrip_last_ref', '');
    if (ref) {
      refEl.textContent = `Booking Reference: ${ref}`;
    }
  }

  const page = document.body.getAttribute('data-page');
  if (page === 'home') initHomePage();
  if (page === 'signin') initSignInPage();
  if (page === 'dashboard') initDashboardPage();
  if (page === 'inquiry') initInquiryPage();
  if (page === 'success') initSuccessPage();
})();
