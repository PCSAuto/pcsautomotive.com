export interface AttributionData {
  click_id: string;
  code: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  gclid: string;
  gbraid: string;
  wbraid: string;
  fbclid: string;
  landing_path: string;
  captured_at: string;
}

export interface TrackingEventPayload {
  shop?: 'auto_repair' | 'auto_body' | 'both' | '';
  placement?: string;
  target_value?: string;
}

declare global {
  interface Window {
    __pcsTrackEndpoint?: string;
    __pcsTrackEvent?: (eventName: string, payload?: TrackingEventPayload) => void;
    __pcsGoogleAdsConversions?: Record<string, string>;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
    zaraz?: { track?: (name: string, props?: Record<string, unknown>) => void };
  }
}

const SESSION_KEY = 'pcs_attr_session_v1';
const FIRST_TOUCH_KEY = 'pcs_attr_first_v1';
const DEBOUNCE_KEY = 'pcs_event_debounce_v1';
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
const DEBOUNCE_WINDOW_MS = 60 * 1000;

let googleAdsConversions: Record<string, string> = {};

function shouldSkipDuplicateEvent(
  eventName: string,
  shop: string,
  targetValue: string
): boolean {
  const dedupeKey = `${eventName}|${shop}|${targetValue}`;
  const now = Date.now();
  try {
    const raw = sessionStorage.getItem(DEBOUNCE_KEY);
    const map: Record<string, number> = raw ? (JSON.parse(raw) as Record<string, number>) : {};

    // Prune expired entries to keep sessionStorage tidy
    for (const [k, ts] of Object.entries(map)) {
      if (!Number.isFinite(ts) || now - ts >= DEBOUNCE_WINDOW_MS) {
        delete map[k];
      }
    }

    const lastTs = map[dedupeKey];
    if (typeof lastTs === 'number' && now - lastTs < DEBOUNCE_WINDOW_MS) {
      return true;
    }

    map[dedupeKey] = now;
    sessionStorage.setItem(DEBOUNCE_KEY, JSON.stringify(map));
    return false;
  } catch {
    return false;
  }
}

function safeGet(storage: Storage, key: string): AttributionData | null {
  try {
    const raw = storage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AttributionData;
    if (storage === localStorage && parsed.captured_at) {
      const age = Date.now() - Date.parse(parsed.captured_at);
      if (Number.isFinite(age) && age > THIRTY_DAYS_MS) {
        storage.removeItem(key);
        return null;
      }
    }
    return parsed;
  } catch {
    return null;
  }
}

function safeSet(storage: Storage, key: string, value: AttributionData): void {
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage unavailable (private browsing / strict quota)
  }
}

function readUrlAttribution(): AttributionData | null {
  const params = new URLSearchParams(window.location.search);
  const gclid = params.get('gclid') || '';
  const gbraid = params.get('gbraid') || '';
  const wbraid = params.get('wbraid') || '';
  const hasGoogleClickId = Boolean(gclid || gbraid || wbraid);
  const fbclid = params.get('fbclid') || '';
  const utm_source = params.get('utm_source') || '';
  const utm_medium = params.get('utm_medium') || '';
  const utm_campaign = params.get('utm_campaign') || '';
  const utm_content = params.get('utm_content') || '';
  const utm_term = params.get('utm_term') || '';
  const code = (params.get('code') || '').toUpperCase();
  const click_id = params.get('cid') || '';

  const hasSignal = Boolean(
    click_id || code || utm_source || utm_campaign || hasGoogleClickId || fbclid
  );
  if (!hasSignal) return null;

  // Sitelink Final URLs without any paid click ID are often crawled by ad-verification/headless bots;
  // do not persist paid cpc attribution or emit attributed_landing for sitelink hits lacking gclid/gbraid/wbraid.
  if (utm_campaign.toLowerCase() === 'sitelink' && !hasGoogleClickId) {
    return null;
  }

  return {
    click_id,
    code,
    utm_source: utm_source || (hasGoogleClickId ? 'google' : fbclid ? 'facebook' : ''),
    utm_medium: utm_medium || (hasGoogleClickId ? 'cpc' : fbclid ? 'paid_social' : ''),
    utm_campaign,
    utm_content,
    utm_term,
    gclid,
    gbraid,
    wbraid,
    fbclid,
    landing_path: window.location.pathname,
    captured_at: new Date().toISOString(),
  };
}

export function getAttribution(): AttributionData {
  const sessionAttr = safeGet(sessionStorage, SESSION_KEY);
  if (sessionAttr) {
    return {
      ...sessionAttr,
      gbraid: sessionAttr.gbraid || '',
      wbraid: sessionAttr.wbraid || '',
    };
  }
  const firstAttr = safeGet(localStorage, FIRST_TOUCH_KEY);
  if (firstAttr) {
    return {
      ...firstAttr,
      gbraid: firstAttr.gbraid || '',
      wbraid: firstAttr.wbraid || '',
    };
  }
  return {
    click_id: '',
    code: '',
    utm_source: '',
    utm_medium: '',
    utm_campaign: '',
    utm_content: '',
    utm_term: '',
    gclid: '',
    gbraid: '',
    wbraid: '',
    fbclid: '',
    landing_path: window.location.pathname,
    captured_at: '',
  };
}

function inferShopFromUrl(href: string): 'auto_repair' | 'auto_body' | '' {
  if (href.includes('2513130') || href.includes('13920')) return 'auto_repair';
  if (href.includes('2514242') || href.includes('13801')) return 'auto_body';
  return '';
}

function inferPlacement(el: Element): string {
  const explicit = el.closest('[data-track-placement]')?.getAttribute('data-track-placement');
  if (explicit) return explicit;
  if (el.closest('header')) return 'header';
  if (el.closest('footer')) return 'footer';
  if (el.closest('.leaflet-popup')) return 'map_popup';
  if (el.closest('#locations')) return 'locations_section';
  if (el.closest('#top')) return 'hero';
  return 'page_body';
}

function getGoogleAdsConversions(): Record<string, string> {
  if (Object.keys(googleAdsConversions).length > 0) return googleAdsConversions;
  if (window.__pcsGoogleAdsConversions) return window.__pcsGoogleAdsConversions;
  try {
    const raw = document
      .querySelector('meta[name="pcs-gads-conversions"]')
      ?.getAttribute('content');
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, string>;
      googleAdsConversions = { ...parsed };
      window.__pcsGoogleAdsConversions = { ...parsed };
      return googleAdsConversions;
    }
  } catch {
    // Ignore malformed conversion metadata
  }
  return {};
}

function buildEventData(
  eventName: string,
  payload: TrackingEventPayload = {}
): Record<string, string | number | boolean> {
  const attr = getAttribution();
  return {
    event_name: eventName,
    shop: payload.shop ?? '',
    placement: payload.placement ?? '',
    target_value: payload.target_value ?? '',
    page_path: window.location.pathname,
    click_id: attr.click_id,
    code: attr.code,
    utm_source: attr.utm_source,
    utm_medium: attr.utm_medium,
    utm_campaign: attr.utm_campaign,
    utm_content: attr.utm_content,
    utm_term: attr.utm_term,
    gclid: attr.gclid,
    gbraid: attr.gbraid,
    wbraid: attr.wbraid,
    fbclid: attr.fbclid,
  };
}

function fanOutThirdParty(
  eventName: string,
  data: Record<string, string | number | boolean>
): void {
  // GA4 / GTM / Google Ads Conversions / Cloudflare Zaraz fan-out (if enabled)
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, data);
      const sendTo = getGoogleAdsConversions()[eventName];
      if (sendTo) {
        window.gtag('event', 'conversion', {
          send_to: sendTo,
          value: 1.0,
          currency: 'USD',
          transport_type: 'beacon',
        });
      }
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...data });
    }
    window.zaraz?.track?.(eventName, data);
  } catch {
    // Ignore third-party script errors
  }
}

export function emitThirdPartyConversion(
  eventName: string,
  payload: TrackingEventPayload = {},
  extraParams: Record<string, string | number | boolean> = {}
): void {
  const data = {
    ...buildEventData(eventName, payload),
    ...extraParams,
  };
  fanOutThirdParty(eventName, data);
}

export function trackEvent(eventName: string, payload: TrackingEventPayload = {}): void {
  const shop = payload.shop ?? '';
  const targetValue = payload.target_value ?? '';
  if (shouldSkipDuplicateEvent(eventName, shop, targetValue)) {
    return;
  }

  const data = buildEventData(eventName, { ...payload, shop, target_value: targetValue });

  // 1. First-party Cloudflare Worker beacon (zero ad-blocker loss, $0/mo)
  // Use CORS-safelisted text/plain so sendBeacon avoids a credentialed OPTIONS preflight.
  const endpoint = window.__pcsTrackEndpoint;
  if (endpoint) {
    const json = JSON.stringify(data);
    try {
      let sent = false;
      if (navigator.sendBeacon) {
        const blob = new Blob([json], { type: 'text/plain;charset=UTF-8' });
        sent = navigator.sendBeacon(endpoint, blob);
      }
      if (!sent) {
        fetch(endpoint, {
          method: 'POST',
          credentials: 'omit',
          headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
          body: json,
          keepalive: true,
        }).catch(() => {});
      }
    } catch {
      // Never interfere with user navigation or tel: dialer
    }
  }

  // 2. GA4 / GTM / Google Ads Conversions / Cloudflare Zaraz fan-out (if enabled)
  fanOutThirdParty(eventName, data);
}

export function initTracking(
  eventEndpoint: string,
  conversions: Record<string, string> = {}
): void {
  window.__pcsTrackEndpoint = eventEndpoint;
  window.__pcsTrackEvent = trackEvent;
  googleAdsConversions = { ...conversions };
  window.__pcsGoogleAdsConversions = { ...conversions };

  // Capture & persist incoming campaign attribution silently
  const incoming = readUrlAttribution();
  if (incoming) {
    safeSet(sessionStorage, SESSION_KEY, incoming);
    if (!safeGet(localStorage, FIRST_TOUCH_KEY)) {
      safeSet(localStorage, FIRST_TOUCH_KEY, incoming);
    }

    const landedKey = 'pcs_attr_landed_sent';
    if (!sessionStorage.getItem(landedKey)) {
      sessionStorage.setItem(landedKey, '1');
      trackEvent('attributed_landing', {
        placement: 'landing',
        target_value: window.location.pathname,
      });
    }
  }

  // Delegated click tracking across all tel: phone links and Google Maps direction links
  document.addEventListener(
    'click',
    (event) => {
      const target = event.target as Element | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href') || '';
      const explicitShop = anchor.getAttribute('data-track-shop') as
        | 'auto_repair'
        | 'auto_body'
        | null;

      if (href.startsWith('tel:')) {
        trackEvent('call_click', {
          shop: explicitShop || inferShopFromUrl(href),
          placement: inferPlacement(anchor),
          target_value: href.replace(/^tel:/, ''),
        });
      } else if (href.includes('google.com/maps') || href.includes('maps.google.com')) {
        trackEvent('directions_click', {
          shop: explicitShop || inferShopFromUrl(href),
          placement: inferPlacement(anchor),
          target_value: href,
        });
      } else if (href.includes('go.pcsautomotive.com/snap') || href.includes('snapf.in/f4Okkkd')) {
        trackEvent('financing_click', {
          shop: explicitShop || 'auto_repair',
          placement: inferPlacement(anchor),
          target_value: href,
        });
      }
    },
    { capture: true }
  );
}
