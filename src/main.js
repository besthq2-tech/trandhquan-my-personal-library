import './style.css';
import './redesign.css';
import './library-nav.css';
import { COURSES, readLibraryProgress } from './catalog.js';
import { mountLibraryNav, openCommandPalette } from './library-nav.js';
import homeHTML from './pages/home.js';
import mindsHTML from './pages/minds.js';
import buffettHTML, { buffettPages } from './pages/buffett_berkshire.js';
import aftermathHTML, { aftermathPages } from './pages/buffett_aftermath.js';
import seesHTML, { seesPages } from './pages/buffett_sees_candies.js';
import nfmHTML, { nfmPages } from './pages/buffett_nfm.js';
import geicoHTML, { geicoPages } from './pages/buffett_geico.js';
import genreHTML, { genrePages } from './pages/buffett_gen_re.js';
import midamericanHTML, { midamericanPages } from './pages/buffett_midamerican.js';
import bnsfHTML, { bnsfPages } from './pages/buffett_bnsf.js';
import pccHTML, { pccPages } from './pages/buffett_pcc.js';
import alleghanyHTML, { alleghanyPages } from './pages/buffett_alleghany.js';
import appleHTML, { applePages } from './pages/buffett_apple.js';
import buffettIndexHTML from './pages/buffett_index.js';
import dcdsIndexHTML from './pages/dcds_index.js';
import dcds2004HTML, { dcds2004Pages } from './pages/dcds_2004.js';
import dcds2005HTML, { dcds2005Pages } from './pages/dcds_2005.js';
import dcds2008HTML, { dcds2008Pages } from './pages/dcds_2008.js';
import dcds2009HTML, { dcds2009Pages } from './pages/dcds_2009.js';
import dcds2011HTML, { dcds2011Pages } from './pages/dcds_2011.js';
import dcds2014HTML, { dcds2014Pages } from './pages/dcds_2014.js';
import dcds2015HTML, { dcds2015Pages } from './pages/dcds_2015.js';
import dcds2018HTML, { dcds2018Pages } from './pages/dcds_2018.js';
import dcds2020HTML, { dcds2020Pages } from './pages/dcds_2020.js';
import dcds2021HTML, { dcds2021Pages } from './pages/dcds_2021.js';
import dcds2022HTML, { dcds2022Pages } from './pages/dcds_2022.js';
import dcds2023HTML, { dcds2023Pages } from './pages/dcds_2023.js';
import dcds2024HTML, { dcds2024Pages } from './pages/dcds_2024.js';
import dcds2025HTML, { dcds2025Pages } from './pages/dcds_2025.js';
import dcds2026HTML, { dcds2026Pages } from './pages/dcds_2026.js';
import vesafIndexHTML from './pages/vesaf_index.js';
import vesaf2017HTML, { vesaf2017Pages } from './pages/vesaf_2017.js';
import vesaf2018HTML, { vesaf2018Pages } from './pages/vesaf_2018.js';
import vesaf2019HTML, { vesaf2019Pages } from './pages/vesaf_2019.js';
import vesaf2020HTML, { vesaf2020Pages } from './pages/vesaf_2020.js';
import vesaf2021HTML, { vesaf2021Pages } from './pages/vesaf_2021.js';
import vesaf2022HTML, { vesaf2022Pages } from './pages/vesaf_2022.js';
import vesaf2023HTML, { vesaf2023Pages } from './pages/vesaf_2023.js';
import vesaf2024HTML, { vesaf2024Pages } from './pages/vesaf_2024.js';
import vesaf2025HTML, { vesaf2025Pages } from './pages/vesaf_2025.js';
import vesaf2026HTML, { vesaf2026Pages } from './pages/vesaf_2026.js';
import psychIndexHTML from './pages/psychology_index.js';
import psychCh1HTML, { psychCh1Pages } from './pages/psychology_ch1.js';
import psychCh3HTML, { psychCh3Pages } from './pages/psychology_ch3.js';
import psychCh4HTML, { psychCh4Pages } from './pages/psychology_ch4.js';
import psychCh5HTML, { psychCh5Pages } from './pages/psychology_ch5.js';
import psychCh6HTML, { psychCh6Pages } from './pages/psychology_ch6.js';
import psychCh7HTML, { psychCh7Pages } from './pages/psychology_ch7.js';
import psychCh8HTML, { psychCh8Pages } from './pages/psychology_ch8.js';
import psychCh9HTML, { psychCh9Pages } from './pages/psychology_ch9.js';
import psychCh10HTML, { psychCh10Pages } from './pages/psychology_ch10.js';
import psychCh11HTML, { psychCh11Pages } from './pages/psychology_ch11.js';
import psychCh12HTML, { psychCh12Pages } from './pages/psychology_ch12.js';
import psychCh13HTML, { psychCh13Pages } from './pages/psychology_ch13.js';
import psychCh14HTML, { psychCh14Pages } from './pages/psychology_ch14.js';
import psychCh15HTML, { psychCh15Pages } from './pages/psychology_ch15.js';
import psychCh16HTML, { psychCh16Pages } from './pages/psychology_ch16.js';
import cognitiveIndexHTML from './pages/cognitive_index.js';
import cognitiveCh1HTML, { cognitiveCh1Pages } from './pages/cognitive_ch1.js';
import cognitiveCh2HTML, { cognitiveCh2Pages } from './pages/cognitive_ch2.js';
import cognitiveCh3HTML, { cognitiveCh3Pages } from './pages/cognitive_ch3.js';
import cognitiveCh4HTML, { cognitiveCh4Pages } from './pages/cognitive_ch4.js';
import cognitiveCh5HTML, { cognitiveCh5Pages } from './pages/cognitive_ch5.js';
import cognitiveCh6HTML, { cognitiveCh6Pages } from './pages/cognitive_ch6.js';
import cognitiveCh7HTML, { cognitiveCh7Pages } from './pages/cognitive_ch7.js';
import cognitiveCh8HTML, { cognitiveCh8Pages } from './pages/cognitive_ch8.js';
import cognitiveCh9HTML, { cognitiveCh9Pages } from './pages/cognitive_ch9.js';
import cognitiveCh10HTML, { cognitiveCh10Pages } from './pages/cognitive_ch10.js';
import cognitiveCh11HTML, { cognitiveCh11Pages } from './pages/cognitive_ch11.js';
import cognitiveCh12HTML, { cognitiveCh12Pages } from './pages/cognitive_ch12.js';
import investingCh1HTML, { investingCh1Pages } from './pages/investing_notes1.js';
import investingCh2HTML, { investingCh2Pages } from './pages/investing_notes2.js';
import investingCh3HTML, { investingCh3Pages } from './pages/investing_notes3.js';
import investingCh4HTML, { investingCh4Pages } from './pages/investing_notes4.js';
import { initScrollAnimations } from './animations.js';

const correctPassword = '231197';
const THEME_KEY = 'library-theme';

function isDark() {
  return localStorage.getItem(THEME_KEY) === 'dark';
}

function applyTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  try {
    localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
  } catch {}
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.textContent = dark ? '☀ Sáng' : '☾ Tối';
    btn.setAttribute('aria-label', dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối');
  });
}

applyTheme(isDark());

// Preserve old public chapter links without changing access to the original notes.
function openInvestmentChapter() {
  const match = location.hash.match(/^#\/investing(?:\/(ch(?:[1-9]|1\d|2[0-8])))?$/);
  if (!match) return false;
  location.replace('/investing/' + (match[1] ? '#' + match[1] : ''));
  return true;
}

if (!openInvestmentChapter()) {
  if (localStorage.getItem('library_authenticated') === 'true') {
    initApp();
  } else {
    showLoginGate();
    window.addEventListener('hashchange', openInvestmentChapter);
  }
}

function showLoginGate() {
  const gateHTML = `
    <div class="gate-top-tools">
      <button type="button" class="top-icon-btn" data-open-cmdk>Tìm nhanh <kbd class="pl-kbd">⌘K</kbd></button>
      <button type="button" class="top-icon-btn" data-theme-toggle></button>
    </div>
    <div class="gate-shell">
      <div class="gate-showcase">
        <div class="gate-kicker">TRAN DUC HONG QUAN · DIGITAL LIBRARY</div>
        <h1>Public Interactive Studio &amp; <em>Private</em> Reading Room.</h1>
        <p class="gate-sub">
          Tất cả 6 khóa học tương tác đều mở tự do không cần mật khẩu. Kho lưu trữ cá nhân (Độc thoại đầu tư, Tâm lý học &amp; Ghi chú) nằm sau khóa bảo mật bên cạnh.
        </p>
        <div class="gate-section-label">Public Interactive Courses · Open Access</div>
        <div class="gate-course-grid">
          ${COURSES.map(
            (c) => `
            <a class="gate-course" href="${c.href}" style="--dot:${c.accent}">
              <span class="gate-course-dot"></span>
              <span>
                <strong>${c.viTitle}</strong>
                <small>${c.stats}</small>
              </span>
            </a>`,
          ).join('')}
        </div>
      </div>

      <div class="gate-access-card" id="gateCard">
        <div>
          <div class="gate-kicker" style="margin-bottom:6px">PRIVATE ARCHIVE</div>
          <h2>Unlock Reading Room</h2>
        </div>
        <p class="gate-desc">Nhập mã truy cập để mở toàn bộ 36 hồ sơ độc thoại (Buffett, DCDS, VESAF) và 31 chương lưu trữ.</p>
        <div class="gate-input-wrapper">
          <input type="password" id="gatePassword" class="gate-input" placeholder="••••••" autofocus aria-label="Access key" />
          <div class="gate-error" id="gateError"></div>
        </div>
        <button id="gateUnlockBtn" class="gate-unlock-btn" type="button">Unlock Library →</button>
      </div>
    </div>
  `;
  document.body.innerHTML = gateHTML;
  applyTheme(isDark());
  mountLibraryNav({ current: 'gate', showSwitcher: false });

  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(!isDark()));
  });
  document.querySelectorAll('[data-open-cmdk]').forEach((btn) => {
    btn.addEventListener('click', () => openCommandPalette());
  });

  const passwordInput = document.getElementById('gatePassword');
  const unlockBtn = document.getElementById('gateUnlockBtn');
  const errorDiv = document.getElementById('gateError');
  const gateCard = document.getElementById('gateCard');

  function tryUnlock() {
    const entered = passwordInput.value.trim();
    if (entered === correctPassword) {
      window.removeEventListener('hashchange', openInvestmentChapter);
      localStorage.setItem('library_authenticated', 'true');
      initApp();
    } else {
      errorDiv.textContent = 'Invalid access key. Decryption failed.';
      gateCard.classList.remove('is-shake');
      void gateCard.offsetWidth;
      gateCard.classList.add('is-shake');
      passwordInput.value = '';
      passwordInput.focus();
    }
  }

  unlockBtn.addEventListener('click', tryUnlock);
  passwordInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') tryUnlock();
  });
}

function buildCrumbTrail(hash) {
  const clean = hash.replace(/^\/+/, '');
  if (!clean || clean === 'home') {
    return `<a href="#/home">Library</a> <span>/</span> <strong>Home Desk</strong>`;
  }
  const parts = clean.split('/');
  const labels = {
    minds: ['Minds', '#/minds'],
    buffett: ['Warren Buffett', '#/minds/buffett'],
    dcds: ['DCDS', '#/minds/dcds'],
    vesaf: ['VESAF', '#/minds/vesaf'],
    psychology: ['Dev Psychology', '#/psychology'],
    cognitive: ['Cog Psychology', '#/cognitive'],
    investing: ['Investments Notes', '#/investing/notes1'],
  };
  const nodes = [`<a href="#/home">Home</a>`];
  if (parts[0] in labels) {
    const [lbl, href] = labels[parts[0]];
    if (parts.length === 1) {
      nodes.push(`<span>/</span> <strong>${lbl}</strong>`);
    } else {
      nodes.push(`<span>/</span> <a href="${href}">${lbl}</a>`);
      const sub = parts[1];
      if (sub.startsWith('buffett-')) {
        nodes.push(`<span>/</span> <a href="#/minds/buffett">Warren Buffett</a>`);
        nodes.push(`<span>/</span> <strong>${sub.replace('buffett-', '')}</strong>`);
      } else if (sub.startsWith('dcds-')) {
        nodes.push(`<span>/</span> <a href="#/minds/dcds">DCDS</a>`);
        nodes.push(`<span>/</span> <strong>${sub.replace('dcds-', '')}</strong>`);
      } else if (sub.startsWith('vesaf-')) {
        nodes.push(`<span>/</span> <a href="#/minds/vesaf">VESAF</a>`);
        nodes.push(`<span>/</span> <strong>${sub.replace('vesaf-', '')}</strong>`);
      } else {
        nodes.push(`<span>/</span> <strong>${sub}</strong>`);
      }
    }
  } else {
    nodes.push(`<span>/</span> <strong>${clean}</strong>`);
  }
  return nodes.join(' ');
}

function initApp() {
  const layoutHTML = `
  <div class="app">
    <aside class="sidebar">
      <div class="mobile-row">
        <div class="mobile-title">Hong Quan <span>Personal Library</span></div>
        <div class="mobile-actions">
          <button type="button" class="top-icon-btn" data-open-cmdk aria-label="Tìm nhanh">⌘K</button>
          <button type="button" class="top-icon-btn" data-theme-toggle></button>
          <button type="button" class="menu-btn" id="menuBtn" aria-expanded="false">Menu</button>
        </div>
      </div>

      <section class="brand">
        <div class="eyebrow">HONGQUAN · ARCHIVE</div>
        <h1><span>Hong Quan</span>Library</h1>
        <p>A library of everything my mind creates</p>
      </section>

      <div class="sidebar-search-wrap">
        <button type="button" class="sidebar-search-btn" data-open-cmdk>
          <span>⌕ Tìm nhanh toàn thư viện…</span>
          <kbd class="pl-kbd">⌘K</kbd>
        </button>
      </div>

      <nav class="nav" id="sideNav" aria-label="Main navigation">
        <div class="nav-group-label">Library Desk</div>
        <a class="nav-link active" href="#/home" data-link-route="/home">
          <span class="nav-index">00</span><span>Home Desk &amp; Preface</span>
        </a>

        <div class="nav-group-label">Interactive Courses</div>
        ${COURSES.map(
          (c) => `
          <a class="nav-link" href="${c.href}">
            <span class="course-dot" style="--dot:${c.accent}"></span>
            <span>${c.viTitle}</span>
            <span class="nav-badge">${c.totalItems}</span>
          </a>`,
        ).join('')}

        <div class="nav-group-label">Reading Archives</div>
        <details class="nav-section" data-default-open="true">
          <summary><span>Inner Monologues</span><span class="chev">⌄</span></summary>
          <div class="nav-children" style="padding-left: 8px;">
            <a class="nav-link" href="#/minds" data-link-route="/minds">
              <span class="nav-index">01</span><span>Minds Overview</span>
            </a>

            <details class="nav-section" style="border-top: none;">
              <summary><span>Warren Buffett</span><span class="chev">⌄</span></summary>
              <div class="nav-children">
                <a class="nav-link" href="#/minds/buffett" data-link-route="/minds/buffett"><span class="nav-index">WB</span><span>Index (11)</span></a>
                <a class="nav-link" href="#/minds/buffett-berkshire" data-link-route="/minds/buffett-berkshire"><span class="nav-index">01</span><span>Berkshire Hathaway</span></a>
                <a class="nav-link" href="#/minds/buffett-aftermath" data-link-route="/minds/buffett-aftermath"><span class="nav-index">02</span><span>The Aftermath</span></a>
                <a class="nav-link" href="#/minds/buffett-sees-candies" data-link-route="/minds/buffett-sees-candies"><span class="nav-index">03</span><span>See's Candies</span></a>
                <a class="nav-link" href="#/minds/buffett-nfm" data-link-route="/minds/buffett-nfm"><span class="nav-index">04</span><span>Nebraska Furniture Mart</span></a>
                <a class="nav-link" href="#/minds/buffett-geico" data-link-route="/minds/buffett-geico"><span class="nav-index">05</span><span>GEICO</span></a>
                <a class="nav-link" href="#/minds/buffett-gen-re" data-link-route="/minds/buffett-gen-re"><span class="nav-index">06</span><span>General Re</span></a>
                <a class="nav-link" href="#/minds/buffett-midamerican" data-link-route="/minds/buffett-midamerican"><span class="nav-index">07</span><span>MidAmerican Energy</span></a>
                <a class="nav-link" href="#/minds/buffett-bnsf" data-link-route="/minds/buffett-bnsf"><span class="nav-index">08</span><span>BNSF</span></a>
                <a class="nav-link" href="#/minds/buffett-pcc" data-link-route="/minds/buffett-pcc"><span class="nav-index">09</span><span>Precision Castparts</span></a>
                <a class="nav-link" href="#/minds/buffett-alleghany" data-link-route="/minds/buffett-alleghany"><span class="nav-index">10</span><span>Alleghany</span></a>
                <a class="nav-link" href="#/minds/buffett-apple" data-link-route="/minds/buffett-apple"><span class="nav-index">11</span><span>Apple Inc.</span></a>
              </div>
            </details>

            <details class="nav-section" style="border-top: none;">
              <summary><span>DCDS Archive</span><span class="chev">⌄</span></summary>
              <div class="nav-children">
                <a class="nav-link" href="#/minds/dcds" data-link-route="/minds/dcds"><span class="nav-index">DC</span><span>Index (15)</span></a>
                <a class="nav-link" href="#/minds/dcds-2004" data-link-route="/minds/dcds-2004"><span class="nav-index">04</span><span>2004 Report</span></a>
                <a class="nav-link" href="#/minds/dcds-2005" data-link-route="/minds/dcds-2005"><span class="nav-index">05</span><span>2005 Report</span></a>
                <a class="nav-link" href="#/minds/dcds-2008" data-link-route="/minds/dcds-2008"><span class="nav-index">08</span><span>2008 Report</span></a>
                <a class="nav-link" href="#/minds/dcds-2009" data-link-route="/minds/dcds-2009"><span class="nav-index">09</span><span>2009 Report</span></a>
                <a class="nav-link" href="#/minds/dcds-2011" data-link-route="/minds/dcds-2011"><span class="nav-index">11</span><span>2011 Report</span></a>
                <a class="nav-link" href="#/minds/dcds-2014" data-link-route="/minds/dcds-2014"><span class="nav-index">14</span><span>2014 Report</span></a>
                <a class="nav-link" href="#/minds/dcds-2015" data-link-route="/minds/dcds-2015"><span class="nav-index">15</span><span>2015 Report</span></a>
                <a class="nav-link" href="#/minds/dcds-2018" data-link-route="/minds/dcds-2018"><span class="nav-index">18</span><span>2018 Report</span></a>
                <a class="nav-link" href="#/minds/dcds-2020" data-link-route="/minds/dcds-2020"><span class="nav-index">20</span><span>2020 Report</span></a>
                <a class="nav-link" href="#/minds/dcds-2021" data-link-route="/minds/dcds-2021"><span class="nav-index">21</span><span>2021 Report</span></a>
                <a class="nav-link" href="#/minds/dcds-2022" data-link-route="/minds/dcds-2022"><span class="nav-index">22</span><span>2022 Report</span></a>
                <a class="nav-link" href="#/minds/dcds-2023" data-link-route="/minds/dcds-2023"><span class="nav-index">23</span><span>2023 Report</span></a>
                <a class="nav-link" href="#/minds/dcds-2024" data-link-route="/minds/dcds-2024"><span class="nav-index">24</span><span>2024 Report</span></a>
                <a class="nav-link" href="#/minds/dcds-2025" data-link-route="/minds/dcds-2025"><span class="nav-index">25</span><span>2025 Report</span></a>
                <a class="nav-link" href="#/minds/dcds-2026" data-link-route="/minds/dcds-2026"><span class="nav-index">26</span><span>2026 Report</span></a>
              </div>
            </details>

            <details class="nav-section" style="border-top: none;">
              <summary><span>VESAF Archive</span><span class="chev">⌄</span></summary>
              <div class="nav-children">
                <a class="nav-link" href="#/minds/vesaf" data-link-route="/minds/vesaf"><span class="nav-index">VF</span><span>Index (10)</span></a>
                <a class="nav-link" href="#/minds/vesaf-2017" data-link-route="/minds/vesaf-2017"><span class="nav-index">17</span><span>2017 Report</span></a>
                <a class="nav-link" href="#/minds/vesaf-2018" data-link-route="/minds/vesaf-2018"><span class="nav-index">18</span><span>2018 Report</span></a>
                <a class="nav-link" href="#/minds/vesaf-2019" data-link-route="/minds/vesaf-2019"><span class="nav-index">19</span><span>2019 Report</span></a>
                <a class="nav-link" href="#/minds/vesaf-2020" data-link-route="/minds/vesaf-2020"><span class="nav-index">20</span><span>2020 Report</span></a>
                <a class="nav-link" href="#/minds/vesaf-2021" data-link-route="/minds/vesaf-2021"><span class="nav-index">21</span><span>2021 Report</span></a>
                <a class="nav-link" href="#/minds/vesaf-2022" data-link-route="/minds/vesaf-2022"><span class="nav-index">22</span><span>2022 Report</span></a>
                <a class="nav-link" href="#/minds/vesaf-2023" data-link-route="/minds/vesaf-2023"><span class="nav-index">23</span><span>2023 Report</span></a>
                <a class="nav-link" href="#/minds/vesaf-2024" data-link-route="/minds/vesaf-2024"><span class="nav-index">24</span><span>2024 Report</span></a>
                <a class="nav-link" href="#/minds/vesaf-2025" data-link-route="/minds/vesaf-2025"><span class="nav-index">25</span><span>2025 Report</span></a>
                <a class="nav-link" href="#/minds/vesaf-2026" data-link-route="/minds/vesaf-2026"><span class="nav-index">26</span><span>2026 Report</span></a>
              </div>
            </details>
          </div>
        </details>

        <details class="nav-section" data-default-open="false">
          <summary><span>Psychology</span><span class="chev">⌄</span></summary>
          <div class="nav-children" style="padding-left: 8px;">
            <a class="nav-link" href="#/psychology" data-link-route="/psychology"><span class="nav-index">01</span><span>Dev. Psychology Index</span></a>
            <details class="nav-section" style="border-top: none;">
              <summary><span>Chapters (15)</span><span class="chev">⌄</span></summary>
              <div class="nav-children">
                <a class="nav-link" href="#/psychology/ch1" data-link-route="/psychology/ch1"><span class="nav-index">01</span><span>Human Development</span></a>
                <a class="nav-link" href="#/psychology/ch3" data-link-route="/psychology/ch3"><span class="nav-index">03</span><span>Physical, Perceptual, Motor</span></a>
                <a class="nav-link" href="#/psychology/ch4" data-link-route="/psychology/ch4"><span class="nav-index">04</span><span>Cognitive · Early Childhood</span></a>
                <a class="nav-link" href="#/psychology/ch5" data-link-route="/psychology/ch5"><span class="nav-index">05</span><span>Socioemotional · Infancy</span></a>
                <a class="nav-link" href="#/psychology/ch6" data-link-route="/psychology/ch6"><span class="nav-index">06</span><span>Cognitive &amp; Physical Childhood</span></a>
                <a class="nav-link" href="#/psychology/ch7" data-link-route="/psychology/ch7"><span class="nav-index">07</span><span>Socioemotional Childhood</span></a>
                <a class="nav-link" href="#/psychology/ch8" data-link-route="/psychology/ch8"><span class="nav-index">08</span><span>Cognitive Adolescence</span></a>
                <a class="nav-link" href="#/psychology/ch9" data-link-route="/psychology/ch9"><span class="nav-index">09</span><span>Socioemotional Adolescence</span></a>
                <a class="nav-link" href="#/psychology/ch10" data-link-route="/psychology/ch10"><span class="nav-index">10</span><span>Cognitive Young Adulthood</span></a>
                <a class="nav-link" href="#/psychology/ch11" data-link-route="/psychology/ch11"><span class="nav-index">11</span><span>Middle Adulthood</span></a>
                <a class="nav-link" href="#/psychology/ch12" data-link-route="/psychology/ch12"><span class="nav-index">12</span><span>Work, Leisure, Retirement</span></a>
                <a class="nav-link" href="#/psychology/ch13" data-link-route="/psychology/ch13"><span class="nav-index">13</span><span>Biopsychosocial Middle Adulthood</span></a>
                <a class="nav-link" href="#/psychology/ch14" data-link-route="/psychology/ch14"><span class="nav-index">14</span><span>Cognitive Later Life</span></a>
                <a class="nav-link" href="#/psychology/ch15" data-link-route="/psychology/ch15"><span class="nav-index">15</span><span>Social Aspects Later Life</span></a>
                <a class="nav-link" href="#/psychology/ch16" data-link-route="/psychology/ch16"><span class="nav-index">16</span><span>Dying and Bereavement</span></a>
              </div>
            </details>
          </div>
        </details>

        <details class="nav-section" data-default-open="false">
          <summary><span>Cognitive Psych</span><span class="chev">⌄</span></summary>
          <div class="nav-children" style="padding-left: 8px;">
            <a class="nav-link" href="#/cognitive" data-link-route="/cognitive"><span class="nav-index">02</span><span>Cognitive Index</span></a>
            <details class="nav-section" style="border-top: none;">
              <summary><span>Chapters (12)</span><span class="chev">⌄</span></summary>
              <div class="nav-children">
                <a class="nav-link" href="#/cognitive/ch1" data-link-route="/cognitive/ch1"><span class="nav-index">01</span><span>Intro to Cognitive</span></a>
                <a class="nav-link" href="#/cognitive/ch2" data-link-route="/cognitive/ch2"><span class="nav-index">02</span><span>Neuroscience</span></a>
                <a class="nav-link" href="#/cognitive/ch3" data-link-route="/cognitive/ch3"><span class="nav-index">03</span><span>Visual Perception</span></a>
                <a class="nav-link" href="#/cognitive/ch4" data-link-route="/cognitive/ch4"><span class="nav-index">04</span><span>Attention &amp; Conscious</span></a>
                <a class="nav-link" href="#/cognitive/ch5" data-link-route="/cognitive/ch5"><span class="nav-index">05</span><span>Memory Models</span></a>
                <a class="nav-link" href="#/cognitive/ch6" data-link-route="/cognitive/ch6"><span class="nav-index">06</span><span>Memory Processes</span></a>
                <a class="nav-link" href="#/cognitive/ch7" data-link-route="/cognitive/ch7"><span class="nav-index">07</span><span>Landscape of Memory</span></a>
                <a class="nav-link" href="#/cognitive/ch8" data-link-route="/cognitive/ch8"><span class="nav-index">08</span><span>Org. of Knowledge</span></a>
                <a class="nav-link" href="#/cognitive/ch9" data-link-route="/cognitive/ch9"><span class="nav-index">09</span><span>Language</span></a>
                <a class="nav-link" href="#/cognitive/ch10" data-link-route="/cognitive/ch10"><span class="nav-index">10</span><span>Language in Context</span></a>
                <a class="nav-link" href="#/cognitive/ch11" data-link-route="/cognitive/ch11"><span class="nav-index">11</span><span>Problem Solving</span></a>
                <a class="nav-link" href="#/cognitive/ch12" data-link-route="/cognitive/ch12"><span class="nav-index">12</span><span>Decision Making</span></a>
              </div>
            </details>
          </div>
        </details>
      </nav>

      <section class="ground-rules">
        <h3>Ground Rules</h3>
        <p>Public-safe intuition across systems &amp; capital allocation.</p>
        <button id="lockLibraryBtn" class="lock-btn" type="button">Lock Library</button>
      </section>
    </aside>

    <main class="main">
      <div class="topbar">
        <div class="topbar-inner">
          <div class="crumb-trail" id="crumb"></div>
          <div class="actions top-actions">
            <button type="button" class="top-icon-btn" data-open-cmdk>Tìm nhanh <kbd class="pl-kbd">⌘K</kbd></button>
            <button type="button" class="top-icon-btn" data-theme-toggle></button>
          </div>
        </div>
      </div>
      <div id="pageContainer"></div>
    </main>
  </div>
  `;

  document.body.innerHTML = layoutHTML;
  applyTheme(isDark());
  mountLibraryNav({ current: 'home', showSwitcher: false });

  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTheme(!isDark());
      if ((location.hash || '#/home') === '#/home') initEyeCanvas();
    });
  });

  const routes = {
    '/home': homeHTML,
    '/minds': mindsHTML,
    '/minds/buffett-berkshire': buffettHTML,
    '/minds/buffett-aftermath': aftermathHTML,
    '/minds/buffett-sees-candies': seesHTML,
    '/minds/buffett-nfm': nfmHTML,
    '/minds/buffett-geico': geicoHTML,
    '/minds/buffett-gen-re': genreHTML,
    '/minds/buffett-midamerican': midamericanHTML,
    '/minds/buffett-bnsf': bnsfHTML,
    '/minds/buffett-pcc': pccHTML,
    '/minds/buffett-alleghany': alleghanyHTML,
    '/minds/buffett-apple': appleHTML,
    '/minds/buffett': buffettIndexHTML,
    '/minds/dcds': dcdsIndexHTML,
    '/minds/dcds-2004': dcds2004HTML,
    '/minds/dcds-2005': dcds2005HTML,
    '/minds/dcds-2008': dcds2008HTML,
    '/minds/dcds-2009': dcds2009HTML,
    '/minds/dcds-2011': dcds2011HTML,
    '/minds/dcds-2014': dcds2014HTML,
    '/minds/dcds-2015': dcds2015HTML,
    '/minds/dcds-2018': dcds2018HTML,
    '/minds/dcds-2020': dcds2020HTML,
    '/minds/dcds-2021': dcds2021HTML,
    '/minds/dcds-2022': dcds2022HTML,
    '/minds/dcds-2023': dcds2023HTML,
    '/minds/dcds-2024': dcds2024HTML,
    '/minds/dcds-2025': dcds2025HTML,
    '/minds/dcds-2026': dcds2026HTML,
    '/minds/vesaf': vesafIndexHTML,
    '/minds/vesaf-2017': vesaf2017HTML,
    '/minds/vesaf-2018': vesaf2018HTML,
    '/minds/vesaf-2019': vesaf2019HTML,
    '/minds/vesaf-2020': vesaf2020HTML,
    '/minds/vesaf-2021': vesaf2021HTML,
    '/minds/vesaf-2022': vesaf2022HTML,
    '/minds/vesaf-2023': vesaf2023HTML,
    '/minds/vesaf-2024': vesaf2024HTML,
    '/minds/vesaf-2025': vesaf2025HTML,
    '/minds/vesaf-2026': vesaf2026HTML,
    '/psychology': psychIndexHTML,
    '/psychology/ch1': psychCh1HTML,
    '/psychology/ch3': psychCh3HTML,
    '/psychology/ch4': psychCh4HTML,
    '/psychology/ch5': psychCh5HTML,
    '/psychology/ch6': psychCh6HTML,
    '/psychology/ch7': psychCh7HTML,
    '/psychology/ch8': psychCh8HTML,
    '/psychology/ch9': psychCh9HTML,
    '/psychology/ch10': psychCh10HTML,
    '/psychology/ch11': psychCh11HTML,
    '/psychology/ch12': psychCh12HTML,
    '/psychology/ch13': psychCh13HTML,
    '/psychology/ch14': psychCh14HTML,
    '/psychology/ch15': psychCh15HTML,
    '/psychology/ch16': psychCh16HTML,
    '/cognitive': cognitiveIndexHTML,
    '/cognitive/ch1': cognitiveCh1HTML,
    '/cognitive/ch2': cognitiveCh2HTML,
    '/cognitive/ch3': cognitiveCh3HTML,
    '/cognitive/ch4': cognitiveCh4HTML,
    '/cognitive/ch5': cognitiveCh5HTML,
    '/cognitive/ch6': cognitiveCh6HTML,
    '/cognitive/ch7': cognitiveCh7HTML,
    '/cognitive/ch8': cognitiveCh8HTML,
    '/cognitive/ch9': cognitiveCh9HTML,
    '/cognitive/ch10': cognitiveCh10HTML,
    '/cognitive/ch11': cognitiveCh11HTML,
    '/cognitive/ch12': cognitiveCh12HTML,
    '/investing/notes1': investingCh1HTML,
    '/investing/notes2': investingCh2HTML,
    '/investing/notes3': investingCh3HTML,
    '/investing/notes4': investingCh4HTML,
  };

  const paginatedRoutes = {
    '/minds/buffett-berkshire': buffettPages,
    '/minds/buffett-aftermath': aftermathPages,
    '/minds/buffett-sees-candies': seesPages,
    '/minds/buffett-nfm': nfmPages,
    '/minds/buffett-geico': geicoPages,
    '/minds/buffett-gen-re': genrePages,
    '/minds/buffett-midamerican': midamericanPages,
    '/minds/buffett-bnsf': bnsfPages,
    '/minds/buffett-pcc': pccPages,
    '/minds/buffett-alleghany': alleghanyPages,
    '/minds/buffett-apple': applePages,
    '/minds/dcds-2004': dcds2004Pages,
    '/minds/dcds-2005': dcds2005Pages,
    '/minds/dcds-2008': dcds2008Pages,
    '/minds/dcds-2009': dcds2009Pages,
    '/minds/dcds-2011': dcds2011Pages,
    '/minds/dcds-2014': dcds2014Pages,
    '/minds/dcds-2015': dcds2015Pages,
    '/minds/dcds-2018': dcds2018Pages,
    '/minds/dcds-2020': dcds2020Pages,
    '/minds/dcds-2021': dcds2021Pages,
    '/minds/dcds-2022': dcds2022Pages,
    '/minds/dcds-2023': dcds2023Pages,
    '/minds/dcds-2024': dcds2024Pages,
    '/minds/dcds-2025': dcds2025Pages,
    '/minds/dcds-2026': dcds2026Pages,
    '/minds/vesaf-2017': vesaf2017Pages,
    '/minds/vesaf-2018': vesaf2018Pages,
    '/minds/vesaf-2019': vesaf2019Pages,
    '/minds/vesaf-2020': vesaf2020Pages,
    '/minds/vesaf-2021': vesaf2021Pages,
    '/minds/vesaf-2022': vesaf2022Pages,
    '/minds/vesaf-2023': vesaf2023Pages,
    '/minds/vesaf-2024': vesaf2024Pages,
    '/minds/vesaf-2025': vesaf2025Pages,
    '/minds/vesaf-2026': vesaf2026Pages,
    '/psychology/ch1': psychCh1Pages,
    '/psychology/ch3': psychCh3Pages,
    '/psychology/ch4': psychCh4Pages,
    '/psychology/ch5': psychCh5Pages,
    '/psychology/ch6': psychCh6Pages,
    '/psychology/ch7': psychCh7Pages,
    '/psychology/ch8': psychCh8Pages,
    '/psychology/ch9': psychCh9Pages,
    '/psychology/ch10': psychCh10Pages,
    '/psychology/ch11': psychCh11Pages,
    '/psychology/ch12': psychCh12Pages,
    '/psychology/ch13': psychCh13Pages,
    '/psychology/ch14': psychCh14Pages,
    '/psychology/ch15': psychCh15Pages,
    '/psychology/ch16': psychCh16Pages,
    '/cognitive/ch1': cognitiveCh1Pages,
    '/cognitive/ch2': cognitiveCh2Pages,
    '/cognitive/ch3': cognitiveCh3Pages,
    '/cognitive/ch4': cognitiveCh4Pages,
    '/cognitive/ch5': cognitiveCh5Pages,
    '/cognitive/ch6': cognitiveCh6Pages,
    '/cognitive/ch7': cognitiveCh7Pages,
    '/cognitive/ch8': cognitiveCh8Pages,
    '/cognitive/ch9': cognitiveCh9Pages,
    '/cognitive/ch10': cognitiveCh10Pages,
    '/cognitive/ch11': cognitiveCh11Pages,
    '/cognitive/ch12': cognitiveCh12Pages,
    '/investing/notes1': investingCh1Pages,
    '/investing/notes2': investingCh2Pages,
    '/investing/notes3': investingCh3Pages,
    '/investing/notes4': investingCh4Pages,
  };

  function hydrateHomeDesk() {
    const prog = readLibraryProgress();
    document.querySelectorAll('[data-progress-course]').forEach((el) => {
      const id = el.dataset.progressCourse;
      const item = prog.courses[id];
      if (!item) return;
      const pct = Math.round((item.done / (item.total || 1)) * 100);
      const lbl = el.querySelector('[data-progress-label]');
      const fill = el.querySelector('[data-progress-fill]');
      if (lbl) lbl.textContent = `${item.done} / ${item.total} xong`;
      if (fill) fill.style.width = pct + '%';
    });

    const resumeSlot = document.getElementById('resumeSlot');
    if (resumeSlot && prog.resume) {
      resumeSlot.innerHTML = `<a class="resume-pill" href="${prog.resume.href}">Tiếp tục: ${prog.resume.title} (${prog.resume.label}) →</a>`;
    }

    document.querySelectorAll('[data-home-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.homeFilter;
        document.querySelectorAll('[data-home-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        document.querySelectorAll('[data-home-section]').forEach((sec) => {
          sec.hidden = filter !== 'all' && sec.dataset.homeSection !== filter;
        });
      });
    });

    document.querySelectorAll('#pageContainer [data-open-cmdk]').forEach((btn) => {
      btn.addEventListener('click', () => openCommandPalette());
    });

    initEyeCanvas();
  }

  function hydrateArchiveIndex() {
    const input = document.querySelector('[data-archive-filter]');
    if (!input) return;
    const cards = [...document.querySelectorAll('.archive-grid .archive-card')];
    const countEl = document.querySelector('.archive-count');
    const emptyEl = document.querySelector('.archive-empty');

    const update = () => {
      const q = input.value
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replaceAll('đ', 'd')
        .trim();
      let shown = 0;
      cards.forEach((card) => {
        const txt = card.textContent
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replaceAll('đ', 'd');
        const ok = !q || txt.includes(q);
        card.style.display = ok ? '' : 'none';
        if (ok) shown++;
      });
      if (countEl) countEl.textContent = `${shown} / ${cards.length} mục`;
      if (emptyEl) emptyEl.hidden = shown > 0;
    };

    input.addEventListener('input', update);
    update();
  }

  function handleRouting() {
    if (openInvestmentChapter()) return;
    let hash = window.location.hash.replace(/^#/, '');
    if (!hash || hash === '/' || hash === '') {
      hash = '/home';
      window.location.hash = '#/home';
    }

    document.querySelectorAll('[data-link-route]').forEach((el) => {
      el.classList.toggle('active', el.getAttribute('data-link-route') === hash);
    });

    const crumb = document.getElementById('crumb');
    if (crumb) crumb.innerHTML = buildCrumbTrail(hash);

    const container = document.getElementById('pageContainer');
    if (container) {
      if (routes[hash]) {
        container.innerHTML = routes[hash];
        if (hash === '/home') hydrateHomeDesk();
        else hydrateArchiveIndex();
        if (paginatedRoutes[hash]) initBookPagination(paginatedRoutes[hash]);
      } else {
        container.innerHTML = `
          <div class="page-shell">
            <h1>404</h1>
            <p class="lede">Page not found.</p>
            <a class="button primary" href="#/home">Back to Home Desk</a>
          </div>
        `;
      }
    }

    document.body.classList.remove('menu-open');
    const menuBtn = document.getElementById('menuBtn');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    window.scrollTo(0, 0);
    setTimeout(initScrollAnimations, 50);
  }

  const menuBtn = document.getElementById('menuBtn');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      const isOpen = document.body.classList.toggle('menu-open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  document.querySelectorAll('[data-open-cmdk]').forEach((btn) => {
    btn.addEventListener('click', () => openCommandPalette());
  });

  const lockBtn = document.getElementById('lockLibraryBtn');
  if (lockBtn) {
    lockBtn.addEventListener('click', () => {
      localStorage.removeItem('library_authenticated');
      window.location.reload();
    });
  }

  let cancelCanvasAnimation = null;

  function initEyeCanvas() {
    if (cancelCanvasAnimation) cancelCanvasAnimation();
    const canvas = document.getElementById('eyeCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let t = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(300, rect.width);
      canvas.width = width * dpr;
      canvas.height = 180 * dpr;
      canvas.style.height = '180px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      const w = canvas.clientWidth || 300;
      const h = 180;
      const dark = isDark();
      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = dark ? '#181614' : 'rgba(253, 252, 248, 0.92)';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = dark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(180, 170, 154, 0.24)';
      ctx.lineWidth = 1;

      for (let x = 0; x <= w; x += w / 8) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += h / 6) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const period = w / 3.14;
      const bits = [0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1];

      for (let p = 0; p < 18; p++) {
        const opacity = (dark ? 0.08 : 0.06) + (p % 4) * 0.015;
        ctx.strokeStyle = dark ? `rgba(235, 143, 103, ${opacity})` : `rgba(168, 60, 34, ${opacity})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();

        const phase = (t * 0.4 + p * 12.3) % period;
        const noise = () => (Math.random() - 0.5) * 4;

        bits.forEach((bit, i) => {
          const xPos = i * period - phase;
          const targetY = bit ? h * 0.25 + noise() : h * 0.75 + noise();
          const prevY = i ? (bits[i - 1] ? h * 0.25 : h * 0.75) + noise() : targetY;

          if (i === 0) {
            ctx.moveTo(xPos, targetY);
          } else {
            ctx.lineTo(xPos - 8 + noise(), prevY);
            ctx.bezierCurveTo(xPos - 2, prevY, xPos + 2, targetY, xPos + 10, targetY);
          }
          ctx.lineTo(xPos + period, targetY);
        });
        ctx.stroke();
      }

      t += 1;
      animationFrameId = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    draw();

    cancelCanvasAnimation = () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }

  function initBookPagination(pages) {
    let currentPage = 0;
    const reader = document.querySelector('.book-reader');
    const contentDiv = document.getElementById('bookContent');
    const prevBtn = document.getElementById('prevPageBtn');
    const nextBtn = document.getElementById('nextPageBtn');
    const pageInput = document.getElementById('pageInput');
    const pageTotal = document.getElementById('pageTotal');

    if (reader && !reader.querySelector('.read-progress-track')) {
      const track = document.createElement('div');
      track.className = 'read-progress-track';
      track.innerHTML = '<div class="read-progress-fill"></div>';
      reader.prepend(track);
    }

    function renderPage() {
      if (!contentDiv) return;
      contentDiv.innerHTML = pages[currentPage];

      const fill = reader?.querySelector('.read-progress-fill');
      if (fill) fill.style.width = `${((currentPage + 1) / pages.length) * 100}%`;

      if (pageInput) {
        pageInput.value = currentPage + 1;
        pageInput.max = pages.length;
      }
      if (pageTotal) {
        pageTotal.textContent = `/ ${pages.length}`;
      }

      if (prevBtn) prevBtn.disabled = currentPage === 0;
      if (nextBtn) nextBtn.disabled = currentPage === pages.length - 1;

      setTimeout(() => {
        initScrollAnimations();
        if (window.mermaid) {
          mermaid.run({ querySelector: '.mermaid' }).catch((err) => console.error('Mermaid render error:', err));
        }
      }, 50);
    }

    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentPage > 0) {
          currentPage--;
          renderPage();
        }
      });
      nextBtn.addEventListener('click', () => {
        if (currentPage < pages.length - 1) {
          currentPage++;
          renderPage();
        }
      });

      if (pageInput) {
        pageInput.addEventListener('change', (e) => {
          let val = parseInt(e.target.value, 10);
          if (isNaN(val) || val < 1) val = 1;
          if (val > pages.length) val = pages.length;
          currentPage = val - 1;
          renderPage();
        });
      }

      renderPage();
    }
  }

  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'ArrowLeft') {
      const prevBtn = document.getElementById('prevPageBtn');
      if (prevBtn && !prevBtn.disabled) prevBtn.click();
    } else if (e.key === 'ArrowRight') {
      const nextBtn = document.getElementById('nextPageBtn');
      if (nextBtn && !nextBtn.disabled) nextBtn.click();
    }
  });

  window.addEventListener('hashchange', handleRouting);
  handleRouting();
}
