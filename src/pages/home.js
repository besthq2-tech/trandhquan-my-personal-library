import { COURSES, ARCHIVES, EXTERNAL_PROJECTS } from '../catalog.js'

const mindArchives = ARCHIVES.filter((a) => a.group === 'minds')
const psychArchives = ARCHIVES.filter((a) => a.group === 'psychology')

export default `
<section class="page active" id="page-home" data-route="/home" data-title="Preface">
  <div class="page-shell">
    <div class="desk-hero">
      <div>
        <div class="desk-kicker">CURATED KNOWLEDGE DESK · HCMC</div>
        <h1>A library of <em>everything</em> my mind creates.</h1>
        <p class="desk-lead">
          Six interactive university-grade courses, investor inner monologues, cognitive psychology experiments, and analog circuit notes — organized for fast intuition and instant recall.
        </p>
        <div class="desk-actions">
          <button type="button" class="desk-search-bar" data-open-cmdk>
            <span>Tìm nhanh khóa học, Buffett, DCDS, NPV, Stroop…</span>
            <kbd class="pl-kbd">⌘K</kbd>
          </button>
          <span id="resumeSlot"></span>
        </div>
        <div class="desk-stats">
          <div class="desk-stat">
            <strong>163</strong>
            <span>Bài tương tác · 6 khóa</span>
          </div>
          <div class="desk-stat">
            <strong>36</strong>
            <span>Hồ sơ độc thoại đầu tư</span>
          </div>
          <div class="desk-stat">
            <strong>31</strong>
            <span>Chương lưu trữ chuyên khảo</span>
          </div>
        </div>
      </div>

      <div class="desk-telemetry">
        <div class="eye-panel">
          <div class="terminal-bar">
            <div class="dot"></div>
            <span>rx_data_eye_diagram.log</span>
          </div>
          <canvas id="eyeCanvas"></canvas>
          <div class="eye-metrics">
            <div class="metric">
              <b>32.0</b>
              <span>Gbps PAM4</span>
            </div>
            <div class="metric">
              <b>14.2</b>
              <span>mV Eye Height</span>
            </div>
            <div class="metric">
              <b>0.18</b>
              <span>UI Jitter</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="desk-filters" role="group" aria-label="Lọc nhanh theo mảng nội dung">
      <button type="button" class="desk-filter-btn" data-home-filter="all" aria-pressed="true">Tất cả thư viện</button>
      <button type="button" class="desk-filter-btn" data-home-filter="courses" aria-pressed="false">6 Khóa học tương tác</button>
      <button type="button" class="desk-filter-btn" data-home-filter="minds" aria-pressed="false">Độc thoại đầu tư</button>
      <button type="button" class="desk-filter-btn" data-home-filter="psychology" aria-pressed="false">Tâm lý học &amp; Ghi chú</button>
      <button type="button" class="desk-filter-btn" data-home-filter="external" aria-pressed="false">Tác giả &amp; Dự án ngoài</button>
    </div>

    <section class="desk-section" data-home-section="courses">
      <div class="desk-section-head">
        <div>
          <div class="mini-label">01 · Interactive Curriculum</div>
          <h2>Six Interactive Courses.</h2>
        </div>
        <p>Tiến độ học tập được lưu tự động trên trình duyệt và đồng bộ trực tiếp vào từng thẻ.</p>
      </div>
      <div class="course-grid">
        ${COURSES.map(
          (c) => `
          <a class="course-card" href="${c.href}" style="--card-accent:${c.accent}">
            <div class="course-card-top">
              <span class="course-idx">${c.index}</span>
              <span class="course-badge">${c.badge}</span>
            </div>
            <h3>${c.viTitle}</h3>
            <div class="course-en">${c.title}</div>
            <p class="course-summary">${c.summary}</p>
            <div class="course-foot" data-progress-course="${c.id}">
              <div class="course-foot-meta">
                <span>${c.stats}</span>
                <strong data-progress-label>0 / ${c.totalItems}</strong>
              </div>
              <div class="course-progress-bar"><b data-progress-fill></b></div>
            </div>
          </a>`,
        ).join('')}
      </div>
    </section>

    <section class="desk-section" data-home-section="minds">
      <div class="desk-section-head">
        <div>
          <div class="mini-label">02 · Decision Simulation</div>
          <h2>Inner Monologues.</h2>
        </div>
        <p>Tái dựng diễn biến tâm lý, kỳ vọng và kỷ luật phân bổ vốn qua những quyết định mang tính lịch sử.</p>
      </div>
      <div class="monologue-grid">
        ${mindArchives
          .map(
            (a) => `
          <a class="desk-card" href="${a.href}">
            <div class="desk-card-meta"><b>ARCHIVE · ${a.count} CHƯƠNG</b><span>${a.id.toUpperCase()}</span></div>
            <h3>${a.title}</h3>
            <p>${a.subtitle}</p>
            <div class="desk-tags">${a.tags.map((t) => `<span>${t}</span>`).join('')}</div>
          </a>`,
          )
          .join('')}
      </div>
    </section>

    <section class="desk-section" data-home-section="psychology">
      <div class="desk-section-head">
        <div>
          <div class="mini-label">03 · Mind &amp; Reference Notes</div>
          <h2>Psychology &amp; Study Archives.</h2>
        </div>
        <p>Các chuyên khảo lưu trữ về tâm lý học phát triển, khoa học nhận thức và sổ tay tài chính gốc.</p>
      </div>
      <div class="archive-strip">
        ${psychArchives
          .map(
            (a) => `
          <a class="desk-card" href="${a.href}">
            <div class="desk-card-meta"><b>NOTEBOOK · ${a.count} CHƯƠNG</b><span>READER</span></div>
            <h3>${a.title}</h3>
            <p>${a.subtitle}</p>
            <div class="desk-tags">${a.tags.map((t) => `<span>${t}</span>`).join('')}</div>
          </a>`,
          )
          .join('')}
      </div>
    </section>

    <section class="author-footer" data-home-section="external">
      <div class="author-card">
        <div class="author-bio">
          <img src="/avatar.png" alt="Tran Duc Hong Quan" />
          <div>
            <div class="mini-label" style="margin-bottom:4px">About the Author</div>
            <h3>Tran Duc Hong Quan</h3>
            <p>Analog / High-Speed Die-to-Die IC Designer · HCMC (since 2019)</p>
          </div>
        </div>
        <p class="author-quote">
          “Our brains are excellent for processing information, terrible at storing it. Writing visual, structured intuition prevents knowledge decay across circuit design and capital allocation.”
        </p>
        <div class="contact-row">
          <a class="contact-pill" href="mailto:trandhquan@gmail.com">✉ trandhquan@gmail.com</a>
          <a class="contact-pill" href="https://www.linkedin.com/in/h%E1%BB%93ng-qu%C3%A2n-6a0962196" target="_blank" rel="noopener">in LinkedIn Profile ↗</a>
        </div>
      </div>

      <div class="shelf-stack">
        ${EXTERNAL_PROJECTS.map(
          (p) => `
          <a class="ext-card" href="${p.href}" target="_blank" rel="noopener">
            <div>
              <strong>${p.title} ↗</strong>
              <p>${p.description}</p>
            </div>
            <span class="ext-tag">${p.tag}</span>
          </a>`,
        ).join('')}
        <div class="shelf-books">
          <div class="shelf-book">
            <small>Microelectronics · Razavi</small>
            <strong>Design of Analog CMOS Integrated Circuits</strong>
          </div>
          <div class="shelf-book">
            <small>High-Speed SerDes · Razavi</small>
            <strong>Design of Integrated Circuits for Optical Communications</strong>
          </div>
        </div>
      </div>
    </section>
  </div>
</section>
`;
