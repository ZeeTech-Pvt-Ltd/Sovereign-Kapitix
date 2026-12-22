// =========================================================
// Best-effort guess at the visitor's country
// =========================================================
// Used for one thing only: pre-selecting the flag and dial code in the phone
// field, so a visitor does not have to hunt through 240 countries for their
// own. It never blocks the form, never validates anything, and every failure
// is swallowed - if nothing resolves, the caller keeps its own default.
//
// Order of preference:
//   1. The browser's time zone - "Australia/Sydney" is AU. No network at all.
//   2. navigator.language   - the region subtag of "en-AU" is AU. No network.
//
// This used to call ipinfo.io (and two keyless fallbacks) for an IP lookup.
// Removed by the operator's instruction: the phone field pre-selection is not
// worth handing a third party the visitor's IP, and the privacy policy did not
// name the service. Nothing in this file touches the network now.
//
// Must be called from an effect, never during render: the prerender runs
// renderToString in Node (no navigator) and the baked HTML has to match the
// client's first render.
// =========================================================

// Time zones whose country is unambiguous. The same zone name can be shared by
// several countries (Europe/London is also used on some islands), so only
// exact, single-country names are listed here.
const TZ_COUNTRY = {
  'Pacific/Auckland': 'NZ',
  'Pacific/Chatham': 'NZ',
  'Pacific/Fiji': 'FJ',
  'Pacific/Port_Moresby': 'PG',
  'Europe/London': 'GB',
  'Europe/Dublin': 'IE',
  'Europe/Lisbon': 'PT',
  'Europe/Madrid': 'ES',
  'Europe/Paris': 'FR',
  'Europe/Berlin': 'DE',
  'Europe/Amsterdam': 'NL',
  'Europe/Brussels': 'BE',
  'Europe/Zurich': 'CH',
  'Europe/Vienna': 'AT',
  'Europe/Rome': 'IT',
  'Europe/Stockholm': 'SE',
  'Europe/Oslo': 'NO',
  'Europe/Copenhagen': 'DK',
  'Europe/Helsinki': 'FI',
  'Europe/Warsaw': 'PL',
  'Europe/Prague': 'CZ',
  'Europe/Budapest': 'HU',
  'Europe/Bucharest': 'RO',
  'Europe/Athens': 'GR',
  'Europe/Kyiv': 'UA',
  'Europe/Moscow': 'RU',
  'Europe/Istanbul': 'TR',
  'Asia/Jerusalem': 'IL',
  'Asia/Dubai': 'AE',
  'Asia/Riyadh': 'SA',
  'Asia/Karachi': 'PK',
  'Asia/Kolkata': 'IN',
  'Asia/Calcutta': 'IN',
  'Asia/Dhaka': 'BD',
  'Asia/Kathmandu': 'NP',
  'Asia/Colombo': 'LK',
  'Asia/Bangkok': 'TH',
  'Asia/Jakarta': 'ID',
  'Asia/Ho_Chi_Minh': 'VN',
  'Asia/Singapore': 'SG',
  'Asia/Kuala_Lumpur': 'MY',
  'Asia/Manila': 'PH',
  'Asia/Hong_Kong': 'HK',
  'Asia/Shanghai': 'CN',
  'Asia/Taipei': 'TW',
  'Asia/Seoul': 'KR',
  'Asia/Tokyo': 'JP',
  'Africa/Cairo': 'EG',
  'Africa/Johannesburg': 'ZA',
  'Africa/Lagos': 'NG',
  'Africa/Nairobi': 'KE',
  'Africa/Accra': 'GH',
  'Africa/Casablanca': 'MA',
  'America/Toronto': 'CA',
  'America/Vancouver': 'CA',
  'America/Edmonton': 'CA',
  'America/Winnipeg': 'CA',
  'America/Halifax': 'CA',
  'America/St_Johns': 'CA',
  'America/New_York': 'US',
  'America/Chicago': 'US',
  'America/Denver': 'US',
  'America/Phoenix': 'US',
  'America/Los_Angeles': 'US',
  'America/Anchorage': 'US',
  'America/Honolulu': 'US',
  'America/Mexico_City': 'MX',
  'America/Bogota': 'CO',
  'America/Lima': 'PE',
  'America/Santiago': 'CL',
  'America/Sao_Paulo': 'BR',
  'America/Argentina/Buenos_Aires': 'AR',
  'America/Caracas': 'VE',
  'America/Panama': 'PA',
  'America/Guatemala': 'GT',
}

function fromTimezone() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (!tz) return null
    // Every Australian state and territory zone is Australian.
    if (tz.startsWith('Australia/')) return 'AU'
    return TZ_COUNTRY[tz] ?? null
  } catch {
    return null
  }
}

function fromLanguage() {
  const tags = [...(navigator.languages ?? []), navigator.language].filter(Boolean)
  for (const tag of tags) {
    const region = String(tag).split('-')[1]
    if (region && /^[A-Za-z]{2}$/.test(region)) return region.toUpperCase()
  }
  return null
}

/**
 * @returns {Promise<string|null>} ISO 3166-1 alpha-2 code, or null if unknown.
 * The caller is responsible for checking the code against the picker's own
 * list - a code we do not carry is no more useful than no code at all.
 */
export async function detectCountry() {
  if (typeof window === 'undefined') return null
  return fromTimezone() ?? fromLanguage()
}
