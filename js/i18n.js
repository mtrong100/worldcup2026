const TRANSLATIONS = {
  vi: {
    appName: 'World Cup 2026',
    appDesc: 'Lịch Thi Đấu FIFA World Cup 2026',
    nav: {
      schedule: 'Lịch Thi Đấu',
      groups: 'Bảng Đấu',
      teams: 'Đội Tuyển',
      venues: 'Sân Vận Động',
    },
    tabs: {
      all: 'Tất Cả',
      group: 'Vòng Bảng',
      r32: 'Vòng 1/16',
      r16: 'Vòng 1/8',
      qf: 'Tứ Kết',
      sf: 'Bán Kết',
      final: 'Chung Kết',
    },
    match: {
      vs: 'vs',
      scheduled: 'Chưa Diễn Ra',
      live: 'Trực Tiếp',
      finished: 'Kết Thúc',
      group: 'Bảng',
      round: 'Lượt',
      venue: 'Sân',
      date: 'Ngày',
      time: 'Giờ',
      noMatches: 'Không có trận đấu nào',
    },
    standings: {
      team: 'Đội',
      mp: 'Trận',
      w: 'Thắng',
      d: 'Hòa',
      l: 'Thua',
      gf: 'BT',
      ga: 'BB',
      gd: '+/-',
      pts: 'Điểm',
    },
    teams: {
      title: 'Các Đội Tuyển',
      confederation: 'Liên Đoàn',
      group: 'Bảng',
    },
    venues: {
      title: 'Sân Vận Động',
      capacity: 'Sức chứa',
      country: 'Quốc gia',
    },
    theme: {
      light: 'Sáng',
      dark: 'Tối',
      system: 'Hệ thống',
    },
    lang: {
      vi: 'Tiếng Việt',
      en: 'English',
    },
    footer: {
      author: 'Tác giả',
      ai: 'AI hỗ trợ',
      data: 'Dữ liệu từ FIFA World Cup 2026',
    },
    hero: {
      title: 'FIFA World Cup',
      year: '2026',
      subtitle: 'Hoa Kỳ · Canada · Mexico',
      dates: '11 tháng 6 – 19 tháng 7, 2026',
      teams: '48 Đội Tuyển',
      matches: '104 Trận Đấu',
      venues: '16 Sân Vận Động',
    },
    filter: {
      allGroups: 'Tất Cả Bảng',
      allVenues: 'Tất Cả Sân',
      date: 'Chọn Ngày',
    },
    rounds: {
      '1': 'Lượt 1',
      '2': 'Lượt 2',
      '3': 'Lượt 3',
      r32: 'Vòng 1/16',
      r16: 'Vòng 1/8',
      qf: 'Tứ Kết',
      sf: 'Bán Kết',
      '3rd': 'Tranh Hạng 3',
      final: 'Chung Kết',
    },
  },
  en: {
    appName: 'World Cup 2026',
    appDesc: 'FIFA World Cup 2026 Schedule',
    nav: {
      schedule: 'Schedule',
      groups: 'Groups',
      teams: 'Teams',
      venues: 'Venues',
    },
    tabs: {
      all: 'All',
      group: 'Group Stage',
      r32: 'Round of 32',
      r16: 'Round of 16',
      qf: 'Quarter Finals',
      sf: 'Semi Finals',
      final: 'Final',
    },
    match: {
      vs: 'vs',
      scheduled: 'Scheduled',
      live: 'Live',
      finished: 'Finished',
      group: 'Group',
      round: 'Round',
      venue: 'Venue',
      date: 'Date',
      time: 'Time',
      noMatches: 'No matches found',
    },
    standings: {
      team: 'Team',
      mp: 'MP',
      w: 'W',
      d: 'D',
      l: 'L',
      gf: 'GF',
      ga: 'GA',
      gd: 'GD',
      pts: 'Pts',
    },
    teams: {
      title: 'Teams',
      confederation: 'Confederation',
      group: 'Group',
    },
    venues: {
      title: 'Venues',
      capacity: 'Capacity',
      country: 'Country',
    },
    theme: {
      light: 'Light',
      dark: 'Dark',
      system: 'System',
    },
    lang: {
      vi: 'Tiếng Việt',
      en: 'English',
    },
    footer: {
      author: 'Author',
      ai: 'AI Assistant',
      data: 'Data from FIFA World Cup 2026',
    },
    hero: {
      title: 'FIFA World Cup',
      year: '2026',
      subtitle: 'United States · Canada · Mexico',
      dates: 'June 11 – July 19, 2026',
      teams: '48 Teams',
      matches: '104 Matches',
      venues: '16 Venues',
    },
    filter: {
      allGroups: 'All Groups',
      allVenues: 'All Venues',
      date: 'Select Date',
    },
    rounds: {
      '1': 'Matchday 1',
      '2': 'Matchday 2',
      '3': 'Matchday 3',
      r32: 'Round of 32',
      r16: 'Round of 16',
      qf: 'Quarter Finals',
      sf: 'Semi Finals',
      '3rd': '3rd Place',
      final: 'Final',
    },
  },
};

class I18n {
  constructor() {
    this.lang = localStorage.getItem('wc2026-lang') || 'vi';
  }
  t(key) {
    const keys = key.split('.');
    let val = TRANSLATIONS[this.lang];
    for (const k of keys) { val = val?.[k]; }
    return val ?? key;
  }
  setLang(lang) {
    this.lang = lang;
    localStorage.setItem('wc2026-lang', lang);
    document.dispatchEvent(new CustomEvent('langchange'));
  }
}

const i18n = new I18n();
