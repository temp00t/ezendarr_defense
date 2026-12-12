window.ESENDAR_I18N = (() => {
  const LANGS = {
    ko: { label: "🇰🇷 한국어", speech: "ko-KR" },
    en: { label: "🇺🇸 English", speech: "en-US" },
    ja: { label: "🇯🇵 日本語", speech: "ja-JP" },
    zh: { label: "🇨🇳 中文", speech: "zh-CN" },
    es: { label: "🇪🇸 Español", speech: "es-ES" }
  };

  let current = localStorage.getItem("esendar_lang") || "ko";
  if (!LANGS[current]) current = "ko";

  const UI = {
    ko: {
      title: "에젠다르 성지키기",
      subtitle: "플레이 방식, 난이도, 영웅을 선택해 에젠다르 성문을 수호하세요.",
      playable: "⚔️ 플레이어블 전용 (영주 자동 지휘)",
      commander: "👑 지휘관 겸용 (직접 소환·수리)",
      normal: "보통 (x1.15)",
      hard: "어려움 · 추천 (x1.5)",
      hell: "지옥 (x2.05)",
      randomTeammates: "🎲 동료: 랜덤 배정 (기본)",
      customTeammates: "🤝 동료: 직접 5인 선택 중",
      launchCustom: "⚔️ 5인 출격하기",
      sandboxBtn: "🛠️ 개발자 테스트 맵 (연습·밸런스)",
      controlsHint: "이동: 마우스 좌/우클릭 · 방향키 | 회피: Space | 스킬: Q W E R | (지휘관: 1 2 3 4 · F)",
      endWin: "승리!",
      endLose: "패배...",
      restart: "다시 플레이",
      infantry: "보병", archer: "궁병", cavalry: "기마병", priest: "사제", repair: "성문 수리",
      kingAuto: "👑 <b>플레이어블 전용</b> · 영주가 병종 승급·건물 복구·병력 출격 지휘 중",
      shopBtn: "🛒 상점 (B)", recallBtn: "🌀 귀환 (H)"
    },
    en: {
      title: "Defense of Esendar",
      subtitle: "Choose your play mode, difficulty, and hero to defend the gates of Esendar.",
      playable: "⚔️ Hero Only (Lord Auto-Command)",
      commander: "👑 Commander Mode (Manual Summon/Repair)",
      normal: "Normal (x1.15)",
      hard: "Hard · Recommended (x1.5)",
      hell: "Hell (x2.05)",
      randomTeammates: "🎲 Allies: Random (Default)",
      customTeammates: "🤝 Allies: Pick 5 Heroes",
      launchCustom: "⚔️ Deploy 5 Heroes",
      sandboxBtn: "🛠️ Dev Sandbox (Practice & Balance)",
      controlsHint: "Move: Left/Right Click · Arrows | Dash: Space | Skills: Q W E R | (Cmd: 1 2 3 4 · F)",
      endWin: "Victory!",
      endLose: "Defeat...",
      restart: "Play Again",
      infantry: "Infantry", archer: "Archer", cavalry: "Cavalry", priest: "Priest", repair: "Repair Gate",
      kingAuto: "👑 <b>Hero Only</b> · Lord Drimas commands upgrades, repairs & troops automatically",
      shopBtn: "🛒 Shop (B)", recallBtn: "🌀 Recall (H)"
    },
    ja: {
      title: "エゼンダール城防衛戦",
      subtitle: "プレイ方式・難易度・英雄を選択し、エゼンダールの城門を守り抜いてください。",
      playable: "⚔️ 英雄専用 (領主が自動指揮)",
      commander: "👑 指揮官兼用 (直接召喚・修理)",
      normal: "普通 (x1.15)",
      hard: "ハード · 推奨 (x1.5)",
      hell: "地獄 (x2.05)",
      randomTeammates: "🎲 仲間: ランダム編成 (基本)",
      customTeammates: "🤝 仲間: 5人を手動選択中",
      launchCustom: "⚔️ 5人で出撃する",
      sandboxBtn: "🛠️ 開発者テストマップ (練習・調整)",
      controlsHint: "移動: クリック・矢印キー | 回避: Space | スキル: Q W E R | (指揮: 1 2 3 4 · F)",
      endWin: "勝利！",
      endLose: "敗北...",
      restart: "もう一度プレイ",
      infantry: "歩兵", archer: "弓兵", cavalry: "騎馬兵", priest: "司祭", repair: "城門修理",
      kingAuto: "👑 <b>英雄専用</b> · 領主が昇級・修復・兵力出撃を自動指揮中",
      shopBtn: "🛒 ショップ (B)", recallBtn: "🌀 帰還 (H)"
    },
    zh: {
      title: "艾森达尔守城战",
      subtitle: "选择游玩模式、难度与英雄，守卫艾森达尔城门。",
      playable: "⚔️ 仅操控英雄 (领主自动指挥)",
      commander: "👑 兼任指挥官 (手动召唤·修门)",
      normal: "普通 (x1.15)",
      hard: "困难 · 推荐 (x1.5)",
      hell: "地狱 (x2.05)",
      randomTeammates: "🎲 队友: 随机分配 (默认)",
      customTeammates: "🤝 队友: 自选5人中",
      launchCustom: "⚔️ 5人出击",
      sandboxBtn: "🛠️ 开发者测试图 (练习·平衡)",
      controlsHint: "移动: 左/右键 · 方向键 | 闪避: Space | 技能: Q W E R | (指挥: 1 2 3 4 · F)",
      endWin: "胜利！",
      endLose: "战败...",
      restart: "重新开始",
      infantry: "步兵", archer: "弓兵", cavalry: "骑兵", priest: "牧师", repair: "修理城门",
      kingAuto: "👑 <b>仅操控英雄</b> · 领主自动指挥兵种升级、修复建筑与出兵",
      shopBtn: "🛒 商店 (B)", recallBtn: "🌀 回城 (H)"
    },
    es: {
      title: "Defensa de Esendar",
      subtitle: "Elige modo, dificultad y héroe para defender las puertas de Esendar.",
      playable: "⚔️ Solo Héroe (Lord Automático)",
      commander: "👑 Comandante (Invocar/Reparar)",
      normal: "Normal (x1.15)",
      hard: "Difícil · Recomendado (x1.5)",
      hell: "Infierno (x2.05)",
      randomTeammates: "🎲 Aliados: Aleatorios",
      customTeammates: "🤝 Aliados: Elegir 5 Héroes",
      launchCustom: "⚔️ Desplegar 5 Héroes",
      sandboxBtn: "🛠️ Mapa Sandbox (Práctica)",
      controlsHint: "Mover: Clic · Flechas | Esquivar: Space | Habilidades: Q W E R | (Cmd: 1 2 3 4 · F)",
      endWin: "¡Victoria!",
      endLose: "Derrota...",
      restart: "Jugar de nuevo",
      infantry: "Infantería", archer: "Arquero", cavalry: "Caballería", priest: "Sacerdote", repair: "Reparar",
      kingAuto: "👑 <b>Solo Héroe</b> · Lord Drimas dirige mejoras, reparaciones y tropas",
      shopBtn: "🛒 Tienda (B)", recallBtn: "🌀 Regresar (H)"
    }
  };

  const HEROES = {
    en: {
      irpen: { name: "Irpen", role: "Awakened Vessel", desc: "A boy forced awake after fifteen agonizing days in the Ghost Cavern. Sworn to protect the blind Erna.", skills: ["Blade Strike", "Tempered Body", "Agony Slash", "Venus Descent"] },
      siyan: { name: "Siyan", role: "Child of the Wind", desc: "A wandering boy from the plains of Gaihen, drawn by fate to the bloodstained borders of Falcion.", skills: ["Dagger Throw", "Wind Step", "Chain Scythe", "Flash Step"] },
      erna: { name: "Erna", role: "Vessel of the Gods", desc: "A girl blinded by fever fleeing her father's enemies, carrying a sleeping divine power.", skills: ["Star Radiance", "Star Prayer", "Starlight Bow", "Arbiter Descent"] },
      kaizan: { name: "Kaizan", role: "Berserker", desc: "A blood-starved madman who marched onto the battlefield of his own accord.", skills: ["Cleaving Rend", "Scent of Battle", "Endless Thirst", "Consuming Frenzy"] },
      rellin: { name: "Rellin", role: "Necromancer", desc: "Having finished his forbidden studies in seclusion, he now steps out for field practice.", skills: ["Eternal Shackles", "Corpse Fusion", "Blood Shackles", "Legion of Despair"] },
      morgath: { name: "De Morzak", role: "Half-Vampire", desc: "A half-vampire who slipped into Aknack's barracks seeking a little amusement.", skills: ["Sweet Feast", "Blood Sorcery", "Solemn Pact", "Curse of Life"] },
      malek: { name: "Malek", role: "Village Loafer", desc: "Just a lazy local who scratched his belly until drafted onto the frontlines.", skills: ["Power Smash", "Shield of Will", "Wolf Crusher", "Dragon Crusher"] },
      yan: { name: "Sir Yan", role: "Iron Knight", desc: "Clad in unyielding steel armor, he never falls before any foe.", skills: ["Steel Slash", "Iron Armor", "Forge Flame", "Flame of Ward"] },
      felix: { name: "Felix", role: "Ranger", desc: "Royal intelligence ranger forged by brutal training on Traga Island.", skills: ["Arrow Volley", "Keen Senses", "Piercing Shot", "Rain Shower"] },
      johana: { name: "Johana", role: "Priestess of Light", desc: "Chanting sacred light in the darkest hour to raise fallen allies.", skills: ["Holy Bolt", "Healing Light", "Sacred Ward", "Heavenly Judgment"] }
    },
    ja: {
      irpen: { name: "イルペン", role: "開かれた存在", desc: "鬼神窟で十年の如き十五日を耐え、強制的に覚醒した少年。盲目のエルナを守り続ける。", skills: ["剣撃", "苛烈な肉体", "苦痛の剣撃", "金星降臨"] },
      siyan: { name: "シヤン", role: "風の申し子", desc: "ガイヘルンの平野を彷徨い、戦火のファルシオンへと辿り着いた風のごとき少年。", skills: ["匕首投擲", "風歩", "鎖鎌斬り", "瞬歩"] },
      erna: { name: "エルナ", role: "神の器", desc: "熱病で光を失い追手から逃れてきた少女。その身に大いなる神性を宿す。", skills: ["星の光輝", "星の祈り", "星光の弓弦", "アービター降臨"] },
      kaizan: { name: "カイザン", role: "バーサーカー", desc: "血に飢え、自ら戦場へと足を踏み入れた狂戦士。", skills: ["斬撃・抉り", "戦場の匂い", "果てなき渇き", "狂気の嵐"] },
      rellin: { name: "レリン", role: "ネクロマンサー", desc: "密室での研究を終え、ついに「実習」へと踏み出した死霊術師。", skills: ["永劫の枷", "死体融合", "血の枷", "絶望の軍団"] },
      morgath: { name: "ド・モルザク", role: "半吸血鬼", desc: "ささやかな余興を求めて兵舎へ紛れ込んだ半吸血鬼。", skills: ["甘美な食事", "血の呪術", "厳粛な契約", "生命の呪い"] },
      malek: { name: "マレク", role: "街の道楽者", desc: "腹を掻きながら暇を持て余していたが、戦場に駆り出された男。", skills: ["パワースマッシュ", "意志の盾", "ウルフクラッシャー", "ドラゴンクラッシャー"] },
      yan: { name: "鋼鉄騎士ヤン", role: "鋼鉄騎士", desc: "鋼鉄の鎧を纏い、いかなる強敵を前にしても決して倒れない。", skills: ["斬撃", "鋼鉄の鎧", "鍛冶場の炎", "守護の炎"] },
      felix: { name: "フェリックス", role: "レンジャー", desc: "トラガ島での過酷な訓練を耐え抜いた国王直属の諜報員。", skills: ["矢の連鎖", "鋭敏な感覚", "貫通矢", "レインシャワー"] },
      johana: { name: "ヨハナ", role: "光の司祭", desc: "戦場の闇の中で聖なる光を唱え、倒れゆく味方を最後まで支える。", skills: ["聖光弾", "光の治癒", "神聖な障壁", "天上の審判"] }
    },
    zh: {
      irpen: { name: "伊尔芬", role: "破茧之人", desc: "在鬼神窟熬过如十年般痛苦的半月后被强行开启灵智的少年，守护着失明的艾尔娜。", skills: ["剑击", "坚韧躯体", "痛苦剑击", "金星降临"] },
      siyan: { name: "希扬", role: "风之子", desc: "流浪于盖赫恩旷野，最终踏入法尔西昂战场的少年。", skills: ["飞匕投掷", "御风步", "锁镰斩", "瞬步"] },
      erna: { name: "艾尔娜", role: "神之容器", desc: "因高烧失明并逃避追杀的少女，体内沉睡着至高神力。", skills: ["星辰光辉", "星之祈祷", "星光弓弦", "裁决者降临"] },
      kaizan: { name: "凯赞", role: "狂战士", desc: "嗜血成狂、主动踏上战场的疯子。", skills: ["劈砍·撕裂", "战场气息", "无尽渴望", "噬魂狂暴"] },
      rellin: { name: "雷林", role: "死灵法师", desc: "结束密室研究后，终于迎来战场「实习」的死灵术士。", skills: ["永劫枷锁", "尸骸融合", "鲜血枷锁", "绝望军团"] },
      morgath: { name: "德·莫扎克", role: "半吸血鬼", desc: "为了寻找一点乐子而潜入兵营的半吸血鬼。", skills: ["甜美盛宴", "鲜血咒术", "严峻契约", "生命诅咒"] },
      malek: { name: "马雷克", role: "街头闲汉", desc: "挠着肚皮就被拉上战场的闲散汉子。", skills: ["强力重击", "意志之盾", "恶狼粉碎", "巨龙粉碎"] },
      yan: { name: "钢铁骑士扬", role: "钢铁骑士", desc: "身披钢铁重甲，无论面对何等强敌都绝不倒下。", skills: ["斩击", "钢铁重甲", "熔炉之焰", "守护之焰"] },
      felix: { name: "菲利克斯", role: "游侠", desc: "在特拉加岛历经残酷训练的国王直属精锐游侠。", skills: ["连珠箭", "敏锐感知", "穿刺箭", "箭雨倾盆"] },
      johana: { name: "约翰娜", role: "光明牧师", desc: "在战火黑暗中咏唱圣光，竭力挽救濒死盟友。", skills: ["圣光弹", "圣光治疗", "神圣护盾", "天界审判"] }
    },
    es: {
      irpen: { name: "Irpen", role: "Despertado", desc: "Un joven que sobrevivió quince días infernales en la Caverna Fantasma y protege a Erna.", skills: ["Tajo", "Cuerpo Templado", "Tajo de Agonía", "Descenso de Venus"] },
      siyan: { name: "Siyan", role: "Hijo del Viento", desc: "Un joven errante de las llanuras atraído hacia los campos de batalla.", skills: ["Daga Arrojadiza", "Paso del Viento", "Guadaña Encadenada", "Paso Relámpago"] },
      erna: { name: "Erna", role: "Vasija Divina", desc: "Una joven cegada por la fiebre que alberga un poder celestial dormido.", skills: ["Resplandor Estelar", "Plegaria Estelar", "Arco Estelar", "Descenso del Árbitro"] },
      kaizan: { name: "Kaizan", role: "Berserker", desc: "Un loco sediento de sangre que marchó al frente por voluntad propia.", skills: ["Tajo Desgarrador", "Olor a Batalla", "Sed Eterna", "Frenesí Total"] },
      rellin: { name: "Rellin", role: "Nigromante", desc: "Tras concluir sus estudios oscuros, sale al campo de batalla a practicar.", skills: ["Grilletes Eternos", "Fusión Cadavérica", "Grilletes de Sangre", "Legión Desesperada"] },
      morgath: { name: "De Morzak", role: "Semi-Vampiro", desc: "Un semi-vampiro que se infiltró buscando un poco de diversión.", skills: ["Festín Dulce", "Brujería de Sangre", "Pacto Solemne", "Maldición Vital"] },
      malek: { name: "Malek", role: "Vago del Pueblo", desc: "Un holgazán local reclutado sin previo aviso para la guerra.", skills: ["Golpe Poderoso", "Escudo de Voluntad", "Aplasta-Lobos", "Aplasta-Dragones"] },
      yan: { name: "Sir Yan", role: "Caballero de Acero", desc: "Cubierto de acero impenetrable, jamás cae ante ningún enemigo.", skills: ["Tajo de Acero", "Armadura Férrea", "Llama de Forja", "Llama Guardiana"] },
      felix: { name: "Felix", role: "Explorador", desc: "Agente real curtido por un entrenamiento brutal en la isla Traga.", skills: ["Ráfaga de Flechas", "Sentidos Agudos", "Flecha Perforante", "Lluvia de Flechas"] },
      johana: { name: "Johana", role: "Sacerdotisa de Luz", desc: "Entona la luz sagrada en la oscuridad para levantar a sus aliados.", skills: ["Orbe Sagrado", "Luz Curativa", "Escudo Divino", "Juicio Celestial"] }
    }
  };

  function getLang() { return current; }
  function speechLang() { return LANGS[current]?.speech || "ko-KR"; }
  function t(key, fallback) { return (UI[current] && UI[current][key]) || fallback || key; }
  function tHero(id, field, fallback) {
    const h = HEROES[current] && HEROES[current][id];
    return (h && h[field]) || fallback;
  }
  function tSkill(heroId, idx, fallbackName) {
    const h = HEROES[current] && HEROES[current][heroId];
    return (h && h.skills && h.skills[idx]) || fallbackName;
  }

  function applyStaticUi() {
    document.documentElement.lang = current;
    const so = document.getElementById("startOverlay");
    if (so) {
      const h1 = so.querySelector("h1");
      const p = so.querySelector("p");
      const hint = so.querySelector(".controls-hint");
      if (h1) h1.textContent = t("title");
      if (p) p.textContent = t("subtitle");
      if (hint) hint.textContent = t("controlsHint");
    }
    const setText = (sel, val) => { const el = document.querySelector(sel); if (el) el.textContent = val; };
    setText('[data-mode="playable"]', t("playable"));
    setText('[data-mode="commander"]', t("commander"));
    setText('[data-diff="normal"]', t("normal"));
    setText('[data-diff="hard"]', t("hard"));
    setText('[data-diff="hell"]', t("hell"));
    setText("#btnStartSandbox", t("sandboxBtn"));
    setText("#btnLaunchCustom", t("launchCustom"));
    setText("#btnRestart", t("restart"));
    setText("#btnShop", t("shopBtn"));
    setText("#btnRecall", t("recallBtn"));
    setText('[data-summon="infantry"] .name', t("infantry"));
    setText('[data-summon="archer"] .name', t("archer"));
    setText('[data-summon="cavalry"] .name', t("cavalry"));
    setText('[data-summon="priest"] .name', t("priest"));
    setText("#btnRepair .name", t("repair"));
    const ka = document.getElementById("kingAutoBox");
    if (ka) ka.innerHTML = t("kingAuto");
    document.querySelectorAll("#langRow [data-lang]").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === current);
    });
  }

  function setLang(lang) {
    if (!LANGS[lang]) return;
    current = lang;
    localStorage.setItem("esendar_lang", lang);
    applyStaticUi();
    if (typeof window.__esendarOnLangChange === "function") window.__esendarOnLangChange();
  }

  return { LANGS, getLang, setLang, speechLang, t, tHero, tSkill, applyStaticUi };
})();
