(() => {
  "use strict";

  const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"];
  const UTM_STORAGE_KEY = "ztt_utm_attribution_v1";
  const WAITLIST_JOINED_KEY = "ztt_waitlist_joined_v2";
  const DEFAULT_DISCORD_URL = "https://discord.gg/XFKa9nXpkx";

  const DEFAULT_CONFIG = {
    COMING_SOON_MODE: true,
    SHOW_WAITLIST: true,
    DISCORD_INVITE_URL: DEFAULT_DISCORD_URL,
    GA4_MEASUREMENT_ID: "",
    WAITLIST_WEBHOOK_URL: "",
  };

  const config = Object.assign({}, DEFAULT_CONFIG, window.ZTT_CONFIG || {});

  const WORLD_SHOWCASE = {
    citadel: {
      src: "./assets/diorama-citadel.webp",
      alt: "Sovereign Citadel 3D headquarters rising over a $222.58 billion metropolis",
      heading: "Nine stages of architectural ascent",
      copy: "Orbit freely around a living tabletop city as your central headquarters evolves across nine handcrafted 3D citadel stages, surrounded by golden-hour reflections, street traffic, and glowing executive windows.",
      stat1Label: "HQ progression",
      stat1Value: "9 GLB stages",
      stat2Label: "Skyline goal",
      stat2Value: "$1.00T citadel",
    },
    sectors: {
      src: "./assets/diorama-skyline.webp",
      alt: "Sunlit 3D city skyline displaying corporate sector towers, cargo vault, refinery, and fountains",
      heading: "Twenty sculpted corporate landmarks",
      copy: "Grow four distinct industries across five architectural tiers each: E-Commerce Air-Cargo Vaults, AI and Cloud Compute Campuses, Clean Energy Hydrogen Refineries, and Semiconductor Photonics Foundries.",
      stat1Label: "Industrial assets",
      stat1Value: "4 sectors x 5 tiers",
      stat2Label: "Interactive city",
      stat2Value: "Orbit and tap",
    },
    realestate: {
      src: "./assets/diorama-realestate.webp",
      alt: "Live 3D city skyline showcasing six tiers of sovereign real estate landmarks and waterfront logistics",
      heading: "Six tiers of sovereign property",
      copy: "Acquire starter apartments, retail plazas, metro skyscrapers, global port logistics hubs, sovereign REIT complexes, and sovereign corridors using cash or 25% down bank mortgages.",
      stat1Label: "Property portfolio",
      stat1Value: "6 landmark tiers",
      stat2Label: "Financing",
      stat2Value: "Cash or 25% down",
    },
    atmosphere: {
      src: "./assets/diorama-crisis-storm.webp",
      alt: "Dark Crisis Storm 3D metropolis with rain streaks, storm clouds, and glowing executive skyscrapers",
      heading: "Five themes from sunlit ivory to crisis storm",
      copy: "Switch seamlessly between Warm Ivory and Emerald daylight, Graphite and Champagne dark mode, Obsidian and Mint, Periwinkle and Indigo, and Wall Street Alabaster with reactive macro lighting.",
      stat1Label: "Visual modes",
      stat1Value: "5 curated themes",
      stat2Label: "Weather mood",
      stat2Value: "Live macro sync",
    },
  };

  const TOUR_SCREENS = {
    diorama: {
      src: "./assets/screen-3d-diorama.webp",
      alt: "Live 3D city diorama empire worth $27.66 billion with floating wealth HUD and contracts",
      heading: "Command your empire directly from the 3D map",
      copy: "Drag to orbit, tap any building on the island, track inflation and central bank rates in floating pills, and pull up executive sheets for contracts, markets, and balance sheet actions.",
      stat1Label: "Time pacing",
      stat1Value: "1D, 1W, 1M",
      stat2Label: "Handcrafted 3D",
      stat2Value: "38 GLB models",
    },
    ipo: {
      src: "./assets/screen-3d-ipo.webp",
      alt: "Corporate IPO launch, C-Suite executives, and 50% R&D reinvestment in Zero to Trillion 3D",
      heading: "Scale Tier 1 to Tier 5 and launch your IPO",
      copy: "Grow private ventures into Global Titans, cross $25M enterprise value to float 20% equity at 18x to 35x public multiples, appoint CTO, COO, and CFO leaders, and reinvest 50% of profits into R&D.",
      stat1Label: "Public multiples",
      stat1Value: "18.0x to 35.0x",
      stat2Label: "Majority control",
      stat2Value: "51% equity floor",
    },
    sbloc: {
      src: "./assets/screen-3d-sbloc.webp",
      alt: "Equity-Backed Credit Line SBLOC showing 33.8% LTV health gauge and -35% crash stress test",
      heading: "Borrow against public stock and stress-test margin risk",
      copy: "Draw an SBLOC credit line up to 40% LTV without selling shares. Simulate -20% market corrections and -35% crashes before defending against the 65% margin call trigger.",
      stat1Label: "Max initial draw",
      stat1Value: "40% LTV cap",
      stat2Label: "Margin defense",
      stat2Value: "30-day grace window",
    },
    crisis: {
      src: "./assets/screen-3d-crisis.webp",
      alt: "Dark Crisis Storm Breaking Macro News screen showing Rogue AI Flash Crash and executive choices",
      heading: "Buy the crash or hold cash during macro shocks",
      copy: "Breaking events automatically pause the clock so you can weigh real-world impacts across equities, gold, bonds, oil, and crypto before committing to high-stakes executive dilemmas.",
      stat1Label: "Macro shocks",
      stat1Value: "66 events",
      stat2Label: "Executive choices",
      stat2Value: "12 dilemmas",
    },
    sovereign: {
      src: "./assets/screen-3d-sovereign.webp",
      alt: "Sovereign Control Room tracking $222.58 billion progress toward $1 trillion Hegemon",
      heading: "Command the Sovereign Control Room at $1 trillion",
      copy: "Climb past 25 global rivals on the Global Wealth Index, lobby central bank policy at $1 billion, mint verified Milestone Certificates, and claim Legacy Prestige.",
      stat1Label: "Endgame goal",
      stat1Value: "$1.00T net worth",
      stat2Label: "Global index",
      stat2Value: "26 sovereign rivals",
    },
  };

  const ERA_SCENARIOS = {
    "modern-2026": {
      title: "2026 Modern Global Economy",
      brief:
        "Navigate post-tightening cycles from a balanced baseline. Idle cash loses purchasing power to inflation while balanced yields reward disciplined capital allocation.",
      inflation: "3.0%",
      rate: "4.50%",
      oil: "$72 / bbl",
      regime: "Stable baseline",
      strategyNote: "Balanced yield and corporate equity",
      linePath: "M 24 176 C 120 172, 175 152, 232 128 C 292 102, 365 62, 456 32",
      areaPath: "M 24 176 C 120 172, 175 152, 232 128 C 292 102, 365 62, 456 32 L 456 186 L 24 186 Z",
      dots: [
        [24, 176],
        [176, 150],
        [324, 88],
        [456, 32],
      ],
    },
    "crisis-2008": {
      title: "2008 Global Financial Meltdown",
      brief:
        "Subprime mortgage defaults freeze global credit and reprice real estate 25% lower. Patient liquidity turns distressed entry prices into generational compounding.",
      inflation: "3.8%",
      rate: "5.25%",
      oil: "$92 / bbl",
      regime: "Credit crisis",
      strategyNote: "Discounted property (-25%) and equities",
      linePath: "M 24 178 C 82 184, 148 180, 208 158 C 278 130, 355 72, 456 28",
      areaPath: "M 24 178 C 82 184, 148 180, 208 158 C 278 130, 355 72, 456 28 L 456 186 L 24 186 Z",
      dots: [
        [24, 178],
        [168, 172],
        [318, 98],
        [456, 28],
      ],
    },
    "stagflation-1970": {
      title: "1970s Great Stagflation",
      brief:
        "Oil embargoes drive 11.0% annual CPI and $128 crude, eroding idle cash rapidly. Hard commodities and energy refining hedge runaway inflation while high rates squeeze debt.",
      inflation: "11.0%",
      rate: "8.50%",
      oil: "$128 / bbl",
      regime: "Recession shock",
      strategyNote: "Gold, crude oil, and low leverage",
      linePath: "M 24 178 C 110 178, 176 168, 242 146 C 314 122, 382 80, 456 40",
      areaPath: "M 24 178 C 110 178, 176 168, 242 146 C 314 122, 382 80, 456 40 L 456 186 L 24 186 Z",
      dots: [
        [24, 178],
        [186, 165],
        [334, 108],
        [456, 40],
      ],
    },
    "pandemic-2020": {
      title: "2020 Pandemic Supply Shock",
      brief:
        "Central banks slash policy rates to 0.25% as supply chains freeze and digital demand accelerates. Near-zero borrowing costs expand AI and Cloud multiples dramatically.",
      inflation: "2.2%",
      rate: "0.25%",
      oil: "$52 / bbl",
      regime: "Volatile ZIRP",
      strategyNote: "Low-rate mortgages and tech multiples",
      linePath: "M 24 176 C 102 162, 162 126, 232 96 C 304 66, 378 44, 456 26",
      areaPath: "M 24 176 C 102 162, 162 126, 232 96 C 304 66, 378 44, 456 26 L 456 186 L 24 186 Z",
      dots: [
        [24, 176],
        [164, 125],
        [312, 64],
        [456, 26],
      ],
    },
  };

  /**
   * Detect visitor OS: "android", "ios" (including iPadOS), or "desktop".
   */
  function detectOS() {
    const ua = navigator.userAgent || navigator.vendor || window.opera || "";
    const platform =
      (navigator.userAgentData && navigator.userAgentData.platform) ||
      navigator.platform ||
      "";

    if (/android/i.test(ua)) {
      return "android";
    }

    const isIOSUserAgent = /iPad|iPhone|iPod/i.test(ua) && !window.MSStream;
    const isIPadOS =
      (/Macintosh|MacIntel/i.test(platform) || /Macintosh/i.test(ua)) &&
      typeof navigator.maxTouchPoints === "number" &&
      navigator.maxTouchPoints > 1;

    if (isIOSUserAgent || isIPadOS) {
      return "ios";
    }

    return "desktop";
  }

  /**
   * Parse UTM parameters from URL and persist across reloads in sessionStorage.
   */
  function resolveUtmParams() {
    const searchParams = new URLSearchParams(window.location.search);
    const hasQueryUtm = UTM_KEYS.some((key) => {
      const value = searchParams.get(key);
      return value !== null && value.trim() !== "";
    });

    if (hasQueryUtm) {
      const fresh = {
        utm_source: (searchParams.get("utm_source") || "").trim() || "direct",
        utm_medium: (searchParams.get("utm_medium") || "").trim(),
        utm_campaign: (searchParams.get("utm_campaign") || "").trim(),
        utm_content: (searchParams.get("utm_content") || "").trim(),
      };
      persistUtmParams(fresh);
      return fresh;
    }

    const stored = readStoredUtmParams();
    if (stored) {
      return stored;
    }

    const fallback = {
      utm_source: "direct",
      utm_medium: "",
      utm_campaign: "",
      utm_content: "",
    };
    persistUtmParams(fallback);
    return fallback;
  }

  function readStoredUtmParams() {
    try {
      const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;
      return {
        utm_source:
          typeof parsed.utm_source === "string" && parsed.utm_source.trim()
            ? parsed.utm_source.trim()
            : "direct",
        utm_medium: typeof parsed.utm_medium === "string" ? parsed.utm_medium.trim() : "",
        utm_campaign: typeof parsed.utm_campaign === "string" ? parsed.utm_campaign.trim() : "",
        utm_content: typeof parsed.utm_content === "string" ? parsed.utm_content.trim() : "",
      };
    } catch (_) {
      return null;
    }
  }

  function persistUtmParams(utms) {
    try {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utms));
    } catch (_) {
      // Ignore storage restrictions in strict private WebViews.
    }
  }

  function readJoinedWaitlistPlatform() {
    try {
      const raw = window.localStorage.getItem(WAITLIST_JOINED_KEY);
      if (!raw) return null;
      if (raw === "android" || raw === "ios") return raw;
      return "android";
    } catch (_) {
      return null;
    }
  }

  function markWaitlistJoined(platform) {
    try {
      window.localStorage.setItem(WAITLIST_JOINED_KEY, platform);
    } catch (_) {
      // Ignore storage restrictions in strict private WebViews.
    }
  }

  /**
   * Dynamically initialize GA4 when a real measurement ID is configured.
   */
  function initAnalytics(measurementId) {
    const id = typeof measurementId === "string" ? measurementId.trim() : "";
    if (!id || id.startsWith("<")) {
      return false;
    }

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };

    window.gtag("js", new Date());
    window.gtag("config", id, { send_page_view: true });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(script);
    return true;
  }

  /**
   * Emit a GA4 event with standardized attribution parameters.
   */
  function trackEvent(eventName, utms, detectedOS, extraParams) {
    if (typeof window.gtag !== "function") {
      return;
    }
    const payload = Object.assign(
      {
        utm_source: utms.utm_source,
        utm_medium: utms.utm_medium,
        utm_campaign: utms.utm_campaign,
        detected_os: detectedOS,
        transport_type: "beacon",
      },
      extraParams || {}
    );
    window.gtag("event", eventName, payload);
  }

  /**
   * Automatically swap built-in SVG icon with drop-in WebP asset when present.
   */
  function bindAssetSwap(imgEl, fallbackEl) {
    if (!imgEl || !fallbackEl) return;

    const showImage = () => {
      imgEl.hidden = false;
      fallbackEl.hidden = true;
    };

    const keepFallback = () => {
      imgEl.hidden = true;
      fallbackEl.hidden = false;
    };

    if (imgEl.complete) {
      if (imgEl.naturalWidth > 0) {
        showImage();
      } else {
        keepFallback();
      }
      return;
    }

    imgEl.addEventListener("load", () => {
      if (imgEl.naturalWidth > 0) {
        showImage();
      } else {
        keepFallback();
      }
    });

    imgEl.addEventListener("error", keepFallback);
  }

  /**
   * Add clean surface separation on the header once scrolled past top edge.
   */
  function setupHeaderScroll() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const syncHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };

    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
  }

  /**
   * Smoothly jump to the waitlist section and focus the email input from the hero CTA.
   */
  function setupHeroWaitlistJump() {
    const heroCta = document.getElementById("hero-waitlist-cta");
    const waitlistSection = document.getElementById("waitlist");
    const emailInput = document.getElementById("waitlist-email");
    if (!heroCta || !waitlistSection) return;

    heroCta.addEventListener("click", (event) => {
      event.preventDefault();
      waitlistSection.scrollIntoView({ behavior: "smooth", block: "start" });
      if (emailInput && !emailInput.disabled) {
        window.setTimeout(() => {
          emailInput.focus({ preventScroll: true });
        }, 320);
      }
    });
  }

  /**
   * Enable left/right arrow keyboard navigation within a tablist.
   */
  function attachTablistArrowNav(buttons) {
    buttons.forEach((btn, index) => {
      btn.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const delta = event.key === "ArrowRight" ? 1 : -1;
        const nextBtn = buttons[(index + delta + buttons.length) % buttons.length];
        nextBtn.focus();
        nextBtn.click();
      });
    });
  }

  /**
   * Living 3D City Showcase switcher (#world).
   */
  function setupWorldShowcase() {
    const buttons = Array.from(document.querySelectorAll(".seg-btn[data-world]"));
    const imgEl = document.getElementById("world-img");
    const headingEl = document.getElementById("world-heading");
    const copyEl = document.getElementById("world-copy");
    const stat1LabelEl = document.getElementById("world-stat-1-label");
    const stat1ValueEl = document.getElementById("world-stat-1-value");
    const stat2LabelEl = document.getElementById("world-stat-2-label");
    const stat2ValueEl = document.getElementById("world-stat-2-value");

    if (!buttons.length || !imgEl) return;

    attachTablistArrowNav(buttons);

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.world;
        const data = WORLD_SHOWCASE[key];
        if (!data) return;

        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });

        imgEl.classList.add("is-swapping");
        imgEl.src = data.src;
        imgEl.alt = data.alt;
        window.setTimeout(() => {
          imgEl.classList.remove("is-swapping");
        }, 120);

        if (headingEl) headingEl.textContent = data.heading;
        if (copyEl) copyEl.textContent = data.copy;
        if (stat1LabelEl) stat1LabelEl.textContent = data.stat1Label;
        if (stat1ValueEl) stat1ValueEl.textContent = data.stat1Value;
        if (stat2LabelEl) stat2LabelEl.textContent = data.stat2Label;
        if (stat2ValueEl) stat2ValueEl.textContent = data.stat2Value;
      });
    });
  }

  /**
   * Interactive 5-screen 3D terminal tour.
   */
  function setupTerminalTour() {
    const buttons = Array.from(document.querySelectorAll(".seg-btn[data-screen]"));
    const imgEl = document.getElementById("tour-screen-img");
    const headingEl = document.getElementById("tour-heading");
    const copyEl = document.getElementById("tour-copy");
    const stat1LabelEl = document.getElementById("tour-stat-1-label");
    const stat1ValueEl = document.getElementById("tour-stat-1-value");
    const stat2LabelEl = document.getElementById("tour-stat-2-label");
    const stat2ValueEl = document.getElementById("tour-stat-2-value");

    if (!buttons.length || !imgEl) return;

    attachTablistArrowNav(buttons);

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.screen;
        const data = TOUR_SCREENS[key];
        if (!data) return;

        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });

        imgEl.classList.add("is-swapping");
        imgEl.src = data.src;
        imgEl.alt = data.alt;
        window.setTimeout(() => {
          imgEl.classList.remove("is-swapping");
        }, 120);

        if (headingEl) headingEl.textContent = data.heading;
        if (copyEl) copyEl.textContent = data.copy;
        if (stat1LabelEl) stat1LabelEl.textContent = data.stat1Label;
        if (stat1ValueEl) stat1ValueEl.textContent = data.stat1Value;
        if (stat2LabelEl) stat2LabelEl.textContent = data.stat2Label;
        if (stat2ValueEl) stat2ValueEl.textContent = data.stat2Value;
      });
    });
  }

  /**
   * Interactive 4-era scenario explorer synced with scenariosData.ts telemetry.
   */
  function setupEraExplorer() {
    const buttons = Array.from(document.querySelectorAll(".seg-btn[data-era]"));
    if (!buttons.length) return;

    const els = {
      title: document.getElementById("era-title"),
      brief: document.getElementById("era-brief"),
      inflation: document.getElementById("era-inflation"),
      rate: document.getElementById("era-rate"),
      oil: document.getElementById("era-oil"),
      regime: document.getElementById("era-regime"),
      strategyNote: document.getElementById("era-strategy-note"),
      linePath: document.getElementById("era-line-path"),
      areaPath: document.getElementById("era-area-path"),
      dots: [
        document.getElementById("era-dot-1"),
        document.getElementById("era-dot-2"),
        document.getElementById("era-dot-3"),
        document.getElementById("era-dot-4"),
      ],
    };

    attachTablistArrowNav(buttons);

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.era;
        const data = ERA_SCENARIOS[key];
        if (!data) return;

        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });

        if (els.title) els.title.textContent = data.title;
        if (els.brief) els.brief.textContent = data.brief;
        if (els.inflation) els.inflation.textContent = data.inflation;
        if (els.rate) els.rate.textContent = data.rate;
        if (els.oil) els.oil.textContent = data.oil;
        if (els.regime) els.regime.textContent = data.regime;
        if (els.strategyNote) els.strategyNote.textContent = data.strategyNote;
        if (els.linePath) els.linePath.setAttribute("d", data.linePath);
        if (els.areaPath) els.areaPath.setAttribute("d", data.areaPath);

        data.dots.forEach((coords, index) => {
          const dot = els.dots[index];
          if (dot && Array.isArray(coords)) {
            dot.setAttribute("cx", String(coords[0]));
            dot.setAttribute("cy", String(coords[1]));
          }
        });
      });
    });
  }

  /**
   * Bind Discord invite links and track clicks via GA4.
   */
  function setupDiscordCtas(detectedOS, utms) {
    const discordUrl = (config.DISCORD_INVITE_URL || DEFAULT_DISCORD_URL).trim();
    const ctaLinks = document.querySelectorAll("[data-discord-cta]");
    if (!ctaLinks || !ctaLinks.length) return;

    ctaLinks.forEach((link) => {
      link.href = discordUrl;
      link.addEventListener("click", () => {
        const location = link.dataset.discordCta || "hero";
        trackEvent("discord_join_click", utms, detectedOS, {
          cta_location: location,
        });
      });
    });
  }

  /**
   * Basic client-side email validation.
   */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  /**
   * Submit waitlist email to Google Apps Script using text/plain to avoid CORS preflight.
   * Includes a graceful no-cors fallback for strict in-app WebViews.
   */
  async function postWaitlistPayload(webhookUrl, payload) {
    const serialized = JSON.stringify(payload);

    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        redirect: "follow",
        body: serialized,
      });

      if (response.ok || response.type === "opaque") {
        return true;
      }

      return false;
    } catch (_) {
      if (navigator.onLine === false) {
        return false;
      }

      try {
        await fetch(webhookUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          redirect: "follow",
          body: serialized,
        });
        return true;
      } catch (_fallbackErr) {
        if (typeof navigator.sendBeacon === "function") {
          try {
            const blob = new Blob([serialized], {
              type: "text/plain;charset=utf-8",
            });
            return navigator.sendBeacon(webhookUrl, blob);
          } catch (_beaconErr) {
            return false;
          }
        }
        return false;
      }
    }
  }

  /**
   * Setup Early Access & Launch Waitlist form (Android + iOS platform selector,
   * validation, loading/success/error inline states, and Discord invite in confirmation).
   */
  function setupWaitlist(detectedOS, utms) {
    const card = document.getElementById("waitlist-card");
    const form = document.getElementById("waitlist-form");
    const input = document.getElementById("waitlist-email");
    const submitBtn = document.getElementById("waitlist-submit");
    const submitLabel = document.getElementById("waitlist-submit-label");
    const statusBox = document.getElementById("waitlist-status");
    const statusText = document.getElementById("waitlist-status-text");
    const statusDiscordBtn = document.getElementById("waitlist-discord-cta");
    const androidBtn = document.getElementById("platform-btn-android");
    const iosBtn = document.getElementById("platform-btn-ios");

    if (
      !card ||
      !form ||
      !input ||
      !submitBtn ||
      !submitLabel ||
      !statusBox ||
      !statusText
    ) {
      return;
    }

    if (!config.SHOW_WAITLIST) {
      card.hidden = true;
      return;
    }

    card.hidden = false;

    const platformButtons = [androidBtn, iosBtn].filter(Boolean);
    let selectedPlatform = detectedOS === "ios" ? "ios" : "android";

    const selectPlatform = (platform) => {
      selectedPlatform = platform === "ios" ? "ios" : "android";
      platformButtons.forEach((btn) => {
        const active = btn.dataset.platform === selectedPlatform;
        btn.classList.toggle("is-selected", active);
        btn.setAttribute("aria-checked", active ? "true" : "false");
      });
    };

    selectPlatform(selectedPlatform);

    platformButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.disabled) return;
        selectPlatform(btn.dataset.platform);
      });
    });

    const setStatus = (message, tone) => {
      statusText.textContent = message;
      statusBox.className = "waitlist-status";
      if (tone === "success") {
        statusBox.classList.add("waitlist-status--success");
        if (statusDiscordBtn) {
          statusDiscordBtn.hidden = false;
        }
      } else if (tone === "error") {
        statusBox.classList.add("waitlist-status--error");
        if (statusDiscordBtn) {
          statusDiscordBtn.hidden = true;
        }
      } else if (statusDiscordBtn) {
        statusDiscordBtn.hidden = true;
      }
      statusBox.hidden = !message;
    };

    const setJoinedUI = (platform) => {
      selectPlatform(platform);
      input.value = "";
      input.disabled = true;
      submitBtn.disabled = true;
      submitBtn.removeAttribute("aria-busy");
      platformButtons.forEach((btn) => {
        btn.disabled = true;
      });
      submitLabel.textContent = "\u2713 Waitlist joined";

      const storeLabel =
        platform === "ios" ? "iOS App Store" : "Google Play (Android)";
      setStatus(
        `You are on the Early Access waitlist for ${storeLabel}. We will email you at launch, and you can join our official Discord below for Closed Test invites.`,
        "success"
      );
    };

    const alreadyJoinedPlatform = readJoinedWaitlistPlatform();
    if (alreadyJoinedPlatform) {
      setJoinedUI(alreadyJoinedPlatform);
      return;
    }

    input.addEventListener("input", () => {
      if (input.classList && input.classList.contains("waitlist-input--invalid")) {
        input.classList.remove("waitlist-input--invalid");
        setStatus("", "");
      }
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const email = input.value.trim();
      if (!isValidEmail(email)) {
        if (input.classList) {
          input.classList.add("waitlist-input--invalid");
        }
        setStatus("Please enter a valid email address.", "error");
        input.focus();
        return;
      }

      const webhookUrl = (config.WAITLIST_WEBHOOK_URL || "").trim();
      if (!webhookUrl) {
        setStatus("Waitlist is temporarily unavailable. Try again soon.", "error");
        return;
      }

      setStatus("", "");
      if (input.classList) {
        input.classList.remove("waitlist-input--invalid");
      }

      input.disabled = true;
      submitBtn.disabled = true;
      submitBtn.setAttribute("aria-busy", "true");
      platformButtons.forEach((btn) => {
        btn.disabled = true;
      });
      const originalLabel = submitLabel.textContent;
      submitLabel.textContent = "Joining waitlist...";

      const payload = {
        email,
        os: detectedOS,
        platform: selectedPlatform,
        detected_os: detectedOS,
        utm_source: utms.utm_source,
        utm_medium: utms.utm_medium,
        utm_campaign: utms.utm_campaign,
        utm_content: utms.utm_content,
        page_url: window.location.href,
        submitted_at: new Date().toISOString(),
      };

      const submitted = await postWaitlistPayload(webhookUrl, payload);

      if (submitted) {
        markWaitlistJoined(selectedPlatform);
        trackEvent("waitlist_submit", utms, detectedOS, {
          target_platform: selectedPlatform,
        });
        setJoinedUI(selectedPlatform);
      } else {
        input.disabled = false;
        submitBtn.disabled = false;
        submitBtn.removeAttribute("aria-busy");
        platformButtons.forEach((btn) => {
          btn.disabled = false;
        });
        submitLabel.textContent = originalLabel;
        setStatus("Connection issue. Please check your signal and try again.", "error");
      }
    });
  }

  /**
   * Copy press pitch text to clipboard on /presskit.
   */
  function setupCopyPitch() {
    const btn = document.getElementById("copy-pitch-btn");
    const pitchEl = document.getElementById("press-pitch-text");
    const statusEl = document.getElementById("copy-pitch-status");
    if (!btn || !pitchEl) return;

    const defaultLabel = btn.textContent;
    let resetTimer = null;

    const showCopied = () => {
      btn.textContent = "Pitch copied";
      if (statusEl) {
        statusEl.textContent = "Copied to clipboard.";
        statusEl.hidden = false;
      }
      if (resetTimer) window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        btn.textContent = defaultLabel;
        if (statusEl) {
          statusEl.textContent = "";
          statusEl.hidden = true;
        }
      }, 2400);
    };

    btn.addEventListener("click", async () => {
      const text = (pitchEl.textContent || "").trim();
      if (!text) return;

      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          await navigator.clipboard.writeText(text);
          showCopied();
          return;
        }
      } catch (_) {
        // Fall through to legacy selection copy.
      }

      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      try {
        document.execCommand("copy");
        showCopied();
      } finally {
        document.body.removeChild(helper);
      }
    });
  }

  /**
   * Bootstrap landing page on DOM ready.
   */
  function init() {
    const detectedOS = detectOS();
    const utms = resolveUtmParams();

    document.documentElement.dataset.os = detectedOS;

    initAnalytics(config.GA4_MEASUREMENT_ID);

    bindAssetSwap(
      document.getElementById("app-icon-img"),
      document.getElementById("app-icon-svg")
    );

    setupHeaderScroll();
    setupHeroWaitlistJump();
    setupWorldShowcase();
    setupTerminalTour();
    setupEraExplorer();
    setupCopyPitch();
    setupDiscordCtas(detectedOS, utms);
    setupWaitlist(detectedOS, utms);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
