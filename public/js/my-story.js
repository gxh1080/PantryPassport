// Gaby's story. Edit the words here to change the map and cards on the home page.
// `recipe` must match a recipe title; `lat`/`lon` place the pin on the map.

const MY_STOPS = [
  { place: 'Mexico', label: "Mom's side", emoji: '🇲🇽', lat: 19.4, lon: -99.1, cuisine: 'Mexican', recipe: 'Chicken Tinga Tacos',
    text: 'My mom is Mexican, so the first page of my passport is in Spanish.' },
  { place: 'China', label: "Dad's side", emoji: '🇨🇳', lat: 30.6, lon: 104.1, cuisine: 'Chinese', recipe: 'Mapo Tofu',
    text: "My dad is Chinese. I don't speak Cantonese or Mandarin, but I can learn the food." },
  { place: 'Hinsdale, IL', label: 'Home', emoji: '🏡', lat: 41.8, lon: -87.9, cuisine: 'Chicago', recipe: 'Chicago Italian Beef',
    text: 'Where both sides meet: the Chicago suburbs, where Italian beef is its own food group.' },
  { place: 'Miami, FL', label: 'School', emoji: '🌴', lat: 25.8, lon: -80.2, cuisine: 'Cuban', recipe: 'Cuban Picadillo',
    text: 'I study at the University of Miami, where Cuban food is part of everyday life.' },
];
const MY_ROUTES = [[0, 2], [1, 2], [2, 3]]; // Mexico -> Hinsdale, China -> Hinsdale, Hinsdale -> Miami

// Rough centers for the smaller dots. Countries not listed here simply don't get a dot.
const COUNTRY_POS = {
  Tunisia: [34, 9.5], Thailand: [15, 101], Italy: [42.5, 12.5], India: [22, 79], 'South Korea': [36.5, 128],
  Greece: [39, 22], Nigeria: [9, 8], Venezuela: [7, -66], Japan: [36, 138], Cuba: [21.8, -79],
  France: [46.5, 2.5], Spain: [40, -4], Portugal: [39.5, -8], Germany: [51, 10], 'United Kingdom': [53, -1.5],
  Ireland: [53, -8], Poland: [52, 19], Turkey: [39, 35], Lebanon: [34, 36], Egypt: [27, 30], Morocco: [32, -6],
  Ethiopia: [9, 39], Ghana: [8, -1], 'South Africa': [-30, 25], Vietnam: [16, 107], Philippines: [13, 122],
  Indonesia: [-2, 118], Malaysia: [4, 102], Taiwan: [23.7, 121], Pakistan: [30, 70], Peru: [-10, -76],
  Colombia: [4, -73], Brazil: [-10, -52], Argentina: [-35, -65], Jamaica: [18.1, -77.3], Canada: [56, -106], Australia: [-25, 134],
};

// The map image is a plain latitude/longitude grid, 1000 x 500.
const toXY = (lat, lon) => [((lon + 180) / 360) * 1000, ((90 - lat) / 180) * 500];

function renderMyStory(recipes, stats) {
  const stamped = new Set(stats.stamps.filter((s) => s.stamped).map((s) => s.cuisine));

  const routes = MY_ROUTES.map(([a, b]) => {
    const [x1, y1] = toXY(MY_STOPS[a].lat, MY_STOPS[a].lon);
    const [x2, y2] = toXY(MY_STOPS[b].lat, MY_STOPS[b].lon);
    const lift = Math.abs(x2 - x1) * 0.28 + 8; // longer trips get a taller arc
    return `<path class="route" d="M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.min(y1, y2) - lift} ${x2} ${y2}"/>`;
  }).join('');

  // One dot per country; it fills in if any of that country's cuisines is stamped.
  const myCuisines = MY_STOPS.map((s) => s.cuisine);
  const countries = {};
  stats.stamps.filter((s) => COUNTRY_POS[s.country] && (s.country === 'Cuba' || !myCuisines.includes(s.cuisine))).forEach((s) => {
    const c = countries[s.country] || (countries[s.country] = { cuisines: [], on: false });
    c.cuisines.push(s.cuisine);
    c.on = c.on || s.stamped;
  });
  const dots = Object.entries(countries).map(([country, c]) => {
    const [x, y] = toXY(...COUNTRY_POS[country]);
    return `<circle class="dot ${c.on ? 'on' : ''}" cx="${x}" cy="${y}" r="5"><title>${esc(country)}: ${esc(c.cuisines.join(', '))} (${c.on ? 'stamped' : 'not yet'})</title></circle>`;
  }).join('');

  const pins = MY_STOPS.map((s, i) => {
    const [x, y] = toXY(s.lat, s.lon);
    return `<g class="pin ${stamped.has(s.cuisine) ? 'on' : ''}"><circle cx="${x}" cy="${y}" r="11"/><text x="${x}" y="${y + 4.5}">${i + 1}</text><title>${esc(s.place)}</title></g>`;
  }).join('');

  document.getElementById('storyMap').innerHTML = `
    <svg viewBox="0 20 1000 400" role="img" aria-label="World map linking Mexico and China to Hinsdale, Illinois, and Hinsdale to Miami">
      <image href="/img/world.svg" width="1000" height="500"/>${routes}${dots}${pins}
    </svg>`;

  document.getElementById('storyStops').innerHTML = MY_STOPS.map((s, i) => {
    const r = recipes.find((x) => x.title === s.recipe);
    const href = r ? `/recipe?id=${encodeURIComponent(r.id)}` : `/recipes?cuisine=${encodeURIComponent(s.cuisine)}`;
    return `
      <li class="card stop">
        <p class="eyebrow">${i + 1} · ${esc(s.label)}</p>
        <h3>${s.emoji} ${esc(s.place)}</h3>
        <p>${esc(s.text)}</p>
        <a href="${href}">${esc(r ? r.title : `${s.cuisine} recipes`)} →</a>
        <small class="muted">${stamped.has(s.cuisine) ? '✓ Stamped' : 'Not stamped yet'}</small>
      </li>`;
  }).join('');

  const done = MY_STOPS.filter((s) => stamped.has(s.cuisine)).length;
  const both = recipes.find((r) => r.cuisine === 'Mexican-Chinese');
  document.getElementById('storyInsight').innerHTML =
    `💡 <strong>${done} of ${MY_STOPS.length}</strong> home stops stamped.${both
      ? ` The dish that ties it together: <a href="/recipe?id=${encodeURIComponent(both.id)}">${esc(both.emoji)} ${esc(both.title)}</a>, both sides of me in one pan.` : ''}`;
}
