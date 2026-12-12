window.ESENDAR_DATA = (() => {
  const WORLD_W = 24000;
  const WORLD_H = 20000;
  const GATE_X = 680;
  const GATE_Y = WORLD_H / 2;
  const GATE_LANES = [
    { id: "north", name: "북문", y: 3400 },
    { id: "center", name: "정문", y: 10000 },
    { id: "south", name: "남문", y: 16600 }
  ];
  const MANA_WELL = { x: 430, y: GATE_Y - 220, r: 78 };
  const HEAL_SANCTUARY = { x: 430, y: GATE_Y + 220, r: 78 };

  const HERO_DEFS = {
    irpen: {
      id: "irpen",
      name: "이르펜",
      spriteKey: "hero_irpen",
      role: "트인 존재",
      desc: "귀신굴에서 10년과도 같은 괴로운 보름을 보내고 강제로 트여버린 소년입니다. 에르나의 아버지를 따르던 하인으로, 주인의 몰락 이후에도 눈이 멀어버린 에르나를 보호하고 있습니다. 그녀가 어떤 존재인지 모른 채.",
      color: "#a855f7",
      hp: 360, maxShield: 180, mp: 65, speed: 245, atk: 36, range: 58, atkCd: 0.36,
      passive: { name: "겹쳐진 존재", desc: "이르펜의 검은 영혼을 벨 수 있습니다. (평타 및 검격·연속 베기 적중 시 랜덤 영혼베기 추가 피해)" },
      skills: [
        { key: "Q", tag: "연계", name: "검격", cost: 8, cd: 1.8, desc: "1타 검격 → 2타 연속 베기(랜덤하게 영혼베기로 추가 피해). 5초간 평타 2연격." },
        { key: "W", tag: "방어", name: "모진 육체", cost: 20, cd: 7, desc: "고유 쉴드가 절반(50%) 미만일 때만 사용 가능. 쉴드를 절반 수치까지 충전합니다." },
        { key: "E", tag: "버프", name: "고통의 검격", cost: 28, cd: 16, desc: "10초간 평타·Q 적중 시 상대 마나를 고갈시킵니다. 유지 중 Q 시전 시 '증오의 검격(플레이그)' + '복수귀(체력 10% 미만 시 1초마다 5% 고정)' 부여." },
        { key: "R", tag: "각성", name: "금성 강림", cost: 40, cd: 180, desc: "체력 10% 미만일 때만 사용 가능 (쿨타임 3분). 15초간 회복 불가·패시브 '작열하는 검강'·5초 '금빛 수호(쉴드 풀차징)' 적용. 15명 처치 시 금성 변신." }
      ]
    },
    siyan: {
      id: "siyan",
      name: "시얀",
      spriteKey: "hero_siyan",
      role: "바람의 아이",
      desc: "가이헤른의 너른 평야를 방랑하며 정처없이 떠돌았던 소년의 도착지 없는 발걸음은, 그를 전장의 핏기가 가시지 않은 팔시온으로 이끌었습니다.",
      color: "#38bdf8",
      hp: 220, mp: 60, speed: 295, atk: 12, range: 155, atkCd: 0.54,
      passive: { name: "통나무 바꿔치기", desc: "체력 5% 이하 피격 시 60% 확률로 통나무 바꿔치기를 발동해 위기를 회피합니다 (쿨타임 22초)." },
      skills: [
        { key: "Q", tag: "연계", name: "비수 투척", cost: 6, cd: 1.9, desc: "비수 투척×2 → 바람의 칼날 → 비수 투척×2 → 난도질 폭풍 6단 연계 (난무 중 보스 2배)." },
        { key: "W", tag: "버프", name: "바람 걸음", cost: 0, cd: 6, desc: "둔화 해제, 보호막 90 및 이동 속도 증가." },
        { key: "E", tag: "광역", name: "사슬낫 썰기", cost: 8, cd: 6.5, desc: "1타 사슬낫 썰기 → 2타 사슬 교차 → 3타 사슬 난무 (타당 8 MP)." },
        { key: "R", tag: "이동", name: "도약 딛기", cost: 4, cd: 3.2, desc: "전방 순간 이동 및 짧은 무적·스킬 연계." }
      ]
    },
    erna: {
      id: "erna",
      name: "에르나",
      spriteKey: "hero_erna",
      role: "신의 그릇",
      desc: "열병으로 빛을 잃은 소녀입니다. 귀족인 아버지의 정적의 추격을 피해 도망치다 마침내 팔시온 치하 마을 데보리에 도착했습니다.",
      color: "#facc15",
      hp: 140, maxShield: 140, mp: 72, speed: 165, atk: 2, range: 265, atkCd: 0.82,
      passive: { name: "운명: 길잡이", desc: "7x7 박스 안에 적 존재 시 3~5초마다 마나 10을 채워주는 파란 가스가 소환됩니다. 3초 내 밟지 못하거나 밟으면 별가루로 부서집니다." },
      skills: [
        { key: "Q", tag: "토글/연계", name: "별의 광채", cost: 0, cd: 0.6, desc: "ON/OFF 토글(3초 자동 공격·마나재생 정지). [E] 별의 인도 연계 중 발동 시 마나 35를 소모해 '스타-더스트' 시전." },
        { key: "W", tag: "버프", name: "별의 기도", cost: 0, cd: 20, desc: "마나 소모 없음, 쿨타임 20초. 주변 캐릭터 마나 30 회복 및 쉴드 충전 (이르펜은 거리 무관하게 회복)." },
        { key: "E", tag: "연계", name: "별의 인도", cost: 35, cd: 20, desc: "마나 35. 1초 후 7x7 영역 적에게 회피 불가 별빛 화살 타격 (단계당 3.5초 대기). 연계: [E→Q] 스타-더스트 / [E→E→E] 별빛 활시위. 연계 후 쿨타임 20초." },
        { key: "R", tag: "각성", name: "강림", cost: 0, cd: 180, desc: "체력 5% 이하일 때 발동 가능(마나 소모 없음, 쿨 3분). 아비터 강림(체력/마나 무한·랜덤 난사·3~5초 적 끌어당김) + 강림 중 별빛 활시위 사용 시 흰사슴착란효과 발동." }
      ]
    },
    kaizan: {
      id: "kaizan",
      name: "카이잔",
      spriteKey: "hero_kaizan",
      role: "버서커",
      desc: "이 미치광이는 피에 굶주려 제발로 전장을 찾아왔습니다.",
      color: "#ef4444",
      hp: 440, mp: 60, speed: 255, atk: 24, range: 58, atkCd: 0.36,
      passive: { name: "전장의 냄새", desc: "주변 아군·적군·중립이 쓰러질수록 투지가 쌓여(최대 9중첩) 받는 피해가 중첩당 4%(최대 36%) 감소합니다." },
      skills: [
        { key: "Q", tag: "단일", name: "베기·헤집기", cost: 12, cd: 2.5, desc: "가장 가까운 적 1기 타격 및 잃은 체력 비례 회복." },
        { key: "W", tag: "버프", name: "피의 굶주림", cost: 14, cd: 8.5, desc: "5초간 공속·이속 증가 및 기본 공격 피흡 활성화." },
        { key: "E", tag: "광역", name: "끝없는 갈증", cost: 20, cd: 7.5, desc: "주변 적 타격 및 적중 수 비례 체력 회복(최대 80)." },
        { key: "R", tag: "광역", name: "사무치는 광기", cost: 32, cd: 24, desc: "7초간 광폭화(공속·이속·피흡 증가) 및 주변 대참격." }
      ]
    },
    rellin: {
      id: "rellin",
      name: "렐린",
      spriteKey: "hero_rellin",
      role: "네크로멘서",
      desc: "골방에서 모든 연구를 끝낸 그는 이제 '실습'을 앞두고 있습니다.",
      color: "#9333ea",
      hp: 240, mp: 95, speed: 215, atk: 4, range: 235, atkCd: 0.85,
      passive: { name: "드레인", desc: "기본 마나 재생이 느린 대신, 주변에서 적이 쓰러질 때마다 생명력을 흡수해 마나(+3)를 회복합니다." },
      skills: [
        { key: "Q", tag: "소환", name: "영겁의 족쇄", cost: 8, cd: 3.0, desc: "10초 내 주변에서 죽은 병사(10% 체력)·영웅(부활 시 마나 회복)을 본래 병종으로 일으킴. 기마병·사제 등 특수/행운 부활 시 추가 마나(4~5) 소모. 1분 후 소멸." },
        { key: "W", tag: "소환", name: "시체 혼합", cost: 20, cd: 6.5, desc: "시체 병사들을 리콜로 뭉쳐 무작위 상위 시체 병사로 융합." },
        { key: "E", tag: "치유", name: "피의 족쇄", cost: 15, cd: 7.0, desc: "체력 10% 소모, 시체 병사 및 주변 아군 체력 충전." },
        { key: "R", tag: "영역", name: "절망의 군단", cost: 0, cd: 45, desc: "모든 마나 소모(최소 15), 30초간 원형 지대 내 사망 시 10% 체력 수하 부활. 1분간 마나 재생 불가. 유지 중 [Z]광분화·[X]전염병 홀드." }
      ]
    },
    morgath: {
      id: "morgath",
      name: "드 모르작",
      spriteKey: "hero_morzak",
      role: "하프 뱀파이어",
      desc: "썩 굶주리지 않은 뱀파이어 드 모르작은 작은 유희를 즐기기 위해 아크낙의 병영으로 숨어들었습니다.",
      color: "#be123c",
      hp: 480, mp: 75, speed: 235, atk: 12, range: 190, atkCd: 0.8,
      passive: { name: "작은 희생", desc: "기본 공격 적중 시 체력을 8 회복하고, 주변 적 처치 시 체력을 12 추가 회복합니다." },
      skills: [
        { key: "Q", tag: "단일", name: "달콤한 식사", cost: 14, cd: 2.2, desc: "적 1기 마법 피해 및 체력 45 회복." },
        { key: "W", tag: "광역", name: "피의 주술", cost: 10, cd: 4.5, desc: "체력 8% 소모, 주변 광역 마법 피해." },
        { key: "E", tag: "소환", name: "엄중한 계약", cost: 22, cd: 8.5, desc: "보호막 140 획득 및 기병 2기 소환." },
        { key: "R", tag: "퍼센트", name: "생명의 저주", cost: 42, cd: 75, desc: "긴 쿨타임. 체력 20% 소모, 넓은 반경(아군·보스 포함)에 최대 체력 비례 퍼센트 피해." }
      ]
    },
    malek: {
      id: "malek",
      name: "말렉",
      spriteKey: "hero_malek",
      role: "동네한량",
      desc: "그냥 동네한량입니다. 배를 벅벅 긁다가 전장에 투입되었습니다.",
      color: "#d97706",
      hp: 440, mp: 70, speed: 205, atk: 34, range: 195, atkCd: 0.78,
      passive: { name: "강인한 배짱", desc: "피격 시 25% 확률로 받는 피해를 25% 경감합니다." },
      skills: [
        { key: "Q", tag: "연계", name: "파워 스매시", cost: 16, cd: 2.6, desc: "1타 파워 스매시 → 2타 둠 스매시(시즈 포격). (W→W→Q: 무자비한 함성)" },
        { key: "W", tag: "연계", name: "의지의 방패", cost: 18, cd: 8.0, desc: "1타 의지의 방패(회복+보호막) → 2타 수호의 함성(아군 보호). 후속 Q로 무자비한 함성 발동." },
        { key: "E", tag: "연계", name: "울프 크래셔", cost: 24, cd: 7.0, desc: "1타 울프 크래셔(울트라 강타) → 2타 가고일 크래셔(공중 폭격)." },
        { key: "R", tag: "광역", name: "드래곤 크래셔", cost: 42, cd: 24, desc: "전방 직선 시즈 포격 (E 가고일 크래셔 연계 시 드래곤 크래셔 대폭격!)." }
      ]
    },
    yan: {
      id: "yan",
      name: "강철기사 얀",
      spriteKey: "hero_yan",
      role: "강철기사",
      desc: "강철의 갑주를 착용한 그는, 어떤 상대를 만나도 쓰러지지 않습니다.",
      color: "#94a3b8",
      hp: 520, maxShield: 480, mp: 65, speed: 220, atk: 54, range: 64, atkCd: 0.4,
      passive: { name: "불꽃의 심장", desc: "매초 체력을 4씩 자동 회복하며, 높은 최대 보호막을 보유합니다." },
      skills: [
        { key: "Q", tag: "단일", name: "참격", cost: 14, cd: 2.2, desc: "가장 가까운 적 1기 근접 타격." },
        { key: "W", tag: "버프", name: "강철의 갑주", cost: 18, cd: 8.5, desc: "보호막 260 획득." },
        { key: "E", tag: "광역", name: "대장간의 불꽃", cost: 22, cd: 6.5, desc: "주변 범위 피해 및 7초간 평타 2연격." },
        { key: "R", tag: "치유", name: "수호의 불꽃", cost: 36, cd: 20, desc: "체력 200·보호막 220 획득 및 주변 아군 치유." }
      ]
    },
    felix: {
      id: "felix",
      name: "펠릭스",
      spriteKey: "hero_felix",
      role: "레인저",
      desc: "국왕 직할 첩보원으로써 활동하던 펠릭스는 언제나 임무에 앞장서는 레인저였습니다. 트라가 섬에서의 혹독한 훈련은 그를 강인한 전사로 만들었습니다.",
      color: "#10b981",
      hp: 320, mp: 75, speed: 265, atk: 24, range: 310, atkCd: 0.36,
      passive: { name: "덫 설치", desc: "10초마다 현재 위치에 덫을 설치합니다. (기본 공격 4회마다 다음 사격이 1.8배 치명타로 적중)" },
      skills: [
        { key: "Q", tag: "연사", name: "화살 연쇄", cost: 14, cd: 2.0, desc: "인근 적에게 화살 4발 연속 속사." },
        { key: "W", tag: "회피", name: "날카로운 감각", cost: 18, cd: 7.5, desc: "2초간 무적 및 이동 속도 증가." },
        { key: "E", tag: "단일", name: "꿰뚫는 화살", cost: 24, cd: 5.5, desc: "적 1기 고위력 단일 저격." },
        { key: "R", tag: "집중", name: "레인 샤워", cost: 40, cd: 18, desc: "1.8초간 집중하며 마우스 조준 지점에 12연속 화살 폭우 퍼붓기." }
      ]
    },
    johana: {
      id: "johana",
      name: "요하나",
      spriteKey: "hero_johana",
      role: "빛의 사제",
      desc: "전장의 어둠 속에서 성스러운 빛을 읊조리며, 쓰러져가는 아군을 끝까지 일으켜 세우는 빛의 사제입니다.",
      color: "#f8fafc",
      hp: 240, mp: 100, speed: 225, atk: 12, range: 240, atkCd: 0.65,
      passive: { name: "성스러운 축복", desc: "5초마다 자신과 반경 260px 내 아군 병력의 체력을 14 회복합니다." },
      skills: [
        { key: "Q", tag: "광역", name: "성광탄", cost: 14, cd: 2.1, desc: "빛의 탄환으로 범위 피해." },
        { key: "W", tag: "치유", name: "빛의 치유", cost: 18, cd: 5.5, desc: "자신과 주변 아군 체력 120 회복." },
        { key: "E", tag: "버프", name: "신성한 보호막", cost: 22, cd: 8.0, desc: "보호막 180 및 이동 속도 버프." },
        { key: "R", tag: "광역", name: "천상의 심판", cost: 42, cd: 22, desc: "주변 대폭발 정화 및 아군 전체 회복." }
      ]
    },
    katana: {
      id: "katana",
      name: "카타나",
      spriteKey: "hero_katana",
      role: "암살 레인저",
      desc: "10초마다 덫을 설치하고 그림자 속에서 은신·기습을 가하는 치명적인 레인저입니다.",
      color: "#14b8a6",
      hp: 250, mp: 75, speed: 270, atk: 18, range: 225, atkCd: 0.36,
      passive: { name: "덫 설치", desc: "10초마다 현재 위치에 덫을 설치해 접근한 적에게 피해와 둔화를 부여합니다." },
      skills: [
        { key: "Q", tag: "무료", name: "단궁", cost: 0, cd: 1.8, desc: "1초 후 고스트 사수 2기가 인근 적 3연속 사격 (마나 소모 없음)." },
        { key: "W", tag: "회피", name: "날카로운 감각", cost: 16, cd: 8.0, desc: "2초간 모든 공격을 회피(무적)하며 이동 속도가 증가합니다." },
        { key: "E", tag: "연계", name: "양떼 도륙", cost: 22, cd: 6.5, desc: "1타 양떼 도륙 → 2타 무자비한 학살 (좁은 주변을 마구잡이로 헤짚어 난도질)." },
        { key: "R", tag: "궁극/변환", name: "꿰뚫는 화살", cost: 42, cd: 16, desc: "기본: 강력한 관통 화살 다발 발사. [사명 부여(20킬·보스 처치·2회 사망)] 시 '은신 잠행'으로 전환되며, 은신 해제 시 1초 무적과 함께 '숨통 끊기'(단일 극딜, 쿨타임 60초)로 바뀝니다." }
      ]
    },
    illuen: {
      id: "illuen",
      name: "일루엔",
      spriteKey: "hero_illuen",
      role: "정령술사",
      desc: "고등한 정령들과 소통하는 정령술사. 주기적으로 영적 통합이 발동해 다음 스킬 마나가 면제됩니다.",
      color: "#60a5fa",
      hp: 195, mp: 105, speed: 230, atk: 14, range: 260, atkCd: 0.52,
      passive: { name: "영적 통합", desc: "주기적으로 바람결에 감응해 다음 스킬을 마나 소모 없이 사용합니다." },
      skills: [
        { key: "Q", tag: "광역", name: "바람의 정령", cost: 14, cd: 2.4, desc: "지정 지점에 회오리 정령탄 발사 및 주변 넉백." },
        { key: "W", tag: "치유", name: "물의 정령", cost: 18, cd: 6.5, desc: "자신과 주변 아군 체력 회복 및 물의 보호막 부여." },
        { key: "E", tag: "제어", name: "대지의 정령", cost: 22, cd: 7.5, desc: "전방 대지 균열 충격파 및 이동속도 둔화." },
        { key: "R", tag: "소환", name: "정령 왕의 부름", cost: 45, cd: 26, desc: "4속성 정령을 소환해 지정 범위를 연속 융단 폭격." }
      ]
    },
    raden: {
      id: "raden",
      name: "라든",
      spriteKey: "hero_raden",
      role: "음유시인",
      desc: "선율과 검강을 함께 다루는 방랑 음유시인입니다.",
      color: "#a3e635",
      hp: 290, mp: 85, speed: 245, atk: 24, range: 95, atkCd: 0.72,
      passive: { name: "음율", desc: "전장(적) 인근에서는 공격 속도가 25% 증가하고, 전장 밖에서는 이동 속도가 22% 증가합니다." },
      skills: [
        { key: "Q", tag: "중거리", name: "나뭇잎 가르기", cost: 12, cd: 3, desc: "중거리 내 적 최대 3기 위에서 나뭇잎이 갈라지며 베이는 이펙트와 함께 피해를 입힙니다." },
        { key: "W", tag: "버프", name: "오러 챠징", cost: 16, cd: 10, desc: "3초간 기본 평타 피해량이 대폭 증가합니다(2.4배)." },
        { key: "E", tag: "유틸", name: "외상하기", cost: 0, cd: 35, desc: "상점(또는 성문 안 상점 구역)에서 사용 시 무작위 상점 아이템/강화 1종을 공짜로 외상 획득합니다 (재판매 불가)." },
        { key: "R", tag: "관통", name: "검강 가르기", cost: 24, cd: 10, desc: "은빛 검강 형태를 날려 경로상의 적을 관통 베기합니다 (나뭇잎 가르기보다 긴 사거리)." }
      ]
    }
  };

  const WAVES = [
    { title: "PROLOGUE · WAVE 1 · 베르나 선발대", story: "📣 평화로운 에젠다르 성문 바로 앞에서 베르나 정찰대가 어슬렁거립니다! 정찰대와 함께 첫 교전에 맞서세요!", count: 12, hpMult: 0.78, isPrologue: true, boss: null },
    { title: "ACT 1 · WAVE 2 · 선봉장 클라크", story: "선봉장 클라크 : 검이란, 이렇게 쓰는 것이다. 남자라면 너의 명예를 다해 싸워라!", count: 40, hpMult: 1.18, boss: { name: "선봉장 클라크", hp: 8500, atk: 52, speed: 58, color: "#fb923c", r: 26 } },
    { title: "ACT 1 · WAVE 3 · 공성대장 무라가", story: "공성대장 무라가 : 보이는대로 부셔버려라! 짓밟고, 으깨버려라!", count: 46, hpMult: 1.38, boss: { name: "공성대장 무라가", hp: 11500, atk: 64, speed: 50, color: "#f97316", r: 28 } },
    { title: "ACT 1 · WAVE 4 · 푸른깃창 기사단", story: "푸른깃창 기마대 300명이 돌격합니다! 성문을 사수하세요!", count: 52, hpMult: 1.6, boss: { name: "푸른깃창 기사단장", hp: 14500, atk: 72, speed: 66, color: "#38bdf8", r: 27 } },
    { title: "ACT 1 · WAVE 5 · 붉은 숲 코볼트 군락", story: "붉은 숲 코볼트 군락의 부족장이 참전하였습니다!", count: 58, hpMult: 1.85, boss: { name: "코볼트 부족장", hp: 18000, atk: 78, speed: 58, color: "#ef4444", r: 26 } },
    { title: "ACT 2 · WAVE 6 · 그림자 숲 파수꾼", story: "그림자 숲의 파수꾼 나흐낙이 성에 침입했습니다!", count: 64, hpMult: 2.1, boss: { name: "파수꾼 나흐낙", hp: 21500, atk: 84, speed: 64, color: "#a855f7", r: 26 } },
    { title: "ACT 2 · WAVE 7 · 검은 엘프 & 반소른", story: "그림자 숲의 은둔자 반소른과 검은 엘프 부족이 참전하였습니다!", count: 70, hpMult: 2.4, boss: { name: "은둔자 반소른", hp: 25500, atk: 90, speed: 60, color: "#c084fc", r: 27 } },
    { title: "ACT 2 · WAVE 8 · 기마단장 윌리엄", story: "기마단장 윌리엄 : ...하루 본다. 기마단장이 전군을 이끌고 돌격합니다!", count: 76, hpMult: 2.7, boss: { name: "기마단장 윌리엄", hp: 29500, atk: 98, speed: 72, color: "#fbbf24", r: 28 } },
    { title: "ACT 2 · WAVE 9 · 궁병단장 엘리엇", story: "궁병단장 엘리엇 : 직접 놈들을 쏴죽이지 못하는게 답답할 따름이다!", count: 82, hpMult: 3.0, boss: { name: "궁병단장 엘리엇", hp: 34000, atk: 105, speed: 58, color: "#e879f9", r: 27 } },
    { title: "ACT 2 · WAVE 10 · 3대장 동시 출격", story: "베르나 3대장이 전군을 이끌고 동시 출격을 준비합니다!", count: 88, hpMult: 3.35, allyReinforce: true, boss: { name: "보병대장 오데논", hp: 40000, atk: 115, speed: 56, color: "#ef4444", r: 29 } },
    { title: "ACT 3 · WAVE 11 · 벨리르 후작", story: "벨리르 후작 : 팔시온과 뒷배를 함께하는 뱀같은 족속들... 전군! 공격하라! (엔도르성 지원군 도착)", count: 92, hpMult: 3.7, allyReinforce: true, boss: { name: "벨리르 후작", hp: 46000, atk: 124, speed: 56, color: "#dc2626", r: 29 } },
    { title: "ACT 3 · WAVE 12 · 6군단장 몰타", story: "베르나 왕국군 6군단장 몰타 : 벨리르 경. 총사령관께서 지원을 보냈네!", count: 98, hpMult: 4.1, boss: { name: "6군단장 몰타", hp: 52000, atk: 132, speed: 56, color: "#b91c1c", r: 29 } },
    { title: "ACT 3 · WAVE 13 · 용기사 제이나", story: "용기사 제이나 : \"하하 다 부숴졌네? 꺄하하~~ 저기 성벽도 재밌어 보이는데 부숴볼까??\"", count: 104, hpMult: 4.5, boss: { name: "용기사 제이나", hp: 58000, atk: 140, speed: 64, color: "#f97316", r: 30 } },
    { title: "ACT 3 · WAVE 14 · 왕실호위대장 그륀", story: "라르마스 국왕 친위대 왕실호위대장 그륀이 참전하였습니다!", count: 110, hpMult: 5.0, boss: { name: "왕실호위대장 그륀", hp: 66000, atk: 148, speed: 58, color: "#fbbf24", r: 30 } },
    { title: "ACT 3 · WAVE 15 · 고위 마도사 르니에사", story: "고위 마도사 르니에사가 참전하였습니다!", count: 116, hpMult: 5.5, boss: { name: "고위 마도사 르니에사", hp: 74000, atk: 158, speed: 54, color: "#a855f7", r: 29 } },
    { title: "ACT 4 · WAVE 16 · 아르벨로 후작 & 적혈 기사단", story: "아르벨로 후작과 적혈 기사단이 전장을 휩씁니다!", count: 122, hpMult: 6.0, boss: { name: "아르벨로 후작", hp: 82000, atk: 168, speed: 58, color: "#dc2626", r: 30 } },
    { title: "ACT 4 · WAVE 17 · 소드마스터 칼데라", story: "소드마스터 칼데라가 전장에 참전했습니다!", count: 128, hpMult: 6.6, boss: { name: "소드마스터 칼데라", hp: 92000, atk: 178, speed: 66, color: "#f43f5e", r: 30 } },
    { title: "ACT 4 · WAVE 18 · 총사령관 그라함", story: "총사령관 그라함 : 자네들은 선을 넘었어. (팔시온 왕국군이 도착해 후미를 끊습니다!)", count: 134, hpMult: 7.2, allyReinforce: true, boss: { name: "총사령관 그라함", hp: 105000, atk: 190, speed: 56, color: "#991b1b", r: 32 } },
    { title: "ACT 4 · WAVE 19 · 네크로맨서 렐린", story: "남쪽 성벽에 네크로맨서의 무덤이 솟아올랐습니다! 무덤을 파괴해 사령의 진격을 막으세요!", count: 142, hpMult: 7.8, boss: { name: "네크로맨서 렐린", hp: 120000, atk: 205, speed: 56, color: "#c084fc", r: 32 } },
    { title: "FINAL WAVE · 본 드래곤 강림", story: "네크로맨서 렐린 : 본 드래곤이여, 에젠다르를 집어삼켜라!", count: 150, hpMult: 8.6, boss: { name: "본 드래곤", hp: 155000, atk: 235, speed: 52, color: "#c084fc", r: 36 } }
  ];

  const SUMMON_COSTS = { infantry: 30, archer: 40, cavalry: 70, priest: 60 };
  const DIFFICULTIES = {
    normal: { label: "보통", hpMult: 1.15, atkMult: 1.05, spawnRate: 1.0, gateHp: 1700, startGold: 190 },
    hard: { label: "어려움", hpMult: 1.5, atkMult: 1.25, spawnRate: 1.25, gateHp: 1500, startGold: 160 },
    hell: { label: "지옥", hpMult: 2.05, atkMult: 1.55, spawnRate: 1.5, gateHp: 1350, startGold: 130 }
  };

  const MAP_BRIDGES = [
    { yMin: 3100, yMax: 3700 },
    { yMin: 9650, yMax: 10350 },
    { yMin: 16300, yMax: 16900 }
  ];
  const MAP_MIRES = [
    { x: 6400, y: 4600, r: 360 },
    { x: 6400, y: 15400, r: 360 },
    { x: 11200, y: 10000, r: 380 },
    { x: 15800, y: 5200, r: 380 },
    { x: 15800, y: 14800, r: 380 },
    { x: 19800, y: 10000, r: 360 }
  ];

  return { WORLD_W, WORLD_H, GATE_X, GATE_Y, GATE_LANES, MANA_WELL, HEAL_SANCTUARY, HERO_DEFS, WAVES, SUMMON_COSTS, DIFFICULTIES, MAP_BRIDGES, MAP_MIRES };
})();
