// FIFA World Cup 2026 Data
const WC2026 = {
  groups: [
    {
      id: 'A', name: { vi: 'Bảng A', en: 'Group A' },
      teams: [
        { id: 'usa', name: 'United States', flag: '🇺🇸', code: 'USA', confederation: 'CONCACAF' },
        { id: 'pan', name: 'Panama', flag: '🇵🇦', code: 'PAN', confederation: 'CONCACAF' },
        { id: 'bih', name: 'Bosnia & Herzegovina', flag: '🇧🇦', code: 'BIH', confederation: 'UEFA' },
        { id: 'sao', name: 'São Tomé & Príncipe', flag: '🇸🇹', code: 'STP', confederation: 'CAF' },
      ]
    },
    {
      id: 'B', name: { vi: 'Bảng B', en: 'Group B' },
      teams: [
        { id: 'arg', name: 'Argentina', flag: '🇦🇷', code: 'ARG', confederation: 'CONMEBOL' },
        { id: 'chl', name: 'Chile', flag: '🇨🇱', code: 'CHL', confederation: 'CONMEBOL' },
        { id: 'alb', name: 'Albania', flag: '🇦🇱', code: 'ALB', confederation: 'UEFA' },
        { id: 'lby', name: 'Libya', flag: '🇱🇾', code: 'LBY', confederation: 'CAF' },
      ]
    },
    {
      id: 'C', name: { vi: 'Bảng C', en: 'Group C' },
      teams: [
        { id: 'mex', name: 'Mexico', flag: '🇲🇽', code: 'MEX', confederation: 'CONCACAF' },
        { id: 'can', name: 'Canada', flag: '🇨🇦', code: 'CAN', confederation: 'CONCACAF' },
        { id: 'ukr', name: 'Ukraine', flag: '🇺🇦', code: 'UKR', confederation: 'UEFA' },
        { id: 'nzl', name: 'New Zealand', flag: '🇳🇿', code: 'NZL', confederation: 'OFC' },
      ]
    },
    {
      id: 'D', name: { vi: 'Bảng D', en: 'Group D' },
      teams: [
        { id: 'bra', name: 'Brazil', flag: '🇧🇷', code: 'BRA', confederation: 'CONMEBOL' },
        { id: 'uru', name: 'Uruguay', flag: '🇺🇾', code: 'URU', confederation: 'CONMEBOL' },
        { id: 'nor', name: 'Norway', flag: '🇳🇴', code: 'NOR', confederation: 'UEFA' },
        { id: 'kaz', name: 'Kazakhstan', flag: '🇰🇿', code: 'KAZ', confederation: 'UEFA' },
      ]
    },
    {
      id: 'E', name: { vi: 'Bảng E', en: 'Group E' },
      teams: [
        { id: 'ger', name: 'Germany', flag: '🇩🇪', code: 'GER', confederation: 'UEFA' },
        { id: 'jpn', name: 'Japan', flag: '🇯🇵', code: 'JPN', confederation: 'AFC' },
        { id: 'phi', name: 'Philippines', flag: '🇵🇭', code: 'PHI', confederation: 'AFC' },
        { id: 'civ', name: "Côte d'Ivoire", flag: '🇨🇮', code: 'CIV', confederation: 'CAF' },
      ]
    },
    {
      id: 'F', name: { vi: 'Bảng F', en: 'Group F' },
      teams: [
        { id: 'esp', name: 'Spain', flag: '🇪🇸', code: 'ESP', confederation: 'UEFA' },
        { id: 'col', name: 'Colombia', flag: '🇨🇴', code: 'COL', confederation: 'CONMEBOL' },
        { id: 'mar', name: 'Morocco', flag: '🇲🇦', code: 'MAR', confederation: 'CAF' },
        { id: 'uzb', name: 'Uzbekistan', flag: '🇺🇿', code: 'UZB', confederation: 'AFC' },
      ]
    },
    {
      id: 'G', name: { vi: 'Bảng G', en: 'Group G' },
      teams: [
        { id: 'por', name: 'Portugal', flag: '🇵🇹', code: 'POR', confederation: 'UEFA' },
        { id: 'ecu', name: 'Ecuador', flag: '🇪🇨', code: 'ECU', confederation: 'CONMEBOL' },
        { id: 'irq', name: 'Iraq', flag: '🇮🇶', code: 'IRQ', confederation: 'AFC' },
        { id: 'gnb', name: 'Guinea-Bissau', flag: '🇬🇼', code: 'GNB', confederation: 'CAF' },
      ]
    },
    {
      id: 'H', name: { vi: 'Bảng H', en: 'Group H' },
      teams: [
        { id: 'fra', name: 'France', flag: '🇫🇷', code: 'FRA', confederation: 'UEFA' },
        { id: 'par', name: 'Paraguay', flag: '🇵🇾', code: 'PAR', confederation: 'CONMEBOL' },
        { id: 'ksa', name: 'Saudi Arabia', flag: '🇸🇦', code: 'KSA', confederation: 'AFC' },
        { id: 'tun', name: 'Tunisia', flag: '🇹🇳', code: 'TUN', confederation: 'CAF' },
      ]
    },
    {
      id: 'I', name: { vi: 'Bảng I', en: 'Group I' },
      teams: [
        { id: 'eng', name: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', code: 'ENG', confederation: 'UEFA' },
        { id: 'bol', name: 'Bolivia', flag: '🇧🇴', code: 'BOL', confederation: 'CONMEBOL' },
        { id: 'syr', name: 'Syria', flag: '🇸🇾', code: 'SYR', confederation: 'AFC' },
        { id: 'mor', name: 'Mauritania', flag: '🇲🇷', code: 'MTN', confederation: 'CAF' },
      ]
    },
    {
      id: 'J', name: { vi: 'Bảng J', en: 'Group J' },
      teams: [
        { id: 'ned', name: 'Netherlands', flag: '🇳🇱', code: 'NED', confederation: 'UEFA' },
        { id: 'pru', name: 'Peru', flag: '🇵🇪', code: 'PER', confederation: 'CONMEBOL' },
        { id: 'chn', name: 'China PR', flag: '🇨🇳', code: 'CHN', confederation: 'AFC' },
        { id: 'nig', name: 'Nigeria', flag: '🇳🇬', code: 'NGA', confederation: 'CAF' },
      ]
    },
    {
      id: 'K', name: { vi: 'Bảng K', en: 'Group K' },
      teams: [
        { id: 'bel', name: 'Belgium', flag: '🇧🇪', code: 'BEL', confederation: 'UEFA' },
        { id: 'ven', name: 'Venezuela', flag: '🇻🇪', code: 'VEN', confederation: 'CONMEBOL' },
        { id: 'aus', name: 'Australia', flag: '🇦🇺', code: 'AUS', confederation: 'AFC' },
        { id: 'mwi', name: 'Malawi', flag: '🇲🇼', code: 'MWI', confederation: 'CAF' },
      ]
    },
    {
      id: 'L', name: { vi: 'Bảng L', en: 'Group L' },
      teams: [
        { id: 'por2', name: 'Portugal', flag: '🇵🇹', code: 'POR', confederation: 'UEFA' },
        { id: 'crc', name: 'Costa Rica', flag: '🇨🇷', code: 'CRC', confederation: 'CONCACAF' },
        { id: 'kor', name: 'Korea Republic', flag: '🇰🇷', code: 'KOR', confederation: 'AFC' },
        { id: 'sln', name: 'Sierra Leone', flag: '🇸🇱', code: 'SLE', confederation: 'CAF' },
      ]
    },
  ],

  venues: [
    { id: 'met', city: 'New York/New Jersey', stadium: 'MetLife Stadium', country: 'USA', capacity: 82500, lat: 40.8128, lon: -74.0742 },
    { id: 'dal', city: 'Dallas', stadium: 'AT&T Stadium', country: 'USA', capacity: 80000, lat: 32.7480, lon: -97.0929 },
    { id: 'la', city: 'Los Angeles', stadium: 'SoFi Stadium', country: 'USA', capacity: 70000, lat: 33.9534, lon: -118.3392 },
    { id: 'sf', city: 'San Francisco Bay Area', stadium: "Levi's Stadium", country: 'USA', capacity: 68500, lat: 37.4033, lon: -121.9694 },
    { id: 'sea', city: 'Seattle', stadium: 'Lumen Field', country: 'USA', capacity: 69000, lat: 47.5952, lon: -122.3316 },
    { id: 'bos', city: 'Boston', stadium: 'Gillette Stadium', country: 'USA', capacity: 65000, lat: 42.0909, lon: -71.2643 },
    { id: 'mia', city: 'Miami', stadium: 'Hard Rock Stadium', country: 'USA', capacity: 65326, lat: 25.9580, lon: -80.2389 },
    { id: 'atl', city: 'Atlanta', stadium: 'Mercedes-Benz Stadium', country: 'USA', capacity: 71000, lat: 33.7554, lon: -84.4009 },
    { id: 'hou', city: 'Houston', stadium: 'NRG Stadium', country: 'USA', capacity: 72220, lat: 29.6847, lon: -95.4107 },
    { id: 'phi', city: 'Philadelphia', stadium: 'Lincoln Financial Field', country: 'USA', capacity: 67594, lat: 39.9008, lon: -75.1675 },
    { id: 'kca', city: 'Kansas City', stadium: 'Arrowhead Stadium', country: 'USA', capacity: 76416, lat: 39.0489, lon: -94.4839 },
    { id: 'van', city: 'Vancouver', stadium: 'BC Place', country: 'CAN', capacity: 54500, lat: 49.2768, lon: -123.1118 },
    { id: 'tor', city: 'Toronto', stadium: 'BMO Field', country: 'CAN', capacity: 30000, lat: 43.6333, lon: -79.4180 },
    { id: 'mtl', city: 'Guadalajara', stadium: 'Estadio Akron', country: 'MEX', capacity: 49850, lat: 20.6869, lon: -103.4069 },
    { id: 'mty', city: 'Monterrey', stadium: 'Estadio BBVA', country: 'MEX', capacity: 53500, lat: 25.6693, lon: -100.2424 },
    { id: 'mex', city: 'Mexico City', stadium: 'Estadio Azteca', country: 'MEX', capacity: 87523, lat: 19.3028, lon: -99.1500 },
  ],

  // Group stage matches - all 48 matches (12 groups × 4 teams = 3 matches per group × 3 rounds)
  matches: [
    // Group A
    { id: 'A1', group: 'A', round: 1, date: '2026-06-11', time: '19:00', venue: 'met', home: 'usa', away: 'bih', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'A2', group: 'A', round: 1, date: '2026-06-12', time: '16:00', venue: 'dal', home: 'pan', away: 'sao', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'A3', group: 'A', round: 2, date: '2026-06-16', time: '19:00', venue: 'la', home: 'usa', away: 'pan', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'A4', group: 'A', round: 2, date: '2026-06-16', time: '16:00', venue: 'sf', home: 'bih', away: 'sao', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'A5', group: 'A', round: 3, date: '2026-06-20', time: '19:00', venue: 'sea', home: 'usa', away: 'sao', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'A6', group: 'A', round: 3, date: '2026-06-20', time: '19:00', venue: 'bos', home: 'bih', away: 'pan', homeScore: null, awayScore: null, status: 'scheduled' },
    // Group B
    { id: 'B1', group: 'B', round: 1, date: '2026-06-12', time: '19:00', venue: 'mia', home: 'arg', away: 'chl', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'B2', group: 'B', round: 1, date: '2026-06-13', time: '16:00', venue: 'atl', home: 'alb', away: 'lby', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'B3', group: 'B', round: 2, date: '2026-06-17', time: '19:00', venue: 'hou', home: 'arg', away: 'alb', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'B4', group: 'B', round: 2, date: '2026-06-17', time: '16:00', venue: 'phi', home: 'chl', away: 'lby', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'B5', group: 'B', round: 3, date: '2026-06-21', time: '19:00', venue: 'kca', home: 'arg', away: 'lby', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'B6', group: 'B', round: 3, date: '2026-06-21', time: '19:00', venue: 'van', home: 'chl', away: 'alb', homeScore: null, awayScore: null, status: 'scheduled' },
    // Group C
    { id: 'C1', group: 'C', round: 1, date: '2026-06-13', time: '19:00', venue: 'tor', home: 'mex', away: 'can', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'C2', group: 'C', round: 1, date: '2026-06-14', time: '16:00', venue: 'mtl', home: 'ukr', away: 'nzl', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'C3', group: 'C', round: 2, date: '2026-06-18', time: '19:00', venue: 'mty', home: 'mex', away: 'ukr', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'C4', group: 'C', round: 2, date: '2026-06-18', time: '16:00', venue: 'mex', home: 'can', away: 'nzl', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'C5', group: 'C', round: 3, date: '2026-06-22', time: '19:00', venue: 'met', home: 'mex', away: 'nzl', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'C6', group: 'C', round: 3, date: '2026-06-22', time: '19:00', venue: 'dal', home: 'can', away: 'ukr', homeScore: null, awayScore: null, status: 'scheduled' },
    // Group D
    { id: 'D1', group: 'D', round: 1, date: '2026-06-14', time: '19:00', venue: 'la', home: 'bra', away: 'uru', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'D2', group: 'D', round: 1, date: '2026-06-15', time: '16:00', venue: 'sf', home: 'nor', away: 'kaz', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'D3', group: 'D', round: 2, date: '2026-06-19', time: '19:00', venue: 'sea', home: 'bra', away: 'nor', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'D4', group: 'D', round: 2, date: '2026-06-19', time: '16:00', venue: 'bos', home: 'uru', away: 'kaz', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'D5', group: 'D', round: 3, date: '2026-06-23', time: '19:00', venue: 'mia', home: 'bra', away: 'kaz', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'D6', group: 'D', round: 3, date: '2026-06-23', time: '19:00', venue: 'atl', home: 'uru', away: 'nor', homeScore: null, awayScore: null, status: 'scheduled' },
    // Group E
    { id: 'E1', group: 'E', round: 1, date: '2026-06-15', time: '19:00', venue: 'hou', home: 'ger', away: 'jpn', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'E2', group: 'E', round: 1, date: '2026-06-15', time: '13:00', venue: 'phi', home: 'phi', away: 'civ', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'E3', group: 'E', round: 2, date: '2026-06-20', time: '19:00', venue: 'kca', home: 'ger', away: 'phi', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'E4', group: 'E', round: 2, date: '2026-06-20', time: '16:00', venue: 'van', home: 'jpn', away: 'civ', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'E5', group: 'E', round: 3, date: '2026-06-24', time: '19:00', venue: 'tor', home: 'ger', away: 'civ', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'E6', group: 'E', round: 3, date: '2026-06-24', time: '19:00', venue: 'mtl', home: 'jpn', away: 'phi', homeScore: null, awayScore: null, status: 'scheduled' },
    // Group F
    { id: 'F1', group: 'F', round: 1, date: '2026-06-16', time: '19:00', venue: 'mty', home: 'esp', away: 'col', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'F2', group: 'F', round: 1, date: '2026-06-16', time: '13:00', venue: 'mex', home: 'mar', away: 'uzb', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'F3', group: 'F', round: 2, date: '2026-06-21', time: '19:00', venue: 'met', home: 'esp', away: 'mar', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'F4', group: 'F', round: 2, date: '2026-06-21', time: '16:00', venue: 'dal', home: 'col', away: 'uzb', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'F5', group: 'F', round: 3, date: '2026-06-25', time: '19:00', venue: 'la', home: 'esp', away: 'uzb', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'F6', group: 'F', round: 3, date: '2026-06-25', time: '19:00', venue: 'sf', home: 'col', away: 'mar', homeScore: null, awayScore: null, status: 'scheduled' },
    // Group G
    { id: 'G1', group: 'G', round: 1, date: '2026-06-17', time: '19:00', venue: 'sea', home: 'por', away: 'ecu', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'G2', group: 'G', round: 1, date: '2026-06-17', time: '13:00', venue: 'bos', home: 'irq', away: 'gnb', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'G3', group: 'G', round: 2, date: '2026-06-22', time: '19:00', venue: 'mia', home: 'por', away: 'irq', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'G4', group: 'G', round: 2, date: '2026-06-22', time: '16:00', venue: 'atl', home: 'ecu', away: 'gnb', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'G5', group: 'G', round: 3, date: '2026-06-26', time: '19:00', venue: 'hou', home: 'por', away: 'gnb', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'G6', group: 'G', round: 3, date: '2026-06-26', time: '19:00', venue: 'phi', home: 'ecu', away: 'irq', homeScore: null, awayScore: null, status: 'scheduled' },
    // Group H
    { id: 'H1', group: 'H', round: 1, date: '2026-06-18', time: '19:00', venue: 'kca', home: 'fra', away: 'par', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'H2', group: 'H', round: 1, date: '2026-06-18', time: '13:00', venue: 'van', home: 'ksa', away: 'tun', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'H3', group: 'H', round: 2, date: '2026-06-23', time: '19:00', venue: 'tor', home: 'fra', away: 'ksa', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'H4', group: 'H', round: 2, date: '2026-06-23', time: '16:00', venue: 'mtl', home: 'par', away: 'tun', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'H5', group: 'H', round: 3, date: '2026-06-27', time: '19:00', venue: 'mty', home: 'fra', away: 'tun', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'H6', group: 'H', round: 3, date: '2026-06-27', time: '19:00', venue: 'mex', home: 'par', away: 'ksa', homeScore: null, awayScore: null, status: 'scheduled' },
    // Group I
    { id: 'I1', group: 'I', round: 1, date: '2026-06-19', time: '19:00', venue: 'met', home: 'eng', away: 'bol', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'I2', group: 'I', round: 1, date: '2026-06-19', time: '13:00', venue: 'dal', home: 'syr', away: 'mor', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'I3', group: 'I', round: 2, date: '2026-06-24', time: '19:00', venue: 'la', home: 'eng', away: 'syr', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'I4', group: 'I', round: 2, date: '2026-06-24', time: '16:00', venue: 'sf', home: 'bol', away: 'mor', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'I5', group: 'I', round: 3, date: '2026-06-28', time: '19:00', venue: 'sea', home: 'eng', away: 'mor', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'I6', group: 'I', round: 3, date: '2026-06-28', time: '19:00', venue: 'bos', home: 'bol', away: 'syr', homeScore: null, awayScore: null, status: 'scheduled' },
    // Group J
    { id: 'J1', group: 'J', round: 1, date: '2026-06-20', time: '19:00', venue: 'mia', home: 'ned', away: 'pru', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'J2', group: 'J', round: 1, date: '2026-06-20', time: '13:00', venue: 'atl', home: 'chn', away: 'nig', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'J3', group: 'J', round: 2, date: '2026-06-25', time: '19:00', venue: 'hou', home: 'ned', away: 'chn', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'J4', group: 'J', round: 2, date: '2026-06-25', time: '16:00', venue: 'phi', home: 'pru', away: 'nig', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'J5', group: 'J', round: 3, date: '2026-06-29', time: '19:00', venue: 'kca', home: 'ned', away: 'nig', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'J6', group: 'J', round: 3, date: '2026-06-29', time: '19:00', venue: 'van', home: 'pru', away: 'chn', homeScore: null, awayScore: null, status: 'scheduled' },
    // Group K
    { id: 'K1', group: 'K', round: 1, date: '2026-06-21', time: '19:00', venue: 'tor', home: 'bel', away: 'ven', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'K2', group: 'K', round: 1, date: '2026-06-21', time: '13:00', venue: 'mtl', home: 'aus', away: 'mwi', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'K3', group: 'K', round: 2, date: '2026-06-26', time: '19:00', venue: 'mty', home: 'bel', away: 'aus', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'K4', group: 'K', round: 2, date: '2026-06-26', time: '16:00', venue: 'mex', home: 'ven', away: 'mwi', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'K5', group: 'K', round: 3, date: '2026-06-30', time: '19:00', venue: 'met', home: 'bel', away: 'mwi', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'K6', group: 'K', round: 3, date: '2026-06-30', time: '19:00', venue: 'dal', home: 'ven', away: 'aus', homeScore: null, awayScore: null, status: 'scheduled' },
    // Group L
    { id: 'L1', group: 'L', round: 1, date: '2026-06-22', time: '19:00', venue: 'la', home: 'por2', away: 'crc', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'L2', group: 'L', round: 1, date: '2026-06-22', time: '13:00', venue: 'sf', home: 'kor', away: 'sln', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'L3', group: 'L', round: 2, date: '2026-06-27', time: '19:00', venue: 'sea', home: 'por2', away: 'kor', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'L4', group: 'L', round: 2, date: '2026-06-27', time: '16:00', venue: 'bos', home: 'crc', away: 'sln', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'L5', group: 'L', round: 3, date: '2026-07-01', time: '19:00', venue: 'mia', home: 'por2', away: 'sln', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'L6', group: 'L', round: 3, date: '2026-07-01', time: '19:00', venue: 'atl', home: 'crc', away: 'kor', homeScore: null, awayScore: null, status: 'scheduled' },

    // Round of 32 (simplified placeholders)
    { id: 'R32_1', group: null, round: 'r32', date: '2026-07-04', time: '19:00', venue: 'met', home: '1A', away: '3E/F/G', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R32_2', group: null, round: 'r32', date: '2026-07-04', time: '15:00', venue: 'dal', home: '1C', away: '3A/B/D', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R32_3', group: null, round: 'r32', date: '2026-07-05', time: '19:00', venue: 'la', home: '1B', away: '3G/H/L', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R32_4', group: null, round: 'r32', date: '2026-07-05', time: '15:00', venue: 'sf', home: '1D', away: '3C/E/I', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R32_5', group: null, round: 'r32', date: '2026-07-06', time: '19:00', venue: 'sea', home: '1E', away: '3B/F/K', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R32_6', group: null, round: 'r32', date: '2026-07-06', time: '15:00', venue: 'bos', home: '1F', away: '3A/J/L', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R32_7', group: null, round: 'r32', date: '2026-07-07', time: '19:00', venue: 'mia', home: '1G', away: '3D/H/I', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R32_8', group: null, round: 'r32', date: '2026-07-07', time: '15:00', venue: 'atl', home: '1H', away: '2E', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R32_9', group: null, round: 'r32', date: '2026-07-08', time: '19:00', venue: 'hou', home: '2A', away: '2B', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R32_10', group: null, round: 'r32', date: '2026-07-08', time: '15:00', venue: 'phi', home: '1I', away: '2F', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R32_11', group: null, round: 'r32', date: '2026-07-09', time: '19:00', venue: 'kca', home: '2C', away: '2D', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R32_12', group: null, round: 'r32', date: '2026-07-09', time: '15:00', venue: 'van', home: '1J', away: '2G', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R32_13', group: null, round: 'r32', date: '2026-07-10', time: '19:00', venue: 'tor', home: '2H', away: '2I', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R32_14', group: null, round: 'r32', date: '2026-07-10', time: '15:00', venue: 'mtl', home: '1K', away: '2J', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R32_15', group: null, round: 'r32', date: '2026-07-11', time: '19:00', venue: 'mty', home: '2K', away: '2L', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R32_16', group: null, round: 'r32', date: '2026-07-11', time: '15:00', venue: 'mex', home: '1L', away: '1..', homeScore: null, awayScore: null, status: 'scheduled' },

    // Round of 16
    { id: 'R16_1', group: null, round: 'r16', date: '2026-07-14', time: '19:00', venue: 'met', home: 'W R32-1', away: 'W R32-2', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R16_2', group: null, round: 'r16', date: '2026-07-14', time: '15:00', venue: 'dal', home: 'W R32-3', away: 'W R32-4', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R16_3', group: null, round: 'r16', date: '2026-07-15', time: '19:00', venue: 'la', home: 'W R32-5', away: 'W R32-6', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R16_4', group: null, round: 'r16', date: '2026-07-15', time: '15:00', venue: 'sf', home: 'W R32-7', away: 'W R32-8', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R16_5', group: null, round: 'r16', date: '2026-07-16', time: '19:00', venue: 'sea', home: 'W R32-9', away: 'W R32-10', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R16_6', group: null, round: 'r16', date: '2026-07-16', time: '15:00', venue: 'bos', home: 'W R32-11', away: 'W R32-12', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R16_7', group: null, round: 'r16', date: '2026-07-17', time: '19:00', venue: 'mia', home: 'W R32-13', away: 'W R32-14', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'R16_8', group: null, round: 'r16', date: '2026-07-17', time: '15:00', venue: 'atl', home: 'W R32-15', away: 'W R32-16', homeScore: null, awayScore: null, status: 'scheduled' },

    // Quarter Finals
    { id: 'QF_1', group: null, round: 'qf', date: '2026-07-21', time: '19:00', venue: 'met', home: 'W R16-1', away: 'W R16-2', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'QF_2', group: null, round: 'qf', date: '2026-07-21', time: '15:00', venue: 'dal', home: 'W R16-3', away: 'W R16-4', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'QF_3', group: null, round: 'qf', date: '2026-07-22', time: '19:00', venue: 'la', home: 'W R16-5', away: 'W R16-6', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'QF_4', group: null, round: 'qf', date: '2026-07-22', time: '15:00', venue: 'sf', home: 'W R16-7', away: 'W R16-8', homeScore: null, awayScore: null, status: 'scheduled' },

    // Semi Finals
    { id: 'SF_1', group: null, round: 'sf', date: '2026-07-26', time: '19:00', venue: 'met', home: 'W QF-1', away: 'W QF-2', homeScore: null, awayScore: null, status: 'scheduled' },
    { id: 'SF_2', group: null, round: 'sf', date: '2026-07-27', time: '19:00', venue: 'dal', home: 'W QF-3', away: 'W QF-4', homeScore: null, awayScore: null, status: 'scheduled' },

    // 3rd Place
    { id: '3RD', group: null, round: '3rd', date: '2026-07-30', time: '19:00', venue: 'mia', home: 'L SF-1', away: 'L SF-2', homeScore: null, awayScore: null, status: 'scheduled' },

    // Final
    { id: 'FINAL', group: null, round: 'final', date: '2026-08-02', time: '19:00', venue: 'met', home: 'W SF-1', away: 'W SF-2', homeScore: null, awayScore: null, status: 'scheduled' },
  ]
};

// Helper functions
function getTeamById(id) {
  for (const g of WC2026.groups) {
    const t = g.teams.find(t => t.id === id);
    if (t) return t;
  }
  return null;
}

function getVenueById(id) {
  return WC2026.venues.find(v => v.id === id) || null;
}

function getGroupStandings(groupId) {
  const group = WC2026.groups.find(g => g.id === groupId);
  if (!group) return [];
  
  const standings = group.teams.map(team => ({
    ...team, MP: 0, W: 0, D: 0, L: 0, GF: 0, GA: 0, GD: 0, Pts: 0
  }));
  
  const groupMatches = WC2026.matches.filter(m => m.group === groupId && m.homeScore !== null);
  
  for (const match of groupMatches) {
    const home = standings.find(s => s.id === match.home);
    const away = standings.find(s => s.id === match.away);
    if (!home || !away) continue;
    
    home.MP++; away.MP++;
    home.GF += match.homeScore; home.GA += match.awayScore;
    away.GF += match.awayScore; away.GA += match.homeScore;
    home.GD = home.GF - home.GA;
    away.GD = away.GF - away.GA;
    
    if (match.homeScore > match.awayScore) { home.W++; home.Pts += 3; away.L++; }
    else if (match.homeScore < match.awayScore) { away.W++; away.Pts += 3; home.L++; }
    else { home.D++; home.Pts++; away.D++; away.Pts++; }
  }
  
  return standings.sort((a, b) => b.Pts - a.Pts || b.GD - a.GD || b.GF - a.GF);
}

if (typeof module !== 'undefined') module.exports = { WC2026, getTeamById, getVenueById, getGroupStandings };
