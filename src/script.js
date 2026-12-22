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
      "I build reliable software for business and real-world problems.",
      "From customer-facing websites to the systems powering them with security & reliability."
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
          role: "Platform Maintainer (Volunteer) — UIU Programming Contest Platform",
          organization: "UIU Computer Club",
          period: "Present",
          description: [
            "Modernizing the university's programming contest platform, improving its reliability and maintainability while "+ 
            "integrating a new judge engine that I made.",
          ],
          tags: ["Django", "Python", "PostgreSQL", "Redis", "Docker"],
          linkLabel: "Platform",
          linkUrl: "https://judge.uiucomputerclub.com/" 
        },
        {
          role: "Freelance Work",
          organization: "Luxury Packaging",
          period: "2026",
          description: [
            "Built a website for a local import business in Old Dhaka, handled domain purchase and deployment. " + 
            "Also helped maintaining production post deployment.",
          ],
          tags: ["Alpine.js", "Tailwind CSS", "Sanity CMS"],
          linkLabel: "View Work",
          linkUrl: "https://luxurypackagingbd.com" // Replace with your actual link
        }
    ],

    // projects entries
    projects: [
        {
            title: "AlpineJudge — Programming Contest Judge Engine",
            description: [
              "Built a programming contest judge capable of running thousands of isolated workloads while significantly reducing startup overhead. " +
              "Adopted by UIUCCL for internal contest platform backend."
            ],
            tags: ["Go", "Python", "RabbitMQ", "containerd", "Garage S3", "Github Actions"],
            sourceUrl: "https://github.com/smsadat1/AlpineJudge",
            visualType: "api"
        },
        {
            title: "HardKV — Lightweight Data Storage Engine",
            description: [
              "A lightweight data storage engine designed to help software applications manage frequently accessed information " +
              "and persistent records efficiently, with a focus on performance, reliability and minimal infrastructure overhead." 
            ],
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


function renderProjectVisual(type) {
  switch (type) {
    case "api":
      return `
        <div class="w-full h-full bg-[#f3f4f6] p-6 sm:p-8 flex flex-col justify-center font-mono text-[11px] sm:text-xs text-heading select-none border-b md:border-b-0 md:border-r border-borderLight">
          <div class="bg-white rounded-md border border-borderLight p-4 shadow-sm">
            <div class="flex items-center gap-2 mb-3">
              <span class="px-2 py-0.5 rounded bg-accent/10 text-accent font-semibold text-[10px]">POST</span>
              <span class="text-heading font-medium">/v1/judge/execute</span>
            </div>
            <div class="space-y-1 text-muted">
              <div>{</div>
              <div class="pl-3">"status": <span class="text-emerald-600">"accepted"</span>,</div>
              <div class="pl-3">"time_ms": <span class="text-amber-600">12</span>,</div>
              <div class="pl-3">"isolated": <span class="text-sky-600">true</span></div>
              <div>}</div>
            </div>
          </div>
        </div>
      `;
    case "logs":
      return `
        <div class="w-full h-full bg-[#f3f4f6] p-6 sm:p-8 flex flex-col justify-center font-mono text-[11px] select-none border-b md:border-b-0 md:border-r border-borderLight">
          <div class="bg-white rounded-md border border-borderLight p-4 shadow-sm space-y-2.5 text-body">
            <div class="flex items-center gap-2">
              <span class="text-emerald-600 font-semibold">[OK]</span>
              <span class="truncate">SET user:42 "active"</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-sky-600 font-semibold">[INFO]</span>
              <span class="truncate">WAL synced · 0.4ms</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-amber-600 font-semibold">[CACHE]</span>
              <span class="truncate">hit_ratio=98.4%</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-emerald-600 font-semibold">[OK]</span>
              <span class="truncate">GET user:42 → 200</span>
            </div>
          </div>
        </div>
      `;
    case "terminal":
      return `
        <div class="w-full h-full bg-[#f3f4f6] p-6 sm:p-8 flex flex-col justify-center font-mono text-[11px] sm:text-xs select-none border-b md:border-b-0 md:border-r border-borderLight">
          <div class="bg-white rounded-md border border-borderLight p-4 shadow-sm space-y-2 text-heading">
            <div><span class="text-accent font-semibold">$</span> poll --live /id/9x2k</div>
            <div class="text-muted">→ 142 connected clients</div>
            <div class="text-muted">→ Redis pub/sub active</div>
            <div class="text-emerald-600">✓ Results synced in real-time</div>
          </div>
        </div>
      `;
    default:
      return `
        <div class="w-full h-full bg-[#f3f4f6] p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-borderLight">
          <span class="font-mono text-xs text-muted">&lt;system /&gt;</span>
        </div>
      `;
  }
}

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

function renderHero() {
  const navLogo = document.getElementById("nav-logo");
  if (navLogo) {
    navLogo.textContent = `<${PORTFOLIO_DATA.handle} />`;
  }

  const heroName = document.getElementById("hero-name");
  heroName.innerHTML = `
    <span class="block">Hi, I'm ${PORTFOLIO_DATA.name}.</span>
  `;

  const heroBio = document.getElementById("hero-bio");
  heroBio.innerHTML = PORTFOLIO_DATA.bioLines.map((line) => `<p>${line}</p>`).join("");
}

// function renderTerminal() {
//   const container = document.getElementById("terminal-content");
//   const handle = PORTFOLIO_DATA.handle;

//   const entriesHtml = PORTFOLIO_DATA.terminal
//     .map((item) => {
//       let outputHtml = "";

//       if (item.type === "string") {
//         outputHtml = `<div class="text-body">"${item.value}"</div>`;
//       } else if (item.type === "array") {
//         const formatted = item.value.map((v) => `"${v}"`).join(", ");
//         outputHtml = `<div class="text-body">[${formatted}]</div>`;
//       } else if (item.type === "link") {
//         outputHtml = `<div>"<a href="${item.value.href}" class="text-accent hover:underline underline-offset-2">${item.value.label}</a>"</div>`;
//       } else if (item.type === "links") {
//         const formatted = item.value
//           .map((link) => {
//             if (link.copyOnClick) {
//               return `"<a href="${link.href}" data-copy="${link.label}" class="text-accent hover:underline underline-offset-2 js-copy-link">${link.label}</a>"`;
//             }
//             return `"<a href="${link.href}" target="_blank" rel="noopener noreferrer" class="text-accent hover:underline underline-offset-2">${link.label}</a>"`;
//           })
//           .join(", ");
//         outputHtml = `<div class="text-body">[${formatted}]</div>`;
//       }

//       return `
//         <div>
//           <div class="text-heading font-medium"><span class="text-accent">&gt;</span> ${handle}.${item.key}</div>
//           ${outputHtml}
//         </div>
//       `;
//     })
//     .join("");

//   container.innerHTML =
//     entriesHtml +
//     `<div class="text-heading flex items-center gap-1"><span class="text-accent">&gt;</span> <span class="inline-block w-2 h-4 bg-accent cursor-blink"></span></div>`;

//   container.querySelectorAll(".js-copy-link").forEach((el) => {
//     el.addEventListener("click", (e) => {
//       e.preventDefault();
//       copyToClipboard(el.getAttribute("data-copy"));
//     });
//   });
// }

function renderExperience() {
  const container = document.getElementById("experience-container");
  if (!container || !PORTFOLIO_DATA.experience) return;

  container.innerHTML = PORTFOLIO_DATA.experience
    .map((exp, idx) => {
      const isLast = idx === PORTFOLIO_DATA.experience.length - 1;
      const tagsHtml = (exp.tags || [])
        .map(
          (tag) =>
            `<span class="px-2.5 py-0.5 text-[11px] font-mono font-medium text-heading bg-surfaceAlt border border-borderLight rounded">${tag}</span>`
        )
        .join("");

      const linkHtml = exp.linkUrl
        ? `
          <a
            href="${exp.linkUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-accent hover:text-accentHover hover:underline underline-offset-4 mt-4"
          >
            ${exp.linkLabel || "Link"}
            <span aria-hidden="true">↗</span>
          </a>
        `
        : "";

      const descText = Array.isArray(exp.description) ? exp.description.join(" ") : exp.description;

      return `
        <div class="relative pl-8 ${isLast ? "" : "pb-8"}">
          ${!isLast ? '<div class="absolute left-[7px] top-3 bottom-0 w-px bg-borderLight"></div>' : ""}
          <span class="absolute left-0 top-2 w-3.5 h-3.5 rounded-full bg-white border-2 border-accent"></span>

          <div class="card-hover bg-surface border border-borderLight rounded-lg p-6 sm:p-7 shadow-card">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <h3 class="text-base sm:text-lg font-semibold text-heading">
                ${exp.role} <span class="text-accent font-normal">@ ${exp.organization}</span>
              </h3>
              <span class="font-mono text-xs text-muted flex-shrink-0">${exp.period}</span>
            </div>

            <p class="mt-3 text-sm leading-relaxed text-body">
              ${descText}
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

function renderProjects() {
  const container = document.getElementById("projects-container");

  container.innerHTML = PORTFOLIO_DATA.projects
    .map((project) => {
      const tagsHtml = project.tags
        .map(
          (tag) =>
            `<span class="px-2.5 py-1 text-[11px] font-mono font-medium text-heading border border-borderLight rounded bg-surfaceAlt">${tag}</span>`
        )
        .join("");

      const demoBtnHtml = project.demoUrl
        ? `
          <a
            href="${project.demoUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-4 py-2 rounded font-mono text-xs font-medium bg-accent text-white shadow-btn hover:bg-accentHover transition-colors"
          >
            ${project.demoLabel || "Live Demo"}
            <span aria-hidden="true">↗</span>
          </a>
        `
        : "";

      const descText = Array.isArray(project.description) ? project.description.join(" ") : project.description;

      return `
        <article class="card-hover bg-surface border border-borderLight rounded-lg shadow-card overflow-hidden flex flex-col md:flex-row">
          <div class="w-full md:w-[38%] min-h-[190px] md:min-h-[240px] flex-shrink-0">
            ${renderProjectVisual(project.visualType)}
          </div>

          <div class="w-full md:w-[62%] p-7 sm:p-8 flex flex-col justify-center bg-white">
            <h3 class="text-xl font-bold text-heading tracking-tight">
              ${project.title}
            </h3>
            <p class="mt-3 text-sm leading-relaxed text-body">
              ${descText}
            </p>

            <div class="mt-5 flex flex-wrap gap-2">
              ${tagsHtml}
            </div>

            <div class="mt-6 flex flex-wrap items-center gap-3">
              ${demoBtnHtml}

              <a
                href="${project.sourceUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-4 py-2 rounded font-mono text-xs font-medium bg-white text-heading border border-borderLight hover:border-gray-400 transition-colors"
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

function renderAchievements() {
  const container = document.getElementById("achievements-container");
  if (!container || !PORTFOLIO_DATA.achievements) return;

  container.innerHTML = PORTFOLIO_DATA.achievements
    .map((item) => {
      return `
        <div class="card-hover bg-surface border border-borderLight rounded-lg px-6 py-5 shadow-card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="px-2.5 py-0.5 text-xs font-mono font-medium rounded bg-accent/10 text-accent border border-accent/25">
                ${item.badge}
              </span>
              <h3 class="text-base font-semibold text-heading">
                ${item.title}
              </h3>
            </div>
            <p class="text-sm text-body">
              ${item.description}
            </p>
          </div>
          <span class="font-mono text-xs text-muted flex-shrink-0">
            ${item.meta}
          </span>
        </div>
      `;
    })
    .join("");
}

function renderFooter() {
  const container = document.getElementById("footer-links");
  container.innerHTML = `
    <a href="mailto:${PORTFOLIO_DATA.email}" id="footer-email" class="hover:text-accent transition-colors">
      ${PORTFOLIO_DATA.email}
    </a>
    <span class="text-borderLight select-none">|</span>
    <a href="${PORTFOLIO_DATA.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="hover:text-accent transition-colors">
      LinkedIn
    </a>
    <span class="text-borderLight select-none">|</span>
    <a href="${PORTFOLIO_DATA.githubUrl}" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class="hover:text-accent transition-colors inline-flex items-center">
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

document.addEventListener("DOMContentLoaded", () => {
  document.title = `${PORTFOLIO_DATA.name} — Backend Developer`;
  renderHero();
  // renderTerminal();
  renderExperience();
  renderProjects();
  renderAchievements();
  renderFooter();
});