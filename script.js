/* ==========================================================================
   Sayan Naskar - portfolio behaviour
   Digital rain, live radar, event feed, telemetry meters, counters,
   hero typing, scroll reveals, nav, interactive terminal.
   ========================================================================== */
(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rand = (min, max) => min + Math.random() * (max - min);

  /* ------------------------------------------------------------------
     Digital rain (hero backdrop) - paper glyphs with mint + red signals
     ------------------------------------------------------------------ */
  const initMatrix = () => {
    const canvas = document.getElementById("matrix");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const glyphs = "01アカサタナハマヤラワABCDEF#$%&*+=<>{}[]".split("");
    const fontSize = 14;
    let width = 0;
    let height = 0;
    let drops = [];
    let raf = null;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const columns = Math.ceil(width / fontSize);
      drops = Array.from({ length: columns }, () => rand(-50, 0));
    };

    const draw = () => {
      ctx.fillStyle = "rgba(15, 25, 35, 0.16)";
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < drops.length; i++) {
        const glyph = glyphs[(Math.random() * glyphs.length) | 0];
        const y = drops[i] * fontSize;
        const roll = Math.random();
        if (roll > 0.985) {
          ctx.fillStyle = "#ff4655";
          ctx.shadowColor = "#ff4655";
          ctx.shadowBlur = 10;
        } else if (roll > 0.93) {
          ctx.fillStyle = "#00f5d4";
          ctx.shadowColor = "#00f5d4";
          ctx.shadowBlur = 10;
        } else {
          ctx.fillStyle = "rgba(236, 232, 225, 0.3)";
          ctx.shadowBlur = 0;
        }
        ctx.fillText(glyph, i * fontSize, y);
        if (y > height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
      ctx.shadowBlur = 0;
      raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (reducedMotion || raf !== null) return;
      raf = requestAnimationFrame(draw);
    };

    const stop = () => {
      if (raf === null) return;
      cancelAnimationFrame(raf);
      raf = null;
    };

    resize();
    start();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
      else start();
    });
  };

  /* ------------------------------------------------------------------
     Terminal typing (live ops section)
     ------------------------------------------------------------------ */
  const initHeroTyping = () => {
    const body = document.querySelector("[data-term-body]");
    if (!body) return;

    const lines = [
      { prompt: "guest@sayan:~$", text: "whoami", cls: "cmd" },
      { text: "Sayan Naskar // Offensive Security Analyst", cls: "out" },
      { prompt: "guest@sayan:~$", text: "cat focus.txt", cls: "cmd" },
      { text: "web app · api · active directory · red team", cls: "out" },
      { prompt: "guest@sayan:~$", text: "./certs --list", cls: "cmd" },
      { text: "[CEH] [CRTA] [WEB-RTA] [API-RTA] [AZ-900]", cls: "ok" },
      { prompt: "guest@sayan:~$", text: "./status --now", cls: "cmd" },
      { text: "[+] VAPT @ Prime Infoserv   [~] prepping CPTS", cls: "ok" }
    ];

    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    const appendCursor = () => {
      const cursor = document.createElement("span");
      cursor.className = "term-cursor";
      cursor.setAttribute("aria-hidden", "true");
      body.appendChild(cursor);
    };

    const renderStatic = () => {
      lines.forEach((line) => {
        const row = document.createElement("div");
        row.className = "term-line";
        if (line.prompt) {
          const prompt = document.createElement("span");
          prompt.className = "term-prompt";
          prompt.textContent = `${line.prompt} `;
          row.appendChild(prompt);
        }
        const text = document.createElement("span");
        text.className = `term-text ${line.cls}`;
        text.textContent = line.text;
        row.appendChild(text);
        body.appendChild(row);
      });
      appendCursor();
    };

    const type = async () => {
      for (const line of lines) {
        const row = document.createElement("div");
        row.className = "term-line";

        if (line.prompt) {
          const prompt = document.createElement("span");
          prompt.className = "term-prompt";
          prompt.textContent = `${line.prompt} `;
          row.appendChild(prompt);
        }

        const text = document.createElement("span");
        text.className = `term-text ${line.cls}`;
        row.appendChild(text);
        body.appendChild(row);

        for (const char of line.text) {
          text.textContent += char;
          await wait(line.cls === "cmd" ? 16 : 7);
        }
        await wait(line.cls === "cmd" ? 260 : 120);
      }
      appendCursor();
    };

    if (reducedMotion) {
      renderStatic();
      return;
    }

    if (!("IntersectionObserver" in window)) {
      type();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          type();
        });
      },
      { threshold: 0.25 }
    );
    observer.observe(body);
  };

  /* ------------------------------------------------------------------
     Scroll reveals
     ------------------------------------------------------------------ */
  const initReveals = () => {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window) || reducedMotion) {
      items.forEach((item) => item.classList.add("in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const item = entry.target;
          item.classList.add("in");
          window.setTimeout(() => {
            item.style.transitionDelay = "";
          }, 1050);
          observer.unobserve(item);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );

    items.forEach((item, index) => {
      item.style.transitionDelay = `${(index % 6) * 60}ms`;
      observer.observe(item);
    });
  };

  /* ------------------------------------------------------------------
     Animated stat counters
     ------------------------------------------------------------------ */
  const initCounters = () => {
    const nodes = document.querySelectorAll("[data-count]");
    if (!nodes.length) return;

    const format = (node, value) => {
      const pad = Number(node.dataset.pad || 0);
      const prefix = node.dataset.prefix || "";
      const suffix = node.dataset.suffix || "";
      const text = pad ? String(value).padStart(pad, "0") : String(value);
      return `${prefix}${text}${suffix}`;
    };

    const animate = (node) => {
      const target = Number(node.dataset.count);
      if (!Number.isFinite(target)) return;
      const finalText = format(node, target);

      if (reducedMotion) {
        node.textContent = finalText;
        return;
      }

      const duration = 1200;
      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        node.textContent = format(node, Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(tick);
        else node.textContent = finalText;
      };
      requestAnimationFrame(tick);
    };

    if (!("IntersectionObserver" in window)) {
      nodes.forEach(animate);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          animate(entry.target);
        });
      },
      { threshold: 0.5 }
    );
    nodes.forEach((node) => observer.observe(node));
  };

  /* ------------------------------------------------------------------
     Live radar sweep
     ------------------------------------------------------------------ */
  const initRadar = () => {
    const canvas = document.getElementById("radar");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let size = 260;
    let raf = null;
    let angle = 0;
    let visible = true;

    const blips = Array.from({ length: 7 }, (_, i) => ({
      angle: rand(0, Math.PI * 2),
      dist: rand(0.28, 0.9),
      red: i % 3 === 0
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = Math.max(180, Math.min(rect.width, 260));
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const c = size / 2;
      const r = c - 6;

      ctx.clearRect(0, 0, size, size);

      // rings
      for (let i = 1; i <= 4; i++) {
        ctx.beginPath();
        ctx.arc(c, c, (r * i) / 4, 0, Math.PI * 2);
        ctx.strokeStyle = i === 4 ? "rgba(0, 245, 212, 0.4)" : "rgba(236, 232, 225, 0.12)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // crosshair
      ctx.strokeStyle = "rgba(236, 232, 225, 0.1)";
      ctx.beginPath();
      ctx.moveTo(c - r, c);
      ctx.lineTo(c + r, c);
      ctx.moveTo(c, c - r);
      ctx.lineTo(c, c + r);
      ctx.stroke();

      // sweep wedge
      ctx.save();
      ctx.translate(c, c);
      ctx.rotate(angle);
      const wedge = ctx.createLinearGradient(0, 0, r, 0);
      wedge.addColorStop(0, "rgba(0, 245, 212, 0.05)");
      wedge.addColorStop(0.6, "rgba(0, 245, 212, 0.22)");
      wedge.addColorStop(1, "rgba(0, 245, 212, 0.55)");
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, r, -0.55, 0);
      ctx.closePath();
      ctx.fillStyle = wedge;
      ctx.fill();

      // sweep line
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(r, 0);
      ctx.strokeStyle = "#00f5d4";
      ctx.lineWidth = 1.4;
      ctx.shadowColor = "#00f5d4";
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.restore();
      ctx.shadowBlur = 0;

      // blips
      blips.forEach((blip) => {
        const delta = Math.atan2(Math.sin(angle - blip.angle), Math.cos(angle - blip.angle));
        const wrapped = delta < 0 ? delta + Math.PI * 2 : delta;
        const glow = Math.max(0, 1 - wrapped / 1.15);
        if (glow <= 0.02) return;

        const x = c + Math.cos(blip.angle) * r * blip.dist;
        const y = c + Math.sin(blip.angle) * r * blip.dist;
        const color = blip.red ? "255, 70, 85" : "0, 245, 212";

        ctx.beginPath();
        ctx.arc(x, y, 3 + glow * 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${0.25 + glow * 0.75})`;
        ctx.shadowColor = `rgb(${color})`;
        ctx.shadowBlur = 14 * glow;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.beginPath();
        ctx.arc(x, y, 9 + glow * 6, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${color}, ${glow * 0.4})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    };

    const loop = () => {
      angle = (angle + 0.018) % (Math.PI * 2);
      draw();
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reducedMotion || raf !== null || !visible) return;
      raf = requestAnimationFrame(loop);
    };

    const stop = () => {
      if (raf === null) return;
      cancelAnimationFrame(raf);
      raf = null;
    };

    resize();
    draw();
    start();

    window.addEventListener("resize", () => {
      resize();
      draw();
    });

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting && !document.hidden;
          if (visible) start();
          else stop();
        },
        { threshold: 0.05 }
      );
      observer.observe(canvas);
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
      else start();
    });
  };

  /* ------------------------------------------------------------------
     Live event stream
     ------------------------------------------------------------------ */
  const initFeed = () => {
    const feed = document.querySelector("[data-feed]");
    if (!feed) return;

    const events = [
      ["ok", "nmap sweep complete · 443/tcp open"],
      ["info", "burp proxy armed on 127.0.0.1:8080"],
      ["alert", "idor candidate flagged · /api/v2/invoices"],
      ["ok", "kerberoastable SPN captured"],
      ["info", "bloodhound ingest · 412 objects"],
      ["alert", "ssrf guard bypassed via redirect"],
      ["ok", "sqlmap dumped 1 table · proof saved"],
      ["info", "nessus plugin sync complete"],
      ["alert", "auth bypass · jwt alg none rejected"],
      ["ok", "bloodhound path · user -> domain admin"],
      ["info", "wireshark capture · 12,480 packets"],
      ["ok", "report drafted · cvss v3.1 scored"],
      ["alert", "admin panel exposed on staging host"],
      ["ok", "xss stored · session cookie captured"],
      ["info", "reverse shell stabilized · tty upgraded"]
    ];

    let cursor = 0;
    let visible = true;
    let timer = null;
    const MAX_LINES = 7;

    const now = () => new Date().toLocaleTimeString("en-GB", { hour12: false });

    const push = () => {
      const [type, text] = events[cursor % events.length];
      cursor++;

      const item = document.createElement("li");
      item.className = type;

      const time = document.createElement("time");
      time.textContent = now();
      const tag = document.createElement("b");
      tag.textContent = type === "ok" ? "[ok]" : type === "alert" ? "[alert]" : "[info]";
      const msg = document.createElement("span");
      msg.textContent = text;

      item.append(time, tag, msg);
      feed.appendChild(item);
      while (feed.children.length > MAX_LINES) feed.removeChild(feed.firstElementChild);
    };

    // seed lines immediately so panel is never empty
    for (let i = 0; i < 5; i++) push();

    if (reducedMotion) return;

    const tick = () => {
      if (visible) push();
    };

    const start = () => {
      if (timer !== null) return;
      timer = window.setInterval(tick, 1400);
    };
    const stop = () => {
      if (timer === null) return;
      clearInterval(timer);
      timer = null;
    };

    start();

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting && !document.hidden;
        },
        { threshold: 0.05 }
      );
      observer.observe(feed);
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
      else start();
    });
  };

  /* ------------------------------------------------------------------
     Telemetry meters
     ------------------------------------------------------------------ */
  const initMeters = () => {
    const meters = document.querySelectorAll("[data-meter]");
    if (!meters.length) return;

    const update = (meter) => {
      const min = Number(meter.dataset.min || 40);
      const max = Number(meter.dataset.max || 95);
      const value = Math.round(rand(min, max));
      const fill = meter.querySelector(".meter__fill");
      const label = meter.querySelector(".meter__head b");
      if (fill) fill.style.width = `${value}%`;
      if (label) label.textContent = `${value}%`;
    };

    meters.forEach((meter) => {
      const target = Math.round((Number(meter.dataset.min) + Number(meter.dataset.max)) / 2);
      const fill = meter.querySelector(".meter__fill");
      const label = meter.querySelector(".meter__head b");
      if (fill) fill.style.width = `${target}%`;
      if (label) label.textContent = `${target}%`;
    });

    if (reducedMotion) return;

    window.setInterval(() => {
      if (document.hidden) return;
      meters.forEach(update);
    }, 1700);
  };

  /* ------------------------------------------------------------------
     Scroll progress + live latency jitter
     ------------------------------------------------------------------ */
  const initLiveBits = () => {
    const bar = document.getElementById("scrollProgress");
    if (bar) {
      let scheduled = false;
      const update = () => {
        scheduled = false;
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        bar.style.transform = `scaleX(${ratio})`;
      };
      window.addEventListener(
        "scroll",
        () => {
          if (scheduled) return;
          scheduled = true;
          requestAnimationFrame(update);
        },
        { passive: true }
      );
      update();
    }

    const latencyNodes = document.querySelectorAll("[data-latency]");
    if (latencyNodes.length && !reducedMotion) {
      window.setInterval(() => {
        if (document.hidden) return;
        latencyNodes.forEach((node) => {
          node.textContent = `${Math.round(rand(8, 26))}ms`;
        });
      }, 2200);
    }
  };

  /* ------------------------------------------------------------------
     Navigation: burger + active link
     ------------------------------------------------------------------ */
  const initNav = () => {
    const nav = document.querySelector(".nav");
    const burger = document.getElementById("navBurger");
    const links = document.getElementById("navLinks");

    if (nav && burger && links) {
      const close = () => {
        nav.classList.remove("nav--open");
        burger.setAttribute("aria-expanded", "false");
      };

      burger.addEventListener("click", () => {
        const open = nav.classList.toggle("nav--open");
        burger.setAttribute("aria-expanded", String(open));
      });

      links.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") close();
      });
    }

    const anchors = Array.from(document.querySelectorAll("#navLinks a"));
    const sections = anchors
      .map((anchor) => document.querySelector(anchor.getAttribute("href")))
      .filter(Boolean);

    if (!sections.length || !("IntersectionObserver" in window)) return;

    const setActive = (id) => {
      anchors.forEach((anchor) => {
        anchor.classList.toggle("active", anchor.getAttribute("href") === `#${id}`);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  };

  /* ------------------------------------------------------------------
     Interactive terminal overlay
     ------------------------------------------------------------------ */
  const initTerminal = () => {
    const overlay = document.getElementById("termOverlay");
    const input = document.querySelector("[data-term-input]");
    const form = document.querySelector("[data-term-form]");
    const log = document.querySelector("[data-term-log]");
    if (!overlay || !input || !form || !log) return;

    const commands = {
      help: () => [
        ["available commands:", "ok"],
        ["  whoami         who is this guy", "out"],
        ["  skills         what he works with", "out"],
        ["  certs          certifications", "out"],
        ["  exp            current role", "out"],
        ["  labs           hack the box labs", "out"],
        ["  contact        how to reach him", "out"],
        ["  htb            hack the box profile", "out"],
        ["  thm            tryhackme profile", "out"],
        ["  ls             look around", "out"],
        ["  clear          wipe the screen", "out"],
        ["  sudo hire-me   try it", "out"],
        ["  exit           close the terminal", "out"]
      ],
      whoami: () => [
        ["Sayan Naskar :: Offensive Security Analyst", "ok"],
        ["Kolkata, India :: web app / API / AD / red team", "out"]
      ],
      skills: () => [
        ["web app   OWASP Top 10, SQLi, XSS, CSRF, SSRF, IDOR, file upload", "out"],
        ["api       OWASP API Top 10, REST, authN/authZ, business logic", "out"],
        ["ad        BloodHound, Kerberoasting, ACL abuse, privesc, lateral movement", "out"],
        ["network   VAPT, enumeration, SMB, RDP", "out"],
        ["cloud     Azure fundamentals (AZ-900)", "out"],
        ["tools     Burp Suite, Nmap, Nessus, Metasploit, Impacket, Wireshark", "out"]
      ],
      certs: () => [
        ["[x] CEH      EC-Council         Jun 2025", "ok"],
        ["[x] CRTA     Cyberwarfare Labs  Dec 2025", "ok"],
        ["[x] WEB-RTA  Cyberwarfare Labs  May 2026", "ok"],
        ["[x] API-RTA  Cyberwarfare Labs  Jul 2026", "ok"],
        ["[x] AZ-900   Microsoft         Sep 2026", "ok"],
        ["[~] CPTS     Hack The Box      in progress", "out"]
      ],
      exp: () => [
        ["Offensive Security Analyst @ Prime Infoserv Pvt. Ltd.", "ok"],
        ["Kolkata, India :: Aug 2026 - Present", "out"]
      ],
      labs: () => [
        ["HTB Mini Pro Lab  Mythical :: AD attacks + lateral movement via C2", "out"],
        ["HTB Pro Lab       Dante    :: pivoting, Linux/Windows exploitation, privesc", "out"]
      ],
      contact: () => [
        ["email     460sayan@gmail.com", "out"],
        ["phone     +91 8910341652", "out"],
        ["linkedin  linkedin.com/in/sayan-naskar-a07374234", "out"],
        ["htb       app.hackthebox.com/users/1421844", "out"]
      ],
      htb: () => [
        ["season 10 :: #1189 of 12,294 players", "ok"],
        ["tier      :: Holo", "out"],
        ["pro labs  :: Mythical, Dante", "out"]
      ],
      thm: () => [["tryhackme :: top 3% globally", "ok"]],
      ls: () => [["resume.pdf  certs/  labs/  writeups/  contact.txt", "out"]],
      cat: () => [
        ["usage: cat resume.pdf", "out"],
        ["hint: the whole page is the resume. scroll.", "out"]
      ],
      nmap: () => [
        ["starting nmap 7.95 ( https://nmap.org )", "out"],
        ["443/tcp open  hire-me", "ok"],
        ["22/tcp  filtered  sleep", "out"]
      ]
    };

    const banner = [
      ["last login: Tue Dec 22 2026 on ttys001", "out"],
      ["welcome to sayan's terminal. type 'help' to see what's here.", "ok"]
    ];

    const history = [];
    let historyIndex = 0;
    let opened = false;

    const print = (text, cls = "out") => {
      const line = document.createElement("div");
      line.className = `term-out-line ${cls}`;
      line.textContent = text;
      log.appendChild(line);
      log.scrollTop = log.scrollHeight;
    };

    const open = () => {
      overlay.hidden = false;
      document.body.style.overflow = "hidden";
      if (!opened) {
        banner.forEach(([text, cls]) => print(text, cls));
        opened = true;
      }
      input.focus();
    };

    const close = () => {
      overlay.hidden = true;
      document.body.style.overflow = "";
    };

    const run = (raw) => {
      const value = raw.trim();
      if (!value) return;
      print(`guest@sayan:~$ ${value}`, "cmd");
      history.push(value);
      historyIndex = history.length;

      const [command, ...args] = value.split(/\s+/);
      const key = command.toLowerCase();

      if (key === "clear") {
        log.innerHTML = "";
        return;
      }
      if (key === "exit" || key === "quit") {
        close();
        return;
      }
      if (key === "sudo" && args.join(" ").toLowerCase() === "hire-me") {
        print("permission granted. dropping a shell into your inbox...", "ok");
        print("contact: 460sayan@gmail.com", "out");
        return;
      }
      if (key === "sudo") {
        print("nice try. try 'sudo hire-me'", "err");
        return;
      }

      const handler = commands[key];
      if (!handler) {
        print(`command not found: ${command}. try 'help'`, "err");
        return;
      }
      handler().forEach(([text, cls]) => print(text, cls));
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      run(input.value);
      input.value = "";
    });

    input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowUp") {
        event.preventDefault();
        if (!history.length) return;
        historyIndex = Math.max(0, historyIndex - 1);
        input.value = history[historyIndex] || "";
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        if (!history.length) return;
        historyIndex = Math.min(history.length, historyIndex + 1);
        input.value = history[historyIndex] || "";
      }
    });

    document.querySelectorAll("[data-term-open]").forEach((button) => {
      button.addEventListener("click", open);
    });
    document.querySelectorAll("[data-term-close]").forEach((button) => {
      button.addEventListener("click", close);
    });

    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) close();
    });

    document.addEventListener("keydown", (event) => {
      const tag = document.activeElement ? document.activeElement.tagName : "";
      const typing = tag === "INPUT" || tag === "TEXTAREA";

      if (event.key === "`" && !typing) {
        event.preventDefault();
        overlay.hidden ? open() : close();
      } else if (event.key === "Escape" && !overlay.hidden) {
        close();
      }
    });
  };

  /* ------------------------------------------------------------------
     Pointer response - card spotlight + hero console tilt
     ------------------------------------------------------------------ */
  const initPointer = () => {
    const cards = document.querySelectorAll(
      ".window, .panel, .skill-card, .cert, .lab, .stat, .honors li, .contact__card a"
    );
    cards.forEach((card) => {
      card.addEventListener(
        "pointermove",
        (event) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
          card.style.setProperty("--my", `${event.clientY - rect.top}px`);
        },
        { passive: true }
      );
    });

    const tilts = Array.from(document.querySelectorAll("[data-tilt]"));
    if (!tilts.length || reducedMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let raf = null;

    const render = () => {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      tilts.forEach((el) => {
        el.style.setProperty("--tx", cx.toFixed(3));
        el.style.setProperty("--ty", cy.toFixed(3));
      });
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
        raf = requestAnimationFrame(render);
      } else {
        cx = tx;
        cy = ty;
        raf = null;
      }
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    window.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType !== "mouse") return;
        const target = event.target instanceof Element ? event.target.closest("[data-tilt]") : null;
        if (target) {
          const rect = target.getBoundingClientRect();
          tx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
          ty = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
        } else {
          tx = 0;
          ty = 0;
        }
        start();
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => {
      tx = 0;
      ty = 0;
      start();
    });
  };

  /* ------------------------------------------------------------------
     Misc
     ------------------------------------------------------------------ */
  const initMisc = () => {
    const year = new Date().getFullYear();
    document.querySelectorAll("[data-year]").forEach((node) => {
      node.textContent = String(year);
    });
  };

  initMatrix();
  initHeroTyping();
  initReveals();
  initCounters();
  initRadar();
  initFeed();
  initMeters();
  initLiveBits();
  initNav();
  initPointer();
  initTerminal();
  initMisc();
})();
