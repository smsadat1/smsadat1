/**
 * =========================================================================
 * PORTFOLIO DATA CONFIGURATION
 * Edit ONLY this object to customize your name, bio, terminal info, and
 * projects. No HTML changes required!
 * =========================================================================
 */
const PORTFOLIO_DATA = {
    
    name: "S.M Sadat",
    handle: "sadat", // used in the terminal prompt 
    email: "smsadat788@gmail.com",
    githubUrl: "https://github.com/smsadat1",
    linkedinUrl: "https://www.linkedin.com/in/sm-sadat-461755369/",
    resumeUrl: "#resume.pdf",

    // Short 2–3 line intro in the Hero section
    bioLines: [
      "I am a Backend Software Engineer building reliable APIs, backend systems & production infrastructure.",
      "My focus is reliability, low latency, and clean system architecture."
    ],

    // Terminal "About Me" key-value entries
    terminal: [
        {
          key: "location",
          type: "string",
          value: "Dhaka, Bangladesh"
        },
        {
          key: "stack",
          type: "array",
          value: ["Python", "Go", "Django", "FastAPI", "PostgreSQL", "Docker", "Redis"]
        },
        {
          key: "contact",
          type: "links",
          value: [
            { label: "smsadat788@gmail.com", href: "mailto:smsadat788@gmail.com", copyOnClick: true },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/sm-sadat-461755369/" },
            { label: "GitHub", href: "https://github.com/smsadat1" }
          ]
        },
        {
          key: "resume",
          type: "link",
          value: { label: "resume.pdf", href: "#resume" }
        },
        {
          key: "interests",
          type: "array",
          value: ["Linux", "CLI tools", "Backend & Infra", "OSS Projects"]
        }
    ],

    // experience entries
    experience: [
        {
          role: "Platform Maintainer (Volunteer)",
          organization: "UIU Computer Club",
          period: "Present",
          description:
            "Migrating the UIUCCL's programing contest platform from legacy FastAPI microservices architecture to a more maintainable, secure Django monolith with better integration for the new AlpineJudge engine.",
          tags: ["Django", "Python", "PostgreSQL", "Redis", "Docker"],
          linkLabel: "Platform",
          linkUrl: "https://judge.uiucomputerclub.com/" 
        },
        {
          role: "Freelance Work",
          organization: "Luxury Packaging",
          period: "2026",
          description:
            "Built a website for a local import business in Old Dhaka and handled domain purchase and deployment.",
          tags: ["Alpine.js", "Tailwind CSS", "Sanity CMS"],
          linkLabel: "View Work",
          linkUrl: "https://luxurypackagingbd.com" // Replace with your actual link
        }
    ],

    // projects entries
    projects: [
        {
            title: "AlpineJudge",
            description:
              "Stateless, secure, multi-language code execution engine built for high performance and easy deployment.",
            tags: ["Go", "Python", "RabbitMQ", "containerd", "Garage S3", "Github Actions"],
            sourceUrl: "https://github.com/smsadat1/AlpineJudge",
            visualType: "api"
        },
        {
            title: "HardKV",
            description:
              "Persistent in-memory key-value storage engine with first-class persistence and native concurrency.",
            tags: ["C", "Go", "Linux", "Concurrency", "Systems Programming"],
            sourceUrl: "https://github.com/smsadat1/hardKV",
            visualType: "logs"
        },
        {
            title: "RTPoll",
            description:
              "A real-time polling platform that allows users to create and share polls via public links, and and track live results through an interactive interface and insightful visual graph..",
            tags: ["FastAPI", "SQLAlchemy", "Redis", "PostgreSQL"],
            demoLabel: "Live Demo",
            demoUrl: "https://rtpoll.pages.dev",
            sourceUrl: "https://github.com/XST-BD/RTPoll",
            visualType: "terminal"
        },
    ],

    // Achievements — add, remove, or reorder entries here
    achievements: [
        {
          badge: "3rd Place",
          title: "UIU Beatcode 261",
          meta: "Spring 2026",
          description: "Top 3 in UIU Beatcode competitive programming contest."
        },
        {
          badge: "5th Place",
          title: "UIU Freshers Coding Challenge",
          meta: "Summer 2025",
          description: "Top 5 in UIU competitive programming contest."
        },
        {
          badge: "Participant",
          title: "UIU Hackday",
          meta: "Hackathon",
          description: "First ever hackathon of UIU."
        }
    ],
};

    /**
     * Generates clean, backend-themed SVG/HTML visuals for the left side
     * of each project card (no external images required).
     */
    function renderProjectVisual(type) {
      switch (type) {
        case "api":
          return `
            <div class="w-full h-full bg-[#16171d] p-6 sm:p-8 flex flex-col justify-center font-mono text-[11px] sm:text-xs text-[#cfd6f6] select-none">
              <div class="bg-[#111216] rounded-lg border border-white/10 p-4 shadow-lg">
                <div class="flex items-center gap-2 mb-3">
                  <span class="px-2 py-0.5 rounded bg-[#4fd1a5]/15 text-[#4fd1a5] font-semibold text-[10px]">POST</span>
                  <span class="text-white/90">/v1/ratelimit/check</span>
                </div>
                <div class="space-y-1 text-[#9ea4bc]">
                  <div>{</div>
                  <div class="pl-3">"allowed": <span class="text-[#4fd1a5]">true</span>,</div>
                  <div class="pl-3">"remaining": <span class="text-[#f0cf75]">942</span>,</div>
                  <div class="pl-3">"latency_ms": <span class="text-[#56d4e8]">0.64</span></div>
                  <div>}</div>
                </div>
              </div>
            </div>
          `;
        case "logs":
          return `
            <div class="w-full h-full bg-gradient-to-br from-[#191b22] to-[#121317] p-6 sm:p-8 flex flex-col justify-center font-mono text-[11px] select-none">
              <div class="space-y-2.5 text-[#b8bdd6]">
                <div class="flex items-center gap-2">
                  <span class="text-[#4fd1a5]">[OK]</span>
                  <span class="truncate">worker-04 delivered evt_98a1</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-[#56d4e8]">[INFO]</span>
                  <span class="truncate">200 OK · 118ms · hmac valid</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-[#f0cf75]">[RETRY]</span>
                  <span class="truncate">evt_98a2 backoff 2s (1/5)</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-[#4fd1a5]">[OK]</span>
                  <span class="truncate">queue_depth=14 lag=0.3s</span>
                </div>
              </div>
            </div>
          `;
        case "terminal":
          return `
            <div class="w-full h-full bg-[#15161b] p-6 sm:p-8 flex flex-col justify-center font-mono text-[11px] sm:text-xs select-none">
              <div class="space-y-2 text-[#e4e7f5]">
                <div><span class="text-[#4fd1a5]">$</span> migrate up --dry-run</div>
                <div class="text-[#9ea4bc]">→ 001_init_users.sql</div>
                <div class="text-[#9ea4bc]">→ 002_add_indexes.sql</div>
                <div class="text-[#f0cf75]">✓ Checksums verified</div>
                <div class="text-[#4fd1a5]">✓ Applied in 42ms</div>
              </div>
            </div>
          `;
        case "schema":
        default:
          return `
            <div class="w-full h-full bg-gradient-to-br from-[#16171d] to-[#1e2029] p-6 sm:p-8 flex items-center justify-center select-none">
              <svg viewBox="0 0 220 120" class="w-full max-w-[240px] h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="8" y="34" width="58" height="52" rx="6" fill="#25272e" stroke="#7c8aff" stroke-width="1.5"/>
                <text x="37" y="57" text-anchor="middle" fill="#eef0f8" font-family="Fira Code, monospace" font-size="9">Ingest</text>
                <text x="37" y="71" text-anchor="middle" fill="#56d4e8" font-family="Fira Code, monospace" font-size="8">HTTP/2</text>

                <path d="M66 60 H84" stroke="#4fd1a5" stroke-width="2" stroke-dasharray="3 3"/>

                <rect x="84" y="24" width="54" height="72" rx="6" fill="#25272e" stroke="#4fd1a5" stroke-width="1.5"/>
                <text x="111" y="56" text-anchor="middle" fill="#eef0f8" font-family="Fira Code, monospace" font-size="9">Kafka</text>
                <text x="111" y="70" text-anchor="middle" fill="#f0cf75" font-family="Fira Code, monospace" font-size="8">topics</text>

                <path d="M138 60 H156" stroke="#4fd1a5" stroke-width="2" stroke-dasharray="3 3"/>

                <rect x="156" y="34" width="56" height="52" rx="6" fill="#25272e" stroke="#7c8aff" stroke-width="1.5"/>
                <text x="184" y="57" text-anchor="middle" fill="#eef0f8" font-family="Fira Code, monospace" font-size="9">Store</text>
                <text x="184" y="71" text-anchor="middle" fill="#56d4e8" font-family="Fira Code, monospace" font-size="8">OLAP</text>
              </svg>
            </div>
          `;
      }
    }

/**
 * Copies text to clipboard safely using execCommand fallback for iframes.
 */
function copyToClipboard(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();

    try {
      document.execCommand("copy");
      showToast(`Copied ${text}`);
    } catch (err) {
      showToast("Could not copy email");
    }

    document.body.removeChild(textarea);
}

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.remove("opacity-0", "translate-y-2");
    toast.classList.add("opacity-100", "translate-y-0");
  
    clearTimeout(window.__toastTimer);
  
    window.__toastTimer = setTimeout(() => {
      toast.classList.add("opacity-0", "translate-y-2");
      toast.classList.remove("opacity-100", "translate-y-0");
    }, 2200);
}

/**
 * Render Hero Section
 */
function renderHero() {
  
    const heroName = document.getElementById("hero-name");
    heroName.innerHTML = `
      <span class="select-none">&gt;</span>
      <span>${PORTFOLIO_DATA.name}</span>
      <span class="inline-block w-3.5 h-9 sm:h-11 bg-indigoAccent/70 ml-1 cursor-blink"></span>
    `;
    
    const heroBio = document.getElementById("hero-bio");
  
    heroBio.innerHTML =
    PORTFOLIO_DATA.bioLines.map((line) => `<p>${line}</p>`).join("") +
    `<p>Check out my <a href="#projects" class="font-semibold text-indigoAccent hover:underline underline-offset-4">side-projects</a> below.</p>`;
}

/**
 * Render Interactive Terminal Window
 */
function renderTerminal() {
    const container = document.getElementById("terminal-content");
    const handle = PORTFOLIO_DATA.handle;

    const entriesHtml = PORTFOLIO_DATA.terminal
    .map((item) => {
    let outputHtml = "";

    if (item.type === "string") {
        outputHtml = `<div class="text-terminalYellow">"${item.value}"</div>`;
    } else if (item.type === "array") {
        const formatted = item.value.map((v) => `"${v}"`).join(", ");
        outputHtml = `<div class="text-terminalYellow">[${formatted}]</div>`;
    } else if (item.type === "link") {
        outputHtml = `<div>"<a href="${item.value.href}" class="text-terminalCyan hover:underline underline-offset-2">${item.value.label}</a>"</div>`;
    } else if (item.type === "links") {
        const formatted = item.value
        .map((link) => {
            if (link.copyOnClick) {
              return `"<a href="${link.href}" data-copy="${link.label}" class="text-terminalCyan hover:underline underline-offset-2 js-copy-link">${link.label}</a>"`;
            }
            return `"<a href="${link.href}" target="_blank" rel="noopener noreferrer" class="text-terminalCyan hover:underline underline-offset-2">${link.label}</a>"`;
        })
        .join(", ");
        outputHtml = `<div class="text-terminalYellow">[${formatted}]</div>`;
    }

        return `
        <div>
          <div class="text-heading">&gt; ${handle}.${item.key}</div>
          ${outputHtml}
        </div>
        `;
    })
    .join("");

    container.innerHTML = entriesHtml +
    `<div class="text-heading flex items-center gap-1">&gt; <span class="inline-block w-2 h-4 bg-heading/80 cursor-blink"></span></div>`;

    // Attach clipboard listener to email links inside terminal
    container.querySelectorAll(".js-copy-link").forEach((el) => {
        el.addEventListener("click", (e) => {
            e.preventDefault();
        copyToClipboard(el.getAttribute("data-copy"));
        });
    });
}

/**
 * Render Minimal Vertical Timeline for Experience
 */
function renderExperience() {
    const container = document.getElementById("experience-container");
    if (!container || !PORTFOLIO_DATA.experience) return;

        container.innerHTML = PORTFOLIO_DATA.experience
        .map((exp, idx) => {
          const isLast = idx === PORTFOLIO_DATA.experience.length - 1;
          const tagsHtml = (exp.tags || [])
            .map(
              (tag) =>
                `<span class="px-2 py-0.5 text-[11px] font-medium text-heading border border-mintBorder/50 rounded bg-page/60">${tag}</span>`
            )
            .join("");

          const linkHtml = exp.linkUrl
            ? `
              <a
                href="${exp.linkUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-xs font-medium text-indigoAccent hover:underline underline-offset-4 mt-4"
              >
                ${exp.linkLabel || "Link"}
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            `
            : "";

          return `
            <div class="relative pl-8 ${isLast ? "" : "pb-10"}">
                <!-- Vertical timeline line -->
                ${!isLast ? '<div class="absolute left-[7px] top-3 bottom-0 w-px bg-white/10"></div>' : ""}
                <!-- Timeline dot -->
                <span class="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-page border-2 border-indigoAccent"></span>

                <div class="bg-surface border border-white/5 rounded-md p-6 sm:p-7 shadow-card">
                    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <h3 class="text-base sm:text-lg font-semibold text-heading">
                        ${exp.role} <span class="text-indigoAccent font-normal">@ ${exp.organization}</span>
                    </h3>
                    <span class="font-mono text-xs text-terminalMuted flex-shrink-0">${exp.period}</span>
                </div>

                <p class="mt-3 text-[13.5px] sm:text-sm leading-relaxed text-body">
                    ${exp.description}
                </p>

                <div class="mt-4 flex flex-wrap gap-2">
                    ${tagsHtml}
                </div>

                    ${linkHtml}
                </div>
            </div>
          `;
        })
    .join("");
}

/**
 * Render Stacked Horizontal Project Cards
 */
function renderProjects() {
    const container = document.getElementById("projects-container");

    container.innerHTML = PORTFOLIO_DATA.projects
        .map((project) => {
        const tagsHtml = project.tags
        .map(
          (tag) =>
            `<span class="px-2.5 py-1 text-[11px] font-medium text-heading border border-mintBorder/60 rounded bg-page/60">${tag}</span>`
        )
        .join("");

        const demoBtnHtml = project.demoUrl
        ? `
          <a
            href="${project.demoUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-4 py-2 rounded text-xs sm:text-[13px] font-medium bg-indigoAccent text-white shadow-btn hover:bg-indigoHover transition-colors"
          >
            ${project.demoLabel || "Live Demo"}
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        `
        : "";

          return `
            <article class="project-card bg-surface border border-white/5 rounded-md shadow-card overflow-hidden flex flex-col md:flex-row">
              <!-- Left Visual Panel with diagonal chevron/triangle overlap -->
              <div class="project-visual-wrapper w-full md:w-[38%] min-h-[190px] md:min-h-[260px] flex-shrink-0">
                ${renderProjectVisual(project.visualType)}
                <div class="diagonal-indigo-tint hidden md:block"></div>
                <div class="diagonal-white-cut hidden md:block"></div>
              </div>

              <!-- Right Content Panel -->
              <div class="w-full md:w-[62%] p-7 sm:p-9 md:py-10 md:pr-12 md:pl-4 flex flex-col justify-center bg-surface">
                <h3 class="text-xl sm:text-[22px] font-semibold text-heading tracking-tight">
                  ${project.title}
                </h3>
                <p class="mt-3 text-[13.5px] sm:text-sm leading-relaxed text-body">
                  ${project.description}
                </p>

                <!-- Mint-outlined Tech Stack Tags -->
                <div class="mt-5 flex flex-wrap gap-2">
                  ${tagsHtml}
                </div>

                <!-- Action Buttons -->
                <div class="mt-6 flex flex-wrap items-center gap-3">
                  ${demoBtnHtml}

                  <a
                    href="${project.sourceUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 px-4 py-2 rounded text-xs sm:text-[13px] font-medium bg-page/70 text-indigoAccent border border-white/10 hover:border-indigoAccent/60 hover:bg-page transition-colors"
                  >
                    <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                    View Source
                  </a>
                </div>
              </div>
            </article>
          `;
        })
    .join("");
}

/**
* Render Minimal Achievements Cards
*/
function renderAchievements() {
    const container = document.getElementById("achievements-container");
    if (!container || !PORTFOLIO_DATA.achievements) return;

    container.innerHTML = PORTFOLIO_DATA.achievements
      .map((item) => {
        return `
          <div class="bg-surface border border-white/5 rounded-md px-6 py-5 shadow-card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2.5">
                <span class="px-2.5 py-0.5 text-xs font-mono font-medium rounded bg-indigoAccent/15 text-indigoAccent border border-indigoAccent/30">
                  ${item.badge}
                </span>
                <h3 class="text-base font-semibold text-heading">
                  ${item.title}
                </h3>
              </div>
              <p class="text-[13.5px] sm:text-sm text-body">
                ${item.description}
              </p>
            </div>
            <span class="font-mono text-xs text-terminalMuted flex-shrink-0">
              ${item.meta}
            </span>
          </div>
        `;
      })
      .join("");
}

/**
 * Render Minimalist Footer Links
 */
function renderFooter() {
    const container = document.getElementById("footer-links");
    container.innerHTML = `
      <a href="mailto:${PORTFOLIO_DATA.email}" id="footer-email" class="hover:text-indigoAccent transition-colors">
        ${PORTFOLIO_DATA.email}
      </a>
      <span class="text-body/40 select-none">||</span>
      <a href="${PORTFOLIO_DATA.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="hover:text-indigoAccent transition-colors">
        LinkedIn
      </a>
      <span class="text-body/40 select-none">||</span>
      <a href="${PORTFOLIO_DATA.githubUrl}" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class="hover:text-indigoAccent transition-colors inline-flex items-center">
        <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      </a>
    `;

    document.getElementById("footer-email").addEventListener("click", (e) => {
      e.preventDefault();
      copyToClipboard(PORTFOLIO_DATA.email);
    });
}

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
    document.title = `${PORTFOLIO_DATA.name} — Backend Developer`;
    renderHero();
    renderTerminal();
    renderExperience();
    renderProjects();
    renderAchievements();
    renderFooter();
});