const PARK_DATA = [
  {
    id: "neighborhood",
    name: "근린공원",
    desc: "생활권 주변에서 산책, 휴식, 가벼운 체력단련을 즐길 수 있는 공원",
    image: "./images/type_neighborhood.jpg",
    parks: [
      {
        id: "subong",
        name: "수봉공원",
        image: "./images/park_subong.jpg",
        address: "인천광역시 미추홀구 수봉안길 84",
        area: "294,812㎡",
        manager: "공원녹지과 공원관리팀",
        summary: "전망대와 산책로, 체력단련시설이 조성된 대표 근린공원",
        facilities: [
          {
            category: "운동시설",
            icon: "🏋️",
            step4Title: "운동기구 설명 페이지",
            items: [
              {
                name: "허리돌리기",
                image: "./images/item_waist.jpg",
                howToUse: [
                  "기구를 잡고 양손을 올립니다.",
                  "허리를 좌우로 부드럽게 돌립니다."
                ],
                cautions: [
                  "무리한 운동은 피하세요.",
                  "운동 전 스트레칭을 해주세요."
                ],
                manualInfo: "관리번호: SB-EX-01 / 월 1회 정기 안전점검"
              }
            ]
          },
          {
            category: "휴양시설",
            icon: "⛺",
            step4Title: "휴양시설 안내 페이지",
            items: [
              {
                name: "전망 파고라 쉼터",
                image: "./images/item_pergola.jpg",
                howToUse: ["산책 중 누구나 자유롭게 휴식할 수 있습니다."],
                cautions: ["시설 내 취사 및 흡연을 금지합니다."],
                manualInfo: "관리번호: SB-RS-01 / 구조물 점검 완료"
              }
            ]
          }
        ]
      },
      {
        id: "juin",
        name: "주인공원",
        image: "./images/park_juin.jpg",
        address: "인천광역시 미추홀구 주안동 일원",
        area: "68,420㎡",
        manager: "공원녹지과 공원관리팀",
        summary: "숲길 산책로와 생활체육 공간이 어우러진 근린공원",
        facilities: [
          {
            category: "운동시설",
            icon: "🏋️",
            step4Title: "운동기구 설명 페이지",
            items: [
              {
                name: "등허리지압기",
                image: "./images/item_backmassager.jpg",
                howToUse: ["지압 롤러에 등을 기대고 무릎을 가볍게 움직입니다."],
                cautions: ["과도한 압박을 피하고 스트레칭 후 이용하세요."],
                manualInfo: "관리번호: JI-EX-01 / 정기 안전점검 완료"
              }
            ]
          }
        ]
      },
      {
        id: "michuhol",
        name: "미추홀공원",
        image: "./images/park_michuhol.jpg",
        address: "인천광역시 연수구 해돋이로 일원",
        area: "132,500㎡",
        manager: "공원관리사업소",
        summary: "정자와 수변 산책로가 특징인 공원",
        facilities: [
          {
            category: "편익시설",
            icon: "🪑",
            step4Title: "편익시설 안내 페이지",
            items: [
              {
                name: "산책로 쉼터 벤치",
                image: "./images/item_bench.jpg",
                howToUse: ["산책로 구간별 쉼터 벤치를 이용해 주세요."],
                cautions: ["쓰레기는 되가져가 주시기 바랍니다."],
                manualInfo: "관리번호: MC-CV-01 / 상시 순찰 대상"
              }
            ]
          }
        ]
      },
      {
        id: "yongjeong",
        name: "용정공원",
        image: "./images/park_yongjeong.jpg",
        address: "인천광역시 미추홀구 용현동 일원",
        area: "45,100㎡",
        manager: "공원녹지과 공원관리팀",
        summary: "녹음과 순환 산책로를 갖춘 공원",
        facilities: [
          {
            category: "수목",
            icon: "🌳",
            step4Title: "수목 현황 안내",
            items: [
              {
                name: "순환 숲길 수목",
                image: "./images/item_trees.jpg",
                howToUse: ["산책로를 따라 다양한 수목을 관찰할 수 있습니다."],
                cautions: ["수목 훼손 및 병해충 방제 구역 출입에 유의하세요."],
                manualInfo: "관리번호: YJ-TR-01 / 수목 관리대장 등록"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "children",
    name: "어린이공원",
    desc: "어린이 놀이시설과 보호자 휴식 공간 중심의 공원",
    image: "./images/type_children.jpg",
    parks: [
      {
        id: "haebaragi",
        name: "해바라기어린이공원",
        image: "./images/park_children1.jpg",
        address: "인천광역시 미추홀구 숭의동 일원",
        area: "2,450㎡",
        manager: "공원녹지과 공원관리팀",
        summary: "어린이 놀이시설과 탄성포장 공간이 마련된 공원",
        facilities: [
          {
            category: "유희시설",
            icon: "🛝",
            step4Title: "유희시설 안내 페이지",
            items: [
              {
                name: "어린이 놀이마당",
                image: "./images/item_playmat.jpg",
                howToUse: ["보호자 동반 하에 안전하게 이용해 주세요."],
                cautions: ["바퀴 달린 놀이기구 이용 시 주변 안전에 유의하세요."],
                manualInfo: "관리번호: CH-PL-01 / 정기 안전검사 대상"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "sports",
    name: "체육공원",
    desc: "운동장 및 야외 체력단련 기구 중심의 체육 공간",
    image: "./images/type_sports.jpg",
    parks: [
      {
        id: "munhak",
        name: "생활체육공원",
        image: "./images/park_sports1.jpg",
        address: "인천광역시 미추홀구 문학동 일원",
        area: "89,000㎡",
        manager: "공원녹지과 체육시설관리팀",
        summary: "체력단련 기구와 운동 공간이 갖춰진 공원",
        facilities: [
          {
            category: "운동시설",
            icon: "🏋️",
            step4Title: "운동기구 설명 페이지",
            items: [
              {
                name: "상지근육풀기",
                image: "./images/item_pulley.jpg",
                howToUse: ["양손으로 손잡이를 잡고 어깨 가동 범위에 맞춰 움직입니다."],
                cautions: ["갑자기 손을 놓지 말고 천천히 조작하세요."],
                manualInfo: "관리번호: SP-EX-01 / 정기 안전점검 완료"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "culture",
    name: "문화공원",
    desc: "전통 조경과 문화 휴식 공간이 어우러진 공원",
    image: "./images/type_culture.jpg",
    parks: [
      {
        id: "hyanggyo",
        name: "전통문화공원",
        image: "./images/park_culture1.jpg",
        address: "인천광역시 미추홀구 관교동 일원",
        area: "34,200㎡",
        manager: "공원녹지과 공원관리팀",
        summary: "전통 쉼터와 산책 공간을 갖춘 문화공원",
        facilities: [
          {
            category: "휴양시설",
            icon: "⛺",
            step4Title: "문화·휴양시설 안내",
            items: [
              {
                name: "전통 정자 및 쉼터",
                image: "./images/item_stage.jpg",
                howToUse: ["개방형 휴식 공간으로 자유롭게 이용하실 수 있습니다."],
                cautions: ["화기 사용 및 시설물 훼손을 금지합니다."],
                manualInfo: "관리번호: CU-RS-01 / 정기 점검 완료"
              }
            ]
          }
        ]
      }
    ]
  }
];

// 지도그림(map.html)용 구역·핀 데이터 (x, y는 이미지 위 % 좌표)
const MAP_ZONES = [
  {
    id: "pin-subong",
    label: "수봉공원",
    x: 34,
    y: 38,
    summary: "전망대·운동시설·휴양시설 구역",
    typeId: "neighborhood",
    parkId: "subong",
    facIdx: 0
  },
  {
    id: "pin-juin",
    label: "주인공원",
    x: 56,
    y: 44,
    summary: "산책로·체력단련 기구 구역",
    typeId: "neighborhood",
    parkId: "juin",
    facIdx: 0
  },
  {
    id: "pin-michuhol",
    label: "미추홀공원",
    x: 28,
    y: 68,
    summary: "수변 산책로·편익시설 구역",
    typeId: "neighborhood",
    parkId: "michuhol",
    facIdx: 0
  },
  {
    id: "pin-yongjeong",
    label: "용정공원",
    x: 68,
    y: 66,
    summary: "순환 숲길·수목 관리 구역",
    typeId: "neighborhood",
    parkId: "yongjeong",
    facIdx: 0
  }
];

// 공지사항(notice.html) 데이터
const NOTICES = [
  {
    id: 1,
    category: "점검·정비",
    date: "2026-12-10",
    title: "주요 공원 야외 운동기구 정기 안전점검 안내",
    summary: "시민 안전을 위해 공원 내 운동기구 볼트 체결, 작동 상태 및 안내표지판 점검을 진행합니다.",
    content: "점검 기간 동안 일부 운동기구의 이용이 일시 제한될 수 있습니다. 점검 완료 후 안전 이상이 없는 기구부터 순차적으로 개방합니다."
  },
  {
    id: 2,
    category: "운영·안내",
    date: "2026-12-01",
    title: "동절기 공원 음수대 운영 중단 및 시설 이용 유의사항",
    summary: "한파로 인한 수도 배관 동파 방지를 위해 공원 내 음수대가 동절기 동안 중단됩니다.",
    content: "동절기(12월~2월)에는 공원 내 음수대 이용이 어렵사오니 산책 시 개인 음용수를 지참해 주시고, 결빙 구간 보행에 주의하시기 바랍니다."
  },
  {
    id: 3,
    category: "수목·환경",
    date: "2026-11-20",
    title: "공원 수목 월동 준비 및 낙엽 수거 안내",
    summary: "수목 보호를 위한 월동 작업과 산책로 낙엽 정비를 순차적으로 추진하고 있습니다.",
    content: "작업 구간 주변을 지나실 때는 현장 안내에 따라 안전거리를 유지해 주시기 바랍니다."
  }
];
