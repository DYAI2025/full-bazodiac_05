// Simple geocoder fallback for prototyping to avoid breaking if external APIs rate limit or fail.

export interface LocationResult {
  label: string;
  lat: number;
  lon: number;
  tz: string;
}

// Hardcoded common cities for reliability during presentation/testing.
const MOCK_CITIES: Record<string, LocationResult> = {
  'Berlin': { label: 'Berlin, Deutschland', lat: 52.5200, lon: 13.4050, tz: 'Europe/Berlin' },
  'München': { label: 'München, Deutschland', lat: 48.1351, lon: 11.5820, tz: 'Europe/Berlin' },
  'Hamburg': { label: 'Hamburg, Deutschland', lat: 53.5511, lon: 9.9937, tz: 'Europe/Berlin' },
  'Köln': { label: 'Köln, Deutschland', lat: 50.9375, lon: 6.9603, tz: 'Europe/Berlin' },
  'Wien': { label: 'Wien, Österreich', lat: 48.2082, lon: 16.3738, tz: 'Europe/Vienna' },
  'Zürich': { label: 'Zürich, Schweiz', lat: 47.3769, lon: 8.5417, tz: 'Europe/Zurich' },
};

export async function searchLocation(query: string): Promise<LocationResult[]> {
  if (!query || query.length < 2) return [];

  // 1. Try local mock first for extremely fast, reliable results
  const qLower = query.toLowerCase();
  const mockMatches = Object.entries(MOCK_CITIES)
    .filter(([key]) => key.toLowerCase().includes(qLower))
    .map(([, val]) => val);

  if (mockMatches.length > 0) {
    return mockMatches;
  }

  // 2. Fallback to a free geocoder if possible, but handle failure gracefully.
  // We use Nominatim (OpenStreetMap) VERY respectfully.
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`);
    const data = await res.json();
    if (data && data.length > 0) {
      // In a real app we'd need another API call to get the IANA timezone for the lat/lon.
      // For this demo, we'll assume European typical if in that bounding box, or just fallback to Europe/Berlin 
      // if we can't determine it to prevent blocking the flow. 
      // A robust app would use Google Timezone API or similar.
      return data.map((d: any) => ({
        label: d.display_name,
        lat: parseFloat(d.lat),
        lon: parseFloat(d.lon),
        tz: 'Europe/Berlin' // <--- WARNING: Mocked Timezone for external searches to prevent breaking the flow.
      }));
    }
  } catch (error) {
    console.error("Geocoding failed:", error);
  }

  return [];
}
