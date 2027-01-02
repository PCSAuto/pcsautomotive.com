export interface ShopStatus {
  isOpen: boolean;
  text: string;
  dotClass: string;
}

let cachedStatus: ShopStatus | null = null;

export function getShopStatus(): ShopStatus {
  if (cachedStatus) return cachedStatus;

  let text = 'Opens Mon 7:30 AM';
  let dotClass = 'bg-gray-400';
  let isOpen = false;

  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(new Date());

    const map: Record<string, string> = {};
    for (const part of parts) {
      map[part.type] = part.value;
    }

    const day = map.weekday || '';
    const hour = Number.parseInt(map.hour || '0', 10) % 24;
    const minute = Number.parseInt(map.minute || '0', 10);
    const mins = hour * 60 + minute;
    const isWeekday = day !== 'Sat' && day !== 'Sun';
    isOpen = isWeekday && mins >= 450 && mins < 1020;

    if (isWeekday && mins >= 450 && mins < 960) {
      text = 'Open Now \u00b7 Closes 5:00 PM';
      dotClass = 'bg-emerald-400';
    } else if (isWeekday && mins >= 960 && mins < 1020) {
      text = 'Open Now \u00b7 Closes 5:00 PM';
      dotClass = 'bg-amber-400';
    } else if (isWeekday && mins < 450) {
      text = 'Opens Today 7:30 AM';
      dotClass = 'bg-gray-400';
    } else if (day === 'Mon' || day === 'Tue' || day === 'Wed' || day === 'Thu') {
      text = 'Opens Tomorrow 7:30 AM';
      dotClass = 'bg-gray-400';
    } else {
      text = 'Opens Mon 7:30 AM';
      dotClass = 'bg-gray-400';
    }
  } catch {
    // Fallback if Intl timeZone is unavailable
  }

  cachedStatus = { isOpen, text, dotClass };
  return cachedStatus;
}
