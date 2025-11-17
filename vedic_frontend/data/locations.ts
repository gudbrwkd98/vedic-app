export interface LocationData {
  name: string;
  latitude: number;
  longitude: number;
}

export const LOCATIONS: LocationData[] = [
  // 서울특별시
  { name: '서울', latitude: 37.5665, longitude: 126.9780 },

  // 경기도
  { name: '수원', latitude: 37.2636, longitude: 127.0286 },
  { name: '성남', latitude: 37.4201, longitude: 127.1262 },
  { name: '고양', latitude: 37.6584, longitude: 126.8320 },
  { name: '용인', latitude: 37.2411, longitude: 127.1776 },
  { name: '부천', latitude: 37.5034, longitude: 126.7660 },
  { name: '안산', latitude: 37.3219, longitude: 126.8309 },
  { name: '안양', latitude: 37.3943, longitude: 126.9568 },
  { name: '남양주', latitude: 37.6361, longitude: 127.2167 },
  { name: '화성', latitude: 37.1997, longitude: 126.8312 },
  { name: '평택', latitude: 36.9921, longitude: 127.1128 },
  { name: '의정부', latitude: 37.7382, longitude: 127.0338 },
  { name: '시흥', latitude: 37.3800, longitude: 126.8028 },
  { name: '파주', latitude: 37.7608, longitude: 126.7800 },
  { name: '김포', latitude: 37.6152, longitude: 126.7159 },
  { name: '광명', latitude: 37.4785, longitude: 126.8655 },
  { name: '광주(경기)', latitude: 37.4296, longitude: 127.2556 },
  { name: '군포', latitude: 37.3617, longitude: 126.9352 },
  { name: '하남', latitude: 37.5394, longitude: 127.2149 },
  { name: '오산', latitude: 37.1498, longitude: 127.0773 },
  { name: '양주', latitude: 37.7850, longitude: 127.0459 },
  { name: '이천', latitude: 37.2724, longitude: 127.4350 },

  // 인천광역시
  { name: '인천', latitude: 37.4563, longitude: 126.7052 },

  // 부산광역시
  { name: '부산', latitude: 35.1796, longitude: 129.0756 },

  // 대구광역시
  { name: '대구', latitude: 35.8714, longitude: 128.6014 },

  // 대전광역시
  { name: '대전', latitude: 36.3504, longitude: 127.3845 },

  // 광주광역시
  { name: '광주', latitude: 35.1595, longitude: 126.8526 },

  // 울산광역시
  { name: '울산', latitude: 35.5384, longitude: 129.3114 },

  // 세종특별자치시
  { name: '세종', latitude: 36.4800, longitude: 127.2890 },

  // 강원도
  { name: '춘천', latitude: 37.8813, longitude: 127.7298 },
  { name: '원주', latitude: 37.3422, longitude: 127.9202 },
  { name: '강릉', latitude: 37.7519, longitude: 128.8761 },
  { name: '동해', latitude: 37.5247, longitude: 129.1143 },
  { name: '속초', latitude: 38.2070, longitude: 128.5918 },

  // 충청북도
  { name: '청주', latitude: 36.6424, longitude: 127.4890 },
  { name: '충주', latitude: 36.9910, longitude: 127.9260 },
  { name: '제천', latitude: 37.1326, longitude: 128.1910 },

  // 충청남도
  { name: '천안', latitude: 36.8151, longitude: 127.1139 },
  { name: '공주', latitude: 36.4465, longitude: 127.1194 },
  { name: '보령', latitude: 36.3334, longitude: 126.6127 },
  { name: '아산', latitude: 36.7898, longitude: 127.0017 },
  { name: '서산', latitude: 36.7847, longitude: 126.4504 },
  { name: '논산', latitude: 36.1874, longitude: 127.0989 },

  // 전라북도
  { name: '전주', latitude: 35.8242, longitude: 127.1479 },
  { name: '군산', latitude: 35.9675, longitude: 126.7366 },
  { name: '익산', latitude: 35.9483, longitude: 126.9575 },
  { name: '정읍', latitude: 35.5699, longitude: 126.8560 },
  { name: '남원', latitude: 35.4164, longitude: 127.3903 },

  // 전라남도
  { name: '목포', latitude: 34.8118, longitude: 126.3922 },
  { name: '여수', latitude: 34.7604, longitude: 127.6622 },
  { name: '순천', latitude: 34.9506, longitude: 127.4872 },
  { name: '나주', latitude: 35.0160, longitude: 126.7107 },
  { name: '광양', latitude: 34.9407, longitude: 127.6956 },

  // 경상북도
  { name: '포항', latitude: 36.0190, longitude: 129.3435 },
  { name: '경주', latitude: 35.8562, longitude: 129.2247 },
  { name: '김천', latitude: 36.1399, longitude: 128.1137 },
  { name: '안동', latitude: 36.5684, longitude: 128.7294 },
  { name: '구미', latitude: 36.1195, longitude: 128.3445 },
  { name: '영주', latitude: 36.8056, longitude: 128.6239 },
  { name: '경산', latitude: 35.8250, longitude: 128.7414 },

  // 경상남도
  { name: '창원', latitude: 35.2280, longitude: 128.6811 },
  { name: '진주', latitude: 35.1800, longitude: 128.1076 },
  { name: '통영', latitude: 34.8544, longitude: 128.4331 },
  { name: '사천', latitude: 35.0036, longitude: 128.0642 },
  { name: '김해', latitude: 35.2285, longitude: 128.8894 },
  { name: '밀양', latitude: 35.5034, longitude: 128.7465 },
  { name: '거제', latitude: 34.8806, longitude: 128.6211 },
  { name: '양산', latitude: 35.3350, longitude: 129.0374 },

  // 제주특별자치도
  { name: '제주', latitude: 33.4996, longitude: 126.5312 },
  { name: '서귀포', latitude: 33.2541, longitude: 126.5601 },
];
