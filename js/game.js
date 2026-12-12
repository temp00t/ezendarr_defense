(() => {
  "use strict";
  const D = window.ESENDAR_DATA;
  const { WORLD_W, WORLD_H, GATE_X, GATE_Y, GATE_LANES, MANA_WELL, HEAL_SANCTUARY, HERO_DEFS, WAVES, SUMMON_COSTS, DIFFICULTIES, MAP_BRIDGES, MAP_MIRES } = D;
  const ALCHEMY_ACADEMY = { x: 960, y: GATE_Y, r: 62 };
  const CITY_GATE_X = 2360;
  const SMITHY_INNER = { x: 265, y: GATE_Y + 195, r: 58 };
  const OUTPOST_SHOP = { x: 5200, y: GATE_Y - 260, r: 68 };
  const WORLD_SHOPS = [
    {
      id: "red_market", name: "🔥 붉은 숲 밀수꾼 상점", x: 6800, y: 2400, r: 175, color: 0xf97316, hex: "#f97316",
      items: [
        { id: "flame_blade", name: "🔥 화염 마검", desc: "공격력 +22 · 평타 적중 시 화상 +24", cost: 380, flag: "hasFlameBlade" },
        { id: "berserk_blood", name: "🩸 광전사의 피", desc: "최대 체력 +180 · 처치 시 체력 +15", cost: 340, flag: "hasBerserkBlood" }
      ]
    },
    {
      id: "shadow_market", name: "🌑 그림자 숲 비밀 상인", x: 7400, y: 16200, r: 175, color: 0xa855f7, hex: "#a855f7",
      items: [
        { id: "shadow_cloak", name: "🌑 그림자 망토", desc: "이속 +24 · 피격 시 18% 확률 회피", cost: 360, flag: "hasShadowCloak" },
        { id: "abyss_tome", name: "🔮 심연의 마도서", desc: "최대 마나 +45 · 스킬 쿨타임 15%↓", cost: 390, flag: "hasAbyssTome" }
      ]
    },
    {
      id: "ancient_forge", name: "⚡ 고대 대장장이의 노점", x: 11200, y: 9800, r: 175, color: 0x38bdf8, hex: "#38bdf8",
      items: [
        { id: "thunder_seal", name: "⚡ 천둥의 인장", desc: "적중 시 28% 확률 연쇄 번개(65)", cost: 450, flag: "hasThunderSeal" },
        { id: "immortal_relic", name: "🛡️ 불멸의 성유물", desc: "사망 시 즉시 체력 50% 부활(쿨 90s)", cost: 480, flag: "hasImmortalRelic" }
      ]
    }
  ];

  const ui = {
    gateHpText: document.getElementById("gateHpText"),
    gateNorthFill: document.getElementById("gateNorthFill"),
    gateCenterFill: document.getElementById("gateCenterFill"),
    gateSouthFill: document.getElementById("gateSouthFill"),
    lordHpText: document.getElementById("lordHpText"),
    lordHpFill: document.getElementById("lordHpFill"),
    lordEconText: document.getElementById("lordEconText"),
    waveTitle: document.getElementById("waveTitle"),
    waveSub: document.getElementById("waveSub"),
    goldText: document.getElementById("goldText"),
    killsText: document.getElementById("killsText"),
    btnScoreboard: document.getElementById("btnScoreboard"),
    btnShop: document.getElementById("btnShop"),
    btnRecall: document.getElementById("btnRecall"),
    shopCard: document.getElementById("shopCard"),
    btnBuyRang: document.getElementById("btnBuyRang"),
    rangSubText: document.getElementById("rangSubText"),
    rangCostText: document.getElementById("rangCostText"),
    btnCallAcademy: document.getElementById("btnCallAcademy"),
    academySubText: document.getElementById("academySubText"),
    academyCostText: document.getElementById("academyCostText"),
    scoreboardCard: document.getElementById("scoreboardCard"),
    scoreboardBody: document.getElementById("scoreboardBody"),
    btnSmartCast: document.getElementById("btnSmartCast"),
    btnWideView: document.getElementById("btnWideView"),
    btnSpeed: document.getElementById("btnSpeed"),
    btnDevRespawn: document.getElementById("btnDevRespawn"),
    btnDevSavePanel: document.getElementById("btnDevSavePanel"),
    devSaveCard: document.getElementById("devSaveCard"),
    btnDevQuickSave: document.getElementById("btnDevQuickSave"),
    btnDevQuickLoad: document.getElementById("btnDevQuickLoad"),
    btnDevExportJson: document.getElementById("btnDevExportJson"),
    btnDevImportJson: document.getElementById("btnDevImportJson"),
    devImportFile: document.getElementById("devImportFile"),
    btnDevNextWave: document.getElementById("btnDevNextWave"),
    btnDevAddGold: document.getElementById("btnDevAddGold"),
    btnBgm: document.getElementById("btnBgm"),
    btnMute: document.getElementById("btnMute"),
    btnRepair: document.getElementById("btnRepair"),
    heroNameHud: document.getElementById("heroNameHud"),
    heroPortraitHud: document.getElementById("heroPortraitHud"),
    heroHpText: document.getElementById("heroHpText"),
    heroHpFill: document.getElementById("heroHpFill"),
    heroMpText: document.getElementById("heroMpText"),
    heroMpFill: document.getElementById("heroMpFill"),
    heroExpFill: document.getElementById("heroExpFill"),
    heroExpText: document.getElementById("heroExpText"),
    skillRow: document.getElementById("skillRow"),
    summonRow: document.getElementById("summonRow"),
    kingAutoBox: document.getElementById("kingAutoBox"),
    storyToast: document.getElementById("storyToast"),
    startOverlay: document.getElementById("startOverlay"),
    endOverlay: document.getElementById("endOverlay"),
    endTitle: document.getElementById("endTitle"),
    endDesc: document.getElementById("endDesc"),
    btnRestart: document.getElementById("btnRestart"),
    heroSelectGrid: document.getElementById("heroSelectGrid"),
    btnTeammateMode: document.getElementById("btnTeammateMode"),
    btnLaunchCustom: document.getElementById("btnLaunchCustom"),
    bossBar: document.getElementById("bossBar"),
    bossBarTitle: document.getElementById("bossBarTitle"),
    bossBarFill: document.getElementById("bossBarFill"),
    minimapCanvas: document.getElementById("minimapCanvas")
  };

  const gameState = {
    running: false,
    difficulty: "hard",
    playableOnly: true,
    wideView: false,
    smartCast: false,
    aimSkillIdx: null,
    pointerWorld: { x: GATE_X + 200, y: GATE_Y },
    speedMult: 1,
    teammateMode: "random",
    customMain: null,
    customAllies: [],
    waveIdx: 0,
    waveTimer: 0,
    waveRemainingToSpawn: 0,
    bossSpawned: false,
    spawnTimer: 0,
    skirmishTimer: 0,
    kingTimer: 0,
    gateHp: 1500,
    gateMaxHp: 1500,
    gates: [],
    gold: 160,
    kills: 0,
    lordGold: 120,
    allyTier: 1,
    lordEconTimer: 1.5,
    hero: null,
    lord: null,
    scoreboard: {},
    castleStaff: [],
    allyBuildings: [],
    aiHeroes: [],
    allies: [],
    enemies: [],
    projectiles: [],
    enemyProjectiles: [],
    telegraphs: [],
    skillEvents: [],
    keys: {},
    moveTarget: null,
    hitstopTimer: 0,
    toastTimer: null,
    scene: null
  };

  window.AudioSys.isRunning = () => gameState.running;

  function showStory(text) {
    ui.storyToast.textContent = text;
    ui.storyToast.classList.add("visible");
    clearTimeout(gameState.toastTimer);
    gameState.toastTimer = setTimeout(() => ui.storyToast.classList.remove("visible"), 3600);
  }

  const preloadedImages = {};

  class EsendarAtmospherePipeline extends Phaser.Renderer.WebGL.Pipelines.PostFXPipeline {
    constructor(game) {
      super({
        game,
        name: "EsendarAtmospherePipeline",
        fragShader: `
          precision mediump float;
          uniform sampler2D uMainSampler;
          uniform vec3 uTint;
          uniform float uVignette;
          uniform float uTime;
          varying vec2 outTexCoord;
          void main() {
            vec4 col = texture2D(uMainSampler, outTexCoord);
            vec3 graded = col.rgb * uTint;
            vec2 uv = outTexCoord - 0.5;
            float dist = length(uv * vec2(1.15, 1.0));
            float vig = smoothstep(0.32, 0.88, dist) * uVignette;
            graded *= (1.0 - vig);
            gl_FragColor = vec4(clamp(graded, 0.0, 1.0), col.a);
          }
        `
      });
      this.tintR = 1.0;
      this.tintG = 1.0;
      this.tintB = 1.0;
      this.vignette = 0.20;
    }
    onPreRender() {
      this.set3f("uTint", this.tintR, this.tintG, this.tintB);
      this.set1f("uVignette", this.vignette);
      this.set1f("uTime", this.game.loop.time * 0.001);
    }
  }

  class EsendarScene extends Phaser.Scene {
    constructor() {
      super("EsendarScene");
    }

    preload() {
      ["hero_yan", "hero_katana", "hero_illuen", "hero_raden", "hero_venus", "bldg_tower", "bldg_barracks", "bldg_archery", "bldg_chapel", "bldg_market", "bldg_ruin", "enemy_base", "prop_tree", "ally_infantry"].forEach((k) => {
        if (!this.textures.exists(k)) this.load.image(k, `assets/sprites/${k}.png`);
      });
      ["grass_tile", "cobble_tile", "road_tile"].forEach((k) => {
        if (!this.textures.exists(k)) this.load.image(k, `assets/tiles/${k}.png`);
      });
      const sheets = Array.isArray(window.ESENDAR_SHEETS) ? window.ESENDAR_SHEETS : [];
      sheets.forEach((k) => {
        const sz = (k.startsWith("boss_") || k.includes("dragon")) ? 128 : 96;
        const animKey = `${k}_anim`;
        if (!this.textures.exists(animKey)) {
          this.load.spritesheet(animKey, `assets/sprites/sheets/${k}_sheet.png`, { frameWidth: sz, frameHeight: sz });
        }
      });
    }

    create() {
      Object.entries(preloadedImages).forEach(([k, img]) => {
        if (!this.textures.exists(k)) this.textures.addImage(k, img);
      });
      gameState.scene = this;
      window.AudioSys.phaserScene = this;

      this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
      if (typeof gameState.userZoom !== "number") gameState.userZoom = 0.66;
      this.cameras.main.setZoom(gameState.userZoom);
      try {
        if (this.game.renderer.pipelines && !this.game.renderer.pipelines.has("EsendarAtmospherePipeline")) {
          this.game.renderer.pipelines.addPostPipeline("EsendarAtmospherePipeline", EsendarAtmospherePipeline);
        }
        this.cameras.main.setPostPipeline(EsendarAtmospherePipeline);
        const pipes = this.cameras.main.getPostPipeline(EsendarAtmospherePipeline);
        this.atmoPipe = Array.isArray(pipes) ? pipes[0] : pipes;
      } catch (_) {}
      try {
        if (this.cameras.main.postFX) {
          this.cameras.main.postFX.addBloom(0xffffff, 1, 1, 0.72, 1.08);
        }
      } catch (_) {}

      // Procedural seamless water tile for animated moat river
      if (!this.textures.exists("water_tile")) {
        const wc = document.createElement("canvas");
        wc.width = 128; wc.height = 128;
        const wctx = wc.getContext("2d");
        wctx.fillStyle = "#16324f";
        wctx.fillRect(0, 0, 128, 128);
        for (let y = 0; y < 128; y += 16) {
          wctx.fillStyle = "rgba(56, 189, 248, 0.16)";
          wctx.beginPath();
          wctx.ellipse(32 + (y % 32), y + 6, 22, 4, 0, 0, Math.PI * 2);
          wctx.fill();
          wctx.fillStyle = "rgba(186, 230, 253, 0.14)";
          wctx.beginPath();
          wctx.ellipse(94 - (y % 24), y + 12, 16, 3, 0, 0, Math.PI * 2);
          wctx.fill();
        }
        this.textures.addCanvas("water_tile", wc);
      }

      // Distinct 3D/2.5D Ally Building Textures
      const makeBldgTex = (key, drawFn) => {
        if (this.textures.exists(key)) return;
        const cv = document.createElement("canvas");
        cv.width = 96; cv.height = 96;
        const c = cv.getContext("2d");
        // Ground shadow
        c.fillStyle = "rgba(2,6,23,0.46)";
        c.beginPath(); c.ellipse(50, 74, 34, 15, 0, 0, Math.PI * 2); c.fill();
        drawFn(c);
        this.textures.addCanvas(key, cv);
      };
      makeBldgTex("bldg_tower", (c) => {
        // Tall 3D Stone Watchtower + Cyan Arcane Beacon
        c.fillStyle = "#1e293b"; c.fillRect(30, 32, 36, 44);
        c.fillStyle = "#334155"; c.fillRect(32, 24, 32, 48);
        c.fillStyle = "#475569"; c.fillRect(26, 18, 44, 14);
        c.fillStyle = "#64748b";
        for (let x = 26; x <= 62; x += 12) c.fillRect(x, 12, 8, 8);
        c.fillStyle = "#0f172a"; c.fillRect(42, 54, 12, 20);
        c.fillStyle = "#38bdf8"; c.beginPath(); c.arc(48, 20, 7, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#e0f2fe"; c.beginPath(); c.arc(46, 18, 3, 0, Math.PI * 2); c.fill();
      });
      makeBldgTex("bldg_barracks", (c) => {
        // Wide Fortified Garrison + Red Royal Roof & Shield Crest
        c.fillStyle = "#1e293b"; c.fillRect(14, 42, 68, 34);
        c.fillStyle = "#475569"; c.fillRect(18, 38, 60, 36);
        c.fillStyle = "#7f1d1d";
        c.beginPath(); c.moveTo(10, 42); c.lineTo(48, 16); c.lineTo(86, 42); c.closePath(); c.fill();
        c.strokeStyle = "#f59e0b"; c.lineWidth = 2; c.stroke();
        c.fillStyle = "#0f172a"; c.fillRect(38, 52, 20, 22);
        c.fillStyle = "#fbbf24"; c.beginPath(); c.arc(48, 34, 6, 0, Math.PI * 2); c.fill();
      });
      makeBldgTex("bldg_archery", (c) => {
        // Timber & Emerald-Roofed Range + Bullseye Target
        c.fillStyle = "#451a03"; c.fillRect(16, 42, 52, 32);
        c.fillStyle = "#78350f"; c.fillRect(20, 38, 44, 34);
        c.fillStyle = "#14532d";
        c.beginPath(); c.moveTo(12, 42); c.lineTo(42, 20); c.lineTo(72, 42); c.closePath(); c.fill();
        c.strokeStyle = "#4ade80"; c.lineWidth = 2; c.stroke();
        // Bullseye target outside
        c.fillStyle = "#fde68a"; c.beginPath(); c.arc(76, 60, 10, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#ef4444"; c.beginPath(); c.arc(76, 60, 6, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#ffffff"; c.beginPath(); c.arc(76, 60, 2.5, 0, Math.PI * 2); c.fill();
      });
      makeBldgTex("bldg_chapel", (c) => {
        // White Marble Sanctuary + Golden Dome & Cross
        c.fillStyle = "#94a3b8"; c.fillRect(20, 40, 56, 36);
        c.fillStyle = "#e2e8f0"; c.fillRect(24, 34, 48, 40);
        c.fillStyle = "#fbbf24";
        c.beginPath(); c.arc(48, 34, 20, Math.PI, 0); c.fill();
        c.fillStyle = "#fef08a"; c.fillRect(46, 10, 4, 16); c.fillRect(41, 15, 14, 4);
        c.fillStyle = "#38bdf8"; c.fillRect(41, 50, 14, 24);
      });
      makeBldgTex("bldg_market", (c) => {
        // Striped Crimson/Gold Merchant Pavilion + Crates
        c.fillStyle = "#78350f"; c.fillRect(18, 44, 60, 30);
        for (let i = 0; i < 6; i++) {
          c.fillStyle = i % 2 === 0 ? "#dc2626" : "#fde047";
          c.fillRect(14 + i * 11, 26, 11, 18);
        }
        c.strokeStyle = "#f59e0b"; c.lineWidth = 2; c.strokeRect(14, 26, 66, 18);
        c.fillStyle = "#b45309"; c.fillRect(22, 58, 14, 14); c.fillRect(60, 56, 16, 16);
        c.fillStyle = "#fde047"; c.beginPath(); c.arc(48, 54, 6, 0, Math.PI * 2); c.fill();
      });
      makeBldgTex("bldg_ruin", (c) => {
        // Charred Rubble & Embers
        c.fillStyle = "#1e293b";
        c.beginPath(); c.ellipse(48, 60, 30, 14, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#334155";
        c.fillRect(26, 48, 16, 14); c.fillRect(46, 44, 18, 16); c.fillRect(36, 56, 22, 12);
        c.fillStyle = "#ea580c"; c.beginPath(); c.arc(44, 58, 4, 0, Math.PI * 2); c.fill();
      });

      // Distinct 128x128 High-Res Boss & Siege Engine Textures
      const makeBossTex = (key, drawFn, size = 96) => {
        if (this.textures.exists(key)) return;
        const cv = document.createElement("canvas");
        cv.width = size; cv.height = size;
        const c = cv.getContext("2d");
        const s = size / 96;
        c.save();
        c.scale(s, s);
        c.fillStyle = "rgba(2,6,23,0.48)";
        c.beginPath(); c.ellipse(48, 78, 28, 12, 0, 0, Math.PI * 2); c.fill();
        drawFn(c);
        c.restore();
        this.textures.addCanvas(key, cv);
      };
      makeBossTex("boss_clark", (c) => {
        // 선봉장 클라크: 붉은 망토 · 철갑 · 대검
        c.fillStyle = "#b91c1c"; c.beginPath(); c.moveTo(26, 32); c.lineTo(70, 32); c.lineTo(78, 76); c.lineTo(18, 76); c.closePath(); c.fill();
        c.fillStyle = "#475569"; c.fillRect(31, 34, 34, 34);
        c.fillStyle = "#94a3b8"; c.fillRect(35, 36, 26, 22);
        c.fillStyle = "#cbd5e1"; c.beginPath(); c.arc(48, 25, 13, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#f97316"; c.fillRect(45, 7, 6, 12);
        c.strokeStyle = "#f8fafc"; c.lineWidth = 4.5; c.beginPath(); c.moveTo(68, 58); c.lineTo(88, 14); c.stroke();
      }, 128);
      makeBossTex("boss_muraga", (c) => {
        // 공성대장 무라가: 거대 중갑 · 황금 견갑 · 공성 해머
        c.fillStyle = "#1e293b"; c.fillRect(20, 30, 56, 44);
        c.fillStyle = "#ea580c"; c.beginPath(); c.arc(22, 34, 12, 0, Math.PI * 2); c.arc(74, 34, 12, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#475569"; c.beginPath(); c.arc(48, 23, 13, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "#94a3b8"; c.lineWidth = 5; c.beginPath(); c.moveTo(70, 62); c.lineTo(84, 24); c.stroke();
        c.fillStyle = "#64748b"; c.fillRect(72, 12, 20, 18);
      }, 128);
      makeBossTex("boss_william", (c) => {
        // 윌리엄: 푸른깃창 기마 · 백은 갑주 · 빛나는 창
        c.fillStyle = "#1e293b"; c.fillRect(18, 48, 54, 22);
        c.fillStyle = "#0284c7"; c.fillRect(28, 28, 28, 26);
        c.fillStyle = "#e2e8f0"; c.beginPath(); c.arc(42, 21, 10, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#38bdf8"; c.fillRect(39, 7, 6, 10);
        c.strokeStyle = "#fde047"; c.lineWidth = 4; c.beginPath(); c.moveTo(22, 46); c.lineTo(92, 28); c.stroke();
      }, 128);
      makeBossTex("boss_elliot", (c) => {
        // 엘리엇: 보라 망토 · 궁병단장 · 대궁
        c.fillStyle = "#6b21a8"; c.beginPath(); c.moveTo(48, 16); c.lineTo(72, 74); c.lineTo(24, 74); c.closePath(); c.fill();
        c.fillStyle = "#f3e8ff"; c.beginPath(); c.arc(48, 27, 10, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "#e879f9"; c.lineWidth = 4; c.beginPath(); c.arc(62, 46, 22, -1.25, 1.25); c.stroke();
        c.strokeStyle = "#fde047"; c.lineWidth = 2; c.beginPath(); c.moveTo(62, 46); c.lineTo(88, 46); c.stroke();
      }, 128);
      makeBossTex("boss_odenon", (c) => {
        // 오데논: 흑철 중보병 · 대형 방패 · 철퇴
        c.fillStyle = "#334155"; c.fillRect(26, 32, 44, 40);
        c.fillStyle = "#0f172a"; c.fillRect(14, 34, 18, 36);
        c.strokeStyle = "#f59e0b"; c.lineWidth = 2.5; c.strokeRect(14, 34, 18, 36);
        c.fillStyle = "#94a3b8"; c.beginPath(); c.arc(48, 24, 12, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "#e2e8f0"; c.lineWidth = 4; c.beginPath(); c.moveTo(70, 56); c.lineTo(84, 24); c.stroke();
      }, 128);
      makeBossTex("boss_jaina", (c) => {
        // 용기사 제이나: 용비늘 화염 갑주 · 화염 창 · 붉은 날개 장식
        c.fillStyle = "#9a3412"; c.fillRect(18, 46, 52, 24);
        c.fillStyle = "#f97316"; c.fillRect(28, 26, 28, 26);
        c.fillStyle = "#fef08a"; c.beginPath(); c.arc(42, 20, 10, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#ef4444"; c.beginPath(); c.moveTo(26, 30); c.lineTo(10, 18); c.lineTo(22, 44); c.fill();
        c.strokeStyle = "#fb923c"; c.lineWidth = 4.5; c.beginPath(); c.moveTo(24, 44); c.lineTo(92, 24); c.stroke();
      }, 128);
      makeBossTex("boss_graham", (c) => {
        // 총사령관 그라함: 황금 제국 갑옷 · 진홍 대망토 · 지휘 대검
        c.fillStyle = "#991b1b"; c.beginPath(); c.moveTo(20, 28); c.lineTo(76, 28); c.lineTo(84, 78); c.lineTo(12, 78); c.closePath(); c.fill();
        c.fillStyle = "#d97706"; c.fillRect(30, 32, 36, 36);
        c.fillStyle = "#fef08a"; c.beginPath(); c.arc(48, 22, 13, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "#fde047"; c.lineWidth = 5; c.beginPath(); c.moveTo(70, 60); c.lineTo(90, 10); c.stroke();
      }, 128);
      makeBossTex("boss_reniesa", (c) => {
        // 대마도사 르니에사: 비전 로브 · 빛나는 마법진 · 지팡이
        c.fillStyle = "#4c1d95"; c.beginPath(); c.moveTo(48, 16); c.lineTo(74, 76); c.lineTo(22, 76); c.closePath(); c.fill();
        c.fillStyle = "#fdf4ff"; c.beginPath(); c.arc(48, 26, 10, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "#e879f9"; c.lineWidth = 3; c.beginPath(); c.arc(48, 48, 26, 0, Math.PI * 2); c.stroke();
        c.strokeStyle = "#f0abfc"; c.lineWidth = 3.5; c.beginPath(); c.moveTo(72, 68); c.lineTo(76, 18); c.stroke();
      }, 128);
      makeBossTex("boss_knight", (c) => {
        c.fillStyle = "#991b1b"; c.beginPath(); c.moveTo(28, 36); c.lineTo(68, 36); c.lineTo(74, 74); c.lineTo(22, 74); c.closePath(); c.fill();
        c.fillStyle = "#475569"; c.fillRect(32, 34, 32, 32);
        c.fillStyle = "#94a3b8"; c.beginPath(); c.arc(48, 26, 13, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#ef4444"; c.fillRect(45, 8, 6, 12);
        c.strokeStyle = "#e2e8f0"; c.lineWidth = 4; c.beginPath(); c.moveTo(68, 56); c.lineTo(84, 20); c.stroke();
      });
      makeBossTex("boss_siege", (c) => {
        c.fillStyle = "#334155"; c.fillRect(22, 30, 52, 42);
        c.fillStyle = "#f97316"; c.beginPath(); c.arc(24, 34, 10, 0, Math.PI * 2); c.arc(72, 34, 10, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#1e293b"; c.beginPath(); c.arc(48, 24, 12, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#64748b"; c.fillRect(72, 16, 16, 22);
        c.strokeStyle = "#94a3b8"; c.lineWidth = 4; c.beginPath(); c.moveTo(68, 56); c.lineTo(80, 34); c.stroke();
      });
      makeBossTex("boss_cavalry", (c) => {
        c.fillStyle = "#1e293b"; c.fillRect(20, 48, 52, 22);
        c.fillStyle = "#38bdf8"; c.fillRect(28, 28, 26, 26);
        c.fillStyle = "#e2e8f0"; c.beginPath(); c.arc(42, 22, 10, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "#fde047"; c.lineWidth = 3.5; c.beginPath(); c.moveTo(26, 46); c.lineTo(88, 32); c.stroke();
      });
      makeBossTex("boss_archer", (c) => {
        c.fillStyle = "#581c87"; c.beginPath(); c.moveTo(48, 16); c.lineTo(72, 74); c.lineTo(24, 74); c.closePath(); c.fill();
        c.fillStyle = "#f3e8ff"; c.beginPath(); c.arc(48, 28, 10, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "#e879f9"; c.lineWidth = 3.5; c.beginPath(); c.arc(64, 46, 20, -1.2, 1.2); c.stroke();
      });
      makeBossTex("boss_kobold", (c) => {
        c.fillStyle = "#7c2d12"; c.fillRect(30, 34, 36, 36);
        c.fillStyle = "#b45309"; c.beginPath(); c.arc(48, 28, 12, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#fef3c7"; c.beginPath(); c.moveTo(36, 22); c.lineTo(28, 10); c.lineTo(42, 18); c.fill();
        c.beginPath(); c.moveTo(60, 22); c.lineTo(68, 10); c.lineTo(54, 18); c.fill();
        c.fillStyle = "#ef4444"; c.beginPath(); c.arc(76, 24, 6, 0, Math.PI * 2); c.fill();
      });
      makeBossTex("boss_necro", (c) => {
        c.fillStyle = "#3b0764"; c.beginPath(); c.moveTo(48, 14); c.lineTo(74, 74); c.lineTo(22, 74); c.closePath(); c.fill();
        c.fillStyle = "#0f172a"; c.beginPath(); c.arc(48, 28, 11, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#c084fc"; c.beginPath(); c.arc(44, 28, 2.5, 0, Math.PI * 2); c.arc(52, 28, 2.5, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "#a855f7"; c.lineWidth = 3; c.beginPath(); c.arc(48, 48, 26, 0, Math.PI * 2); c.stroke();
      });
      makeBossTex("boss_remi", (c) => {
        c.fillStyle = "#166534"; c.beginPath(); c.moveTo(48, 20); c.lineTo(70, 74); c.lineTo(26, 74); c.closePath(); c.fill();
        c.fillStyle = "#fef3c7"; c.beginPath(); c.arc(48, 30, 10, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#4ade80"; c.beginPath(); c.arc(24, 42, 6, 0, Math.PI * 2); c.arc(72, 42, 6, 0, Math.PI * 2); c.fill();
      });
      makeBossTex("boss_rang", (c) => {
        c.fillStyle = "#78350f"; c.fillRect(30, 34, 36, 38);
        c.fillStyle = "#fde68a"; c.beginPath(); c.ellipse(48, 20, 22, 7, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#d97706"; c.fillRect(36, 11, 24, 10);
        c.fillStyle = "#f59e0b"; c.fillRect(68, 40, 14, 14);
      });
      makeBossTex("siege_ram", (c) => {
        c.fillStyle = "#451a03"; c.fillRect(14, 34, 68, 34);
        c.fillStyle = "#78350f"; c.fillRect(18, 38, 60, 26);
        c.fillStyle = "#94a3b8"; c.beginPath(); c.moveTo(8, 51); c.lineTo(24, 40); c.lineTo(24, 62); c.closePath(); c.fill();
        c.fillStyle = "#1e293b"; c.beginPath(); c.arc(28, 70, 8, 0, Math.PI * 2); c.arc(68, 70, 8, 0, Math.PI * 2); c.fill();
      });
      makeBossTex("siege_catapult", (c) => {
        c.fillStyle = "#451a03"; c.fillRect(20, 48, 56, 20);
        c.strokeStyle = "#92400e"; c.lineWidth = 6; c.beginPath(); c.moveTo(32, 54); c.lineTo(64, 24); c.stroke();
        c.fillStyle = "#f97316"; c.beginPath(); c.arc(64, 24, 10, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#1e293b"; c.beginPath(); c.arc(28, 70, 8, 0, Math.PI * 2); c.arc(68, 70, 8, 0, Math.PI * 2); c.fill();
      });
      makeBossTex("hero_yan", (c) => {
        // Steel Knight Yan: full silver-steel plate, tower shield & greatsword
        c.fillStyle = "#475569"; c.fillRect(30, 34, 36, 36);
        c.fillStyle = "#94a3b8"; c.fillRect(34, 36, 28, 30);
        c.fillStyle = "#cbd5e1"; c.beginPath(); c.arc(48, 26, 12, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#0f172a"; c.fillRect(40, 24, 16, 4); // Visor slit
        c.fillStyle = "#64748b"; c.fillRect(18, 36, 14, 30); // Tower shield
        c.strokeStyle = "#e2e8f0"; c.lineWidth = 2; c.strokeRect(18, 36, 14, 30);
        c.strokeStyle = "#f8fafc"; c.lineWidth = 4; c.beginPath(); c.moveTo(68, 58); c.lineTo(82, 20); c.stroke();
      });
      makeBossTex("hero_venus", (c) => {
        // Venus Archon Form: radiant golden wings, halo & blazing core
        c.fillStyle = "rgba(253, 224, 71, 0.35)";
        c.beginPath(); c.moveTo(48, 44); c.lineTo(10, 18); c.lineTo(22, 54); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(48, 44); c.lineTo(86, 18); c.lineTo(74, 54); c.closePath(); c.fill();
        c.fillStyle = "#f59e0b"; c.beginPath(); c.moveTo(48, 22); c.lineTo(66, 72); c.lineTo(30, 72); c.closePath(); c.fill();
        c.fillStyle = "#fef08a"; c.beginPath(); c.arc(48, 26, 11, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "#ffffff"; c.lineWidth = 2.5; c.beginPath(); c.arc(48, 16, 14, Math.PI, 0); c.stroke();
      });
      makeBossTex("hero_katana", (c) => {
        c.fillStyle = "#0f766e"; c.beginPath(); c.moveTo(48, 18); c.lineTo(66, 72); c.lineTo(30, 72); c.closePath(); c.fill();
        c.fillStyle = "#ccfbf1"; c.beginPath(); c.arc(48, 28, 10, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "#14b8a6"; c.lineWidth = 3.5; c.beginPath(); c.arc(62, 46, 18, -1.1, 1.1); c.stroke();
      });
      makeBossTex("hero_illuen", (c) => {
        c.fillStyle = "#1d4ed8"; c.beginPath(); c.moveTo(48, 18); c.lineTo(68, 74); c.lineTo(28, 74); c.closePath(); c.fill();
        c.fillStyle = "#dbeafe"; c.beginPath(); c.arc(48, 28, 10, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#60a5fa"; c.beginPath(); c.arc(24, 40, 6, 0, Math.PI * 2); c.arc(72, 40, 6, 0, Math.PI * 2); c.fill();
      });
      makeBossTex("hero_raden", (c) => {
        c.fillStyle = "#3f6212"; c.fillRect(32, 34, 32, 36);
        c.fillStyle = "#ecfccb"; c.beginPath(); c.arc(48, 26, 10, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "#a3e635"; c.lineWidth = 3.5; c.beginPath(); c.moveTo(64, 58); c.lineTo(82, 22); c.stroke();
      });
      makeBossTex("boss_asoran", (c) => {
        c.fillStyle = "#14532d"; c.beginPath(); c.moveTo(48, 14); c.lineTo(74, 76); c.lineTo(22, 76); c.closePath(); c.fill();
        c.fillStyle = "#dcfce7"; c.beginPath(); c.arc(48, 28, 11, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "#22c55e"; c.lineWidth = 3; c.beginPath(); c.arc(48, 48, 26, 0, Math.PI * 2); c.stroke();
      });
      makeBossTex("boss_zakadi", (c) => {
        c.fillStyle = "#334155"; c.beginPath(); c.moveTo(48, 16); c.lineTo(72, 74); c.lineTo(24, 74); c.closePath(); c.fill();
        c.fillStyle = "#94a3b8"; c.beginPath(); c.arc(48, 28, 10, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "#cbd5e1"; c.lineWidth = 4; c.beginPath(); c.arc(64, 46, 21, -1.2, 1.2); c.stroke();
      });
      makeBossTex("boss_shadowguard", (c) => {
        c.fillStyle = "#1e1b4b"; c.beginPath(); c.moveTo(48, 16); c.lineTo(70, 74); c.lineTo(26, 74); c.closePath(); c.fill();
        c.fillStyle = "#a855f7"; c.beginPath(); c.arc(44, 28, 2.5, 0, Math.PI * 2); c.arc(52, 28, 2.5, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "#7e22ce"; c.lineWidth = 3.5; c.beginPath(); c.moveTo(22, 60); c.lineTo(76, 28); c.stroke();
      });

      // Multi-frame Spritesheet Animation Builder (Idle 2f + Walk 4f + Attack 3f)
      const buildAnimSheet = (key) => {
        const animKey = `${key}_anim`;
        if (this.textures.exists(animKey)) {
          if (!this.anims.exists(`${key}_idle`)) {
            this.anims.create({ key: `${key}_idle`, frames: this.anims.generateFrameNumbers(animKey, { start: 0, end: 1 }), frameRate: 3, repeat: -1 });
            this.anims.create({ key: `${key}_walk`, frames: this.anims.generateFrameNumbers(animKey, { start: 2, end: 5 }), frameRate: 9, repeat: -1 });
            this.anims.create({ key: `${key}_attack`, frames: this.anims.generateFrameNumbers(animKey, { start: 6, end: 8 }), frameRate: 14, repeat: 0 });
          }
          return;
        }
        if (!this.textures.exists(key)) return;
        const tex = this.textures.get(key);
        const src = tex.getSourceImage();
        if (!src || !src.width || !src.height) return;
        const fw = src.width, fh = src.height;
        const cv = document.createElement("canvas");
        cv.width = fw * 9; cv.height = fh;
        const ctx = cv.getContext("2d");
        const frames = [
          { dx: 0, dy: 0, sx: 1.0, sy: 1.0, rot: 0, slash: 0 },
          { dx: 0, dy: -fh * 0.025, sx: 1.02, sy: 0.97, rot: 0, slash: 0 },
          { dx: 0, dy: -fh * 0.04, sx: 1.0, sy: 1.02, rot: -0.055, slash: 0 },
          { dx: 0, dy: 0, sx: 1.03, sy: 0.97, rot: 0, slash: 0 },
          { dx: 0, dy: -fh * 0.04, sx: 1.0, sy: 1.02, rot: 0.055, slash: 0 },
          { dx: 0, dy: 0, sx: 1.03, sy: 0.97, rot: 0, slash: 0 },
          { dx: -fw * 0.04, dy: 0, sx: 0.96, sy: 1.04, rot: -0.09, slash: 0 },
          { dx: fw * 0.07, dy: -fh * 0.02, sx: 1.08, sy: 0.96, rot: 0.14, slash: 1 },
          { dx: fw * 0.03, dy: 0, sx: 1.02, sy: 0.99, rot: 0.04, slash: 0.4 }
        ];
        frames.forEach((f, idx) => {
          ctx.save();
          ctx.translate(idx * fw + fw / 2 + f.dx, fh / 2 + f.dy);
          ctx.rotate(f.rot);
          ctx.scale(f.sx, f.sy);
          ctx.drawImage(src, -fw / 2, -fh / 2, fw, fh);
          if (f.slash > 0) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.75 * f.slash})`;
            ctx.lineWidth = Math.max(2, fw * 0.04);
            ctx.beginPath();
            ctx.arc(fw * 0.14, 0, fw * 0.34, -0.95, 0.95);
            ctx.stroke();
          }
          ctx.restore();
        });
        this.textures.addSpriteSheet(animKey, cv, { frameWidth: fw, frameHeight: fh });
        if (!this.anims.exists(`${key}_idle`)) {
          this.anims.create({ key: `${key}_idle`, frames: this.anims.generateFrameNumbers(animKey, { start: 0, end: 1 }), frameRate: 3, repeat: -1 });
          this.anims.create({ key: `${key}_walk`, frames: this.anims.generateFrameNumbers(animKey, { start: 2, end: 5 }), frameRate: 9, repeat: -1 });
          this.anims.create({ key: `${key}_attack`, frames: this.anims.generateFrameNumbers(animKey, { start: 6, end: 8 }), frameRate: 14, repeat: 0 });
        }
      };
      [
        "hero_irpen", "hero_siyan", "hero_erna", "hero_kaizan", "hero_rellin", "hero_morzak",
        "hero_malek", "hero_yan", "hero_felix", "hero_johana", "hero_katana", "hero_illuen", "hero_raden", "hero_venus",
        "ally_infantry", "ally_archer", "ally_cavalry", "ally_priest", "ally_lord", "ally_staff",
        "enemy_melee", "enemy_ranged", "enemy_dragon",
        "boss_knight", "boss_siege", "boss_cavalry", "boss_archer", "boss_kobold", "boss_necro",
        "boss_remi", "boss_rang", "boss_asoran", "boss_zakadi", "boss_shadowguard",
        "boss_clark", "boss_muraga", "boss_william", "boss_elliot", "boss_odenon", "boss_jaina", "boss_graham", "boss_reniesa"
      ].forEach(buildAnimSheet);

      // 1. World TileSprites & 3-Lane Roads (with Soft Gravel Shoulders)
      this.add.tileSprite(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, "grass_tile").setDepth(-50);
      this.add.tileSprite((GATE_X - 18) / 2, WORLD_H / 2, GATE_X - 18, WORLD_H, "cobble_tile").setDepth(-45);
      const roadShoulderGfx = this.add.graphics().setDepth(-42);
      GATE_LANES.forEach((gl) => {
        roadShoulderGfx.fillStyle(0x1c1917, 0.34);
        roadShoulderGfx.fillRect(GATE_X, gl.y - 142, WORLD_W - GATE_X, 284);
        this.add.tileSprite(GATE_X + (WORLD_W - GATE_X) / 2, gl.y, WORLD_W - GATE_X, 230, "road_tile").setDepth(-40);
      });

      // Soft Feathered Biome Overlays
      const gfx = this.add.graphics().setDepth(-38);
      for (let b = 0; b < 3; b++) {
        gfx.fillStyle(0x7f1d1d, 0.08); gfx.fillRect(5600 - b * 240, 0, WORLD_W - (5600 - b * 240), 6200 + b * 220);
        gfx.fillStyle(0x4c1d95, 0.09); gfx.fillRect(6200 - b * 240, 13800 - b * 220, WORLD_W - (6200 - b * 240), WORLD_H - (13800 - b * 220));
      }
      gfx.fillStyle(0x334155, 0.16); gfx.fillRect(GATE_X, 600, 1900, WORLD_H - 1200);

      // Moat River (Animated TileSprite) & Bridges
      gfx.fillStyle(0x0f172a, 0.9); gfx.fillRect(2390, 0, 180, WORLD_H);
      this.moatWater = this.add.tileSprite(2480, WORLD_H / 2, 144, WORLD_H, "water_tile").setDepth(-36).setAlpha(0.92);
      const bridgeGfx = this.add.graphics().setDepth(-34);
      MAP_BRIDGES.forEach((b) => {
        const bh = b.yMax - b.yMin;
        // Bridge water shadow & foam ripples
        bridgeGfx.fillStyle(0x020617, 0.45);
        bridgeGfx.fillRect(2368, b.yMin + 8, 224, bh);
        bridgeGfx.fillStyle(0x7dd3fc, 0.16);
        bridgeGfx.fillRect(2376, b.yMin - 6, 208, 6);
        bridgeGfx.fillRect(2376, b.yMax, 208, 6);
        // Stone bridge deck & timber planking
        bridgeGfx.fillStyle(0x44403c, 1);
        bridgeGfx.fillRect(2370, b.yMin, 220, bh);
        bridgeGfx.fillStyle(0x57534e, 1);
        bridgeGfx.fillRect(2374, b.yMin + 10, 212, bh - 20);
        for (let px = 2382; px < 2578; px += 18) {
          bridgeGfx.lineStyle(1.5, 0x292524, 0.65);
          bridgeGfx.lineBetween(px, b.yMin + 10, px, b.yMax - 10);
        }
        // Top & bottom stone parapets + corner pillars
        bridgeGfx.fillStyle(0x78716c, 1);
        bridgeGfx.fillRect(2368, b.yMin - 4, 224, 12);
        bridgeGfx.fillRect(2368, b.yMax - 8, 224, 12);
        bridgeGfx.lineStyle(2, 0xa8a29e, 0.65);
        bridgeGfx.strokeRect(2368, b.yMin - 4, 224, 12);
        bridgeGfx.strokeRect(2368, b.yMax - 8, 224, 12);
        [[2366, b.yMin - 6], [2574, b.yMin - 6], [2366, b.yMax - 10], [2574, b.yMax - 10]].forEach(([px, py]) => {
          bridgeGfx.fillStyle(0x94a3b8, 1);
          bridgeGfx.fillRect(px, py, 16, 16);
        });
      });

      // Mires (Layered Mossy Borders & Bog Ripples)
      MAP_MIRES.forEach((m) => {
        gfx.fillStyle(0x1a2e05, 0.34);
        gfx.fillCircle(m.x, m.y, m.r + 38);
        gfx.fillStyle(0x283422, 0.62);
        gfx.fillCircle(m.x, m.y, m.r);
        gfx.lineStyle(2, 0x4d7c0f, 0.38);
        gfx.strokeCircle(m.x, m.y, m.r * 0.72);
        gfx.lineStyle(1.5, 0x65a30d, 0.28);
        gfx.strokeCircle(m.x, m.y, m.r * 0.42);
        gfx.fillStyle(0x3f6212, 0.55);
        gfx.fillEllipse(m.x - m.r * 0.32, m.y - m.r * 0.18, 22, 13);
        gfx.fillEllipse(m.x + m.r * 0.28, m.y + m.r * 0.24, 18, 11);
      });

      // Deterministic World Props (Rendered with Camera Viewport Culling for high FPS!)
      this.propGfx = this.add.graphics().setDepth(-30);
      this.worldProps = [];
      let seed = 13379;
      const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
      for (let i = 0; i < 460; i++) {
        const px = 2850 + rand() * (WORLD_W - 3100);
        const py = 160 + rand() * (WORLD_H - 320);
        if (GATE_LANES.some((gl) => Math.abs(py - gl.y) < 185)) continue;
        const inRed = px > 5600 && py < 6200;
        const inShadow = px > 6200 && py > 13800;
        const rType = rand();
        const kind = rType < 0.45 ? "tree" : (rType < 0.72 ? "rock" : (rType < 0.9 ? "bush" : "banner"));
        const col = kind === "tree" || kind === "bush"
          ? (inRed ? 0x991b1b : (inShadow ? 0x581c87 : 0x166534))
          : (kind === "rock" ? 0x475569 : (inRed || inShadow ? 0xb91c1c : 0x1d4ed8));
        this.worldProps.push({ x: px, y: py, kind, col, sz: 12 + rand() * 18 });
      }
      this.ambientTimer = 0;

      // Esendar Royal Keep (3D Layered Dais & Raised Towers) & Carpet
      gfx.fillStyle(0x020617, 0.45);
      gfx.fillRect(26, GATE_Y - 252, 186, 526); // Keep drop shadow
      gfx.fillStyle(0x1e293b, 1);
      gfx.fillRect(14, GATE_Y - 266, 184, 532);
      gfx.fillStyle(0x334155, 1);
      gfx.fillRect(18, GATE_Y - 260, 175, 514);
      gfx.lineStyle(2.5, 0x64748b, 0.9);
      gfx.strokeRect(18, GATE_Y - 260, 175, 514);
      gfx.fillStyle(0x1e3a8a, 1);
      gfx.fillRect(34, GATE_Y - 235, 142, 464);
      gfx.lineStyle(2, 0x3b82f6, 0.65);
      gfx.strokeRect(34, GATE_Y - 235, 142, 464);
      // 3D Throne Dais & Royal Carpet
      gfx.fillStyle(0x7f1d1d, 0.86);
      gfx.fillRect(190, GATE_Y - 52, GATE_X - 210, 104);
      gfx.lineStyle(3, 0xfbbf24, 0.82);
      gfx.strokeRect(190, GATE_Y - 50, GATE_X - 210, 100);
      gfx.fillStyle(0x78350f, 1);
      gfx.fillCircle(108, GATE_Y + 6, 64);
      gfx.fillStyle(0xb45309, 1);
      gfx.fillCircle(105, GATE_Y, 60);
      gfx.lineStyle(3, 0xfde047, 0.95);
      gfx.strokeCircle(105, GATE_Y, 60);

      // 3D Extruded Stone Wall & Bastion Tower Helpers
      const draw3DWall = (x, y1, y2) => {
        if (y2 <= y1) return;
        const h = y2 - y1;
        // Ground shadow cast east
        gfx.fillStyle(0x020617, 0.42);
        gfx.fillRect(x, y1 + 8, 22, h);
        // Vertical 3D wall face (east bevel)
        gfx.fillStyle(0x1e293b, 1);
        gfx.fillRect(x - 16, y1, 20, h);
        // Top stone walkway
        gfx.fillStyle(0x475569, 1);
        gfx.fillRect(x - 38, y1, 24, h);
        // Highlight & shadow rims
        gfx.fillStyle(0x94a3b8, 0.65);
        gfx.fillRect(x - 38, y1, 3, h);
        gfx.fillStyle(0x0f172a, 0.7);
        gfx.fillRect(x - 14, y1, 3, h);
        // Masonry seams & 3D crenellations (battlements)
        for (let cy = y1 + 12; cy < y2 - 14; cy += 48) {
          gfx.fillStyle(0x64748b, 0.95);
          gfx.fillRect(x - 36, cy, 12, 18);
          gfx.fillStyle(0x334155, 0.9);
          gfx.fillRect(x - 24, cy + 2, 8, 16);
          gfx.lineStyle(1, 0x0f172a, 0.6);
          gfx.lineBetween(x - 14, cy, x + 4, cy);
        }
      };
      const draw3DTower = (x, y, accentCol = 0x94a3b8) => {
        gfx.fillStyle(0x020617, 0.48);
        gfx.fillRect(x - 38, y - 14, 62, 40); // Shadow
        gfx.fillStyle(0x1e293b, 1);
        gfx.fillRect(x - 44, y - 22, 54, 42); // Lower masonry
        gfx.fillStyle(0x475569, 1);
        gfx.fillRect(x - 46, y - 28, 52, 34); // Upper turret deck
        gfx.lineStyle(2.5, accentCol, 0.9);
        gfx.strokeRect(x - 46, y - 28, 52, 34);
        gfx.fillStyle(0x334155, 1);
        gfx.fillRect(x - 34, y - 20, 28, 18); // Roof cap
      };

      // Inner Royal Keep Wall with SINGLE 3D Keep Gate at GATE_Y
      draw3DWall(GATE_X, 0, GATE_Y - 110);
      draw3DWall(GATE_X, GATE_Y + 110, WORLD_H);
      draw3DTower(GATE_X, GATE_Y - 118, 0xfbbf24);
      draw3DTower(GATE_X, GATE_Y + 118, 0xfbbf24);
      this.add.text(GATE_X - 54, GATE_Y, "👑 궁성 정문", { fontFamily: "Noto Sans KR", fontSize: "11px", fontStyle: "bold", color: "#fde68a", stroke: "#020617", strokeThickness: 3 }).setOrigin(1, 0.5).setDepth(20);

      // Outer City 3D Stone Wall (CITY_GATE_X = 2360) with 3 City Gates (북문 / 정문 / 남문)
      const sortedGates = [...GATE_LANES].sort((a, b) => a.y - b.y);
      let wallY = 0;
      sortedGates.forEach((gl) => {
        draw3DWall(CITY_GATE_X, wallY, gl.y - 110);
        draw3DTower(CITY_GATE_X, gl.y - 118, 0x38bdf8);
        draw3DTower(CITY_GATE_X, gl.y + 118, 0x38bdf8);
        wallY = gl.y + 110;
      });
      draw3DWall(CITY_GATE_X, wallY, WORLD_H);

      this.gateBarriers = GATE_LANES.map((gl) => {
        const rect = this.add.rectangle(CITY_GATE_X - 10, gl.y, 16, 214, 0x38bdf8, 0.68).setDepth(5);
        this.add.image(CITY_GATE_X - 10, gl.y, "glow").setTint(0x38bdf8).setScale(2.2, 3.2).setAlpha(0.35).setBlendMode(Phaser.BlendModes.ADD).setDepth(4);
        this.add.text(CITY_GATE_X - 54, gl.y, `🏰 도시 ${gl.name}`, { fontFamily: "Noto Sans KR", fontSize: "11px", fontStyle: "bold", color: "#bae6fd", stroke: "#020617", strokeThickness: 3 }).setOrigin(1, 0.5).setDepth(20);
        return rect;
      });

      // Mana Well & Healing Sanctuary inside Castle Courtyard
      this.manaRing = this.add.circle(MANA_WELL.x, MANA_WELL.y, MANA_WELL.r, 0x22d3ee, 0.16).setStrokeStyle(3, 0x22d3ee, 0.85).setDepth(3);
      this.add.image(MANA_WELL.x, MANA_WELL.y, "glow").setTint(0x22d3ee).setScale(1.6).setAlpha(0.45).setBlendMode(Phaser.BlendModes.ADD).setDepth(2);
      this.add.text(MANA_WELL.x, MANA_WELL.y - MANA_WELL.r - 16, "💧 마나 샘 (MP 고속 회복)", { fontFamily: "Noto Sans KR", fontSize: "12px", fontStyle: "bold", color: "#cffafe", stroke: "#020617", strokeThickness: 3 }).setOrigin(0.5).setDepth(20);

      this.healRing = this.add.circle(HEAL_SANCTUARY.x, HEAL_SANCTUARY.y, HEAL_SANCTUARY.r, 0x4ade80, 0.18).setStrokeStyle(3, 0x4ade80, 0.88).setDepth(3);
      this.add.image(HEAL_SANCTUARY.x, HEAL_SANCTUARY.y, "glow").setTint(0x4ade80).setScale(1.6).setAlpha(0.45).setBlendMode(Phaser.BlendModes.ADD).setDepth(2);
      this.add.text(HEAL_SANCTUARY.x, HEAL_SANCTUARY.y - HEAL_SANCTUARY.r - 16, "⛪ 왕실 치료소 (HP 고속 회복)", { fontFamily: "Noto Sans KR", fontSize: "12px", fontStyle: "bold", color: "#bbf7d0", stroke: "#020617", strokeThickness: 3 }).setOrigin(0.5).setDepth(20);

      this.alchemyRing = this.add.circle(ALCHEMY_ACADEMY.x, ALCHEMY_ACADEMY.y, ALCHEMY_ACADEMY.r, 0xf59e0b, 0.16).setStrokeStyle(3, 0xf59e0b, 0.85).setDepth(3);
      this.add.image(ALCHEMY_ACADEMY.x, ALCHEMY_ACADEMY.y, "glow").setTint(0xf59e0b).setScale(1.35).setAlpha(0.42).setBlendMode(Phaser.BlendModes.ADD).setDepth(2);
      this.add.text(ALCHEMY_ACADEMY.x, ALCHEMY_ACADEMY.y - ALCHEMY_ACADEMY.r - 16, "⚗️ 아카데미 · 연금술사의 집 (신속의 비약 25G)", { fontFamily: "Noto Sans KR", fontSize: "11px", fontStyle: "bold", color: "#fde68a", stroke: "#020617", strokeThickness: 3 }).setOrigin(0.5).setDepth(20);

      const drawShopStall = (sx, sy, colHex, label, radius) => {
        this.add.circle(sx, sy, radius, colHex, 0.12).setStrokeStyle(2.5, colHex, 0.82).setDepth(3);
        this.add.image(sx, sy, "glow").setTint(colHex).setScale(1.45).setAlpha(0.42).setBlendMode(Phaser.BlendModes.ADD).setDepth(2);
        this.add.ellipse(sx, sy + 26, 86, 26, 0x020617, 0.45).setDepth(3.5);
        this.add.image(sx, sy - 6, "bldg_market").setScale(0.76).setDepth(4);
        this.add.text(sx, sy - radius - 14, label, { fontFamily: "Noto Sans KR", fontSize: "11.5px", fontStyle: "bold", color: "#fef08a", stroke: "#020617", strokeThickness: 3 }).setOrigin(0.5).setDepth(20);
      };
      drawShopStall(SMITHY_INNER.x, SMITHY_INNER.y, 0xf97316, "⚒️ 궁성 대장간 · 상점 [B]", SMITHY_INNER.r);
      drawShopStall(OUTPOST_SHOP.x, OUTPOST_SHOP.y, 0x38bdf8, "🏕️ 야외 자유 상단 [B]", OUTPOST_SHOP.r);
      WORLD_SHOPS.forEach((ws) => drawShopStall(ws.x, ws.y, ws.color, `${ws.name} [B]`, ws.r));

      // Flickering Torches along all 3 Gates
      const torchYs = [];
      GATE_LANES.forEach((gl) => { torchYs.push(gl.y - 170, gl.y + 170); });
      this.torches = torchYs.map((ty) =>
        this.add.image(CITY_GATE_X - 4, ty, "glow").setTint(0xfb923c).setScale(0.95).setAlpha(0.55).setBlendMode(Phaser.BlendModes.ADD).setDepth(6)
      );

      // Static Scenery Props (Trees/Ruins outside gate)
      this.staticProps = [];
      for (let bx = 3500; bx <= 20600; bx += 1650) {
        for (let by = 780; by <= 8220; by += 1100) {
          if (Math.abs(by - GATE_Y) < 460) continue;
          const sp = this.add.image(bx, by, "prop_tree").setDepth(by * 0.01);
          this.staticProps.push({ x: bx, y: by, r: 32, sprite: sp });
        }
      }
      // Hidden Forest Bush Clearing for Remi (North-East Corner)
      const remiX = 19200, remiY = 1200;
      gfx.fillStyle(0x14532d, 0.55);
      gfx.fillCircle(remiX, remiY, 270);
      gfx.lineStyle(2.5, 0x22c55e, 0.45);
      gfx.strokeCircle(remiX, remiY, 270);
      for (let k = 0; k < 10; k++) {
        const ba = (Math.PI * 2 * k) / 10;
        const tx = remiX + Math.cos(ba) * 215, ty = remiY + Math.sin(ba) * 195;
        gfx.fillStyle(0x166534, 0.72);
        gfx.fillCircle(tx, ty, 52);
        const sp = this.add.image(tx, ty, "prop_tree").setScale(1.15).setDepth(ty * 0.01);
        this.staticProps.push({ x: tx, y: ty, r: 34, sprite: sp });
      }

      // Dynamic VFX Layer & Particle Emitters
      this.fxGfx = this.add.graphics().setDepth(9000);
      this.bloodEmitter = this.add.particles(0, 0, "spark", {
        speed: { min: 45, max: 170 },
        scale: { start: 0.75, end: 0 },
        alpha: { start: 0.95, end: 0 },
        tint: [0xef4444, 0xb91c1c, 0x991b1b],
        lifespan: 340,
        emitting: false
      }).setDepth(9500);

      this.sparkEmitter = this.add.particles(0, 0, "spark", {
        speed: { min: 70, max: 240 },
        scale: { start: 0.95, end: 0 },
        alpha: { start: 1, end: 0 },
        blendMode: "ADD",
        lifespan: 360,
        emitting: false
      }).setDepth(9600);

      this.healEmitter = this.add.particles(0, 0, "spark", {
        speedY: { min: -55, max: -20 },
        speedX: { min: -25, max: 25 },
        scale: { start: 0.7, end: 0 },
        tint: 0x4ade80,
        blendMode: "ADD",
        lifespan: 520,
        emitting: false
      }).setDepth(9550);

      // Left-click or Right-click to move, OR confirm/cancel LoL-style targeted skills
      this.input.mouse.disableContextMenu();
      let lastClickFx = 0;
      const setMoveFromPointer = (pointer) => {
        if (!gameState.running || !gameState.hero || gameState.hero.respawnTimer > 0) return;
        if (gameState.camDetached) snapCameraToHero();
        const wp = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
        gameState.moveTarget = {
          x: Math.max(210, Math.min(WORLD_W - 25, wp.x)),
          y: Math.max(30, Math.min(WORLD_H - 30, wp.y))
        };
      };
      this.input.on("pointerdown", (pointer) => {
        if (!gameState.running || !gameState.hero || gameState.hero.respawnTimer > 0) return;
        const wp = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
        gameState.pointerWorld = { x: wp.x, y: wp.y };
        if (gameState.aimSkillIdx !== null) {
          if (pointer.rightButtonDown()) {
            gameState.aimSkillIdx = null;
            return;
          }
          const idx = gameState.aimSkillIdx;
          gameState.aimSkillIdx = null;
          castSkill(idx, wp.x, wp.y, true);
          return;
        }
        if (gameState.sandboxEraseMode) {
          if (pointer.rightButtonDown()) {
            gameState.sandboxEraseMode = false;
            const eb = document.getElementById("sbBtnEraseOne");
            if (eb) { eb.textContent = "🎯 클릭 제거: OFF"; eb.style.color = "#fbbf24"; }
            return;
          }
          const eraseTarget = gameState.enemies.find((e) => e.hp > 0 && Math.hypot(e.x - wp.x, e.y - wp.y) <= (e.r || 14) + 26);
          if (eraseTarget) {
            eraseTarget.hp = 0;
            if (gameState.inspectUnit === eraseTarget) gameState.inspectUnit = null;
            this.spawnRingVfx(eraseTarget.x, eraseTarget.y, (eraseTarget.r || 14) + 18, 0xef4444, 240, false);
            this.spawnFloatText(eraseTarget.x, eraseTarget.y - 20, `🗑️ ${eraseTarget.name} 제거`, "#f87171");
          }
          return;
        }
        if (!pointer.rightButtonDown()) {
          const clickedEnemy = gameState.enemies.find((e) => e.hp > 0 && Math.hypot(e.x - wp.x, e.y - wp.y) <= (e.r || 14) + 24);
          if (clickedEnemy) {
            gameState.inspectUnit = clickedEnemy;
            gameState.targetUnit = clickedEnemy.isNeutral ? clickedEnemy : null;
            this.spawnRingVfx(clickedEnemy.x, clickedEnemy.y, (clickedEnemy.r || 14) + 12, 0xf87171, 200, false);
            return;
          }
          gameState.inspectUnit = null;
        }
        const clickedNeutral = gameState.enemies.find((e) => e.isNeutral && e.hp > 0 && Math.hypot(e.x - wp.x, e.y - wp.y) <= (e.r || 14) + 22);
        gameState.targetUnit = clickedNeutral || null;
        setMoveFromPointer(pointer);
        const now = performance.now();
        if (now - lastClickFx > 110) {
          lastClickFx = now;
          this.sparkEmitter.setParticleTint(0x38bdf8);
          this.sparkEmitter.emitParticleAt(gameState.moveTarget.x, gameState.moveTarget.y, 4);
        }
      });
      this.input.on("pointermove", (pointer) => {
        const wp = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
        gameState.pointerWorld = { x: wp.x, y: wp.y };
        if (pointer.isDown && gameState.aimSkillIdx === null) setMoveFromPointer(pointer);
      });
      this.input.on("wheel", (pointer, gameObjects, deltaX, deltaY) => {
        if (!gameState.running) return;
        if (pointer.event && pointer.event.target !== this.game.canvas) return;
        const base = typeof gameState.userZoom === "number" ? gameState.userZoom : 0.66;
        const factor = deltaY > 0 ? 0.9 : 1.1;
        gameState.userZoom = Math.max(0.28, Math.min(1.8, +(base * factor).toFixed(3)));
      });

      if (!this.textures.exists("erna_vignette")) {
        const vt = this.textures.createCanvas("erna_vignette", 1024, 1024);
        const vctx = vt.getContext();
        const grad = vctx.createRadialGradient(512, 512, 110, 512, 512, 470);
        grad.addColorStop(0.0, "rgba(2, 6, 23, 0.0)");
        grad.addColorStop(0.4, "rgba(2, 6, 23, 0.14)");
        grad.addColorStop(0.75, "rgba(2, 6, 23, 0.42)");
        grad.addColorStop(1.0, "rgba(2, 6, 23, 0.60)");
        vctx.fillStyle = grad;
        vctx.fillRect(0, 0, 1024, 1024);
        vt.refresh();
      }
      this.ernaFog = this.add.image(0, 0, "erna_vignette").setScale(2.5).setDepth(9900).setVisible(false);
    }

    triggerHitstop(sec = 0.04) {
      gameState.hitstopTimer = Math.max(gameState.hitstopTimer, sec);
    }

    spawnFloatText(x, y, text, color = "#ffffff", big = false) {
      this.activeFloats = (this.activeFloats || 0);
      if (this.activeFloats >= (big ? 36 : 26)) return;
      this.activeFloats += 1;
      if (big === "counter") {
        const nt = this.add.text(x, y, text, {
          fontFamily: "Cinzel, Noto Sans KR",
          fontSize: "26px",
          fontStyle: "bold",
          color,
          stroke: "#020617",
          strokeThickness: 6,
          shadow: { offsetX: 0, offsetY: 0, color: "#fde047", blur: 10, fill: true }
        }).setOrigin(0.5).setScale(1.95).setDepth(9960);
        this.tweens.add({
          targets: nt,
          scale: 1.1,
          y: y - 14,
          duration: 240,
          ease: "Back.easeOut",
          onComplete: () => {
            this.tweens.add({
              targets: nt,
              alpha: 0,
              y: y - 24,
              duration: 420,
              ease: "Cubic.easeIn",
              onComplete: () => {
                this.activeFloats = Math.max(0, (this.activeFloats || 1) - 1);
                nt.destroy();
              }
            });
          }
        });
        return;
      }
      if (big === "crit") {
        const ct = this.add.text(x + 8, y - 14, text, {
          fontFamily: "Cinzel, Noto Sans KR",
          fontSize: "11px",
          fontStyle: "bold italic",
          color,
          stroke: "#020617",
          strokeThickness: 3
        }).setOrigin(0.5).setAngle(-35).setDepth(9860);
        this.tweens.add({
          targets: ct,
          x: x + 18,
          y: y - 34,
          alpha: 0,
          duration: 480,
          ease: "Cubic.easeOut",
          onComplete: () => {
            this.activeFloats = Math.max(0, (this.activeFloats || 1) - 1);
            ct.destroy();
          }
        });
        return;
      }
      const isUltText = Boolean(big) && /천부인|몰아치는 천둥|흉성 정화|금빛 참살|4중쌍의 검|작열하는 낙뢰|천지개벽|개양|금성 강림|🌟 강림|절망의 군단|황혼 걷기|드래곤 크래셔|사무치는 광기|천상의 심판|레인 샤워|아스트랄|유성우|난도질 폭풍|사슬 난무/.test(String(text));
      const t = this.add.text(x, y, text, {
        fontFamily: isUltText ? "Cinzel, Noto Sans KR" : "Noto Sans KR",
        fontSize: isUltText ? "24px" : (big ? "14px" : "12px"),
        fontStyle: "bold",
        color,
        stroke: "#020617",
        strokeThickness: isUltText ? 6 : (big ? 4 : 3),
        backgroundColor: isUltText ? "rgba(2, 6, 23, 0.76)" : null,
        padding: isUltText ? { left: 9, right: 9, top: 3, bottom: 3 } : undefined,
        shadow: isUltText ? { offsetX: 0, offsetY: 2, color: "#000000", blur: 6, fill: true } : undefined
      }).setOrigin(0.5).setDepth(isUltText ? 9950 : (big ? 9830 : 9780));
      if (isUltText) {
        t.setScale(1.38);
        this.tweens.add({
          targets: t,
          y: y - 44,
          scale: 1.05,
          duration: 620,
          ease: "Back.easeOut",
          onComplete: () => {
            this.tweens.add({
              targets: t,
              y: y - 60,
              alpha: 0,
              duration: 580,
              ease: "Cubic.easeIn",
              onComplete: () => {
                this.activeFloats = Math.max(0, (this.activeFloats || 1) - 1);
                t.destroy();
              }
            });
          }
        });
      } else {
        if (big) t.setScale(1.12);
        this.tweens.add({
          targets: t,
          y: y - 30,
          alpha: 0,
          scale: 1.0,
          duration: big ? 680 : 500,
          ease: "Cubic.easeOut",
          onComplete: () => {
            this.activeFloats = Math.max(0, (this.activeFloats || 1) - 1);
            t.destroy();
          }
        });
      }
    }

    spawnSlashVfx(x, y, angle, radius, colorHex = 0x38bdf8) {
      const sl = this.add.image(x, y, "slash")
        .setRotation(angle)
        .setScale((radius / 38) * 1.2)
        .setTint(colorHex)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(9400);
      const slCore = this.add.image(x, y, "slash")
        .setRotation(angle)
        .setScale((radius / 46) * 0.95)
        .setTint(0xffffff)
        .setAlpha(0.85)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(9405);
      const gl = this.add.image(x, y, "glow")
        .setTint(colorHex)
        .setScale(radius / 50)
        .setAlpha(0.65)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(9395);
      this.tweens.add({
        targets: [sl, slCore, gl],
        alpha: 0,
        scaleX: sl.scaleX * 1.32,
        scaleY: sl.scaleY * 1.32,
        duration: 220,
        ease: "Cubic.easeOut",
        onComplete: () => { sl.destroy(); slCore.destroy(); gl.destroy(); }
      });
    }

    spawnRingVfx(x, y, radius, colorHex = 0x38bdf8, dur = 380, heavy = false) {
      // 1. Additive Bloom Core Flash
      const glow = this.add.image(x, y, "glow")
        .setTint(colorHex)
        .setScale((radius / 48) * (heavy ? 1.65 : 1.18))
        .setAlpha(heavy ? 0.9 : 0.68)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(9340);
      this.tweens.add({
        targets: glow, alpha: 0, scale: glow.scale * 1.4, duration: dur, ease: "Cubic.easeOut",
        onComplete: () => glow.destroy()
      });

      // 2. Multi-Layered Shockwave + Inner Magic Rune Polygon
      const gfx = this.add.graphics({ x, y }).setDepth(9360);
      gfx.lineStyle(heavy ? 5 : 3.2, colorHex, 0.95);
      gfx.strokeCircle(0, 0, radius);
      gfx.fillStyle(colorHex, heavy ? 0.24 : 0.14);
      gfx.fillCircle(0, 0, radius);
      gfx.lineStyle(2.2, 0xffffff, 0.9);
      gfx.strokeCircle(0, 0, radius * 0.66);
      gfx.lineStyle(1.5, colorHex, 0.7);
      gfx.strokeCircle(0, 0, radius * 0.36);
      // Geometric Starburst / Rune Spokes
      const spokes = heavy ? 8 : 6;
      for (let i = 0; i < spokes; i++) {
        const a = (Math.PI * 2 * i) / spokes;
        const aNext = (Math.PI * 2 * (i + 1)) / spokes;
        gfx.lineBetween(Math.cos(a) * radius * 0.22, Math.sin(a) * radius * 0.22, Math.cos(a) * radius * 0.96, Math.sin(a) * radius * 0.96);
        gfx.lineBetween(Math.cos(a) * radius * 0.66, Math.sin(a) * radius * 0.66, Math.cos(aNext) * radius * 0.66, Math.sin(aNext) * radius * 0.66);
      }
      gfx.setScale(0.22);
      this.tweens.add({
        targets: gfx,
        scale: 1.08,
        angle: heavy ? 65 : 38,
        alpha: 0,
        duration: dur,
        ease: "Cubic.easeOut",
        onComplete: () => gfx.destroy()
      });

      // 3. Particle Spark Burst
      if (this.sparkEmitter) {
        this.sparkEmitter.setParticleTint(colorHex);
        this.sparkEmitter.emitParticleAt(x, y, heavy ? 22 : 12);
      }
    }

    spawnBeamVfx(x1, y1, x2, y2, width = 18, colorHex = 0x38bdf8, dur = 260) {
      const gfx = this.add.graphics().setDepth(9380).setBlendMode(Phaser.BlendModes.ADD);
      gfx.lineStyle(width, colorHex, 0.42);
      gfx.lineBetween(x1, y1, x2, y2);
      gfx.lineStyle(Math.max(3, width * 0.42), colorHex, 0.92);
      gfx.lineBetween(x1, y1, x2, y2);
      gfx.lineStyle(Math.max(2, width * 0.2), 0xffffff, 0.95);
      gfx.lineBetween(x1, y1, x2, y2);
      this.tweens.add({
        targets: gfx, alpha: 0, duration: dur, ease: "Cubic.easeOut",
        onComplete: () => gfx.destroy()
      });
    }

    spawnPillarVfx(x, y, radius = 90, colorHex = 0xfde047, dur = 420) {
      const gfx = this.add.graphics({ x, y }).setDepth(9375).setBlendMode(Phaser.BlendModes.ADD);
      gfx.fillStyle(colorHex, 0.28);
      gfx.fillRect(-radius * 0.42, -320, radius * 0.84, 320);
      gfx.fillStyle(0xffffff, 0.48);
      gfx.fillRect(-radius * 0.16, -320, radius * 0.32, 320);
      gfx.lineStyle(3, colorHex, 0.95);
      gfx.strokeCircle(0, 0, radius);
      gfx.setScale(1.15, 0.2);
      this.tweens.add({
        targets: gfx, scaleX: 1, scaleY: 1, alpha: 0, duration: dur, ease: "Cubic.easeOut",
        onComplete: () => gfx.destroy()
      });
      if (this.sparkEmitter) {
        this.sparkEmitter.setParticleTint(colorHex);
        this.sparkEmitter.emitParticleAt(x, y, 16);
      }
    }

    animateHeroCast(kind = "lunge", angle = 0) {
      const sp = gameState.hero?.vis?.sprite;
      if (!sp) return;
      this.tweens.killTweensOf(sp);
      const baseScale = gameState.hero?.transformed ? 1.15 : 0.9;
      sp.setScale(baseScale).setAngle(0);
      if (kind === "spin") {
        this.tweens.add({
          targets: sp, angle: 360, scaleX: baseScale * 1.18, scaleY: baseScale * 1.18, duration: 240, ease: "Cubic.easeOut",
          onComplete: () => { if (sp.scene) sp.setAngle(0).setScale(baseScale); }
        });
      } else if (kind === "lunge") {
        sp.setScale(baseScale * 1.24, baseScale * 0.84);
        this.tweens.add({
          targets: sp, x: sp.x + Math.cos(angle) * 14, y: sp.y + Math.sin(angle) * 14,
          scaleX: baseScale, scaleY: baseScale, duration: 170, ease: "Back.easeOut"
        });
      } else {
        sp.setScale(baseScale * 0.88, baseScale * 1.22);
        this.tweens.add({
          targets: sp, scaleX: baseScale, scaleY: baseScale, duration: 200, ease: "Back.easeOut"
        });
      }
    }

    createEntityVisual(spriteKey, x, y, scale = 1.0, tint = null, alpha = 1.0) {
      const shadow = this.add.ellipse(x, y + 14 * scale, 26 * scale, 11 * scale, 0x000000, 0.44).setDepth(y * 0.01 - 1);
      const animTex = `${spriteKey}_anim`;
      const useAnim = this.textures.exists(animTex);
      const sprite = useAnim
        ? this.add.sprite(x, y, animTex, 0).setScale(scale).setAlpha(alpha).setDepth(y * 0.01)
        : this.add.image(x, y, spriteKey).setScale(scale).setAlpha(alpha).setDepth(y * 0.01);
      if (useAnim && this.anims.exists(`${spriteKey}_idle`)) sprite.play(`${spriteKey}_idle`, true);
      if (tint !== null) sprite.setTint(tint);
      return { shadow, sprite, animBaseKey: useAnim ? spriteKey : null };
    }

    destroyEntityVisual(ent) {
      if (!ent) return;
      if (ent.sprite) ent.sprite.destroy();
      if (ent.shadow) ent.shadow.destroy();
      if (ent.halo) ent.halo.destroy();
      if (ent.hpBarBg) ent.hpBarBg.destroy();
      if (ent.hpBarFill) ent.hpBarFill.destroy();
      if (ent.label) ent.label.destroy();
    }

    update(time, delta) {
      if (!gameState.running) return;
      const cam = this.cameras.main;
      const targetZoom = typeof gameState.userZoom === "number" ? gameState.userZoom : 0.66;
      if (gameState.devPaused) {
        cam.setZoom(cam.zoom + (targetZoom - cam.zoom) * 0.25);
        this.renderWorldVisuals();
        this.drawMinimap();
        syncHud();
        return;
      }
      const baseDt = Math.min(0.05, delta / 1000);
      const rawDt = baseDt * gameState.speedMult;
      gameState.realPlayTime = (gameState.realPlayTime || 0) + baseDt;
      gameState.gamePlayTime = (gameState.gamePlayTime || 0) + rawDt;

      // Dynamic Camera Focus toward Engaged Boss
      const h = gameState.hero;
      if (!gameState.camDetached && !gameState.recallState && h && h.respawnTimer <= 0) {
        const eb = getEngagedBoss();
        const targetOffX = eb ? Math.max(-220, Math.min(220, -(eb.x - h.x) * 0.24)) : 0;
        const targetOffY = eb ? Math.max(-160, Math.min(160, -(eb.y - h.y) * 0.24)) : 0;
        cam.followOffset.x += (targetOffX - cam.followOffset.x) * Math.min(1, baseDt * 4.5);
        cam.followOffset.y += (targetOffY - cam.followOffset.y) * Math.min(1, baseDt * 4.5);
      }
      cam.setZoom(cam.zoom + (targetZoom - cam.zoom) * Math.min(1, baseDt * 10));

      // Animate moat water, GPU biome atmosphere shader, and localized ambient particles
      if (this.moatWater) this.moatWater.tilePositionY += 22 * rawDt;
      if (this.atmoPipe) {
        const cam = this.cameras.main;
        const cx = cam.midPoint.x, cy = cam.midPoint.y;
        const inRed = cx > 5600 && cy < 6200;
        const inShadow = cx > 6200 && cy > 13800;
        const hasBoss = gameState.enemies.some((e) => e.isBoss && (!e.isNeutral || e.hostile));
        const tr = inRed ? 1.08 : (inShadow ? 0.91 : 1.0);
        const tg = inRed ? 0.92 : (inShadow ? 0.89 : 1.0);
        const tb = inRed ? 0.88 : (inShadow ? 1.09 : 1.0);
        const tv = (inRed || inShadow ? 0.27 : 0.18) + (hasBoss ? 0.08 : 0);
        this.atmoPipe.tintR += (tr - this.atmoPipe.tintR) * Math.min(1, baseDt * 3);
        this.atmoPipe.tintG += (tg - this.atmoPipe.tintG) * Math.min(1, baseDt * 3);
        this.atmoPipe.tintB += (tb - this.atmoPipe.tintB) * Math.min(1, baseDt * 3);
        this.atmoPipe.vignette += (tv - this.atmoPipe.vignette) * Math.min(1, baseDt * 3);
      }
      this.ambientTimer = (this.ambientTimer || 0) - rawDt;
      if (this.ambientTimer <= 0 && this.sparkEmitter) {
        this.ambientTimer = 0.26;
        const wv = this.cameras.main.worldView;
        const ax = wv.x + Math.random() * wv.width;
        const ay = wv.y + Math.random() * wv.height;
        const col = (ax > 5600 && ay < 6200) ? 0xf97316 : ((ax > 6200 && ay > 13800) ? 0xa855f7 : 0xfde047);
        this.sparkEmitter.setParticleTint(col);
        this.sparkEmitter.emitParticleAt(ax, ay, 1);
      }

      // Ambient pulse even during hitstop
      const tSec = time * 0.001;
      this.torches.forEach((tr, i) => tr.setAlpha(0.45 + Math.sin(tSec * 12 + i * 2) * 0.18));
      this.manaRing.setScale(0.96 + Math.sin(tSec * 3.5) * 0.04);
      this.healRing.setScale(0.96 + Math.sin(tSec * 3.2 + 1) * 0.04);
      this.gateBarriers.forEach((gb, i) => {
        const g = gameState.gates[i];
        gb.setVisible(!g || !g.destroyed);
        gb.setAlpha(0.55 + Math.sin(tSec * 5) * 0.18);
      });

      // Hitstop freeze frame (0.04s) for crunchy impact feel!
      if (gameState.hitstopTimer > 0) {
        gameState.hitstopTimer -= Math.min(0.05, delta / 1000);
        return;
      }

      this.stepSimulation(rawDt);
      this.renderWorldVisuals();
      this.drawMinimap();
      syncHud();
    }

    stepSimulation(dt) {
      const h = gameState.hero;
      if (!h) return;

      // 1. Hero Controls & Regen
      if (h.respawnTimer > 0) {
        h.respawnTimer -= dt;
        if (h.respawnTimer <= 0) {
          h.hp = h.maxHp;
          h.mp = h.maxMp;
          h.x = GATE_X + 60;
          h.y = GATE_Y;
          h.invulnTimer = 3.0;
          this.spawnRingVfx(h.x, h.y, 70, 0x4ade80, 420);
          this.spawnFloatText(h.x, h.y - 24, "영웅 부활! (3초 무적)", "#4ade80", true);
        }
      } else {
        if (h.felixRainState) {
          const fr = h.felixRainState;
          fr.timer -= dt;
          fr.tickCd -= dt;
          const dx = gameState.pointerWorld.x - h.x;
          const dy = gameState.pointerWorld.y - h.y;
          const d = Math.hypot(dx, dy) || 1;
          const clamped = Math.min(580, d);
          fr.tx = h.x + (dx / d) * clamped;
          fr.ty = h.y + (dy / d) * clamped;
          h.facing = Math.atan2(fr.ty - h.y, fr.tx - h.x);
          if (fr.tickCd <= 0) {
            fr.tickCd = 0.15;
            fr.burstCount += 1;
            const jx = fr.tx + (Math.random() * 44 - 22);
            const jy = fr.ty + (Math.random() * 44 - 22);
            window.AudioSys.play(fr.burstCount % 3 === 1 ? "crit" : "bow");
            this.cameras.main.shake(45, 0.003);
            this.spawnRingVfx(jx, jy, 125, 0x10b981, 240, fr.burstCount % 3 === 1);
            this.sparkEmitter.setParticleTint(0x4ade80);
            this.sparkEmitter.emitParticleAt(jx, jy, 8);
            for (let k = -1; k <= 1; k++) {
              const angA = Math.atan2(jy - h.y, jx - h.x) + k * 0.08;
              gameState.projectiles.push({
                x: h.x, y: h.y, vx: Math.cos(angA) * 920, vy: Math.sin(angA) * 920,
                dmg: h.atk * 0.35 + 10, color: 0x4ade80, r: 4, life: 0.48, fromHero: true
              });
            }
            gameState.enemies.forEach((e) => {
              if (Math.hypot(e.x - jx, e.y - jy) <= 128) damageEnemy(e, h.atk * 0.95 + 28, true, fr.burstCount % 3 === 1);
            });
          }
          if (fr.timer <= 0) h.felixRainState = null;
        } else {
        h._simTime = (h._simTime || 0) + dt;
        recordHeroHpHistory(h);
        if (h.id === "erna" && h.arbiterTimer > 0) {
          gameState.moveTarget = null;
          h.hp = h.maxHp;
          h.mp = h.maxMp;
          h.arbiterWanderTimer = (h.arbiterWanderTimer || 0) - dt;
          if (!h.arbiterWanderTarget || h.arbiterWanderTimer <= 0 || Math.hypot(h.arbiterWanderTarget.x - h.x, h.arbiterWanderTarget.y - h.y) < 52) {
            h.arbiterWanderTimer = 1.65 + Math.random() * 1.15;
            const nearE = gameState.enemies.filter((e) => e.hp > 0 && !e.isBase && !(e.isNeutral && !e.hostile) && Math.hypot(e.x - h.x, e.y - h.y) <= 620);
            let wx, wy;
            if (nearE.length > 0 && Math.random() < 0.75) {
              const pick = nearE[Math.floor(Math.random() * nearE.length)];
              wx = pick.x + (Math.random() * 280 - 140);
              wy = pick.y + (Math.random() * 280 - 140);
            } else {
              wx = h.x + (Math.random() * 720 - 360);
              wy = h.y + (Math.random() * 520 - 260);
            }
            h.arbiterWanderTarget = {
              x: Math.max(260, Math.min(WORLD_W - 60, wx)),
              y: Math.max(80, Math.min(WORLD_H - 80, wy))
            };
          }
          const wdx = h.arbiterWanderTarget.x - h.x;
          const wdy = h.arbiterWanderTarget.y - h.y;
          const desiredAng = Math.atan2(wdy, wdx);
          let diff = desiredAng - (h.facing || 0);
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          h.facing = (h.facing || 0) + diff * Math.min(1, dt * 4.0);
          const wspd = h.speed * 1.85;
          h.x += Math.cos(h.facing) * wspd * dt;
          h.y += Math.sin(h.facing) * wspd * dt;
        }
        if (h.id === "rellin" && gameState.despairZone) {
          h.r1Hold = Boolean(gameState.keys.KeyZ || gameState.keys.Digit1 || h._uiR1Hold);
          h.r2Hold = Boolean(gameState.keys.KeyX || gameState.keys.Digit2 || h._uiR2Hold);
          const wasTwilight = Boolean(h.twilightWalk);
          h.twilightWalk = Boolean(h.r1Hold && h.r2Hold && gameState.keys.KeyR);
          if (h.twilightWalk && !wasTwilight) {
            this.spawnRingVfx(h.x, h.y, 170, 0x6366f1, 480, true);
            this.spawnFloatText(h.x, h.y - 34, "🌑 황혼 걷기!", "#a5b4fc", true);
            showStory("🌑 렐린이 저 너머의 황혼을 잠시 맛봅니다.");
          }
        } else {
          h.r1Hold = false;
          h.r2Hold = false;
          h.twilightWalk = false;
        }
        const radenNearBattle = h.id === "raden" && gameState.enemies.some((e) => e.hp > 0 && !(e.isNeutral && !e.hostile) && Math.hypot(e.x - h.x, e.y - h.y) <= 460);
        const radenMoveMult = (h.id === "raden" && !radenNearBattle) ? 1.22 : 1.0;
        h.radenNearBattle = radenNearBattle;
        const rellinHoldSlow = h.twilightWalk ? 1.0 : ((h.r1Hold && h.r2Hold) ? 0.74 : ((h.r1Hold || h.r2Hold) ? 0.86 : 1.0));
        if (h.id === "erna" && h.arbiterTimer > 0) {
          // 강림 중 조종 불가
        } else if (h.castLockTimer > 0) {
          h.castLockTimer = Math.max(0, h.castLockTimer - dt);
        } else {
        let mx = 0, my = 0;
        if (gameState.keys.ArrowLeft) mx -= 1;
        if (gameState.keys.ArrowRight) mx += 1;
        if (gameState.keys.ArrowUp) my -= 1;
        if (gameState.keys.ArrowDown) my += 1;
        if (mx !== 0 || my !== 0) {
          if (gameState.camDetached) snapCameraToHero();
          gameState.moveTarget = null;
          const len = Math.hypot(mx, my);
          const spd = h.speed * (h.speedBuffTimer > 0 ? (h.speedBoostMult || 1.32) : 1) * (h.slowTimer > 0 ? (h.slowMult || 0.7) : 1) * rellinHoldSlow * radenMoveMult;
          h.x += (mx / len) * spd * dt;
          h.y += (my / len) * spd * dt;
          h.facing = Math.atan2(my, mx);
        } else if (gameState.moveTarget) {
          const dx = gameState.moveTarget.x - h.x;
          const dy = gameState.moveTarget.y - h.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 10) {
            gameState.moveTarget = null;
          } else {
            const spd = h.speed * (h.speedBuffTimer > 0 ? (h.speedBoostMult || 1.32) : 1) * (h.slowTimer > 0 ? (h.slowMult || 0.7) : 1) * rellinHoldSlow * radenMoveMult;
            h.x += (dx / dist) * spd * dt;
            h.y += (dy / dist) * spd * dt;
            h.facing = Math.atan2(dy, dx);
          }
        }
        }
        }
        resolvePosition(h, 16, true);
      }

      h.manaRegenBlockTimer = Math.max(0, (h.manaRegenBlockTimer || 0) - dt);
      if (!(h.manaRegenBlockTimer > 0) && !(h.id === "erna" && h.ernaScoutOn && !(h.arbiterTimer > 0))) {
        const mpRate = h.id === "rellin" ? (0.6 + (h.manaLv || 0) * 0.25) : (3.0 + (h.manaLv || 0) * 0.6);
        h.mp = Math.min(h.maxMp, h.mp + mpRate * dt);
      }
      h.hpPotCd = Math.max(0, (h.hpPotCd || 0) - dt);
      h.mpPotCd = Math.max(0, (h.mpPotCd || 0) - dt);
      if (h.hasAegisArmor && h.respawnTimer <= 0) {
        h.aegisTimer = (h.aegisTimer || 0) - dt;
        if (h.aegisTimer <= 0) {
          h.aegisTimer = 90.0;
          h.shield = (h.shield || 0) + 120;
          this.spawnRingVfx(h.x, h.y, 75, 0x38bdf8, 320, false);
          this.spawnFloatText(h.x, h.y - 28, "🛡️ 수호의 성갑 (+120 보호막)", "#7dd3fc");
        }
      }
      const shieldCap = (h.maxShield && h.maxShield > 0) ? h.maxShield : h.maxHp;
      if ((h.shield || 0) > shieldCap) {
        h.shield = shieldCap;
      }
      h.atkTimer = Math.max(0, h.atkTimer - dt);
      if (h.id === "yan" && h.respawnTimer <= 0 && h.hp > 0 && h.hp < h.maxHp) {
        h.hp = Math.min(h.maxHp, h.hp + 4.0 * dt);
      }
      if (h.id === "erna" && h.respawnTimer <= 0 && h.hp > 0) {
        if (h.ernaScoutOn) {
          h.ernaScoutTimer = (h.ernaScoutTimer ?? 3.0) - dt;
          if (h.ernaScoutTimer <= 0) {
            const targetE = findNearestEnemy(h.x, h.y, 460);
            if (targetE) {
              h.ernaScoutTimer = 3.0;
              window.AudioSys.play("magic");
              const arbMult = h.arbiterTimer > 0 ? 2.1 : 1.0;
              const deerMult = h.deerBuffTimer > 0 ? 1.55 : 1.0;
              const dmg = (h.atk * 5.2 + 75) * arbMult * deerMult;
              const col = h.deerBuffTimer > 0 ? 0xe0f2fe : 0xfde047;
              this.spawnBeamVfx(h.x, h.y - 22, targetE.x, targetE.y, 14, col, 220);
              this.spawnRingVfx(targetE.x, targetE.y, 145, col, 280, false);
              gameState.enemies.forEach((oe) => {
                if (oe.hp > 0 && !(oe.isNeutral && !oe.hostile) && Math.hypot(oe.x - targetE.x, oe.y - targetE.y) <= 145) {
                  damageEnemy(oe, dmg, true, true);
                }
              });
            } else {
              h.ernaScoutTimer = 0.25;
            }
          }
        }
        const boxHalf = 210;
        const hasEnemyInBox = gameState.enemies.some((e) => e.hp > 0 && !e.isBase && !(e.isNeutral && !e.hostile) && Math.abs(e.x - h.x) <= boxHalf && Math.abs(e.y - h.y) <= boxHalf);
        if (hasEnemyInBox) {
          h.ernaGasTimer = (h.ernaGasTimer ?? 2.0) - dt;
          if (h.ernaGasTimer <= 0) {
            h.ernaGasTimer = 3.0 + Math.random() * 2.0;
            if (!gameState.ernaGasOrbs) gameState.ernaGasOrbs = [];
            const gx = h.x + (Math.random() * 2 - 1) * (boxHalf - 28);
            const gy = h.y + (Math.random() * 2 - 1) * (boxHalf - 28);
            gameState.ernaGasOrbs.push({ x: gx, y: gy, rem: 3.0, maxDur: 3.0, r: 24 });
            this.spawnRingVfx(gx, gy, 32, 0x38bdf8, 220, false);
          }
        }
      }
      if (gameState.ernaGasOrbs && gameState.ernaGasOrbs.length > 0) {
        for (let gi = gameState.ernaGasOrbs.length - 1; gi >= 0; gi--) {
          const orb = gameState.ernaGasOrbs[gi];
          orb.rem -= dt;
          const stepped = h.id === "erna" && h.respawnTimer <= 0 && Math.hypot(h.x - orb.x, h.y - orb.y) <= 34;
          if (stepped || orb.rem <= 0) {
            if (stepped) {
              h.mp = Math.min(h.maxMp, h.mp + 10);
              window.AudioSys.play("heal");
              this.spawnFloatText(orb.x, orb.y - 22, "+10 MP (길잡이)", "#60a5fa");
            }
            // 별가루처럼 부서져서 사라짐
            if (this.sparkEmitter) {
              this.sparkEmitter.setParticleTint(stepped ? 0x60a5fa : 0xe0f2fe);
              this.sparkEmitter.emitParticleAt(orb.x, orb.y, 14);
            }
            this.spawnRingVfx(orb.x, orb.y, stepped ? 46 : 36, stepped ? 0x38bdf8 : 0xbae6fd, 240, false);
            gameState.ernaGasOrbs.splice(gi, 1);
          }
        }
      }
      if (h.id === "johana" && h.respawnTimer <= 0 && h.hp > 0) {
        h.johanaBlessTimer = (h.johanaBlessTimer ?? 5.0) - dt;
        if (h.johanaBlessTimer <= 0) {
          h.johanaBlessTimer = 5.0;
          h.hp = Math.min(h.maxHp, h.hp + 14);
          gameState.allies.forEach((a) => {
            if (Math.hypot(a.x - h.x, a.y - h.y) <= 260) a.hp = Math.min(a.maxHp, a.hp + 14);
          });
          this.spawnRingVfx(h.x, h.y, 140, 0xfef08a, 240, false);
        }
      }
      if ((h.id === "katana" || h.id === "felix") && h.respawnTimer <= 0) {
        h.katanaTrapTimer = (h.katanaTrapTimer ?? 3.0) - dt;
        if (h.katanaTrapTimer <= 0) {
          h.katanaTrapTimer = 10.0;
          if (!gameState.katanaTraps) gameState.katanaTraps = [];
          gameState.katanaTraps.push({ x: h.x, y: h.y, r: 95, life: 40.0 });
          if (gameState.katanaTraps.length > 6) gameState.katanaTraps.shift();
          this.spawnRingVfx(h.x, h.y, 44, 0x14b8a6, 260, false);
          this.spawnFloatText(h.x, h.y - 22, "🕸️ 덫 설치", "#2dd4bf");
        }
        if (h.katanaUnstealthBlink > 0) {
          h.katanaUnstealthBlink = Math.max(0, h.katanaUnstealthBlink - dt);
        }
        if (h.stealthTimer > 0) {
          h.stealthTimer -= dt;
          if (h.stealthTimer <= 0) {
            h.stealthTimer = 0;
            h.katanaUnstealthBlink = 0;
            h.invulnTimer = Math.max(h.invulnTimer || 0, 1.0);
            h.katanaExecuteReady = true;
            h.katanaExecuteTimer = 12.0;
            h.cds[3] = 0;
            this.spawnFloatText(h.x, h.y - 26, "은신 해제 · 1초 무적 · [R] 숨통 끊기 개방!", "#2dd4bf", true);
          }
        }
        if (h.katanaExecuteReady && h.katanaExecuteTimer > 0) {
          h.katanaExecuteTimer -= dt;
          if (h.katanaExecuteTimer <= 0) {
            h.katanaExecuteReady = false;
            h.katanaMissionReady = false;
            h.katanaExecuteTimer = 0;
            h.cds[3] = 16;
            this.spawnFloatText(h.x, h.y - 24, "숨통 끊기 대기 만료", "#94a3b8");
          }
        }
      }
      if (gameState.katanaTraps && gameState.katanaTraps.length > 0) {
        for (let ti = gameState.katanaTraps.length - 1; ti >= 0; ti--) {
          const tr = gameState.katanaTraps[ti];
          tr.life -= dt;
          if (tr.life <= 0) { gameState.katanaTraps.splice(ti, 1); continue; }
          const hit = gameState.enemies.find((e) => e.hp > 0 && !e.isBase && !(e.isNeutral && !e.hostile) && Math.hypot(e.x - tr.x, e.y - tr.y) <= 52);
          if (hit) {
            gameState.katanaTraps.splice(ti, 1);
            window.AudioSys.play("crit");
            this.spawnRingVfx(tr.x, tr.y, tr.r, 0x14b8a6, 360, true);
            this.spawnFloatText(tr.x, tr.y - 24, "💥 덫 발동!", "#2dd4bf");
            gameState.enemies.forEach((e) => {
              if (e.hp > 0 && Math.hypot(e.x - tr.x, e.y - tr.y) <= tr.r) damageEnemy(e, h.atk * 4.2 + 90, true, true);
            });
          }
        }
      }
      if (h.id === "illuen" && h.respawnTimer <= 0) {
        if (!h.spiritFree) {
          h.spiritTimer = (h.spiritTimer ?? 6.0) - dt;
          if (h.spiritTimer <= 0) {
            h.spiritTimer = 9.0;
            h.spiritFree = true;
            this.spawnRingVfx(h.x, h.y, 75, 0x60a5fa, 300, false);
            this.spawnFloatText(h.x, h.y - 26, "🍃 영적 통합 (다음 스킬 무료)", "#93c5fd");
          }
        }
      }
      h.auraChargeTimer = Math.max(0, (h.auraChargeTimer || 0) - dt);
      h.dashCd = Math.max(0, h.dashCd - dt);
      h.invulnTimer = Math.max(0, h.invulnTimer - dt);
      h.speedBuffTimer = Math.max(0, h.speedBuffTimer - dt);
      if (h.speedBuffTimer <= 0) h.speedBoostMult = 1.32;
      h.alchemyCd = Math.max(0, (h.alchemyCd || 0) - dt);
      h.immortalRelicCd = Math.max(0, (h.immortalRelicCd || 0) - dt);
      const prevShopId = h._nearWorldShop?.id || null;
      h._nearWorldShop = WORLD_SHOPS.find((ws) => Math.hypot(h.x - ws.x, h.y - ws.y) <= ws.r) || null;
      if ((h._nearWorldShop?.id || null) !== prevShopId) {
        if (h._nearWorldShop) this.spawnFloatText(h.x, h.y - 30, `🛒 ${h._nearWorldShop.name} 입장 [B]`, h._nearWorldShop.hex);
        if (typeof syncShopLocalSection === "function") syncShopLocalSection();
      }
      if (h.respawnTimer <= 0 && h.alchemyCd <= 0 && Math.hypot(h.x - ALCHEMY_ACADEMY.x, h.y - ALCHEMY_ACADEMY.y) <= ALCHEMY_ACADEMY.r) {
        if (gameState.gold >= 25) {
          gameState.gold -= 25;
          h.speedBuffTimer = Math.max(h.speedBuffTimer, 8.0);
          h.speedBoostMult = 1.85;
          h.alchemyCd = 10.0;
          window.AudioSys.play("heal");
          this.spawnRingVfx(h.x, h.y, 90, 0xf59e0b, 380, false);
          this.spawnFloatText(h.x, h.y - 30, "⚗️ 신속의 비약! (-25G · 8초 쾌속)", "#fde047", true);
        } else {
          h.alchemyCd = 3.0;
          this.spawnFloatText(h.x, h.y - 28, "⚗️ 연금술사 : 25G 필요", "#94a3b8");
        }
      }
      h.slowTimer = Math.max(0, h.slowTimer - dt);
      h.doubleStrikeTimer = Math.max(0, h.doubleStrikeTimer - dt);
      h.lifestealTimer = Math.max(0, (h.lifestealTimer || 0) - dt);
      h.healBlockTimer = Math.max(0, (h.healBlockTimer || 0) - dt);
      h.logSubstituteCd = Math.max(0, (h.logSubstituteCd || 0) - dt);
      h.recallCd = Math.max(0, (h.recallCd || 0) - dt);
      if (gameState.recallState) {
        const rs = gameState.recallState;
        rs.t += dt;
        if (h.respawnTimer > 0 || Math.hypot(h.x - rs.startX, h.y - rs.startY) > 120) {
          gameState.recallState = null;
          this.spawnFloatText(h.x, h.y - 26, "🌀 귀환 취소 (이탈)", "#94a3b8");
        } else if (rs.t >= rs.duration) {
          gameState.recallState = null;
          h.x = MANA_WELL.x + 35;
          h.y = GATE_Y;
          h.invulnTimer = Math.max(h.invulnTimer, 0.8);
          h.recallCd = 18.0;
          gameState.moveTarget = null;
          snapCameraToHero();
          window.AudioSys.play("summon");
          this.spawnRingVfx(h.x, h.y, 130, 0xa855f7, 460, true);
          this.spawnFloatText(h.x, h.y - 34, "🌀 본진 귀환 완료!", "#e9d5ff", true);
        }
      }
      h.painBladeTimer = Math.max(0, (h.painBladeTimer || 0) - dt);
      h.revengeTimer = Math.max(0, (h.revengeTimer || 0) - dt);
      h.vengeanceGuardCd = Math.max(0, (h.vengeanceGuardCd || 0) - dt);
      if (h.goldShieldTimer > 0) {
        h.goldShieldTimer -= dt;
        if (h.goldShieldTimer <= 0) {
          h.goldShieldTimer = 0;
          h.shield = 0;
          this.spawnFloatText(h.x, h.y - 24, "금빛 수호 종료 · 쉴드 소멸", "#fde047");
        }
      }
      if (h.id === "irpen" && !h.transformed && (h.revengeTimer > 0 || h.painBladeTimer > 0) && h.hp > 0 && h.hp < h.maxHp * 0.1) {
        h.vengeanceTick = (h.vengeanceTick || 0) - dt;
        if (h.vengeanceTick <= 0) {
          h.vengeanceTick = 1.0;
          const minHp = Math.max(1, Math.round(h.maxHp * 0.05));
          if (h.hp < minHp) {
            h.hp = minHp;
            this.spawnFloatText(h.x, h.y - 26, "🩸 복수귀 (체력 5% 고정)", "#c084fc");
          }
        }
      }
      if (h.venusTrialTimer > 0) {
        h.venusTrialTimer -= dt;
        if (h.venusTrialTimer <= 0) {
          h.venusTrialTimer = 0;
          if (!h.transformed) {
            renderSkillButtons();
            this.spawnFloatText(h.x, h.y - 28, "금성 시련 종료", "#94a3b8");
          }
        }
      }
      if (h.transformedTimer > 0) {
        h.transformedTimer -= dt;
        if (h.transformedTimer <= 0) {
          h.transformedTimer = 0;
          h.transformed = false;
          h.gaeyangBuff = false;
          h.qCombo = 0; h.qComboTimer = 0;
          h.wCombo = 0; h.wComboTimer = 0;
          h.eCombo = 0; h.eComboTimer = 0;
          h.name = HERO_DEFS.irpen.name;
          h.color = HERO_DEFS.irpen.color;
          h.maxHp = HERO_DEFS.irpen.hp + (h.level - 1) * 32;
          h.hp = Math.min(h.hp, h.maxHp);
          h.maxMp = HERO_DEFS.irpen.mp;
          h.mp = Math.min(h.mp, h.maxMp);
          h.atk = HERO_DEFS.irpen.atk + (h.level - 1) * 4;
          h.range = HERO_DEFS.irpen.range;
          h.atkCd = HERO_DEFS.irpen.atkCd;
          h.speed = HERO_DEFS.irpen.speed + (h.hasWindDagger ? 12 : 0);
          h.skills = HERO_DEFS.irpen.skills;
          h.cds = [0, 0, 0, 14];
          renderSkillButtons();
          this.spawnFloatText(h.x, h.y - 28, "금성 강림 종료", "#fde047");
          window.AudioSys.speakNpc("venus_end", 1500);
        }
      }
      if (h.deerBuffTimer > 0) {
        h.deerBuffTimer = Math.max(0, h.deerBuffTimer - dt);
      }
      if (gameState.deerFields && gameState.deerFields.length > 0) {
        for (let i = gameState.deerFields.length - 1; i >= 0; i--) {
          const df = gameState.deerFields[i];
          if (h.id === "erna" && h.respawnTimer <= 0) {
            df.x = h.x;
            df.y = h.y;
          }
          df.rem -= dt;
          df.angle = (df.angle || 0) + dt * 0.24;
          if (df.rem <= 0) gameState.deerFields.splice(i, 1);
        }
      }
      if (h.arbiterBoxVfxTimer > 0) h.arbiterBoxVfxTimer = Math.max(0, h.arbiterBoxVfxTimer - dt);
      if (h.arbiterTimer > 0) {
        h.arbiterTimer -= dt;
        h.hp = h.maxHp;
        h.mp = h.maxMp;
        h.arbiterPullTick = (h.arbiterPullTick ?? 3.0) - dt;
        h.arbiterWildTick = (h.arbiterWildTick || 0) - dt;
        if (h.arbiterPullTick <= 0) {
          h.arbiterPullTick = 3.0 + Math.random() * 2.0;
          h.arbiterBoxVfxTimer = 0.72;
          this.spawnRingVfx(h.x, h.y, 880, 0xfacc15, 420, true);
          this.spawnRingVfx(h.x, h.y, 440, 0xffffff, 300, false);
          this.spawnFloatText(h.x, h.y - 42, "🌟 패시브 박스 (적 끌어당김)", "#fde047", true);
          gameState.enemies.forEach((e) => {
            if (e.hp <= 0 || e.isBase || (e.isNeutral && !e.hostile)) return;
            const d = Math.hypot(e.x - h.x, e.y - h.y);
            if (d <= 920) {
              if (d > 54) {
                const pull = Math.min(180, d - 50);
                e.x += ((h.x - e.x) / d) * pull;
                e.y += ((h.y - e.y) / d) * pull;
              }
              damageEnemy(e, h.atk * 2.4 + 100, true, true);
            }
          });
        }
        if (h.arbiterWildTick <= 0) {
          h.arbiterWildTick = 0.36;
          const nearby = gameState.enemies.filter((e) => e.hp > 0 && !e.isBase && !(e.isNeutral && !e.hostile) && Math.hypot(e.x - h.x, e.y - h.y) <= 920);
          let tx = h.x + (Math.random() * 440 - 220);
          let ty = h.y + (Math.random() * 440 - 220);
          if (nearby.length > 0) {
            const pick = nearby[Math.floor(Math.random() * nearby.length)];
            tx = pick.x + (Math.random() * 60 - 30);
            ty = pick.y + (Math.random() * 60 - 30);
          }
          const roll = Math.floor(Math.random() * 3);
          if (roll === 0) {
            window.AudioSys.play("magic");
            this.spawnPillarVfx(tx, ty, 125, 0xfde047, 360);
            this.spawnRingVfx(tx, ty, 195, 0xfacc15, 320, true);
            gameState.enemies.forEach((e) => {
              if (e.hp > 0 && !(e.isNeutral && !e.hostile) && Math.hypot(e.x - tx, e.y - ty) <= 195) damageEnemy(e, h.atk * 3.6 + 150, true, true);
            });
          } else if (roll === 1) {
            window.AudioSys.play("magic");
            this.spawnRingVfx(h.x, h.y, 130, 0xfde047, 320, false);
            this.spawnBeamVfx(h.x, h.y, tx, ty, 26, 0xfacc15, 260);
            this.spawnRingVfx(tx, ty, 225, 0xfde047, 360, true);
            this.spawnPillarVfx(tx, ty, 110, 0xfef08a, 340);
            gameState.enemies.forEach((e) => {
              if (e.hp > 0 && !(e.isNeutral && !e.hostile) && Math.hypot(e.x - tx, e.y - ty) <= 225) damageEnemy(e, h.atk * 4.2 + 180, true, true);
            });
          } else {
            window.AudioSys.play("magic");
            for (let k = 0; k < 2; k++) {
              const mx = tx + (Math.random() * 140 - 70);
              const my = ty + (Math.random() * 140 - 70);
              this.spawnBeamVfx(mx, my - 260, mx, my, 20, 0xfef08a, 240);
              this.spawnRingVfx(mx, my, 170, 0xfde047, 300, true);
              gameState.enemies.forEach((e) => {
                if (e.hp > 0 && !(e.isNeutral && !e.hostile) && Math.hypot(e.x - mx, e.y - my) <= 170) damageEnemy(e, h.atk * 3.0 + 130, true, true);
              });
            }
          }
        }
        if (h.arbiterTimer <= 0) {
          h.arbiterTimer = 0;
          h.atk = HERO_DEFS.erna.atk + (h.level - 1) * 4;
          h.deerBuffTimer = 0;
          gameState.deerFields = [];
          this.spawnFloatText(h.x, h.y - 28, "강림 종료", "#fde047");
        }
      }
      const cdStep = h.arbiterTimer > 0 ? dt * 4.0 : dt;
      for (let i = 0; i < 4; i++) h.cds[i] = Math.max(0, h.cds[i] - (i === 3 ? dt : cdStep));
      if (h.qComboTimer > 0) {
        h.qComboTimer -= dt;
        if (h.qComboTimer <= 0) h.qCombo = 0;
      }
      if (h.wComboTimer > 0) {
        h.wComboTimer -= dt;
        if (h.wComboTimer <= 0) h.wCombo = 0;
      }
      h.qLinkTimer = Math.max(0, (h.qLinkTimer || 0) - dt);
      if (h.ernaEComboTimer > 0) {
        h.ernaEComboTimer -= dt;
        if (h.ernaEComboTimer <= 0) {
          h.ernaEComboTimer = 0;
          if (h.ernaECombo > 0) {
            h.ernaECombo = 0;
            h.cds[2] = h.skills[2]?.cd || 20;
          }
        }
      }
      if (gameState.ernaWindVfx && gameState.ernaWindVfx.length > 0) {
        for (let wi = gameState.ernaWindVfx.length - 1; wi >= 0; wi--) {
          const w = gameState.ernaWindVfx[wi];
          w.t += dt;
          if (w.t < 0) continue;
          if (w.mode === "converge") {
            const p = Math.min(1, w.t / w.dur);
            const curR = w.startR * (1 - p);
            const ang = w.ang + p * w.spin;
            w.x = (w.followHero ? h.x : w.cx) + Math.cos(ang) * curR;
            w.y = (w.followHero ? h.y : w.cy) + Math.sin(ang) * curR;
          } else if (w.mode === "spiral" || w.mode === "spiralRibbon") {
            const p = Math.min(1, w.t / w.dur);
            if (w.mode === "spiral") {
              const curR = w.maxR * p;
              const ang = w.ang + p * w.spin;
              w.x = w.cx + Math.cos(ang) * curR;
              w.y = w.cy + Math.sin(ang) * curR;
            }
          } else if (w.mode === "lurk") {
            const p = Math.min(1, w.t / w.dur);
            w.x = w.sx + Math.sin(p * Math.PI * 2 + (w.phase || 0)) * 8;
            w.y = w.sy - p * 18 + Math.cos(p * Math.PI * 2 + (w.phase || 0)) * 5;
          } else if (w.mode === "drop" || w.mode === "leaf") {
            const p = Math.min(1, w.t / w.dur);
            w.x = w.sx + (w.tx - w.sx) * p;
            w.y = w.sy + (w.ty - w.sy) * p;
          }
          if (w.t >= w.dur) gameState.ernaWindVfx.splice(wi, 1);
        }
      }
      h.rLinkTimer = Math.max(0, (h.rLinkTimer || 0) - dt);
      if (h.ernaBowChargeTimer > 0) h.ernaBowChargeTimer = Math.max(0, h.ernaBowChargeTimer - dt);
      h.gargoyleReadyTimer = Math.max(0, (h.gargoyleReadyTimer || 0) - dt);
      if (h.eComboTimer > 0) {
        h.eComboTimer -= dt;
        if (h.eComboTimer <= 0 && h.eSpin2Timer <= 0) h.eCombo = 0;
      }

      // Siyan E 2-hit sustained spin
      if (h.id === "siyan" && h.eSpin2Timer > 0 && h.respawnTimer <= 0) {
        h.eSpin2Timer -= dt;
        h.eSpin2Tick -= dt;
        if (h.eSpin2Tick <= 0) {
          h.eSpin2Tick = 0.11;
          const baseA = Math.random() * Math.PI * 2;
          this.spawnSlashVfx(h.x + Math.cos(baseA) * 55, h.y + Math.sin(baseA) * 55, baseA + Math.PI / 2, 175, 0x7dd3fc);
          this.spawnSlashVfx(h.x - Math.cos(baseA) * 55, h.y - Math.sin(baseA) * 55, baseA - Math.PI / 2, 165, 0xf87171);
          if (this.sparkEmitter) {
            this.sparkEmitter.setParticleTint(0x7dd3fc);
            const spA = Math.random() * Math.PI * 2;
            this.sparkEmitter.emitParticleAt(h.x + Math.cos(spA) * 165, h.y + Math.sin(spA) * 165, 3);
          }
          gameState.enemies.forEach((e) => {
            if (Math.hypot(e.x - h.x, e.y - h.y) <= 205) damageEnemy(e, Math.round(h.atk * 0.45 + 3), true, false);
          });
        }
        if (h.eSpin2Timer <= 0) {
          h.eSpin2Timer = 0;
          h.eCombo = 0;
          h.slowTimer = 0;
          h.slowMult = 0.7;
          h.cds[2] = h.skills[2].cd;
        }
      }

      // Staggered skill events
      for (let i = gameState.skillEvents.length - 1; i >= 0; i--) {
        const ev = gameState.skillEvents[i];
        ev.delay -= dt;
        if (ev.delay <= 0) {
          gameState.skillEvents.splice(i, 1);
          if (gameState.running && h.respawnTimer <= 0) ev.fn(ev.step);
        }
      }

      // Auto-attack for Hero
      if (gameState.targetUnit && gameState.targetUnit.hp <= 0) gameState.targetUnit = null;
      if (h.respawnTimer <= 0 && h.atkTimer <= 0) {
        let nearE = null;
        let bestD = h.range + 15;
        for (const e of gameState.enemies) {
          if (e.isNeutral && !e.hostile && gameState.targetUnit !== e) continue;
          const d = Math.hypot(e.x - h.x, e.y - h.y) - (e.r || 12);
          if (d <= bestD) { bestD = d; nearE = e; }
        }
        if (nearE) {
          h.atkAnimTimer = 0.24;
          h.atkTimer = h.atkCd * (h.lifestealTimer > 0 ? 0.72 : ((h.id === "raden" && h.radenNearBattle) ? 0.75 : 1));
          const ang = Math.atan2(nearE.y - h.y, nearE.x - h.x);
          h.facing = ang;
          if (h.range <= 80) {
            window.AudioSys.play("slash");
            this.spawnSlashVfx(h.x + Math.cos(ang) * 20, h.y + Math.sin(ang) * 20, ang, h.range, Phaser.Display.Color.HexStringToColor(h.color).color);
            const flameBonus = h.hasFlameBlade ? 24 : 0;
            const dmg = h.atk * (1 + (h.basicAtkLv || 0) * 0.12) * (h.doubleStrikeTimer > 0 ? 1.55 : 1) + flameBonus;
            if (h.id === "irpen" && (h.venusTrialTimer > 0 || h.transformed)) {
              const spR = h.transformed ? 120 : 95;
              this.spawnBeamVfx(h.x, h.y - 10, nearE.x, nearE.y, 12, 0x7dd3fc, 160);
              this.spawnRingVfx(nearE.x, nearE.y, spR, 0xfde047, 240, h.transformed);
              gameState.enemies.forEach((oe) => {
                if (Math.hypot(oe.x - nearE.x, oe.y - nearE.y) <= spR) damageEnemy(oe, dmg * (h.transformed ? 1.55 : 1.35), true, h.transformed, null, true);
              });
            } else {
              damageEnemy(nearE, dmg, true, false, null, true);
            }
            if (h.id === "irpen" && h.painBladeTimer > 0 && Math.random() < 0.78 && nearE.hp > 0) {
              nearE.mp = Math.max(0, (nearE.mp ?? 100) - 18);
              this.spawnFloatText(nearE.x, nearE.y - 24, "-18 MP", "#60a5fa");
            }
            if (h.id === "irpen" && Math.random() < 0.28 && nearE.hp > 0) {
              const soulBonus = Math.round(dmg * 0.65 + 16);
              this.spawnSlashVfx(nearE.x, nearE.y, ang + 0.5, 76, 0xc084fc);
              damageEnemy(nearE, soulBonus, true, false, null, true);
            }
            if (h.id === "kaizan" && h.hp < h.maxHp) {
              const leech = Math.max(2, Math.round(dmg * (h.lifestealTimer > 0 ? 0.22 : 0.08)));
              h.hp = Math.min(h.maxHp, h.hp + leech);
            }
          } else {
            window.AudioSys.play("bow");
            let felixCrit = false;
            if (h.id === "felix") {
              h.castLockTimer = Math.max(h.castLockTimer || 0, 0.14);
              h.felixShotCount = (h.felixShotCount || 0) + 1;
              if (h.felixShotCount >= 4) { h.felixShotCount = 0; felixCrit = true; }
            }
            if (h.id === "morgath" && h.hp < h.maxHp) {
              h.hp = Math.min(h.maxHp, h.hp + 8);
            }
            const radenAuraMult = (h.id === "raden" && h.auraChargeTimer > 0) ? 2.4 : 1;
            const flameBonus = h.hasFlameBlade ? 24 : 0;
            gameState.projectiles.push({
              x: h.x, y: h.y, vx: Math.cos(ang) * 580, vy: Math.sin(ang) * 580,
              dmg: (h.atk * (1 + (h.basicAtkLv || 0) * 0.12) * (h.doubleStrikeTimer > 0 ? 1.45 : 1) * (felixCrit ? 1.8 : 1) * radenAuraMult) + flameBonus,
              color: (felixCrit || radenAuraMult > 1) ? 0xfde047 : Phaser.Display.Color.HexStringToColor(h.color).color,
              r: (felixCrit || radenAuraMult > 1) ? 7 : 5, life: 1.2, fromHero: true, isBasicAtk: true, crit: felixCrit
            });
          }
        }
      }

      // 2. Base Mana Well & Healing Sanctuary
      if (h.respawnTimer <= 0 && Math.hypot(h.x - MANA_WELL.x, h.y - MANA_WELL.y) <= MANA_WELL.r) {
        h.mp = Math.min(h.maxMp, h.mp + 26 * dt);
      }
      gameState.sanctuaryMax = h.maxHp * 2;
      if (gameState.sanctuaryCd > 0) {
        gameState.sanctuaryCd = Math.max(0, gameState.sanctuaryCd - dt);
        this.healRing?.setAlpha(0.22);
        if (gameState.sanctuaryCd <= 0) {
          gameState.sanctuaryPool = gameState.sanctuaryMax;
          this.healRing?.setAlpha(0.9);
          this.spawnFloatText(HEAL_SANCTUARY.x, HEAL_SANCTUARY.y - 36, "💚 회복소 충전 완료!", "#4ade80");
        }
      } else {
        this.healRing?.setAlpha(0.9);
        if (h.respawnTimer <= 0 && Math.hypot(h.x - HEAL_SANCTUARY.x, h.y - HEAL_SANCTUARY.y) <= HEAL_SANCTUARY.r) {
          if (h.hp < h.maxHp && gameState.sanctuaryPool > 0 && !(h.healBlockTimer > 0)) {
            const gain = Math.min(h.maxHp - h.hp, 54 * dt, gameState.sanctuaryPool);
            h.hp += gain;
            gameState.sanctuaryPool -= gain;
            if (Math.random() < 0.25) this.healEmitter.emitParticleAt(h.x, h.y, 1);
            if (gameState.sanctuaryPool <= 0.5) {
              gameState.sanctuaryPool = 0;
              gameState.sanctuaryCd = 25.0;
              this.spawnFloatText(HEAL_SANCTUARY.x, HEAL_SANCTUARY.y - 36, "⏳ 회복소 고갈 (25초 쿨타임)", "#fbbf24");
            }
          }
        }
      }
      gameState.allies.forEach((a) => {
        if (a.hp < a.maxHp && Math.hypot(a.x - HEAL_SANCTUARY.x, a.y - HEAL_SANCTUARY.y) <= HEAL_SANCTUARY.r + 12) {
          a.hp = Math.min(a.maxHp, a.hp + 30 * dt);
        }
      });

      // 3. Lord Drimas & Castle Staff AI + Proximity Ambient Dialogue
      if (gameState.lord && gameState.lord.hp > 0) {
        const ld = gameState.lord;
        ld.atkTimer = Math.max(0, ld.atkTimer - dt);
        ld.talkCd = Math.max(0, (ld.talkCd || 0) - dt);
        if (h.respawnTimer <= 0 && ld.talkCd <= 0 && Math.hypot(h.x - ld.x, h.y - ld.y) <= 115) {
          ld.talkCd = 10.5;
          const lowGate = gameState.gates.some((g) => g.hp < g.maxHp * 0.55);
          const lines = lowGate
            ? ["성문이 위태롭소! 어서 적들을 밀어내시오!", "수리 군자금이 부족하오! 성문을 지켜주시오!"]
            : [
                "에젠다르는 자유 상업 도시요. 성문을 끝까지 지켜주시오!",
                "군자금이 모이는 대로 병종을 승급하고 건물을 복구하겠소.",
                "베르나 놈들에게 내 목을 순순히 내어줄 순 없지!"
              ];
          const line = lines[Math.floor(Math.random() * lines.length)];
          this.spawnFloatText(ld.x, ld.y - 46, `👑 "${line}"`, "#fde047");
          showStory(`영주 드리마스 : ${line}`);
          window.AudioSys.speakNpc(lowGate ? "lord_warn" : "lord_idle");
        }
        if (ld.atkTimer <= 0) {
          const nearE = findNearestEnemy(ld.x, ld.y, ld.range);
          if (nearE) {
            ld.atkTimer = ld.cd;
            const ang = Math.atan2(nearE.y - ld.y, nearE.x - ld.x);
            gameState.projectiles.push({ x: ld.x, y: ld.y, vx: Math.cos(ang) * 520, vy: Math.sin(ang) * 520, dmg: ld.atk, color: 0xfde047, r: 5, life: 1.6, splash: 38 });
          }
        }
      }
      for (let i = gameState.castleStaff.length - 1; i >= 0; i--) {
        const st = gameState.castleStaff[i];
        if (st.hp <= 0) {
          this.destroyEntityVisual(st.vis);
          this.spawnFloatText(st.x, st.y - 18, `💀 ${st.name} 전사!`, "#f87171");
          gameState.castleStaff.splice(i, 1);
          continue;
        }
        st.talkCd = Math.max(0, (st.talkCd || 0) - dt);
        if (h.respawnTimer <= 0 && st.talkCd <= 0 && Math.hypot(h.x - st.x, h.y - st.y) <= 95) {
          st.talkCd = 11.5;
          const roleLines = {
            guard: ["영주님은 저희가 지킵니다. 전선은 부탁드립니다!", "북문과 남문도 무너지지 않게 살펴주십시오!"],
            priest: ["왕실 치료소에 머무르시면 상처가 금방 아뭅니다.", "빛의 가호가 그대와 함께하기를."],
            mage: ["마나 샘의 마력이 충만합니다. 언제든 보충하십시오.", "성벽 너머로 마법 포격을 퍼붓고 있습니다!"]
          };
          const pool = roleLines[st.role] || ["성을 사수하라!"];
          const line = pool[Math.floor(Math.random() * pool.length)];
          this.spawnFloatText(st.x, st.y - 34, `"${line}"`, "#e2e8f0");
          showStory(`${st.name} : ${line}`);
          window.AudioSys.speakNpc(st.role === "guard" ? "guard_captain" : (st.role === "priest" ? "royal_priest" : "court_mage"));
        }
        st.atkTimer = Math.max(0, st.atkTimer - dt);
        if (st.atkTimer <= 0) {
          if (st.role === "priest" && gameState.lord && gameState.lord.hp < gameState.lord.maxHp) {
            gameState.lord.hp = Math.min(gameState.lord.maxHp, gameState.lord.hp + 28);
            this.healEmitter.emitParticleAt(gameState.lord.x, gameState.lord.y, 3);
            st.atkTimer = st.cd;
          } else {
            const nearE = findNearestEnemy(st.x, st.y, st.range);
            if (nearE) {
              st.atkTimer = st.cd;
              const ang = Math.atan2(nearE.y - st.y, nearE.x - st.x);
              gameState.projectiles.push({ x: st.x, y: st.y, vx: Math.cos(ang) * 470, vy: Math.sin(ang) * 470, dmg: st.atk, color: 0x60a5fa, r: 4, life: 1.5 });
            }
          }
        }
      }

      // 4. Ally Buildings & Lord Economy AI (Repair/Rebuild, Upgrade Lv1-4, Train Squads)
      let intactMarkets = 0;
      const intactBarracks = [];
      gameState.allyBuildings.forEach((b) => {
        b.hitFlash = Math.max(0, b.hitFlash - dt);
        if (b.rebuildingTimer > 0) {
          b.rebuildingTimer -= dt;
          if (b.rebuildingTimer <= 0) {
            b.rebuildingTimer = 0;
            b.destroyed = false;
            b.hp = Math.round(b.maxHp * 0.85);
            this.spawnRingVfx(b.x, b.y, 55, 0xfbbf24, 380);
            this.spawnFloatText(b.x, b.y - 30, `🔨 ${b.name} 재건 완료!`, "#fde047");
            window.AudioSys.play("repair");
          }
          return;
        }
        if (b.destroyed) return;
        if (b.kind === "market") intactMarkets += 1;
        if (b.kind === "barracks" || b.kind === "archery") intactBarracks.push(b);
        if (b.cd > 0) {
          b.atkTimer = Math.max(0, b.atkTimer - dt);
          if (b.atkTimer <= 0) {
            const pulseBldg = (col = 0x38bdf8) => {
              if (b.vis?.sprite) {
                this.tweens.killTweensOf(b.vis.sprite);
                b.vis.sprite.setScale(1.04, 0.82);
                this.tweens.add({ targets: b.vis.sprite, scaleX: 0.92, scaleY: 0.92, duration: 180, ease: "Back.easeOut" });
              }
              this.spawnRingVfx(b.x, b.y - 10, 32, col, 200, false);
            };
            if (b.kind === "chapel") {
              let acted = false;
              if (h.respawnTimer <= 0 && !(h.healBlockTimer > 0) && h.hp < h.maxHp && Math.hypot(h.x - b.x, h.y - b.y) <= b.range) {
                h.hp = Math.min(h.maxHp, h.hp + 28);
                this.healEmitter.emitParticleAt(h.x, h.y, 3);
                acted = true;
              }
              const nearE = findNearestEnemy(b.x, b.y, b.range);
              if (nearE) {
                this.spawnRingVfx(b.x, b.y, 195, 0xfef08a, 300, false);
                gameState.enemies.forEach((oe) => {
                  if (!oe.isBase && (!oe.isNeutral || oe.hostile) && Math.hypot(oe.x - b.x, oe.y - b.y) <= 200) {
                    damageEnemy(oe, b.atk + (gameState.allyTier - 1) * 3, false, false);
                  }
                });
                acted = true;
              }
              if (acted) { b.atkTimer = b.cd; pulseBldg(0xfef08a); }
            } else if (b.kind === "barracks") {
              const nearE = findNearestEnemy(b.x, b.y, b.range);
              if (nearE) {
                b.atkTimer = b.cd;
                pulseBldg(0xfbbf24);
                this.spawnRingVfx(b.x, b.y, b.range, 0xfbbf24, 280, false);
                gameState.enemies.forEach((oe) => {
                  if (!oe.isBase && (!oe.isNeutral || oe.hostile) && Math.hypot(oe.x - b.x, oe.y - b.y) <= b.range) {
                    damageEnemy(oe, b.atk + (gameState.allyTier - 1) * 4, false, true);
                  }
                });
              }
            } else if (b.atk > 0) {
              const nearE = findNearestEnemy(b.x, b.y, b.range);
              if (nearE) {
                b.atkTimer = b.cd;
                const ang = Math.atan2(nearE.y - b.y, nearE.x - b.x);
                const dmg = b.atk + (gameState.allyTier - 1) * 3;
                if (b.kind === "archery") {
                  pulseBldg(0x4ade80);
                  [-0.08, 0.08].forEach((off) => {
                    gameState.projectiles.push({ x: b.x, y: b.y - 12, vx: Math.cos(ang + off) * 520, vy: Math.sin(ang + off) * 520, dmg: Math.round(dmg * 0.7), color: 0x4ade80, r: 4, life: 1.15 });
                  });
                } else if (b.kind === "market") {
                  pulseBldg(0xfde047);
                  gameState.projectiles.push({ x: b.x, y: b.y - 10, vx: Math.cos(ang) * 470, vy: Math.sin(ang) * 470, dmg, color: 0xfde047, r: 4, life: 1.15 });
                } else {
                  pulseBldg(0x38bdf8);
                  this.spawnBeamVfx(b.x, b.y - 14, nearE.x, nearE.y, 7, 0x38bdf8, 160);
                  gameState.projectiles.push({ x: b.x, y: b.y - 14, vx: Math.cos(ang) * 540, vy: Math.sin(ang) * 540, dmg, color: 0x38bdf8, r: 5, life: 1.2 });
                }
              }
            }
          }
        }
      });

      gameState.siegeEngineCd = Math.max(0, (gameState.siegeEngineCd || 0) - dt);
      gameState.gates.forEach((g) => {
        g.scorchTimer = Math.max(0, (g.scorchTimer || 0) - dt);
        if (g.rebuildingTimer > 0) {
          g.rebuildingTimer -= dt * (g.scorchTimer > 0 ? 0.45 : 1);
          if (g.rebuildingTimer <= 0) {
            g.rebuildingTimer = 0;
            g.destroyed = false;
            g.hp = Math.round(g.maxHp * 0.65);
            gameState.enemies.forEach((en) => {
              if (!en.isBase && en.x < CITY_GATE_X + 35 && Math.abs(en.y - g.y) < 130) en.x = CITY_GATE_X + 42;
            });
            this.spawnRingVfx(CITY_GATE_X, g.y, 110, 0x38bdf8, 480, true);
            this.spawnFloatText(CITY_GATE_X + 24, g.y - 40, `🔨 ${g.name} 재건 완료!`, "#38bdf8", true);
            showStory(`👑 영주 드리마스 : 무너진 도시 ${g.name} 재건을 완료하였소!`);
            window.AudioSys.play("repair");
            window.AudioSys.speakNpc("lord_upgrade", 4000);
          }
        }
      });

      const isPrologueLoop = Boolean(WAVES[gameState.waveIdx]?.isPrologue);
      gameState.mobilizeDelay = Math.max(0, (gameState.mobilizeDelay || 0) - dt);
      if (!isPrologueLoop) {
        gameState.lordGold += (11 + intactMarkets * 3.5) * dt;
      }
      if (gameState.lord && gameState.lord.hp > 0) {
        gameState.lordEconTimer -= dt;
        if (gameState.lordEconTimer <= 0) {
          gameState.lordEconTimer = 1.65;
          const destroyedB = gameState.allyBuildings.find((b) => b.destroyed && !(b.rebuildingTimer > 0));
          const damagedB = gameState.allyBuildings.find((b) => !b.destroyed && b.hp < b.maxHp * 0.65);
          const tierCosts = { 1: 420, 2: 880, 3: 1450 };
          const upgCost = tierCosts[gameState.allyTier];
          const canMobilize = !isPrologueLoop && gameState.mobilizeDelay <= 0;

          const destroyedGate = gameState.gates.find((g) => g.destroyed && !(g.rebuildingTimer > 0));
          const lowGate = [...gameState.gates].filter((g) => !g.destroyed).sort((a, b) => a.hp - b.hp)[0];
          const rebCost = destroyedGate?.scorchTimer > 0 ? 380 : 220;
          const repCost = lowGate?.scorchTimer > 0 ? 160 : 80;
          if (destroyedGate && gameState.lordGold >= rebCost) {
            gameState.lordGold -= rebCost;
            const rebSec = destroyedGate.scorchTimer > 0 ? 26.0 : 18.0;
            destroyedGate.rebuildingTimer = rebSec;
            this.spawnFloatText(CITY_GATE_X + 24, destroyedGate.y - 40, `🔨 ${destroyedGate.name} 재건 착수 (${rebSec}초${destroyedGate.scorchTimer > 0 ? "·파손난항" : ""})`, "#fbbf24", true);
            showStory(`👑 영주 드리마스 : ${destroyedGate.scorchTimer > 0 ? "공성 파손으로 복구가 험난하군... " : ""}도시 ${destroyedGate.name} 재건에 착수하였소! (-${rebCost}G)`);
            window.AudioSys.play("repair");
          } else if (lowGate && lowGate.hp < lowGate.maxHp * 0.72 && gameState.lordGold >= repCost) {
            gameState.lordGold -= repCost;
            const repAmt = lowGate.scorchTimer > 0 ? 120 : 260;
            lowGate.hp = Math.min(lowGate.maxHp, lowGate.hp + repAmt);
            this.spawnFloatText(CITY_GATE_X + 24, lowGate.y - 40, lowGate.scorchTimer > 0 ? `🔥 파손 수리 +${repAmt} (-${repCost}G)` : `👑 ${lowGate.name} 수리 +${repAmt}`, lowGate.scorchTimer > 0 ? "#fb923c" : "#38bdf8");
            window.AudioSys.play("repair");
          } else if (destroyedB && gameState.lordGold >= 110) {
            gameState.lordGold -= 110;
            destroyedB.rebuildingTimer = 12.0;
            this.spawnFloatText(destroyedB.x, destroyedB.y - 30, `🔨 ${destroyedB.name} 재건 중 (12초)`, "#fbbf24");
            window.AudioSys.play("repair");
          } else if (damagedB && gameState.lordGold >= 45) {
            gameState.lordGold -= 45;
            damagedB.hp = Math.min(damagedB.maxHp, damagedB.hp + 340);
            this.spawnFloatText(damagedB.x, damagedB.y - 26, `🔧 ${damagedB.name} 수리`, "#4ade80");
          } else if (canMobilize && upgCost && gameState.lordGold >= upgCost) {
            gameState.lordGold -= upgCost;
            gameState.allyTier += 1;
            gameState.allies.forEach((a) => {
              a.maxHp = Math.round(a.maxHp * 1.24);
              a.hp = Math.min(a.maxHp, a.hp + Math.round(a.maxHp * 0.25));
              if (a.atk) a.atk = Math.round(a.atk * 1.24);
            });
            this.spawnRingVfx(gameState.lord.x, gameState.lord.y, 110, 0xfbbf24, 520);
            showStory(`👑 영주 드리마스 : 에젠다르 정규군을 Lv.${gameState.allyTier} 정예 병종으로 승급시켰다!`);
            this.spawnFloatText(gameState.lord.x, gameState.lord.y - 34, `⬆️ 병종 Lv.${gameState.allyTier} 승급!`, "#fde047", true);
            window.AudioSys.play("levelup");
            window.AudioSys.speakNpc("lord_upgrade", 4000);
          } else if (canMobilize && gameState.lordGold >= 95 && gameState.allies.length < 110) {
            const saving = upgCost && gameState.lordGold > upgCost * 0.72 && gameState.allies.length >= 24;
            if (!saving) {
              gameState.lordGold -= 95;
              const spOrig = intactBarracks.length > 0 ? intactBarracks[Math.floor(Math.random() * intactBarracks.length)] : { x: GATE_X + 42, y: GATE_Y };
              ["infantry", "archer", "cavalry", Math.random() < 0.45 ? "priest" : "infantry"].forEach((t, si) => {
                spawnAllyUnit(t, spOrig.x + 28, Math.max(80, Math.min(WORLD_H - 80, spOrig.y + (si - 1.5) * 32)));
              });
            }
          }
        }
      }

      // Playable-Only extra reinforcement distributed across all 3 Gates
      if (gameState.playableOnly) {
        gameState.kingTimer -= dt;
        if (gameState.kingTimer <= 0) {
          gameState.kingTimer = 2.0;
          if (gameState.allies.length < 95) {
            for (let s = 0; s < 6; s++) {
              const gl = GATE_LANES[s % 3];
              const pick = s === 0 ? "priest" : (Math.random() < 0.3 ? "cavalry" : (Math.random() < 0.5 ? "archer" : "infantry"));
              spawnAllyUnit(pick, GATE_X + 42, gl.y + (Math.random() * 140 - 70));
            }
          }
        }
      }

      // 4b. Rellin Recent Corpses TTL & Despair Zone
      if (gameState.recentCorpses && gameState.recentCorpses.length > 0) {
        for (let ci = gameState.recentCorpses.length - 1; ci >= 0; ci--) {
          gameState.recentCorpses[ci].t -= dt;
          if (gameState.recentCorpses[ci].t <= 0) gameState.recentCorpses.splice(ci, 1);
        }
      }
      if (gameState.despairZone) {
        gameState.despairZone.x = h.x;
        gameState.despairZone.y = h.y;
        gameState.despairZone.rem -= (h.id === "rellin" && h.twilightWalk) ? (dt * 0.5) : dt;
        if (gameState.despairZone.rem <= 0) {
          const dz = gameState.despairZone;
          gameState.despairZone = null;
          h.r1Hold = false; h.r2Hold = false;
          gameState.allies.forEach((a) => { if (a.despairBound) a.hp = 0; });
          this.spawnRingVfx(dz.x, dz.y, dz.r, 0x9333ea, 480, true);
          this.spawnFloatText(dz.x, dz.y - 30, "💀 절망의 군단 종료 — 수하 소멸", "#c084fc", true);
        }
      }

      // 5. Allies AI
      const rellinFrenzy = Boolean(h.id === "rellin" && gameState.despairZone && h.r1Hold);
      const rellinPlague = Boolean(h.id === "rellin" && gameState.despairZone && h.r2Hold);
      gameState.allies.forEach((a) => {
        if (a.isUndead) {
          a.hp -= ((a.maxHp * 0.10) / 60.0) * dt;
          if (a.hp <= 0) return;
        }
        const atkStep = (a.isUndead && rellinFrenzy) ? dt * 1.95 : dt;
        a.atkTimer = Math.max(0, a.atkTimer - atkStep);
        if (a.type === "priest") {
          let healed = false;
          if (a.atkTimer <= 0 && h.respawnTimer <= 0 && !(h.healBlockTimer > 0) && h.hp < h.maxHp && Math.hypot(h.x - a.x, h.y - a.y) <= a.range) {
            a.atkTimer = a.cd;
            h.hp = Math.min(h.maxHp, h.hp + (a.heal || 18));
            this.healEmitter.emitParticleAt(h.x, h.y, 2);
            healed = true;
          }
          if (!a.isUndead || healed || !(a.atk > 0)) {
            const followX = (isPrologueLoop || gameState.mobilizeDelay > 0) ? Math.min(CITY_GATE_X - 60, Math.max(GATE_X + 120, h.x - 140)) : Math.max(GATE_X + 120, h.x - 140);
            if (a.x < followX) moveUnitToward(a, followX, h.y, a.speed, dt, 10);
            resolvePosition(a, 10, true);
            return;
          }
        }
        const nearE = findNearestEnemy(a.x, a.y, 480);
        if (nearE) {
          const d = Math.hypot(nearE.x - a.x, nearE.y - a.y);
          if (d > a.range) {
            moveUnitToward(a, nearE.x, nearE.y, a.speed, dt, 10);
          } else if (a.atkTimer <= 0) {
            a.atkTimer = a.cd;
            if (a.range > 80) {
              const ang = Math.atan2(nearE.y - a.y, nearE.x - a.x);
              gameState.projectiles.push({ x: a.x, y: a.y, vx: Math.cos(ang) * 440, vy: Math.sin(ang) * 440, dmg: a.atk, color: (a.isUndead && rellinPlague) ? 0x4ade80 : 0x34d399, r: 3, life: 1.0, sourceHeroId: a.isUndead ? "rellin_minion" : null, plague: Boolean(a.isUndead && rellinPlague), plagueDps: Math.round(a.atk * 0.45 + 14) });
            } else {
              damageEnemy(nearE, a.atk, false, false, a.isUndead ? "rellin_minion" : null);
              if (a.isUndead && rellinPlague && nearE.hp > 0) {
                nearE.plagueTimer = 5.0;
                nearE.plagueDps = Math.max(nearE.plagueDps || 0, Math.round(a.atk * 0.45 + 14));
              }
            }
          }
        } else {
          if (a.x < GATE_X + 15) {
            moveUnitToward(a, GATE_X + 55, GATE_Y, a.speed * 0.85, dt, 10);
          } else if (a.x < CITY_GATE_X - 35 && (isPrologueLoop || gameState.mobilizeDelay > 0)) {
            const holdX = CITY_GATE_X - 110;
            if (a.x < holdX) moveUnitToward(a, holdX, a.y, a.speed * 0.7, dt, 10);
          } else if (a.x < CITY_GATE_X + 20) {
            const gNear = [...GATE_LANES].sort((g1, g2) => Math.abs(g1.y - a.y) - Math.abs(g2.y - a.y))[0];
            moveUnitToward(a, CITY_GATE_X + 55, gNear.y, a.speed * 0.85, dt, 10);
          } else {
            const patrolX = Math.min(WORLD_W - 200, Math.max(CITY_GATE_X + 260, h.x + 120));
            if (a.x < patrolX) a.x += a.speed * 0.72 * dt;
          }
        }
        resolvePosition(a, 10, true);
      });

      // 6. Smart AI Teammate Heroes (Telegraph Dodge, Kiting, Retreat/Heal, Priority Targeting, Hero-Specific Skills)
      gameState.academyCd = Math.max(0, (gameState.academyCd || 0) - dt);
      const isPrologueRaw = Boolean(WAVES[gameState.waveIdx]?.isPrologue);
      if (isPrologueRaw && !gameState.prologueCleared && gameState.waveTimer > 1.0 && gameState.waveRemainingToSpawn <= 0) {
        const vanguardAlive = gameState.enemies.some((e) => !e.isBase && !e.isNeutral && e.hp > 0);
        if (!vanguardAlive) {
          gameState.prologueCleared = true;
          window.AudioSys.play("levelup");
          if (h && h.respawnTimer <= 0) this.spawnFloatText(h.x, h.y - 34, h.id === "raden" ? "✨ 선발대 격퇴!" : "✨ 첫 교전 승리 · [Q] 스킬 해방!", "#fde047", true);
          showStory(h?.id === "raden" ? "✨ 베르나 선발대를 모두 격퇴했습니다!" : "✨ 베르나 선발대를 격퇴했습니다! [Q] 스킬이 해방되며, 전투 진행에 따라 W·E와 첫 보스 격파 시 궁극기(R)가 순차 해방됩니다!");
        }
      }
      const isPrologueWave = isPrologueRaw && !gameState.prologueCleared;
      if (isPrologueWave && !gameState.prologueAlerted) {
        const scoutClashed = gameState.enemies.some((e) => !e.isBase && !e.isNeutral && (e.hp < e.maxHp || e.x < CITY_GATE_X + 220));
        if (scoutClashed || gameState.waveTimer >= 7.5) {
          gameState.prologueAlerted = true;
          showStory("⚔️ 정찰대 교전 목격! 성 안에서 대기하던 영웅들이 성문 밖으로 출격합니다!");
        }
      }
      const aiScale = 1 + gameState.waveIdx * 0.24;
      gameState.aiHeroes.forEach((ah) => {
        const ly = ah.laneY || GATE_Y;
        if (ah.isAcademyAce) {
          ah.academyLife -= dt;
          if (ah.academyLife <= 0 || ah.hp <= 0) {
            ah._remove = true;
            this.spawnRingVfx(ah.x, ah.y, 70, Phaser.Display.Color.HexStringToColor(ah.color).color, 280, false);
            window.AudioSys.speakNpc("academy_flee", 5000);
            return;
          }
        }
        const baseHp = ah.baseHp || HERO_DEFS[ah.id]?.hp || ah.maxHp || 240;
        const unitScale = ah.isAcademyAce ? 1 + Math.min(1.1, gameState.waveIdx * 0.07) : aiScale;
        const scaledMaxHp = Math.round(baseHp * unitScale);
        if (scaledMaxHp > ah.maxHp) {
          const hpRatio = ah.maxHp > 0 ? ah.hp / ah.maxHp : 1;
          ah.maxHp = scaledMaxHp;
          ah.hp = Math.min(ah.maxHp, Math.round(ah.maxHp * hpRatio));
        }
        if (ah.respawnTimer > 0) {
          ah.respawnTimer -= dt;
          if (ah.respawnTimer <= 0) {
            ah.hp = ah.maxHp;
            ah.shield = 0;
            ah.retreating = false;
            ah.x = CITY_GATE_X + 65;
            ah.y = ly;
            ah.invulnTimer = 3.0;
          }
          return;
        }
        ah.invulnTimer = Math.max(0, (ah.invulnTimer || 0) - dt);
        ah.hitFlash = Math.max(0, (ah.hitFlash || 0) - dt);
        ah.atkTimer = Math.max(0, ah.atkTimer - dt);
        ah.skillCd = Math.max(0, (ah.skillCd ?? 3.5) - dt);
        ah.defCd = Math.max(0, (ah.defCd ?? 4.0) - dt);
        ah.ultCd = Math.max(0, (ah.ultCd ?? 12.0) - dt);
        ah.berserkTimer = Math.max(0, (ah.berserkTimer || 0) - dt);
        ah.stormTimer = Math.max(0, (ah.stormTimer || 0) - dt);
        if (ah.shield > 0) ah.shield = Math.max(0, ah.shield - 4 * dt);

        const effAtk = (ah.baseAtk || ah.atk) * (ah.isAcademyAce ? (1 + Math.min(0.9, gameState.waveIdx * 0.06)) : (1 + gameState.waveIdx * 0.21)) * (ah.berserkTimer > 0 ? 1.35 : 1);
        const effSpeed = ah.speed * (ah.berserkTimer > 0 ? 1.25 : 1);
        const effCd = ah.atkCd * (ah.berserkTimer > 0 ? 0.68 : 1);

        if (ah.stormTimer > 0 && Math.random() < dt * 3.5) {
          const stTarget = findNearestEnemy(ah.x, ah.y, 260);
          if (stTarget) {
            this.spawnRingVfx(stTarget.x, stTarget.y, 75, 0xfacc15, 220, false);
            damageEnemy(stTarget, effAtk * 2.2 + 45, false, true, ah.id);
          }
        }

        // 6a. Telegraph Danger Evasion (Sprint out of boss warning circles!)
        let dodgeX = 0, dodgeY = 0, inDanger = false, urgentDanger = false;
        for (const tg of gameState.telegraphs) {
          const dx = ah.x - tg.x, dy = ah.y - tg.y;
          const dist = Math.hypot(dx, dy);
          if (dist <= tg.r + 32) {
            inDanger = true;
            if (tg.t / Math.max(0.1, tg.duration) >= 0.6) urgentDanger = true;
            const nx = dist > 2 ? dx / dist : (ah.x > CITY_GATE_X ? -1 : 1);
            const ny = dist > 2 ? dy / dist : (ah.y > GATE_Y ? 1 : -1);
            const weight = (tg.r + 45 - dist) / Math.max(1, tg.r);
            dodgeX += nx * weight;
            dodgeY += ny * weight;
          }
        }

        if (urgentDanger && !isPrologueWave && ah.defCd <= 0 && !(ah.invulnTimer > 0)) {
          if (ah.id === "felix") {
            ah.defCd = 7.5;
            ah.invulnTimer = 1.6;
            this.spawnRingVfx(ah.x, ah.y, 46, 0x10b981, 240, false);
          } else if (ah.id === "siyan") {
            ah.defCd = 5.5;
            ah.invulnTimer = 0.9;
            ah.shield = Math.max(ah.shield || 0, 90);
            const dLen = Math.hypot(dodgeX, dodgeY) || 1;
            ah.x += (dodgeX / dLen) * 125;
            ah.y += (dodgeY / dLen) * 125;
            this.spawnRingVfx(ah.x, ah.y, 50, 0x38bdf8, 220, false);
          } else if (ah.id === "yan" || ah.id === "malek" || ah.id === "johana") {
            ah.defCd = 8.0;
            ah.shield = (ah.shield || 0) + Math.round(160 * aiScale);
            this.spawnRingVfx(ah.x, ah.y, 52, Phaser.Display.Color.HexStringToColor(ah.color).color, 260, false);
          }
        }

        // 6b. Tactical Retreat & Recovery when critically low HP
        const retreatThreshold = (ah.id === "kaizan" || ah.id === "irpen") ? 0.19 : 0.28;
        if (!ah.retreating && ah.hp / ah.maxHp <= retreatThreshold) ah.retreating = true;
        if (ah.retreating && ah.hp / ah.maxHp >= 0.74) ah.retreating = false;

        if (ah.x < CITY_GATE_X - 20) {
          ah.hp = Math.min(ah.maxHp, ah.hp + (ah.retreating ? 22 : 10) * aiScale * dt);
        }

        if (isPrologueWave && !gameState.prologueAlerted) {
          // Stay inside the city gate watching the vanguard scouts engage before sortieing out!
          const holdX = CITY_GATE_X - 160;
          moveUnitToward(ah, holdX, ly, effSpeed * 0.85, dt, 16);
          resolvePosition(ah, 16, true);
          return;
        }

        if (inDanger) {
          const dLen = Math.hypot(dodgeX, dodgeY) || 1;
          ah.x += (dodgeX / dLen) * effSpeed * 1.22 * dt;
          ah.y += (dodgeY / dLen) * effSpeed * 1.22 * dt;
        } else if (ah.retreating) {
          const safeChapel = gameState.allyBuildings.find((b) => !b.destroyed && b.kind === "chapel");
          const safeX = safeChapel ? safeChapel.x : Math.max(HEAL_SANCTUARY.x, CITY_GATE_X - 240);
          const safeY = safeChapel ? safeChapel.y : ly;
          if (Math.hypot(safeX - ah.x, safeY - ah.y) > 36) {
            moveUnitToward(ah, safeX, safeY, effSpeed * 1.08, dt, 16);
          }
          if (!isPrologueWave && ah.defCd <= 0) {
            if (ah.id === "irpen" || ah.id === "malek" || ah.id === "johana") {
              ah.defCd = 7.5;
              ah.hp = Math.min(ah.maxHp, ah.hp + Math.round(110 * aiScale));
              ah.shield = (ah.shield || 0) + Math.round(130 * aiScale);
              this.spawnRingVfx(ah.x, ah.y, 64, Phaser.Display.Color.HexStringToColor(ah.color).color, 280, false);
            }
          }
        } else {
          // 6c. Smart Priority Target Selection
          let targetE = null;
          let bestScore = -1e9;
          const maxSearchR = ah.x < CITY_GATE_X + 10 ? 1150 : 1650;
          for (const e of gameState.enemies) {
            if (e.isBase || (e.isNeutral && !e.hostile) || e.isRangBoss || e.hp <= 0) continue;
            const d = Math.hypot(e.x - ah.x, e.y - ah.y);
            const isBreacher = e.x < CITY_GATE_X + 20;
            if (d > maxSearchR && !(isBreacher && d < 2600)) continue;
            let score = -d;
            if (isBreacher) score += 950;
            if (e.isBoss) score += 420;
            if (e.hp / e.maxHp < 0.3) score += 260;
            if (h.respawnTimer <= 0 && Math.hypot(e.x - h.x, e.y - h.y) < 380 && h.hp / h.maxHp < 0.55) score += 280;
            if (score > bestScore) { bestScore = score; targetE = e; }
          }

          if (!isPrologueWave && ah.defCd <= 0 && (ah.id === "johana" || ah.id === "yan")) {
            let needHeal = h.respawnTimer <= 0 && h.hp / h.maxHp < 0.7 && Math.hypot(h.x - ah.x, h.y - ah.y) <= 380;
            if (!needHeal) {
              needHeal = gameState.aiHeroes.some((o) => o.respawnTimer <= 0 && o.hp / o.maxHp < 0.68 && Math.hypot(o.x - ah.x, o.y - ah.y) <= 380);
            }
            if (needHeal) {
              ah.defCd = ah.id === "johana" ? 5.8 : 9.0;
              const healAmt = Math.round((ah.id === "johana" ? 135 : 110) * aiScale);
              this.spawnRingVfx(ah.x, ah.y, 260, ah.id === "johana" ? 0xfef08a : 0x94a3b8, 320, false);
              if (h.respawnTimer <= 0 && !(h.healBlockTimer > 0) && Math.hypot(h.x - ah.x, h.y - ah.y) <= 380) {
                h.hp = Math.min(h.maxHp, h.hp + healAmt);
                this.spawnFloatText(h.x, h.y - 26, `+${healAmt}`, "#4ade80");
              }
              gameState.aiHeroes.forEach((o) => {
                if (o.respawnTimer <= 0 && Math.hypot(o.x - ah.x, o.y - ah.y) <= 380) {
                  o.hp = Math.min(o.maxHp, o.hp + healAmt);
                }
              });
            }
          }

          if (targetE) {
            const dx = targetE.x - ah.x, dy = targetE.y - ah.y;
            const d = Math.hypot(dx, dy) || 1;
            const isRanged = ah.range >= 140;

            if (d > ah.range) {
              moveUnitToward(ah, targetE.x, targetE.y, effSpeed, dt, 16);
            } else if (isRanged && d < ah.range * 0.56 && ah.atkTimer > 0) {
              ah.x -= (dx / d) * effSpeed * 0.85 * dt;
              ah.y -= (dy / d) * effSpeed * 0.85 * dt;
            }

            if (d <= ah.range + 12 && ah.atkTimer <= 0) {
              ah.atkTimer = effCd;
              if (ah.range > 80) {
                const ang = Math.atan2(dy, dx);
                const col = Phaser.Display.Color.HexStringToColor(ah.color).color;
                gameState.projectiles.push({
                  x: ah.x, y: ah.y, vx: Math.cos(ang) * 580, vy: Math.sin(ang) * 580,
                  dmg: effAtk * 1.45, color: col, r: 5, life: 0.95, fromHero: false, sourceHeroId: ah.id
                });
              } else {
                damageEnemy(targetE, effAtk * 1.45, false, false, ah.id);
                if (ah.id === "kaizan" && ah.berserkTimer > 0) {
                  ah.hp = Math.min(ah.maxHp, ah.hp + Math.round(effAtk * 0.45));
                }
              }
            }

            // 6d. Hero-Specific Signature Skills (Sealed during Prologue)
            if (!isPrologueWave && ah.skillCd <= 0 && d <= Math.max(260, ah.range + 75)) {
              const col = Phaser.Display.Color.HexStringToColor(ah.color).color;
              const ang = Math.atan2(dy, dx);
              ah.skillCd = 4.2;

              if (ah.isAcademyAce) {
                if (ah.academyElem === "fire") {
                  gameState.projectiles.push({
                    x: ah.x, y: ah.y, vx: Math.cos(ang) * 580, vy: Math.sin(ang) * 580,
                    dmg: effAtk * 2.0 + 28, color: 0xf97316, r: 8, splash: 82, life: 0.9, fromHero: false
                  });
                } else if (ah.academyElem === "ice") {
                  this.spawnRingVfx(targetE.x, targetE.y, 115, 0x38bdf8, 300, false);
                  gameState.enemies.forEach((e) => {
                    if (!e.isBase && (!e.isNeutral || e.hostile) && !e.isRangBoss && Math.hypot(e.x - targetE.x, e.y - targetE.y) <= 120) {
                      damageEnemy(e, effAtk * 1.85 + 24, false, true);
                    }
                  });
                } else if (ah.academyElem === "lightning") {
                  this.spawnPillarVfx(targetE.x, targetE.y, 88, 0xfacc15, 340);
                  gameState.enemies.forEach((e) => {
                    if (!e.isBase && (!e.isNeutral || e.hostile) && !e.isRangBoss && Math.hypot(e.x - targetE.x, e.y - targetE.y) <= 105) {
                      damageEnemy(e, effAtk * 2.2 + 32, false, true);
                    }
                  });
                } else {
                  this.spawnRingVfx(ah.x, ah.y, 130, 0x4ade80, 300, false);
                  gameState.enemies.forEach((e) => {
                    if (!e.isBase && (!e.isNeutral || e.hostile) && !e.isRangBoss && Math.hypot(e.x - ah.x, e.y - ah.y) <= 135) {
                      damageEnemy(e, effAtk * 1.75 + 22, false, false);
                    }
                  });
                  if (h.respawnTimer <= 0 && !(h.healBlockTimer > 0) && Math.hypot(h.x - ah.x, h.y - ah.y) <= 260) h.hp = Math.min(h.maxHp, h.hp + 55);
                }
              } else if (ah.isRang) {
                this.spawnFloatText(ah.x, ah.y - 30, "🍪 무시 - 건빵 던지기!", "#fde68a");
                [-0.18, 0, 0.18].forEach((off) => {
                  gameState.projectiles.push({
                    x: ah.x, y: ah.y, vx: Math.cos(ang + off) * 540, vy: Math.sin(ang + off) * 540,
                    dmg: effAtk * 2.5 + 45, color: 0xfde68a, r: 7, splash: 65, life: 0.9, fromHero: false
                  });
                });
              } else if (ah.id === "irpen") {
                this.spawnSlashVfx(ah.x + Math.cos(ang) * 32, ah.y + Math.sin(ang) * 32, ang, 110, 0xa855f7);
                gameState.enemies.forEach((e) => {
                  if (!e.isBase && (!e.isNeutral || e.hostile) && !e.isRangBoss && Math.hypot(e.x - ah.x, e.y - ah.y) <= 150) {
                    damageEnemy(e, effAtk * 2.9 + 55, false, true, ah.id);
                  }
                });
              } else if (ah.id === "siyan") {
                this.spawnSlashVfx(ah.x, ah.y, ang, 95, 0x38bdf8);
                [-0.16, 0, 0.16].forEach((off) => {
                  gameState.projectiles.push({
                    x: ah.x, y: ah.y, vx: Math.cos(ang + off) * 620, vy: Math.sin(ang + off) * 620,
                    dmg: effAtk * 2.1 + 35, color: 0x38bdf8, r: 5, life: 0.85, fromHero: false, sourceHeroId: ah.id
                  });
                });
              } else if (ah.id === "erna") {
                this.spawnRingVfx(targetE.x, targetE.y, 130, 0xfacc15, 340, false);
                gameState.enemies.forEach((e) => {
                  if (!e.isBase && (!e.isNeutral || e.hostile) && !e.isRangBoss && Math.hypot(e.x - targetE.x, e.y - targetE.y) <= 135) {
                    damageEnemy(e, effAtk * 3.1 + 65, false, true, ah.id);
                  }
                });
                if (ah.hp / ah.maxHp <= 0.38 && ah.ultCd <= 0) {
                  ah.ultCd = 38.0;
                  ah.invulnTimer = 1.6;
                  ah.stormTimer = 7.5;
                  this.spawnRingVfx(ah.x, ah.y, 180, 0xfde047, 420, true);
                }
              } else if (ah.id === "kaizan") {
                let hits = 0;
                this.spawnSlashVfx(ah.x + Math.cos(ang) * 28, ah.y + Math.sin(ang) * 28, ang, 115, 0xef4444);
                gameState.enemies.forEach((e) => {
                  if (!e.isBase && (!e.isNeutral || e.hostile) && !e.isRangBoss && Math.hypot(e.x - ah.x, e.y - ah.y) <= 155) {
                    damageEnemy(e, effAtk * 2.8 + 50, false, true, ah.id);
                    hits++;
                  }
                });
                if (hits > 0) ah.hp = Math.min(ah.maxHp, ah.hp + Math.min(120, hits * 22) * aiScale);
                if (ah.ultCd <= 0 && (targetE.isBoss || hits >= 3)) {
                  ah.ultCd = 22.0;
                  ah.berserkTimer = 7.0;
                  this.spawnRingVfx(ah.x, ah.y, 145, 0xef4444, 340, true);
                }
              } else if (ah.id === "rellin") {
                if (gameState.allies.length < 32) {
                  spawnAllyUnit("infantry", ah.x + 28, ah.y - 16);
                  spawnAllyUnit("infantry", ah.x + 28, ah.y + 16);
                }
                this.spawnRingVfx(targetE.x, targetE.y, 120, 0x9333ea, 300, false);
                gameState.enemies.forEach((e) => {
                  if (!e.isBase && (!e.isNeutral || e.hostile) && !e.isRangBoss && Math.hypot(e.x - targetE.x, e.y - targetE.y) <= 125) {
                    damageEnemy(e, effAtk * 2.5 + 45, false, false, ah.id);
                  }
                });
              } else if (ah.id === "morgath") {
                this.spawnRingVfx(ah.x, ah.y, 150, 0xbe123c, 320, false);
                let hits = 0;
                gameState.enemies.forEach((e) => {
                  if (!e.isBase && (!e.isNeutral || e.hostile) && !e.isRangBoss && Math.hypot(e.x - ah.x, e.y - ah.y) <= 155) {
                    damageEnemy(e, effAtk * 2.7 + 50, false, true, ah.id);
                    hits++;
                  }
                });
                if (hits > 0) ah.hp = Math.min(ah.maxHp, ah.hp + Math.round(45 * aiScale));
              } else if (ah.id === "malek") {
                [-0.2, 0, 0.2].forEach((off) => {
                  gameState.projectiles.push({
                    x: ah.x, y: ah.y, vx: Math.cos(ang + off) * 500, vy: Math.sin(ang + off) * 500,
                    dmg: effAtk * 2.5 + 45, color: 0xd97706, r: 7, splash: 75, life: 0.9, fromHero: false, sourceHeroId: ah.id
                  });
                });
              } else if (ah.id === "yan") {
                this.spawnRingVfx(ah.x, ah.y, 145, 0xf97316, 320, false);
                gameState.enemies.forEach((e) => {
                  if (!e.isBase && (!e.isNeutral || e.hostile) && !e.isRangBoss && Math.hypot(e.x - ah.x, e.y - ah.y) <= 155) {
                    damageEnemy(e, effAtk * 2.6 + 55, false, true, ah.id);
                    const kd = Math.hypot(e.x - ah.x, e.y - ah.y) || 1;
                    e.kbX = (e.kbX || 0) + ((e.x - ah.x) / kd) * 180;
                    e.kbY = (e.kbY || 0) + ((e.y - ah.y) / kd) * 180;
                  }
                });
              } else if (ah.id === "felix") {
                [-0.22, -0.07, 0.07, 0.22].forEach((off) => {
                  gameState.projectiles.push({
                    x: ah.x, y: ah.y, vx: Math.cos(ang + off) * 640, vy: Math.sin(ang + off) * 640,
                    dmg: effAtk * 2.1 + 35, color: 0x10b981, r: 5, life: 0.9, fromHero: false, sourceHeroId: ah.id
                  });
                });
              } else if (ah.id === "johana") {
                this.spawnRingVfx(targetE.x, targetE.y, 135, 0xfef08a, 320, false);
                gameState.enemies.forEach((e) => {
                  if (!e.isBase && (!e.isNeutral || e.hostile) && !e.isRangBoss && Math.hypot(e.x - targetE.x, e.y - targetE.y) <= 140) {
                    damageEnemy(e, effAtk * 2.4 + 45, false, true, ah.id);
                  }
                });
              } else {
                this.spawnRingVfx(ah.x, ah.y, 145, col, 320, false);
                gameState.enemies.forEach((e) => {
                  if (!e.isBase && (!e.isNeutral || e.hostile) && !e.isRangBoss && Math.hypot(e.x - ah.x, e.y - ah.y) <= 155) {
                    damageEnemy(e, effAtk * 2.6 + 55, false, true, ah.id);
                  }
                });
              }
            }
          } else {
            // 6e. Dynamic Lane Rotation / Forward Patrol
            const threatenedGate = gameState.gates.find((g) => !g.destroyed && g.hp < g.maxHp * 0.78)
              || gameState.gates.find((g) => g.destroyed);
            const patrolY = threatenedGate ? threatenedGate.y : ly;
            const patrolX = threatenedGate && threatenedGate.destroyed
              ? CITY_GATE_X - 60
              : Math.min(CITY_GATE_X + 920, Math.max(CITY_GATE_X + 280, h && h.respawnTimer <= 0 ? h.x + 140 : CITY_GATE_X + 280));
            const dx = patrolX - ah.x, dy = patrolY - ah.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 34) {
              moveUnitToward(ah, patrolX, patrolY, effSpeed * 0.95, dt, 16);
            }
          }
        }
        resolvePosition(ah, 16, true);
        if (ah.hp <= 0) {
          ah.hp = 0;
          ah.shield = 0;
          ah.retreating = false;
          ah.respawnTimer = gameState.devRespawnSec || 30.0;
          if (ah.id === "rellin") {
            gameState.allies.forEach((a) => { if (a.isUndead) a.hp = 0; });
          }
          this.spawnFloatText(ah.x, ah.y - 24, `💀 ${ah.name} 전사 (30초 후 부활)`, "#f87171");
        }
      });
      for (let i = gameState.aiHeroes.length - 1; i >= 0; i--) {
        if (gameState.aiHeroes[i]._remove) {
          this.destroyEntityVisual(gameState.aiHeroes[i].vis);
          gameState.aiHeroes.splice(i, 1);
          if (!gameState.aiHeroes.some((a) => a.isAcademyAce)) {
            showStory("🎓 아카데미 말썽꾸러기들 : \"이, 이건 수준 낮은 난장판이라 상대할 가치가 없군! 천재들은 전략적 후퇴를 한다!\" (아카데미로 철수)");
          }
        }
      }

      // 7. Wave Spawning (Wave 1 Prologue = finite vanguard, Wave 2+ = continuous skirmish)
      const w = WAVES[gameState.waveIdx];
      const activeBoss = gameState.enemies.find((e) => e.isBoss && (!e.isNeutral || e.hostile));
      if (window.AudioSys.bgmMode === "auto") {
        window.AudioSys.bgmTrack = activeBoss ? window.AudioSys.getBossTrack(activeBoss.name) : (gameState.waveIdx >= 4 ? 1 : 0);
        window.AudioSys.bossBgmKey = activeBoss ? window.AudioSys.getBossKey(activeBoss.name) : "";
      } else {
        window.AudioSys.bossBgmKey = "";
      }

      if (!w.isPrologue && (!gameState.isSandbox || gameState.sandboxAutoWave)) {
        gameState.skirmishTimer -= dt;
        const mobCount = gameState.enemies.filter((e) => !e.isBase).length;
        if (gameState.skirmishTimer <= 0 && mobCount < 130) {
          gameState.skirmishTimer = 1.85 / DIFFICULTIES[gameState.difficulty].spawnRate;
          for (let k = 0; k < 4; k++) spawnWaveEnemy(false, true);
        }
      }

      if (!gameState.isSandbox || gameState.sandboxAutoWave) {
        gameState.waveTimer += dt;
        const bossSpawnAt = w.isPrologue ? 50 : 110;
        const waveDuration = w.isPrologue ? 120 : 180;
        if (w.boss && !gameState.bossSpawned && gameState.waveTimer >= bossSpawnAt) {
          gameState.bossSpawned = true;
          spawnWaveEnemy(true);
        }
        if (gameState.waveRemainingToSpawn > 0) {
          gameState.spawnTimer -= dt;
          if (gameState.spawnTimer <= 0) {
            spawnWaveEnemy(false);
            gameState.waveRemainingToSpawn -= 1;
            gameState.spawnTimer = w.isPrologue ? 0.55 : 0.45 / DIFFICULTIES[gameState.difficulty].spawnRate;
          }
        }
        if (gameState.waveIdx < WAVES.length - 1) {
          if (gameState.waveTimer >= waveDuration) {
            startWave(gameState.waveIdx + 1);
          }
        } else if (gameState.bossSpawned && !gameState.bossIntroPending && !activeBoss && gameState.waveRemainingToSpawn <= 0) {
          endGame(true, "에젠다르 성을 완벽히 수호해냈습니다!");
        }
      }

      // 7b. Kobold Colony & Necromancer Tomb War Spawning
      const tomb = gameState.enemies.find((e) => e.isTomb && e.hp > 0);
      if (tomb) {
        gameState.tombSpawnTimer = (gameState.tombSpawnTimer ?? 4.0) - dt;
        if (gameState.tombSpawnTimer <= 0) {
          gameState.tombSpawnTimer = 9.0;
          const diff = DIFFICULTIES[gameState.difficulty];
          this.spawnRingVfx(tomb.x, tomb.y, 120, 0x9333ea, 360, false);
          for (let k = 0; k < 4; k++) {
            const uhp = Math.round(240 * diff.hpMult);
            gameState.enemies.push({
              name: "무덤 시체 병사", isBoss: false, isBase: false, laneIdx: 2,
              hp: uhp, maxHp: uhp, atk: Math.round(22 * diff.atkMult), range: 24, speed: 108, r: 12,
              x: tomb.x - 30, y: tomb.y + (k - 1.5) * 38, cd: 0.9, atkTimer: 0, hitFlash: 0
            });
          }
        }
      }
      if (gameState.koboldWar) {
        const colony = gameState.enemies.find((e) => e.isKoboldColony && e.hp > 0);
        if (colony) {
          gameState.koboldRaidTimer -= dt;
          if (gameState.koboldRaidTimer <= 0) {
            gameState.koboldRaidTimer = 12.0;
            const diff = DIFFICULTIES[gameState.difficulty];
            this.spawnRingVfx(colony.x, colony.y, 115, 0xef4444, 380, false);
            this.spawnFloatText(colony.x, colony.y - 40, "⚔️ 코볼트 부족 병력 출진!", "#f87171");
            for (let k = 0; k < 4; k++) {
              const isR = k === 3;
              const khp = Math.round((isR ? 210 : 290) * diff.hpMult);
              gameState.enemies.push({
                name: isR ? "코볼트 투창병" : "코볼트 약탈자",
                isBoss: false, isBase: false, isNeutral: true, isKobold: true, hostile: true,
                isRanged: isR, laneIdx: 2,
                hp: khp, maxHp: khp, atk: Math.round((isR ? 20 : 22) * diff.atkMult),
                range: isR ? 215 : 24, speed: isR ? 96 : 114, r: 12,
                x: colony.x - 30 + (Math.random() * 50 - 25),
                y: colony.y + (k - 1.5) * 34,
                cd: isR ? 1.25 : 0.9, atkTimer: 0, hitFlash: 0
              });
            }
          }
        } else {
          gameState.koboldWar = false;
        }
      }

      // 8. Enemies AI (with Knockback & Hit Flash + Attacking Ally Buildings & Over-Wall Bombardment!)
      gameState.enemies.forEach((e) => {
        e.atkTimer = Math.max(0, e.atkTimer - dt);
        e.hitFlash = Math.max(0, (e.hitFlash || 0) - dt);
        if (e.plagueTimer > 0 && e.hp > 0) {
          e.plagueTimer -= dt;
          e.plagueTick = (e.plagueTick || 0) - dt;
          if (e.plagueTick <= 0) {
            e.plagueTick = 0.5;
            damageEnemy(e, Math.round((e.plagueDps || 16) * 0.5), true, false);
            if (e.hp <= 0) return;
          }
        }
        if (e.plagueTimer > 0 && !e.isBase) {
          e.plagueTimer -= dt;
          e.plagueTick = (e.plagueTick || 0) - dt;
          if (e.plagueTick <= 0) {
            e.plagueTick = 0.5;
            damageEnemy(e, Math.max(8, Math.round((e.plagueDps || 24) * 0.5)), true, false);
            if (e.hp <= 0) return;
          }
        }
        if (e.kbX || e.kbY) {
          e.x += (e.kbX || 0) * dt;
          e.y += (e.kbY || 0) * dt;
          e.kbX *= Math.pow(0.05, dt);
          e.kbY *= Math.pow(0.05, dt);
        }
        if (e.isBase) {
          if (e.isNeutral && !e.hostile) return;
          if (e.atk > 0 && e.atkTimer <= 0) {
            let bTarget = null, bMinD = e.range;
            if (h.respawnTimer <= 0) {
              const hd = Math.hypot(h.x - e.x, h.y - e.y);
              if (hd <= bMinD) { bMinD = hd; bTarget = h; }
            }
            for (const ah of gameState.aiHeroes) {
              if (ah.respawnTimer > 0) continue;
              const d = Math.hypot(ah.x - e.x, ah.y - e.y);
              if (d <= bMinD) { bMinD = d; bTarget = ah; }
            }
            for (const a of gameState.allies) {
              const d = Math.hypot(a.x - e.x, a.y - e.y);
              if (d <= bMinD) { bMinD = d; bTarget = a; }
            }
            if (bTarget) {
              e.atkTimer = e.cd;
              const ang = Math.atan2(bTarget.y - e.y, bTarget.x - e.x);
              const bCol = e.isKoboldColony ? 0xf97316 : (e.isTomb ? 0x9333ea : 0xf43f5e);
              if (e.vis?.sprite) {
                this.tweens.killTweensOf(e.vis.sprite);
                e.vis.sprite.setScale(1.22, 0.96);
                this.tweens.add({ targets: e.vis.sprite, scaleX: 1.1, scaleY: 1.1, duration: 190, ease: "Back.easeOut" });
              }
              this.spawnRingVfx(e.x, e.y, 58, bCol, 240, false);
              if (e.isKoboldColony) {
                [-0.14, 0, 0.14].forEach((off) => {
                  gameState.enemyProjectiles.push({ x: e.x, y: e.y, vx: Math.cos(ang + off) * 360, vy: Math.sin(ang + off) * 360, dmg: Math.round(e.atk * 0.65), color: bCol });
                });
              } else {
                gameState.enemyProjectiles.push({ x: e.x, y: e.y, vx: Math.cos(ang) * 360, vy: Math.sin(ang) * 360, dmg: e.atk, color: bCol });
              }
            }
          }
          return;
        }
        if (e.isNeutral && !e.hostile) {
          const hd = Math.hypot((e.homeX || e.x) - e.x, (e.homeY || e.y) - e.y);
          if (hd > 35) {
            e.x += (((e.homeX || e.x) - e.x) / hd) * e.speed * 0.6 * dt;
            e.y += (((e.homeY || e.y) - e.y) / hd) * e.speed * 0.6 * dt;
          }
          return;
        }
        const inDeerField = gameState.deerFields?.find((df) => Math.hypot(e.x - df.x, e.y - df.y) <= df.r);
        if (inDeerField) {
          e.deerConfused = true;
          e.atkTimer = Math.max(e.atkTimer || 0, 0.25);
          if (e.isBoss) e.skillCd = Math.max(e.skillCd || 0, 0.35);
          e.deerWanderTimer = (e.deerWanderTimer || 0) - dt;
          if (!e.deerWanderTarget || e.deerWanderTimer <= 0 || Math.hypot(e.deerWanderTarget.x - e.x, e.deerWanderTarget.y - e.y) < 18) {
            e.deerWanderTimer = 0.75 + Math.random() * 0.85;
            const ang = Math.random() * Math.PI * 2;
            const rad = Math.random() * inDeerField.r * 0.78;
            e.deerWanderTarget = {
              x: inDeerField.x + Math.cos(ang) * rad,
              y: inDeerField.y + Math.sin(ang) * rad
            };
          }
          const dwx = e.deerWanderTarget.x - e.x;
          const dwy = e.deerWanderTarget.y - e.y;
          const dwd = Math.hypot(dwx, dwy) || 1;
          e.x += (dwx / dwd) * e.speed * 0.65 * dt;
          e.y += (dwy / dwd) * e.speed * 0.65 * dt;
          resolvePosition(e, e.r || 12, false);
          return;
        }
        e.deerConfused = false;

        // Boss Enrage at 50% HP + Smart Telegraphed Signature Skills
        if (e.isBoss) {
          if (!e.enraged && e.hp <= e.maxHp * 0.5) {
            e.enraged = true;
            e.atk = Math.round(e.atk * 1.38);
            e.speed = Math.round(e.speed * 1.25);
            const vp = window.AudioSys.getBossVoiceProfile(e.name);
            this.spawnRingVfx(e.x, e.y, 175, 0xef4444, 480, true);
            this.spawnFloatText(e.x, e.y - 36, `🔥 ${e.name} 격노!`, "#fb923c", true);
            window.AudioSys.speak(vp.enrage, vp.pitch, Math.min(1.1, vp.rate + 0.04), vp.female, e.name);
          }
          e.maxMp = e.maxMp || 100;
          if (e.mp === undefined) e.mp = e.maxMp;
          e.mp = Math.min(e.maxMp, e.mp + 3.5 * dt);
          e.skillCd = Math.max(0, (e.skillCd !== undefined ? e.skillCd : 5.5) - dt);
          if (e.skillCd <= 0 && e.mp < 25) {
            e.skillCd = 1.6;
            this.spawnFloatText(e.x, e.y - 34, "💧 마나 고갈! (스킬 불발)", "#60a5fa");
          } else if (e.skillCd <= 0) {
            e.mp -= 25;
            e.skillCd = e.enraged ? 6.2 : 8.0;
            e.skillCount = (e.skillCount || 0) + 1;
            const isLethal = (e.skillCount % (e.enraged ? 2 : 3)) === 0;
            const anyBreached = gameState.gates.some((g) => g.destroyed);
            let arenaAim = null;
            if (e.arenaTeam) {
              let bestD = Infinity;
              for (const o of gameState.enemies) {
                if (o === e || o.hp <= 0 || !o.arenaTeam || o.arenaTeam === e.arenaTeam) continue;
                const d = Math.hypot(o.x - e.x, o.y - e.y);
                if (d < bestD) { bestD = d; arenaAim = o; }
              }
            }
            const rawAimTx = arenaAim ? arenaAim.x : (h.respawnTimer <= 0 ? h.x : CITY_GATE_X + 120);
            const aimTx = e.arenaTeam ? rawAimTx : (anyBreached ? rawAimTx : Math.max(CITY_GATE_X + 35, rawAimTx));
            const aimTy = arenaAim ? arenaAim.y : (h.respawnTimer <= 0 ? h.y : (gameState.gates[e.laneIdx ?? 1]?.y || GATE_Y));
            const preTgLen = gameState.telegraphs.length;
            const prePrLen = gameState.enemyProjectiles.length;
            const preEnLen = gameState.enemies.length;
            const angToHero = Math.atan2(aimTy - e.y, aimTx - e.x);

            if (/클라크|칼데라|정찰대장/.test(e.name)) {
              if (isLethal) {
                showStory(`💀 ${e.name} : "검이란, 이렇게 쓰는 것이다. 투항하지 않으면 죽음 뿐이다!"`);
                window.AudioSys.play("boss");
                this.spawnFloatText(e.x, e.y - 38, "☠️ [강타] 전선 돌파!", "#ef4444", true);
                gameState.telegraphs.push({ x: aimTx, y: aimTy, r: 235, dmg: Math.round(e.atk * 3.2), color: 0xf97316, vfxStyle: "slash", isLethal: true, bossRef: e, dashBoss: true, t: 0, duration: 1.55 });
              } else {
                this.spawnFloatText(e.x, e.y - 34, "⚔️ 돌진 참격", "#fb923c");
                gameState.telegraphs.push({ x: e.x + Math.cos(angToHero) * 145, y: e.y + Math.sin(angToHero) * 145, r: 145, dmg: Math.round(e.atk * 1.65), color: 0xfb923c, vfxStyle: "slash", bossRef: e, dashBoss: true, t: 0, duration: 0.95 });
                [-0.24, 0, 0.24].forEach((off) => {
                  gameState.enemyProjectiles.push({ x: e.x, y: e.y, vx: Math.cos(angToHero + off) * 450, vy: Math.sin(angToHero + off) * 450, dmg: Math.round(e.atk * 0.9), color: 0xfb923c, life: 1.35 });
                });
              }
            } else if (/윌리엄|푸른깃창/.test(e.name)) {
              if (isLethal) {
                showStory(`💀 ${e.name} : "...하루 본다. 전군, 돌파하라!"`);
                window.AudioSys.play("boss");
                this.spawnFloatText(e.x, e.y - 38, "☠️ [강타] 기마대 돌격!", "#38bdf8", true);
                for (let k = 0; k < 2; k++) {
                  gameState.telegraphs.push({ x: aimTx + k * 90, y: aimTy + (k === 0 ? 0 : 45), r: 210, dmg: Math.round(e.atk * 3.0), color: 0x38bdf8, vfxStyle: "lance", isLethal: true, bossRef: e, dashBoss: k === 0, t: 0, duration: 1.6 });
                }
              } else {
                this.spawnFloatText(e.x, e.y - 34, "🔱 기마 돌격", "#38bdf8");
                gameState.telegraphs.push({ x: aimTx, y: aimTy, r: 135, dmg: Math.round(e.atk * 1.6), color: 0x38bdf8, vfxStyle: "lance", bossRef: e, dashBoss: true, t: 0, duration: 0.95 });
                [-0.3, -0.15, 0, 0.15, 0.3].forEach((off) => {
                  gameState.enemyProjectiles.push({ x: e.x, y: e.y, vx: Math.cos(angToHero + off) * 490, vy: Math.sin(angToHero + off) * 490, dmg: Math.round(e.atk * 0.85), color: 0x38bdf8, life: 1.3 });
                });
              }
            } else if (e.name.includes("엘리엇")) {
              if (isLethal) {
                showStory(`💀 궁병단장 엘리엇 : "직접 놈들을 쏴죽이지 못하는게 답답할 따름이다!"`);
                window.AudioSys.play("boss");
                this.spawnFloatText(e.x, e.y - 38, "🏹 [강타] 천공 화살 폭우!", "#e879f9", true);
                for (let k = -3; k <= 3; k++) {
                  gameState.enemyProjectiles.push({ x: e.x, y: e.y, vx: Math.cos(angToHero + k * 0.12) * 560, vy: Math.sin(angToHero + k * 0.12) * 560, dmg: Math.round(e.atk * 1.35), color: 0xe879f9, life: 1.55 });
                }
                gameState.telegraphs.push({ x: aimTx, y: aimTy, r: 165, dmg: Math.round(e.atk * 2.4), color: 0xe879f9, vfxStyle: "lance", isLethal: true, bossRef: e, t: 0, duration: 1.35 });
              } else {
                this.spawnFloatText(e.x, e.y - 34, "🏹 일제 사격", "#e879f9");
                [-0.24, -0.12, 0, 0.12, 0.24].forEach((off) => {
                  gameState.enemyProjectiles.push({ x: e.x, y: e.y, vx: Math.cos(angToHero + off) * 520, vy: Math.sin(angToHero + off) * 520, dmg: Math.round(e.atk * 0.95), color: 0xe879f9, life: 1.45 });
                });
              }
            } else if (e.name.includes("제이나")) {
              if (isLethal) {
                showStory(`💀 용기사 제이나 : "꺄핳~ 저것도 부숴볼까?? 다 날아가네, 꺄하하~~"`);
                window.AudioSys.play("boss");
                this.spawnFloatText(e.x, e.y - 38, "🐉 [강타] 기막힌 용혈 강하!", "#f97316", true);
                gameState.telegraphs.push({ x: aimTx, y: aimTy, r: 225, dmg: Math.round(e.atk * 3.1), color: 0xf97316, vfxStyle: "lance", isLethal: true, bossRef: e, dashBoss: true, t: 0, duration: 1.45 });
              } else {
                this.spawnFloatText(e.x, e.y - 34, "🔥 용화염 창술", "#fb923c");
                gameState.telegraphs.push({ x: aimTx, y: aimTy, r: 135, dmg: Math.round(e.atk * 1.65), color: 0xf97316, vfxStyle: "lance", bossRef: e, dashBoss: true, t: 0, duration: 0.95 });
              }
            } else if (/르니에사|나흐낙|반소른/.test(e.name)) {
              const isHermit = e.name.includes("반소른");
              const isMage = e.name.includes("르니에사");
              if (isLethal) {
                const line = isHermit ? "...방해하지 마라. 어둠 속으로 스러지거라." : (isMage ? "어리석은 자들이여, 대마법의 심연을 보라!" : "그림자 속에서 네놈들의 숨통을 끊어주마!");
                showStory(`💀 ${e.name} : "${line}"`);
                window.AudioSys.play("boss");
                this.spawnFloatText(e.x, e.y - 38, isMage ? "✨ [강타] 비전 유성 낙하!" : "🌑 [강타] 그림자 암습!", isMage ? "#e879f9" : "#a855f7", true);
                const cnt = isMage ? 3 : 1;
                for (let k = -(cnt - 1) / 2; k <= (cnt - 1) / 2; k++) {
                  gameState.telegraphs.push({ x: aimTx + k * 105, y: aimTy, r: isMage ? 175 : 210, dmg: Math.round(e.atk * 2.9), color: isMage ? 0xe879f9 : 0x9333ea, vfxStyle: isMage ? "curse" : "slash", isLethal: true, bossRef: e, dashBoss: !isMage, t: 0, duration: 1.55 });
                }
              } else {
                this.spawnFloatText(e.x, e.y - 34, isMage ? "✨ 비전 탄막" : (isHermit ? "🌫️ 은둔자의 주술" : "🌑 그림자 쐐기"), isMage ? "#e879f9" : "#c084fc");
                [-0.28, -0.14, 0, 0.14, 0.28].forEach((off) => {
                  gameState.enemyProjectiles.push({ x: e.x, y: e.y, vx: Math.cos(angToHero + off) * 440, vy: Math.sin(angToHero + off) * 440, dmg: Math.round(e.atk * 0.9), color: isMage ? 0xe879f9 : 0xa855f7, life: 1.45 });
                });
              }
            } else if (/렐린|본 드래곤/.test(e.name)) {
              const isDrg = e.name.includes("본 드래곤");
              if (isLethal) {
                showStory(isDrg ? `💀 본 드래곤 : "크오오오... 에젠다르를 집어삼켜라!"` : `💀 네크로맨서 렐린 : "죽은 자들의 행진이다... 전부 무덤으로 돌아가라!"`);
                window.AudioSys.play("boss");
                this.spawnFloatText(e.x, e.y - 38, isDrg ? "☠️ [즉사기] 드래곤 브레스!" : "☠️ [강타] 사령 대폭발!", "#c084fc", true);
                gameState.telegraphs.push({ x: aimTx, y: aimTy, r: isDrg ? 295 : 250, dmg: Math.round(e.atk * (isDrg ? 3.8 : 3.3)), color: 0x9333ea, vfxStyle: isDrg ? "dragon" : "curse", isLethal: true, bossRef: e, t: 0, duration: 1.8 });
              } else {
                this.spawnFloatText(e.x, e.y - 34, isDrg ? "🐉 드래곤 브레스" : "💀 사령의 족쇄", "#c084fc");
                for (let k = -1; k <= 1; k++) {
                  gameState.telegraphs.push({ x: aimTx + k * 105, y: aimTy + k * 45, r: 145, dmg: Math.round(e.atk * 1.75), color: 0xa855f7, vfxStyle: isDrg ? "dragon" : "curse", bossRef: e, t: 0, duration: 1.1 });
                }
                for (let s = 0; s < 3; s++) {
                  gameState.enemies.push({ isBoss: false, isRanged: false, laneIdx: e.laneIdx ?? 1, hp: 220, maxHp: 220, atk: 28, range: 24, speed: 125, r: 11, x: e.x - 18, y: e.y + (s - 1) * 42, cd: 0.85, atkTimer: 0, hitFlash: 0 });
                }
              }
            } else if (/레미/.test(e.name)) {
              if (isLethal) {
                showStory(`🌿 숲의 마녀 레미 : "...이 숲의 경계를 넘은 대가다. 증오의 가시여, 깨어나라!"`);
                window.AudioSys.play("boss");
                this.spawnFloatText(e.x, e.y - 38, "🌿 [필살] 증오의 가시 · 급성장!", "#4ade80", true);
                for (let k = -1; k <= 1; k++) {
                  gameState.telegraphs.push({ x: aimTx + k * 110, y: aimTy + (k === 0 ? 0 : 55), r: 185, dmg: Math.round(e.atk * 2.9), color: 0x22c55e, vfxStyle: "barrage", isLethal: true, bossRef: e, t: 0, duration: 1.55 });
                }
              } else {
                this.spawnFloatText(e.x, e.y - 34, "🌱 휘감는 줄기 · 나무 방패!", "#86efac");
                if (h.respawnTimer <= 0 && Math.hypot(h.x - e.x, h.y - e.y) <= 360) {
                  h.slowTimer = Math.max(h.slowTimer, 2.5);
                  h.slowMult = 0.55;
                }
                gameState.telegraphs.push({ x: aimTx, y: aimTy, r: 150, dmg: Math.round(e.atk * 1.6), color: 0x4ade80, vfxStyle: "barrage", bossRef: e, t: 0, duration: 1.0 });
                [-0.28, 0, 0.28].forEach((off) => {
                  gameState.enemyProjectiles.push({ x: e.x, y: e.y, vx: Math.cos(angToHero + off) * 460, vy: Math.sin(angToHero + off) * 460, dmg: Math.round(e.atk * 0.95), color: 0x4ade80, life: 1.4 });
                });
              }
            } else if (/랑/.test(e.name)) {
              if (isLethal) {
                showStory(`💀 퇴역 용사 랑 : "자꾸 귀찮게 구는 놈에겐 특제 건빵이 약이지!"`);
                window.AudioSys.play("boss");
                this.spawnFloatText(e.x, e.y - 38, "🍪 [즉사급] 특제 건빵 던지기!", "#fde047", true);
                gameState.telegraphs.push({ x: aimTx, y: aimTy, r: 220, dmg: Math.round(e.atk * 2.5), color: 0xf59e0b, vfxStyle: "barrage", isLethal: true, bossRef: e, t: 0, duration: 1.4 });
              } else {
                this.spawnFloatText(e.x, e.y - 34, "🍪 무시 - 건빵 던지기!", "#fde68a");
                [-0.22, 0, 0.22].forEach((off) => {
                  gameState.enemyProjectiles.push({ x: e.x, y: e.y, vx: Math.cos(angToHero + off) * 540, vy: Math.sin(angToHero + off) * 540, dmg: Math.round(e.atk * 1.15), color: 0xfde68a, life: 1.4, rangOnlyHero: true });
                });
              }
            } else if (/코볼트/.test(e.name)) {
              if (isLethal) {
                showStory(`💀 ${e.name} : "붉은 숲의 분노를 맛보아라!"`);
                window.AudioSys.play("boss");
                this.spawnFloatText(e.x, e.y - 38, "☠️ [강타] 부족 총공격!", "#ef4444", true);
                gameState.telegraphs.push({ x: aimTx, y: aimTy, r: 240, dmg: Math.round(e.atk * 3.1), color: 0xdc2626, vfxStyle: "shatter", isLethal: true, bossRef: e, dashBoss: true, t: 0, duration: 1.6 });
                for (let s = 0; s < 4; s++) {
                  gameState.enemies.push({ name: "코볼트 돌격병", isBoss: false, isRanged: false, laneIdx: e.laneIdx ?? 0, hp: 240, maxHp: 240, atk: 26, range: 24, speed: 130, r: 11, x: e.x - 20, y: e.y + (s - 1.5) * 32, cd: 0.85, atkTimer: 0, hitFlash: 0 });
                }
              } else {
                this.spawnFloatText(e.x, e.y - 34, "🪓 부족 돌격", "#f87171");
                gameState.telegraphs.push({ x: aimTx, y: aimTy, r: 150, dmg: Math.round(e.atk * 1.65), color: 0xf87171, vfxStyle: "slash", bossRef: e, t: 0, duration: 1.0 });
              }
            } else if (e.name.includes("그라함")) {
              if (isLethal) {
                showStory(`💀 총사령관 그라함 : "자네들은 선을 넘었어. 제국 전군, 총사령관의 검을 따라 총돌격하라!"`);
                window.AudioSys.play("boss");
                this.spawnFloatText(e.x, e.y - 38, "☠️ [군단 지휘] 제국 총돌격 명령!", "#ef4444", true);
                this.spawnRingVfx(e.x, e.y, 340, 0xdc2626, 480, true);
                gameState.enemies.forEach((allyE) => {
                  if (!allyE.isBase && !allyE.isNeutral && Math.hypot(allyE.x - e.x, allyE.y - e.y) <= 460) {
                    allyE.speed = Math.min(185, allyE.speed * 1.25);
                  }
                });
                gameState.telegraphs.push({ x: aimTx, y: aimTy, r: 235, dmg: Math.round(e.atk * 3.1), color: 0xdc2626, vfxStyle: "slash", isLethal: true, bossRef: e, dashBoss: true, t: 0, duration: 1.55 });
                for (let s = 0; s < 8; s++) {
                  const isCav = s >= 6;
                  gameState.enemies.push({
                    name: isCav ? "제국 중기병" : "제국 근위 보병", isBoss: false, isElite: true, isRanged: false,
                    laneIdx: e.laneIdx ?? 1, hp: isCav ? 460 : 380, maxHp: isCav ? 460 : 380,
                    atk: isCav ? 34 : 30, range: 28, speed: isCav ? 148 : 114, r: 14,
                    x: e.x - 24, y: e.y + (s - 3.5) * 34, cd: 0.85, atkTimer: 0, hitFlash: 0
                  });
                }
              } else {
                this.spawnFloatText(e.x, e.y - 34, "⚔️ [지휘] 진형 돌파 명령!", "#f59e0b", true);
                this.spawnRingVfx(e.x, e.y, 260, 0xf59e0b, 380, true);
                gameState.telegraphs.push({ x: aimTx, y: aimTy, r: 195, dmg: Math.round(e.atk * 1.8), color: 0xf59e0b, vfxStyle: "shatter", bossRef: e, t: 0, duration: 1.05 });
                for (let s = 0; s < 4; s++) {
                  gameState.enemies.push({
                    name: s === 3 ? "제국 석궁수" : "제국 돌격병", isBoss: false, isElite: true, isRanged: s === 3,
                    laneIdx: e.laneIdx ?? 1, hp: s === 3 ? 250 : 340, maxHp: s === 3 ? 250 : 340,
                    atk: 28, range: s === 3 ? 265 : 26, speed: s === 3 ? 98 : 116, r: 13,
                    x: e.x - 20, y: e.y + (s - 1.5) * 36, cd: s === 3 ? 1.15 : 0.85, atkTimer: 0, hitFlash: 0
                  });
                }
              }
            } else {
              if (isLethal) {
                const line = e.name.includes("무라가") ? "보이는대로 부셔버려라! 짓밟고, 으깨버려라!"
                  : (e.name.includes("오데논") ? "저까짓 성벽따위 반나절도 안되서 파쇄되고 말거야!"
                    : (e.name.includes("그라함") ? "자네들은 선을 넘었어." : "뭣들해! 전군! 공격하라!"));
                showStory(`💀 ${e.name} : "${line}"`);
                window.AudioSys.play("boss");
                this.spawnFloatText(e.x, e.y - 38, "☠️ [강타] 성벽 파쇄!", "#ef4444", true);
                gameState.telegraphs.push({ x: aimTx, y: aimTy, r: 270, dmg: Math.round(e.atk * 3.4), color: 0xdc2626, vfxStyle: "shatter", isLethal: true, bossRef: e, t: 0, duration: 1.75 });
              } else {
                this.spawnFloatText(e.x, e.y - 34, "🛡️ 공성 강타 · 병력 투입", "#f59e0b");
                gameState.telegraphs.push({ x: aimTx, y: aimTy, r: 170, dmg: Math.round(e.atk * 1.7), color: 0xf59e0b, vfxStyle: "shatter", bossRef: e, t: 0, duration: 1.05 });
                for (let s = 0; s < (/벨리르|아르벨로/.test(e.name) ? 3 : 2); s++) {
                  gameState.enemies.push({ name: /벨리르|아르벨로/.test(e.name) ? "후작 가문 사병" : "베르나 병사", isBoss: false, isRanged: s === 1, laneIdx: e.laneIdx ?? 1, hp: 280, maxHp: 280, atk: 25, range: s === 1 ? 225 : 24, speed: 112, r: 12, x: e.x - 20, y: e.y + (s - 1) * 36, cd: 1.0, atkTimer: 0, hitFlash: 0 });
                }
              }
            }
            if (e.arenaTeam) {
              for (let ti = preTgLen; ti < gameState.telegraphs.length; ti++) gameState.telegraphs[ti].arenaTeam = e.arenaTeam;
              for (let pi = prePrLen; pi < gameState.enemyProjectiles.length; pi++) gameState.enemyProjectiles[pi].arenaTeam = e.arenaTeam;
              for (let ei = preEnLen; ei < gameState.enemies.length; ei++) gameState.enemies[ei].arenaTeam = e.arenaTeam;
            }
          }
        }

        let target = null, minD = Infinity;
        const aggroR = e.arenaTeam ? 2400 : (e.isRangBoss ? 2200 : (e.isBoss ? 520 : (e.isSiege ? 140 : (e.isRanged ? 240 : 185))));
        if (e.arenaTeam) {
          for (const o of gameState.enemies) {
            if (o === e || o.hp <= 0 || !o.arenaTeam || o.arenaTeam === e.arenaTeam) continue;
            const d = Math.hypot(o.x - e.x, o.y - e.y);
            if (d < aggroR && d < minD) { minD = d; target = { obj: o, isArenaEnemy: true }; }
          }
        } else {
        if (h.respawnTimer <= 0 && !e.isSiege && !(h.stealthTimer > 0)) {
          const hd = Math.hypot(h.x - e.x, h.y - e.y);
          if (hd < aggroR) { target = { obj: h, isHero: true }; minD = hd; }
        }
        if (!e.isRangBoss && !e.isSiege) {
          for (const ah of gameState.aiHeroes) {
            if (ah.respawnTimer > 0) continue;
            const d = Math.hypot(ah.x - e.x, ah.y - e.y);
            if (d < aggroR && d < minD) { minD = d; target = { obj: ah, isAiHero: true }; }
          }
          for (const a of gameState.allies) {
            const d = Math.hypot(a.x - e.x, a.y - e.y);
            if (d < aggroR && d < minD) { minD = d; target = { obj: a, isAlly: true }; }
          }
          if (!target && e.x <= 2650) {
            for (const b of gameState.allyBuildings) {
              if (b.destroyed || b.hp <= 0) continue;
              const d = Math.hypot(b.x - e.x, b.y - e.y);
              if (d < aggroR + 140 && d < minD) { minD = d; target = { obj: b, isBldg: true }; }
            }
          }
        }

        if (!target && e.x < GATE_X + 120) {
          for (const st of gameState.castleStaff) {
            if (st.hp > 0 && Math.hypot(st.x - e.x, st.y - e.y) <= aggroR + 180 && Math.hypot(st.x - e.x, st.y - e.y) < minD) {
              minD = Math.hypot(st.x - e.x, st.y - e.y);
              target = { obj: st, isStaff: true };
            }
          }
          if (!target && gameState.lord && gameState.lord.hp > 0) {
            const ld = Math.hypot(gameState.lord.x - e.x, gameState.lord.y - e.y);
            if (ld <= aggroR + 320 && ld < minD) { minD = ld; target = { obj: gameState.lord, isLord: true }; }
          }
        }
        }

        if (target) {
          const atkR = e.isRanged ? e.range : e.r + (target.isBldg ? target.obj.r + 12 : (target.isArenaEnemy ? (target.obj.r || 18) + 12 : 18));
          if (minD > atkR) {
            e.x += ((target.obj.x - e.x) / minD) * e.speed * dt;
            e.y += ((target.obj.y - e.y) / minD) * e.speed * dt;
          } else if (e.atkTimer <= 0) {
            e.atkTimer = e.cd;
            if (e.isRanged) {
              const ang = Math.atan2(target.obj.y - e.y, target.obj.x - e.x);
              gameState.enemyProjectiles.push({ x: e.x, y: e.y, vx: Math.cos(ang) * 320, vy: Math.sin(ang) * 320, dmg: e.atk, color: 0xe879f9, life: 1.05, arenaTeam: e.arenaTeam || null });
            } else if (e.isBoss) {
              const cleaveR = e.r + 95;
              const ang = Math.atan2(target.obj.y - e.y, target.obj.x - e.x);
              this.spawnSlashVfx(e.x + Math.cos(ang) * 28, e.y + Math.sin(ang) * 28, ang, cleaveR, e.arenaTeam === "A" ? 0x38bdf8 : 0xef4444);
              if (e.arenaTeam) {
                gameState.enemies.forEach((o) => {
                  if (o !== e && o.hp > 0 && o.arenaTeam && o.arenaTeam !== e.arenaTeam && Math.hypot(o.x - e.x, o.y - e.y) <= cleaveR) {
                    damageEnemy(o, e.atk, false, false);
                  }
                });
              } else {
                if (h.respawnTimer <= 0 && Math.hypot(h.x - e.x, h.y - e.y) <= cleaveR) damageHero(e.atk);
                if (!e.isRangBoss) {
                  gameState.aiHeroes.forEach((ah) => { if (ah.respawnTimer <= 0 && Math.hypot(ah.x - e.x, ah.y - e.y) <= cleaveR) damageAiHero(ah, e.atk); });
                  gameState.allies.forEach((a) => { if (Math.hypot(a.x - e.x, a.y - e.y) <= cleaveR) a.hp -= e.atk; });
                }
              }
            } else if (target.isArenaEnemy) {
              damageEnemy(target.obj, e.atk, false, false);
            } else if (target.isHero) {
              damageHero(e.atk);
            } else if (target.isLord) {
              gameState.lord.hp = Math.max(0, gameState.lord.hp - e.atk);
              this.spawnFloatText(gameState.lord.x, gameState.lord.y - 28, `-${e.atk}`, "#fca5a5");
              if (gameState.lord.hp <= 0) endGame(false, "내성이 함락되고 영주 드리마스가 전사했습니다...");
            } else if (target.isBldg) {
              const b = target.obj;
              b.hp = Math.max(0, b.hp - e.atk);
              b.hitFlash = 0.14;
              if (b.hp <= 0 && !b.destroyed) {
                b.destroyed = true;
                this.sparkEmitter.setParticleTint(0xf97316);
                this.sparkEmitter.emitParticleAt(b.x, b.y, 16);
                this.spawnFloatText(b.x, b.y - 28, `🔥 ${b.name} 파괴!`, "#f87171");
              }
            } else if (target.isAiHero) {
              damageAiHero(target.obj, e.atk);
            } else {
              target.obj.hp -= e.atk;
            }
          }
        } else {
          if (e.isRangBoss) {
            // Rang is indifferent to the city/gate — never marches on gates or Lord
            resolvePosition(e, e.r || 24, false);
            return;
          }
          const tGate = gameState.gates[e.laneIdx ?? 1] || gameState.gates[1];
          if (tGate && tGate.destroyed && gameState.lord && gameState.lord.hp > 0) {
            // City gate breached! Rush through city gate, then through single Keep Gate toward Lord Drimas!
            const goalX = e.x > CITY_GATE_X - 20 ? CITY_GATE_X - 50 : (e.x > GATE_X - 20 ? GATE_X - 50 : gameState.lord.x + 28);
            const goalY = e.x > CITY_GATE_X - 20 ? tGate.y : GATE_Y;
            const dx = goalX - e.x, dy = goalY - e.y;
            const gd = Math.hypot(dx, dy) || 1;
            e.x += (dx / gd) * e.speed * dt;
            e.y += (dy / gd) * e.speed * dt;
          } else {
            const gateStopX = e.isRanged ? CITY_GATE_X + e.range - 15 : CITY_GATE_X + e.r + 8;
            if (e.x > gateStopX || Math.abs(e.y - tGate.y) > 45) {
              const dx = gateStopX - e.x;
              const dy = tGate.y - e.y;
              const gd = Math.hypot(dx, dy) || 1;
              e.x += (dx / gd) * e.speed * dt;
              e.y += (dy / gd) * e.speed * dt;
            } else if (e.atkTimer <= 0) {
              e.atkTimer = e.cd;
              if (tGate && !tGate.destroyed) {
                if (e.isSiege) {
                  tGate.scorchTimer = 24.0;
                  if (e.siegeKind === "catapult") {
                    this.spawnFloatText(e.x, e.y - 34, "🪨 화염 투석기 포격!", "#f97316");
                    gameState.telegraphs.push({ x: CITY_GATE_X + (Math.random() * 60 - 30), y: tGate.y + (Math.random() * 80 - 40), r: 135, dmg: Math.round(e.atk * 1.6), color: 0xf97316, vfxStyle: "shatter", bossRef: e, t: 0, duration: 1.25 });
                    tGate.hp = Math.max(0, tGate.hp - Math.round(e.atk * 2.4));
                  } else {
                    this.spawnRingVfx(CITY_GATE_X, tGate.y, 95, 0xf97316, 300, true);
                    this.spawnFloatText(CITY_GATE_X, tGate.y - 36, `💥 공성추 강타! -${Math.round(e.atk * 3.0)}`, "#fb923c");
                    tGate.hp = Math.max(0, tGate.hp - Math.round(e.atk * 3.0));
                  }
                } else {
                  tGate.hp = Math.max(0, tGate.hp - e.atk);
                }
                this.cameras.main.shake(e.isSiege ? 150 : 90, e.isSiege ? 0.008 : 0.004);
                if (tGate.hp <= 0) {
                  tGate.destroyed = true;
                  this.spawnRingVfx(CITY_GATE_X, tGate.y, 140, 0xef4444, 520, true);
                  showStory(`⚠️ 도시 ${tGate.name}이 돌파당했습니다! 적들이 도시 안으로 난입합니다! (궁성과 영주를 지켜내세요!)`);
                }
              }
            }
          }
        }
        const canEnterCastle = Boolean(gameState.gates.some((g) => g.destroyed && (Math.abs(e.y - g.y) < 105 || e.x < CITY_GATE_X - 18)));
        resolvePosition(e, e.r || 12, canEnterCastle);
      });

      // 9. Projectiles
      for (let i = gameState.projectiles.length - 1; i >= 0; i--) {
        const p = gameState.projectiles[i];
        p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
        if (p.life <= 0) { gameState.projectiles.splice(i, 1); continue; }
        for (const e of gameState.enemies) {
          if (Math.hypot(e.x - p.x, e.y - p.y) <= (e.r || 12) + (p.hitRadius || 8)) {
            if (p.pierce) {
              if (!p.hitSet) p.hitSet = new Set();
              if (p.hitSet.has(e)) continue;
              p.hitSet.add(e);
              damageEnemy(e, p.dmg, p.fromHero, true, p.sourceHeroId || null, Boolean(p.isBasicAtk));
              this.spawnSlashVfx(e.x, e.y, Math.atan2(p.vy, p.vx), 65, p.color || 0xe2e8f0);
              continue;
            }
            if (p.splash) {
              this.spawnRingVfx(p.x, p.y, p.splash, p.color, 260);
              gameState.enemies.forEach((o) => {
                if (Math.hypot(o.x - p.x, o.y - p.y) <= p.splash) {
                  const d = p.siyanBossDouble && o.isBoss ? p.dmg * 2 : p.dmg;
                  damageEnemy(o, d, p.fromHero, true, p.sourceHeroId || null, Boolean(p.isBasicAtk));
                }
              });
            } else {
              const d = p.siyanBossDouble && e.isBoss ? p.dmg * 2 : p.dmg;
              damageEnemy(e, d, p.fromHero, false, p.sourceHeroId || null, Boolean(p.isBasicAtk));
              if (p.plague && e.hp > 0) {
                e.plagueTimer = 5.0;
                e.plagueDps = Math.max(e.plagueDps || 0, p.plagueDps || 16);
              }
            }
            gameState.projectiles.splice(i, 1);
            break;
          }
        }
      }
      for (let i = gameState.enemyProjectiles.length - 1; i >= 0; i--) {
        const p = gameState.enemyProjectiles[i];
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.life = (p.life !== undefined ? p.life : 1.15) - dt;
        if (p.life <= 0) { gameState.enemyProjectiles.splice(i, 1); continue; }
        if (p.arenaTeam) {
          let hitArena = false;
          for (const o of gameState.enemies) {
            if (o.hp > 0 && o.arenaTeam && o.arenaTeam !== p.arenaTeam && Math.hypot(o.x - p.x, o.y - p.y) <= (o.r || 16) + 10) {
              damageEnemy(o, p.dmg, false, false);
              hitArena = true;
              break;
            }
          }
          if (hitArena) { gameState.enemyProjectiles.splice(i, 1); continue; }
          continue;
        }
        if (!p.rangOnlyHero && !p.overWall && p.x <= CITY_GATE_X) {
          const hitGate = [...gameState.gates].sort((a, b) => Math.abs(a.y - p.y) - Math.abs(b.y - p.y))[0];
          if (hitGate && !hitGate.destroyed) {
            hitGate.hp = Math.max(0, hitGate.hp - p.dmg);
            if (hitGate.hp <= 0) {
              hitGate.destroyed = true;
              this.spawnRingVfx(CITY_GATE_X, hitGate.y, 140, 0xef4444, 520, true);
              showStory(`⚠️ 도시 ${hitGate.name}이 돌파당했습니다! 적들이 도시 안으로 난입합니다!`);
            }
            gameState.enemyProjectiles.splice(i, 1);
            continue;
          }
        }
        if (p.overWall && p.x < GATE_X) {
          let hit = false;
          for (const st of gameState.castleStaff) {
            if (st.hp > 0 && Math.hypot(st.x - p.x, st.y - p.y) <= st.r + 8) { st.hp -= p.dmg; hit = true; break; }
          }
          if (!hit && gameState.lord && gameState.lord.hp > 0 && Math.hypot(gameState.lord.x - p.x, gameState.lord.y - p.y) <= gameState.lord.r + 10) {
            gameState.lord.hp = Math.max(0, gameState.lord.hp - p.dmg);
            this.spawnFloatText(gameState.lord.x, gameState.lord.y - 24, `-${p.dmg}`, "#fca5a5");
            hit = true;
            if (gameState.lord.hp <= 0) endGame(false, "영주 드리마스가 전사하여 성이 함락되었습니다...");
          }
          if (hit || p.x < 180) { gameState.enemyProjectiles.splice(i, 1); continue; }
        }
        if (h.respawnTimer <= 0 && Math.hypot(h.x - p.x, h.y - p.y) <= 18) {
          damageHero(p.dmg);
          gameState.enemyProjectiles.splice(i, 1);
          continue;
        }
        let hitAlly = false;
        if (!p.rangOnlyHero) {
          for (const ah of gameState.aiHeroes) {
            if (ah.respawnTimer > 0) continue;
            if (Math.hypot(ah.x - p.x, ah.y - p.y) <= 16) {
              damageAiHero(ah, p.dmg);
              hitAlly = true;
              break;
            }
          }
          if (hitAlly) { gameState.enemyProjectiles.splice(i, 1); continue; }
          for (const a of gameState.allies) {
            if (a.hp > 0 && Math.hypot(a.x - p.x, a.y - p.y) <= 13) {
              a.hp -= p.dmg; hitAlly = true; break;
            }
          }
          if (hitAlly) { gameState.enemyProjectiles.splice(i, 1); continue; }
        }
        if (p.x < 0 || p.x > WORLD_W || p.y < 0 || p.y > WORLD_H) gameState.enemyProjectiles.splice(i, 1);
      }

      // Telegraphed Boss Warning Zones Resolution
      for (let i = gameState.telegraphs.length - 1; i >= 0; i--) {
        const tg = gameState.telegraphs[i];
        tg.t += dt;
        if (tg.t >= tg.duration) {
          gameState.telegraphs.splice(i, 1);
          if (tg.bossRef && tg.bossRef.hp <= 0) continue;
          if (tg.dashBoss && tg.bossRef && tg.bossRef.hp > 0) {
            tg.bossRef.x = tg.x;
            tg.bossRef.y = tg.y;
            resolvePosition(tg.bossRef, tg.bossRef.r || 24, false);
          }
          const tCol = tg.color || 0xef4444;
          if (tg.vfxStyle === "slash" || tg.vfxStyle === "lance") {
            const cnt = tg.isLethal ? 8 : 4;
            for (let k = 0; k < cnt; k++) this.spawnSlashVfx(tg.x, tg.y, k * (Math.PI / (cnt / 2)), tg.r * 0.95, k % 2 === 0 ? 0xffffff : tCol);
            this.spawnRingVfx(tg.x, tg.y, tg.r, tCol, 420, Boolean(tg.isLethal));
          } else if (tg.vfxStyle === "dragon" || tg.vfxStyle === "curse") {
            this.spawnRingVfx(tg.x, tg.y, tg.r, tCol, 520, true);
            this.spawnRingVfx(tg.x, tg.y, tg.r * 0.62, 0xef4444, 420, true);
          } else {
            this.spawnRingVfx(tg.x, tg.y, tg.r, tCol, 440, true);
            if (tg.isLethal) this.spawnRingVfx(tg.x, tg.y, tg.r * 0.55, 0xfde047, 360, true);
          }
          this.cameras.main.shake(tg.isLethal ? 260 : 150, tg.isLethal ? 0.012 : 0.007);
          const tgArenaTeam = tg.arenaTeam || tg.bossRef?.arenaTeam;
          if (tgArenaTeam) {
            gameState.enemies.forEach((o) => {
              if (o.hp > 0 && o.arenaTeam && o.arenaTeam !== tgArenaTeam && Math.hypot(o.x - tg.x, o.y - tg.y) <= tg.r + (o.r || 12) * 0.5) {
                damageEnemy(o, tg.dmg, false, Boolean(tg.isLethal));
              }
            });
          } else {
            if (h.respawnTimer <= 0 && Math.hypot(h.x - tg.x, h.y - tg.y) <= tg.r) damageHero(tg.dmg);
            if (!tg.bossRef?.isRangBoss) {
              gameState.aiHeroes.forEach((ah) => { if (ah.respawnTimer <= 0 && Math.hypot(ah.x - tg.x, ah.y - tg.y) <= tg.r) damageAiHero(ah, tg.dmg); });
              gameState.allies.forEach((a) => { if (Math.hypot(a.x - tg.x, a.y - tg.y) <= tg.r) a.hp -= tg.dmg; });
            }
          }
        }
      }

      // Cleanup dead units
      for (let i = gameState.allies.length - 1; i >= 0; i--) {
        const a = gameState.allies[i];
        if (a.hp <= 0) {
          if (!a.isUndead) {
            recordRecentCorpse(a, false);
            if (h && h.id === "rellin" && h.respawnTimer <= 0 && !(h.manaRegenBlockTimer > 0) && Math.hypot(a.x - h.x, a.y - h.y) <= 480) {
              h.mp = Math.min(h.maxMp, h.mp + 4);
            }
          }
          if (gameState.despairZone && !a._noDespairRevive && Math.hypot(a.x - gameState.despairZone.x, a.y - gameState.despairZone.y) <= gameState.despairZone.r) {
            const origHp = a.origMaxHp || a.maxHp || 180;
            const rhp = Math.max(20, Math.round(origHp * 0.10));
            const rName = (a.name && a.name.startsWith("절망의 ")) ? a.name : `절망의 ${a.name || "아군"}`;
            gameState.allies.push({
              name: rName, type: (a.range || 28) > 80 ? "archer" : "infantry",
              hp: rhp, maxHp: origHp, origMaxHp: origHp, atk: Math.max(14, a.atk || 16),
              range: a.range || 28, speed: Math.max(105, Math.min(185, a.speed || 115)),
              cd: a.cd || 0.78, x: a.x, y: a.y, atkTimer: 0,
              isUndead: true, despairBound: true
            });
            this.spawnRingVfx(a.x, a.y, 40, 0x9333ea, 240, false);
          }
          this.destroyEntityVisual(a.vis);
          gameState.allies.splice(i, 1);
        }
      }
      for (let i = gameState.enemies.length - 1; i >= 0; i--) {
        const en = gameState.enemies[i];
        if (en.hp <= 0) {
          if (!en._deadHandled && !en.isBase && !en.isDummy) {
            en._deadHandled = true;
            recordRecentCorpse(en, false);
            if (gameState.despairZone && Math.hypot(en.x - gameState.despairZone.x, en.y - gameState.despairZone.y) <= gameState.despairZone.r) {
              const origHp = en.maxHp || 300;
              const rhp = Math.max(25, Math.round(origHp * 0.10));
              gameState.allies.push({
                name: `절망의 ${en.name}`, type: en.isRanged ? "archer" : "infantry",
                hp: rhp, maxHp: origHp, origMaxHp: origHp, atk: Math.max(16, Math.round((en.atk || 24) * 0.95)),
                range: en.isRanged ? 220 : 30, speed: Math.max(105, Math.min(185, en.speed || 115)),
                cd: en.isRanged ? 0.95 : 0.72, x: en.x, y: en.y, atkTimer: 0,
                isUndead: true, despairBound: true
              });
              this.spawnRingVfx(en.x, en.y, 65, 0x9333ea, 280, false);
              this.spawnFloatText(en.x, en.y - 22, "💀 수하 부활!", "#e879f9");
            }
          }
          this.destroyEntityVisual(en.vis);
          gameState.enemies.splice(i, 1);
        }
      }
    }

    renderWorldVisuals() {
      // Camera-Culled Decorative World Props
      if (this.propGfx && this.worldProps) {
        this.propGfx.clear();
        const wv = this.cameras.main.worldView;
        const minX = wv.x - 120, maxX = wv.x + wv.width + 120;
        const minY = wv.y - 120, maxY = wv.y + wv.height + 120;
        for (let i = 0; i < this.worldProps.length; i++) {
          const p = this.worldProps[i];
          if (p.x < minX || p.x > maxX || p.y < minY || p.y > maxY) continue;
          if (p.kind === "tree") {
            this.propGfx.fillStyle(0x020617, 0.34);
            this.propGfx.fillEllipse(p.x + 5, p.y + 10, p.sz * 2.1, p.sz * 1.15);
            this.propGfx.fillStyle(0x451a03, 0.95);
            this.propGfx.fillRect(p.x - p.sz * 0.18, p.y - 2, p.sz * 0.36, p.sz * 0.65);
            this.propGfx.fillStyle(p.col, 0.92);
            this.propGfx.fillCircle(p.x - p.sz * 0.32, p.y - 6, p.sz * 0.72);
            this.propGfx.fillCircle(p.x + p.sz * 0.34, p.y - 5, p.sz * 0.68);
            this.propGfx.fillCircle(p.x, p.y - 12, p.sz * 0.88);
            this.propGfx.fillStyle(0xffffff, 0.11);
            this.propGfx.fillCircle(p.x - p.sz * 0.24, p.y - 16, p.sz * 0.45);
          } else if (p.kind === "rock") {
            this.propGfx.fillStyle(0x020617, 0.32);
            this.propGfx.fillEllipse(p.x + 3, p.y + 6, p.sz * 1.65, p.sz * 0.95);
            this.propGfx.fillStyle(0x334155, 0.95);
            this.propGfx.fillEllipse(p.x, p.y, p.sz * 1.45, p.sz * 1.0);
            this.propGfx.fillStyle(p.col, 0.95);
            this.propGfx.fillEllipse(p.x - 2, p.y - 3, p.sz * 1.15, p.sz * 0.76);
            this.propGfx.fillStyle(0x94a3b8, 0.28);
            this.propGfx.fillEllipse(p.x - p.sz * 0.2, p.y - p.sz * 0.18, p.sz * 0.55, p.sz * 0.32);
          } else if (p.kind === "bush") {
            this.propGfx.fillStyle(0x020617, 0.24);
            this.propGfx.fillEllipse(p.x + 3, p.y + 5, p.sz * 1.6, p.sz * 0.85);
            this.propGfx.fillStyle(p.col, 0.82);
            this.propGfx.fillCircle(p.x - p.sz * 0.25, p.y, p.sz * 0.65);
            this.propGfx.fillCircle(p.x + p.sz * 0.35, p.y + 2, p.sz * 0.55);
            this.propGfx.fillCircle(p.x, p.y - 4, p.sz * 0.62);
          } else {
            this.propGfx.fillStyle(0x020617, 0.3);
            this.propGfx.fillEllipse(p.x + 4, p.y + 10, 18, 7);
            this.propGfx.lineStyle(2.5, 0x94a3b8, 0.95);
            this.propGfx.lineBetween(p.x, p.y + 10, p.x, p.y - 22);
            this.propGfx.fillStyle(0xfbbf24, 1);
            this.propGfx.fillCircle(p.x, p.y - 23, 2.5);
            this.propGfx.fillStyle(p.col, 0.94);
            this.propGfx.fillTriangle(p.x, p.y - 20, p.x + 16, p.y - 14, p.x, p.y - 8);
          }
        }
      }
      const syncVis = (ent, key, scale = 1, tint = null, alpha = 1, hpColor = 0xef4444, showLabel = false, haloColor = null) => {
        if (!ent.vis) {
          ent.vis = this.createEntityVisual(key, ent.x, ent.y, scale, tint, alpha);
          if (haloColor !== null) {
            ent.vis.halo = this.add.image(ent.x, ent.y, "glow").setTint(haloColor).setScale(scale * 1.45).setAlpha(0.5).setBlendMode(Phaser.BlendModes.ADD).setDepth(ent.y * 0.01 - 2);
          }
          if (showLabel) {
            ent.vis.label = this.add.text(ent.x, ent.y - 38 * scale, ent.name, { fontFamily: "Noto Sans KR", fontSize: "11px", fontStyle: "bold", color: ent.isBoss ? "#fef08a" : "#e2e8f0", stroke: "#020617", strokeThickness: 3 }).setOrigin(0.5).setDepth(9700);
          }
        }
        const v = ent.vis;
        const moved = ent._prevX !== undefined && (Math.abs(ent.x - ent._prevX) > 0.25 || Math.abs(ent.y - ent._prevY) > 0.25);
        const moveDx = ent._prevX !== undefined ? (ent.x - ent._prevX) : 0;
        ent._prevX = ent.x;
        ent._prevY = ent.y;
        if (ent.atkAnimTimer > 0) ent.atkAnimTimer = Math.max(0, ent.atkAnimTimer - 0.016);
        if (v.animBaseKey && v.sprite.anims) {
          const desired = ent.atkAnimTimer > 0 ? `${v.animBaseKey}_attack` : (moved ? `${v.animBaseKey}_walk` : `${v.animBaseKey}_idle`);
          if (this.anims.exists(desired) && v.sprite.anims.currentAnim?.key !== desired) {
            v.sprite.play(desired, true);
          }
          const dirX = ent.facing !== undefined ? Math.cos(ent.facing) : moveDx;
          if (Math.abs(dirX) > 0.08) v.sprite.setFlipX(dirX < 0);
        }
        v.sprite.setPosition(ent.x, ent.y).setDepth(ent.y * 0.01);
        v.shadow.setPosition(ent.x, ent.y + 15 * scale).setDepth(ent.y * 0.01 - 1);
        if (ent.hitFlash > 0) v.sprite.setTintFill(0xffffff);
        else if (tint !== null) v.sprite.setTint(tint);
        else v.sprite.clearTint();
        if (v.halo) v.halo.setPosition(ent.x, ent.y).setDepth(ent.y * 0.01 - 2);
        if (v.label) v.label.setPosition(ent.x, ent.y - 48 * scale);
      };

      // Hero
      if (gameState.hero) {
        const h = gameState.hero;
        if (h.respawnTimer <= 0) {
          const hKey = h.transformed ? "hero_venus" : h.spriteKey;
          const hAlpha = h.katanaUnstealthBlink > 0
            ? (Math.sin(performance.now() * 0.045) > 0 ? 0.25 : 0.92)
            : (h.stealthTimer > 0 ? 0.36 : (h.invulnTimer > 0 ? (Math.sin(performance.now() * 0.02) > 0 ? 0.55 : 0.95) : 1.0));
          syncVis(h, hKey, h.transformed ? 1.12 : 0.86, null, hAlpha, 0x4ade80, true, h.transformed ? 0xfde047 : 0xfde047);
          h.vis.sprite.setVisible(true).setAlpha(hAlpha); h.vis.shadow.setVisible(true);
          if (h.vis.halo) h.vis.halo.setVisible(true);
          if (h.vis.label) h.vis.label.setVisible(true);
          this.ernaFog.setPosition(h.x, h.y).setVisible(h.id === "erna" && !(h.arbiterTimer > 0));
          if (this.propGfx && h.id === "erna") {
            const boxHalf = 210;
            this.propGfx.lineStyle(1.2, h.arbiterTimer > 0 ? 0xfde047 : 0x60a5fa, h.arbiterTimer > 0 ? 0.34 : 0.16);
            this.propGfx.strokeCircle(h.x, h.y, boxHalf);
            if (h.ernaScoutOn) {
              const sa = performance.now() * 0.0032;
              const sx = h.x + Math.cos(sa) * 34;
              const sy = h.y - 16 + Math.sin(sa) * 20;
              this.propGfx.fillStyle(0xfde047, 0.92);
              this.propGfx.fillCircle(sx, sy, 6);
              this.propGfx.lineStyle(1.5, 0xffffff, 0.8);
              this.propGfx.strokeCircle(sx, sy, 10);
            }
          }
          if (this.propGfx && gameState.ernaWindVfx && gameState.ernaWindVfx.length > 0) {
            gameState.ernaWindVfx.forEach((w) => {
              if (w.t < 0) return;
              const fade = Math.max(0, 1 - w.t / w.dur);
              const col = w.color || 0x38bdf8;
              if (w.mode === "leaf") {
                this.propGfx.fillStyle(col, 0.9 * fade);
                this.propGfx.fillEllipse(w.x, w.y, 10, 4.5);
                this.propGfx.lineStyle(1.5, 0xffffff, 0.75 * fade);
                this.propGfx.lineBetween(w.x - 5, w.y, w.x + 5, w.y);
                return;
              }
              if (w.mode === "lurk") {
                const p = Math.min(1, w.t / w.dur);
                const tw = 0.5 + 0.5 * Math.sin(p * Math.PI * 5 + (w.phase || 0));
                const r = (w.sz || 7) * (0.65 + p * 0.65);
                this.propGfx.fillStyle(col, 0.32 * (0.4 + p * 0.6));
                this.propGfx.fillCircle(w.x, w.y, r * 1.9);
                this.propGfx.fillStyle(0xe0f2fe, 0.92 * tw);
                this.propGfx.fillTriangle(w.x, w.y - r * 1.6, w.x - r * 0.35, w.y, w.x + r * 0.35, w.y);
                this.propGfx.fillTriangle(w.x, w.y + r * 1.6, w.x - r * 0.35, w.y, w.x + r * 0.35, w.y);
                this.propGfx.fillTriangle(w.x - r * 1.6, w.y, w.x, w.y - r * 0.35, w.x, w.y + r * 0.35);
                this.propGfx.fillTriangle(w.x + r * 1.6, w.y, w.x, w.y - r * 0.35, w.x, w.y + r * 0.35);
                return;
              }
              this.propGfx.fillStyle(col, 0.55 * fade);
              this.propGfx.fillCircle(w.x, w.y, w.sz || 7);
              this.propGfx.fillStyle(0xe0f2fe, 0.75 * fade);
              this.propGfx.fillCircle(w.x, w.y, (w.sz || 7) * 0.45);
              if (w.mode === "spiralRibbon") {
                const p = Math.min(1, w.t / w.dur);
                const segs = 110;
                const rStart = w.maxR * Math.max(0.04, p * 0.42);
                const rEnd = w.maxR * Math.min(1.0, p * 1.15);
                const baseAng = p * 3.8;
                const totalSweep = Math.PI * 2.55;
                const pts = [];
                for (let k = 0; k <= segs; k++) {
                  const u = k / segs;
                  const rr = rStart + (rEnd - rStart) * u;
                  const aa = baseAng + u * totalSweep;
                  pts.push({ x: w.cx + Math.cos(aa) * rr, y: w.cy + Math.sin(aa) * rr, u });
                }
                for (let k = 0; k < segs; k++) {
                  const a = pts[k], b = pts[k + 1];
                  const taper = Math.sin(a.u * Math.PI);
                  this.propGfx.lineStyle(13 * (0.25 + taper * 0.85), 0x38bdf8, 0.20 * fade * (0.3 + taper * 0.7));
                  this.propGfx.lineBetween(a.x, a.y, b.x, b.y);
                  this.propGfx.lineStyle(5.5 * (0.25 + taper * 0.85), 0x7dd3fc, 0.56 * fade * (0.35 + taper * 0.65));
                  this.propGfx.lineBetween(a.x, a.y, b.x, b.y);
                  this.propGfx.lineStyle(2.0 * (0.3 + taper * 0.7), 0xffffff, 0.92 * fade * (0.4 + taper * 0.6));
                  this.propGfx.lineBetween(a.x, a.y, b.x, b.y);
                }
                const tip = pts[pts.length - 1];
                const sr = 12 * fade;
                this.propGfx.fillStyle(0xe0f2fe, 0.95 * fade);
                this.propGfx.fillTriangle(tip.x, tip.y - sr, tip.x - sr * 0.24, tip.y, tip.x + sr * 0.24, tip.y);
                this.propGfx.fillTriangle(tip.x, tip.y + sr, tip.x - sr * 0.24, tip.y, tip.x + sr * 0.24, tip.y);
                this.propGfx.fillTriangle(tip.x - sr, tip.y, tip.x, tip.y - sr * 0.24, tip.x, tip.y + sr * 0.24);
                this.propGfx.fillTriangle(tip.x + sr, tip.y, tip.x, tip.y - sr * 0.24, tip.x, tip.y + sr * 0.24);
                // Dense fine starlight motes along the spiral crest
                for (let k = 4; k < segs; k += 5) {
                  const pt = pts[k];
                  const mSz = (k % 10 === 0 ? 4.2 : 2.4) * fade;
                  this.propGfx.fillStyle(k % 10 === 0 ? 0xffffff : 0xbae6fd, 0.88 * fade);
                  this.propGfx.fillCircle(pt.x, pt.y, mSz);
                }
                return;
              }
              if (w.mode === "drop" || w.mode === "spiral") {
                const tailLen = w.tailLen || 24;
                const tailA = w.mode === "drop" ? Math.atan2(w.ty - w.sy, w.tx - w.sx) : (w.ang + (w.t / w.dur) * w.spin + 0.52);
                if (w.mode === "spiral") {
                  // Soft outer ribbon + bright inner core + delicate 4-point starlight head
                  this.propGfx.lineStyle(5.0, col, 0.28 * fade);
                  this.propGfx.lineBetween(w.x, w.y, w.x - Math.cos(tailA) * tailLen, w.y - Math.sin(tailA) * tailLen);
                  this.propGfx.lineStyle(2.0, 0xffffff, 0.85 * fade);
                  this.propGfx.lineBetween(w.x, w.y, w.x - Math.cos(tailA) * (tailLen * 0.65), w.y - Math.sin(tailA) * (tailLen * 0.65));
                  const sr = (w.sz || 8) * (1.1 + 0.35 * Math.sin((w.t / w.dur) * Math.PI));
                  this.propGfx.fillStyle(col, 0.26 * fade);
                  this.propGfx.fillCircle(w.x, w.y, sr * 1.15);
                  this.propGfx.fillStyle(0xffffff, 0.94 * fade);
                  this.propGfx.fillTriangle(w.x, w.y - sr, w.x - sr * 0.22, w.y, w.x + sr * 0.22, w.y);
                  this.propGfx.fillTriangle(w.x, w.y + sr, w.x - sr * 0.22, w.y, w.x + sr * 0.22, w.y);
                  this.propGfx.fillTriangle(w.x - sr, w.y, w.x, w.y - sr * 0.22, w.x, w.y + sr * 0.22);
                  this.propGfx.fillTriangle(w.x + sr, w.y, w.x, w.y - sr * 0.22, w.x, w.y + sr * 0.22);
                } else {
                  this.propGfx.lineStyle(2.8, col, 0.86 * fade);
                  this.propGfx.lineBetween(w.x, w.y, w.x - Math.cos(tailA) * tailLen, w.y - Math.sin(tailA) * tailLen);
                }
              }
            });
          }
          if (this.propGfx && h.id === "erna" && h.ernaBowChargeTimer > 0) {
            const p = 1 - h.ernaBowChargeTimer;
            const bowR = 46 + p * 18;
            const fAng = h.facing || 0;
            this.propGfx.lineStyle(3.2, 0x7dd3fc, 0.9);
            this.propGfx.beginPath();
            this.propGfx.arc(h.x, h.y, bowR, fAng - 1.15, fAng + 1.15, false);
            this.propGfx.strokePath();
            const bx1 = h.x + Math.cos(fAng - 1.15) * bowR, by1 = h.y + Math.sin(fAng - 1.15) * bowR;
            const bx2 = h.x + Math.cos(fAng + 1.15) * bowR, by2 = h.y + Math.sin(fAng + 1.15) * bowR;
            const pullX = h.x - Math.cos(fAng) * (12 + p * 22), pullY = h.y - Math.sin(fAng) * (12 + p * 22);
            this.propGfx.lineStyle(2.0, 0xfef08a, 0.92);
            this.propGfx.lineBetween(bx1, by1, pullX, pullY);
            this.propGfx.lineBetween(bx2, by2, pullX, pullY);
            this.propGfx.fillStyle(0xe0f2fe, 0.95);
            this.propGfx.fillCircle(pullX, pullY, 6 + p * 4);
          }
          if (this.propGfx && gameState.ernaGasOrbs && gameState.ernaGasOrbs.length > 0) {
            const nowSec = performance.now() * 0.001;
            gameState.ernaGasOrbs.forEach((orb) => {
              const ratio = Math.max(0, orb.rem / orb.maxDur);
              const pulse = 1 + Math.sin(nowSec * 7) * 0.12;
              this.propGfx.fillStyle(0x3b82f6, 0.28);
              this.propGfx.fillCircle(orb.x, orb.y, 18 * pulse);
              this.propGfx.fillStyle(0x60a5fa, 0.55);
              this.propGfx.fillCircle(orb.x + Math.cos(nowSec * 4) * 5, orb.y + Math.sin(nowSec * 4) * 5, 11);
              this.propGfx.fillStyle(0xe0f2fe, 0.9);
              this.propGfx.fillCircle(orb.x, orb.y, 5);
              this.propGfx.lineStyle(2, 0x93c5fd, 0.85);
              this.propGfx.strokeCircle(orb.x, orb.y, 10 + 18 * ratio);
            });
          }
          if (this.propGfx && gameState.deerFields && gameState.deerFields.length > 0) {
            const nowSec = performance.now() * 0.001;
            const drawStar4 = (sx, sy, sr, col, al) => {
              this.propGfx.fillStyle(col, al);
              this.propGfx.fillTriangle(sx, sy - sr, sx - sr * 0.24, sy, sx + sr * 0.24, sy);
              this.propGfx.fillTriangle(sx, sy + sr, sx - sr * 0.24, sy, sx + sr * 0.24, sy);
              this.propGfx.fillTriangle(sx - sr, sy, sx, sy - sr * 0.24, sx, sy + sr * 0.24);
              this.propGfx.fillTriangle(sx + sr, sy, sx, sy - sr * 0.24, sx, sy + sr * 0.24);
            };
            gameState.deerFields.forEach((df) => {
              const fade = Math.min(1, df.rem / 1.5);
              // Celestial field aura & dual astral rings
              this.propGfx.fillStyle(0x7dd3fc, 0.065 * fade);
              this.propGfx.fillCircle(df.x, df.y, df.r);
              this.propGfx.lineStyle(2.2, 0xe0f2fe, 0.58 * fade);
              this.propGfx.strokeCircle(df.x, df.y, df.r);
              this.propGfx.lineStyle(1.2, 0x93c5fd, 0.36 * fade);
              this.propGfx.strokeCircle(df.x, df.y, df.r * 0.94);
              this.propGfx.lineStyle(1.2, 0xfef08a, 0.34 * fade);
              this.propGfx.strokeCircle(df.x, df.y, df.r * (0.72 + Math.sin(nowSec * 2.4) * 0.015));

              // Orbiting perimeter stars ("별들의 운행")
              const starCount = 24;
              for (let si = 0; si < starCount; si++) {
                const sa = -df.angle * 0.65 + (Math.PI * 2 * si) / starCount;
                const sr = df.r * (0.91 + (si % 3) * 0.04);
                const sx = df.x + Math.cos(sa) * sr;
                const sy = df.y + Math.sin(sa) * sr;
                const tw = 0.4 + 0.6 * Math.abs(Math.sin(nowSec * 1.5 + si * 1.1));
                drawStar4(sx, sy, (si % 2 === 0 ? 7.5 : 4.5) * tw, si % 3 === 0 ? 0xfef08a : 0xe0f2fe, 0.72 * fade * tw);
              }

              // 테두리에서 느리고 몽환적으로 운행하는 흰사슴 모양의 별자리 (7기)
              const orbitR = df.r * 0.94;
              const creatureCount = 7;
              for (let ci = 0; ci < creatureCount; ci++) {
                const ca = df.angle + (Math.PI * 2 * ci) / creatureCount;
                const dx = df.x + Math.cos(ca) * orbitR;
                const dy = df.y + Math.sin(ca) * orbitR + Math.sin(nowSec * 1.4 + ci * 1.3) * 6;
                const fwd = ca + Math.PI * 0.5;
                const fx = Math.cos(fwd), fy = Math.sin(fwd);
                const sc = (ci % 2 === 0 ? 1.18 : 0.92);
                const pulse = 0.72 + 0.28 * Math.sin(nowSec * 1.8 + ci);

                // Soft astral glow behind constellation deer
                this.propGfx.fillStyle(0xbae6fd, 0.14 * fade * pulse);
                this.propGfx.fillCircle(dx, dy - 6 * sc, 24 * sc);

                // Constellation star-nodes of a leaping white deer
                const tail = [dx - fx * 15 * sc, dy - fy * 15 * sc - 2 * sc];
                const hip = [dx - fx * 9 * sc, dy - fy * 9 * sc - 4 * sc];
                const chest = [dx + fx * 8 * sc, dy + fy * 8 * sc - 6 * sc];
                const neck = [dx + fx * 13 * sc, dy + fy * 13 * sc - 15 * sc];
                const head = [dx + fx * 17 * sc, dy + fy * 17 * sc - 19 * sc];
                const muzzle = [dx + fx * 22 * sc, dy + fy * 22 * sc - 17 * sc];
                const hindLeg = [dx - fx * 17 * sc, dy - fy * 17 * sc + 8 * sc];
                const foreLeg = [dx + fx * 17 * sc, dy + fy * 17 * sc + 5 * sc];
                const antL1 = [head[0] - 5 * sc, head[1] - 11 * sc];
                const antL2 = [head[0] - 9 * sc, head[1] - 16 * sc];
                const antR1 = [head[0] + 4 * sc, head[1] - 12 * sc];
                const antR2 = [head[0] + 8 * sc, head[1] - 17 * sc];

                // Luminous translucent astral body silhouette
                this.propGfx.fillStyle(0xe0f2fe, 0.22 * fade * pulse);
                this.propGfx.fillTriangle(hip[0], hip[1], chest[0], chest[1], neck[0], neck[1]);
                this.propGfx.fillTriangle(hip[0], hip[1], chest[0], chest[1], tail[0], tail[1]);

                // Crisp constellation lines
                this.propGfx.lineStyle(1.7, 0xffffff, 0.9 * fade * pulse);
                this.propGfx.lineBetween(tail[0], tail[1], hip[0], hip[1]);
                this.propGfx.lineBetween(hip[0], hip[1], chest[0], chest[1]);
                this.propGfx.lineBetween(chest[0], chest[1], neck[0], neck[1]);
                this.propGfx.lineBetween(neck[0], neck[1], head[0], head[1]);
                this.propGfx.lineBetween(head[0], head[1], muzzle[0], muzzle[1]);
                this.propGfx.lineBetween(hip[0], hip[1], hindLeg[0], hindLeg[1]);
                this.propGfx.lineBetween(chest[0], chest[1], foreLeg[0], foreLeg[1]);
                // Branched starlight antlers
                this.propGfx.lineStyle(1.4, 0xfef08a, 0.92 * fade * pulse);
                this.propGfx.lineBetween(head[0], head[1], antL1[0], antL1[1]);
                this.propGfx.lineBetween(antL1[0], antL1[1], antL2[0], antL2[1]);
                this.propGfx.lineBetween(head[0], head[1], antR1[0], antR1[1]);
                this.propGfx.lineBetween(antR1[0], antR1[1], antR2[0], antR2[1]);

                // Bright 4-point star nodes at constellation joints
                drawStar4(chest[0], chest[1], 7.5 * sc, 0xffffff, 0.96 * fade);
                drawStar4(hip[0], hip[1], 5.5 * sc, 0xe0f2fe, 0.92 * fade);
                drawStar4(head[0], head[1], 6.0 * sc, 0xffffff, 0.95 * fade);
                drawStar4(antL2[0], antL2[1], 4.5 * sc, 0xfef08a, 0.95 * fade);
                drawStar4(antR2[0], antR2[1], 4.5 * sc, 0xfef08a, 0.95 * fade);

                // Flowing stardust orbital trail
                for (let tr = 1; tr <= 6; tr++) {
                  const ta = ca - tr * 0.055;
                  const tx = df.x + Math.cos(ta) * orbitR;
                  const ty = df.y + Math.sin(ta) * orbitR - 4 * sc;
                  const al = (0.58 - tr * 0.085) * fade;
                  drawStar4(tx, ty, (5.5 - tr * 0.65) * sc, tr % 2 === 0 ? 0xfef08a : 0xbae6fd, al);
                }
              }
            });
          }
          if (this.propGfx && h.id === "erna" && h.arbiterTimer > 0) {
            const nowSec = performance.now() * 0.001;
            const ax = h.x;
            const ay = h.y - 68 + Math.sin(nowSec * 4.2) * 5;
            this.propGfx.lineStyle(2, 0xfde047, 0.55);
            this.propGfx.lineBetween(h.x, h.y - 12, ax, ay + 14);
            this.propGfx.lineStyle(2.5, 0xfef08a, 0.9);
            this.propGfx.strokeCircle(ax, ay, 24);
            this.propGfx.lineStyle(2, 0x7dd3fc, 0.78);
            this.propGfx.strokeCircle(ax, ay, 31);
            this.propGfx.fillStyle(0xfde047, 0.88);
            this.propGfx.fillTriangle(ax, ay - 22, ax - 14, ay + 12, ax + 14, ay + 12);
            this.propGfx.fillStyle(0xffffff, 0.95);
            this.propGfx.fillCircle(ax, ay - 2, 7);
            this.propGfx.fillStyle(0xfef08a, 0.65);
            this.propGfx.fillTriangle(ax - 12, ay - 4, ax - 36, ay - 18, ax - 24, ay + 10);
            this.propGfx.fillTriangle(ax + 12, ay - 4, ax + 36, ay - 18, ax + 24, ay + 10);
            if (h.arbiterBoxVfxTimer > 0) {
              const p = h.arbiterBoxVfxTimer / 0.72;
              const pullR = 120 + (1 - p) * 340;
              this.propGfx.lineStyle(3.5, 0xfde047, 0.85 * p);
              this.propGfx.strokeCircle(h.x, h.y, pullR);
            }
          }
          if (this.propGfx && gameState.despairZone) {
            const dz = gameState.despairZone;
            this.propGfx.lineStyle(3, 0x9333ea, 0.75);
            this.propGfx.strokeCircle(dz.x, dz.y, dz.r);
            this.propGfx.fillStyle(0x581c87, 0.14);
            this.propGfx.fillCircle(dz.x, dz.y, dz.r);
          }
          if (this.propGfx && h.id === "rellin" && (h.r1Hold || h.r2Hold)) {
            if (h.r1Hold) {
              this.propGfx.lineStyle(5, 0xef4444, 0.95);
              this.propGfx.lineBetween(h.x + 10, h.y - 4, h.x + 14, h.y - 32);
              this.propGfx.fillStyle(0xfca5a5, 0.95);
              this.propGfx.fillCircle(h.x + 14, h.y - 34, 5);
            }
            if (h.r2Hold) {
              this.propGfx.lineStyle(5, 0x22c55e, 0.95);
              this.propGfx.lineBetween(h.x - 10, h.y - 4, h.x - 14, h.y - 32);
              this.propGfx.fillStyle(0x86efac, 0.95);
              this.propGfx.fillCircle(h.x - 14, h.y - 34, 5);
            }
            if (h.twilightWalk) {
              h.facing = Math.PI * 0.5;
              this.propGfx.lineStyle(2.5, 0xa5b4fc, 0.85);
              this.propGfx.strokeCircle(h.x, h.y, 34);
              this.propGfx.fillStyle(0x312e81, 0.25);
              this.propGfx.fillCircle(h.x, h.y, 32);
            }
          }
        } else if (h.vis) {
          h.vis.sprite.setVisible(false); h.vis.shadow.setVisible(false);
          if (h.vis.halo) h.vis.halo.setVisible(false);
          if (h.vis.label) h.vis.label.setVisible(false);
        }
      }

      if (gameState.lord && gameState.lord.hp > 0) syncVis(gameState.lord, "ally_lord", 1.15, null, 1, 0xfbbf24, true, 0xfbbf24);
      gameState.castleStaff.forEach((st) => syncVis(st, "ally_staff", 0.88, null, 0.95));
      gameState.aiHeroes.forEach((ah) => {
        if (ah.respawnTimer <= 0) {
          syncVis(ah, ah.spriteKey, 0.78, null, 1, 0x38bdf8, true, 0x38bdf8);
          if (ah.vis) { ah.vis.sprite.setVisible(true); ah.vis.shadow.setVisible(true); if (ah.vis.halo) ah.vis.halo.setVisible(true); if (ah.vis.label) ah.vis.label.setVisible(true); }
        } else if (ah.vis) {
          ah.vis.sprite.setVisible(false); ah.vis.shadow.setVisible(false); if (ah.vis.halo) ah.vis.halo.setVisible(false); if (ah.vis.label) ah.vis.label.setVisible(false);
        }
      });
      gameState.allies.forEach((a) => syncVis(a, `ally_${a.type}`, a.isEliteUndead ? 1.15 : 0.85, a.isUndead ? 0xc084fc : null, a.isEliteUndead ? 1.0 : 0.82, 0x4ade80, Boolean(a.isEliteUndead), a.isEliteUndead ? 0xa855f7 : null));

      gameState.allyBuildings.forEach((b) => {
        const targetKey = b.destroyed ? "bldg_ruin" : `bldg_${b.kind}`;
        if (!b.vis) b.vis = this.createEntityVisual(targetKey, b.x, b.y, 0.92, null, 1);
        if (b.vis.sprite.texture.key !== targetKey) b.vis.sprite.setTexture(targetKey);
        b.vis.sprite.setPosition(b.x, b.y).setDepth(b.y * 0.01);
        if (b.hitFlash > 0) b.vis.sprite.setTintFill(0xffffff);
        else b.vis.sprite.clearTint();
      });

      const getBossTexKey = (e) => {
        if (e.isRemiBoss) return "boss_remi";
        if (e.isRangBoss) return "boss_rang";
        if (e.isAsoran) return "boss_asoran";
        if (e.isZakadi) return "boss_zakadi";
        if (e.isShadowGuard) return "boss_shadowguard";
        if (e.name.includes("본 드래곤")) return "enemy_dragon";
        if (e.name.includes("렐린")) return "boss_necro";
        if (e.name.includes("클라크")) return "boss_clark";
        if (e.name.includes("무라가")) return "boss_muraga";
        if (e.name.includes("윌리엄")) return "boss_william";
        if (e.name.includes("엘리엇")) return "boss_elliot";
        if (e.name.includes("오데논")) return "boss_odenon";
        if (e.name.includes("제이나")) return "boss_jaina";
        if (e.name.includes("그라함")) return "boss_graham";
        if (e.name.includes("르니에사")) return "boss_reniesa";
        if (/코볼트|나흐낙|반소른/.test(e.name)) return "boss_kobold";
        if (/반타/.test(e.name)) return "boss_siege";
        if (/푸른깃창|아르벨로/.test(e.name)) return "boss_cavalry";
        return "boss_knight";
      };
      gameState.enemies.forEach((e) => {
        const key = e.isBase ? "enemy_base" : (e.isBoss ? getBossTexKey(e) : (e.isSiege ? (e.siegeKind === "catapult" ? "siege_catapult" : "siege_ram") : (e.isRanged ? "enemy_ranged" : "enemy_melee")));
        const sc = e.isBase ? 1.1 : (e.isBoss ? 1.22 : (e.isSiege ? 1.15 : (e.isElite ? 0.98 : (e.mobScale || (e.isNeutral ? 0.96 : 0.86)))));
        const tint = e.isNeutral && !e.hostile && !e.isBoss ? 0xfbbf24 : (e.mobTint || null);
        syncVis(e, key, sc, tint, e.isBoss || e.isBase || e.isSiege ? 1.0 : 0.88, e.isNeutral && !e.hostile ? 0xfbbf24 : (e.isSiege ? 0xf97316 : 0xef4444), e.isBoss || e.isBase || e.isNeutral || e.isSiege || e.isElite, e.isBoss ? 0xef4444 : (e.isSiege ? 0xf97316 : null));
        if (e.isNeutral && e.vis?.label) {
          e.vis.label.setText(e.hostile ? e.name : `[중립] ${e.name}`).setColor(e.hostile ? "#f87171" : "#fde047");
        }
      });

      // Projectiles & Overhead HP/MP Bars graphics pass
      this.fxGfx.clear();
      const drawBar = (x, y, w, h, ratio, fillHex, bgAlpha = 0.78) => {
        const r = Math.max(0, Math.min(1, ratio));
        this.fxGfx.fillStyle(0x020617, bgAlpha);
        this.fxGfx.fillRect(x - w / 2 - 1, y - 1, w + 2, h + 2);
        this.fxGfx.fillStyle(fillHex, 1);
        if (r > 0) this.fxGfx.fillRect(x - w / 2, y, w * r, h);
      };

      if (gameState.sanctuaryCd > 0) {
        drawBar(HEAL_SANCTUARY.x, HEAL_SANCTUARY.y + 52, 64, 5, (25 - gameState.sanctuaryCd) / 25, 0xf59e0b);
      } else if (gameState.sanctuaryMax > 0) {
        drawBar(HEAL_SANCTUARY.x, HEAL_SANCTUARY.y + 52, 64, 5, (gameState.sanctuaryPool || 0) / gameState.sanctuaryMax, 0x4ade80);
      }
      if (gameState.hero && gameState.hero.respawnTimer <= 0) {
        const h = gameState.hero;
        if (gameState.recallState) {
          const rs = gameState.recallState;
          const rp = Math.min(1, rs.t / rs.duration);
          const rt = performance.now() * 0.008;
          this.fxGfx.lineStyle(3, 0xa855f7, 0.9);
          this.fxGfx.strokeCircle(h.x, h.y, 52);
          this.fxGfx.lineStyle(2.5, 0x38bdf8, 0.95);
          this.fxGfx.strokeCircle(h.x, h.y, 52 * rp);
          for (let k = 0; k < 4; k++) {
            const a = rt + k * (Math.PI / 2);
            this.fxGfx.fillStyle(0xe9d5ff, 0.9);
            this.fxGfx.fillCircle(h.x + Math.cos(a) * 52, h.y + Math.sin(a) * 52, 4);
          }
        }
        drawBar(h.x, h.y - 42, 48, 5, h.hp / h.maxHp, 0x4ade80);
        drawBar(h.x, h.y - 35, 48, 3, h.mp / h.maxMp, 0x60a5fa);
        if (h.shield > 0) drawBar(h.x, h.y - 47, 48, 3, Math.min(1, h.shield / Math.max(1, h.maxShield || h.maxHp)), 0x38bdf8, 0.5);

        // Siyan E 2-hit Clear Circular Chain-Sickle Vortex Ring
        if (h.id === "siyan" && h.eSpin2Timer > 0) {
          const t = performance.now() * 0.017;
          const r = 205;
          this.fxGfx.fillStyle(0x38bdf8, 0.11);
          this.fxGfx.fillCircle(h.x, h.y, r);
          this.fxGfx.lineStyle(3.5, 0x7dd3fc, 0.88);
          this.fxGfx.strokeCircle(h.x, h.y, r);
          this.fxGfx.lineStyle(2.5, 0xf87171, 0.72);
          this.fxGfx.strokeCircle(h.x, h.y, r * 0.74);
          this.fxGfx.lineStyle(1.8, 0xffffff, 0.55);
          this.fxGfx.strokeCircle(h.x, h.y, r * 0.48);

          // 8 Outer Orbiting Chain-Sickles with motion trails & curved sickle blades
          for (let k = 0; k < 8; k++) {
            const a = t + k * (Math.PI / 4);
            const bx = h.x + Math.cos(a) * (r - 6);
            const by = h.y + Math.sin(a) * (r - 6);
            // Chain tether
            this.fxGfx.lineStyle(2, k % 2 === 0 ? 0xf87171 : 0x7dd3fc, 0.62);
            this.fxGfx.lineBetween(h.x, h.y, bx, by);
            // Motion trail arc behind blade
            for (let tr = 1; tr <= 3; tr++) {
              const ta = a - tr * 0.14;
              const tx = h.x + Math.cos(ta) * (r - 6);
              const ty = h.y + Math.sin(ta) * (r - 6);
              this.fxGfx.fillStyle(0x38bdf8, 0.45 - tr * 0.12);
              this.fxGfx.fillCircle(tx, ty, 6 - tr);
            }
            // Sickle crescent blade tip
            const tipA = a + 1.35;
            const sx1 = bx + Math.cos(tipA) * 16, sy1 = by + Math.sin(tipA) * 16;
            const sx2 = bx - Math.cos(tipA - 0.5) * 12, sy2 = by - Math.sin(tipA - 0.5) * 12;
            this.fxGfx.lineStyle(4, 0xffffff, 0.95);
            this.fxGfx.lineBetween(sx2, sy2, sx1, sy1);
            this.fxGfx.lineStyle(2, 0x38bdf8, 0.95);
            this.fxGfx.strokeCircle(bx, by, 10);
          }
          // 4 Inner Counter-Rotating Chain-Sickles
          for (let k = 0; k < 4; k++) {
            const a = -t * 1.45 + k * (Math.PI / 2);
            const bx = h.x + Math.cos(a) * (r * 0.56);
            const by = h.y + Math.sin(a) * (r * 0.56);
            this.fxGfx.lineStyle(1.8, 0xfde047, 0.55);
            this.fxGfx.lineBetween(h.x, h.y, bx, by);
            const tipA = a - 1.3;
            this.fxGfx.lineStyle(3.5, 0xf87171, 0.95);
            this.fxGfx.lineBetween(bx - Math.cos(tipA) * 10, by - Math.sin(tipA) * 10, bx + Math.cos(tipA) * 13, by + Math.sin(tipA) * 13);
            this.fxGfx.fillStyle(0xffffff, 0.95);
            this.fxGfx.fillCircle(bx, by, 4.5);
          }
        }
      }
      if (gameState.lord && gameState.lord.hp > 0) {
        drawBar(gameState.lord.x, gameState.lord.y - 44, 56, 6, gameState.lord.hp / gameState.lord.maxHp, 0xfbbf24);
      }
      gameState.aiHeroes.forEach((ah) => {
        if (ah.respawnTimer <= 0) {
          drawBar(ah.x, ah.y - 38, 42, 5, ah.hp / ah.maxHp, ah.retreating ? 0xfbbf24 : 0x38bdf8);
          if (ah.shield > 0) drawBar(ah.x, ah.y - 44, 42, 3, Math.min(1, ah.shield / (ah.maxHp * 0.5)), 0xe2e8f0);
          if (ah.mp !== undefined && ah.maxMp) drawBar(ah.x, ah.y - 31, 42, 3, ah.mp / ah.maxMp, 0x60a5fa);
        }
      });
      gameState.castleStaff.forEach((st) => {
        if (st.hp > 0 && st.hp < st.maxHp) drawBar(st.x, st.y - 28, 28, 4, st.hp / st.maxHp, 0x4ade80);
      });
      gameState.allies.forEach((a) => {
        if (a.hp < a.maxHp) drawBar(a.x, a.y - 26, 26, 4, a.hp / a.maxHp, 0x4ade80);
      });
      gameState.allyBuildings.forEach((b) => {
        if (!b.destroyed) {
          const r = b.hp / b.maxHp;
          drawBar(b.x, b.y - 46, 58, 7, r, r < 0.35 ? 0xef4444 : 0x38bdf8, 0.88);
        } else if (b.rebuildingTimer > 0) {
          drawBar(b.x, b.y - 46, 58, 7, 1 - b.rebuildingTimer / 12.0, 0xfbbf24, 0.88);
        }
      });
      gameState.gates.forEach((g) => {
        if (!g.destroyed) {
          const r = g.hp / g.maxHp;
          const col = g.scorchTimer > 0 ? 0xf97316 : (r < 0.35 ? 0xef4444 : 0x38bdf8);
          drawBar(CITY_GATE_X, g.y - 58, 76, 8, r, col, 0.9);
        } else if (g.rebuildingTimer > 0) {
          drawBar(CITY_GATE_X, g.y - 58, 76, 8, 1 - g.rebuildingTimer / (g.scorchTimer > 0 ? 26.0 : 18.0), 0xfbbf24, 0.9);
        }
        if (g.scorchTimer > 0) {
          this.fxGfx.lineStyle(2.5, 0xf97316, 0.78);
          this.fxGfx.strokeCircle(CITY_GATE_X, g.y, 44 + Math.sin(performance.now() * 0.01) * 5);
        }
      });
      const engagedBoss = getEngagedBoss();
      if (engagedBoss) {
        const pulse = 1 + Math.sin(performance.now() * 0.01) * 0.1;
        this.fxGfx.lineStyle(3.5, 0xef4444, 0.85);
        this.fxGfx.strokeCircle(engagedBoss.x, engagedBoss.y, ((engagedBoss.r || 26) + 18) * pulse);
        this.fxGfx.lineStyle(2, 0xfde047, 0.9);
        this.fxGfx.strokeCircle(engagedBoss.x, engagedBoss.y, ((engagedBoss.r || 26) + 10) * pulse);
      }
      gameState.enemies.forEach((e) => {
        if (e.isBase) {
          drawBar(e.x, e.y - 56, 84, 8, e.hp / e.maxHp, e.isNeutral && !e.hostile ? 0xfbbf24 : 0xf43f5e, 0.9);
        } else if (e.isBoss) {
          const isEng = e === engagedBoss;
          drawBar(e.x, e.y - 48, isEng ? 82 : 62, isEng ? 8 : 6, e.hp / e.maxHp, isEng ? 0xfde047 : 0xf59e0b, 0.9);
        } else if (e.isNeutral || e.hp < e.maxHp) {
          drawBar(e.x, e.y - 26, 26, 4, e.hp / e.maxHp, e.isNeutral && !e.hostile ? 0xfbbf24 : 0xef4444);
        }
      });

      gameState.projectiles.forEach((p) => {
        if (p.isSwordAura) {
          const ang = Math.atan2(p.vy, p.vx);
          const ar = p.auraRadius || 42;
          const cx = p.x - Math.cos(ang) * (ar * 0.45);
          const cy = p.y - Math.sin(ang) * (ar * 0.45);
          this.fxGfx.lineStyle(11, 0x94a3b8, 0.35);
          this.fxGfx.beginPath();
          this.fxGfx.arc(cx, cy, ar, ang - 0.92, ang + 0.92, false);
          this.fxGfx.strokePath();
          this.fxGfx.lineStyle(5, 0xe2e8f0, 0.92);
          this.fxGfx.beginPath();
          this.fxGfx.arc(cx, cy, ar, ang - 0.88, ang + 0.88, false);
          this.fxGfx.strokePath();
          this.fxGfx.lineStyle(2, 0xffffff, 0.95);
          this.fxGfx.beginPath();
          this.fxGfx.arc(cx, cy, ar + 2, ang - 0.72, ang + 0.72, false);
          this.fxGfx.strokePath();
          return;
        }
        const pr = p.r || 4;
        this.fxGfx.fillStyle(p.color, 0.28);
        this.fxGfx.fillCircle(p.x, p.y, pr * 2.1);
        this.fxGfx.fillStyle(p.color, 0.92);
        this.fxGfx.fillCircle(p.x, p.y, pr);
        this.fxGfx.fillStyle(0xffffff, 0.9);
        this.fxGfx.fillCircle(p.x, p.y, Math.max(1.8, pr * 0.48));
      });
      gameState.enemyProjectiles.forEach((p) => {
        this.fxGfx.fillStyle(p.color, 0.28);
        this.fxGfx.fillCircle(p.x, p.y, 10);
        this.fxGfx.fillStyle(p.color, 0.95);
        this.fxGfx.fillCircle(p.x, p.y, 5);
        this.fxGfx.fillStyle(0xffffff, 0.85);
        this.fxGfx.fillCircle(p.x, p.y, 2.2);
      });

      // Telegraphed Boss Danger Circles (Distinct per Boss Skill & Lethal Hazard!)
      const nowPulse = performance.now() * 0.006;
      gameState.telegraphs.forEach((tg) => {
        const prog = Math.min(1, tg.t / tg.duration);
        const tCol = tg.color || 0xef4444;
        if (tg.isLethal) {
          this.fxGfx.fillStyle(0x450a0a, 0.34 + prog * 0.28);
          this.fxGfx.fillCircle(tg.x, tg.y, tg.r);
          this.fxGfx.fillStyle(0xef4444, 0.26);
          this.fxGfx.fillCircle(tg.x, tg.y, tg.r * prog);
          this.fxGfx.lineStyle(4, 0xef4444, 0.96);
          this.fxGfx.strokeCircle(tg.x, tg.y, tg.r);
          this.fxGfx.lineStyle(2.2, 0xfde047, 0.9);
          this.fxGfx.strokeCircle(tg.x, tg.y, tg.r * prog);
          this.fxGfx.lineStyle(2, 0xfef08a, 0.65);
          for (let k = 0; k < 4; k++) {
            const a = nowPulse * 1.4 + k * (Math.PI / 2);
            this.fxGfx.lineBetween(tg.x, tg.y, tg.x + Math.cos(a) * tg.r, tg.y + Math.sin(a) * tg.r);
          }
          this.fxGfx.lineStyle(2.5, 0xffffff, 0.85);
          this.fxGfx.strokeCircle(tg.x, tg.y, tg.r * (0.18 + Math.sin(nowPulse * 3) * 0.04));
        } else {
          this.fxGfx.fillStyle(tCol, 0.1 + prog * 0.2);
          this.fxGfx.fillCircle(tg.x, tg.y, tg.r);
          this.fxGfx.fillStyle(tCol, 0.25);
          this.fxGfx.fillCircle(tg.x, tg.y, tg.r * prog);
          this.fxGfx.lineStyle(2.4, tCol, 0.9);
          this.fxGfx.strokeCircle(tg.x, tg.y, tg.r);
          this.fxGfx.lineStyle(1.4, 0xffffff, 0.7);
          this.fxGfx.strokeCircle(tg.x, tg.y, tg.r * prog);
          for (let k = 0; k < 4; k++) {
            const a = nowPulse + k * (Math.PI / 2);
            this.fxGfx.lineBetween(tg.x + Math.cos(a) * tg.r * 0.78, tg.y + Math.sin(a) * tg.r * 0.78, tg.x + Math.cos(a) * tg.r, tg.y + Math.sin(a) * tg.r);
          }
        }
      });

      // Felix Focused Rain Shower Reticle
      if (gameState.hero?.felixRainState && gameState.hero.respawnTimer <= 0) {
        const h = gameState.hero;
        const fr = h.felixRainState;
        this.fxGfx.lineStyle(2.5, 0x4ade80, 0.75);
        this.fxGfx.strokeCircle(h.x, h.y, 34);
        this.fxGfx.fillStyle(0x10b981, 0.16);
        this.fxGfx.fillCircle(fr.tx, fr.ty, 125);
        this.fxGfx.lineStyle(2.5, 0x4ade80, 0.95);
        this.fxGfx.strokeCircle(fr.tx, fr.ty, 125);
      }

      // LoL-Style Skill Range & Target Area Indicator
      if (gameState.aimSkillIdx !== null && gameState.hero && gameState.hero.respawnTimer <= 0) {
        const h = gameState.hero;
        const spec = getSkillAimSpec(h, gameState.aimSkillIdx);
        if (spec) {
          const dx = gameState.pointerWorld.x - h.x;
          const dy = gameState.pointerWorld.y - h.y;
          const d = Math.hypot(dx, dy) || 1;
          const clamped = Math.min(spec.range, d);
          const tx = h.x + (dx / d) * clamped;
          const ty = h.y + (dy / d) * clamped;
          if (spec.isLine) {
            const ang = Math.atan2(dy, dx);
            const ex = h.x + Math.cos(ang) * spec.range;
            const ey = h.y + Math.sin(ang) * spec.range;
            this.fxGfx.lineStyle(spec.aoe, spec.color, 0.24);
            this.fxGfx.lineBetween(h.x, h.y, ex, ey);
            this.fxGfx.lineStyle(3, spec.color, 0.95);
            this.fxGfx.lineBetween(h.x, h.y, ex, ey);
            this.fxGfx.fillStyle(spec.color, 0.9);
            this.fxGfx.fillCircle(ex, ey, 6);
          } else {
            this.fxGfx.lineStyle(2, 0x38bdf8, 0.45);
            this.fxGfx.strokeCircle(h.x, h.y, spec.range);
            this.fxGfx.fillStyle(spec.color, 0.22);
            this.fxGfx.fillCircle(tx, ty, spec.aoe);
            this.fxGfx.lineStyle(2.5, spec.color, 0.95);
            this.fxGfx.strokeCircle(tx, ty, spec.aoe);
          }
        }
      }
    }

    drawMinimap() {
      const mctx = ui.minimapCanvas.getContext("2d");
      const mw = ui.minimapCanvas.width, mh = ui.minimapCanvas.height;
      mctx.clearRect(0, 0, mw, mh);
      mctx.fillStyle = "rgba(2, 6, 23, 0.88)";
      mctx.fillRect(0, 0, mw, mh);
      mctx.fillStyle = "#fbbf24";
      mctx.fillRect((GATE_X / WORLD_W) * mw - 1, (GATE_Y / WORLD_H) * mh - 3, 3, 6);
      mctx.fillStyle = "#38bdf8";
      GATE_LANES.forEach((gl) => {
        mctx.fillRect((CITY_GATE_X / WORLD_W) * mw - 1, (gl.y / WORLD_H) * mh - 3, 3, 6);
      });
      mctx.fillStyle = "#22d3ee"; mctx.fillRect((MANA_WELL.x / WORLD_W) * mw - 1, (MANA_WELL.y / WORLD_H) * mh - 1, 3, 3);
      mctx.fillStyle = "#4ade80"; mctx.fillRect((HEAL_SANCTUARY.x / WORLD_W) * mw - 1, (HEAL_SANCTUARY.y / WORLD_H) * mh - 1, 3, 3);
      WORLD_SHOPS.forEach((ws) => {
        mctx.fillStyle = ws.hex;
        mctx.fillRect((ws.x / WORLD_W) * mw - 2, (ws.y / WORLD_H) * mh - 2, 4, 4);
      });
      gameState.allyBuildings.forEach((b) => {
        mctx.fillStyle = b.destroyed ? "#475569" : "#60a5fa";
        mctx.fillRect((b.x / WORLD_W) * mw - 1, (b.y / WORLD_H) * mh - 1, 2, 2);
      });
      mctx.fillStyle = "#4ade80";
      gameState.allies.forEach((a) => mctx.fillRect((a.x / WORLD_W) * mw, (a.y / WORLD_H) * mh, 1.8, 1.8));
      gameState.enemies.forEach((e) => {
        mctx.fillStyle = e.isBoss ? "#fde047" : (e.isSiege ? "#f97316" : (e.isBase ? "#f43f5e" : (e.isNeutral && !e.hostile ? "#f59e0b" : "#ef4444")));
        const sz = e.isBoss || e.isBase || e.isSiege ? 4 : 1.8;
        mctx.fillRect((e.x / WORLD_W) * mw - sz / 2, (e.y / WORLD_H) * mh - sz / 2, sz, sz);
      });
      if (gameState.moveTarget) {
        const tx = (gameState.moveTarget.x / WORLD_W) * mw;
        const ty = (gameState.moveTarget.y / WORLD_H) * mh;
        mctx.strokeStyle = "#38bdf8";
        mctx.lineWidth = 1.4;
        mctx.beginPath();
        mctx.arc(tx, ty, 3.2, 0, Math.PI * 2);
        mctx.stroke();
      }
      if (gameState.aiHeroes) {
        mctx.fillStyle = "#38bdf8";
        gameState.aiHeroes.forEach((ah) => {
          if (ah.respawnTimer <= 0) {
            mctx.beginPath();
            mctx.arc((ah.x / WORLD_W) * mw, (ah.y / WORLD_H) * mh, 2.3, 0, Math.PI * 2);
            mctx.fill();
          }
        });
      }
      if (gameState.hero) {
        mctx.fillStyle = "#ffffff";
        mctx.beginPath();
        mctx.arc((gameState.hero.x / WORLD_W) * mw, (gameState.hero.y / WORLD_H) * mh, 2.8, 0, Math.PI * 2);
        mctx.fill();
      }
      const cam = this.cameras.main;
      mctx.strokeStyle = "rgba(255,255,255,0.65)";
      mctx.lineWidth = 1;
      mctx.strokeRect((cam.worldView.x / WORLD_W) * mw, (cam.worldView.y / WORLD_H) * mh, (cam.worldView.width / WORLD_W) * mw, (cam.worldView.height / WORLD_H) * mh);
    }
  }

  function resolvePosition(u, rad = 14, allowCastle = false) {
    if (allowCastle) {
      // Inner Royal Keep Wall (GATE_X = 680): SINGLE gate at GATE_Y
      const inKeepGate = Math.abs(u.y - GATE_Y) < 102;
      if (!inKeepGate && u.x > GATE_X - 30 - rad && u.x < GATE_X + 8 + rad) {
        u.x = u.x < GATE_X - 12 ? GATE_X - 30 - rad : GATE_X + 8 + rad;
      }
      // Outer City Wall (CITY_GATE_X = 2360): 3 City Gates
      const inCityGate = GATE_LANES.some((gl) => Math.abs(u.y - gl.y) < 102);
      if (!inCityGate && u.x > CITY_GATE_X - 30 - rad && u.x < CITY_GATE_X + 8 + rad) {
        u.x = u.x < CITY_GATE_X - 12 ? CITY_GATE_X - 30 - rad : CITY_GATE_X + 8 + rad;
      }
      u.x = Math.max(210, Math.min(WORLD_W - 22, u.x));
    } else {
      u.x = Math.max(CITY_GATE_X + 18, Math.min(WORLD_W - 22, u.x));
    }
    u.y = Math.max(30, Math.min(WORLD_H - 30, u.y));
  }

  function moveUnitToward(u, tx, ty, speed, dt, rad = 16) {
    let gx = tx, gy = ty;
    const crossesKeep = (u.x <= GATE_X + 12 && tx > GATE_X + 12) || (u.x >= GATE_X - 34 && tx < GATE_X - 34);
    const crossesCity = (u.x <= CITY_GATE_X + 12 && tx > CITY_GATE_X + 12) || (u.x >= CITY_GATE_X - 34 && tx < CITY_GATE_X - 34);
    if (crossesKeep && Math.abs(u.y - GATE_Y) >= 78) {
      gx = u.x < GATE_X - 12 ? GATE_X - 38 - rad : GATE_X + 16 + rad;
      gy = GATE_Y;
    } else if (crossesCity) {
      const bestGate = [...GATE_LANES].sort((g1, g2) =>
        (Math.abs(g1.y - u.y) + Math.abs(g1.y - ty) * 0.35) - (Math.abs(g2.y - u.y) + Math.abs(g2.y - ty) * 0.35)
      )[0];
      if (bestGate && Math.abs(u.y - bestGate.y) >= 78) {
        gx = u.x < CITY_GATE_X - 12 ? CITY_GATE_X - 38 - rad : CITY_GATE_X + 16 + rad;
        gy = bestGate.y;
      }
    }
    const dx = gx - u.x, dy = gy - u.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 4) {
      const prevX = u.x, prevY = u.y;
      u.x += (dx / dist) * speed * dt;
      u.y += (dy / dist) * speed * dt;
      resolvePosition(u, rad, true);
      if (Math.hypot(u.x - prevX, u.y - prevY) < speed * dt * 0.18) {
        // Wall-slide fallback if pinned on a wall or edge
        const nearKeep = Math.abs(u.x - GATE_X) < 80;
        const nearCity = Math.abs(u.x - CITY_GATE_X) < 80;
        if (nearKeep && Math.abs(u.y - GATE_Y) >= 40) {
          u.y += Math.sign(GATE_Y - u.y) * speed * dt;
        } else if (nearCity) {
          const ng = [...GATE_LANES].sort((a, b) => Math.abs(a.y - u.y) - Math.abs(b.y - u.y))[0];
          if (ng && Math.abs(u.y - ng.y) >= 40) u.y += Math.sign(ng.y - u.y) * speed * dt;
        }
      }
    }
  }

  function getEngagedBoss() {
    const h = gameState.hero;
    const active = gameState.enemies.filter((e) => e.isBoss && e.hp > 0 && (!e.isNeutral || e.hostile));
    if (!h || h.respawnTimer > 0 || active.length === 0) return null;
    if (gameState.lastHitBoss && gameState.lastHitBoss.hp > 0 && active.includes(gameState.lastHitBoss)) {
      if (Math.hypot(gameState.lastHitBoss.x - h.x, gameState.lastHitBoss.y - h.y) <= 900) return gameState.lastHitBoss;
    }
    let best = null, bestD = 850;
    for (const b of active) {
      const d = Math.hypot(b.x - h.x, b.y - h.y);
      if (d < bestD) { bestD = d; best = b; }
    }
    return best;
  }

  function findNearestEnemy(x, y, maxR, includeBases = false) {
    let best = null, bestD = maxR;
    for (const e of gameState.enemies) {
      if ((!includeBases && e.isBase) || (e.isNeutral && !e.hostile)) continue;
      const d = Math.hypot(e.x - x, e.y - y);
      if (d <= bestD) { bestD = d; best = e; }
    }
    return best;
  }

  function damageEnemy(e, amount, fromHero = false, isCrit = false, sourceHeroId = null, isBasicAtk = false, isChain = false) {
    if (!e || e.hp <= 0) return;
    if ((e.isKobold || e.isKoboldColony) && !gameState.koboldWar) {
      gameState.koboldWar = true;
      gameState.koboldRaidTimer = 3.5;
      gameState.enemies.forEach((o) => { if (o.isKobold || o.isKoboldColony) o.hostile = true; });
      showStory("🔥 붉은 숲 코볼트 군락과 전쟁이 발발했습니다! 군락 본거지를 파괴할 때까지 코볼트 병력이 성으로 진격합니다!");
    } else if (e.isZakadiFort || e.isZakadi) {
      if (!gameState.zakadiAwoke) {
        gameState.zakadiAwoke = true;
        gameState.enemies.forEach((o) => { if (o.isZakadiFort || o.isZakadi) o.hostile = true; });
        showStory("🏹 쐐기궁사 쟈카디 : \"누가 내 고요한 구석을 건드렸는가...\"");
        window.AudioSys.play("boss");
      }
    } else if (e.isShadowForest || e.isShadowGuard) {
      if (!gameState.shadowForestAwoke) {
        gameState.shadowForestAwoke = true;
        gameState.enemies.forEach((o) => {
          if (o.isShadowForest || o.isShadowGuard) {
            o.hostile = true;
            if (o.isShadowGuard) o.ambushRevealed = true;
          }
        });
        showStory("🌑 [기습!] 숨어있던 그림자 숲의 파수꾼이 모습을 드러내며 공격합니다!");
        window.AudioSys.play("boss");
      }
    } else if (e.isNeutral && !e.hostile) {
      e.hostile = true;
      if (gameState.scene) gameState.scene.spawnFloatText(e.x, e.y - 32, `⚠️ ${e.name} 적대 전환!`, "#fbbf24");
      gameState.enemies.forEach((o) => {
        if (o.isNeutral && !o.hostile && Math.hypot(o.x - e.x, o.y - e.y) <= 280) o.hostile = true;
      });
    }
    const skillMult = (fromHero && !isBasicAtk && gameState.hero?.skillAtkLv > 0) ? (1 + gameState.hero.skillAtkLv * 0.12) : 1;
    const dmg = Math.max(1, Math.round(amount * skillMult));
    if (fromHero && e.isBoss) gameState.lastHitBoss = e;
    e.hp -= dmg;
    e.hitFlash = 0.08;
    const hid = sourceHeroId || (fromHero && gameState.hero ? gameState.hero.id : null);
    if (hid && gameState.scoreboard[hid]) {
      gameState.scoreboard[hid].dmg += dmg;
    }
    const sc = gameState.scene;
    if (sc) {
      // Knockback & Blood / Spark Juice!
      if (!e.isBase && gameState.hero) {
        const ang = Math.atan2(e.y - gameState.hero.y, e.x - gameState.hero.x);
        const kb = e.isBoss ? 25 : (isCrit ? 120 : 65);
        e.kbX = Math.cos(ang) * kb;
        e.kbY = Math.sin(ang) * kb;
      }
      if (fromHero || isCrit || Math.random() < 0.25) {
        sc.bloodEmitter.emitParticleAt(e.x, e.y, isCrit ? 6 : 2);
      }
      if (isCrit) {
        sc.sparkEmitter.setParticleTint(0xfde047);
        sc.sparkEmitter.emitParticleAt(e.x, e.y, 5);
        sc.triggerHitstop(0.04);
        sc.cameras.main.shake(100, 0.004);
      }
      if (fromHero || isCrit || (sc.activeFloats || 0) < 16) {
        sc.spawnFloatText(e.x + (Math.random() * 14 - 7), e.y - 20, isCrit ? `${dmg}!` : `${dmg}`, isCrit ? "#fde047" : (fromHero ? "#ffffff" : "#cbd5e1"), isCrit);
      }
    }
    if (fromHero && !isChain && gameState.hero?.hasThunderSeal && Math.random() < 0.28) {
      let chained = 0;
      for (const oe of gameState.enemies) {
        if (oe !== e && oe.hp > 0 && !(oe.isNeutral && !oe.hostile) && Math.hypot(oe.x - e.x, oe.y - e.y) <= 210) {
          sc?.spawnBeamVfx(e.x, e.y, oe.x, oe.y, 10, 0x38bdf8, 160);
          damageEnemy(oe, 65, true, false, sourceHeroId, false, true);
          chained += 1;
          if (chained >= 2) break;
        }
      }
    }
    if (e.hp <= 0 && !e._deadHandled) {
      e._deadHandled = true;
      if (!e.isBase && !e.isDummy) {
        recordRecentCorpse(e, false);
      }
      const rh = gameState.hero;
      if (rh && rh.id === "rellin" && rh.respawnTimer <= 0) {
        if (rh.twilightWalk && (fromHero || sourceHeroId === "rellin_minion")) {
          rh.mp = Math.min(rh.maxMp, rh.mp + (e.isBoss ? 18 : 6));
        } else if (!(rh.manaRegenBlockTimer > 0) && Math.hypot(e.x - rh.x, e.y - rh.y) <= 480) {
          rh.mp = Math.min(rh.maxMp, rh.mp + (e.isBoss ? 14 : 4));
        }
      }
      if (gameState.despairZone && !e.isBase && !e.isDummy) {
        const dz = gameState.despairZone;
        if (Math.hypot(e.x - dz.x, e.y - dz.y) <= dz.r) {
          const origHp = e.maxHp || 300;
          const rhp = Math.max(25, Math.round(origHp * 0.10));
          gameState.allies.push({
            name: `절망의 ${e.name}`, type: e.isRanged ? "archer" : "infantry",
            hp: rhp, maxHp: origHp, origMaxHp: origHp, atk: Math.max(16, Math.round((e.atk || 24) * 0.95)),
            range: e.isRanged ? 220 : 30, speed: Math.max(105, Math.min(185, e.speed || 115)),
            cd: e.isRanged ? 0.95 : 0.72, x: e.x, y: e.y, atkTimer: 0,
            isUndead: true, despairBound: true
          });
          if (sc) {
            sc.spawnRingVfx(e.x, e.y, 65, 0x9333ea, 280, false);
            sc.spawnFloatText(e.x, e.y - 22, "💀 수하 부활!", "#e879f9");
          }
        }
      }
      gameState.kills += 1;
      if (hid && gameState.scoreboard[hid]) {
        gameState.scoreboard[hid].kills += 1;
        if (e.isBoss) gameState.scoreboard[hid].bossKills += 1;
      }
      if (e.isBoss || e.isBase) {
        if (e.arenaTeam && e.isBoss) {
          const aliveArena = gameState.enemies.filter((o) => o !== e && o.hp > 0 && o.isBoss && o.arenaTeam);
          const teamsLeft = new Set(aliveArena.map((o) => o.arenaTeam));
          if (teamsLeft.size === 1 && aliveArena.length > 0) {
            showStory(`🏆 [보스 난투 승자] ${aliveArena[0].name} 승리! (${e.name} 격파)`);
            if (sc) sc.spawnFloatText(aliveArena[0].x, aliveArena[0].y - 40, `🏆 최후의 승자!`, "#fde047", true);
          } else {
            showStory(`⚔️ [보스 난투] ${e.name} 쓰러짐!`);
          }
        } else {
        const killerName = (hid && HERO_DEFS[hid]?.name) || "아군";
        const josa = (w, a, b) => {
          const code = w.charCodeAt(w.length - 1);
          return code >= 0xac00 && code <= 0xd7a3 ? ((code - 0xac00) % 28 !== 0 ? a : b) : a;
        };
        const targetName = e.name || "적 거점";
        const msg = e.isBoss
          ? `🏆 ${killerName}${josa(killerName, "이", "가")} ${targetName}${josa(targetName, "을", "를")} 처치했습니다!`
          : (e.isKoboldColony
            ? `💥 ${killerName}${josa(killerName, "이", "가")} 코볼트 군락 본거지를 함락시켜 부족의 침공이 중단되었습니다!`
            : `💥 ${killerName}${josa(killerName, "이", "가")} ${targetName}${josa(targetName, "을", "를")} 파괴했습니다!`);
        showStory(msg);
        if (sc) sc.spawnFloatText(e.x, e.y - 36, `🏆 ${killerName} 처치!`, "#fde047", true);
        if (e.isBoss) {
          window.AudioSys.speakBossKind(e.name, "retreat");
          if (!e.arenaTeam && !e.isNeutral && !gameState.firstBossDefeated) {
            gameState.firstBossDefeated = true;
          }
        }
        }
      }
      gameState.gold += e.isRemiBoss ? 1800 : (e.isRangBoss ? 1500 : (e.isBoss ? 140 : (e.isSiege ? 160 : (e.isBase ? 220 : (e.isNeutral ? 28 : 9)))));
      gameState.lordGold += e.isBoss ? 120 : 7;
      if (gameState.hero) {
        if (fromHero && gameState.hero.id === "irpen" && gameState.hero.venusTrialTimer > 0 && !gameState.hero.transformed) {
          gameState.hero.venusTrialKills = (gameState.hero.venusTrialKills || 0) + 1;
          const vkc = document.getElementById("venusKillCounter");
          if (vkc) {
            vkc.textContent = String(gameState.hero.venusTrialKills);
            vkc.classList.remove("hidden", "pop");
            void vkc.offsetWidth;
            vkc.classList.add("pop");
          }
          if (gameState.hero.venusTrialKills >= 15) {
            const hv = gameState.hero;
            hv.venusTrialTimer = 0;
            hv.healBlockTimer = 0;
            hv.goldShieldTimer = 0;
            hv.transformed = true;
            hv.transformedTimer = 18.0;
            hv.name = "금성 (아칸)";
            hv.color = "#fde047";
            hv.maxHp = Math.max(1400, Math.round(hv.maxHp * 3.0)); hv.hp = hv.maxHp;
            hv.maxMp = 160; hv.mp = 160;
            hv.atk = Math.max(115, Math.round((HERO_DEFS.irpen.atk + (hv.level - 1) * 4) * 3.0));
            hv.range = 165; hv.atkCd = 0.20;
            hv.speed = HERO_DEFS.irpen.speed + 95 + (hv.hasWindDagger ? 12 : 0);
            hv.shield = Math.round(hv.maxHp * 0.5);
            hv.cds = [0, 0, 0, 0];
            hv.qCombo = 0; hv.qComboTimer = 0;
            hv.wCombo = 0; hv.wComboTimer = 0;
            hv.eCombo = 0; hv.eComboTimer = 0;
            hv.gaeyangBuff = false;
            hv.venusSlotMap = [0, 1, 2].sort(() => Math.random() - 0.5);
            hv.venusActiveIdx = Math.floor(Math.random() * 3);
            hv.skills = [
              { key: "Q", tag: "광역", name: "", cost: 10, cd: 3.2, desc: "무작위 개방 시 시전 가능한 3단 연계 천부인." },
              { key: "W", tag: "광역", name: "", cost: 14, cd: 4.5, desc: "무작위 개방 시 시전 가능한 3단 연계 천부인." },
              { key: "E", tag: "광역", name: "", cost: 18, cd: 6.0, desc: "무작위 개방 시 시전 가능한 3단 연계 천부인." },
              { key: "R", tag: "버프", name: "開陽", cost: 0, cd: 11.5, desc: "체력 320·마나 50%·보호막 180 회복 및 다음 천부인 스킬 3배 극대화." }
            ];
            renderSkillButtons();
            window.AudioSys.play("boss");
            if (sc) {
              sc.spawnPillarVfx(hv.x, hv.y, 220, 0xfde047, 720);
              sc.spawnRingVfx(hv.x, hv.y, 360, 0xfde047, 640, true);
              sc.spawnRingVfx(hv.x, hv.y, 240, 0xffffff, 520, true);
              sc.spawnRingVfx(hv.x, hv.y, 145, 0x38bdf8, 420, false);
              for (let b = 0; b < 8; b++) {
                const ba = (Math.PI * 2 * b) / 8;
                sc.spawnBeamVfx(hv.x, hv.y, hv.x + Math.cos(ba) * 320, hv.y + Math.sin(ba) * 320, 14, b % 2 === 0 ? 0xfde047 : 0xffffff, 340);
              }
              sc.cameras.main.shake(320, 0.015);
              sc.spawnFloatText(hv.x, hv.y - 34, "✨ 금성 강림! (천부인 개방)", "#fde047", true);
            }
            showUltCutin("venus", "금성 (아칸)", "✨ 금성 강림", "#fde047");
            showStory("그는 인간의 앞날을 점지하는 일곱 별의 신 중 하나입니다. 그중 금성은 천둥과 번개를 다스리며 인간의 명을 관장합니다. 필멸자의 육신에 깃들어 잠시 혼탁해진 세상과 조우합니다.");
            window.AudioSys.speakNpc("venus_intro", 1200);
          }
        }
        const nearHero = Math.hypot(e.x - gameState.hero.x, e.y - gameState.hero.y) <= 620;
        if (nearHero) {
          if (gameState.hero.id === "rellin") {
            gameState.hero.mp = Math.min(gameState.hero.maxMp, gameState.hero.mp + 3);
          } else if (gameState.hero.id === "kaizan") {
            gameState.hero.kaizanStacks = Math.min(9, (gameState.hero.kaizanStacks || 0) + 1);
          } else if (gameState.hero.id === "morgath" && gameState.hero.hp < gameState.hero.maxHp) {
            gameState.hero.hp = Math.min(gameState.hero.maxHp, gameState.hero.hp + 12);
          }
          if (fromHero && gameState.hero.hasBerserkBlood && gameState.hero.hp < gameState.hero.maxHp) {
            gameState.hero.hp = Math.min(gameState.hero.maxHp, gameState.hero.hp + 15);
          } else if (gameState.hero.id === "katana") {
            const kh = gameState.hero;
            kh.katanaKillCount = (kh.katanaKillCount || 0) + 1;
            if ((kh.katanaKillCount >= 20 || e.isBoss) && !kh.katanaMissionReady && !kh.katanaExecuteReady && !(kh.stealthTimer > 0)) {
              kh.katanaKillCount = 0;
              kh.katanaMissionReady = true;
              kh.cds[3] = 0;
              if (sc) sc.spawnFloatText(kh.x, kh.y - 34, "🎯 사명 부여! ([R] 은신 잠행 개방)", "#2dd4bf", true);
              showStory("🎯 카타나 [사명 부여] 발동! 꿰뚫는 화살이 봉인되고 [R] 은신 잠행이 개방되었습니다.");
            }
          }
        }
        let expGain = 0;
        if (e.isBoss) expGain = 320;
        else if (e.isBase) expGain = 380;
        else if (fromHero) expGain = e.isNeutral ? 42 : 14;
        else if (nearHero) expGain = e.isNeutral ? 18 : 5;
        gameState.hero.exp += expGain;
        while (gameState.hero.exp >= gameState.hero.nextExp) {
          gameState.hero.exp -= gameState.hero.nextExp;
          gameState.hero.level += 1;
          gameState.hero.nextExp = Math.round(gameState.hero.nextExp * 1.38 + 140);
          gameState.hero.maxHp += 32;
          gameState.hero.hp = gameState.hero.maxHp;
          gameState.hero.atk += 4;
          window.AudioSys.play("levelup");
          if (sc) sc.spawnFloatText(gameState.hero.x, gameState.hero.y - 36, `LEVEL UP! Lv.${gameState.hero.level}`, "#fde047", true);
        }
      }
    }
  }

  function damageAiHero(ah, amount) {
    if (!ah || ah.respawnTimer > 0 || ah.invulnTimer > 0) return;
    let rem = Math.round(amount);
    if (ah.shield > 0) {
      const ab = Math.min(ah.shield, rem);
      ah.shield -= ab;
      rem -= ab;
    }
    if (rem > 0) {
      const wasAlive = ah.hp > 0;
      ah.hp -= rem;
      ah.hitFlash = 0.1;
      if (wasAlive && ah.hp <= 0) {
        recordRecentCorpse(ah, true);
        const rh = gameState.hero;
        if (rh && rh.id === "rellin" && rh.respawnTimer <= 0 && !(rh.manaRegenBlockTimer > 0) && Math.hypot(ah.x - rh.x, ah.y - rh.y) <= 480) {
          rh.mp = Math.min(rh.maxMp, rh.mp + 12);
        }
        if (gameState.despairZone && Math.hypot(ah.x - gameState.despairZone.x, ah.y - gameState.despairZone.y) <= gameState.despairZone.r) {
          const rhp = Math.max(45, Math.round((ah.maxHp || 300) * 0.10));
          gameState.allies.push({
            name: `절망의 ${ah.name}`, type: (ah.range || 40) > 80 ? "archer" : "infantry",
            hp: rhp, maxHp: rhp, atk: Math.max(20, Math.round((ah.atk || 24) * 1.1)),
            range: ah.range || 40, speed: Math.max(115, Math.min(185, ah.speed || 140)),
            cd: 0.72, x: ah.x, y: ah.y, atkTimer: 0,
            isUndead: true, despairBound: true, isUndeadHero: true
          });
          gameState.scene?.spawnRingVfx(ah.x, ah.y, 48, 0x9333ea, 260, false);
        }
      }
    }
  }

  function damageHero(amount) {
    const h = gameState.hero;
    if (!h || h.respawnTimer > 0 || h.invulnTimer > 0) return;
    if (h.id === "erna" && h.arbiterTimer > 0) {
      h.hp = h.maxHp;
      h.mp = h.maxMp;
      return;
    }
    if (h.hasShadowCloak && Math.random() < 0.18) {
      gameState.scene?.spawnFloatText(h.x, h.y - 28, "💨 회피! (그림자 망토)", "#c084fc");
      return;
    }
    let rem = Math.round(amount);
    if (h.id === "kaizan" && h.kaizanStacks > 0) {
      rem = Math.max(1, Math.round(rem * (1 - h.kaizanStacks * 0.04)));
    }
    if (h.id === "malek" && Math.random() < 0.25) {
      rem = Math.max(1, Math.round(rem * 0.75));
      gameState.scene?.spawnFloatText(h.x, h.y - 34, "🛡️ 배짱!", "#fbbf24");
    }
    if (h.shield > 0) {
      const ab = Math.min(h.shield, rem);
      h.shield -= ab;
      rem -= ab;
    }
    if (rem > 0) {
      recordHeroHpHistory(h);
      h.hp -= rem;
      recordHeroHpHistory(h);
      h.hitFlash = 0.09;
      if (gameState.scene) {
        gameState.scene.bloodEmitter.emitParticleAt(h.x, h.y, 4);
        gameState.scene.spawnFloatText(h.x, h.y - 28, `-${rem}`, "#f87171");
        gameState.scene.cameras.main.shake(80, 0.004);
      }
      if (h.hp <= h.maxHp * 0.05 && h.id === "siyan" && !(h.logSubstituteCd > 0) && Math.random() < 0.6) {
        h.logSubstituteCd = 22.0;
        h.hp = Math.max(1, Math.round(h.maxHp * 0.2));
        h.invulnTimer = Math.max(h.invulnTimer, 0.7);
        const sa = Math.random() * Math.PI * 2;
        h.x += Math.cos(sa) * 145;
        h.y += Math.sin(sa) * 145;
        resolvePosition(h, 16, true);
        if (gameState.scene) {
          gameState.scene.spawnRingVfx(h.x, h.y, 85, 0x7dd3fc, 300, false);
          gameState.scene.spawnFloatText(h.x, h.y - 30, "🪵 통나무 바꿔치기!", "#7dd3fc", true);
        }
        return;
      }
      if (h.id === "irpen" && !h.transformed && (h.revengeTimer > 0 || h.painBladeTimer > 0) && h.hp < 1 && !(h.vengeanceGuardCd > 0)) {
        h.hp = 1;
        h.vengeanceGuardCd = 1.0;
        gameState.scene?.spawnFloatText(h.x, h.y - 26, "🩸 복수귀!", "#c084fc");
        return;
      }
      if (((h.id === "erna" && h.arbiterTimer > 0) || (h.id === "rellin" && h.twilightWalk)) && h.hp < 1) {
        h.hp = 1;
        return;
      }
      if (h.hp <= 0) {
        if (h.hasImmortalRelic && !(h.immortalRelicCd > 0)) {
          h.immortalRelicCd = 90.0;
          h.hp = Math.max(1, Math.round(h.maxHp * 0.5));
          h.invulnTimer = Math.max(h.invulnTimer || 0, 1.5);
          gameState.scene?.spawnRingVfx(h.x, h.y, 120, 0x38bdf8, 420, true);
          gameState.scene?.spawnFloatText(h.x, h.y - 34, "🛡️ 불멸의 성유물 발동! (즉시 부활)", "#7dd3fc", true);
          return;
        }
        if (gameState.sandboxGodMode) { h.hp = 1; return; }
        h.hp = 0;
        h.felixRainState = null;
        if (h.id === "katana") {
          h.katanaDeathCount = (h.katanaDeathCount || 0) + 1;
          if (h.katanaDeathCount >= 2 && !h.katanaMissionReady && !h.katanaExecuteReady && !(h.stealthTimer > 0)) {
            h.katanaDeathCount = 0;
            h.katanaMissionReady = true;
            h.cds[3] = 0;
          }
        }
        const rSec = gameState.devRespawnSec || 30.0;
        h.respawnTimer = rSec;
        const rangBoss = gameState.enemies.find((e) => e.isRangBoss && e.hp > 0);
        if (rangBoss) {
          rangBoss.hp = 0;
          rangBoss.rangDismissed = true;
          gameState.rangAwakened = false;
          gameState.rangPokeCount = 0;
          if (ui.rangSubText) ui.rangSubText.textContent = "술과 건빵을 뜯는 중 (무관심)";
          if (ui.rangCostText) ui.rangCostText.textContent = "말 걸기";
          if (gameState.scene) {
            gameState.scene.spawnFloatText(rangBoss.x, rangBoss.y - 36, "\".. 귀찮은 애송이가 죽었군.\"", "#fde68a", true);
          }
          showStory("🍪 퇴역 용사 랑 : \".. 귀찮은 애송이가 죽었군.\" (제멋대로 주점으로 돌아가 술과 건빵을 뜯습니다.)");
        }
        if (h.id === "rellin") {
          gameState.allies.forEach((a) => {
            if (a.isUndead) {
              gameState.scene?.spawnRingVfx(a.x, a.y, 40, 0x9333ea, 260, false);
              a.hp = 0;
            }
          });
          showStory(`렐린이 쓰러져 모든 사령 수하들이 붕괴했습니다! ${rSec}초 후 성문 앞에서 부활합니다.`);
        } else {
          showStory(`영웅이 쓰러졌습니다! ${rSec}초 후 성문 앞에서 부활합니다.`);
        }
      }
    }
  }

  function inferCorpseUnitType(ent) {
    if (!ent) return "infantry";
    if (ent.type) return ent.type;
    const nm = ent.name || "";
    if (/사제|주술사/.test(nm)) return "priest";
    if (/기마|기병|기사단|기사|비룡|공성추/.test(nm) || (!ent.isRanged && (ent.speed || 0) >= 130)) return "cavalry";
    if (ent.isRanged || (ent.range || 0) > 80) return "archer";
    return "infantry";
  }

  function recordRecentCorpse(ent, isHero = false) {
    if (!ent) return;
    if (!gameState.recentCorpses) gameState.recentCorpses = [];
    const uType = inferCorpseUnitType(ent);
    gameState.recentCorpses.push({
      x: ent.x,
      y: ent.y,
      maxHp: ent.maxHp || 300,
      atk: ent.atk || 24,
      heal: ent.heal || (uType === "priest" ? 20 : 0),
      speed: ent.speed || (uType === "cavalry" ? 185 : 110),
      range: ent.range || (uType === "archer" ? 220 : (uType === "priest" ? 155 : 30)),
      unitType: uType,
      isRanged: uType === "archer" || Boolean(ent.isRanged),
      isHero: Boolean(isHero),
      name: ent.name || "병사",
      t: 10.0
    });
    if (gameState.recentCorpses.length > 30) gameState.recentCorpses.shift();
  }

  function spawnAllyUnit(type, x = GATE_X + 28, y = GATE_Y + (Math.random() * 180 - 90)) {
    const tier = gameState.allyTier || 1;
    const mult = 1 + (tier - 1) * 0.36;
    const specs = {
      infantry: { name: "보병", hp: Math.round(155 * mult), atk: Math.round(17 * mult), range: 34, speed: 135, cd: 0.68 },
      archer: { name: "궁병", hp: Math.round(105 * mult), atk: Math.round(19 * mult), range: 195, speed: 120, cd: 0.88 },
      cavalry: { name: "기마병", hp: Math.round(245 * mult), atk: Math.round(27 * mult), range: 38, speed: 195, cd: 0.62 },
      priest: { name: "사제", hp: Math.round(115 * mult), atk: 0, heal: Math.round(18 * mult), range: 155, speed: 125, cd: 1.25 }
    };
    const sp = specs[type] || specs.infantry;
    gameState.allies.push({ ...sp, type, maxHp: sp.hp, x, y, atkTimer: 0 });
  }

  function spawnWaveEnemy(isBoss = false, frontline = false) {
    const w = WAVES[gameState.waveIdx];
    const diff = DIFFICULTIES[gameState.difficulty];
    if (isBoss) {
      const b = w.boss;
      const laneIdx = /코볼트|나흐낙|반소른/.test(b.name) ? 0 : (/렐린|본 드래곤/.test(b.name) ? 2 : 1);
      const gl = GATE_LANES[laneIdx];
      const bx = Math.min(WORLD_W - 120, Math.max(3800, (gameState.hero ? gameState.hero.x : 3200) + 1250));
      const by = gl.y + (Math.random() * 260 - 130);
      const spawnRetinueAt = (cx, cy, rLaneIdx, specs) => {
        specs.forEach(([rName, cnt, isR, hpBase, atkBase, spd, rng, isSiegeKind]) => {
          for (let k = 0; k < cnt; k++) {
            const ang = (Math.PI * 2 * k) / Math.max(1, cnt);
            const ringDist = 70 + Math.floor(k / 6) * 55 + (k % 2) * 35;
            const rx = cx + 45 + Math.cos(ang) * ringDist;
            const ry = Math.max(80, Math.min(WORLD_H - 80, cy + Math.sin(ang) * (ringDist * 1.15)));
            const rhp = Math.round(hpBase * w.hpMult * diff.hpMult);
            gameState.enemies.push({
              name: rName, isBoss: false, isElite: true, isRanged: isR,
              isSiege: Boolean(isSiegeKind), siegeKind: isSiegeKind || null,
              laneIdx: rLaneIdx, hp: rhp, maxHp: rhp, atk: Math.round(atkBase * w.hpMult * diff.atkMult),
              range: rng || (isR ? 245 : 26), speed: spd, r: isSiegeKind ? 22 : 14,
              x: rx, y: ry, cd: isR ? 1.15 : 0.85, atkTimer: 0, hitFlash: 0
            });
          }
        });
      };
      const spawnRetinue = (specs) => spawnRetinueAt(bx, by, laneIdx, specs);

      if (b.name === "보병대장 오데논") {
        gameState.bossIntroPending = true;
        window.AudioSys.play("boss");
        showStory('⚔️ 보병대장 오데논 : "저까짓 성벽따위 반나절도 안되서 파쇄되고 말거야! 전 보병대, 방패를 들어라!"');
        gameState.skillEvents.push({
          delay: 0.9, step: 1, fn: () => showStory('🔱 기마단장 윌리엄 : "...하루 본다. 기마단 전군, 북쪽 측면으로 돌파한다!"')
        });
        gameState.skillEvents.push({
          delay: 1.8, step: 2, fn: () => showStory('🏹 궁병단장 엘리엇 : "직접 놈들을 쏴죽이지 못하는게 답답할 따름이다! 남쪽에서 화살 비를 내려라!"')
        });
        gameState.skillEvents.push({
          delay: 2.4, step: 3, fn: () => {
            gameState.bossIntroPending = false;
            window.AudioSys.play("boss");
            const trioAll = [
              { name: "기마단장 윌리엄", hp: 29500, atk: 98, speed: 72, r: 28, laneIdx: 0, army: [["베르나 왕국 기마대", 15, false, 290, 24, 152, 30]] },
              { name: "보병대장 오데논", hp: b.hp, atk: b.atk, speed: b.speed, r: b.r, laneIdx: 1, army: [["제국 정예 보병", 18, false, 320, 25, 104, 28], ["제국 중갑 창병", 6, false, 410, 27, 96, 32]] },
              { name: "궁병단장 엘리엇", hp: 34000, atk: 105, speed: 58, r: 27, laneIdx: 2, army: [["베르나 정예 장궁병", 14, true, 190, 23, 96, 290], ["궁병단 방패 호위병", 4, false, 360, 19, 92, 26]] }
            ];
            trioAll.forEach((tb) => {
              const tgl = GATE_LANES[tb.laneIdx];
              const ty = tgl.y + (Math.random() * 100 - 50);
              const tx = bx + (tb.laneIdx === 1 ? 0 : 40);
              gameState.enemies.push({
                name: tb.name, isBoss: true, enraged: false, laneIdx: tb.laneIdx,
                hp: Math.round(tb.hp * diff.hpMult), maxHp: Math.round(tb.hp * diff.hpMult),
                atk: Math.round(tb.atk * diff.atkMult), speed: tb.speed, r: tb.r,
                x: tx, y: ty, cd: 0.9, atkTimer: 0, hitFlash: 0
              });
              spawnRetinueAt(tx, ty, tb.laneIdx, tb.army);
              if (gameState.scene) gameState.scene.spawnRingVfx(tx, ty, 200, 0xef4444, 650, true);
            });
            if (gameState.scene) gameState.scene.cameras.main.shake(280, 0.011);
            showStory("⚠️ 보병대장 오데논 · 기마단장 윌리엄 · 궁병단장 엘리엇 3대장이 각자의 정예 군세를 이끌고 동시에 출격했습니다!");
          }
        });
        return;
      }

      const vp = window.AudioSys.getBossVoiceProfile(b.name);
      window.AudioSys.play("boss");
      window.AudioSys.speak(vp.spawn, vp.pitch, vp.rate, vp.female, b.name);

      if (b.name.includes("제이나")) {
        const sidePool = (gameState.gates || []).filter((g, gi) => (gi === 0 || gi === 2) && g.hp > 0);
        const sideIdx = sidePool.length > 0 ? (gameState.gates.indexOf(sidePool[Math.floor(Math.random() * sidePool.length)])) : (Math.random() < 0.5 ? 0 : 2);
        const targetGate = gameState.gates && gameState.gates[sideIdx];
        const jx = targetGate ? targetGate.x + 115 : bx;
        const jy = targetGate ? targetGate.y : GATE_LANES[sideIdx].y;
        if (targetGate) {
          targetGate.hp = 0;
          targetGate.rebuildTimer = 24.0;
        }
        if (gameState.scene) {
          gameState.scene.spawnRingVfx(jx - 60, jy, 270, 0xf97316, 700, true);
          gameState.scene.spawnPillarVfx(jx - 60, jy, 150, 0xf97316, 620);
          gameState.scene.spawnFloatText(jx - 50, jy - 40, "💥 성벽 파괴 돌파!!", "#f97316", true);
          gameState.scene.cameras.main.shake(380, 0.014);
        }
        gameState.enemies.push({
          name: b.name, isBoss: true, enraged: false, laneIdx: sideIdx,
          hp: Math.round(b.hp * diff.hpMult), maxHp: Math.round(b.hp * diff.hpMult),
          atk: Math.round(b.atk * diff.atkMult), speed: b.speed, r: b.r,
          x: jx, y: jy, cd: 0.9, atkTimer: 0, hitFlash: 0
        });
        showStory(`💥 [성벽 붕괴] 용기사 제이나 : "하하 다 부숴졌네? 꺄하하~~" (${GATE_LANES[sideIdx].name} 성벽을 통째로 날리며 홀로 돌입!)`);
        gameState.skillEvents.push({
          delay: 1.3, step: 1, fn: () => showStory('😒 기마단장 윌리엄 : "... 드디어 납셨군. 저 기막힌 레이디께서."')
        });
        gameState.skillEvents.push({
          delay: 2.5, step: 2, fn: () => showStory('😖 보병대장 오데논 : "으윽... 공성 작전이 무색해지는구나. 참으로 대책이 없다."')
        });
        gameState.skillEvents.push({
          delay: 3.7, step: 3, fn: () => showStory('🩸 궁병단장 엘리엇 : "...성벽 너머가 피로 물드는 건 시간문제겠군. 가련한 것들."')
        });
        return;
      }

      showStory(`🚨 [경보] ${gl.name} 방면 ${b.name} 출현! 본진을 사수하십시오! ([H] 원격 귀환)`);
      if (gameState.scene) {
        gameState.scene.spawnRingVfx(bx, by, 180, 0xef4444, 650);
        gameState.scene.cameras.main.shake(220, 0.008);
      }
      gameState.enemies.push({
        name: b.name, isBoss: true, enraged: false, laneIdx,
        hp: Math.round(b.hp * diff.hpMult), maxHp: Math.round(b.hp * diff.hpMult),
        atk: Math.round(b.atk * diff.atkMult), speed: b.speed, r: b.r,
        x: bx, y: by, cd: 0.9, atkTimer: 0, hitFlash: 0
      });
      // Boss Personal Retinue / Elite Legion matching each Boss's lore
      if (b.name.includes("클라크")) spawnRetinue([["베르나 선봉 검병", 10, false, 220, 19, 108, 26], ["베르나 정찰 궁수", 5, true, 150, 17, 92, 245]]);
      else if (b.name.includes("무라가")) spawnRetinue([["무라가 공성 파괴병", 12, false, 310, 23, 88, 28], ["🚜 무라가 직속 공성추", 2, false, 1150, 48, 46, 28, "ram"]]);
      else if (b.name.includes("푸른깃창")) spawnRetinue([["푸른깃창 기마대", 14, false, 255, 22, 150, 30]]);
      else if (b.name.includes("코볼트")) spawnRetinue([["코볼트 광전사", 12, false, 240, 21, 122, 26], ["코볼트 주술사", 6, true, 170, 19, 96, 235]]);
      else if (b.name.includes("나흐낙")) spawnRetinue([["그림자 숲 추적자", 8, false, 260, 23, 126, 26], ["그림자 궁수", 6, true, 185, 22, 102, 250]]);
      else if (b.name.includes("반소른")) spawnRetinue([["검은 엘프 암살자", 3, false, 310, 28, 144, 26], ["검은 엘프 저격수", 2, true, 220, 26, 108, 275]]);
      else if (b.name.includes("윌리엄")) spawnRetinue([["베르나 왕국 기마대", 15, false, 290, 24, 152, 30]]);
      else if (b.name.includes("엘리엇")) spawnRetinue([["베르나 정예 장궁병", 14, true, 190, 23, 96, 290], ["궁병단 방패 호위병", 4, false, 360, 19, 92, 26]]);
      else if (b.name.includes("오데논")) spawnRetinue([["제국 정예 보병", 18, false, 320, 25, 104, 28], ["제국 중갑 창병", 6, false, 410, 27, 96, 32]]);
      else if (b.name.includes("벨리르")) spawnRetinue([["벨리르 가문 사병", 12, false, 300, 25, 114, 28], ["벨리르 가문 석궁수", 4, true, 210, 23, 96, 260], ["벨리르 직속 기사", 4, false, 410, 29, 134, 28]]);
      else if (b.name.includes("아르벨로")) spawnRetinue([["아르벨로 가문 사병", 12, false, 320, 26, 116, 28], ["아르벨로 적혈 기사단", 6, false, 440, 31, 138, 28], ["아르벨로 가문 마도사", 3, true, 225, 27, 98, 265]]);
      else if (b.name.includes("몰타")) spawnRetinue([["제6군단 정예 보병", 16, false, 340, 27, 106, 28], ["제6군단 석궁병", 6, true, 220, 25, 96, 270], ["🪨 군단 화염 투석기", 1, true, 980, 42, 40, 720, "catapult"]]);
      else if (b.name.includes("그라함")) {
        spawnRetinue([["제국 근위 보병", 18, false, 360, 29, 108, 28], ["제국 정예 석궁수", 8, true, 235, 27, 98, 275], ["제국 중기병", 6, false, 440, 32, 146, 30], ["🪨 총군단 화염 투석기", 2, true, 1050, 44, 40, 720, "catapult"]]);
        [0, 2].forEach((flankLane) => {
          const flY = GATE_LANES[flankLane].y;
          for (let k = 0; k < 14; k++) {
            const isR = k >= 10;
            const fhp = Math.round((isR ? 230 : 350) * w.hpMult * diff.hpMult);
            gameState.enemies.push({
              name: isR ? "제국 정예 석궁수" : "제국 군단 보병", isBoss: false, isElite: true, isRanged: isR,
              laneIdx: flankLane, hp: fhp, maxHp: fhp, atk: Math.round((isR ? 26 : 28) * w.hpMult * diff.atkMult),
              range: isR ? 270 : 28, speed: isR ? 98 : 108, r: 14,
              x: bx + (k % 4) * 55, y: flY + ((k % 5) - 2) * 44, cd: isR ? 1.15 : 0.85, atkTimer: 0, hitFlash: 0
            });
          }
        });
        showStory("🚨 [총공세] 총사령관 그라함이 베르나 제국 대군단(60+기)을 이끌고 북·정·남 전 라인으로 쏟아져 들어옵니다!!");
      }
      else if (b.name.includes("그륀")) spawnRetinue([["라르마스 왕실 최정예 친위대", 4, false, 680, 38, 126, 30]]);
      else if (b.name.includes("르니에사")) spawnRetinue([["궁정 마도사단", 8, true, 230, 28, 98, 275], ["비전 수호골렘", 4, false, 540, 32, 82, 30]]);
      else if (b.name.includes("칼데라")) spawnRetinue([["검성 직속 수제자", 2, false, 490, 42, 148, 28]]);
      else if (b.name.includes("렐린")) spawnRetinue([["불사 시체 군단", 16, false, 340, 27, 114, 28], ["저주 해골궁수", 8, true, 210, 25, 96, 260]]);
      else if (b.name.includes("본 드래곤")) spawnRetinue([["고룡의 사령비룡", 6, false, 460, 36, 134, 32], ["고룡의 저주사제", 4, true, 270, 32, 100, 280], ["고룡 해골 무리", 12, false, 320, 26, 116, 26]]);
      return;
    }
    const laneIdx = Math.floor(Math.random() * 3);
    const gl = GATE_LANES[laneIdx];
    // Rare Siege Engine spawn (Wave 3+, max 2 active, 32s cooldown)
    if (gameState.waveIdx >= 2 && (gameState.siegeEngineCd || 0) <= 0 && Math.random() < 0.055 && gameState.enemies.filter((e) => e.isSiege).length < 2) {
      gameState.siegeEngineCd = 32.0;
      const isCatapult = Math.random() < 0.5;
      const shp = Math.round((isCatapult ? 980 : 1480) * w.hpMult * diff.hpMult);
      const sx = Math.min(WORLD_W - 100, Math.max(4000, (gameState.hero ? gameState.hero.x : 3000) + 1150));
      const sy = gl.y + (Math.random() * 140 - 70);
      gameState.enemies.push({
        name: isCatapult ? "🪨 화염 투석기" : "🚜 베르나 공성추",
        isBoss: false, isSiege: true, siegeKind: isCatapult ? "catapult" : "ram",
        isRanged: isCatapult, laneIdx, hp: shp, maxHp: shp,
        atk: Math.round((isCatapult ? 44 : 52) * w.hpMult * diff.atkMult),
        range: isCatapult ? 720 : 28, speed: isCatapult ? 38 : 44, r: 22,
        x: sx, y: sy, cd: isCatapult ? 2.6 : 1.75, atkTimer: 0, hitFlash: 0
      });
      window.AudioSys.play("boss");
      showStory(`⚠️ [공성 경보] ${gl.name} 방면에 ${isCatapult ? "🪨 화염 투석기" : "🚜 베르나 공성추"}가 출현했습니다! 피격 시 성문 수리·재건이 크게 지연됩니다!`);
      return;
    }
    const isRanged = Math.random() < (gameState.waveIdx >= 11 ? 0.34 : 0.28);
    const x = frontline ? Math.min(WORLD_W - 80, Math.max(3400, (gameState.hero ? gameState.hero.x : 2800) + 750 + Math.random() * 450)) : Math.min(WORLD_W - 80, 4400 + Math.random() * 1400);
    const y = Math.max(80, Math.min(WORLD_H - 80, gl.y + (Math.random() * 420 - 210)));
    const wi = gameState.waveIdx;
    let mobName = isRanged ? "베르나 궁병" : "베르나 검병";
    let mobTint = null, mobHpMult = 1.0, mobAtkMult = 1.0, mobSpd = isRanged ? 76 : 92, mobRange = isRanged ? 225 : 22, mobScale = 0.86;
    if (wi >= 16) {
      mobName = isRanged ? "황실 대마도사" : (Math.random() < 0.35 ? "저주받은 망령기사" : "제국 친위 중갑병");
      mobTint = isRanged ? 0xc084fc : 0x991b1b; mobHpMult = 1.55; mobAtkMult = 1.35; mobSpd = isRanged ? 90 : 114; mobRange = isRanged ? 275 : 28; mobScale = 1.02;
    } else if (wi >= 11) {
      mobName = isRanged ? "제국 석궁수" : (Math.random() < 0.3 ? "적혈 중기병" : "제국 강철 보병");
      mobTint = isRanged ? 0xf59e0b : 0xdc2626; mobHpMult = 1.38; mobAtkMult = 1.25; mobSpd = isRanged ? 86 : 108; mobRange = isRanged ? 260 : 26; mobScale = 0.96;
    } else if (wi >= 7) {
      mobName = isRanged ? "왕국 장궁병" : (Math.random() < 0.35 ? "왕국 중기병" : "베르나 중갑 창병");
      mobTint = isRanged ? 0x38bdf8 : 0x64748b; mobHpMult = 1.24; mobAtkMult = 1.15; mobSpd = isRanged ? 82 : 104; mobRange = isRanged ? 250 : 25; mobScale = 0.92;
    } else if (wi >= 4) {
      mobName = isRanged ? "검은 엘프 궁수" : (Math.random() < 0.3 ? "코볼트 약탈자" : "붉은숲 정예병");
      mobTint = isRanged ? 0xa855f7 : 0xb45309; mobHpMult = 1.12; mobAtkMult = 1.08; mobSpd = isRanged ? 80 : 100; mobRange = isRanged ? 240 : 24; mobScale = 0.89;
    }
    const hp = Math.round((isRanged ? 88 : 135) * w.hpMult * diff.hpMult * mobHpMult);
    gameState.enemies.push({
      name: mobName, mobTint, mobScale,
      isBoss: false, isRanged, laneIdx, hp, maxHp: hp,
      atk: Math.round((isRanged ? 16 : 14) * w.hpMult * diff.atkMult * mobAtkMult),
      range: mobRange, speed: mobSpd, r: wi >= 11 ? 14 : 12,
      x, y, cd: isRanged ? 1.3 : 0.9, atkTimer: 0, hitFlash: 0
    });
  }

  function startWave(idx) {
    gameState.waveIdx = idx;
    gameState.waveTimer = 0;
    const w = WAVES[idx];
    gameState.waveRemainingToSpawn = w.count;
    gameState.bossSpawned = false;
    gameState.spawnTimer = 0.5;
    if (idx === 0) {
      // Prologue: Berna Vanguard prowling right outside the outer city perimeter -> First Skirmish!
      gameState.siegeEngineCd = 20.0;
    gameState.lastHitBoss = null;
    gameState.inspectUnit = null;
    gameState.prologueAlerted = false;
      gameState.prologueCleared = false;
      gameState.mobilizeDelay = 0;
      gameState.waveRemainingToSpawn = 0;
      const diff = DIFFICULTIES[gameState.difficulty];
      if (gameState.hero) {
        gameState.hero.x = 2280;
        gameState.hero.y = GATE_Y;
      }
      for (let k = 0; k < 8; k++) spawnAllyUnit("infantry", 2360 + (k % 2) * 34, GATE_Y + (k - 3.5) * 30);
      for (let k = 0; k < 4; k++) spawnAllyUnit("archer", 2290, GATE_Y + (k - 1.5) * 40);
      spawnAllyUnit("cavalry", 2420, GATE_Y);
      for (let k = 0; k < 12; k++) {
        const isR = k >= 9;
        const hp = Math.round((isR ? 85 : 130) * w.hpMult * diff.hpMult);
        gameState.enemies.push({
          name: isR ? "베르나 정찰 궁수" : "베르나 선발대",
          isBoss: false, isRanged: isR, laneIdx: 1, hp, maxHp: hp,
          atk: Math.round((isR ? 14 : 13) * w.hpMult * diff.atkMult),
          range: isR ? 220 : 22, speed: isR ? 82 : 96, r: 12,
          x: 2660 + (k % 3) * 52, y: GATE_Y + ((k % 4) - 1.5) * 48, cd: isR ? 1.35 : 0.95, atkTimer: 0, hitFlash: 0
        });
      }
    }
    if (idx === 1) {
      // Act 1 Opening Confrontation (Clarke, Lord Drimas, Marquis Belir) + Mobilization grace period
      gameState.mobilizeDelay = 24.0;
      gameState.skillEvents.push({ delay: 0.2, step: 0, fn: () => showStory("⚔️ 선봉장 클라크 : \"베르나 왕국 총사령관 그라함의 명이다! 에젠다르는 당장 성문을 열고 투항하라!\"") });
      gameState.skillEvents.push({ delay: 3.6, step: 1, fn: () => showStory("👑 영주 드리마스 : \"군을 물러라! 에젠다르는 자유 상업 도시. 팔시온으로부터 독립한 지 오래요!\"") });
      gameState.skillEvents.push({ delay: 7.0, step: 2, fn: () => showStory("💀 벨리르 후작 : \"면전에서는 중립을 표방하지만 팔시온과 뒷배를 함께하는 뱀같은 족속들... 뭣들해! 전군! 공격하라!\"") });
      gameState.skillEvents.push({ delay: 24.0, step: 3, fn: () => showStory("👑 영주 드리마스 : \"전군 소집 완료! 에젠다르 정규군, 성문 밖으로 출진하여 성을 수호하라!\"") });
    }
    if (idx === 18) {
      const diff = DIFFICULTIES[gameState.difficulty];
      const thp = Math.round(16000 * diff.hpMult);
      gameState.tombSpawnTimer = 4.0;
      gameState.enemies.push({
        name: "네크로맨서의 무덤", isBase: true, isTomb: true,
        hp: thp, maxHp: thp, atk: Math.round(45 * diff.atkMult), range: 280, r: 36,
        x: 4200, y: GATE_LANES[2].y, cd: 1.5, atkTimer: 0, hitFlash: 0
      });
      if (gameState.scene) gameState.scene.spawnRingVfx(4200, GATE_LANES[2].y, 180, 0x9333ea, 560, true);
    }
    if (w.allyReinforce) {
      const units = idx >= 17
        ? ["infantry", "infantry", "infantry", "archer", "archer", "cavalry", "cavalry", "cavalry", "priest", "priest"]
        : ["infantry", "infantry", "archer", "archer", "cavalry", "cavalry", "priest"];
      units.forEach((ut, k) => {
        const rx = GATE_X + 90 + (k % 3) * 35;
        const ry = GATE_Y + (k - Math.floor(units.length / 2)) * 44;
        spawnAllyUnit(ut, rx, ry);
        const u = gameState.allies[gameState.allies.length - 1];
        if (u) u.name = idx >= 17 ? `라르마스 왕국군 ${u.name}` : `엔도르 ${u.name}`;
      });
      if (idx >= 17) {
        gameState.skillEvents.push({
          delay: 0.6, fn: () => showStory('👑 영주 드리마스 : "라르마스 폐하, 베르나 대군단이 성을 포위하였소! 구원군을 청하오!"')
        });
        gameState.skillEvents.push({
          delay: 2.3, fn: () => {
            showStory('👑 라르마스 국왕 : "허허허~ 드리마스 경의 신의에 보답하겠소. 라르마스 왕국군, 즉시 출진하여 에젠다르를 지원하라!"');
            window.AudioSys.playCustomVoice("larmas_laugh", () => window.AudioSys.speak("허허허~", 0.84, 0.90, false, "라르마스 국왕"));
          }
        });
      }
      if (gameState.scene) gameState.scene.spawnRingVfx(GATE_X + 120, GATE_Y, 180, 0x38bdf8, 520, true);
    }
    showStory(w.story);
  }

  function recordHeroHpHistory(h) {
    if (!h || h.maxHp <= 0) return;
    const now = h._simTime || 0;
    const ratio = h.hp / h.maxHp;
    if (!h.hpHistory) h.hpHistory = [];
    h.hpHistory.push({ t: now, ratio });
    while (h.hpHistory.length > 0 && now - h.hpHistory[0].t > 3.05) {
      h.hpHistory.shift();
    }
  }

  function isErnaDescentReady(h) {
    if (!h || h.id !== "erna" || h.arbiterTimer > 0 || h.hp <= 0 || h.respawnTimer > 0 || h.maxHp <= 0) return false;
    return (h.hp / h.maxHp) <= 0.05;
  }

  function getHeroSkillUnlockStage(h) {
    if (!h) return 0;
    if (h.id === "raden" || gameState.isSandbox) return 4;
    if (!gameState.prologueCleared) return 0;
    if (gameState.firstBossDefeated || gameState.waveIdx >= 2) return 4;
    const wt = gameState.waveTimer || 0;
    if (gameState.bossSpawned || wt >= 75 || h.level >= 3) return 3;
    if (wt >= 35 || h.level >= 2 || gameState.kills >= 28) return 2;
    return 1;
  }

  function getSkillAimSpec(h, idx) {
    if (!h) return null;
    if (h.id === "felix" && idx === 2) return { range: 580, aoe: 44, color: 0x10b981, isLine: true };
    if (h.id === "felix" && idx === 3) return { range: 580, aoe: 125, color: 0x10b981 };
    if (h.id === "malek" && (idx === 0 || idx === 2 || idx === 3)) return { range: 480, aoe: idx === 3 ? 210 : 185, color: 0xfbbf24, isLine: idx === 0 || idx === 3 };
    if (h.id === "morgath" && idx === 3) return { range: 460, aoe: 265, color: 0xf43f5e };
    if (h.id === "johana" && (idx === 0 || idx === 3)) return { range: 500, aoe: idx === 0 ? 185 : 260, color: 0x7dd3fc };
    if (h.id === "katana" && idx === 3) {
      if (h.katanaExecuteReady) return { range: 580, aoe: 45, color: 0x14b8a6 };
      if (!h.katanaMissionReady && !(h.stealthTimer > 0)) return { range: 620, aoe: 44, color: 0x2dd4bf, isLine: true };
      return null;
    }
    if (h.id === "illuen" && (idx === 0 || idx === 3)) return { range: 520, aoe: idx === 0 ? 185 : 270, color: 0x60a5fa };
    if (h.id === "raden" && idx === 3) return { range: 820, aoe: 95, color: 0xcbd5e1, isLine: true };
    return null;
  }

  function castSkill(idx, aimX = null, aimY = null, fromConfirm = false) {
    if (!gameState.running || gameState.devPaused || !gameState.hero || gameState.hero.respawnTimer > 0) return;
    const h = gameState.hero;
    const sk = h.skills[idx];
    if (!sk || h.cds[idx] > 0) return;
    const unlockStage = getHeroSkillUnlockStage(h);
    if (idx + 1 > unlockStage) {
      const lockMsg = unlockStage === 0
        ? "⚠️ 첫 교전 중 평타만 사용 가능 (교전 승리 시 Q 해방)"
        : (idx === 3 ? "⚠️ 첫 보스 격파 시 궁극기(R) 해방!" : `⚠️ [${sk.key}] 스킬 미해방 (전투 진행 시 순차 해방)`);
      gameState.scene?.spawnFloatText(h.x, h.y - 28, lockMsg, "#94a3b8");
      return;
    }
    if (h.id === "erna" && h.arbiterTimer > 0 && idx === 3) {
      gameState.scene?.spawnFloatText(h.x, h.y - 30, "🌟 이미 강림 상태입니다!", "#fde047");
      return;
    }
    const isFreeRecast =
      (h.id === "irpen" && h.transformed && idx < 3 && (() => { const vi = h.venusSlotMap ? h.venusSlotMap[idx] : idx; return (vi === 0 && h.qCombo > 0) || (vi === 1 && h.wCombo > 0) || (vi === 2 && h.eCombo > 0); })()) ||
      (h.id === "siyan" && idx === 0 && h.qCombo > 0) ||
      (h.id === "irpen" && !h.transformed && idx === 0 && h.qCombo > 0) ||
      (h.id === "malek" && ((idx === 0 && h.qCombo > 0) || (idx === 1 && h.wCombo > 0) || (idx === 2 && h.eCombo > 0))) ||
      (h.id === "katana" && ((idx === 1 && h.wCombo > 0) || (idx === 2 && h.eCombo > 0))) ||
      (h.id === "illuen" && Boolean(h.spiritFree)) ||
      (h.id === "erna" && (h.arbiterTimer > 0 && idx < 3));
    const isErnaStarDust = h.id === "erna" && idx === 0 && h.ernaECombo > 0 && h.ernaEComboTimer > 0;
    const mpCost = isFreeRecast ? 0 : (isErnaStarDust ? 35 : sk.cost);
    if (h.mp < mpCost) {
      gameState.scene?.spawnFloatText(h.x, h.y - 28, "마나 부족!", "#60a5fa");
      return;
    }
    if (h.id === "irpen" && h.transformed && idx < 3 && h.venusActiveIdx !== undefined && h.venusActiveIdx !== null && idx !== h.venusActiveIdx) {
      const kNames = ["Q", "W", "E"];
      gameState.scene?.spawnFloatText(h.x, h.y - 30, `⚠️ 개방된 천부인: [${kNames[h.venusActiveIdx]}]`, "#fde047");
      return;
    }
    if (h.id === "irpen" && !h.transformed && idx === 1) {
      const maxSh = h.maxShield || Math.round(h.maxHp * 0.5);
      if (h.shield >= maxSh * 0.5) {
        gameState.scene?.spawnFloatText(h.x, h.y - 30, `⚠️ 쉴드 50% 미만 시에만 사용 가능! (${Math.ceil(h.shield)}/${maxSh})`, "#38bdf8");
        return;
      }
    }
    if (h.id === "irpen" && idx === 3 && !h.transformed && h.venusTrialTimer > 0) {
      gameState.scene?.spawnFloatText(h.x, h.y - 30, `⚡ 금성 시련 진행 중! (${h.venusTrialKills || 0}/15킬)`, "#fde047");
      return;
    }
    if (h.id === "irpen" && idx === 3 && !h.transformed && h.hp >= h.maxHp * 0.10) {
      const pct = Math.ceil((h.hp / h.maxHp) * 100);
      gameState.scene?.spawnFloatText(h.x, h.y - 30, `⚠️ 체력 10% 미만 필요! (${pct}%)`, "#f87171");
      return;
    }
    if (h.id === "rellin" && idx === 3 && h.mp < 15) {
      gameState.scene?.spawnFloatText(h.x, h.y - 30, "⚠️ 절망의 군단 최소 마나 15 필요!", "#c084fc");
      return;
    }
    if (h.id === "erna" && idx === 3 && !isErnaDescentReady(h)) {
      const pct = Math.ceil((h.hp / h.maxHp) * 100);
      gameState.scene?.spawnFloatText(h.x, h.y - 30, `⚠️ 체력 5% 이하 필요! (${pct}%)`, "#f87171");
      showStory(`강림 조건 미달! 체력 5% 이하일 때만 발동할 수 있습니다. (현재 ${pct}%)`);
      return;
    }

    const spec = getSkillAimSpec(h, idx);
    if (spec && !fromConfirm) {
      if (gameState.smartCast) {
        aimX = gameState.pointerWorld.x;
        aimY = gameState.pointerWorld.y;
      } else {
        gameState.aimSkillIdx = gameState.aimSkillIdx === idx ? null : idx;
        return;
      }
    }

    let tx = h.x, ty = h.y;
    if (spec && aimX !== null && aimY !== null) {
      const dx = aimX - h.x, dy = aimY - h.y;
      const d = Math.hypot(dx, dy) || 1;
      const cl = Math.min(spec.range, d);
      tx = h.x + (dx / d) * cl;
      ty = h.y + (dy / d) * cl;
      h.facing = Math.atan2(dy, dx);
    }

    const sc = gameState.scene;
    const heroCol = Phaser.Display.Color.HexStringToColor(h.color).color;
    h.mp -= mpCost;
    if (h.id === "illuen" && h.spiritFree) {
      h.spiritFree = false;
      sc?.spawnFloatText(h.x, h.y - 24, "🍃 영적 통합 소모 (무료 시전)", "#93c5fd");
    }
    h.cds[idx] = h.hasAbyssTome ? Number((sk.cd * 0.85).toFixed(2)) : sk.cd;
    if (idx === 3) {
      window.AudioSys.speakHero(h.id, "ult");
      showUltCutin(h.transformed ? "venus" : h.id, h.name, sk.name, h.color || "#fde047");
    }
    else if (!h.transformed && Math.random() < 0.35 && performance.now() - (window.AudioSys._lastCombatVoice || 0) > 6500) {
      window.AudioSys._lastCombatVoice = performance.now();
      window.AudioSys.speakHero(h.id, "combat");
    }

    // 1. 이르펜 (연속 검격 / 모진 육체 / 고통의 검격 / 금성 강림 -> 천부인 개방)
    if (h.id === "irpen") {
      if (h.transformed) {
        const gMult = h.gaeyangBuff ? 3.0 : 1.0;
        if (idx !== 3 && h.gaeyangBuff) h.gaeyangBuff = false;
        const rollNextVenus = () => {
          h.venusActiveIdx = Math.floor(Math.random() * 3);
          h.cds[h.venusActiveIdx] = 0;
          const vKeys = ["Q", "W", "E"];
          sc?.spawnFloatText(h.x, h.y - 52, `다음: [${vKeys[h.venusActiveIdx]}]`, "#fde047");
        };
        const nearA = findNearestEnemy(h.x, h.y, 320);
        if (nearA) h.facing = Math.atan2(nearA.y - h.y, nearA.x - h.x);
        const ang = h.facing;
        const vSkillIdx = (idx < 3 && h.venusSlotMap && h.venusSlotMap[idx] !== undefined) ? h.venusSlotMap[idx] : idx;

        if (vSkillIdx === 0) {
          const stage = h.qComboTimer > 0 ? h.qCombo : 0;
          if (stage === 0) {
            h.cds[idx] = 0.22; h.qCombo = 1; h.qComboTimer = 2.6;
            window.AudioSys.play("magic");
            sc?.animateHeroCast("leap", ang);
            sc?.spawnPillarVfx(h.x, h.y, 95, 0xfde047, 380);
            sc?.spawnRingVfx(h.x, h.y, 175, 0xfde047, 420, true);
            sc?.spawnRingVfx(h.x, h.y, 110, 0xffffff, 300, false);
            sc?.spawnFloatText(h.x, h.y - 28, "🔔 천부인의 방울", "#fde047", true);
            gameState.enemies.forEach((e) => { if (Math.hypot(e.x - h.x, e.y - h.y) <= 175) damageEnemy(e, Math.round((h.atk * 1.8 + 120) * gMult), true, true); });
          } else if (stage === 1) {
            h.cds[idx] = 0.22; h.qCombo = 2; h.qComboTimer = 2.6;
            sc?.animateHeroCast("spin", ang);
            sc?.spawnFloatText(h.x, h.y - 28, "⚡ 몰아치는 천둥", "#fde047", true);
            for (let step = 0; step < 7; step++) {
              const runThunder = () => {
                window.AudioSys.play("magic");
                const nearby = gameState.enemies.filter((e) => Math.hypot(e.x - h.x, e.y - h.y) <= 280);
                if (nearby.length > 0) {
                  const t = nearby[step % nearby.length];
                  sc?.spawnBeamVfx(h.x, h.y, t.x, t.y, 14, 0xfde047, 220);
                  sc?.spawnBeamVfx(t.x, t.y - 280, t.x, t.y, 16, 0xffffff, 220);
                  sc?.spawnPillarVfx(t.x, t.y, 78, 0xfde047, 300);
                  sc?.spawnRingVfx(t.x, t.y, 96, 0xfde047, 260, true);
                  damageEnemy(t, Math.round((h.atk * 1.2 + 75) * gMult), true, true);
                }
              };
              if (step === 0) runThunder();
              else gameState.skillEvents.push({ delay: step * 0.055, step, fn: runThunder });
            }
          } else {
            h.cds[idx] = h.hasAbyssTome ? Number((sk.cd * 0.85).toFixed(2)) : sk.cd; h.qCombo = 0; h.qComboTimer = 0;
            window.AudioSys.play("crit");
            sc?.cameras.main.shake(260, 0.012);
            sc?.animateHeroCast("leap", ang);
            sc?.spawnPillarVfx(h.x, h.y, 165, 0xffffff, 540);
            sc?.spawnRingVfx(h.x, h.y, 265, 0xffffff, 540, true);
            sc?.spawnRingVfx(h.x, h.y, 195, 0xfde047, 440, true);
            sc?.spawnRingVfx(h.x, h.y, 120, 0x38bdf8, 340, false);
            for (let b = 0; b < 12; b++) {
              const ba = (Math.PI * 2 * b) / 12;
              sc?.spawnBeamVfx(h.x, h.y, h.x + Math.cos(ba) * 265, h.y + Math.sin(ba) * 265, 12, b % 2 === 0 ? 0xfde047 : 0xffffff, 300);
            }
            sc?.spawnFloatText(h.x, h.y - 30, "✨ 흉성 정화", "#ffffff", true);
            window.AudioSys.speakNpc("venus_bell", 1500);
            gameState.enemies.forEach((e) => { if (Math.hypot(e.x - h.x, e.y - h.y) <= 265) damageEnemy(e, Math.round((h.atk * 3.4 + 250) * gMult), true, true); });
            rollNextVenus();
          }
        } else if (vSkillIdx === 1) {
          const stage = h.wComboTimer > 0 ? h.wCombo : 0;
          if (stage === 0) {
            h.cds[idx] = 0.22; h.wCombo = 1; h.wComboTimer = 2.6;
            window.AudioSys.play("slash");
            sc?.animateHeroCast("lunge", ang);
            sc?.spawnSlashVfx(h.x + Math.cos(ang) * 28, h.y + Math.sin(ang) * 28, ang, 165, 0xfde047);
            sc?.spawnSlashVfx(h.x + Math.cos(ang) * 28, h.y + Math.sin(ang) * 28, ang, 125, 0xffffff);
            sc?.spawnFloatText(h.x, h.y - 28, "⚔️ 천부인의 검", "#fde047", true);
            gameState.enemies.forEach((e) => { if (Math.hypot(e.x - h.x, e.y - h.y) <= 165) damageEnemy(e, Math.round((h.atk * 2.1 + 140) * gMult), true, true); });
          } else if (stage === 1) {
            h.cds[idx] = 0.22; h.wCombo = 2; h.wComboTimer = 2.6;
            window.AudioSys.play("slash");
            sc?.animateHeroCast("lunge", ang);
            sc?.spawnSlashVfx(h.x, h.y, ang + 0.45, 185, 0xfacc15);
            sc?.spawnSlashVfx(h.x, h.y, ang - 0.45, 185, 0xffffff);
            sc?.spawnBeamVfx(h.x, h.y, h.x + Math.cos(ang) * 200, h.y + Math.sin(ang) * 200, 18, 0xfde047, 220);
            sc?.spawnFloatText(h.x, h.y - 28, "⚡ 금빛 참살", "#facc15", true);
            gameState.enemies.forEach((e) => { if (Math.hypot(e.x - h.x, e.y - h.y) <= 185) damageEnemy(e, Math.round((h.atk * 2.7 + 190) * gMult), true, true); });
          } else {
            h.cds[idx] = h.hasAbyssTome ? Number((sk.cd * 0.85).toFixed(2)) : sk.cd; h.wCombo = 0; h.wComboTimer = 0;
            sc?.cameras.main.shake(280, 0.013);
            sc?.animateHeroCast("spin", ang);
            showStory("그는 본디 하나의 존재가 아니었습니다.");
            window.AudioSys.speakNpc("venus_sword", 1500);
            sc?.spawnFloatText(h.x, h.y - 32, "⚔️ 4중쌍의 검", "#fde047", true);
            sc?.spawnPillarVfx(h.x, h.y, 145, 0xfde047, 500);
            sc?.spawnRingVfx(h.x, h.y, 235, 0xfde047, 520, true);
            sc?.spawnRingVfx(h.x, h.y, 165, 0xffffff, 420, true);
            for (let step = 0; step < 12; step++) {
              const runCut = () => {
                window.AudioSys.play("slash");
                const sa = ang + step * 0.523;
                sc?.spawnSlashVfx(h.x, h.y, sa, 230, step % 2 === 0 ? 0xfde047 : 0xffffff);
                sc?.spawnBeamVfx(h.x - Math.cos(sa) * 220, h.y - Math.sin(sa) * 220, h.x + Math.cos(sa) * 220, h.y + Math.sin(sa) * 220, 14, step % 2 === 0 ? 0xfde047 : 0xffffff, 220);
                if (step === 11) sc?.spawnRingVfx(h.x, h.y, 245, 0xffffff, 440, true);
                gameState.enemies.forEach((e) => { if (Math.hypot(e.x - h.x, e.y - h.y) <= 230) damageEnemy(e, Math.round((h.atk * 0.72 + 52) * gMult), true, true); });
              };
              if (step === 0) runCut();
              else gameState.skillEvents.push({ delay: step * 0.042, step, fn: runCut });
            }
            rollNextVenus();
          }
        } else if (vSkillIdx === 2) {
          const stage = h.eComboTimer > 0 ? h.eCombo : 0;
          if (stage === 0) {
            h.cds[idx] = 0.25; h.eCombo = 1; h.eComboTimer = 2.8;
            window.AudioSys.play("magic");
            sc?.animateHeroCast("leap", ang);
            sc?.spawnRingVfx(h.x, h.y, 190, 0xfde047, 380, true);
            sc?.spawnRingVfx(h.x, h.y, 130, 0x38bdf8, 300, false);
            sc?.spawnFloatText(h.x, h.y - 28, "🪞 천부인의 거울", "#fde047", true);
            gameState.enemies.forEach((e) => { if (Math.hypot(e.x - h.x, e.y - h.y) <= 190) damageEnemy(e, Math.round((h.atk * 2.0 + 140) * gMult), true, true); });
          } else if (stage === 1) {
            h.cds[idx] = 0.25; h.eCombo = 2; h.eComboTimer = 2.8;
            sc?.animateHeroCast("spin", ang);
            sc?.spawnFloatText(h.x, h.y - 28, "⚡ 작열하는 낙뢰", "#fde047", true);
            for (let step = 0; step < 6; step++) {
              const runStrike = () => {
                window.AudioSys.play("crit");
                const nearby = gameState.enemies.filter((e) => Math.hypot(e.x - h.x, e.y - h.y) <= 290);
                if (nearby.length > 0) {
                  const t = nearby[step % nearby.length];
                  sc?.spawnPillarVfx(t.x, t.y, 88, 0xfde047, 320);
                  sc?.spawnRingVfx(t.x, t.y, 105, 0xffffff, 260, true);
                  damageEnemy(t, Math.round((h.atk * 1.65 + 110) * gMult), true, true);
                }
              };
              if (step === 0) runStrike();
              else gameState.skillEvents.push({ delay: step * 0.06, step, fn: runStrike });
            }
          } else {
            h.cds[idx] = h.hasAbyssTome ? Number((sk.cd * 0.85).toFixed(2)) : sk.cd; h.eCombo = 0; h.eComboTimer = 0;
            window.AudioSys.play("crit");
            sc?.cameras.main.shake(340, 0.016);
            showStory("그의 주문 한번에 대지가 요동칩니다.");
            window.AudioSys.speakNpc("venus_mirror", 1500);
            sc?.spawnRingVfx(h.x, h.y, 330, 0xfde047, 680, true);
            sc?.spawnRingVfx(h.x, h.y, 240, 0xffffff, 540, true);
            sc?.spawnRingVfx(h.x, h.y, 155, 0x38bdf8, 420, true);
            sc?.spawnPillarVfx(h.x, h.y, 215, 0xfde047, 680);
            for (let b = 0; b < 12; b++) {
              const ba = (Math.PI * 2 * b) / 12;
              const bx = h.x + Math.cos(ba) * 320;
              const by = h.y + Math.sin(ba) * 320;
              sc?.spawnBeamVfx(h.x, h.y, bx, by, 18, b % 2 === 0 ? 0xfde047 : 0xffffff, 380);
              if (b % 3 === 0) sc?.spawnPillarVfx(bx * 0.7 + h.x * 0.3, by * 0.7 + h.y * 0.3, 95, 0x38bdf8, 420);
            }
            sc?.animateHeroCast("spin", ang);
            sc?.spawnFloatText(h.x, h.y - 34, "🌟 천지개벽", "#ffffff", true);
            gameState.enemies.forEach((e) => { if (Math.hypot(e.x - h.x, e.y - h.y) <= 325) damageEnemy(e, Math.round((h.atk * 4.7 + 380) * gMult), true, true); });
            rollNextVenus();
          }
        } else if (idx === 3) {
          h.cds[3] = sk.cd;
          window.AudioSys.play("heal");
          h.hp = Math.min(h.maxHp, h.hp + 320);
          h.mp = Math.min(h.maxMp, h.mp + Math.round(h.maxMp * 0.5));
          h.shield += 180;
          h.gaeyangBuff = true;
          sc?.animateHeroCast("leap", ang);
          sc?.spawnPillarVfx(h.x, h.y, 145, 0x4ade80, 540);
          sc?.spawnRingVfx(h.x, h.y, 195, 0x4ade80, 480, true);
          sc?.spawnRingVfx(h.x, h.y, 135, 0xfde047, 400, true);
          sc?.spawnRingVfx(h.x, h.y, 85, 0xffffff, 320, false);
          for (let b = 0; b < 8; b++) {
            const ba = (Math.PI * 2 * b) / 8;
            sc?.spawnBeamVfx(h.x, h.y, h.x + Math.cos(ba) * 185, h.y + Math.sin(ba) * 185, 10, 0x4ade80, 280);
          }
          sc?.spawnFloatText(h.x, h.y - 30, "✨ 開陽", "#4ade80", true);
          window.AudioSys.speakNpc("venus_gaeyang", 1500);
        }
        return;
      }

      if (idx === 0) {
        window.AudioSys.play("slash");
        h.doubleStrikeTimer = 5.0;
        const near = findNearestEnemy(h.x, h.y, 125);
        if (near) h.facing = Math.atan2(near.y - h.y, near.x - h.x);
        if (h.qCombo === 0 || h.qComboTimer <= 0) {
          h.qCombo = 1; h.qComboTimer = 3.6; h.cds[0] = 0.25;
          const sx = near ? near.x : h.x + Math.cos(h.facing) * 34;
          const sy = near ? near.y : h.y + Math.sin(h.facing) * 34;
          const soulProc = Math.random() < 0.35;
          sc?.spawnSlashVfx(sx, sy, h.facing, 90, h.painBladeTimer > 0 ? 0x60a5fa : 0xc084fc);
          sc?.animateHeroCast("lunge", h.facing);
          if (near) {
            damageEnemy(near, h.atk * 1.55 + 32, true, false);
            if (soulProc && near.hp > 0) {
              sc?.spawnSlashVfx(sx, sy, h.facing + 0.55, 82, 0xe879f9);
              damageEnemy(near, Math.round(h.atk * 0.85 + 22), true, false);
            }
            if (h.painBladeTimer > 0 && near.hp > 0) {
              if (Math.random() < 0.78) {
                near.mp = Math.max(0, (near.mp ?? 100) - 18);
                sc?.spawnFloatText(near.x, near.y - 24, "-18 MP", "#60a5fa");
              }
              near.plagueTimer = 6.0;
              near.plagueDps = h.atk * 0.7 + 22;
              h.revengeTimer = Math.max(h.revengeTimer || 0, 10.0);
              sc?.spawnFloatText(sx, sy - 30, "🩸 증오의 검격 (플레이그 · 복수귀)", "#c084fc");
            }
          }
        } else {
          h.qCombo = 0; h.qComboTimer = 0; h.cds[0] = sk.cd;
          for (let step = 0; step < 3; step++) {
            const runStep = () => {
              window.AudioSys.play("slash");
              const t = findNearestEnemy(h.x, h.y, 130);
              const sx = t ? t.x : h.x + Math.cos(h.facing) * 36;
              const sy = t ? t.y : h.y + Math.sin(h.facing) * 36;
              if (t) h.facing = Math.atan2(t.y - h.y, t.x - h.x);
              const soulProc = Math.random() < 0.42;
              sc?.spawnSlashVfx(sx, sy, h.facing + (step - 1) * 0.65, 96, h.painBladeTimer > 0 ? 0x60a5fa : 0xa855f7);
              sc?.animateHeroCast("lunge", h.facing);
              if (t) {
                damageEnemy(t, h.atk * 1.5 + 34, true, false);
                if (soulProc && t.hp > 0) {
                  sc?.spawnSlashVfx(sx, sy, h.facing - 0.55, 86, 0xe879f9);
                  damageEnemy(t, Math.round(h.atk * 0.9 + 24), true, false);
                }
                if (h.painBladeTimer > 0 && t.hp > 0) {
                  if (Math.random() < 0.78) {
                    t.mp = Math.max(0, (t.mp ?? 100) - 18);
                  }
                  t.plagueTimer = 6.0;
                  t.plagueDps = h.atk * 0.7 + 22;
                  h.revengeTimer = Math.max(h.revengeTimer || 0, 10.0);
                }
              }
            };
            if (step === 0) runStep();
            else gameState.skillEvents.push({ delay: step * 0.12, step, fn: runStep });
          }
        }
      } else if (idx === 1) {
        window.AudioSys.play("heal");
        const maxSh = h.maxShield || Math.round(h.maxHp * 0.5);
        const halfSh = Math.round(maxSh * 0.5);
        h.shield = Math.max(h.shield, halfSh);
        sc?.spawnRingVfx(h.x, h.y, 130, 0x94a3b8, 340, false);
        sc?.spawnFloatText(h.x, h.y - 24, `🛡️ 모진 육체 (쉴드 ${halfSh})`, "#cbd5e1");
        gameState.enemies.forEach((e) => {
          if (Math.hypot(e.x - h.x, e.y - h.y) <= 140) damageEnemy(e, 35, true, false);
        });
      } else if (idx === 2) {
        window.AudioSys.play("crit");
        h.painBladeTimer = 10.0;
        h.revengeTimer = Math.max(h.revengeTimer || 0, 10.0);
        sc?.spawnRingVfx(h.x, h.y, 145, 0xa855f7, 380, true);
        sc?.spawnRingVfx(h.x, h.y, 95, 0x60a5fa, 300, false);
        sc?.animateHeroCast("lunge", h.facing);
        sc?.spawnFloatText(h.x, h.y - 32, "⚔️ 고통의 검격! (10초 마나고갈 · 복수귀)", "#c084fc", true);
        showStory("⚔️ 고통의 검격 발동! 10초간 평타·Q 적중 시 적 마나 고갈, Q 연계 시 증오의 검격(플레이그)과 복수귀가 적용됩니다.");
      } else if (idx === 3) {
        window.AudioSys.play("boss");
        h.venusTrialTimer = 15.0;
        h.venusTrialKills = 0;
        h.healBlockTimer = 15.0;
        h.goldShieldTimer = 5.0;
        h.shield = h.maxShield || h.maxHp;
        renderSkillButtons();
        sc?.spawnRingVfx(h.x, h.y, 190, 0xfde047, 480, true);
        sc?.spawnPillarVfx(h.x, h.y, 110, 0xfde047, 520);
        sc?.animateHeroCast("leap", 0);
        sc?.cameras.main.shake(180, 0.007);
        sc?.spawnFloatText(h.x, h.y - 34, "⚡ 작열하는 검강! (15초 내 15킬 시 금성 강림)", "#fde047", true);
        showStory("금성 강림 시련 시작! 15초간 회복 불가 · 5초 금빛 수호(풀쉴드) · 15명 처치 시 금성으로 변신합니다!");
        window.AudioSys.speakNpc("venus_trial", 1500);
      }
      return;
    }

    // 2. 시얀 (비수 투척 / 바람 걸음 / 사슬낫 난무 3타 / 도약 딛기)
    if (h.id === "siyan") {
      const rBoost = h.rLinkTimer > 0 ? 1.4 : 1.0;
      if (idx === 0) {
        window.AudioSys.play("slash");
        const eSpinBoost = h.eSpin2Timer > 0 ? 1.5 : 1.0;
        const bossDbl = h.eSpin2Timer > 0;
        const near = findNearestEnemy(h.x, h.y, 360, true);
        const ang = near ? Math.atan2(near.y - h.y, near.x - h.x) : h.facing;
        h.facing = ang;
        const stage = h.qComboTimer > 0 ? h.qCombo : 0;

        if (stage === 0 || stage === 1 || stage === 3 || stage === 4) {
          h.cds[0] = 0.28; h.qCombo = stage + 1; h.qComboTimer = 4.0;
          gameState.projectiles.push({
            x: h.x, y: h.y, vx: Math.cos(ang) * 840, vy: Math.sin(ang) * 840,
            dmg: (h.atk * 3.4 + 62) * rBoost * eSpinBoost, color: bossDbl ? 0xf87171 : 0x38bdf8, r: 13, splash: 32, life: 0.46, fromHero: true, siyanBossDouble: bossDbl
          });
          sc?.spawnFloatText(h.x, h.y - 24, "비수 투척", bossDbl ? "#fde047" : "#7dd3fc");
        } else if (stage === 2) {
          h.cds[0] = 0.34; h.qCombo = 3; h.qComboTimer = 4.0;
          h.castLockTimer = Math.max(h.castLockTimer || 0, 0.24);
          window.AudioSys.play("crit");
          const wx = h.x + Math.cos(ang) * 125;
          const wy = h.y + Math.sin(ang) * 125;
          sc?.spawnSlashVfx(wx, wy, ang, 165, 0x7dd3fc);
          sc?.spawnSlashVfx(wx, wy, ang + 0.25, 145, 0xffffff);
          sc?.spawnFloatText(h.x, h.y - 28, "🌪️ 바람의 칼날!", "#7dd3fc");
          gameState.enemies
            .filter((e) => e.hp > 0 && Math.hypot(e.x - wx, e.y - wy) <= 155)
            .sort((a, b) => Math.hypot(a.x - wx, a.y - wy) - Math.hypot(b.x - wx, b.y - wy))
            .slice(0, 4)
            .forEach((e) => {
              const d = (h.atk * 4.2 + 88) * rBoost * eSpinBoost * (bossDbl && e.isBoss ? 2 : 1);
              damageEnemy(e, d, true, true);
            });
        } else {
          h.qCombo = 0; h.qComboTimer = 0; h.cds[0] = sk.cd;
          h.castLockTimer = Math.max(h.castLockTimer || 0, 0.42);
          h.rLinkTimer = 0;
          const sx = near ? near.x : h.x + Math.cos(ang) * 120;
          const sy = near ? near.y : h.y + Math.sin(ang) * 120;
          sc?.spawnFloatText(sx, sy - 34, "👻 난도질 폭풍!", "#e2e8f0", true);
          for (let k = 0; k < 8; k++) {
            const runWraith = () => {
              window.AudioSys.play("slash");
              const sa = k * (Math.PI / 4) + Math.random() * 0.4;
              const ox = sx + (Math.random() * 56 - 28);
              const oy = sy + (Math.random() * 56 - 28);
              sc?.spawnSlashVfx(ox, oy, sa, 145, k % 2 === 0 ? 0xe2e8f0 : 0x38bdf8);
              if (k % 3 === 0) sc?.spawnRingVfx(sx, sy, 175, 0x7dd3fc, 260, k === 6);
              gameState.enemies
                .filter((e) => e.hp > 0 && Math.hypot(e.x - sx, e.y - sy) <= 175)
                .sort((a, b) => Math.hypot(a.x - sx, a.y - sy) - Math.hypot(b.x - sx, b.y - sy))
                .slice(0, 4)
                .forEach((e) => {
                  const d = (h.atk * 1.35 + 28) * rBoost * eSpinBoost * (bossDbl && e.isBoss ? 2 : 1);
                  damageEnemy(e, d, true, k === 7);
                });
            };
            if (k === 0) runWraith();
            else gameState.skillEvents.push({ delay: k * 0.055, step: k, fn: runWraith });
          }
        }
      } else if (idx === 1) {
        window.AudioSys.play("heal");
        h.slowTimer = 0; h.slowMult = 0.7; h.shield += 90; h.speedBuffTimer = 4.5;
        sc?.spawnRingVfx(h.x, h.y, 95, 0x38bdf8, 340, false);
        sc?.spawnFloatText(h.x, h.y - 24, "바람 걸음! 둔화 해제·이속↑", "#7dd3fc");
      } else if (idx === 2) {
        if (h.eCombo === 0) {
          h.cds[2] = 0.35; h.eCombo = 1; h.eComboTimer = 4.5;
          h.castLockTimer = Math.max(h.castLockTimer || 0, 0.28);
          window.AudioSys.play("slash");
          sc?.spawnRingVfx(h.x, h.y, 175, 0x38bdf8, 300, false);
          sc?.spawnFloatText(h.x, h.y - 24, "사슬낫 썰기!", "#7dd3fc");
          for (let k = 0; k < 4; k++) sc?.spawnSlashVfx(h.x, h.y, h.facing + k * (Math.PI / 2), 165, 0x7dd3fc);
          gameState.enemies.forEach((e) => { if (Math.hypot(e.x - h.x, e.y - h.y) <= 175) damageEnemy(e, Math.round(48 * rBoost), true, true); });
        } else if (h.eCombo === 1) {
          h.cds[2] = 0.35; h.eCombo = 2; h.eComboTimer = 10; h.eSpin2Timer = 10; h.eSpin2Tick = 0;
          h.slowTimer = 10; h.slowMult = 0.45;
          sc?.spawnRingVfx(h.x, h.y, 205, 0xf87171, 360, false);
          sc?.spawnFloatText(h.x, h.y - 26, "사슬 교차! (이속 감소)", "#f87171");
        } else {
          h.eSpin2Timer = 0; h.eCombo = 0; h.eComboTimer = 0; h.slowTimer = 0; h.slowMult = 0.7; h.cds[2] = sk.cd;
          h.castLockTimer = Math.max(h.castLockTimer || 0, 0.45);
          h.rLinkTimer = 0;
          const hits = gameState.enemies.filter((e) => Math.hypot(e.x - h.x, e.y - h.y) <= 280);
          const dmg = Math.round(185 * rBoost * (1 + Math.min(1.2, hits.length * 0.06)));
          window.AudioSys.play("crit");
          sc?.spawnRingVfx(h.x, h.y, 280, 0x7dd3fc, 520, true);
          sc?.spawnRingVfx(h.x, h.y, 190, 0xf87171, 420, true);
          sc?.cameras.main.shake(170, 0.007);
          for (let k = 0; k < 12; k++) sc?.spawnSlashVfx(h.x, h.y, k * (Math.PI / 6), 255, k % 2 === 0 ? 0xffffff : 0x38bdf8);
          sc?.spawnFloatText(h.x, h.y - 32, "🌪️ 사슬 난무!", "#7dd3fc", true);
          hits.forEach((e) => damageEnemy(e, dmg, true, true));
        }
      } else if (idx === 3) {
        window.AudioSys.play("dash");
        h.invulnTimer = 0.85;
        h.cds[0] = 0;
        h.rLinkTimer = 3.5;
        const refund = h.qComboTimer > 0 ? 4 : 0;
        if (refund > 0) h.mp = Math.min(h.maxMp, h.mp + refund);
        h.x += Math.cos(h.facing) * 240;
        h.y += Math.sin(h.facing) * 240;
        resolvePosition(h, 16, true);
        sc?.spawnRingVfx(h.x, h.y, 90, 0x7dd3fc, 280, false);
        sc?.spawnFloatText(h.x, h.y - 24, refund > 0 ? "도약 딛기! (마나 반환·Q 초기화)" : "도약 딛기! (Q 초기화·스킬 연계)", "#7dd3fc");
      }
      return;
    }

    // 3. 에르나 (별의 광채 / 별의 기도 / 별빛 활시위 / 강림)
    if (h.id === "erna") {
      const arb = h.arbiterTimer > 0;
      const arbMult = arb ? 2.1 : 1.0;
      const deerMult = h.deerBuffTimer > 0 ? 1.55 : 1.0;
      const effMult = arbMult * deerMult;
      const deerRBonus = h.deerBuffTimer > 0 ? 35 : 0;
      if (idx === 0) {
        if (isErnaStarDust) {
          h.ernaECombo = 0;
          h.ernaEComboTimer = 0;
          h.cds[2] = arb ? 1.5 : h.skills[2].cd;
          h.cds[0] = 0.8;
          sc?.spawnFloatText(h.x, h.y - 42, "✨ 스타-더스트!", "#7dd3fc", true);
          window.AudioSys.play("magic");
          const cx = h.x, cy = h.y, half = 380;
          if (!gameState.ernaWindVfx) gameState.ernaWindVfx = [];
          sc?.spawnRingVfx(cx, cy, half, 0x7dd3fc, 560, true);
          const targets = gameState.enemies.filter((e) => e.hp > 0 && !(e.isNeutral && !e.hostile) && Math.abs(e.x - cx) <= half && Math.abs(e.y - cy) <= half);
          const stars = [];
          for (let s = 0; s < 36; s++) {
            const tgt = targets.length > 0 ? targets[s % targets.length] : null;
            const txA = tgt ? (tgt.x + (Math.random() * 2 - 1) * 26) : (cx + (Math.random() * 2 - 1) * half * 0.9);
            const tyA = tgt ? (tgt.y + (Math.random() * 2 - 1) * 22) : (cy + (Math.random() * 2 - 1) * half * 0.9);
            const sxA = cx + (Math.random() * 2 - 1) * half * 0.92;
            const syA = cy - 230 + (Math.random() * 2 - 1) * 110;
            stars.push({ sx: sxA, sy: syA - 18, tx: txA, ty: tyA, phase: s * 0.7 });
            gameState.ernaWindVfx.push({ mode: "lurk", x: sxA, y: syA, sx: sxA, sy: syA, t: 0, dur: 0.64, color: 0x7dd3fc, sz: 7.5, phase: s * 0.7 });
          }
          gameState.skillEvents.push({
            delay: 0.64,
            fn: () => {
              window.AudioSys.play("slash");
              setTimeout(() => window.AudioSys.play("magic"), 70);
              sc?.cameras.main.shake(160, 0.006);
              if (!gameState.ernaWindVfx) gameState.ernaWindVfx = [];
              stars.forEach((st, idxS) => {
                gameState.ernaWindVfx.push({
                  mode: "drop", x: st.sx, y: st.sy, sx: st.sx, sy: st.sy, tx: st.tx, ty: st.ty,
                  t: -(idxS % 4) * 0.02, dur: 0.24, color: idxS % 3 === 0 ? 0x7dd3fc : 0x38bdf8, sz: 8, tailLen: 44
                });
              });
            }
          });
          gameState.skillEvents.push({
            delay: 0.86,
            fn: () => {
              sc?.spawnRingVfx(cx, cy, half, 0x38bdf8, 420, true);
              gameState.enemies.forEach((e) => {
                if (e.hp > 0 && !(e.isNeutral && !e.hostile) && Math.abs(e.x - cx) <= half && Math.abs(e.y - cy) <= half) {
                  damageEnemy(e, (h.atk * 5.8 + 95) * 3 * effMult, true, true);
                  sc?.spawnRingVfx(e.x, e.y, 46, 0x7dd3fc, 220, false);
                }
              });
            }
          });
        } else {
          h.ernaScoutOn = !h.ernaScoutOn;
          if (h.ernaScoutOn) {
            h.ernaScoutTimer = 0.15;
            window.AudioSys.play("magic");
            sc?.spawnRingVfx(h.x, h.y, 75, 0xfde047, 260, false);
            sc?.spawnFloatText(h.x, h.y - 26, "✨ 별의 광채 ON (3초 자동 공격·마나재생 정지)", "#fde047");
          } else {
            sc?.spawnFloatText(h.x, h.y - 26, "별의 광채 OFF (마나재생 재개)", "#94a3b8");
          }
        }
      } else if (idx === 1) {
        window.AudioSys.play("heal");
        if (arb) h.cds[1] = 0.8;
        const mpGain = Math.round((arb ? 45 : 30) * deerMult);
        const shGain = Math.round((arb ? 180 : 110) * deerMult);
        h.mp = Math.min(h.maxMp, h.mp + mpGain);
        h.shield += shGain;
        let irpenBlessed = false;
        gameState.aiHeroes?.forEach((ah) => {
          if (ah.respawnTimer > 0) return;
          const isIrpen = ah.id === "irpen";
          if (isIrpen || Math.hypot(ah.x - h.x, ah.y - h.y) <= 420) {
            if (ah.maxMp) ah.mp = Math.min(ah.maxMp, (ah.mp || 0) + mpGain);
            ah.shield = (ah.shield || 0) + shGain;
            sc?.spawnRingVfx(ah.x, ah.y, 75, 0xfde047, 280, false);
            if (isIrpen) {
              irpenBlessed = true;
              sc?.spawnFloatText(ah.x, ah.y - 24, `✨ 별의 기도 (+${mpGain} MP·쉴드)`, "#fde047");
            }
          }
        });
        sc?.spawnRingVfx(h.x, h.y, 210, h.deerBuffTimer > 0 ? 0xe0f2fe : 0xfde047, 360, false);
        sc?.spawnFloatText(h.x, h.y - 24, `✨ 별의 기도 (+${mpGain} MP·보호막 ${shGain}${irpenBlessed ? "·이르펜 연동" : ""})`, "#fde047");
      } else if (idx === 2) {
        window.AudioSys.play("magic");
        h.ernaECombo = (h.ernaECombo || 0) + 1;
        if (!gameState.ernaWindVfx) gameState.ernaWindVfx = [];
        if (h.ernaECombo < 3) {
          h.ernaEComboTimer = 9.0;
          h.cds[2] = arb ? 0.4 : 3.5;
          sc?.spawnFloatText(h.x, h.y - 30, `🌬️ 별의 인도 (${h.ernaECombo}/3)`, "#7dd3fc");
          for (let s = 0; s < 4; s++) {
            const ang = (Math.PI * 2 * s) / 4 + Math.random() * 0.5;
            gameState.ernaWindVfx.push({ mode: "converge", followHero: true, cx: h.x, cy: h.y, x: h.x, y: h.y, startR: 210, ang, spin: 1.8, t: 0, dur: 0.95, color: 0x38bdf8, sz: 9 });
          }
          sc?.spawnRingVfx(h.x, h.y, 210, 0x38bdf8, 380, false);
          gameState.skillEvents.push({
            delay: 1.0, step: 1, fn: () => {
              const cx = h.x, cy = h.y, boxHalf = 210 + deerRBonus;
              window.AudioSys.play("magic");
              for (let s = 0; s < 5; s++) {
                const txA = cx + (Math.random() * 2 - 1) * boxHalf * 0.85;
                const tyA = cy + (Math.random() * 2 - 1) * boxHalf * 0.85;
                gameState.ernaWindVfx.push({ mode: "drop", x: txA - 35, y: tyA - 165, sx: txA - 35, sy: tyA - 165, tx: txA, ty: tyA, t: 0, dur: 0.28, color: 0x60a5fa, sz: 8 });
              }
              sc?.spawnRingVfx(cx, cy, boxHalf, 0x60a5fa, 340, true);
              gameState.enemies.forEach((e) => {
                if (e.hp > 0 && !(e.isNeutral && !e.hostile) && Math.abs(e.x - cx) <= boxHalf && Math.abs(e.y - cy) <= boxHalf) {
                  damageEnemy(e, (h.atk * 6.4 + 105) * effMult, true, true);
                }
              });
            }
          });
        } else {
          h.ernaECombo = 0;
          h.ernaEComboTimer = 0;
          h.cds[2] = arb ? 1.5 : sk.cd;
          h.ernaBowChargeTimer = 1.0;
          if (arb) {
            h.deerBuffTimer = 30.0;
            if (!gameState.deerFields) gameState.deerFields = [];
            gameState.deerFields.push({ x: h.x, y: h.y, r: 920, rem: 30.0, maxDur: 30.0, angle: 0 });
            if (gameState.deerFields.length > 1) gameState.deerFields.shift();
            sc?.spawnRingVfx(h.x, h.y, 920, 0xe0f2fe, 560, true);
            sc?.spawnFloatText(h.x, h.y - 54, "🦌 흰사슴착란효과! (강림 + 별빛 활시위)", "#e0f2fe", true);
          }
          sc?.spawnFloatText(h.x, h.y - 36, "🏹 활시위가 겨눠졌다.", "#7dd3fc", true);
          showStory("🏹 별빛 활시위 — \"활시위가 겨눠졌다.\"");
          sc?.spawnRingVfx(h.x, h.y, 420, 0x7dd3fc, 520, false);
          for (let s = 0; s < 64; s++) {
            const ang = (Math.PI * 2 * s) / 64;
            gameState.ernaWindVfx.push({
              mode: "converge", followHero: true, cx: h.x, cy: h.y, x: h.x, y: h.y,
              startR: 240 + (s % 5) * 42, ang, spin: 3.1, t: 0, dur: 0.98,
              color: s % 3 === 0 ? 0xe0f2fe : (s % 2 === 0 ? 0x38bdf8 : 0x60a5fa), sz: 6.5
            });
          }
          gameState.skillEvents.push({
            delay: 1.0, step: 2, fn: () => {
              const cx = h.x, cy = h.y, boxHalf = 400 + deerRBonus;
              window.AudioSys.play("levelup");
              setTimeout(() => window.AudioSys.play("slash"), 50);
              sc?.animateHeroCast("recoil", h.facing || 0);
              sc?.cameras.main.shake(280, 0.014);
              sc?.spawnPillarVfx(cx, cy, 110, 0x7dd3fc, 480);
              sc?.spawnRingVfx(cx, cy, boxHalf, 0x38bdf8, 520, true);
              gameState.ernaWindVfx.push({
                mode: "spiralRibbon", cx, cy, x: cx, y: cy, maxR: boxHalf + 55,
                t: 0, dur: 0.88, color: 0x38bdf8
              });
              for (let s = 0; s < 64; s++) {
                const ang = (Math.PI * 2 * s) / 64;
                gameState.ernaWindVfx.push({
                  mode: "spiral", cx, cy, x: cx, y: cy, maxR: boxHalf + 52, ang, spin: 2.55,
                  t: -s * 0.0045, dur: 0.86,
                  color: s % 3 === 0 ? 0xe0f2fe : (s % 2 === 0 ? 0x7dd3fc : 0x38bdf8),
                  sz: 5.5, tailLen: 34
                });
              }
              gameState.enemies.forEach((e) => {
                if (e.hp > 0 && !(e.isNeutral && !e.hostile) && Math.abs(e.x - cx) <= boxHalf && Math.abs(e.y - cy) <= boxHalf) {
                  damageEnemy(e, (h.atk * 11.5 + 210) * effMult, true, true);
                  sc?.spawnRingVfx(e.x, e.y, 48, 0xe0f2fe, 220, false);
                }
              });
            }
          });
        }
      } else if (idx === 3) {
        window.AudioSys.play("levelup");
        h.invulnTimer = 1.8;
        h.arbiterTimer = 12.0;
        h.arbiterPullTick = 0.05;
        h.arbiterWildTick = 0.2;
        gameState.moveTarget = null;
        h.hp = h.maxHp;
        h.mp = h.maxMp;
        h.shield += Math.round(h.maxHp * 1.4);
        h.cds[0] = 0; h.cds[1] = 0; h.cds[2] = 0;
        h.atk = Math.max(95, (HERO_DEFS.erna.atk + (h.level - 1) * 4) * 8);
        sc?.spawnPillarVfx(h.x, h.y, 260, 0xfde047, 820);
        sc?.spawnRingVfx(h.x, h.y, 460, 0xfde047, 740, true);
        sc?.spawnRingVfx(h.x, h.y, 320, 0xffffff, 600, true);
        sc?.spawnRingVfx(h.x, h.y, 190, 0x7dd3fc, 460, false);
        for (let b = 0; b < 8; b++) {
          const ba = (Math.PI * 2 * b) / 8;
          sc?.spawnBeamVfx(h.x, h.y, h.x + Math.cos(ba) * 340, h.y + Math.sin(ba) * 340, 14, b % 2 === 0 ? 0xfde047 : 0x7dd3fc, 380);
        }
        sc?.animateHeroCast("leap", 0);
        sc?.cameras.main.shake(300, 0.014);
        sc?.spawnFloatText(h.x, h.y - 34, "🌟 아비터 강림! (조종불가·체력/마나 무한)", "#fde047", true);
        showStory("🌟 아비터 강림! 캐릭터 위로 아비터가 소환되어 조종 불가 상태로 스킬을 난사하며 3~5초마다 적을 끌어당깁니다.");
      }
      return;
    }

    // 4. 카이잔 (베기·헤집기 / 전장의 냄새 / 끝없는 갈증 / 사무치는 광기)
    if (h.id === "kaizan") {
      if (idx === 0) {
        window.AudioSys.play("slash");
        sc?.spawnSlashVfx(h.x + Math.cos(h.facing) * 24, h.y + Math.sin(h.facing) * 24, h.facing, 150, 0xef4444);
        sc?.animateHeroCast("lunge", h.facing);
        const near = findNearestEnemy(h.x, h.y, 165);
        if (near) {
          damageEnemy(near, h.atk * 2.5 + 45, true, true);
          const healAmt = Math.round(10 + 14 * (1 - h.hp / h.maxHp));
          h.hp = Math.min(h.maxHp, h.hp + healAmt);
        }
      } else if (idx === 1) {
        window.AudioSys.play("heal");
        h.speedBuffTimer = 5.0;
        h.lifestealTimer = 5.0;
        sc?.spawnRingVfx(h.x, h.y, 100, 0xef4444, 340, false);
        sc?.spawnFloatText(h.x, h.y - 24, "피의 굶주림 · 광폭 피흡!", "#fca5a5");
      } else if (idx === 2) {
        window.AudioSys.play("crit");
        sc?.spawnRingVfx(h.x, h.y, 195, 0xef4444, 400, true);
        sc?.animateHeroCast("spin", h.facing);
        let cnt = 0;
        gameState.enemies.forEach((e) => { if (Math.hypot(e.x - h.x, e.y - h.y) <= 195) { damageEnemy(e, h.atk * 2.3 + 55, true, true); cnt++; } });
        if (cnt > 0) h.hp = Math.min(h.maxHp, h.hp + Math.min(80, cnt * 10));
      } else if (idx === 3) {
        window.AudioSys.play("crit");
        h.speedBuffTimer = 7.0;
        h.lifestealTimer = 7.0;
        sc?.spawnRingVfx(h.x, h.y, 260, 0xef4444, 520, true);
        sc?.spawnPillarVfx(h.x, h.y, 125, 0xef4444, 460);
        sc?.animateHeroCast("spin", h.facing);
        sc?.cameras.main.shake(200, 0.008);
        sc?.spawnFloatText(h.x, h.y - 32, "🔥 사무치는 광기!", "#ef4444", true);
        gameState.enemies.forEach((e) => { if (Math.hypot(e.x - h.x, e.y - h.y) <= 260) damageEnemy(e, h.atk * 3.6 + 100, true, true); });
      }
      return;
    }

    // 5. 렐린 (영겁의 족쇄 / 시체 혼합 / 피의 족쇄 / 절망의 군단)
    if (h.id === "rellin") {
      if (idx === 0) {
        const nearby = (gameState.recentCorpses || []).filter((c) => c.t > 0 && Math.hypot(c.x - h.x, c.y - h.y) <= 460);
        if (nearby.length === 0) {
          h.mp = Math.min(h.maxMp, h.mp + mpCost);
          h.cds[0] = 0;
          sc?.spawnFloatText(h.x, h.y - 26, "💀 인근 10초 내 시체 없음!", "#f87171");
          return;
        }
        window.AudioSys.play("summon");
        sc?.spawnRingVfx(h.x, h.y, 460, 0x9333ea, 360, false);
        nearby.sort((a, b) => ((b.isHero ? 1 : 0) - (a.isHero ? 1 : 0)) || (Math.hypot(a.x - h.x, a.y - h.y) - Math.hypot(b.x - h.x, b.y - h.y)));
        const raised = nearby.slice(0, 4);
        let heroRevived = false;
        let extraMpSpent = 0;
        let luckyProc = false;
        const typeLabel = { infantry: "시체 보병", archer: "시체 궁수", cavalry: "시체 기마병", priest: "시체 사제" };
        raised.forEach((c) => {
          const idxInAll = gameState.recentCorpses.indexOf(c);
          if (idxInAll >= 0) gameState.recentCorpses.splice(idxInAll, 1);
          let uType = c.unitType || (c.isRanged ? "archer" : "infantry");
          let origHp = c.maxHp || 180;
          let atkVal = Math.max(18, Math.round(c.atk * 1.1));
          let spdVal = Math.max(105, Math.min(185, c.speed || 115));
          let rngVal = c.range || (uType === "archer" ? 220 : (uType === "priest" ? 155 : 30));
          let isLuckyUpgrade = false;
          if (!c.isHero && (uType === "infantry" || uType === "archer") && h.mp >= 5 && Math.random() < 0.20) {
            isLuckyUpgrade = true;
            luckyProc = true;
            if (Math.random() < 0.75) {
              uType = "cavalry";
              origHp = Math.max(origHp, Math.round(origHp * 1.45));
              atkVal = Math.max(28, Math.round(atkVal * 1.4));
              spdVal = 185;
              rngVal = 38;
            } else {
              uType = "priest";
              origHp = Math.max(origHp, Math.round(origHp * 1.15));
              atkVal = Math.max(20, Math.round(atkVal * 1.1));
              spdVal = 130;
              rngVal = 165;
            }
          }
          const extraNeed = !c.isHero ? (uType === "cavalry" ? 5 : (uType === "priest" ? 4 : 0)) : 0;
          if (extraNeed > 0 && h.mp > 0) {
            const spent = Math.min(h.mp, extraNeed);
            h.mp -= spent;
            extraMpSpent += spent;
          }
          const chp = Math.max(20, Math.round(origHp * 0.10));
          gameState.allies.push({
            name: c.isHero ? `되살아난 ${c.name}` : (isLuckyUpgrade ? `변이 ${typeLabel[uType]}` : (typeLabel[uType] || `시체 ${c.name}`)),
            type: uType,
            hp: chp, maxHp: origHp, origMaxHp: origHp, atk: atkVal,
            heal: uType === "priest" ? Math.max(18, c.heal || Math.round(atkVal * 0.85)) : 0,
            range: rngVal, speed: spdVal,
            cd: uType === "archer" ? 0.9 : (uType === "cavalry" ? 0.62 : (uType === "priest" ? 1.15 : 0.72)),
            x: c.x, y: c.y,
            atkTimer: 0, isUndead: true, isUndeadHero: Boolean(c.isHero),
            isEliteUndead: isLuckyUpgrade
          });
          if (c.isHero) heroRevived = true;
          sc?.spawnRingVfx(c.x, c.y, isLuckyUpgrade || uType === "cavalry" ? 64 : 48, isLuckyUpgrade ? 0xe879f9 : 0xa855f7, 280, isLuckyUpgrade);
        });
        if (heroRevived && !(h.manaRegenBlockTimer > 0)) {
          h.mp = Math.min(h.maxMp, h.mp + 24);
          sc?.spawnFloatText(h.x, h.y - 34, `💀 영웅 시체 부활! (+24 MP${extraMpSpent > 0 ? ` · 추가 -${extraMpSpent} MP` : ""})`, "#c084fc", true);
        } else if (luckyProc) {
          sc?.spawnFloatText(h.x, h.y - 30, `🐴 행운 부활! 기마/특수 시체 (${raised.length}기 · 추가 -${extraMpSpent} MP)`, "#e879f9", true);
        } else {
          const mpTag = extraMpSpent > 0 ? ` · 추가 -${extraMpSpent} MP` : "";
          sc?.spawnFloatText(h.x, h.y - 24, `💀 영겁의 족쇄 (${raised.length}기 부활${mpTag})`, "#c084fc");
        }
      } else if (idx === 1) {
        const pool = gameState.allies.filter((a) => a.isUndead && !a.isEliteUndead && a.hp > 0);
        if (pool.length < 2) {
          h.mp = Math.min(h.maxMp, h.mp + sk.cost);
          h.cds[1] = 0;
          sc?.spawnFloatText(h.x, h.y - 26, "합칠 시체 병사 부족! (2기 이상)", "#f87171");
          return;
        }
        const sacrifice = pool.slice(0, Math.min(4, pool.length));
        sacrifice.forEach((s) => {
          sc?.spawnRingVfx(s.x, s.y, 45, 0xa855f7, 260, false);
          s.x = h.x + 28; s.y = h.y;
          s.hp = 0;
        });
        const cnt = sacrifice.length;
        const eliteTypes = [
          { name: "상위 시체 기사", type: "cavalry", hp: 310 * cnt, atk: 34 * cnt, range: 44, speed: 185, cd: 0.56 },
          { name: "해골 거신", type: "infantry", hp: 420 * cnt, atk: 28 * cnt, range: 48, speed: 145, cd: 0.65 },
          { name: "암흑 사령궁수", type: "archer", hp: 240 * cnt, atk: 42 * cnt, range: 260, speed: 150, cd: 0.68 }
        ];
        const pick = eliteTypes[Math.floor(Math.random() * eliteTypes.length)];
        window.AudioSys.play("levelup");
        sc?.spawnRingVfx(h.x, h.y, 165, 0xc084fc, 440, true);
        gameState.allies.push({ ...pick, maxHp: pick.hp, x: h.x + 28, y: h.y, atkTimer: 0, isUndead: true, isEliteUndead: true });
        sc?.spawnFloatText(h.x, h.y - 30, `💀 시체 혼합 (${cnt}기 → ${pick.name}!)`, "#e879f9", true);
      } else if (idx === 2) {
        window.AudioSys.play("heal");
        h.hp = Math.max(10, h.hp - Math.round(h.maxHp * 0.1));
        sc?.spawnRingVfx(h.x, h.y, 260, 0xc084fc, 400, false);
        gameState.allies.forEach((a) => {
          if (a.isUndead || Math.hypot(a.x - h.x, a.y - h.y) <= 280) {
            a.hp = Math.min(a.maxHp, a.hp + Math.round(a.maxHp * 0.55));
          }
        });
        sc?.spawnFloatText(h.x, h.y - 24, "🩸 피의 족쇄 (수하 체력 충전)", "#c084fc");
      } else if (idx === 3) {
        window.AudioSys.play("boss");
        h.mp = 0;
        h.manaRegenBlockTimer = 60.0;
        gameState.despairZone = { x: h.x, y: h.y, r: 420, rem: 30.0 };
        sc?.spawnRingVfx(h.x, h.y, 420, 0x9333ea, 650, true);
        sc?.spawnPillarVfx(h.x, h.y, 150, 0x9333ea, 540);
        sc?.cameras.main.shake(220, 0.009);
        sc?.spawnFloatText(h.x, h.y - 34, "🟣 절망의 군단! ([1/Z]광분화 · [2/X]전염병 홀드)", "#e879f9", true);
      }
      return;
    }

    // 6. 드 모르작 (달콤한 식사 / 피의 주술 / 엄중한 계약 / 생명의 저주)
    if (h.id === "morgath") {
      if (idx === 0) {
        window.AudioSys.play("magic");
        const near = findNearestEnemy(h.x, h.y, 340);
        const ang = near ? Math.atan2(near.y - h.y, near.x - h.x) : h.facing;
        h.facing = ang;
        gameState.projectiles.push({
          x: h.x, y: h.y, vx: Math.cos(ang) * 620, vy: Math.sin(ang) * 620,
          dmg: h.atk * 4.4 + 95, color: 0xfb7185, r: 9, splash: 58, life: 0.65, fromHero: true
        });
        h.hp = Math.min(h.maxHp, h.hp + 45);
        sc?.spawnRingVfx(h.x, h.y, 65, 0xfb7185, 260, false);
        sc?.spawnFloatText(h.x, h.y - 26, "🩸 달콤한 식사 (+45 HP)", "#fb7185");
      } else if (idx === 1) {
        window.AudioSys.play("magic");
        if (h.wCombo === 0 || h.wComboTimer <= 0) {
          h.wCombo = 1; h.wComboTimer = 4.0; h.cds[1] = 0.45;
          h.hp = Math.max(20, h.hp - Math.round(h.maxHp * 0.08));
          sc?.spawnRingVfx(h.x, h.y, 205, 0xbe123c, 420, true);
          sc?.spawnRingVfx(h.x, h.y, 130, 0xfb7185, 320, false);
          if (sc?.bloodEmitter) sc.bloodEmitter.emitParticleAt(h.x, h.y, 18);
          sc?.spawnFloatText(h.x, h.y - 28, "🩸 피의 주술!", "#fb7185");
          gameState.enemies.forEach((e) => { if (Math.hypot(e.x - h.x, e.y - h.y) <= 205) damageEnemy(e, h.atk * 5.0 + 115, true, true); });
        } else {
          h.wCombo = 0; h.wComboTimer = 0; h.cds[1] = sk.cd;
          h.hp = Math.max(20, h.hp - Math.round(h.maxHp * 0.12));
          sc?.cameras.main.shake(170, 0.007);
          sc?.spawnRingVfx(h.x, h.y, 255, 0x9f1239, 480, true);
          if (sc?.bloodEmitter) sc.bloodEmitter.emitParticleAt(h.x, h.y, 24);
          sc?.spawnFloatText(h.x, h.y - 30, "🌊 피의 바다!", "#f43f5e", true);
          gameState.enemies.forEach((e) => { if (Math.hypot(e.x - h.x, e.y - h.y) <= 255) damageEnemy(e, h.atk * 6.5 + 150, true, true); });
        }
      } else if (idx === 2) {
        const alivePact = gameState.allies.some((a) => a.isBloodPact && a.hp > 0);
        if (alivePact) {
          h.mp = Math.min(h.maxMp, h.mp + mpCost);
          h.cds[2] = 0;
          sc?.spawnFloatText(h.x, h.y - 26, "⚠️ 엄중한 계약 중복 소환 불가!", "#fb7185");
          return;
        }
        window.AudioSys.play("summon");
        h.shield += 140;
        sc?.spawnRingVfx(h.x, h.y, 125, 0xf43f5e, 380, false);
        sc?.spawnFloatText(h.x, h.y - 28, "📜 엄중한 계약 (+140 보호막)", "#fda4af");
        for (let k = 0; k < 2; k++) {
          const sx = h.x + 36, sy = h.y + (k - 0.5) * 48;
          spawnAllyUnit("cavalry", sx, sy);
          const u = gameState.allies[gameState.allies.length - 1];
          if (u) { u.name = "혈맹 기병"; u.isBloodPact = true; }
          sc?.spawnRingVfx(sx, sy, 68, 0xbe123c, 300, false);
        }
      } else if (idx === 3) {
        window.AudioSys.play("crit");
        h.hp = Math.max(25, h.hp - Math.round(h.maxHp * 0.20));
        sc?.cameras.main.shake(260, 0.011);
        sc?.spawnFloatText(tx, ty - 34, "🦇 생명의 저주! (% 체력 피해)", "#fb7185", true);
        const waves = [
          { r: 210, col: 0xfda4af, pct: 0.085 },
          { r: 275, col: 0xf43f5e, pct: 0.085 },
          { r: 340, col: 0x9f1239, pct: 0.085 }
        ];
        waves.forEach((wv, step) => {
          const runCurse = () => {
            window.AudioSys.play("magic");
            sc?.spawnRingVfx(tx, ty, wv.r, wv.col, 460, true);
            if (sc?.bloodEmitter) sc.bloodEmitter.emitParticleAt(tx, ty, 16);
            gameState.enemies.forEach((e) => {
              if (!e.isBase && e.hp > 0 && Math.hypot(e.x - tx, e.y - ty) <= wv.r) {
                const pctDmg = Math.max(45, Math.round((e.maxHp || 300) * wv.pct) + h.atk * 1.5);
                damageEnemy(e, pctDmg, true, true);
              }
            });
            gameState.allies.forEach((a) => {
              if (a.hp > 0 && Math.hypot(a.x - tx, a.y - ty) <= wv.r) {
                a.hp = Math.max(10, a.hp - Math.round(a.maxHp * 0.04));
              }
            });
            gameState.aiHeroes.forEach((ah) => {
              if (ah.respawnTimer <= 0 && ah.hp > 10 && Math.hypot(ah.x - tx, ah.y - ty) <= wv.r) {
                ah.hp = Math.max(10, ah.hp - Math.round(ah.maxHp * 0.04));
              }
            });
          };
          if (step === 0) runCurse();
          else gameState.skillEvents.push({ delay: step * 0.16, step, fn: runCurse });
        });
      }
      return;
    }

    // 7. 말렉 (파워 스매시 / 의지의 방패 / 울프 크래셔 / 드래곤 크래셔)
    if (h.id === "malek") {
      if (idx === 0) {
        if (h.wCombo === 2 && h.wComboTimer > 0) {
          // 221: 무자비한 함성 (주변 적 쉴드 0 + 광역 타격)
          h.wCombo = 0; h.wComboTimer = 0; h.cds[0] = sk.cd;
          window.AudioSys.play("boss");
          sc?.spawnRingVfx(h.x, h.y, 260, 0xef4444, 480, true);
          sc?.spawnFloatText(h.x, h.y - 32, "📢 [221] 무자비한 함성! (적 쉴드 파괴)", "#f87171", true);
          gameState.enemies.forEach((e) => {
            if (Math.hypot(e.x - h.x, e.y - h.y) <= 265) {
              if (e.shield) e.shield = 0;
              e.atkTimer = Math.max(e.atkTimer || 0, 1.4);
              damageEnemy(e, h.atk * 3.8 + 110, true, true);
            }
          });
        } else if (h.qCombo === 0 || h.qComboTimer <= 0) {
          h.qCombo = 1; h.qComboTimer = 4.0; h.cds[0] = 0.35;
          window.AudioSys.play("bow");
          const baseA = Math.atan2(ty - h.y, tx - h.x);
          [-0.24, 0, 0.24].forEach((off) => {
            gameState.projectiles.push({
              x: h.x, y: h.y, vx: Math.cos(baseA + off) * 560, vy: Math.sin(baseA + off) * 560,
              dmg: h.atk * 2.6 + 60, color: 0xfbbf24, r: 7, life: 0.9, splash: 95, fromHero: true
            });
          });
          sc?.spawnFloatText(h.x, h.y - 24, "💥 파워 스매시!", "#fbbf24");
        } else {
          h.qCombo = 0; h.qComboTimer = 0; h.cds[0] = sk.cd;
          sc?.spawnFloatText(tx, ty - 28, "💣 둠 스매시! (시즈 포격)", "#f97316", true);
          for (let s = 0; s < 3; s++) {
            const sx = tx + (Math.random() * 120 - 60);
            const sy = ty + (Math.random() * 120 - 60);
            const boom = () => {
              window.AudioSys.play("crit");
              sc?.spawnRingVfx(sx, sy, 165, 0xf97316, 380, true);
              sc?.spawnPillarVfx(sx, sy, 90, 0xfbbf24, 340);
              gameState.enemies.forEach((e) => { if (Math.hypot(e.x - sx, e.y - sy) <= 165) damageEnemy(e, h.atk * 3.2 + 85, true, true); });
            };
            if (s === 0) boom();
            else gameState.skillEvents.push({ delay: s * 0.14, step: s, fn: boom });
          }
        }
      } else if (idx === 1) {
        window.AudioSys.play("heal");
        if (h.wCombo === 0 || h.wComboTimer <= 0) {
          h.wCombo = 1; h.wComboTimer = 4.2; h.cds[1] = 0.35;
          h.hp = Math.min(h.maxHp, h.hp + 110); h.shield += 180;
          sc?.spawnRingVfx(h.x, h.y, 110, 0xfbbf24, 360, false);
          sc?.spawnFloatText(h.x, h.y - 24, "의지의 방패 (+110 HP · 방패 180)", "#fbbf24");
        } else {
          h.wCombo = 2; h.wComboTimer = 4.0; h.cds[1] = sk.cd;
          sc?.spawnRingVfx(h.x, h.y, 260, 0x38bdf8, 420, true);
          sc?.spawnFloatText(h.x, h.y - 28, "🛡️ 수호의 함성! (Q: 무자비한 함성 가능)", "#7dd3fc");
          gameState.allies.forEach((a) => { if (Math.hypot(a.x - h.x, a.y - h.y) <= 260) a.hp = Math.min(a.maxHp, a.hp + 130); });
          gameState.aiHeroes.forEach((ah) => {
            if (ah.respawnTimer <= 0 && Math.hypot(ah.x - h.x, ah.y - h.y) <= 260) {
              ah.hp = Math.min(ah.maxHp, ah.hp + 150);
              ah.shield = (ah.shield || 0) + 120;
            }
          });
        }
      } else if (idx === 2) {
        window.AudioSys.play("crit");
        if (h.eCombo === 0 || h.eComboTimer <= 0) {
          h.eCombo = 1; h.eComboTimer = 4.5; h.cds[2] = 0.35;
          sc?.spawnRingVfx(tx, ty, 195, 0xf59e0b, 400, true);
          sc?.spawnFloatText(tx, ty - 26, "🐺 울프 크래셔!", "#f59e0b");
          gameState.enemies.forEach((e) => { if (Math.hypot(e.x - tx, e.y - ty) <= 200) damageEnemy(e, h.atk * 3.0 + 90, true, true); });
        } else {
          h.eCombo = 0; h.eComboTimer = 0; h.cds[2] = sk.cd;
          h.gargoyleReadyTimer = 5.0;
          sc?.spawnRingVfx(tx, ty, 225, 0x38bdf8, 440, true);
          sc?.spawnPillarVfx(tx, ty, 125, 0x38bdf8, 400);
          sc?.spawnFloatText(tx, ty - 28, "🦇 가고일 크래셔! (R 연계: 드래곤 크래셔)", "#38bdf8", true);
          gameState.enemies.forEach((e) => { if (Math.hypot(e.x - tx, e.y - ty) <= 225) damageEnemy(e, h.atk * 3.8 + 120, true, true); });
        }
      } else if (idx === 3) {
        window.AudioSys.play("boss");
        const ang = Math.atan2(ty - h.y, tx - h.x);
        const isDragon = (h.gargoyleReadyTimer || 0) > 0;
        h.gargoyleReadyTimer = 0;
        const cnt = isDragon ? 7 : 5;
        sc?.animateHeroCast("recoil", ang);
        sc?.spawnBeamVfx(h.x, h.y, h.x + Math.cos(ang) * (cnt * 95), h.y + Math.sin(ang) * (cnt * 95), isDragon ? 24 : 16, isDragon ? 0xf97316 : 0x4ade80, 320);
        sc?.spawnFloatText(h.x, h.y - 32, isDragon ? "🐉 [연계] 드래곤 크래셔!!" : "🔥 드래곤 포격!", isDragon ? "#f97316" : "#fbbf24", true);
        for (let k = 1; k <= cnt; k++) {
          const bx = h.x + Math.cos(ang) * (k * 92);
          const by = h.y + Math.sin(ang) * (k * 92);
          sc?.spawnRingVfx(bx, by, isDragon ? 175 : 130, isDragon ? 0xf97316 : 0xfbbf24, 440, true);
          if (isDragon) sc?.spawnPillarVfx(bx, by, 95, 0xfde047, 360);
          gameState.enemies.forEach((e) => { if (Math.hypot(e.x - bx, e.y - by) <= (isDragon ? 175 : 135)) damageEnemy(e, h.atk * (isDragon ? 5.6 : 4.2) + (isDragon ? 165 : 120), true, true); });
        }
      }
      return;
    }

    // 8. 강철기사 얀 (참격 / 강철의 갑주 / 대장간의 불꽃 / 수호의 불꽃)
    if (h.id === "yan") {
      if (idx === 0) {
        window.AudioSys.play("slash");
        sc?.spawnSlashVfx(h.x + Math.cos(h.facing) * 26, h.y + Math.sin(h.facing) * 26, h.facing, 165, 0xcbd5e1);
        const near = findNearestEnemy(h.x, h.y, 165);
        if (near) damageEnemy(near, h.atk * 3.0 + 60, true, true);
      } else if (idx === 1) {
        window.AudioSys.play("repair");
        h.shield += 260;
        sc?.spawnRingVfx(h.x, h.y, 110, 0x94a3b8, 360, false);
        sc?.spawnFloatText(h.x, h.y - 24, "강철의 갑주 +260", "#e2e8f0");
      } else if (idx === 2) {
        window.AudioSys.play("crit");
        h.doubleStrikeTimer = 7.0;
        sc?.spawnRingVfx(h.x, h.y, 200, 0xf97316, 420, true);
        sc?.animateHeroCast("spin", h.facing);
        gameState.enemies.forEach((e) => { if (Math.hypot(e.x - h.x, e.y - h.y) <= 205) damageEnemy(e, h.atk * 3.2 + 80, true, true); });
      } else if (idx === 3) {
        window.AudioSys.play("heal");
        h.hp = Math.min(h.maxHp, h.hp + 200); h.shield += 220;
        sc?.spawnRingVfx(h.x, h.y, 250, 0xfbbf24, 520, true);
        gameState.allies.forEach((a) => { if (Math.hypot(a.x - h.x, a.y - h.y) <= 260) a.hp = Math.min(a.maxHp, a.hp + 150); });
        sc?.spawnFloatText(h.x, h.y - 30, "🔥 수호의 불꽃!", "#fde047", true);
      }
      return;
    }

    // 9. 펠릭스 (화살 연쇄 / 날카로운 감각 / 꿰뚫는 화살 / 레인 샤워)
    if (h.id === "felix") {
      if (idx === 0) {
        h.castLockTimer = Math.max(h.castLockTimer || 0, 0.28);
        for (let k = 0; k < 4; k++) {
          gameState.skillEvents.push({
            delay: k * 0.065,
            fn: () => {
              if (h.respawnTimer > 0) return;
              window.AudioSys.play("bow");
              const near = findNearestEnemy(h.x, h.y, 540);
              const shotA = near ? Math.atan2(near.y - h.y, near.x - h.x) : h.facing;
              h.facing = shotA;
              const off = (k - 1.5) * 0.025;
              gameState.projectiles.push({
                x: h.x, y: h.y, vx: Math.cos(shotA + off) * 880, vy: Math.sin(shotA + off) * 880,
                dmg: h.atk * 1.85 + 28, color: 0x10b981, r: 5, life: 0.72, fromHero: true
              });
            }
          });
        }
      } else if (idx === 1) {
        window.AudioSys.play("dash");
        h.invulnTimer = 2.0; h.speedBuffTimer = 3.5;
        sc?.spawnRingVfx(h.x, h.y, 95, 0x10b981, 340, false);
        sc?.spawnFloatText(h.x, h.y - 24, "2초 무적 · 회피!", "#4ade80");
      } else if (idx === 2) {
        h.castLockTimer = Math.max(h.castLockTimer || 0, 0.24);
        const ang = Math.atan2(ty - h.y, tx - h.x);
        sc?.spawnBeamVfx(h.x, h.y, h.x + Math.cos(ang) * 580, h.y + Math.sin(ang) * 580, 6, 0x4ade80, 140);
        gameState.skillEvents.push({
          delay: 0.12,
          fn: () => {
            if (h.respawnTimer > 0) return;
            window.AudioSys.play("crit");
            sc?.animateHeroCast("recoil", ang);
            sc?.spawnBeamVfx(h.x, h.y, h.x + Math.cos(ang) * 580, h.y + Math.sin(ang) * 580, 16, 0x4ade80, 260);
            gameState.projectiles.push({
              x: h.x, y: h.y, vx: Math.cos(ang) * 980, vy: Math.sin(ang) * 980,
              dmg: h.atk * 5.2 + 120, color: 0x4ade80, r: 8, life: 0.85, fromHero: true
            });
          }
        });
      } else if (idx === 3) {
        gameState.moveTarget = null;
        h.felixRainState = { timer: 1.8, tickCd: 0, tx, ty, burstCount: 0 };
        sc?.spawnRingVfx(h.x, h.y, 85, 0x10b981, 300, false);
        sc?.spawnFloatText(h.x, h.y - 30, "🏹 레인 샤워 집중!", "#4ade80", true);
      }
      return;
    }

    // 10. 요하나 (성광탄 / 빛의 치유 / 신성한 보호막 / 천상의 심판)
    if (h.id === "johana") {
      if (idx === 0) {
        window.AudioSys.play("magic");
        sc?.spawnRingVfx(tx, ty, 185, 0x7dd3fc, 340, false);
        gameState.enemies.forEach((e) => { if (Math.hypot(e.x - tx, e.y - ty) <= 185) damageEnemy(e, h.atk * 3.4 + 65, true, true); });
      } else if (idx === 1) {
        window.AudioSys.play("heal");
        h.hp = Math.min(h.maxHp, h.hp + 120);
        sc?.spawnRingVfx(h.x, h.y, 240, 0x4ade80, 420, false);
        sc?.healEmitter?.emitParticleAt(h.x, h.y, 14);
        gameState.allies.forEach((a) => { if (Math.hypot(a.x - h.x, a.y - h.y) <= 260) a.hp = Math.min(a.maxHp, a.hp + 120); });
      } else if (idx === 2) {
        window.AudioSys.play("heal");
        h.shield += 180; h.speedBuffTimer = 5.0;
        sc?.spawnRingVfx(h.x, h.y, 110, 0x38bdf8, 360, false);
        sc?.spawnFloatText(h.x, h.y - 24, "신성한 보호막 +180", "#7dd3fc");
      } else if (idx === 3) {
        window.AudioSys.play("crit");
        sc?.spawnRingVfx(tx, ty, 260, 0xfde047, 560, true);
        sc?.spawnPillarVfx(tx, ty, 150, 0xfde047, 520);
        sc?.animateHeroCast("leap", 0);
        gameState.enemies.forEach((e) => { if (Math.hypot(e.x - tx, e.y - ty) <= 265) damageEnemy(e, h.atk * 4.5 + 150, true, true); });
        gameState.allies.forEach((a) => { a.hp = Math.min(a.maxHp, a.hp + 180); });
        h.hp = Math.min(h.maxHp, h.hp + 180);
      }
      return;
    }

    // 11. 카타나 (단궁 / 날카로운 감각·신속한 발걸음 / 양떼 도륙·무자비한 학살 / 숨통 끊기)
    if (h.id === "katana") {
      if (idx === 0) {
        sc?.spawnFloatText(h.x, h.y - 24, "🏹 단궁 조준 (1초 후 사격)", "#2dd4bf");
        gameState.skillEvents.push({
          delay: 1.0,
          fn: () => {
            if (h.respawnTimer > 0) return;
            for (let g = 0; g < 2; g++) {
              const gx = h.x + (g === 0 ? -24 : 24);
              const gy = h.y - 14;
              sc?.spawnRingVfx(gx, gy, 32, 0x14b8a6, 220, false);
              for (let s = 0; s < 3; s++) {
                gameState.skillEvents.push({
                  delay: s * 0.08,
                  fn: () => {
                    if (h.respawnTimer > 0) return;
                    window.AudioSys.play("bow");
                    const near = findNearestEnemy(h.x, h.y, 520);
                    const ang = near ? Math.atan2(near.y - gy, near.x - gx) : h.facing;
                    gameState.projectiles.push({
                      x: gx, y: gy, vx: Math.cos(ang) * 860, vy: Math.sin(ang) * 860,
                      dmg: h.atk * 1.45 + 18, color: 0x2dd4bf, r: 5, life: 0.72, fromHero: true
                    });
                  }
                });
              }
            }
          }
        });
      } else if (idx === 1) {
        window.AudioSys.play("dash");
        h.invulnTimer = 2.0;
        h.speedBuffTimer = Math.max(h.speedBuffTimer || 0, 3.0);
        sc?.spawnRingVfx(h.x, h.y, 95, 0x14b8a6, 320, false);
        sc?.spawnFloatText(h.x, h.y - 24, "날카로운 감각 (2초 회피)", "#2dd4bf");
      } else if (idx === 2) {
        window.AudioSys.play("slash");
        if (h.eCombo === 0 || h.eComboTimer <= 0) {
          h.eCombo = 1; h.eComboTimer = 4.0; h.cds[2] = 0.3;
          for (let k = 0; k < 4; k++) sc?.spawnSlashVfx(h.x, h.y, k * Math.PI * 0.5, 85, 0x2dd4bf);
          sc?.spawnFloatText(h.x, h.y - 26, "⚔️ 양떼 도륙!", "#2dd4bf");
          gameState.enemies.forEach((e) => { if (Math.hypot(e.x - h.x, e.y - h.y) <= 85) damageEnemy(e, h.atk * 3.1 + 75, true, true); });
        } else {
          h.eCombo = 0; h.eComboTimer = 0; h.cds[2] = sk.cd;
          sc?.spawnFloatText(h.x, h.y - 28, "🩸 무자비한 학살!", "#f87171", true);
          for (let k = 0; k < 6; k++) {
            gameState.skillEvents.push({
              delay: k * 0.06,
              fn: () => {
                window.AudioSys.play("slash");
                const sa = k * 1.05;
                sc?.spawnSlashVfx(h.x, h.y, sa, 95, k % 2 === 0 ? 0xf87171 : 0x2dd4bf);
                gameState.enemies.forEach((e) => { if (Math.hypot(e.x - h.x, e.y - h.y) <= 95) damageEnemy(e, h.atk * 1.35 + 32, true, k === 5); });
              }
            });
          }
        }
      } else if (idx === 3) {
        if (h.stealthTimer > 0) {
          if (h.katanaUnstealthBlink > 0) return;
          h.cds[3] = 1.05;
          h.katanaUnstealthBlink = 1.0;
          sc?.spawnFloatText(h.x, h.y - 28, "👤 1초 후 은신 해제 → 숨통 끊기!", "#5eead4");
          gameState.skillEvents.push({
            delay: 1.0,
            fn: () => {
              if (h.respawnTimer > 0) return;
              h.stealthTimer = 0;
              h.katanaUnstealthBlink = 0;
              h.invulnTimer = Math.max(h.invulnTimer || 0, 1.0);
              h.katanaExecuteReady = true;
              h.katanaExecuteTimer = 12.0;
              h.cds[3] = 0;
              sc?.spawnRingVfx(h.x, h.y, 90, 0x14b8a6, 280, false);
              sc?.spawnFloatText(h.x, h.y - 28, "은신 해제 · 1초 무적 · [R] 숨통 끊기 개방!", "#2dd4bf", true);
            }
          });
        } else if (h.katanaExecuteReady) {
          h.katanaExecuteReady = false;
          h.katanaExecuteTimer = 0;
          h.katanaMissionReady = false;
          h.cds[3] = 60.0;
          const lockedTarget = findNearestEnemy(tx, ty, 95, true);
          const lx = lockedTarget ? lockedTarget.x : tx;
          const ly = lockedTarget ? lockedTarget.y : ty;
          sc?.spawnRingVfx(lx, ly, 45, 0x14b8a6, 420, false);
          sc?.spawnFloatText(lx, ly - 34, "🚀 숨통 끊기 조준 (1초 후 단일 5연격)", "#2dd4bf", true);
          for (let b = 0; b < 5; b++) {
            gameState.skillEvents.push({
              delay: 1.0 + b * 0.14,
              fn: () => {
                window.AudioSys.play("crit");
                const t = (lockedTarget && lockedTarget.hp > 0) ? lockedTarget : findNearestEnemy(lx, ly, 55, true);
                const bx = t ? t.x : lx;
                const by = t ? t.y : ly;
                sc?.spawnBeamVfx(bx, by - 320, bx, by, 16, 0x5eead4, 220);
                sc?.spawnPillarVfx(bx, by, 42, 0x14b8a6, 260);
                sc?.spawnRingVfx(bx, by, 48, 0x2dd4bf, 240, true);
                if (t) damageEnemy(t, Math.max(400, h.atk * 14 + 340), true, true);
              }
            });
          }
        } else if (h.katanaMissionReady) {
          h.cds[3] = 1.25;
          h.castLockTimer = 1.2;
          sc?.spawnFloatText(h.x, h.y - 28, "👤 은신 잠행 집중...", "#2dd4bf");
          gameState.skillEvents.push({
            delay: 1.2,
            fn: () => {
              if (h.respawnTimer > 0) return;
              h.stealthTimer = 15.0;
              h.speedBuffTimer = Math.max(h.speedBuffTimer || 0, 15.0);
              h.cds[3] = 0.2;
              sc?.spawnRingVfx(h.x, h.y, 110, 0x14b8a6, 340, false);
              sc?.spawnFloatText(h.x, h.y - 28, "👤 은신 잠행 (15초 · R 재입력 시 해제)", "#5eead4", true);
            }
          });
        } else {
          // 기본 궁극기: 꿰뚫는 화살 (다발 관통 사격)
          h.cds[3] = 16.0;
          const baseAng = Math.atan2(ty - h.y, tx - h.x);
          sc?.animateHeroCast("recoil", baseAng);
          sc?.spawnFloatText(h.x, h.y - 28, "🏹 꿰뚫는 화살!", "#2dd4bf", true);
          for (let k = 0; k < 5; k++) {
            gameState.skillEvents.push({
              delay: k * 0.08,
              fn: () => {
                if (h.respawnTimer > 0) return;
                window.AudioSys.play("bow");
                const spread = (k - 2) * 0.07;
                const ang = baseAng + spread;
                gameState.projectiles.push({
                  x: h.x, y: h.y, vx: Math.cos(ang) * 960, vy: Math.sin(ang) * 960,
                  dmg: h.atk * 3.8 + 115, color: 0x5eead4, r: 7, splash: 42, life: 0.72, fromHero: true
                });
              }
            });
          }
        }
      }
      return;
    }

    // 12. 일루엔 (바람의 정령 / 물의 정령 / 대지의 정령 / 정령 왕의 부름)
    if (h.id === "illuen") {
      if (idx === 0) {
        window.AudioSys.play("magic");
        sc?.spawnRingVfx(tx, ty, 185, 0x93c5fd, 360, false);
        sc?.spawnBeamVfx(h.x, h.y, tx, ty, 14, 0x60a5fa, 240);
        sc?.spawnFloatText(tx, ty - 26, "🌪️ 바람의 정령!", "#93c5fd");
        gameState.enemies.forEach((e) => {
          if (Math.hypot(e.x - tx, e.y - ty) <= 190) damageEnemy(e, h.atk * 3.6 + 85, true, true);
        });
      } else if (idx === 1) {
        window.AudioSys.play("heal");
        h.hp = Math.min(h.maxHp, h.hp + 130);
        h.shield += 110;
        sc?.spawnRingVfx(h.x, h.y, 240, 0x38bdf8, 400, false);
        sc?.spawnFloatText(h.x, h.y - 26, "💧 물의 정령 (+130 HP · 보호막 110)", "#7dd3fc");
        gameState.allies.forEach((a) => { if (Math.hypot(a.x - h.x, a.y - h.y) <= 260) a.hp = Math.min(a.maxHp, a.hp + 130); });
      } else if (idx === 2) {
        window.AudioSys.play("crit");
        sc?.spawnRingVfx(h.x, h.y, 220, 0xa16207, 420, true);
        sc?.spawnFloatText(h.x, h.y - 26, "🪨 대지의 정령!", "#fbbf24");
        gameState.enemies.forEach((e) => {
          if (Math.hypot(e.x - h.x, e.y - h.y) <= 225) {
            e.atkTimer = Math.max(e.atkTimer || 0, 1.3);
            damageEnemy(e, h.atk * 3.8 + 95, true, true);
          }
        });
      } else if (idx === 3) {
        window.AudioSys.play("boss");
        sc?.spawnFloatText(tx, ty - 34, "✨ 정령 왕의 부름!", "#60a5fa", true);
        const elems = [0x60a5fa, 0x4ade80, 0xf97316, 0xfde047];
        elems.forEach((col, ei) => {
          gameState.skillEvents.push({
            delay: ei * 0.16,
            fn: () => {
              window.AudioSys.play("magic");
              const ex = tx + (Math.random() * 110 - 55);
              const ey = ty + (Math.random() * 110 - 55);
              sc?.spawnPillarVfx(ex, ey, 145, col, 440);
              sc?.spawnRingVfx(ex, ey, 250, col, 420, true);
              gameState.enemies.forEach((e) => { if (Math.hypot(e.x - ex, e.y - ey) <= 255) damageEnemy(e, h.atk * 3.4 + 120, true, true); });
            }
          });
        });
      }
      return;
    }

    // 13. 라든 (나뭇잎 가르기 / 오러 챠징 / 검강 가르기 / 전장의 선율)
    if (h.id === "raden") {
      if (idx === 0) {
        window.AudioSys.play("slash");
        const inRange = gameState.enemies.filter((e) => e.hp > 0 && !(e.isNeutral && !e.hostile) && Math.hypot(e.x - h.x, e.y - h.y) <= 520);
        const bosses = inRange.filter((e) => e.isBoss).sort(() => Math.random() - 0.5);
        const others = inRange.filter((e) => !e.isBoss).sort(() => Math.random() - 0.5);
        const targets = [...bosses, ...others].slice(0, 3);
        if (targets.length === 0) {
          sc?.animateHeroCast("lunge", h.facing);
          sc?.spawnSlashVfx(h.x + Math.cos(h.facing) * 32, h.y + Math.sin(h.facing) * 32, h.facing, 80, 0x4ade80);
          sc?.spawnFloatText(h.x, h.y - 24, "🍃 나뭇잎 가르기!", "#bef264");
        } else {
          if (!gameState.ernaWindVfx) gameState.ernaWindVfx = [];
          sc?.animateHeroCast("lunge", Math.atan2(targets[0].y - h.y, targets[0].x - h.x));
          sc?.spawnFloatText(h.x, h.y - 24, "🍃 나뭇잎 가르기!", "#bef264");
          targets.forEach((t, ti) => {
            sc?.spawnSlashVfx(t.x, t.y - 10, 0.45 + ti * 0.4, 72, 0x86efac);
            sc?.spawnSlashVfx(t.x, t.y - 10, -0.45 + ti * 0.4, 72, 0x22c55e);
            sc?.spawnRingVfx(t.x, t.y, 46, 0x4ade80, 240, false);
            for (let lf = 0; lf < 6; lf++) {
              const la = (Math.PI * 2 * lf) / 6 + Math.random() * 0.4;
              const side = lf % 2 === 0 ? 1 : -1;
              gameState.ernaWindVfx.push({
                mode: "leaf",
                x: t.x, y: t.y - 18,
                sx: t.x + side * 4, sy: t.y - 20,
                tx: t.x + Math.cos(la) * 34, ty: t.y - 8 + Math.sin(la) * 24,
                t: 0, dur: 0.48, color: lf % 2 === 0 ? 0x4ade80 : 0xa3e635
              });
            }
            damageEnemy(t, h.atk * 3.1 + 70, true, true);
          });
        }
      } else if (idx === 1) {
        window.AudioSys.play("levelup");
        h.auraChargeTimer = 3.0;
        sc?.spawnRingVfx(h.x, h.y, 120, 0xa3e635, 360, false);
        sc?.spawnFloatText(h.x, h.y - 26, "⚡ 오러 챠징! (3초 평타 대폭 강화)", "#bef264");
      } else if (idx === 2) {
        const shopOpen = ui.shopCard && !ui.shopCard.classList.contains("hidden");
        const nearCityShop = (h.x <= 600 && Math.abs(h.y - GATE_Y) <= 320) || Math.hypot(h.x - ALCHEMY_ACADEMY.x, h.y - ALCHEMY_ACADEMY.y) <= 110;
        if (!shopOpen && !nearCityShop) {
          h.cds[2] = 0;
          sc?.spawnFloatText(h.x, h.y - 28, "⚠️ 상점(또는 성문 안)에서만 외상하기 가능!", "#fbbf24");
          return;
        }
        const pool = [];
        if ((h.basicAtkLv || 0) < 5) pool.push("basic");
        if ((h.skillAtkLv || 0) < 5) pool.push("skill");
        if ((h.manaLv || 0) < 3) pool.push("mreg");
        if (!h.hasAegisArmor) pool.push("armor");
        if (!h.hasWindDagger) pool.push("dagger");
        if (pool.length === 0) {
          window.AudioSys.play("heal");
          h.hp = h.maxHp; h.mp = h.maxMp; h.shield += 150;
          sc?.spawnFloatText(h.x, h.y - 28, "🪙 외상하기! (상점 품목 완판 · 풀회복+보호막)", "#fde047", true);
          return;
        }
        const pick = pool[Math.floor(Math.random() * pool.length)];
        window.AudioSys.play("levelup");
        sc?.spawnRingVfx(h.x, h.y, 95, 0xfde047, 300, false);
        let itemLabel = "";
        if (pick === "basic") {
          h.basicAtkLv = (h.basicAtkLv || 0) + 1;
          itemLabel = `⚔️ 평타 연마 ${h.basicAtkLv}/5`;
          const t = document.getElementById("shopBasicText"), c = document.getElementById("shopBasicCost");
          if (t) t.textContent = h.basicAtkLv >= 5 ? "⚔️ 평타 연마 MAX (5/5)" : `⚔️ 평타 연마 ${h.basicAtkLv}/5 (평타 +12%)`;
          if (c) c.textContent = h.basicAtkLv >= 5 ? "완료" : `${130 + h.basicAtkLv * 50} G`;
        } else if (pick === "skill") {
          h.skillAtkLv = (h.skillAtkLv || 0) + 1;
          itemLabel = `✨ 스킬 각인 ${h.skillAtkLv}/5`;
          const t = document.getElementById("shopSkillText"), c = document.getElementById("shopSkillCost");
          if (t) t.textContent = h.skillAtkLv >= 5 ? "✨ 스킬 각인 MAX (5/5)" : `✨ 스킬 각인 ${h.skillAtkLv}/5 (스킬 +12%)`;
          if (c) c.textContent = h.skillAtkLv >= 5 ? "완료" : `${150 + h.skillAtkLv * 60} G`;
        } else if (pick === "mreg") {
          h.manaLv = (h.manaLv || 0) + 1;
          itemLabel = `🔮 마력 각인 ${h.manaLv}/3`;
          const t = document.getElementById("shopManaText"), c = document.getElementById("shopManaCost");
          if (t) t.textContent = h.manaLv >= 3 ? "🔮 마력 각인 MAX (3/3)" : `🔮 마력 각인 ${h.manaLv}/3 (MP젠 +0.6/s)`;
          if (c) c.textContent = h.manaLv >= 3 ? "완료" : `${130 + h.manaLv * 55} G`;
        } else if (pick === "armor") {
          h.hasAegisArmor = true;
          h.aegisTimer = 0;
          itemLabel = "🛡️ 수호의 성갑";
          const t = document.getElementById("shopArmorText"), c = document.getElementById("shopArmorCost");
          if (t) t.textContent = "🛡️ 수호의 성갑 (외상·재판매불가)";
          if (c) c.textContent = "외상";
        } else if (pick === "dagger") {
          h.hasWindDagger = true;
          h.speed += 12;
          h.atkCd = Number((h.atkCd * 0.92).toFixed(3));
          itemLabel = "🗡️ 바람의 단검";
          const t = document.getElementById("shopDaggerText"), c = document.getElementById("shopDaggerCost");
          if (t) t.textContent = "🗡️ 바람의 단검 (외상·재판매불가)";
          if (c) c.textContent = "외상";
        }
        sc?.spawnFloatText(h.x, h.y - 32, `🪙 외상 획득: ${itemLabel} (재판매 불가)`, "#fde047", true);
        showStory(`🪙 라든 외상하기 — [${itemLabel}]을(를) 외상으로 챙겼습니다! (재판매 불가)`);
      } else if (idx === 3) {
        window.AudioSys.play("crit");
        const ang = Math.atan2(ty - h.y, tx - h.x);
        sc?.animateHeroCast("lunge", ang);
        sc?.spawnSlashVfx(h.x + Math.cos(ang) * 24, h.y + Math.sin(ang) * 24, ang, 80, 0xe2e8f0);
        sc?.spawnFloatText(h.x, h.y - 28, "⚔️ 검강 가르기!", "#e2e8f0");
        gameState.projectiles.push({
          x: h.x, y: h.y, vx: Math.cos(ang) * 820, vy: Math.sin(ang) * 820,
          dmg: h.atk * 5.6 + 140, color: 0xe2e8f0, r: 18, hitRadius: 92, auraRadius: 76,
          life: 1.0, fromHero: true, pierce: true, isSwordAura: true, hitSet: new Set()
        });
      }
      return;
    }
  }

  function performDash() {
    const h = gameState.hero;
    if (!gameState.running || !h || h.respawnTimer > 0 || h.dashCd > 0) return;
    h.felixRainState = null;
    h.dashCd = 2.6;
    h.invulnTimer = 0.45;
    h.x += Math.cos(h.facing) * 165;
    h.y += Math.sin(h.facing) * 165;
    resolvePosition(h, 16, true);
    window.AudioSys.play("dash");
    gameState.scene?.spawnRingVfx(h.x, h.y, 48, 0x38bdf8, 240);
  }

  function startGame(heroId) {
    const def = HERO_DEFS[heroId];
    const diff = DIFFICULTIES[gameState.difficulty];
    // Clean old visuals
    const sc = gameState.scene;
    if (sc) {
      [gameState.hero, gameState.lord, ...gameState.castleStaff, ...gameState.aiHeroes, ...gameState.allies, ...gameState.enemies, ...gameState.allyBuildings].forEach((o) => sc.destroyEntityVisual(o?.vis));
    }

    gameState.running = true;
    gameState.devPaused = false;
    const pauseBtn = document.getElementById("btnDevPause");
    if (pauseBtn) {
      pauseBtn.textContent = "⏸️";
      pauseBtn.style.borderColor = "rgba(248,113,113,0.45)";
      pauseBtn.style.color = "#fca5a5";
    }
    gameState.camDetached = false;
    gameState.realPlayTime = 0;
    gameState.gamePlayTime = 0;
    gameState.gates = GATE_LANES.map((gl) => ({ ...gl, hp: diff.gateHp, maxHp: diff.gateHp }));
    gameState.gateHp = diff.gateHp;
    gameState.gateMaxHp = diff.gateHp;
    gameState.gold = diff.startGold;
    gameState.kills = 0;
    gameState.lordGold = 120;
    gameState.allyTier = 1;
    gameState.lordEconTimer = 1.5;
    gameState.kingTimer = 2.0;
    gameState.allies = [];
    gameState.aiHeroes = [];
    gameState.projectiles = [];
    gameState.enemyProjectiles = [];
    gameState.telegraphs = [];
    gameState.skillEvents = [];
    gameState.recallState = null;
    gameState.koboldWar = false;
    gameState.koboldRaidTimer = 3.5;
    gameState.rangPokeCount = 0;
    gameState.rangAwakened = false;
    gameState.academyCd = 0;
    if (ui.academySubText) ui.academySubText.textContent = "전장 구경 온 4속성 마도학도 (75초)";
    if (ui.academyCostText) ui.academyCostText.textContent = "250 G";
    gameState.siegeEngineCd = 20.0;
    gameState.lastHitBoss = null;
    gameState.inspectUnit = null;
    gameState.prologueAlerted = false;
    gameState.prologueCleared = false;
    gameState.firstBossDefeated = false;
    gameState.mobilizeDelay = 0;
    if (ui.rangSubText) ui.rangSubText.textContent = "건빵 씹는 노병 (건드리지 마시오)";
    if (ui.rangCostText) ui.rangCostText.textContent = "말 걸기";
    const sbt = document.getElementById("shopBasicText"), sbc = document.getElementById("shopBasicCost");
    if (sbt) sbt.textContent = "⚔️ 평타 연마 0/5 (평타 +12%)";
    if (sbc) sbc.textContent = "130 G";
    const sst = document.getElementById("shopSkillText"), ssc = document.getElementById("shopSkillCost");
    if (sst) sst.textContent = "✨ 스킬 각인 0/5 (스킬 +12%)";
    if (ssc) ssc.textContent = "150 G";
    const smt = document.getElementById("shopManaText"), smc = document.getElementById("shopManaCost");
    if (smt) smt.textContent = "🔮 마력 각인 0/3 (MP젠 +0.6/s)";
    if (smc) smc.textContent = "130 G";
    const sat = document.getElementById("shopArmorText"), sac = document.getElementById("shopArmorCost");
    if (sat) sat.textContent = "🛡️ 수호의 성갑 (90초마다 보호막 120)";
    if (sac) sac.textContent = "320 G";
    const sdt = document.getElementById("shopDaggerText"), sdc = document.getElementById("shopDaggerCost");
    if (sdt) sdt.textContent = "🗡️ 바람의 단검 (이속+12 · 공속+8%)";
    if (sdc) sdc.textContent = "300 G";
    ui.shopCard?.classList.add("hidden");
    gameState.sanctuaryPool = def.hp * 2;
    gameState.sanctuaryMax = def.hp * 2;
    gameState.sanctuaryCd = 0;

    gameState.hero = {
      ...def, x: GATE_X + 60, y: GATE_Y, maxHp: def.hp, maxMp: def.mp,
      level: 1, exp: 0, nextExp: 220, shield: def.maxShield || 0, maxShield: def.maxShield || 0, facing: 0,
      atkTimer: 0, dashCd: 0, invulnTimer: 0, speedBuffTimer: 0, slowTimer: 0, doubleStrikeTimer: 0, lifestealTimer: 0,
      eCombo: 0, eComboTimer: 0, eSpin2Timer: 0, eSpin2Tick: 0, qCombo: 0, qComboTimer: 0, wCombo: 0, wComboTimer: 0, qLinkTimer: 0, rLinkTimer: 0, transformed: false, gaeyangBuff: false,
      cds: [0, 0, 0, 0], respawnTimer: 0, hitFlash: 0
    };

    const rest = Object.keys(HERO_DEFS).filter((id) => id !== heroId).sort(() => Math.random() - 0.5);
    let allyIds = rest.slice(0, 4);
    if (gameState.teammateMode === "custom" && gameState.customAllies.length > 0) {
      const picked = gameState.customAllies.filter((id) => id !== heroId).slice(0, 4);
      const fill = rest.filter((id) => !picked.includes(id));
      allyIds = [...picked, ...fill].slice(0, 4);
    }
    const laneAssignments = [1, 1, 0, 2];
    allyIds.forEach((id, i) => {
      const d = HERO_DEFS[id];
      const ly = GATE_LANES[laneAssignments[i]].y;
      gameState.aiHeroes.push({
        ...d,
        baseHp: d.hp,
        baseAtk: d.atk,
        laneY: ly,
        x: CITY_GATE_X - 170,
        y: ly + (i >= 2 ? 70 : -70),
        maxHp: d.hp,
        shield: 0,
        atkTimer: 0,
        skillCd: 2 + i,
        defCd: 3 + i,
        ultCd: 10 + i * 2,
        retreating: false,
        berserkTimer: 0,
        stormTimer: 0,
        respawnTimer: 0,
        hitFlash: 0
      });
    });
    gameState.scoreboard = {};
    [heroId, ...allyIds].forEach((id) => {
      const d = HERO_DEFS[id];
      gameState.scoreboard[id] = { id, name: d.name, color: d.color, dmg: 0, kills: 0, bossKills: 0, isMain: id === heroId };
    });
    ui.scoreboardCard?.classList.remove("hidden");

    gameState.lord = { name: "👑 영주 드리마스", x: 255, y: GATE_Y, hp: Math.round(2200 * diff.hpMult), maxHp: Math.round(2200 * diff.hpMult), r: 22, atk: 34, range: 760, cd: 1.45, atkTimer: 0, hitFlash: 0 };
    gameState.castleStaff = [
      { name: "근위대장", role: "guard", x: 540, y: GATE_Y - 78, hp: 520, maxHp: 520, r: 13, atk: 20, range: 240, cd: 1.25, atkTimer: 0 },
      { name: "근위기사", role: "guard", x: 540, y: GATE_Y + 78, hp: 520, maxHp: 520, r: 13, atk: 20, range: 240, cd: 1.25, atkTimer: 0 },
      { name: "왕실 사제", role: "priest", x: HEAL_SANCTUARY.x - 16, y: HEAL_SANCTUARY.y - 10, hp: 420, maxHp: 420, r: 12, atk: 14, range: 400, cd: 1.4, atkTimer: 0 },
      { name: "궁정 마도사", role: "mage", x: MANA_WELL.x - 16, y: MANA_WELL.y + 10, hp: 400, maxHp: 400, r: 12, atk: 22, range: 640, cd: 1.35, atkTimer: 0 }
    ];

    const bDefs = {
      tower: { name: "에젠다르 망루", hp: 560, r: 24, atk: 13, range: 310, cd: 1.35 },
      barracks: { name: "왕국 병영", hp: 640, r: 28, atk: 16, range: 145, cd: 1.55 },
      archery: { name: "궁수 훈련소", hp: 520, r: 25, atk: 9, range: 270, cd: 1.5 },
      chapel: { name: "치유 성소", hp: 550, r: 26, atk: 14, range: 240, cd: 1.75 },
      market: { name: "자유 상단", hp: 500, r: 25, atk: 10, range: 240, cd: 1.7 }
    };
    const layout = [
      ["tower", 620, GATE_Y - 260], ["tower", 620, GATE_Y + 260],
      ["barracks", 520, GATE_Y - 380], ["archery", 520, GATE_Y + 380],
      ["market", 340, GATE_Y - 340], ["chapel", 340, GATE_Y + 340],
      ["tower", 820, GATE_Y - 190], ["tower", 820, GATE_Y + 190],
      ["barracks", 940, GATE_Y - 460], ["barracks", 940, GATE_Y + 460],
      ["chapel", 1060, GATE_Y - 260], ["chapel", 1060, GATE_Y + 260],
      ["market", 1180, GATE_Y - 680], ["market", 1180, GATE_Y + 680],
      ["tower", 1320, GATE_Y - 210], ["tower", 1320, GATE_Y + 210],
      ["archery", 1420, GATE_Y - 480], ["archery", 1420, GATE_Y + 480],
      ["barracks", 1560, GATE_Y - 820], ["barracks", 1560, GATE_Y + 820],
      ["market", 1680, GATE_Y - 340], ["market", 1680, GATE_Y + 340],
      ["chapel", 1820, GATE_Y - 560], ["archery", 1820, GATE_Y + 560],
      ["tower", 1980, GATE_Y - 220], ["tower", 1980, GATE_Y + 220],
      ["tower", 2220, GATE_Y - 310], ["tower", 2220, GATE_Y + 310],
      // North & South Gate Defense Towers & Barracks
      ["tower", 780, 1550 - 180], ["tower", 780, 1550 + 180], ["barracks", 1120, 1550 - 240],
      ["tower", 780, 7450 - 180], ["tower", 780, 7450 + 180], ["barracks", 1120, 7450 + 240]
    ];
    gameState.allyBuildings = layout.map(([kind, x, y]) => ({ kind, ...bDefs[kind], maxHp: bDefs[kind].hp, x, y, atkTimer: 0, hitFlash: 0, destroyed: false }));

    gameState.enemies = [
      { name: "베르나 선봉 초소", isBase: true, hp: Math.round(5500 * diff.hpMult), maxHp: Math.round(5500 * diff.hpMult), atk: 24, range: 260, r: 32, x: 8200, y: GATE_Y - 120, cd: 2.2, atkTimer: 0, hitFlash: 0 },
      { name: "베르나 장군 막사", isBase: true, hp: Math.round(24000 * diff.hpMult), maxHp: Math.round(24000 * diff.hpMult), atk: 68, range: 315, r: 36, x: 13800, y: GATE_Y + 220, cd: 1.9, atkTimer: 0, hitFlash: 0 },
      { name: "베르나 총사령부", isBase: true, hp: Math.round(260000 * diff.hpMult), maxHp: Math.round(260000 * diff.hpMult), atk: 240, range: 420, r: 50, x: 22600, y: GATE_Y, cd: 1.5, atkTimer: 0, hitFlash: 0 }
    ];
    const neutralCamps = [
      { name: "숲 늑대", x: 3800, y: 5600, hp: 320, atk: 18, speed: 118, r: 14, count: 3 },
      { name: "습지 두꺼비", x: 6400, y: 4600, hp: 380, atk: 20, speed: 92, r: 15, count: 3 },
      { name: "고대 돌골렘", x: 11200, y: GATE_Y, hp: 620, atk: 32, speed: 78, r: 18, count: 2 },
      { name: "그림자 곰", x: 15800, y: 5200, hp: 540, atk: 28, speed: 98, r: 16, count: 3 },
      { name: "황혼의 야수", x: 15800, y: 14800, hp: 580, atk: 30, speed: 110, r: 16, count: 3 }
    ];
    neutralCamps.forEach((c) => {
      for (let k = 0; k < c.count; k++) {
        const nx = c.x + (k - 1) * 55;
        const ny = c.y + (k % 2 === 0 ? -35 : 35);
        const nhp = Math.round(c.hp * diff.hpMult);
        gameState.enemies.push({
          name: c.name, isBoss: false, isBase: false, isNeutral: true, hostile: false,
          homeX: nx, homeY: ny, hp: nhp, maxHp: nhp, atk: Math.round(c.atk * diff.atkMult),
          range: 24, speed: c.speed, r: c.r, x: nx, y: ny, cd: 0.95, atkTimer: 0, hitFlash: 0
        });
      }
    });
    // 붉은 숲 코볼트 군락 (광활한 북동부 붉은 숲 본거지 — 공격 시 전쟁 발발 및 지속 병력 파견!)
    const colX = 9400, colY = 2600;
    const colHp = Math.round(5200 * diff.hpMult);
    gameState.enemies.push({
      name: "코볼트 군락 본거지", isBoss: false, isBase: true, isNeutral: true, isKoboldColony: true, hostile: false,
      hp: colHp, maxHp: colHp, atk: Math.round(30 * diff.atkMult), range: 265, r: 36, x: colX, y: colY, cd: 1.15, atkTimer: 0, hitFlash: 0
    });
    for (let k = 0; k < 10; k++) {
      const ang = (Math.PI * 2 * k) / 10;
      const kx = colX + Math.cos(ang) * 165;
      const ky = colY + Math.sin(ang) * 135;
      const isR = k >= 6;
      const khp = Math.round((isR ? 260 : 350) * diff.hpMult);
      gameState.enemies.push({
        name: isR ? "코볼트 주술사" : "코볼트 전사",
        isBoss: false, isBase: false, isNeutral: true, isKobold: true, hostile: false,
        isRanged: isR, laneIdx: 2, homeX: kx, homeY: ky,
        hp: khp, maxHp: khp, atk: Math.round((isR ? 20 : 22) * diff.atkMult),
        range: isR ? 210 : 24, speed: isR ? 96 : 112, r: 13, x: kx, y: ky, cd: 0.95, atkTimer: 0, hitFlash: 0
      });
    }
    // 숨겨진 숲속 수풀 — 숲의 마녀 레미 (초강력 중립 보스)
    const remiHp = Math.round(72000 * diff.hpMult);
    gameState.enemies.push({
      name: "숲의 마녀 레미", isBoss: true, isBase: false, isNeutral: true, isRemiBoss: true, hostile: false,
      enraged: false, laneIdx: 0, homeX: 19200, homeY: 1200,
      hp: remiHp, maxHp: remiHp, atk: Math.round(210 * diff.atkMult),
      range: 260, speed: 108, r: 26, x: 19200, y: 1200, cd: 0.85, atkTimer: 0, hitFlash: 0
    });

    // 1. 숲의 현자 아소르안 (중립 현자)
    const asoranHp = Math.round(48000 * diff.hpMult);
    gameState.enemies.push({
      name: "숲의 현자 아소르안", isBoss: true, isBase: false, isNeutral: true, isAsoran: true, hostile: false,
      enraged: false, laneIdx: 2, homeX: 9800, homeY: 14600,
      hp: asoranHp, maxHp: asoranHp, atk: Math.round(155 * diff.atkMult),
      range: 340, speed: 92, r: 26, x: 9800, y: 14600, cd: 1.0, atkTimer: 0, hitFlash: 0
    });

    // 2. 쐐기궁사 쟈카디 (우상단 구석 바랜 요새, 선공 시 공격)
    gameState.zakadiAwoke = false;
    const zakFortHp = Math.round(18000 * diff.hpMult);
    gameState.enemies.push({
      name: "쟈카디의 바랜 요새", isBoss: false, isBase: true, isNeutral: true, isZakadiFort: true, hostile: false,
      mobTint: 0x475569, hp: zakFortHp, maxHp: zakFortHp, atk: 0, range: 0, speed: 0, r: 44,
      x: 21800, y: 2100, cd: 1.0, atkTimer: 0, hitFlash: 0
    });
    const zakHp = Math.round(52000 * diff.hpMult);
    gameState.enemies.push({
      name: "쐐기궁사 쟈카디", isBoss: true, isBase: false, isNeutral: true, isZakadi: true, hostile: false,
      isRanged: true, mobTint: 0x64748b, enraged: false, laneIdx: 0, homeX: 21680, homeY: 2180,
      hp: zakHp, maxHp: zakHp, atk: Math.round(175 * diff.atkMult),
      range: 560, speed: 112, r: 24, x: 21680, y: 2180, cd: 0.9, atkTimer: 0, hitFlash: 0
    });

    // 3. 그림자 숲의 파수꾼 (그림자 숲 공격 시 숨어있다가 기습 출현)
    gameState.shadowForestAwoke = false;
    const sfTreeHp = Math.round(14000 * diff.hpMult);
    gameState.enemies.push({
      name: "그림자 숲 수호목", isBoss: false, isBase: true, isNeutral: true, isShadowForest: true, hostile: false,
      mobTint: 0x3b0764, hp: sfTreeHp, maxHp: sfTreeHp, atk: 0, range: 0, speed: 0, r: 40,
      x: 13400, y: 3400, cd: 1.0, atkTimer: 0, hitFlash: 0
    });
    for (let k = 0; k < 4; k++) {
      const ang = (Math.PI * 2 * k) / 4;
      const sfHp = Math.round(900 * diff.hpMult);
      gameState.enemies.push({
        name: "그림자 숲 정찰병", isBoss: false, isBase: false, isNeutral: true, isShadowForest: true, hostile: false,
        mobTint: 0x6b21a8, laneIdx: 0, homeX: 13400 + Math.cos(ang) * 140, homeY: 3400 + Math.sin(ang) * 140,
        hp: sfHp, maxHp: sfHp, atk: Math.round(32 * diff.atkMult),
        range: 34, speed: 120, r: 14, x: 13400 + Math.cos(ang) * 140, y: 3400 + Math.sin(ang) * 140, cd: 0.95, atkTimer: 0, hitFlash: 0
      });
    }
    const sgHp = Math.round(44000 * diff.hpMult);
    gameState.enemies.push({
      name: "그림자 숲의 파수꾼", isBoss: true, isBase: false, isNeutral: true, isShadowGuard: true, hostile: false,
      ambushRevealed: false, mobTint: 0x581c87, enraged: false, laneIdx: 0, homeX: 13520, homeY: 3440,
      hp: sgHp, maxHp: sgHp, atk: Math.round(160 * diff.atkMult),
      range: 220, speed: 138, r: 25, x: 13520, y: 3440, cd: 0.85, atkTimer: 0, hitFlash: 0
    });

    // Follow Hero smoothly
    if (sc) {
      gameState.hero.vis = sc.createEntityVisual(def.spriteKey, gameState.hero.x, gameState.hero.y, 1.12, null, 1);
      sc.cameras.main.startFollow(gameState.hero.vis.sprite, true, 0.14, 0.14);
      gameState.userZoom = 0.66;
      sc.cameras.main.setZoom(gameState.userZoom);
    }

    if (ui.heroPortraitHud) {
      const pk = `portrait_${heroId}`;
      ui.heroPortraitHud.onerror = () => { if (window.ESENDAR_ASSETS?.images?.[pk]) ui.heroPortraitHud.src = window.ESENDAR_ASSETS.images[pk]; };
      ui.heroPortraitHud.src = `assets/portraits/${pk}.png`;
      ui.heroPortraitHud.style.borderColor = def.color;
    }
    renderSkillButtons();
    ui.summonRow.classList.toggle("hidden", gameState.playableOnly);
    ui.kingAutoBox.classList.toggle("hidden", !gameState.playableOnly);
    ui.startOverlay.classList.add("hidden");
    ui.endOverlay.classList.add("hidden");
    startWave(0);
    window.AudioSys.startBgm();
    window.AudioSys.speakHero(heroId, "select");
  }

  let _ultCutinTimer = null;
  function showUltCutin(portId, heroName, skillName, color = "#fde047") {
    const el = document.getElementById("ultCutin");
    const img = document.getElementById("ultCutinImg");
    const hn = document.getElementById("ultCutinHero");
    const sn = document.getElementById("ultCutinSkill");
    if (!el || !img || !hn || !sn) return;
    const key = `portrait_${portId}`;
    img.onerror = () => {
      if (window.ESENDAR_ASSETS?.images?.[key]) img.src = window.ESENDAR_ASSETS.images[key];
    };
    img.src = `assets/portraits/${key}.png`;
    hn.textContent = heroName || "";
    sn.textContent = skillName || "";
    el.style.setProperty("--cutin-color", color);
    el.style.setProperty("--cutin-glow", `${color}99`);
    el.classList.remove("active");
    void el.offsetWidth;
    el.classList.add("active");
    if (_ultCutinTimer) clearTimeout(_ultCutinTimer);
    _ultCutinTimer = setTimeout(() => el.classList.remove("active"), 1550);
  }

  function fmtClock(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function endGame(won, reason) {
    gameState.running = false;
    ui.endTitle.textContent = won ? "승리! 에젠다르 수호 성공" : "패배...";
    ui.endTitle.style.color = won ? "#4ade80" : "#ef4444";
    ui.endDesc.textContent = `${reason} (처치: ${gameState.kills} · 웨이브: ${gameState.waveIdx + 1}/${WAVES.length} · 플레이 ${fmtClock(gameState.realPlayTime)} / 인게임 ${fmtClock(gameState.gamePlayTime)})`;
    ui.endOverlay.classList.remove("hidden");
  }

  function renderSkillButtons() {
    const h = gameState.hero;
    if (!h) return;
    ui.skillRow.innerHTML = "";
    if (h.passive) {
      const isBurning = h.id === "irpen" && h.venusTrialTimer > 0 && !h.transformed;
      const pName = isBurning ? "작열하는 검강" : h.passive.name;
      const pDesc = isBurning ? "15초간 평타에 전기 이펙트와 스플래시 피해가 적용됩니다." : h.passive.desc;
      const pBtn = document.createElement("div");
      pBtn.className = "action-btn";
      pBtn.style.overflow = "visible";
      pBtn.style.cursor = "default";
      pBtn.style.borderColor = isBurning ? "#fde047" : "rgba(148, 163, 184, 0.45)";
      pBtn.style.background = "linear-gradient(180deg, rgba(15, 23, 42, 0.92), rgba(2, 6, 23, 0.96))";
      pBtn.innerHTML = `<span class="key" style="color:${isBurning ? "#fde047" : "#93c5fd"};border-color:rgba(148,163,184,0.35);">[P]</span><span class="name" style="color:${isBurning ? "#fef08a" : "#e2e8f0"};">${pName}</span><span class="cost" style="color:#94a3b8;">패시브</span><div class="skill-tooltip"><div class="st-title"><span>[P] ${pName}</span><span class="st-tag">패시브</span></div><div class="st-desc">${pDesc}</div><div class="st-meta">상시 적용</div></div>`;
      ui.skillRow.appendChild(pBtn);
    }
    h.skills.forEach((sk, idx) => {
      const btn = document.createElement("button");
      btn.className = "action-btn";
      btn.style.overflow = "visible";
      const dispName = (h.id === "irpen" && h.transformed) ? sk.name : (window.ESENDAR_I18N?.tSkill(h.id, idx, sk.name) || sk.name);
      btn.innerHTML = `<span class="key">[${sk.key}]</span><span class="name">${dispName}</span><span class="cost">${sk.cost > 0 ? sk.cost + " MP" : "무료"}</span><span class="cd-mask" id="cdMask${idx}"></span><div class="skill-tooltip"><div class="st-title"><span>[${sk.key}] ${dispName}</span><span class="st-tag">${sk.tag || "스킬"}</span></div><div class="st-desc">${sk.desc}</div><div class="st-meta">쿨타임 ${sk.cd}초 · 소모 ${sk.cost > 0 ? sk.cost + " MP" : "없음"}</div></div>`;
      btn.addEventListener("click", () => castSkill(idx));
      ui.skillRow.appendChild(btn);
    });
  }

  function syncHud() {
    if (!gameState.running || !gameState.hero) return;
    const h = gameState.hero;
    if (gameState.gates && gameState.gates.length === 3) {
      const [gn, gc, gs] = gameState.gates;
      ui.gateHpText.textContent = `북 ${Math.ceil(gn.hp)} · 정 ${Math.ceil(gc.hp)} · 남 ${Math.ceil(gs.hp)}`;
      if (ui.gateNorthFill) ui.gateNorthFill.style.width = `${(gn.hp / gn.maxHp) * 100}%`;
      if (ui.gateCenterFill) ui.gateCenterFill.style.width = `${(gc.hp / gc.maxHp) * 100}%`;
      if (ui.gateSouthFill) ui.gateSouthFill.style.width = `${(gs.hp / gs.maxHp) * 100}%`;
    }
    if (gameState.lord) {
      ui.lordHpText.textContent = `${Math.max(0, Math.ceil(gameState.lord.hp))} / ${gameState.lord.maxHp}`;
      ui.lordHpFill.style.width = `${Math.max(0, (gameState.lord.hp / gameState.lord.maxHp) * 100)}%`;
    }
    const intactCnt = gameState.allyBuildings.filter((b) => !b.destroyed).length;
    ui.lordEconText.innerHTML = `<span>군자금 ${Math.floor(gameState.lordGold)}G · 병종 Lv.${gameState.allyTier}</span><span>건물 ${intactCnt}/${gameState.allyBuildings.length}</span>`;
    ui.goldText.textContent = `💰 ${gameState.gold}`;
    ui.killsText.textContent = `💀 ${gameState.kills}`;
    ui.waveTitle.textContent = `[${DIFFICULTIES[gameState.difficulty].label}] ${WAVES[gameState.waveIdx].title}`;
    const mobRem = gameState.enemies.filter((e) => !e.isBase).length + gameState.waveRemainingToSpawn;
    const wCur = WAVES[gameState.waveIdx];
    const bossAt = wCur.isPrologue ? 50 : 110;
    const waveDur = wCur.isPrologue ? 120 : 180;
    const nextTag = (wCur.boss && !gameState.bossSpawned)
      ? `👑 ${Math.max(0, Math.ceil(bossAt - gameState.waveTimer))}s`
      : (gameState.waveIdx < WAVES.length - 1 ? `🌊 ${Math.max(0, Math.ceil(waveDur - gameState.waveTimer))}s` : "🔥 FINAL");
    ui.waveSub.textContent = `👾 ${mobRem} · ${nextTag} · ⏱ ${fmtClock(gameState.realPlayTime)} | ⚡ ${fmtClock(gameState.gamePlayTime)}`;
    ui.heroNameHud.textContent = h.respawnTimer > 0 ? `${h.name} (부활 ${Math.ceil(h.respawnTimer)}s)` : `${h.name} (Lv.${h.level})`;
    if (ui.heroPortraitHud) {
      const targetPortKey = h.transformed ? "portrait_venus" : `portrait_${h.id}`;
      if (ui.heroPortraitHud.dataset.curKey !== targetPortKey) {
        ui.heroPortraitHud.dataset.curKey = targetPortKey;
        ui.heroPortraitHud.onerror = () => {
          if (window.ESENDAR_ASSETS?.images?.[targetPortKey]) ui.heroPortraitHud.src = window.ESENDAR_ASSETS.images[targetPortKey];
        };
        ui.heroPortraitHud.src = `assets/portraits/${targetPortKey}.png`;
      }
      const awakened = Boolean(h.transformed || h.arbiterTimer > 0);
      ui.heroPortraitHud.style.borderColor = awakened ? "#fde047" : h.color;
      ui.heroPortraitHud.style.boxShadow = awakened ? "0 0 16px rgba(253, 224, 71, 0.75)" : "0 4px 12px rgba(0, 0, 0, 0.6)";
    }
    ui.heroHpText.textContent = `${Math.ceil(h.hp)} / ${h.maxHp}`;
    ui.heroHpFill.style.width = `${(h.hp / h.maxHp) * 100}%`;
    const shWrap = document.getElementById("heroShieldWrap");
    if (shWrap) {
      const maxSh = (h.maxShield && h.maxShield > 0) ? h.maxShield : ((h.shield || 0) > 0 ? h.maxHp : 0);
      if (maxSh > 0 && (h.shield || 0) > maxSh) h.shield = maxSh;
      if (maxSh > 0) {
        shWrap.classList.remove("hidden");
        const shTxt = document.getElementById("heroShieldText");
        const shFill = document.getElementById("heroShieldFill");
        if (shTxt) shTxt.textContent = `${Math.ceil(h.shield || 0)} / ${maxSh}`;
        if (shFill) shFill.style.width = `${Math.min(100, ((h.shield || 0) / Math.max(1, maxSh)) * 100)}%`;
      } else {
        shWrap.classList.add("hidden");
      }
    }
    ui.heroMpText.textContent = `${Math.floor(h.mp)} / ${h.maxMp}`;
    ui.heroMpFill.style.width = `${(h.mp / h.maxMp) * 100}%`;
    const expPct = Math.min(100, Math.round((h.exp / Math.max(1, h.nextExp)) * 100));
    ui.heroExpFill.style.width = `${expPct}%`;
    if (ui.heroExpText) ui.heroExpText.textContent = `${h.exp} / ${h.nextExp} (${expPct}%)`;
    const curUnlockStage = getHeroSkillUnlockStage(h);
    if (h._lastUnlockStage !== undefined && curUnlockStage > h._lastUnlockStage && h.id !== "raden" && !gameState.isSandbox) {
      const stageLabels = { 2: "✨ [W] 스킬 해방!", 3: "✨ [E] 스킬 해방!", 4: "🏆 첫 보스 격파! 궁극기 [R] 해방!" };
      if (stageLabels[curUnlockStage]) {
        window.AudioSys.play("levelup");
        gameState.scene?.spawnFloatText(h.x, h.y - 36, stageLabels[curUnlockStage], "#fde047", true);
        showStory(stageLabels[curUnlockStage]);
      }
    }
    h._lastUnlockStage = curUnlockStage;
    const isPrologue = curUnlockStage === 0;
    h.skills.forEach((sk, idx) => {
      const m = document.getElementById(`cdMask${idx}`);
      if (!m) return;
      const btn = m.parentElement;
      const rem = h.cds[idx] || 0;
      const isStageLocked = (idx + 1) > curUnlockStage;
      const onCd = isStageLocked || rem > 0.05;
      const effCost = (h.id === "erna" && idx === 0 && h.ernaECombo > 0 && h.ernaEComboTimer > 0) ? 35 : sk.cost;
      const noMana = !onCd && h.mp < effCost;
      if (btn) {
        btn.classList.toggle("on-cd", onCd);
        btn.classList.toggle("no-mana", noMana);
        btn.classList.toggle("aiming", gameState.aimSkillIdx === idx);
        const isUlt = idx === 3;
        btn.classList.toggle("ult-btn", isUlt);
        if (isUlt) {
          const ultActive = (h.id === "irpen" && (h.transformed || h.venusTrialTimer > 0)) ||
            (h.id === "erna" && h.arbiterTimer > 0) ||
            (h.id === "kaizan" && h.lifestealTimer > 0) ||
            (h.id === "felix" && Boolean(h.felixRainState)) ||
            (h.id === "rellin" && Boolean(gameState.despairZone));
          const ernaBlocked = h.id === "erna" && h.arbiterTimer <= 0 && !isErnaDescentReady(h);
          const irpenBlocked = h.id === "irpen" && !h.transformed && h.venusTrialTimer <= 0 && h.hp >= h.maxHp * 0.10;
          const ultReady = !onCd && !noMana && !isPrologue && !ultActive && !ernaBlocked && !irpenBlocked;
          const ultSoon = onCd && !isPrologue && rem <= 5.0;
          btn.classList.toggle("ult-active", ultActive);
          btn.classList.toggle("ult-ready", ultReady);
          btn.classList.toggle("ult-soon", ultSoon);
        } else {
          const isVenusActive = h.id === "irpen" && h.transformed && h.venusActiveIdx === idx;
          const isErnaScoutActive = h.id === "erna" && idx === 0 && Boolean(h.ernaScoutOn) && !(h.ernaECombo > 0 && h.ernaEComboTimer > 0);
          const isErnaStarDustReady = h.id === "erna" && idx === 0 && h.ernaECombo > 0 && h.ernaEComboTimer > 0 && h.mp >= 35;
          const isErnaBowReady = h.id === "erna" && idx === 2 && h.ernaECombo === 2 && h.ernaEComboTimer > 0 && h.mp >= 35;
          btn.classList.toggle("ult-ready", isVenusActive || isErnaStarDustReady || isErnaBowReady);
          btn.classList.toggle("ult-active", isErnaScoutActive);
          btn.classList.remove("ult-soon");
        }
        const nameEl = btn.querySelector(".name");
        if (nameEl) {
          let dynName = sk.name;
          if (h.id === "irpen" && h.transformed) {
            if (idx < 3) dynName = "";
            else if (idx === 3) dynName = "開陽";
          }
          else if (h.id === "siyan" && idx === 2) dynName = h.eCombo === 0 ? "사슬낫 썰기" : (h.eCombo === 1 ? "사슬 교차" : "사슬 난무");
          else if (h.id === "siyan" && idx === 0) dynName = h.qCombo === 2 ? "바람의 칼날" : (h.qCombo === 5 ? "난도질 폭풍" : "비수 투척");
          else if (h.id === "erna" && idx === 0) dynName = (h.ernaECombo > 0 && h.ernaEComboTimer > 0) ? "스타-더스트" : (h.ernaScoutOn ? "별의 광채 (ON)" : "별의 광채 (OFF)");
          else if (h.id === "erna" && idx === 2) dynName = h.ernaECombo === 2 ? "별빛 활시위" : (h.ernaECombo === 1 ? "별의 인도 (2/3)" : "별의 인도");
          const costEl = btn.querySelector(".cost");
          if (costEl && h.id === "erna" && idx === 0) {
            const cTxt = (h.ernaECombo > 0 && h.ernaEComboTimer > 0) ? "35 MP" : "무료";
            if (costEl.textContent !== cTxt) costEl.textContent = cTxt;
          }
          else if (h.id === "morgath" && idx === 1) dynName = h.wCombo === 1 ? "피의 바다" : "피의 주술";
          else if (h.id === "irpen" && !h.transformed && idx === 0) dynName = h.painBladeTimer > 0 ? (h.qCombo === 1 ? "증오의 연격" : "증오의 검격") : (h.qCombo === 1 ? "연속 베기" : "검격");
          else if (h.id === "irpen" && !h.transformed && idx === 3 && h.venusTrialTimer > 0) dynName = "금빛 수호";
          else if (h.id === "katana" && idx === 3) dynName = h.katanaExecuteReady ? "숨통 끊기" : (h.stealthTimer > 0 ? "은신 해제" : (h.katanaMissionReady ? "은신 잠행" : "꿰뚫는 화살"));
          else if (h.id === "malek" && idx === 0) dynName = (h.wCombo === 2 && h.wComboTimer > 0) ? "무자비한 함성" : (h.qCombo === 1 ? "둠 스매시" : "파워 스매시");
          else if (h.id === "malek" && idx === 1) dynName = h.wCombo === 1 ? "수호의 함성" : "의지의 방패";
          else if (h.id === "malek" && idx === 2) dynName = h.eCombo === 1 ? "가고일 크래셔" : "울프 크래셔";
          if (nameEl.textContent !== dynName) nameEl.textContent = dynName;
        }
      }
      const isVenusLocked = h.id === "irpen" && h.transformed && idx < 3 && h.venusActiveIdx !== undefined && h.venusActiveIdx !== null && idx !== h.venusActiveIdx;
      const isErnaCondLocked = h.id === "erna" && idx === 3 && !onCd && h.arbiterTimer <= 0 && !isErnaDescentReady(h);
      const isIrpenCondLocked = h.id === "irpen" && idx === 3 && !onCd && !h.transformed && h.venusTrialTimer <= 0 && h.hp >= h.maxHp * 0.10;
      if (isStageLocked || isVenusLocked || isErnaCondLocked || isIrpenCondLocked) {
        if (btn) btn.classList.add("on-cd");
        m.classList.add("active");
        m.style.background = (isErnaCondLocked || isIrpenCondLocked) ? "rgba(15, 23, 42, 0.72)" : "rgba(15, 23, 42, 0.85)";
        m.textContent = isStageLocked ? "🔒" : "";
      } else if (onCd) {
        const deg = Math.min(360, Math.max(0, (rem / Math.max(0.1, sk.cd)) * 360));
        m.classList.add("active");
        m.style.background = `conic-gradient(rgba(15, 23, 42, 0.88) ${deg}deg, rgba(148, 163, 184, 0.16) ${deg}deg)`;
        m.textContent = rem >= 1 ? Math.ceil(rem) : rem.toFixed(1);
      } else {
        m.classList.remove("active");
        m.style.background = "none";
        m.textContent = "";
      }
    });
    const ultBar = document.getElementById("ultStatusBar");
    if (ultBar) {
      const pills = [];
      if (h.venusTrialTimer > 0 && !h.transformed) {
        pills.push({ label: `⚡ 금성 시련 (${h.venusTrialKills || 0}/15킬)`, right: `${h.venusTrialTimer.toFixed(1)}s`, pct: (h.venusTrialTimer / 15) * 100, color: "#fde047", blink: h.venusTrialTimer <= 3.5 });
      }
      if (h.id === "irpen" && !h.transformed && (h.painBladeTimer > 0 || h.revengeTimer > 0)) {
        const pt = Math.max(h.painBladeTimer || 0, h.revengeTimer || 0);
        pills.push({ label: "⚔️ 고통의 검격 · 복수귀", right: `${pt.toFixed(1)}s`, pct: (pt / 10) * 100, color: "#c084fc", blink: pt <= 2.5 });
      }
      const vkc = document.getElementById("venusKillCounter");
      if (vkc) {
        if (h.venusTrialTimer > 0 && !h.transformed) {
          vkc.classList.remove("hidden");
          if (vkc.textContent !== String(h.venusTrialKills || 0)) vkc.textContent = String(h.venusTrialKills || 0);
        } else {
          vkc.classList.add("hidden");
        }
      }
      if (h.transformed && h.transformedTimer > 0) {
        pills.push({ label: "✨ 금성 강림", right: `${h.transformedTimer.toFixed(1)}s`, pct: (h.transformedTimer / 18) * 100, color: "#fde047", blink: h.transformedTimer <= 3.5 });
      }
      if (h.goldShieldTimer > 0) {
        pills.push({ label: "🛡️ 금빛 수호", right: `${h.goldShieldTimer.toFixed(1)}s`, pct: (h.goldShieldTimer / 5) * 100, color: "#facc15", blink: h.goldShieldTimer <= 1.5 });
      }
      if (h.gaeyangBuff) {
        pills.push({ label: "⚡ 개양 (천부인 3배)", right: "대기중", pct: 100, color: "#4ade80", blink: false });
      }
      if (h.arbiterTimer > 0) {
        pills.push({ label: "🌟 아비터 강림 (무한·자동)", right: `${h.arbiterTimer.toFixed(1)}s`, pct: (h.arbiterTimer / 12) * 100, color: "#fde047", blink: h.arbiterTimer <= 3.5 });
      }
      if (h.deerBuffTimer > 0) {
        pills.push({ label: "🦌 흰사슴 착란 (스킬 강화)", right: `${h.deerBuffTimer.toFixed(1)}s`, pct: (h.deerBuffTimer / 30) * 100, color: "#e0f2fe", blink: h.deerBuffTimer <= 4.0 });
      }
      if (h.id === "erna" && h.ernaScoutOn) {
        pills.push({ label: "✨ 별의 광채 ON (마나재생 정지)", right: `${Math.max(0, h.ernaScoutTimer || 0).toFixed(1)}s`, pct: ((3 - Math.max(0, h.ernaScoutTimer || 0)) / 3) * 100, color: "#fde047", blink: false });
      }
      if (h.id === "erna" && h.ernaECombo > 0 && h.ernaEComboTimer > 0) {
        pills.push({ label: `🌬️ 별의 인도 (${h.ernaECombo}/3) · Q:스타-더스트`, right: `${h.ernaEComboTimer.toFixed(1)}s`, pct: (h.ernaEComboTimer / 9) * 100, color: "#7dd3fc", blink: h.ernaEComboTimer <= 1.8 });
      }
      if (h.id === "katana" && h.stealthTimer > 0) {
        pills.push({ label: "👤 은신 잠행 (R: 해제)", right: `${h.stealthTimer.toFixed(1)}s`, pct: (h.stealthTimer / 15) * 100, color: "#5eead4", blink: h.stealthTimer <= 3.0 });
      } else if (h.id === "katana" && h.katanaExecuteReady) {
        pills.push({ label: "🚀 [R] 숨통 끊기 개방!", right: `${(h.katanaExecuteTimer || 0).toFixed(1)}s`, pct: ((h.katanaExecuteTimer || 0) / 12) * 100, color: "#2dd4bf", blink: true });
      } else if (h.id === "katana" && h.katanaMissionReady) {
        pills.push({ label: "🎯 사명 부여 ([R] 은신 잠행)", right: "READY", pct: 100, color: "#2dd4bf", blink: true });
      }
      if (h.id === "kaizan" && h.lifestealTimer > 0) {
        pills.push({ label: "🔥 사무치는 광기", right: `${h.lifestealTimer.toFixed(1)}s`, pct: (h.lifestealTimer / 7) * 100, color: "#ef4444", blink: h.lifestealTimer <= 2.0 });
      }
      if (h.id === "felix" && h.felixRainState) {
        const rr = Math.max(0, h.felixRainState.rem || 0);
        pills.push({ label: "🌧️ 아스트랄 레인", right: `${rr.toFixed(1)}s`, pct: (rr / 3.5) * 100, color: "#38bdf8", blink: rr <= 1.2 });
      }
      if (h.id === "rellin" && gameState.despairZone) {
        const dz = gameState.despairZone;
        pills.push({ label: `🟣 절망의 군단`, right: `${dz.rem.toFixed(1)}s`, pct: (dz.rem / 30) * 100, color: "#c084fc", blink: dz.rem <= 4.0 });
        pills.push({ label: `[1/Z] R1 광분화 (오른팔)`, right: h.r1Hold ? "유지중" : "HOLD", pct: h.r1Hold ? 100 : 0, color: "#ef4444", blink: false });
        pills.push({ label: `[2/X] R2 전염병 (왼팔)`, right: h.r2Hold ? "유지중" : "HOLD", pct: h.r2Hold ? 100 : 0, color: "#22c55e", blink: false });
        if (h.twilightWalk) {
          pills.push({ label: `🌑 황혼 걷기 (1+2+R)`, right: "불사·해방", pct: 100, color: "#a5b4fc", blink: true });
        }
      }
      if (h.id === "rellin" && h.manaRegenBlockTimer > 0) {
        pills.push({ label: "⛔ 마나 재생 불가", right: `${Math.ceil(h.manaRegenBlockTimer)}s`, pct: (h.manaRegenBlockTimer / 60) * 100, color: "#94a3b8", blink: false, isCd: true });
      }
      const rSk = h.skills[3];
      const rCd = h.cds[3] || 0;
      if (!isPrologue && rSk && rCd > 0.1) {
        const rPct = Math.max(0, Math.min(100, ((rSk.cd - rCd) / Math.max(1, rSk.cd)) * 100));
        const soon = rCd <= 5.0;
        pills.push({
          label: soon ? `⚡ [R] ${rSk.name} 곧 준비!` : `⏳ [R] ${rSk.name}`,
          right: rCd >= 10 ? `${Math.ceil(rCd)}s` : `${rCd.toFixed(1)}s`,
          pct: rPct,
          color: soon ? "#fde047" : "#94a3b8",
          blink: soon,
          isCd: !soon
        });
      } else if (!isPrologue && h.id === "erna" && h.arbiterTimer <= 0 && rCd <= 0.1 && isErnaDescentReady(h)) {
        pills.push({ label: "🌟 [R] 강림 가능! (연타!)", right: "READY", pct: 100, color: "#fde047", blink: true });
      }
      if (pills.length > 0) {
        ultBar.classList.remove("hidden");
        ultBar.innerHTML = pills.map((p) => `<div class="ult-pill${p.isCd ? " cd-pill" : ""}${p.blink ? " expiring" : ""}"><div class="ult-pill-head"><span style="color:${p.color};">${p.label}</span><span>${p.right}</span></div><div class="ult-pill-track"><div class="ult-pill-fill" style="width:${Math.max(0, Math.min(100, p.pct))}%;background:${p.color};"></div></div></div>`).join("");
      } else {
        ultBar.classList.add("hidden");
        ultBar.innerHTML = "";
      }
    }
    if (ui.academyCostText) {
      const hasAce = gameState.aiHeroes?.some((a) => a.isAcademyAce);
      ui.academyCostText.textContent = hasAce ? "참전중" : (gameState.academyCd > 0 ? `${Math.ceil(gameState.academyCd)}s` : "250 G");
    }
    const bosses = gameState.enemies.filter((e) => e.isBoss && (!e.isNeutral || e.hostile));
    const engaged = getEngagedBoss();
    const boss = engaged || bosses[0];
    if (boss) {
      ui.bossBar.classList.remove("hidden");
      const extraTxt = bosses.length > 1 ? ` · 외 ${bosses.length - 1}기` : "";
      ui.bossBarTitle.textContent = `${engaged ? "⚔️ [교전] " : ""}👑 ${boss.name} (${Math.ceil(boss.hp)} / ${boss.maxHp})${extraTxt}`;
      ui.bossBarFill.style.width = `${Math.max(0, (boss.hp / boss.maxHp) * 100)}%`;
    } else {
      ui.bossBar.classList.add("hidden");
    }
    const tiCard = document.getElementById("targetInfoCard");
    if (tiCard) {
      const iu = gameState.inspectUnit;
      if (iu && iu.hp > 0 && gameState.enemies.includes(iu)) {
        tiCard.classList.remove("hidden");
        const tag = iu.isBoss ? "보스" : (iu.isSiege ? "공성병기" : (iu.isBase ? "거점" : (iu.isNeutral && !iu.hostile ? "중립" : (iu.isElite ? "정예" : "일반 몹"))));
        const tiName = document.getElementById("tiName");
        const tiTag = document.getElementById("tiTag");
        const tiHpFill = document.getElementById("tiHpFill");
        const tiHpText = document.getElementById("tiHpText");
        const tiStats = document.getElementById("tiStats");
        if (tiName) tiName.textContent = iu.name || (iu.isRanged ? "원거리 병사" : "근접 병사");
        if (tiTag) tiTag.textContent = tag;
        if (tiHpFill) tiHpFill.style.width = `${Math.max(0, Math.min(100, (iu.hp / Math.max(1, iu.maxHp)) * 100))}%`;
        if (tiHpText) tiHpText.textContent = `${Math.ceil(iu.hp)} / ${iu.maxHp}`;
        if (tiStats) tiStats.textContent = `⚔️${iu.atk || 0} · 🥾${Math.round(iu.speed || 0)} · 🎯${iu.range || 0}`;
      } else {
        gameState.inspectUnit = null;
        tiCard.classList.add("hidden");
      }
    }
    if (ui.scoreboardBody && ui.scoreboardCard && !ui.scoreboardCard.classList.contains("hidden")) {
      const rows = Object.values(gameState.scoreboard).sort((a, b) => b.dmg - a.dmg);
      const maxDmg = Math.max(1, rows[0]?.dmg || 1);
      ui.scoreboardBody.innerHTML = rows.map((r) => {
        const dmgTxt = r.dmg >= 10000 ? `${(r.dmg / 1000).toFixed(1)}k` : r.dmg.toLocaleString();
        const pct = Math.round((r.dmg / maxDmg) * 100);
        return `<div class="sb-row"><div class="sb-head"><span style="color:${r.color};font-weight:700;">${r.isMain ? "★ " : ""}${r.name}</span><span style="color:#e2e8f0;">${dmgTxt} <span style="color:#94a3b8;">(${r.kills}킬${r.bossKills ? ` · 👑${r.bossKills}` : ""})</span></span></div><div class="sb-bar"><div class="sb-fill" style="width:${pct}%;background:${r.color};"></div></div></div>`;
      }).join("");
    }
  }

  // Input & UI Bindings
  document.addEventListener("contextmenu", (e) => e.preventDefault());
  document.addEventListener("selectstart", (e) => e.preventDefault());
  window.addEventListener("keydown", (e) => {
    gameState.keys[e.code] = true;
    if (!gameState.running) return;
    if (e.code === "KeyQ") castSkill(0);
    if (e.code === "KeyW") castSkill(1);
    if (e.code === "KeyE") castSkill(2);
    if (e.code === "KeyR") castSkill(3);
    if (e.code === "Escape") {
      gameState.aimSkillIdx = null;
      ui.shopCard?.classList.add("hidden");
    }
    if (e.code === "Tab") { e.preventDefault(); ui.scoreboardCard?.classList.toggle("hidden"); }
    if (e.code === "KeyB") { ui.shopCard?.classList.toggle("hidden"); }
    if (e.code === "KeyH") { requestRecall(); }
    if (e.code === "F8") { e.preventDefault(); devQuickSave(); }
    if (e.code === "F9") { e.preventDefault(); devQuickLoad(); }
    if (e.code === "F10") { e.preventDefault(); document.getElementById("sandboxCard")?.classList.toggle("hidden"); }
    if (e.code === "KeyC") { snapCameraToHero(); }
    if (e.code === "Space") { e.preventDefault(); snapCameraToHero(); performDash(); }
    if (!gameState.playableOnly) {
      if (e.code === "Digit1" && gameState.gold >= 30) { gameState.gold -= 30; spawnAllyUnit("infantry"); window.AudioSys.play("summon"); }
      if (e.code === "Digit2" && gameState.gold >= 40) { gameState.gold -= 40; spawnAllyUnit("archer"); window.AudioSys.play("summon"); }
      if (e.code === "Digit3" && gameState.gold >= 70) { gameState.gold -= 70; spawnAllyUnit("cavalry"); window.AudioSys.play("summon"); }
      if (e.code === "Digit4" && gameState.gold >= 60) { gameState.gold -= 60; spawnAllyUnit("priest"); window.AudioSys.play("summon"); }
      if (e.code === "KeyF" && gameState.gold >= 50) {
        const lg = [...gameState.gates].sort((a, b) => a.hp - b.hp)[0];
        if (lg && lg.hp < lg.maxHp) {
          gameState.gold -= 50; lg.hp = Math.min(lg.maxHp, lg.hp + 240); window.AudioSys.play("repair");
        }
      }
    }
  });
  window.addEventListener("keyup", (e) => { gameState.keys[e.code] = false; });

  const gameShell = document.querySelector(".game-shell");
  function applyWideLayout() {
    if (!gameShell) return;
    gameShell.classList.toggle("wide-mode", gameState.wideView);
    ui.btnWideView.textContent = gameState.wideView ? "🗗" : "⛶";
    if (gameState.wideView) {
      if (!document.fullscreenElement && gameShell.requestFullscreen) {
        gameShell.requestFullscreen().catch(() => {});
      }
    } else if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    if (window.phaserGame) {
      window.phaserGame.scale.refresh();
    }
    if (gameState.scene) {
      gameState.scene.cameras.main.setZoom(typeof gameState.userZoom === "number" ? gameState.userZoom : 0.66);
    }
  }
  function requestRecall() {
    if (!gameState.running || !gameState.hero || gameState.hero.respawnTimer > 0) return;
    const h = gameState.hero;
    if (gameState.recallState) return;
    const mage = gameState.castleStaff.find((st) => st.role === "mage");
    if (!mage || mage.hp <= 0) {
      gameState.scene?.spawnFloatText(h.x, h.y - 28, "궁정 마도사 부재!", "#f87171");
      return;
    }
    if (h.recallCd > 0) {
      gameState.scene?.spawnFloatText(h.x, h.y - 28, `귀환 쿨타임 ${Math.ceil(h.recallCd)}s`, "#94a3b8");
      return;
    }
    gameState.recallState = { t: 0, duration: 3.0, startX: h.x, startY: h.y };
    window.AudioSys.play("magic");
    window.AudioSys.speakHero(h.id, "recall");
    gameState.scene?.spawnRingVfx(mage.x, mage.y, 90, 0xa855f7, 420, false);
    gameState.scene?.spawnFloatText(h.x, h.y - 32, "🌀 원격 차원이동 (3초 대기)", "#e9d5ff", true);
    showStory("🔮 궁정 마도사 : 원격 차원이동 마법을 영창합니다. 3초간 자리를 지키십시오!");
  }
  ui.btnRecall?.addEventListener("click", requestRecall);
  ui.btnScoreboard?.addEventListener("click", () => {
    ui.scoreboardCard?.classList.toggle("hidden");
  });
  ui.btnShop?.addEventListener("click", () => {
    ui.shopCard?.classList.toggle("hidden");
  });
  document.querySelectorAll("[data-shop]").forEach((btn) => btn.addEventListener("click", () => {
    if (!gameState.running || !gameState.hero) return;
    const h = gameState.hero;
    const kind = btn.dataset.shop;
    if (kind === "basic") {
      const lv = h.basicAtkLv || 0;
      if (lv >= 5) return;
      const cost = 130 + lv * 50;
      if (gameState.gold < cost) { gameState.scene?.spawnFloatText(h.x, h.y - 28, "골드 부족!", "#fbbf24"); return; }
      gameState.gold -= cost;
      h.basicAtkLv = lv + 1;
      window.AudioSys.play("levelup");
      gameState.scene?.spawnFloatText(h.x, h.y - 28, `⚔️ 평타 연마 ${h.basicAtkLv}/5 (평타 +12%)`, "#fde047");
      const t = document.getElementById("shopBasicText"), c = document.getElementById("shopBasicCost");
      if (t) t.textContent = h.basicAtkLv >= 5 ? "⚔️ 평타 연마 MAX (5/5)" : `⚔️ 평타 연마 ${h.basicAtkLv}/5 (평타 +12%)`;
      if (c) c.textContent = h.basicAtkLv >= 5 ? "완료" : `${130 + h.basicAtkLv * 50} G`;
    } else if (kind === "skill") {
      const lv = h.skillAtkLv || 0;
      if (lv >= 5) return;
      const cost = 150 + lv * 60;
      if (gameState.gold < cost) { gameState.scene?.spawnFloatText(h.x, h.y - 28, "골드 부족!", "#fbbf24"); return; }
      gameState.gold -= cost;
      h.skillAtkLv = lv + 1;
      window.AudioSys.play("levelup");
      gameState.scene?.spawnFloatText(h.x, h.y - 28, `✨ 스킬 각인 ${h.skillAtkLv}/5 (스킬 +12%)`, "#c084fc");
      const t = document.getElementById("shopSkillText"), c = document.getElementById("shopSkillCost");
      if (t) t.textContent = h.skillAtkLv >= 5 ? "✨ 스킬 각인 MAX (5/5)" : `✨ 스킬 각인 ${h.skillAtkLv}/5 (스킬 +12%)`;
      if (c) c.textContent = h.skillAtkLv >= 5 ? "완료" : `${150 + h.skillAtkLv * 60} G`;
    } else if (kind === "mreg") {
      const lv = h.manaLv || 0;
      if (lv >= 3) return;
      const cost = 130 + lv * 55;
      if (gameState.gold < cost) { gameState.scene?.spawnFloatText(h.x, h.y - 28, "골드 부족!", "#fbbf24"); return; }
      gameState.gold -= cost;
      h.manaLv = lv + 1;
      window.AudioSys.play("heal");
      gameState.scene?.spawnFloatText(h.x, h.y - 28, `🔮 마력 각인 ${h.manaLv}/3 (MP젠 +0.6/s)`, "#7dd3fc");
      const t = document.getElementById("shopManaText"), c = document.getElementById("shopManaCost");
      if (t) t.textContent = h.manaLv >= 3 ? "🔮 마력 각인 MAX (3/3)" : `🔮 마력 각인 ${h.manaLv}/3 (MP젠 +0.6/s)`;
      if (c) c.textContent = h.manaLv >= 3 ? "완료" : `${130 + h.manaLv * 55} G`;
    } else if (kind === "armor") {
      if (h.hasAegisArmor) return;
      if (gameState.gold < 320) { gameState.scene?.spawnFloatText(h.x, h.y - 28, "골드 부족!", "#fbbf24"); return; }
      gameState.gold -= 320;
      h.hasAegisArmor = true;
      h.aegisTimer = 0;
      window.AudioSys.play("repair");
      const t = document.getElementById("shopArmorText"), c = document.getElementById("shopArmorCost");
      if (t) t.textContent = "🛡️ 수호의 성갑 (보유중)";
      if (c) c.textContent = "장착";
    } else if (kind === "dagger") {
      if (h.hasWindDagger) return;
      if (gameState.gold < 300) { gameState.scene?.spawnFloatText(h.x, h.y - 28, "골드 부족!", "#fbbf24"); return; }
      gameState.gold -= 300;
      h.hasWindDagger = true;
      h.speed += 12;
      h.atkCd = Number((h.atkCd * 0.92).toFixed(3));
      window.AudioSys.play("levelup");
      gameState.scene?.spawnFloatText(h.x, h.y - 28, "🗡️ 바람의 단검 장착!", "#fde047");
      const t = document.getElementById("shopDaggerText"), c = document.getElementById("shopDaggerCost");
      if (t) t.textContent = "🗡️ 바람의 단검 (보유중)";
      if (c) c.textContent = "장착";
    } else if (kind === "elixir") {
      if (gameState.gold < 90) { gameState.scene?.spawnFloatText(h.x, h.y - 28, "골드 부족!", "#fbbf24"); return; }
      gameState.gold -= 90;
      h.hp = Math.min(h.maxHp, h.hp + Math.round(h.maxHp * 0.5));
      h.mp = Math.min(h.maxMp, h.mp + Math.round(h.maxMp * 0.5));
      window.AudioSys.play("heal");
      gameState.scene?.spawnRingVfx(h.x, h.y, 75, 0x4ade80, 260, false);
      gameState.scene?.spawnFloatText(h.x, h.y - 28, "🧪 응급 비약! (HP·MP +50%)", "#4ade80");
    } else if (kind === "gatekit") {
      if (gameState.gold < 160) { gameState.scene?.spawnFloatText(h.x, h.y - 28, "골드 부족!", "#fbbf24"); return; }
      gameState.gold -= 160;
      gameState.gates.forEach((g) => { if (!g.destroyed && g.hp < g.maxHp) g.hp = Math.min(g.maxHp, g.hp + 220); });
      window.AudioSys.play("repair");
      gameState.scene?.spawnFloatText(h.x, h.y - 28, "🚩 전 성문 +220 수리!", "#38bdf8");
    }
  }));

  function syncShopLocalSection() {
    const sec = document.getElementById("localShopSection");
    if (!sec) return;
    const h = gameState.hero;
    const ws = h?._nearWorldShop;
    if (!ws) {
      sec.innerHTML = `<div style="font-size:10px;color:#94a3b8;line-height:1.35;">🗺️ <b style="color:#7dd3fc;">지역 비밀 상점 안내</b> (근처 방문 시 구매)<br>🔥 붉은 숲 북쪽 · 🌑 그림자 숲 남쪽 · ⚡ 동쪽 유적</div>`;
      return;
    }
    sec.innerHTML = `<div style="font-size:11px;font-weight:800;color:${ws.hex};margin-bottom:4px;">📍 ${ws.name} 전용 품목</div>` +
      ws.items.map((it) => {
        const owned = Boolean(h[it.flag]);
        return `<button class="mute-btn" data-rshop="${it.id}" style="width:100%;text-align:left;padding:5px 7px;margin-bottom:4px;display:flex;justify-content:space-between;align-items:center;border-color:${ws.hex}66;"><span style="font-size:10.5px;"><b>${it.name}</b><br><span style="font-size:9.5px;color:#cbd5e1;">${it.desc}</span></span><b style="color:${owned ? "#94a3b8" : "#fde047"};">${owned ? "보유중" : `${it.cost} G`}</b></button>`;
      }).join("");
    sec.querySelectorAll("[data-rshop]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!gameState.running || !gameState.hero) return;
        const item = ws.items.find((x) => x.id === btn.dataset.rshop);
        if (!item || gameState.hero[item.flag]) return;
        if (gameState.gold < item.cost) {
          gameState.scene?.spawnFloatText(gameState.hero.x, gameState.hero.y - 28, "골드 부족!", "#fbbf24");
          return;
        }
        gameState.gold -= item.cost;
        gameState.hero[item.flag] = true;
        if (item.id === "flame_blade") gameState.hero.atk += 22;
        if (item.id === "berserk_blood") { gameState.hero.maxHp += 180; gameState.hero.hp += 180; }
        if (item.id === "shadow_cloak") gameState.hero.speed += 24;
        if (item.id === "abyss_tome") { gameState.hero.maxMp += 45; gameState.hero.mp += 45; }
        window.AudioSys.play("levelup");
        gameState.scene?.spawnRingVfx(gameState.hero.x, gameState.hero.y, 95, ws.color, 320, false);
        gameState.scene?.spawnFloatText(gameState.hero.x, gameState.hero.y - 30, `${item.name} 장착!`, ws.hex, true);
        showStory(`🛒 [${ws.name}]에서 ${item.name}을(를) 구매했습니다!`);
        syncShopLocalSection();
      });
    });
  }
  syncShopLocalSection();
  ui.btnBuyRang?.addEventListener("click", () => {
    if (!gameState.running || !gameState.hero) return;
    const h = gameState.hero;
    if (gameState.rangAwakened) {
      showStory("퇴역 용사 랑 : 지금 싸우는 중이잖아, 꼬마야!");
      return;
    }
    gameState.rangPokeCount = (gameState.rangPokeCount || 0) + 1;
    if (gameState.rangPokeCount === 1) {
      h.hp = Math.min(h.maxHp, h.hp + 25);
      window.AudioSys.play("bow");
      showStory("퇴역 용사 랑 : ...무시. 귀찮게 하지 말고 건빵이나 받고 꺼져.");
      gameState.scene?.spawnFloatText(h.x, h.y - 28, "🍪 건빵 (+25 HP)", "#fde68a");
    } else if (gameState.rangPokeCount === 2) {
      window.AudioSys.play("boss");
      showStory("퇴역 용사 랑 : 마지막 경고다... 한 번만 더 건드리면 네 머리에 건빵을 박아주마.");
      if (ui.rangSubText) ui.rangSubText.textContent = "지금 매우 심기가 불편해 보임";
      if (ui.rangCostText) ui.rangCostText.textContent = "⚠️ 위험";
    } else {
      gameState.rangAwakened = true;
      ui.shopCard?.classList.add("hidden");
      if (ui.rangSubText) ui.rangSubText.textContent = "분노하여 전장에 난입함!";
      if (ui.rangCostText) ui.rangCostText.textContent = "적대";
      const rx = Math.max(GATE_X + 120, h.x + 220);
      const ry = h.y;
      gameState.enemies.push({
        name: "퇴역 용사 랑", isBoss: true, isNeutral: true, isRangBoss: true, hostile: true, enraged: false, laneIdx: 1,
        hp: 65000, maxHp: 65000, atk: 220, speed: 125, r: 26, x: rx, y: ry, cd: 0.75, atkTimer: 0, hitFlash: 0
      });
      window.AudioSys.play("boss");
      gameState.scene?.spawnRingVfx(rx, ry, 180, 0xf59e0b, 520, true);
      gameState.scene?.cameras.main.shake(220, 0.009);
      showStory("💀 퇴역 용사 랑 : \"말귀를 못 알아먹는군! 건빵 맛 좀 봐라!!\" (초강력 중립 보스 각성!)");
    }
  });
  ui.btnCallAcademy?.addEventListener("click", () => {
    if (!gameState.running || !gameState.hero) return;
    const h = gameState.hero;
    if (gameState.aiHeroes.some((a) => a.isAcademyAce)) {
      showStory("🎓 아카데미 말썽꾸러기들 : \"하하! 우리 이론대로 마법이 꽂히고 있다고요! 역시 우린 탈주 천재야!\"");
      window.AudioSys.speakNpc("academy_active", 2500);
      return;
    }
    if ((gameState.academyCd || 0) > 0) {
      gameState.scene?.spawnFloatText(h.x, h.y - 28, `아카데미 재호출 ${Math.ceil(gameState.academyCd)}s`, "#7dd3fc");
      return;
    }
    if (gameState.gold < 250) {
      gameState.scene?.spawnFloatText(h.x, h.y - 28, "골드 부족! (250 G)", "#fbbf24");
      return;
    }
    gameState.gold -= 250;
    gameState.academyCd = 150.0;
    const aces = [
      { id: "acad_fire", name: "🔥 화염 마도학도", spriteKey: "hero_erna", color: "#f97316", hp: 175, atk: 11, range: 245, speed: 220, atkCd: 0.74, elem: "fire", laneY: GATE_LANES[1].y },
      { id: "acad_ice", name: "❄️ 빙결 마도학도", spriteKey: "hero_johana", color: "#38bdf8", hp: 175, atk: 10, range: 255, speed: 220, atkCd: 0.74, elem: "ice", laneY: GATE_LANES[0].y },
      { id: "acad_volt", name: "⚡ 뇌전 마도학도", spriteKey: "hero_felix", color: "#facc15", hp: 165, atk: 12, range: 265, speed: 235, atkCd: 0.7, elem: "lightning", laneY: GATE_LANES[1].y },
      { id: "acad_earth", name: "🌿 대지 마도학도", spriteKey: "hero_rellin", color: "#4ade80", hp: 195, atk: 10, range: 235, speed: 210, atkCd: 0.76, elem: "earth", laneY: GATE_LANES[2].y }
    ];
    aces.forEach((ac, idx) => {
      const sx = ALCHEMY_ACADEMY.x + 60 + idx * 18;
      const sy = ALCHEMY_ACADEMY.y + (idx - 1.5) * 28;
      gameState.aiHeroes.push({
        ...ac, baseHp: ac.hp, baseAtk: ac.atk, maxHp: ac.hp, shield: 0,
        x: sx, y: sy, atkTimer: 0, skillCd: 1.5 + idx * 0.4, defCd: 4, ultCd: 99,
        retreating: false, berserkTimer: 0, stormTimer: 0, respawnTimer: 0, hitFlash: 0,
        isAcademyAce: true, academyElem: ac.elem, academyLife: 75.0
      });
      gameState.scene?.spawnPillarVfx(sx, sy, 68, Phaser.Display.Color.HexStringToColor(ac.color).color, 420);
    });
    window.AudioSys.play("summon");
    window.AudioSys.speakNpc("academy_call", 1000);
    ui.shopCard?.classList.add("hidden");
    showStory("🎓 아카데미 말썽꾸러기들 : \"아카데미의 답답한 틀 따윈 벗어던진 천재들이 왔다! ...어, 근데 화살이 좀 많네요?\" (75초간 참전!)");
  });
  ui.btnSmartCast.addEventListener("click", () => {
    gameState.smartCast = !gameState.smartCast;
    gameState.aimSkillIdx = null;
    ui.btnSmartCast.textContent = gameState.smartCast ? "⚡" : "🎯";
  });
  ui.btnWideView.addEventListener("click", () => {
    gameState.wideView = !gameState.wideView;
    applyWideLayout();
  });
  window.addEventListener("resize", () => {
    if (gameState.wideView && window.phaserGame) window.phaserGame.scale.refresh();
  });
  document.addEventListener("fullscreenchange", () => {
    const isFs = Boolean(document.fullscreenElement);
    if (gameState.wideView !== isFs) {
      gameState.wideView = isFs;
      gameShell?.classList.toggle("wide-mode", isFs);
      if (ui.btnWideView) ui.btnWideView.textContent = isFs ? "🗗" : "⛶";
      if (window.phaserGame) window.phaserGame.scale.refresh();
    }
  });
  ui.btnSpeed.addEventListener("click", () => {
    const sp = [1, 1.5, 2];
    gameState.speedMult = sp[(sp.indexOf(gameState.speedMult) + 1) % sp.length];
    ui.btnSpeed.textContent = `${gameState.speedMult}x`;
  });
  document.getElementById("btnDevPause")?.addEventListener("click", () => {
    if (!gameState.running) return;
    gameState.devPaused = !gameState.devPaused;
    const b = document.getElementById("btnDevPause");
    if (b) {
      b.textContent = gameState.devPaused ? "▶️" : "⏸️";
      b.style.borderColor = gameState.devPaused ? "rgba(74,222,128,0.65)" : "rgba(248,113,113,0.45)";
      b.style.color = gameState.devPaused ? "#4ade80" : "#fca5a5";
    }
    showStory(gameState.devPaused ? "⏸️ [개발자] 게임 일시정지" : "▶️ [개발자] 게임 재생");
  });
  ui.btnDevRespawn?.addEventListener("click", () => {
    const cur = gameState.devRespawnSec || 30;
    const nxt = cur === 30 ? 5 : (cur === 5 ? 1 : 30);
    gameState.devRespawnSec = nxt;
    ui.btnDevRespawn.textContent = `⏳${nxt}s`;
    if (gameState.hero && gameState.hero.respawnTimer > nxt) gameState.hero.respawnTimer = nxt;
    gameState.aiHeroes.forEach((ah) => { if (ah.respawnTimer > nxt) ah.respawnTimer = nxt; });
  });

  // Developer Save / Load System (Quick localStorage + .json file export/import)
  const DEV_SAVE_KEY = "esendar_dev_save_v1";
  const stripVis = (obj) => {
    if (!obj || typeof obj !== "object") return obj;
    const copy = { ...obj };
    delete copy.vis;
    delete copy.bossRef;
    return copy;
  };
  function serializeGameState() {
    if (!gameState.hero) return null;
    return {
      version: 1,
      savedAt: new Date().toISOString(),
      difficulty: gameState.difficulty,
      playableOnly: gameState.playableOnly,
      waveIdx: gameState.waveIdx,
      waveTimer: gameState.waveTimer,
      waveRemainingToSpawn: gameState.waveRemainingToSpawn,
      bossSpawned: gameState.bossSpawned,
      spawnTimer: gameState.spawnTimer,
      skirmishTimer: gameState.skirmishTimer,
      gold: gameState.gold,
      kills: gameState.kills,
      lordGold: gameState.lordGold,
      allyTier: gameState.allyTier,
      realPlayTime: gameState.realPlayTime,
      gamePlayTime: gameState.gamePlayTime,
      devRespawnSec: gameState.devRespawnSec || 30,
      sanctuaryPool: gameState.sanctuaryPool,
      sanctuaryMax: gameState.sanctuaryMax,
      sanctuaryCd: gameState.sanctuaryCd,
      koboldWar: gameState.koboldWar,
      koboldRaidTimer: gameState.koboldRaidTimer,
      rangPokeCount: gameState.rangPokeCount,
      rangAwakened: gameState.rangAwakened,
      academyCd: gameState.academyCd,
      siegeEngineCd: gameState.siegeEngineCd,
      prologueAlerted: gameState.prologueAlerted,
      prologueCleared: gameState.prologueCleared,
      mobilizeDelay: gameState.mobilizeDelay,
      hero: stripVis(gameState.hero),
      lord: stripVis(gameState.lord),
      castleStaff: gameState.castleStaff.map(stripVis),
      gates: gameState.gates.map(stripVis),
      allyBuildings: gameState.allyBuildings.map(stripVis),
      aiHeroes: gameState.aiHeroes.map(stripVis),
      allies: gameState.allies.map(stripVis),
      enemies: gameState.enemies.map(stripVis),
      scoreboard: JSON.parse(JSON.stringify(gameState.scoreboard || {}))
    };
  }
  function restoreGameState(data) {
    if (!data || !data.hero) return false;
    const sc = gameState.scene;
    if (sc) {
      [gameState.hero, gameState.lord, ...gameState.castleStaff, ...gameState.aiHeroes, ...gameState.allies, ...gameState.enemies, ...gameState.allyBuildings].forEach((o) => sc.destroyEntityVisual(o?.vis));
    }
    gameState.difficulty = data.difficulty || "normal";
    gameState.playableOnly = Boolean(data.playableOnly);
    gameState.waveIdx = data.waveIdx || 0;
    gameState.waveTimer = data.waveTimer || 0;
    gameState.waveRemainingToSpawn = data.waveRemainingToSpawn || 0;
    gameState.bossSpawned = Boolean(data.bossSpawned);
    gameState.spawnTimer = data.spawnTimer || 0.5;
    gameState.skirmishTimer = data.skirmishTimer || 1.5;
    gameState.gold = data.gold ?? 160;
    gameState.kills = data.kills || 0;
    gameState.lordGold = data.lordGold ?? 120;
    gameState.allyTier = data.allyTier || 1;
    gameState.realPlayTime = data.realPlayTime || 0;
    gameState.gamePlayTime = data.gamePlayTime || 0;
    gameState.devRespawnSec = data.devRespawnSec || 30;
    if (ui.btnDevRespawn) ui.btnDevRespawn.textContent = `⏳${gameState.devRespawnSec}s`;
    gameState.sanctuaryPool = data.sanctuaryPool ?? 500;
    gameState.sanctuaryMax = data.sanctuaryMax ?? 500;
    gameState.sanctuaryCd = data.sanctuaryCd || 0;
    gameState.koboldWar = Boolean(data.koboldWar);
    gameState.koboldRaidTimer = data.koboldRaidTimer ?? 3.5;
    gameState.rangPokeCount = data.rangPokeCount || 0;
    gameState.rangAwakened = Boolean(data.rangAwakened);
    gameState.academyCd = data.academyCd || 0;
    gameState.siegeEngineCd = data.siegeEngineCd ?? 20;
    gameState.prologueAlerted = Boolean(data.prologueAlerted);
    gameState.prologueCleared = Boolean(data.prologueCleared);
    gameState.mobilizeDelay = data.mobilizeDelay || 0;
    gameState.hero = { ...data.hero };
    gameState.lord = data.lord ? { ...data.lord } : null;
    gameState.castleStaff = (data.castleStaff || []).map((x) => ({ ...x }));
    gameState.gates = (data.gates || []).map((x) => ({ ...x }));
    gameState.allyBuildings = (data.allyBuildings || []).map((x) => ({ ...x }));
    gameState.aiHeroes = (data.aiHeroes || []).map((x) => ({ ...x }));
    gameState.allies = (data.allies || []).map((x) => ({ ...x }));
    gameState.enemies = (data.enemies || []).map((x) => ({ ...x }));
    gameState.scoreboard = data.scoreboard || {};
    gameState.projectiles = [];
    gameState.enemyProjectiles = [];
    gameState.telegraphs = [];
    gameState.skillEvents = [];
    gameState.recallState = null;
    gameState.lastHitBoss = null;
    gameState.inspectUnit = null;
    gameState.running = true;
    gameState.devPaused = false;
    const pauseBtn = document.getElementById("btnDevPause");
    if (pauseBtn) {
      pauseBtn.textContent = "⏸️";
      pauseBtn.style.borderColor = "rgba(248,113,113,0.45)";
      pauseBtn.style.color = "#fca5a5";
    }
    gameState.camDetached = false;
    if (sc) {
      gameState.hero.vis = sc.createEntityVisual(gameState.hero.transformed ? "hero_venus" : gameState.hero.spriteKey, gameState.hero.x, gameState.hero.y, 1.12, null, 1);
      sc.cameras.main.startFollow(gameState.hero.vis.sprite, true, 0.14, 0.14);
      sc.cameras.main.setZoom(typeof gameState.userZoom === "number" ? gameState.userZoom : 0.66);
    }
    if (ui.heroPortraitHud) {
      const pk = `portrait_${gameState.hero.id}`;
      ui.heroPortraitHud.onerror = () => { if (window.ESENDAR_ASSETS?.images?.[pk]) ui.heroPortraitHud.src = window.ESENDAR_ASSETS.images[pk]; };
      ui.heroPortraitHud.src = `assets/portraits/${pk}.png`;
      ui.heroPortraitHud.style.borderColor = gameState.hero.color;
    }
    renderSkillButtons();
    ui.summonRow.classList.toggle("hidden", gameState.playableOnly);
    ui.kingAutoBox.classList.toggle("hidden", !gameState.playableOnly);
    ui.startOverlay.classList.add("hidden");
    ui.endOverlay.classList.add("hidden");
    ui.scoreboardCard?.classList.remove("hidden");
    showStory(`💾 세이브 로드 완료! (WAVE ${gameState.waveIdx + 1} · ${gameState.hero.name} Lv.${gameState.hero.level})`);
    return true;
  }
  function devQuickSave() {
    const data = serializeGameState();
    if (!data) return;
    try {
      localStorage.setItem(DEV_SAVE_KEY, JSON.stringify(data));
      showStory(`💾 퀵세이브 완료! (WAVE ${data.waveIdx + 1} · ${data.hero.name})`);
      gameState.scene?.spawnFloatText(gameState.hero.x, gameState.hero.y - 34, "💾 퀵세이브 완료!", "#7dd3fc", true);
    } catch (_) {
      showStory("⚠️ 퀵세이브 저장 실패 (용량 초과) — .json 파일 저장을 이용하세요.");
    }
  }
  function devQuickLoad() {
    try {
      const raw = localStorage.getItem(DEV_SAVE_KEY);
      if (!raw) { showStory("⚠️ 저장된 퀵세이브가 없습니다."); return; }
      restoreGameState(JSON.parse(raw));
    } catch (_) {
      showStory("⚠️ 세이브 데이터를 불러오지 못했습니다.");
    }
  }
  ui.btnDevSavePanel?.addEventListener("click", () => { ui.devSaveCard?.classList.toggle("hidden"); });
  ui.btnDevQuickSave?.addEventListener("click", devQuickSave);
  ui.btnDevQuickLoad?.addEventListener("click", devQuickLoad);
  ui.btnDevExportJson?.addEventListener("click", () => {
    const data = serializeGameState();
    if (!data) return;
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `esendar_save_w${data.waveIdx + 1}_${data.hero.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showStory(`📥 세이브 파일 다운로드 완료 (esendar_save_w${data.waveIdx + 1}_${data.hero.id}.json)`);
  });
  ui.btnDevImportJson?.addEventListener("click", () => ui.devImportFile?.click());
  ui.devImportFile?.addEventListener("change", (ev) => {
    const file = ev.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        restoreGameState(JSON.parse(String(reader.result || "{}")));
        ui.devSaveCard?.classList.add("hidden");
      } catch (_) {
        showStory("⚠️ 잘못된 세이브 파일(.json)입니다.");
      }
    };
    reader.readAsText(file);
    ev.target.value = "";
  });
  ui.btnDevNextWave?.addEventListener("click", () => {
    if (!gameState.running) return;
    if (gameState.waveIdx < WAVES.length - 1) startWave(gameState.waveIdx + 1);
  });
  ui.btnDevAddGold?.addEventListener("click", () => {
    if (!gameState.running || !gameState.hero) return;
    gameState.gold += 1000;
    gameState.scene?.spawnFloatText(gameState.hero.x, gameState.hero.y - 28, "+1000 G (DEV)", "#4ade80", true);
  });

  // Developer Sandbox Mode (Practice & Balance Testing)
  const sbEls = {
    card: document.getElementById("sandboxCard"),
    heroSel: document.getElementById("sbHeroSelect"),
    bossSel: document.getElementById("sbBossSelect"),
    arenaA: document.getElementById("sbArenaBossA"),
    arenaB: document.getElementById("sbArenaBossB"),
    allySel: document.getElementById("sbAllySelect"),
    btnGod: document.getElementById("sbBtnGod"),
    btnAutoWave: document.getElementById("sbBtnAutoWave")
  };
  const sbBossList = [
    ...WAVES.filter((w) => w.boss).map((w, i) => ({ label: `W${i + 2} · ${w.boss.name}`, ...w.boss })),
    { label: "중립 · 숲의 마녀 레미", name: "숲의 마녀 레미", hp: 72000, atk: 210, speed: 108, color: "#4ade80", r: 26, isRemiBoss: true },
    { label: "중립 · 퇴역 용사 랑", name: "퇴역 용사 랑", hp: 65000, atk: 220, speed: 125, color: "#f59e0b", r: 26, isRangBoss: true },
    { label: "중립 · 숲의 현자 아소르안", name: "숲의 현자 아소르안", hp: 48000, atk: 155, speed: 92, color: "#22c55e", r: 26, isAsoran: true },
    { label: "중립 · 쐐기궁사 쟈카디", name: "쐐기궁사 쟈카디", hp: 52000, atk: 175, speed: 112, color: "#64748b", r: 24, isZakadi: true },
    { label: "중립 · 그림자 숲의 파수꾼", name: "그림자 숲의 파수꾼", hp: 44000, atk: 160, speed: 138, color: "#7e22ce", r: 25, isShadowGuard: true }
  ];
  if (sbEls.heroSel && sbEls.allySel) {
    Object.values(HERO_DEFS).forEach((d) => {
      sbEls.heroSel.add(new Option(`${d.name} (${d.role})`, d.id));
      sbEls.allySel.add(new Option(`${d.name} (${d.role})`, d.id));
    });
  }
  if (sbEls.bossSel) {
    sbBossList.forEach((b, i) => sbEls.bossSel.add(new Option(b.label, String(i))));
  }
  if (sbEls.arenaA && sbEls.arenaB) {
    sbBossList.forEach((b, i) => {
      sbEls.arenaA.add(new Option(b.label, String(i)));
      sbEls.arenaB.add(new Option(b.label, String(i)));
    });
    sbEls.arenaA.selectedIndex = Math.min(8, sbBossList.length - 1);
    sbEls.arenaB.selectedIndex = Math.min(11, sbBossList.length - 1);
  }
  function enterSandboxMode() {
    gameState.isSandbox = true;
    gameState.sandboxAutoWave = false;
    gameState.sandboxGodMode = false;
    startGame(sbEls.heroSel?.value || "irpen");
    gameState.prologueCleared = true;
    gameState.prologueAlerted = true;
    gameState.gold = 99999;
    gameState.devRespawnSec = 1;
    if (ui.btnDevRespawn) ui.btnDevRespawn.textContent = "⏳1s";
    if (sbEls.btnGod) sbEls.btnGod.textContent = "무적: OFF";
    if (sbEls.btnAutoWave) sbEls.btnAutoWave.textContent = "웨이브: OFF";
    // Clear initial prologue mobs & ally heroes for clean sandbox testing
    const sc = gameState.scene;
    gameState.enemies.forEach((e) => { if (!e.isBase && !e.isNeutral) e.hp = 0; });
    gameState.allies.forEach((a) => { a.hp = 0; });
    gameState.aiHeroes.forEach((ah) => { sc?.destroyEntityVisual(ah.vis); });
    gameState.aiHeroes = [];
    if (gameState.hero) { gameState.hero.x = CITY_GATE_X + 360; gameState.hero.y = GATE_Y; }
    sbEls.card?.classList.remove("hidden");
    showStory("🛠️ 개발자 테스트 맵 입장! 좌측 샌드박스 콘솔에서 보스·몬스터·영웅·레벨을 자유롭게 테스트하세요.");
  }
  document.getElementById("btnStartSandbox")?.addEventListener("click", enterSandboxMode);
  document.getElementById("btnHudSandbox")?.addEventListener("click", () => {
    sbEls.card?.classList.toggle("hidden");
  });
  document.getElementById("btnToggleSandbox")?.addEventListener("click", () => {
    sbEls.card?.classList.toggle("hidden");
    ui.devSaveCard?.classList.add("hidden");
  });
  document.getElementById("btnCloseSandbox")?.addEventListener("click", () => sbEls.card?.classList.add("hidden"));

  document.getElementById("sbBtnSwapHero")?.addEventListener("click", () => {
    if (!gameState.running || !gameState.hero) return;
    const id = sbEls.heroSel?.value;
    const def = HERO_DEFS[id];
    if (!def) return;
    const h = gameState.hero;
    const sc = gameState.scene;
    const ox = h.x, oy = h.y, olv = h.level;
    sc?.destroyEntityVisual(h.vis);
    gameState.hero = {
      ...def, x: ox, y: oy, maxHp: def.hp + (olv - 1) * 32, hp: def.hp + (olv - 1) * 32,
      maxMp: def.mp, mp: def.mp, atk: def.atk + (olv - 1) * 4,
      level: olv, exp: 0, nextExp: 220, shield: def.maxShield || 0, maxShield: def.maxShield || 0, facing: 0,
      atkTimer: 0, dashCd: 0, invulnTimer: 0, speedBuffTimer: 0, slowTimer: 0, doubleStrikeTimer: 0, lifestealTimer: 0,
      eCombo: 0, eComboTimer: 0, eSpin2Timer: 0, eSpin2Tick: 0, qCombo: 0, qComboTimer: 0, wCombo: 0, wComboTimer: 0, qLinkTimer: 0, rLinkTimer: 0, transformed: false, gaeyangBuff: false,
      cds: [0, 0, 0, 0], respawnTimer: 0, hitFlash: 0
    };
    if (sc) {
      gameState.hero.vis = sc.createEntityVisual(def.spriteKey, ox, oy, 1.12, null, 1);
      sc.cameras.main.startFollow(gameState.hero.vis.sprite, true, 0.14, 0.14);
    }
    if (ui.heroPortraitHud) {
      const pk = `portrait_${id}`;
      ui.heroPortraitHud.onerror = () => { if (window.ESENDAR_ASSETS?.images?.[pk]) ui.heroPortraitHud.src = window.ESENDAR_ASSETS.images[pk]; };
      ui.heroPortraitHud.src = `assets/portraits/${pk}.png`;
      ui.heroPortraitHud.style.borderColor = def.color;
    }
    renderSkillButtons();
    window.AudioSys.speakHero(id, "select");
    showStory(`🛠️ 영웅 교체: ${def.name} (Lv.${olv})`);
  });

  const sbLevelRange = document.getElementById("sbLevelRange");
  const sbLevelVal = document.getElementById("sbLevelVal");
  const sbSyncLevelUi = () => {
    const lv = gameState.hero ? gameState.hero.level : 1;
    if (sbLevelRange) sbLevelRange.value = String(Math.min(50, Math.max(1, lv)));
    if (sbLevelVal) sbLevelVal.textContent = `Lv.${lv}`;
  };
  const sbSetLevel = (targetLv) => {
    const h = gameState.hero;
    if (!h) return;
    const clamped = Math.max(1, Math.min(50, Math.round(targetLv)));
    const diff = clamped - h.level;
    if (diff === 0) return;
    h.level = clamped;
    h.maxHp = Math.max(40, h.maxHp + 32 * diff);
    h.hp = h.maxHp;
    h.mp = h.maxMp;
    h.atk = Math.max(1, h.atk + 4 * diff);
    sbSyncLevelUi();
    gameState.scene?.spawnFloatText(h.x, h.y - 30, `🛠️ Lv.${h.level}`, "#fde047", true);
  };
  sbLevelRange?.addEventListener("input", () => sbSetLevel(Number(sbLevelRange.value || 1)));
  document.getElementById("sbBtnLvMinus")?.addEventListener("click", () => sbSetLevel((gameState.hero?.level || 1) - 1));
  document.getElementById("sbBtnLvPlus")?.addEventListener("click", () => sbSetLevel((gameState.hero?.level || 1) + 1));
  document.getElementById("sbBtnAtk")?.addEventListener("click", () => {
    if (!gameState.hero) return;
    gameState.hero.atk += 10;
    gameState.scene?.spawnFloatText(gameState.hero.x, gameState.hero.y - 28, `🛠️ ATK +10 (${gameState.hero.atk})`, "#fde047");
  });
  document.getElementById("sbBtnRefresh")?.addEventListener("click", () => {
    const h = gameState.hero;
    if (!h) return;
    h.hp = h.maxHp; h.mp = h.maxMp; h.cds = [0, 0, 0, 0]; h.dashCd = 0; h.recallCd = 0;
    gameState.scene?.spawnFloatText(h.x, h.y - 28, "🛠️ 풀회복 · 쿨타임 초기화!", "#4ade80", true);
  });
  sbEls.btnGod?.addEventListener("click", () => {
    gameState.sandboxGodMode = !gameState.sandboxGodMode;
    sbEls.btnGod.textContent = `무적: ${gameState.sandboxGodMode ? "ON" : "OFF"}`;
  });
  sbEls.btnAutoWave?.addEventListener("click", () => {
    gameState.sandboxAutoWave = !gameState.sandboxAutoWave;
    sbEls.btnAutoWave.textContent = `웨이브: ${gameState.sandboxAutoWave ? "ON" : "OFF"}`;
  });

  const sbSpawnBoss = (withArmy) => {
    const h = gameState.hero;
    if (!h) return;
    const b = sbBossList[Number(sbEls.bossSel?.value || 0)] || sbBossList[0];
    const diff = DIFFICULTIES[gameState.difficulty];
    const bx = Math.min(WORLD_W - 120, Math.max(CITY_GATE_X + 180, h.x + 340));
    const by = h.y;
    const hp = Math.round(b.hp * diff.hpMult);
    gameState.enemies.push({
      name: b.name, isBoss: true, isNeutral: Boolean(b.isRemiBoss || b.isRangBoss),
      isRemiBoss: Boolean(b.isRemiBoss), isRangBoss: Boolean(b.isRangBoss),
      hostile: true, enraged: false, laneIdx: 1,
      hp, maxHp: hp, atk: Math.round(b.atk * diff.atkMult), speed: b.speed, r: b.r || 26,
      x: bx, y: by, cd: 0.85, atkTimer: 0, hitFlash: 0
    });
    if (withArmy) {
      for (let k = 0; k < 8; k++) {
        const isR = k >= 5;
        gameState.enemies.push({
          name: `${b.name} 직속병`, isBoss: false, isElite: true, isRanged: isR, laneIdx: 1,
          hp: isR ? 420 : 650, maxHp: isR ? 420 : 650, atk: 32, range: isR ? 250 : 26,
          speed: isR ? 98 : 118, r: 14, x: bx + 60, y: by + (k - 3.5) * 42, cd: 0.95, atkTimer: 0, hitFlash: 0
        });
      }
    }
    const vp = window.AudioSys.getBossVoiceProfile(b.name);
    window.AudioSys.play("boss");
    window.AudioSys.speak(vp.spawn, vp.pitch, vp.rate, vp.female, b.name);
    gameState.scene?.spawnRingVfx(bx, by, 140, 0xef4444, 420, true);
    showStory(`🛠️ 테스트 소환: ${b.name}${withArmy ? " + 직속 부대" : ""}`);
  };
  document.getElementById("sbBtnSpawnBossSolo")?.addEventListener("click", () => sbSpawnBoss(false));
  document.getElementById("sbBtnSpawnBossArmy")?.addEventListener("click", () => sbSpawnBoss(true));

  const sbSpawnArenaUnit = (b, team, ax, ay, withArmy) => {
    const diff = DIFFICULTIES[gameState.difficulty];
    const hp = Math.round(b.hp * diff.hpMult);
    gameState.enemies.push({
      name: `[${team}] ${b.name}`, isBoss: true, isNeutral: false,
      isRemiBoss: Boolean(b.isRemiBoss), isRangBoss: Boolean(b.isRangBoss),
      hostile: true, enraged: false, laneIdx: 1, arenaTeam: team,
      hp, maxHp: hp, atk: Math.round(b.atk * diff.atkMult), speed: b.speed, r: b.r || 26,
      x: ax, y: ay, cd: 0.85, atkTimer: 0, hitFlash: 0
    });
    if (withArmy) {
      for (let k = 0; k < 6; k++) {
        const isR = k >= 4;
        gameState.enemies.push({
          name: `[${team}] ${b.name} 직속병`, isBoss: false, isElite: true, isRanged: isR, laneIdx: 1, arenaTeam: team,
          hp: isR ? 420 : 650, maxHp: isR ? 420 : 650, atk: 32, range: isR ? 250 : 26,
          speed: isR ? 98 : 118, r: 14, x: ax + (team === "청" ? -50 : 50), y: ay + (k - 2.5) * 38, cd: 0.95, atkTimer: 0, hitFlash: 0
        });
      }
    }
    gameState.scene?.spawnRingVfx(ax, ay, 140, team === "청" ? 0x38bdf8 : 0xf87171, 460, true);
  };
  const sbStartBossDuel = (idxA, idxB, withArmy) => {
    const h = gameState.hero;
    if (!h) return;
    const bA = sbBossList[idxA] || sbBossList[0];
    const bB = sbBossList[idxB] || sbBossList[1] || sbBossList[0];
    const cx = Math.min(WORLD_W - 420, Math.max(CITY_GATE_X + 420, h.x + 280));
    const cy = Math.max(280, Math.min(WORLD_H - 280, h.y));
    sbSpawnArenaUnit(bA, "청", cx - 220, cy, withArmy);
    sbSpawnArenaUnit(bB, "홍", cx + 220, cy, withArmy);
    showStory(`⚔️ [보스 맞짱] ${bA.name} vs ${bB.name}${withArmy ? " (직속 군단 동반)" : ""}!`);
  };
  document.getElementById("sbBtnBossDuel")?.addEventListener("click", () => {
    sbStartBossDuel(Number(sbEls.arenaA?.value || 0), Number(sbEls.arenaB?.value || 1), false);
  });
  document.getElementById("sbBtnBossDuelArmy")?.addEventListener("click", () => {
    sbStartBossDuel(Number(sbEls.arenaA?.value || 0), Number(sbEls.arenaB?.value || 1), true);
  });
  document.getElementById("sbBtnBossDuelRand")?.addEventListener("click", () => {
    const iA = Math.floor(Math.random() * sbBossList.length);
    let iB = Math.floor(Math.random() * sbBossList.length);
    if (sbBossList.length > 1 && iB === iA) iB = (iA + 1) % sbBossList.length;
    if (sbEls.arenaA) sbEls.arenaA.value = String(iA);
    if (sbEls.arenaB) sbEls.arenaB.value = String(iB);
    sbStartBossDuel(iA, iB, false);
  });
  document.getElementById("sbBtnBossRoyale")?.addEventListener("click", () => {
    const h = gameState.hero;
    if (!h) return;
    const cx = Math.min(WORLD_W - 420, Math.max(CITY_GATE_X + 420, h.x + 280));
    const cy = Math.max(320, Math.min(WORLD_H - 320, h.y));
    const teams = ["동", "서", "남", "북"];
    const offs = [[220, 0], [-220, 0], [0, 220], [0, -220]];
    const picked = [];
    teams.forEach((t, ti) => {
      const b = sbBossList[Math.floor(Math.random() * sbBossList.length)];
      picked.push(b.name);
      sbSpawnArenaUnit(b, t, cx + offs[ti][0], cy + offs[ti][1], false);
    });
    showStory(`🔥 [4파전 보스 난투] ${picked.join(" vs ")}!`);
  });

  const sbSpawnMob = (cfg) => {
    const h = gameState.hero;
    if (!h) return;
    for (let k = 0; k < cfg.cnt; k++) {
      const mx = Math.min(WORLD_W - 100, Math.max(CITY_GATE_X + 120, h.x + 280 + (k % 3) * 38));
      const my = Math.max(80, Math.min(WORLD_H - 80, h.y + (k - (cfg.cnt - 1) / 2) * 44));
      gameState.enemies.push({
        name: cfg.name, isBoss: false, isRanged: Boolean(cfg.ranged), isSiege: Boolean(cfg.siege), siegeKind: cfg.siege || null,
        laneIdx: 1, hp: cfg.hp, maxHp: cfg.hp, atk: cfg.atk, range: cfg.range || 24,
        speed: cfg.speed, r: cfg.r || 13, x: mx, y: my, cd: 1.0, atkTimer: 0, hitFlash: 0
      });
    }
  };
  document.getElementById("sbBtnDummy")?.addEventListener("click", () => sbSpawnMob({ name: "🎯 훈련용 허수아비", cnt: 1, hp: 50000, atk: 0, speed: 0, r: 20 }));
  document.getElementById("sbBtnMobInf")?.addEventListener("click", () => sbSpawnMob({ name: "테스트 보병", cnt: 5, hp: 450, atk: 24, speed: 105 }));
  document.getElementById("sbBtnMobArch")?.addEventListener("click", () => sbSpawnMob({ name: "테스트 궁수", cnt: 5, hp: 300, atk: 22, speed: 88, ranged: true, range: 240 }));
  document.getElementById("sbBtnMobCav")?.addEventListener("click", () => sbSpawnMob({ name: "테스트 제국 중기병", cnt: 5, hp: 780, atk: 34, speed: 145, r: 15 }));
  document.getElementById("sbBtnRam")?.addEventListener("click", () => sbSpawnMob({ name: "🚜 테스트 공성추", cnt: 1, hp: 2200, atk: 52, speed: 44, siege: "ram", r: 22 }));
  document.getElementById("sbBtnCata")?.addEventListener("click", () => sbSpawnMob({ name: "🪨 테스트 투석기", cnt: 1, hp: 1600, atk: 44, speed: 38, ranged: true, range: 720, siege: "catapult", r: 22 }));

  document.getElementById("sbBtnAddAlly")?.addEventListener("click", () => {
    const h = gameState.hero;
    if (!h) return;
    const d = HERO_DEFS[sbEls.allySel?.value || "johana"];
    if (!d) return;
    gameState.aiHeroes.push({
      ...d, baseHp: d.hp, baseAtk: d.atk, laneY: h.y, x: Math.max(CITY_GATE_X + 60, h.x - 80), y: h.y + 45,
      maxHp: d.hp, shield: 0, atkTimer: 0, skillCd: 1, defCd: 2, ultCd: 5,
      retreating: false, berserkTimer: 0, stormTimer: 0, respawnTimer: 0, hitFlash: 0
    });
    showStory(`🛠️ 아군 AI 영웅 합류: ${d.name}`);
  });
  document.getElementById("sbBtnClearEnemies")?.addEventListener("click", () => {
    const sc = gameState.scene;
    for (let i = gameState.enemies.length - 1; i >= 0; i--) {
      if (!gameState.enemies[i].isBase) {
        sc?.destroyEntityVisual(gameState.enemies[i].vis);
        gameState.enemies.splice(i, 1);
      }
    }
    gameState.telegraphs = [];
    gameState.enemyProjectiles = [];
    showStory("🧹 필드 적 유닛 전체 제거 완료!");
  });
  const btnEraseOne = document.getElementById("sbBtnEraseOne");
  btnEraseOne?.addEventListener("click", () => {
    gameState.sandboxEraseMode = !gameState.sandboxEraseMode;
    btnEraseOne.textContent = `🎯 클릭 제거: ${gameState.sandboxEraseMode ? "ON" : "OFF"}`;
    btnEraseOne.style.color = gameState.sandboxEraseMode ? "#ef4444" : "#fbbf24";
    showStory(gameState.sandboxEraseMode ? "🎯 클릭 개별 제거 모드 ON (적 클릭 시 즉시 제거, 우클릭으로 해제)" : "🎯 클릭 개별 제거 모드 OFF");
  });
  document.getElementById("sbBtnClearAllies")?.addEventListener("click", () => {
    const sc = gameState.scene;
    gameState.aiHeroes.forEach((ah) => sc?.destroyEntityVisual(ah.vis));
    gameState.aiHeroes = [];
    showStory("🛠️ 아군 AI 영웅 초기화 완료!");
  });

  const sbVoiceSelect = document.getElementById("sbVoiceSelect");
  const sbVoiceEntries = [];
  Object.values(HERO_DEFS).forEach((d) => {
    const prof = window.AudioSys.getHeroVoiceProfile(d.id);
    [["select", "선택"], ["ult", "궁극기"], ["recall", "귀환"]].forEach(([kind, kLabel]) => {
      sbVoiceEntries.push({ type: "hero", id: d.id, kind, label: `👤 ${d.name} (${kLabel})`, text: prof[kind] || prof.select });
    });
  });
  sbBossList.forEach((b) => {
    const vp = window.AudioSys.getBossVoiceProfile(b.name);
    sbVoiceEntries.push({ type: "boss", name: b.name, enrage: false, label: `👑 ${b.name} (등장)`, text: vp.spawn, vp });
    sbVoiceEntries.push({ type: "boss", name: b.name, enrage: true, label: `🔥 ${b.name} (격노)`, text: vp.enrage, vp });
  });
  [
    ["lord_intro", "🏰 영주 드리마스 (선언)", "군을 물러라! 이곳은 자유 상업 도시요!"],
    ["lord_mobilize", "🏰 영주 드리마스 (출진)", "전군 소집 완료! 성을 수호하라!"],
    ["lord_warn", "🏰 영주 드리마스 (위기)", "성문이 위태롭소! 어서 적들을 밀어내시오!"],
    ["guard_captain", "🛡️ 성내 근위대장", "내성은 우리가 지킨다! 전열을 유지하라!"],
    ["royal_priest", "✨ 왕실 사제", "빛의 가호가 성 안에 머물기를."],
    ["court_mage", "🔮 궁정 마도사", "마력 결계 전개 완료."],
    ["academy_call", "🎓 아카데미 말썽꾸러기들 (참전)", "아카데미의 답답한 틀 따윈 벗어던진 천재들이 왔다!"],
    ["academy_active", "🎓 아카데미 말썽꾸러기들 (교전)", "하하! 역시 우린 탈주 천재야!"],
    ["academy_flee", "🎓 아카데미 말썽꾸러기들 (철수)", "천재들은 전략적 후퇴를 한다!"],
    ["venus_intro", "⚡ 금성 강림 내레이션 (강림)", "필멸자의 육신에 깃들어, 잠시 혼탁해진 세상과 조우합니다."],
    ["venus_sword", "⚡ 금성 강림 내레이션 (4중쌍의 검)", "그는 본디 하나의 존재가 아니었습니다."],
    ["venus_mirror", "⚡ 금성 강림 내레이션 (천지개벽)", "그의 주문 한 번에 대지가 요동칩니다."]
  ].forEach(([clipKey, label, text]) => {
    sbVoiceEntries.push({ type: "npc", clipKey, label, text });
  });
  if (sbVoiceSelect) {
    sbVoiceEntries.forEach((v, i) => sbVoiceSelect.add(new Option(v.label, String(i))));
  }
  const sbTriggerVoice = (idx) => {
    const item = sbVoiceEntries[idx];
    if (!item) return;
    if (window.AudioSys.muted) {
      showStory("⚠️ 상단 음소거가 켜져 있습니다. 음소거를 해제해 주세요.");
      return;
    }
    if (item.type === "hero") {
      window.AudioSys._lastHeroVoice = 0;
      window.AudioSys.speakHero(item.id, item.kind);
    } else if (item.type === "npc") {
      window.AudioSys._lastNpcVoice = 0;
      window.AudioSys.speakNpc(item.clipKey, 0);
    } else {
      const vp = item.vp;
      window.AudioSys.speak(item.text, vp.pitch, item.enrage ? Math.min(1.1, vp.rate + 0.04) : vp.rate, vp.female, item.name);
    }
    showStory(`🔊 [${item.label}] "${item.text}"`);
  };
  document.getElementById("sbBtnPlayVoice")?.addEventListener("click", () => {
    sbTriggerVoice(Number(sbVoiceSelect?.value || 0));
  });
  document.getElementById("sbBtnPlayVoiceRand")?.addEventListener("click", () => {
    const ri = Math.floor(Math.random() * sbVoiceEntries.length);
    if (sbVoiceSelect) sbVoiceSelect.value = String(ri);
    sbTriggerVoice(ri);
  });
  ui.btnBgm.addEventListener("click", () => {
    const modes = ["auto", 0, 1, 2];
    const cur = window.AudioSys.bgmMode === "auto" ? "auto" : window.AudioSys.bgmTrack;
    const nxt = modes[(modes.indexOf(cur) + 1) % modes.length];
    if (nxt === "auto") { window.AudioSys.bgmMode = "auto"; ui.btnBgm.textContent = "🎵"; }
    else { window.AudioSys.bgmMode = "manual"; window.AudioSys.bgmTrack = nxt; ui.btnBgm.textContent = `🎵${nxt + 1}`; }
  });
  const syncMusicButtons = () => {
    const icon = window.AudioSys.muted ? "🔇" : "🔊";
    if (ui.btnMute) ui.btnMute.textContent = icon;
    const sb = document.getElementById("btnStartMusic");
    if (sb) sb.textContent = icon;
    window.AudioSys.syncBgmAudio?.();
  };
  const toggleMusic = () => {
    window.AudioSys.muted = !window.AudioSys.muted;
    if (!window.AudioSys.muted) {
      window.AudioSys.ensureCtx?.();
      window.AudioSys.startBgm?.();
    }
    syncMusicButtons();
  };
  ui.btnMute?.addEventListener("click", toggleMusic);
  document.getElementById("btnStartMusic")?.addEventListener("click", toggleMusic);
  window.AudioSys.startBgm?.();
  const unlockMenuBgm = () => {
    if (!window.AudioSys.muted) {
      window.AudioSys.ensureCtx?.();
      window.AudioSys.startBgm?.();
      window.AudioSys.syncBgmAudio?.();
    }
  };
  window.addEventListener("pointerdown", unlockMenuBgm, { once: true });
  window.addEventListener("keydown", unlockMenuBgm, { once: true });
  function snapCameraToHero() {
    if (!gameState.scene || !gameState.hero?.vis?.sprite) return;
    gameState.camDetached = false;
    gameState.scene.cameras.main.startFollow(gameState.hero.vis.sprite, true, 0.14, 0.14);
  }

  if (ui.minimapCanvas) {
    let minimapDragBtn = -1;
    const handleMinimap = (ev, btn) => {
      ev.stopPropagation();
      if (!gameState.running || !gameState.scene) return;
      const rect = ui.minimapCanvas.getBoundingClientRect();
      const rx = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
      const ry = Math.max(0, Math.min(1, (ev.clientY - rect.top) / rect.height));
      const wx = Math.max(210, Math.min(WORLD_W - 25, rx * WORLD_W));
      const wy = Math.max(30, Math.min(WORLD_H - 30, ry * WORLD_H));
      if (btn === 2) {
        if (!gameState.hero || gameState.hero.respawnTimer > 0) return;
        gameState.moveTarget = { x: wx, y: wy };
      } else {
        gameState.camDetached = true;
        gameState.scene.cameras.main.stopFollow();
        gameState.scene.cameras.main.centerOn(wx, wy);
      }
    };
    ui.minimapCanvas.addEventListener("contextmenu", (ev) => { ev.preventDefault(); ev.stopPropagation(); });
    ui.minimapCanvas.addEventListener("pointerdown", (ev) => {
      minimapDragBtn = ev.button;
      handleMinimap(ev, minimapDragBtn);
    });
    ui.minimapCanvas.addEventListener("pointermove", (ev) => {
      if (minimapDragBtn !== -1) handleMinimap(ev, minimapDragBtn);
    });
    window.addEventListener("pointerup", () => { minimapDragBtn = -1; });
  }
  ui.btnRestart.addEventListener("click", () => {
    ui.endOverlay.classList.add("hidden");
    ui.startOverlay.classList.remove("hidden");
  });

  document.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => {
    gameState.playableOnly = b.dataset.mode === "playable";
    document.querySelectorAll("[data-mode]").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
  }));
  document.querySelectorAll("[data-diff]").forEach((b) => b.addEventListener("click", () => {
    gameState.difficulty = b.dataset.diff;
    document.querySelectorAll("[data-diff]").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
  }));

  let _skillModalRaf = null;
  function stopSkillPreviewAnim() {
    if (_skillModalRaf) { cancelAnimationFrame(_skillModalRaf); _skillModalRaf = null; }
  }

  function openHeroSkillModal(d) {
    const modal = document.getElementById("heroSkillModal");
    if (!modal || !d) return;
    stopSkillPreviewAnim();
    const portKey = `portrait_${d.id}`;
    const portImg = document.getElementById("hsmPortrait");
    if (portImg) {
      portImg.onerror = () => { if (window.ESENDAR_ASSETS?.images?.[portKey]) portImg.src = window.ESENDAR_ASSETS.images[portKey]; };
      portImg.src = `assets/portraits/${portKey}.png`;
      portImg.style.borderColor = d.color;
    }
    const nameEl = document.getElementById("hsmName");
    const roleEl = document.getElementById("hsmRole");
    const descEl = document.getElementById("hsmDesc");
    const listEl = document.getElementById("hsmSkillList");
    const capEl = document.getElementById("hsmPreviewCaption");
    if (nameEl) { nameEl.textContent = d.name; nameEl.style.color = d.color; }
    if (roleEl) roleEl.textContent = d.role;
    if (descEl) descEl.textContent = d.desc;

    let activeSlot = "Q";
    const entries = [];
    if (d.passive) entries.push({ key: "P", name: d.passive.name, tag: "패시브", meta: "상시 적용", desc: d.passive.desc });
    d.skills.forEach((sk) => entries.push({ key: sk.key, name: sk.name, tag: sk.tag || "스킬", meta: `쿨타임 ${sk.cd}초 · 소모 ${sk.cost > 0 ? sk.cost + " MP" : "없음"}`, desc: sk.desc }));

    if (listEl) {
      listEl.innerHTML = entries.map((en) => `<div class="skill-modal-item${en.key === activeSlot ? " active" : ""}" data-skey="${en.key}"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px;"><span style="font-weight:800;font-size:12.5px;color:#fde68a;">[${en.key}] ${en.name}</span><span style="font-size:10px;color:#93c5fd;">${en.meta}</span></div><div style="font-size:11px;color:#cbd5e1;line-height:1.38;">${en.desc}</div></div>`).join("");
      listEl.querySelectorAll(".skill-modal-item").forEach((el) => {
        el.addEventListener("click", () => {
          activeSlot = el.dataset.skey || "Q";
          listEl.querySelectorAll(".skill-modal-item").forEach((x) => x.classList.toggle("active", x === el));
          const found = entries.find((e) => e.key === activeSlot);
          if (capEl && found) capEl.textContent = `[${found.key}] ${found.name} 시연 중`;
        });
      });
    }
    if (capEl) {
      const qEntry = entries.find((e) => e.key === "Q");
      if (qEntry) capEl.textContent = `[Q] ${qEntry.name} 시연 중`;
    }

    const cvs = document.getElementById("skillPreviewCanvas");
    const ctx = cvs?.getContext("2d");
    const startT = performance.now();
    const renderPreview = (now) => {
      if (modal.classList.contains("hidden") || !ctx || !cvs) return;
      const t = ((now - startT) * 0.001) % 2.4;
      const p = t / 2.4;
      const w = cvs.width, h = cvs.height;
      ctx.fillStyle = "#060b19";
      ctx.fillRect(0, 0, w, h);
      // Grid floor
      ctx.strokeStyle = "rgba(148,163,184,0.1)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 28) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
      for (let gy = 0; gy < h; gy += 28) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }

      const hx = 92, hy = 104, ex = 198, ey = 96;
      // Dummy target
      ctx.fillStyle = "rgba(239,68,68,0.28)";
      ctx.beginPath(); ctx.arc(ex, ey, 16, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#f87171"; ctx.lineWidth = 2; ctx.stroke();

      // Hero orb
      ctx.fillStyle = d.color || "#fde047";
      ctx.beginPath(); ctx.arc(hx, hy, 13, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.5; ctx.stroke();

      if (activeSlot === "P") {
        ctx.strokeStyle = "rgba(96,165,250,0.45)";
        ctx.strokeRect(hx - 48, hy - 48, 96, 96);
        const r = 10 + ((p * 2) % 1) * 34;
        ctx.strokeStyle = d.color || "#60a5fa";
        ctx.beginPath(); ctx.arc(hx, hy, r, 0, Math.PI * 2); ctx.stroke();
      } else if (activeSlot === "Q" || activeSlot === "E") {
        const ang = (p * Math.PI * 4) % (Math.PI * 2);
        for (let k = 0; k < 5; k++) {
          const a = ang + k * 0.9;
          ctx.strokeStyle = activeSlot === "E" ? "#38bdf8" : (d.color || "#fde047");
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(ex, ey, 22 + k * 6, a, a + 1.1);
          ctx.stroke();
        }
        ctx.strokeStyle = "rgba(255,255,255,0.65)";
        ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(ex, ey); ctx.stroke();
      } else if (activeSlot === "W") {
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(hx, hy, 20 + Math.sin(p * Math.PI) * 24, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "rgba(56,189,248,0.22)";
        ctx.beginPath(); ctx.arc(hx, hy, 26, 0, Math.PI * 2); ctx.fill();
      } else if (activeSlot === "R") {
        const r = 18 + p * 75;
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(hx, hy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = "rgba(125,211,252,0.75)";
        ctx.beginPath(); ctx.arc(hx, hy - 34, 14, 0, Math.PI * 2); ctx.stroke();
        for (let b = 0; b < 6; b++) {
          const ba = (Math.PI * 2 * b) / 6 + p * 2.5;
          ctx.beginPath();
          ctx.moveTo(hx, hy);
          ctx.lineTo(hx + Math.cos(ba) * r, hy + Math.sin(ba) * r);
          ctx.stroke();
        }
      }
      _skillModalRaf = requestAnimationFrame(renderPreview);
    };
    modal.classList.remove("hidden");
    _skillModalRaf = requestAnimationFrame(renderPreview);
  }

  document.getElementById("btnCloseHeroSkillModal")?.addEventListener("click", () => {
    document.getElementById("heroSkillModal")?.classList.add("hidden");
    stopSkillPreviewAnim();
  });
  document.getElementById("heroSkillModal")?.addEventListener("click", (e) => {
    if (e.target?.id === "heroSkillModal") {
      e.target.classList.add("hidden");
      stopSkillPreviewAnim();
    }
  });

  function renderHeroPool() {
    ui.heroSelectGrid.innerHTML = "";
    const hoverDetailEl = document.getElementById("heroHoverDetail");
    Object.values(HERO_DEFS).forEach((d) => {
      const isMain = gameState.teammateMode === "custom" && gameState.customMain === d.id;
      const allyIdx = gameState.teammateMode === "custom" ? gameState.customAllies.indexOf(d.id) : -1;
      const btn = document.createElement("button");
      btn.className = "hero-pick-card";
      if (isMain) btn.style.borderColor = "#fde047";
      else if (allyIdx >= 0) btn.style.borderColor = "#38bdf8";
      const tag = isMain ? " ★ 내 영웅" : (allyIdx >= 0 ? ` 🤝 동료 ${allyIdx + 1}` : "");
      const portKey = `portrait_${d.id}`;
      const portSrc = `assets/portraits/${portKey}.png`;
      const fallbackPort = d.id === "katana" ? "assets/portraits/portrait_felix.png" : (d.id === "illuen" ? "assets/portraits/portrait_johana.png" : (d.id === "raden" ? "assets/portraits/portrait_siyan.png" : ""));
      const hName = window.ESENDAR_I18N?.tHero(d.id, "name", d.name) || d.name;
      const hRole = window.ESENDAR_I18N?.tHero(d.id, "role", d.role) || d.role;
      const hDesc = window.ESENDAR_I18N?.tHero(d.id, "desc", d.desc) || d.desc;
      btn.innerHTML = `<img class="hero-portrait" src="${portSrc}" onerror="if(window.ESENDAR_ASSETS&&window.ESENDAR_ASSETS.images&&window.ESENDAR_ASSETS.images['${portKey}']){this.src=window.ESENDAR_ASSETS.images['${portKey}']}else if('${fallbackPort}'&&!this.dataset.fb){this.dataset.fb=1;this.src='${fallbackPort}'}" alt="${hName}" /><div style="min-width:0;"><h3 style="color:${d.color}">${hName}${tag ? `<span style="font-size:10.5px;color:#fde047;">${tag}</span>` : ""}</h3><div class="role">${hRole}</div></div><span class="hero-skill-btn">📖 스킬</span>`;
      btn.querySelector(".hero-skill-btn")?.addEventListener("click", (ev) => {
        ev.stopPropagation();
        openHeroSkillModal(d);
      });
      btn.addEventListener("mouseenter", () => {
        if (!hoverDetailEl) return;
        hoverDetailEl.innerHTML = `<div style="min-width:0;flex:1;"><strong style="color:${d.color}">${hName}</strong> <span style="color:#fde047;font-size:11px;">(${hRole})</span> — <span style="color:#cbd5e1;">${hDesc}</span> <span style="color:#93c5fd;font-size:11px;">[HP ${d.hp} · MP ${d.mp} · ATK ${d.atk} · SPD ${d.speed}]</span></div><button type="button" class="diff-btn" style="padding:4px 10px;font-size:11px;border-color:#fde047;color:#fde047;flex-shrink:0;" id="btnHoverSkillModal">📖 스킬 & 패시브 보기</button>`;
        document.getElementById("btnHoverSkillModal")?.addEventListener("click", () => openHeroSkillModal(d));
      });
      btn.addEventListener("click", () => {
        if (gameState.teammateMode === "random") {
          gameState.isSandbox = false;
          gameState.sandboxGodMode = false;
          document.getElementById("sandboxCard")?.classList.add("hidden");
          startGame(d.id);
          return;
        }
        if (gameState.customMain === d.id) {
          gameState.customMain = null;
        } else if (gameState.customAllies.includes(d.id)) {
          gameState.customAllies = gameState.customAllies.filter((x) => x !== d.id);
        } else if (!gameState.customMain) {
          gameState.customMain = d.id;
        } else if (gameState.customAllies.length < 4) {
          gameState.customAllies.push(d.id);
        }
        renderHeroPool();
      });
      ui.heroSelectGrid.appendChild(btn);
    });
    if (ui.btnLaunchCustom) {
      ui.btnLaunchCustom.classList.toggle("hidden", gameState.teammateMode !== "custom" || !gameState.customMain);
    }
  }

  ui.btnTeammateMode?.addEventListener("click", () => {
    gameState.teammateMode = gameState.teammateMode === "random" ? "custom" : "random";
    gameState.customMain = null;
    gameState.customAllies = [];
    ui.btnTeammateMode.textContent = gameState.teammateMode === "random"
      ? (window.ESENDAR_I18N?.t("randomTeammates") || "🎲 동료: 랜덤 배정 (기본)")
      : (window.ESENDAR_I18N?.t("customTeammates") || "🤝 동료: 직접 5인 선택 중");
    ui.btnTeammateMode.classList.toggle("active", gameState.teammateMode === "custom");
    renderHeroPool();
  });
  ui.btnLaunchCustom?.addEventListener("click", () => {
    if (gameState.customMain) startGame(gameState.customMain);
  });
  window.__esendarOnLangChange = () => {
    if (ui.btnTeammateMode) {
      ui.btnTeammateMode.textContent = gameState.teammateMode === "random"
        ? (window.ESENDAR_I18N?.t("randomTeammates") || "🎲 동료: 랜덤 배정 (기본)")
        : (window.ESENDAR_I18N?.t("customTeammates") || "🤝 동료: 직접 5인 선택 중");
    }
    renderHeroPool();
    renderSkillButtons();
  };
  document.querySelectorAll("#langRow [data-lang]").forEach((b) => {
    b.addEventListener("click", () => window.ESENDAR_I18N?.setLang(b.dataset.lang));
  });
  window.ESENDAR_I18N?.applyStaticUi();
  window.__esendarOnLangChange();

  function bootPhaser() {
    window.phaserGame = new Phaser.Game({
      type: Phaser.AUTO,
      parent: "phaserMount",
      width: 1140,
      height: 641,
      backgroundColor: "#020617",
      scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
      scene: [EsendarScene]
    });
  }

  const inlineImgs = window.ESENDAR_ASSETS && window.ESENDAR_ASSETS.images ? Object.entries(window.ESENDAR_ASSETS.images) : [];
  if (inlineImgs.length > 0) {
    let loaded = 0;
    inlineImgs.forEach(([k, uri]) => {
      const img = new Image();
      img.onload = img.onerror = () => {
        preloadedImages[k] = img;
        loaded += 1;
        if (loaded >= inlineImgs.length) bootPhaser();
      };
      img.src = uri;
    });
  } else {
    bootPhaser();
  }
})();
