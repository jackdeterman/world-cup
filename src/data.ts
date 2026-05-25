export interface Team {
  name: string;
  code: string;
  fifaRanking: number;
  lat: number;
  lng: number;
  city: string;
  state: string;
  country: string;
  training: string;
}

export const teams: Team[] = [
  { name: 'Algeria', code: 'dz', fifaRanking: 28, lat: 38.954, lng: -95.253, city: 'Lawrence', state: 'KS', country: 'USA', training: 'Rock Chalk Park' },
  { name: 'Argentina', code: 'ar', fifaRanking: 3, lat: 39.122, lng: -94.823, city: 'Kansas City', state: 'KS', country: 'USA', training: 'Sporting KC Training Center' },
  { name: 'Australia', code: 'au', fifaRanking: 27, lat: 37.769, lng: -122.221, city: 'Oakland', state: 'CA', country: 'USA', training: 'Oakland Roots SC' },
  { name: 'Austria', code: 'at', fifaRanking: 24, lat: 34.414, lng: -119.847, city: 'Santa Barbara', state: 'CA', country: 'USA', training: 'UCSB Harder Stadium' },
  { name: 'Belgium', code: 'be', fifaRanking: 9, lat: 47.493, lng: -122.168, city: 'Renton', state: 'WA', country: 'USA', training: 'Seattle Sounders Training Centre' },
  { name: 'Bosnia & Herzegovina', code: 'ba', fifaRanking: 65, lat: 40.483, lng: -112.054, city: 'Herriman', state: 'UT', country: 'USA', training: 'RSL Training Centre' },
  { name: 'Brazil', code: 'br', fifaRanking: 6, lat: 40.797, lng: -74.474, city: 'Morristown', state: 'NJ', country: 'USA', training: 'Columbia Park' },
  { name: 'Canada', code: 'ca', fifaRanking: 30, lat: 49.255, lng: -123.028, city: 'Vancouver', state: 'BC', country: 'Canada', training: 'National Soccer Dev. Centre' },
  { name: 'Cape Verde', code: 'cv', fifaRanking: 69, lat: 28.009, lng: -82.389, city: 'Tampa', state: 'FL', country: 'USA', training: 'Waters Sportsplex' },
  { name: 'Colombia', code: 'co', fifaRanking: 13, lat: 20.730, lng: -103.452, city: 'Guadalajara', state: 'Jalisco', country: 'Mexico', training: 'Atlas FC Academy' },
  { name: 'Croatia', code: 'hr', fifaRanking: 11, lat: 38.818, lng: -77.088, city: 'Alexandria', state: 'VA', country: 'USA', training: 'Episcopal High School' },
  { name: 'Curaçao', code: 'cw', fifaRanking: 82, lat: 26.371, lng: -80.101, city: 'Boca Raton', state: 'FL', country: 'USA', training: 'Florida Atlantic University' },
  { name: 'Czechia', code: 'cz', fifaRanking: 41, lat: 32.574, lng: -97.118, city: 'Mansfield', state: 'TX', country: 'USA', training: 'Mansfield Multipurpose Stadium' },
  { name: 'DR Congo', code: 'cd', fifaRanking: 46, lat: 29.652, lng: -95.397, city: 'Houston', state: 'TX', country: 'USA', training: 'Houston Sports Park' },
  { name: 'Ecuador', code: 'ec', fifaRanking: 23, lat: 39.996, lng: -82.991, city: 'Columbus', state: 'OH', country: 'USA', training: 'Columbus Crew Perf. Center' },
  { name: 'Egypt', code: 'eg', fifaRanking: 29, lat: 47.667, lng: -117.402, city: 'Spokane', state: 'WA', country: 'USA', training: 'Gonzaga University' },
  { name: 'England', code: 'gb-eng', fifaRanking: 4, lat: 38.971, lng: -94.543, city: 'Kansas City', state: 'MO', country: 'USA', training: 'Swope Soccer Village' },
  { name: 'France', code: 'fr', fifaRanking: 1, lat: 42.388, lng: -71.221, city: 'Waltham', state: 'MA', country: 'USA', training: 'Bentley University' },
  { name: 'Germany', code: 'de', fifaRanking: 10, lat: 36.134, lng: -80.279, city: 'Winston-Salem', state: 'NC', country: 'USA', training: 'Wake Forest University' },
  { name: 'Ghana', code: 'gh', fifaRanking: 74, lat: 41.887, lng: -71.525, city: 'Smithfield', state: 'RI', country: 'USA', training: 'Bryant University' },
  { name: 'Haiti', code: 'ht', fifaRanking: 83, lat: 39.478, lng: -74.485, city: 'Galloway', state: 'NJ', country: 'USA', training: 'Stockton University' },
  { name: 'Iran', code: 'ir', fifaRanking: 21, lat: 32.527, lng: -117.020, city: 'Tijuana', state: 'Baja California', country: 'Mexico', training: 'Caliente Stadium' },
  { name: 'Iraq', code: 'iq', fifaRanking: 57, lat: 37.780, lng: -80.305, city: 'White Sulphur Springs', state: 'WV', country: 'USA', training: 'Greenbrier Sports Perf. Center' },
  { name: 'Ivory Coast', code: 'ci', fifaRanking: 34, lat: 39.833, lng: -75.379, city: 'Chester', state: 'PA', country: 'USA', training: 'Subaru Park' },
  { name: 'Japan', code: 'jp', fifaRanking: 18, lat: 36.064, lng: -86.665, city: 'Nashville', state: 'TN', country: 'USA', training: 'Nashville SC Training Center' },
  { name: 'Jordan', code: 'jo', fifaRanking: 63, lat: 45.572, lng: -122.727, city: 'Portland', state: 'OR', country: 'USA', training: 'University of Portland' },
  { name: 'Mexico', code: 'mx', fifaRanking: 15, lat: 19.303, lng: -99.153, city: 'Mexico City', state: 'CDMX', country: 'Mexico', training: 'Centro de Alto Rendimiento' },
  { name: 'Morocco', code: 'ma', fifaRanking: 8, lat: 40.647, lng: -74.525, city: 'Basking Ridge', state: 'NJ', country: 'USA', training: 'The Pingry School' },
  { name: 'Netherlands', code: 'nl', fifaRanking: 7, lat: 39.169, lng: -94.591, city: 'Kansas City', state: 'MO', country: 'USA', training: 'KC Current Training Facility' },
  { name: 'New Zealand', code: 'nz', fifaRanking: 85, lat: 32.772, lng: -117.189, city: 'San Diego', state: 'CA', country: 'USA', training: 'USD Torero Stadium' },
  { name: 'Norway', code: 'no', fifaRanking: 31, lat: 36.069, lng: -79.810, city: 'Greensboro', state: 'NC', country: 'USA', training: 'UNC Greensboro' },
  { name: 'Panama', code: 'pa', fifaRanking: 33, lat: 44.085, lng: -79.803, city: 'New Tecumseth', state: 'ON', country: 'Canada', training: 'Nottawasaga Training Center' },
  { name: 'Paraguay', code: 'py', fifaRanking: 40, lat: 37.335, lng: -121.881, city: 'San Jose', state: 'CA', country: 'USA', training: 'SJSU Spartan Soccer Complex' },
  { name: 'Portugal', code: 'pt', fifaRanking: 5, lat: 26.843, lng: -80.098, city: 'Palm Beach Gardens', state: 'FL', country: 'USA', training: 'Gardens North County Park' },
  { name: 'Qatar', code: 'qa', fifaRanking: 55, lat: 34.437, lng: -119.655, city: 'Santa Barbara', state: 'CA', country: 'USA', training: 'Westmont College' },
  { name: 'Saudi Arabia', code: 'sa', fifaRanking: 61, lat: 30.388, lng: -97.719, city: 'Austin', state: 'TX', country: 'USA', training: 'Austin FC Stadium' },
  { name: 'Scotland', code: 'gb-sct', fifaRanking: 43, lat: 35.202, lng: -80.884, city: 'Charlotte', state: 'NC', country: 'USA', training: 'Atrium Health Perf. Park' },
  { name: 'Senegal', code: 'sn', fifaRanking: 14, lat: 40.502, lng: -74.447, city: 'Piscataway', state: 'NJ', country: 'USA', training: 'Rutgers University' },
  { name: 'South Africa', code: 'za', fifaRanking: 60, lat: 20.091, lng: -98.730, city: 'Pachuca', state: 'Hidalgo', country: 'Mexico', training: 'Universidad del Fútbol' },
  { name: 'South Korea', code: 'kr', fifaRanking: 25, lat: 20.628, lng: -103.400, city: 'Guadalajara', state: 'Jalisco', country: 'Mexico', training: 'Chivas Verde Valle' },
  { name: 'Spain', code: 'es', fifaRanking: 2, lat: 35.061, lng: -85.282, city: 'Chattanooga', state: 'TN', country: 'USA', training: 'Baylor School' },
  { name: 'Sweden', code: 'se', fifaRanking: 38, lat: 33.155, lng: -96.835, city: 'Frisco', state: 'TX', country: 'USA', training: 'FC Dallas Stadium' },
  { name: 'Switzerland', code: 'ch', fifaRanking: 19, lat: 32.883, lng: -117.213, city: 'San Diego', state: 'CA', country: 'USA', training: 'San Diego Jewish Academy' },
  { name: 'Tunisia', code: 'tn', fifaRanking: 44, lat: 25.605, lng: -100.286, city: 'Monterrey', state: 'Nuevo León', country: 'Mexico', training: 'El Barrial Training Center' },
  { name: 'Türkiye', code: 'tr', fifaRanking: 22, lat: 33.375, lng: -111.736, city: 'Mesa', state: 'AZ', country: 'USA', training: 'Arizona Athletic Grounds' },
  { name: 'USA', code: 'us', fifaRanking: 16, lat: 33.675, lng: -117.764, city: 'Irvine', state: 'CA', country: 'USA', training: 'Great Park Sports Complex' },
  { name: 'Uruguay', code: 'uy', fifaRanking: 17, lat: 20.686, lng: -87.028, city: 'Playa del Carmen', state: 'Q. Roo', country: 'Mexico', training: 'Mayakoba Training Center' },
  { name: 'Uzbekistan', code: 'uz', fifaRanking: 50, lat: 33.980, lng: -84.522, city: 'Marietta', state: 'GA', country: 'USA', training: 'Atlanta United Training Center' },
];

export function getFlagUrl(code: string): string {
  if (code === 'gb-eng' || code === 'gb-sct') {
    return `https://flagcdn.com/w40/gb.png`;
  }
  return `https://flagcdn.com/w40/${code}.png`;
}

export function getFlag(code: string): string {
  if (code === 'gb-eng') return '\u{1F3F4}\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}';
  if (code === 'gb-sct') return '\u{1F3F4}\u{E0067}\u{E0062}\u{E0073}\u{E0063}\u{E0074}\u{E007F}';
  return code
    .toUpperCase()
    .split('')
    .map(c => String.fromCodePoint(127397 + c.charCodeAt(0)))
    .join('');
}
