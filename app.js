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

  const TELEMETRY_PHASES = {
    seed: {
      tag: "SANDBOX TELEMETRY • YR 1 Q2",
      cycle: "RECOVERY",
      tier: "TIER I • FOUNDER",
      netWorth: "$18.4M",
      progress: "1.8%",
      milestone: "1.8% TO TRILLION",
      leverage: "0.45x",
      leverageSub: "12% LTV • Seed Line",
      macro: "Recovery",
      macroSub: "Policy 2.50% • CPI 1.8%",
      fcf: "FCF +$4.2M/yr",
    },
    boom: {
      tag: "SANDBOX TELEMETRY • YR 14 Q3",
      cycle: "EXPANSION",
      tier: "TIER IV • CONGLOMERATE",
      netWorth: "$418.6B",
      progress: "41.9%",
      milestone: "41.9% TO TRILLION",
      leverage: "1.42x",
      leverageSub: "28% LTV • AAA Covenant",
      macro: "Expansion",
      macroSub: "Policy 3.25% • CPI 2.1%",
      fcf: "FCF +$14.8B/yr",
    },
    hegemon: {
      tag: "SOVEREIGN CONTROL • YR 30 Q4",
      cycle: "STAGFLATION",
      tier: "TIER VI • HEGEMON",
      netWorth: "$1.49T",
      progress: "100%",
      milestone: "100% GOAL REACHED",
      leverage: "1.85x",
      leverageSub: "31% LTV • Sovereign Tier",
      macro: "Tightening",
      macroSub: "Policy 10.25% • INF 10.2%",
      fcf: "Cash $52.4B",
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
   * Automatically swap built-in SVG/CSS visuals with drop-in WebP assets when present.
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
   * Interactive 3-era telemetry switcher on the coded fallback card.
   */
  function setupPhaseSwitcher() {
    const buttons = document.querySelectorAll(".phase-btn[data-phase]");
    if (!buttons || !buttons.length) return;

    const els = {
      tag: document.getElementById("telemetry-tag"),
      cycle: document.getElementById("telemetry-cycle"),
      tier: document.getElementById("telemetry-tier"),
      netWorth: document.getElementById("telemetry-networth"),
      fill: document.getElementById("telemetry-progress-fill"),
      milestone: document.getElementById("telemetry-milestone"),
      leverage: document.getElementById("telemetry-leverage"),
      leverageSub: document.getElementById("telemetry-leverage-sub"),
      macro: document.getElementById("telemetry-macro"),
      macroSub: document.getElementById("telemetry-macro-sub"),
      fcf: document.getElementById("telemetry-fcf"),
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.phase;
        const data = TELEMETRY_PHASES[key];
        if (!data) return;

        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });

        if (els.tag) els.tag.textContent = data.tag;
        if (els.cycle) els.cycle.textContent = data.cycle;
        if (els.tier) els.tier.textContent = data.tier;
        if (els.netWorth) els.netWorth.textContent = data.netWorth;
        if (els.fill) els.fill.style.width = data.progress;
        if (els.milestone) els.milestone.textContent = data.milestone;
        if (els.leverage) els.leverage.textContent = data.leverage;
        if (els.leverageSub) els.leverageSub.textContent = data.leverageSub;
        if (els.macro) els.macro.textContent = data.macro;
        if (els.macroSub) els.macroSub.textContent = data.macroSub;
        if (els.fcf) els.fcf.textContent = data.fcf;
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
      // Strict in-app WebViews can block reading Google Apps Script's 302 redirect response
      // even when the POST executes cleanly; retry in no-cors mode with the same text/plain payload.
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
      submitLabel.textContent = "\u2713 Waitlist Joined";

      const storeLabel =
        platform === "ios" ? "iOS App Store" : "Google Play (Android)";
      setStatus(
        `You're on the Early Access waitlist for ${storeLabel}! We'll email you at launch — join our official Discord below for Closed Test invites.`,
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
      submitLabel.textContent = "Joining Waitlist...";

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
    bindAssetSwap(
      document.getElementById("preview-img"),
      document.getElementById("preview-fallback")
    );

    setupPhaseSwitcher();
    setupDiscordCtas(detectedOS, utms);
    setupWaitlist(detectedOS, utms);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
