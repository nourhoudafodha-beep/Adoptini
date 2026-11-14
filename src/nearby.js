// Adresses proches via OpenStreetMap (API Overpass, gratuite, sans clé)
const km = (a, b, c, d) => { const t = (x) => (x * Math.PI) / 180, h = Math.sin(t(c - a) / 2) ** 2 + Math.cos(t(a)) * Math.cos(t(c)) * Math.sin(t(d - b) / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
export async function nearby(kind, lat, lng, radius) {
  const f = kind === 'vet' ? '["amenity"="veterinary"]' : '["shop"~"^(pet|pet_grooming)$"]';
  const q = `[out:json][timeout:20];(node${f}(around:${radius},${lat},${lng});way${f}(around:${radius},${lat},${lng}););out center tags 60;`;
  const r = await fetch('https://overpass-api.de/api/interpreter', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(q) });
  const j = await r.json();
  return (j.elements || []).map((e) => {
    const t = e.tags || {}, la = e.lat ?? e.center?.lat, ln = e.lon ?? e.center?.lon;
    return { id: e.type + e.id, name: t.name || t['name:fr'] || t['name:ar'] || (kind === 'vet' ? 'Vétérinaire' : 'Animalerie'),
      phone: t.phone || t['contact:phone'] || t['contact:mobile'] || '', address: [t['addr:street'], t['addr:city']].filter(Boolean).join(', '),
      hours: t.opening_hours || '', lat: la, lng: ln, km: la == null ? 0 : km(lat, lng, la, ln) };
  }).filter((x) => x.lat != null).sort((a, b) => a.km - b.km);
}
