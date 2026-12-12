window.AudioSys = (() => {
  const sys = {
    ctx: null,
    muted: false,
    bgmMode: "auto",
    bgmTrack: 0,
    bgmStep: 0,
    bgmTimer: null,
    masterBus: null,
    reverbNode: null,
    noiseBuffer: null,
    phaserScene: null,
    sfxCooldowns: {},
    isRunning: () => false,

    sfxPools: {},
    play(type) {
      if (this.muted) return;
      const now = performance.now();
      if (this.sfxCooldowns[type] && now - this.sfxCooldowns[type] < 55) return;
      this.sfxCooldowns[type] = now;
      const keyMap = {
        hit: "sfx_hit",
        slash: "sfx_slash",
        crit: "sfx_crit",
        bow: "sfx_bow",
        magic: "sfx_magic",
        heal: "sfx_heal",
        repair: "sfx_repair",
        summon: "sfx_summon",
        boss: "sfx_boss",
        levelup: "sfx_levelup",
        dash: "sfx_slash",
        victory: "sfx_levelup",
        defeat: "sfx_boss"
      };
      const k = keyMap[type] || "sfx_hit";
      const vol = type === "hit" ? 0.34 : (type === "crit" || type === "boss" ? 0.62 : 0.45);
      if (!this._missingSfx?.[k]) {
        try {
          if (!this.sfxPools[k]) {
            this.sfxPools[k] = {
              idx: 0,
              list: Array.from({ length: 3 }, () => {
                const a = new Audio(`assets/sfx/${k}.mp3`);
                a.onerror = () => {
                  this._missingSfx = this._missingSfx || {};
                  this._missingSfx[k] = true;
                };
                return a;
              })
            };
          }
          const pool = this.sfxPools[k];
          const a = pool.list[pool.idx];
          pool.idx = (pool.idx + 1) % pool.list.length;
          a.currentTime = 0;
          a.volume = vol;
          a.play().catch(() => {});
          return;
        } catch (_) {}
      }
      if (window.ESENDAR_ASSETS && window.ESENDAR_ASSETS.audio && window.ESENDAR_ASSETS.audio[k]) {
        try {
          if (!this.sfxPools[`inline_${k}`]) {
            this.sfxPools[`inline_${k}`] = { idx: 0, list: Array.from({ length: 3 }, () => new Audio(window.ESENDAR_ASSETS.audio[k])) };
          }
          const pool = this.sfxPools[`inline_${k}`];
          const a = pool.list[pool.idx];
          pool.idx = (pool.idx + 1) % pool.list.length;
          a.currentTime = 0;
          a.volume = vol;
          a.play().catch(() => {});
          return;
        } catch (_) {}
      }
      if (this.phaserScene && this.phaserScene.cache.audio.exists(k)) {
        this.phaserScene.sound.play(k, { volume: vol });
      }
    },

    ensureEngine() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        this.ctx = new AC();
      }
      if (this.ctx.state === "suspended") this.ctx.resume();
      if (!this.masterBus) {
        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.value = -16;
        comp.knee.value = 14;
        comp.ratio.value = 3.5;
        comp.attack.value = 0.008;
        comp.release.value = 0.22;
        const master = this.ctx.createGain();
        master.gain.value = 0.68;
        comp.connect(master);
        master.connect(this.ctx.destination);
        this.masterBus = comp;

        const sr = this.ctx.sampleRate;
        const len = Math.floor(sr * 1.9);
        const ir = this.ctx.createBuffer(2, len, sr);
        for (let ch = 0; ch < 2; ch++) {
          const data = ir.getChannelData(ch);
          for (let i = 0; i < len; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.7) * (i < sr * 0.025 ? 0.4 : 1.0);
          }
        }
        const conv = this.ctx.createConvolver();
        conv.buffer = ir;
        const wet = this.ctx.createGain();
        wet.gain.value = 0.34;
        conv.connect(wet);
        wet.connect(comp);
        this.reverbNode = conv;

        const nLen = Math.floor(sr * 0.8);
        const nBuf = this.ctx.createBuffer(1, nLen, sr);
        const nd = nBuf.getChannelData(0);
        for (let i = 0; i < nLen; i++) nd[i] = Math.random() * 2 - 1;
        this.noiseBuffer = nBuf;
      }
      return true;
    },

    bgmTracks: [
      {
        name: "에젠다르 서곡 · 성문 수호",
        stepMs: 175,
        lead: [
          62,0,65,69, 74,0,72,69, 70,0,69,67, 65,0,64,0,
          62,0,64,65, 69,0,67,65, 64,0,62,64, 61,0,69,0,
          74,0,76,77, 81,0,79,77, 79,0,77,76, 74,0,72,0,
          70,0,72,74, 72,0,70,69, 69,0,67,64, 62,0,0,0
        ],
        counter: [
          50,0,0,57, 62,0,0,57, 58,0,0,55, 53,0,52,0,
          50,0,0,53, 57,0,0,53, 52,0,0,50, 49,0,57,0,
          62,0,0,65, 69,0,0,65, 67,0,0,64, 62,0,60,0,
          58,0,0,62, 60,0,58,57, 57,0,55,52, 50,0,0,0
        ],
        arp: [
          50,57,62,65, 50,57,62,65, 46,53,58,62, 48,55,60,64,
          50,57,62,65, 45,52,57,60, 48,55,60,64, 45,52,57,61,
          50,57,62,65, 53,60,65,69, 48,55,60,64, 50,57,62,65,
          46,53,58,62, 48,55,60,64, 45,52,57,61, 50,57,62,69
        ],
        bass: [
          38,0,38,0, 38,0,45,0, 34,0,34,0, 36,0,36,0,
          38,0,38,0, 33,0,33,0, 36,0,36,0, 33,0,45,0,
          38,0,38,45, 41,0,41,45, 36,0,36,43, 38,0,38,45,
          34,0,34,41, 36,0,36,43, 33,0,45,0, 38,0,38,0
        ],
        chords: [
          [50,57,62], [46,53,58], [48,55,60], [45,52,57],
          [50,57,62], [45,52,57], [48,55,60], [45,52,61],
          [50,57,62], [53,60,65], [48,55,60], [50,57,62],
          [46,53,58], [48,55,60], [45,52,57], [50,57,62]
        ],
        brassLead: false, choir: false, snareMarch: true
      },
      {
        name: "붉은 숲의 격전",
        stepMs: 145,
        lead: [
          64,0,67,71, 76,0,74,71, 72,0,71,69, 71,0,67,64,
          67,0,71,74, 79,0,76,74, 72,0,71,69, 71,0,66,0,
          76,0,79,83, 81,0,79,76, 74,0,76,78, 79,0,74,0,
          72,0,74,76, 74,0,72,71, 69,0,67,66, 64,0,0,0
        ],
        counter: [
          52,0,55,59, 64,0,62,59, 60,0,59,57, 59,0,55,52,
          55,0,59,62, 67,0,64,62, 60,0,59,57, 59,0,54,0,
          64,0,67,71, 69,0,67,64, 62,0,64,66, 67,0,62,0,
          60,0,62,64, 62,0,60,59, 57,0,55,54, 52,0,0,0
        ],
        arp: [
          52,59,64,67, 52,59,64,67, 48,55,60,64, 50,57,62,66,
          55,62,67,71, 55,62,67,71, 48,55,60,64, 47,54,59,63,
          52,59,64,67, 48,55,60,64, 50,57,62,66, 55,62,67,71,
          48,55,60,64, 50,57,62,66, 47,54,59,63, 52,59,64,71
        ],
        bass: [
          40,0,40,47, 40,0,47,0, 36,0,36,43, 38,0,38,45,
          43,0,43,50, 43,0,50,0, 36,0,36,43, 35,0,47,0,
          40,0,40,47, 36,0,36,43, 38,0,38,45, 43,0,43,50,
          36,0,36,43, 38,0,38,45, 35,0,47,0, 40,0,40,0
        ],
        chords: [
          [52,59,64], [48,55,60], [50,57,62], [55,62,67],
          [48,55,60], [47,54,59], [52,59,64], [48,55,60],
          [50,57,62], [55,62,67], [48,55,60], [50,57,62],
          [47,54,59], [52,59,64], [47,54,59], [52,59,64]
        ],
        brassLead: true, choir: false, snareMarch: true
      },
      {
        name: "결전 · 성전의 기사단",
        stepMs: 135,
        lead: [
          57,0,60,64, 69,0,67,64, 65,0,64,62, 64,0,60,57,
          62,0,65,69, 74,0,72,69, 67,0,65,64, 62,0,64,0,
          69,0,72,76, 81,0,79,76, 77,0,76,74, 72,0,71,0,
          69,0,72,76, 74,0,72,71, 69,0,67,64, 69,0,0,0
        ],
        counter: [
          45,0,48,52, 57,0,55,52, 53,0,52,50, 52,0,48,45,
          50,0,53,57, 62,0,60,57, 55,0,53,52, 50,0,52,0,
          57,0,60,64, 69,0,67,64, 65,0,64,62, 60,0,59,0,
          57,0,60,64, 62,0,60,59, 57,0,55,52, 57,0,0,0
        ],
        arp: [
          45,52,57,60, 45,52,57,60, 41,48,53,57, 43,50,55,59,
          50,57,62,65, 50,57,62,65, 48,55,60,64, 47,52,56,59,
          45,52,57,60, 41,48,53,57, 43,50,55,59, 48,55,60,64,
          45,52,57,60, 43,50,55,59, 40,47,52,56, 45,52,57,64
        ],
        bass: [
          33,0,33,40, 33,0,40,0, 29,0,29,36, 31,0,31,38,
          38,0,38,45, 38,0,45,0, 36,0,36,43, 35,0,40,0,
          33,0,33,40, 29,0,29,36, 31,0,31,38, 36,0,36,43,
          33,0,33,40, 31,0,31,38, 28,0,40,0, 33,0,33,0
        ],
        chords: [
          [45,52,57], [41,48,53], [43,50,55], [50,57,62],
          [48,55,60], [47,52,56], [45,52,57], [41,48,53],
          [43,50,55], [48,55,60], [45,52,57], [43,50,55],
          [40,47,52], [45,52,57], [40,47,52], [45,52,57]
        ],
        brassLead: true, choir: true, snareMarch: true
      }
    ],

    getBossTrack(name = "") {
      if (/클라크|무라가|윌리엄|엘리엇|오데논|정찰대장/.test(name)) return 1;
      return 2;
    },

    getHeroVoiceProfile(id = "") {
      const map = {
        irpen: { pitch: 1.0, rate: 1.0, female: false, select: "아가씨... 제가 반드시 지키겠습니다.", ult: "더는 물러설 수 없어... 트여라, 나의 검!", recall: "잠시 성으로 물러나겠습니다." },
        siyan: { pitch: 1.05, rate: 1.04, female: false, select: "바람이 이끄는 곳으로 갈 뿐이야.", ult: "바람과 함께 흩어져라!", recall: "잠깐 숨 좀 돌리지." },
        erna: { pitch: 1.14, rate: 0.96, female: true, select: "어둠 속에서도 별빛은 들려요...", ult: "눈부신 신의 빛이여, 강림하소서!", recall: "성소로 돌아갈게요." },
        kaizan: { pitch: 0.86, rate: 1.02, female: false, select: "하하! 피 냄새가 진동하는군!", ult: "크하하하! 전부 찢어버리겠다!!", recall: "젠장, 잠깐 숨 고르러 간다." },
        rellin: { pitch: 0.91, rate: 0.95, female: false, select: "실습을 시작해 볼까요...", ult: "일어나라, 절망의 군단들이여!", recall: "연구실로 잠시 복귀하지." },
        morgath: { pitch: 0.93, rate: 0.97, female: false, select: "자, 작은 유희를 즐겨볼까.", ult: "피의 계약이 너희를 집어삼킬 것이다!", recall: "잠시 목을 축이러 가지." },
        malek: { pitch: 0.90, rate: 0.94, female: false, select: "아~ 귀찮은데, 한 판 붙어주지 뭐.", ult: "받아라! 드래곤 크래셔!!", recall: "아이고, 배고프다. 성으로 간다!" },
        yan: { pitch: 0.87, rate: 0.93, female: false, select: "강철의 방패는 결코 무너지지 않는다.", ult: "수호의 불꽃이여, 타올라라!", recall: "전열을 재정비한다." },
        felix: { pitch: 0.98, rate: 1.02, female: false, select: "임무 확인. 선봉에 서겠습니다.", ult: "화살 폭우로 쓸어버린다! 레인 샤워!", recall: "본진으로 복귀합니다." },
        johana: { pitch: 1.12, rate: 0.98, female: true, select: "빛이 우리 모두를 인도하실 거예요.", ult: "성스러운 천상의 심판이 내립니다!", recall: "치유 성소로 돌아갑니다." },
        katana: { pitch: 1.08, rate: 1.04, female: true, select: "덫은 이미 깔아두었다. 조용히 끝내지.", ult: "숨통을 끊어주마!", recall: "그림자 속으로 물러난다." },
        illuen: { pitch: 1.14, rate: 0.97, female: true, select: "바람결에 정령들의 속삭임이 들려요.", ult: "고등 정령들이여, 부름에 응하소서!", recall: "정령의 품으로 돌아갑니다." },
        raden: { pitch: 0.96, rate: 1.0, female: false, select: "전장에 어울리는 곡 하나 연주해 볼까?", ult: "모두의 심장을 울리는 전장의 선율이다!", recall: "잠시 쉬어가자고." }
      };
      return map[id] || { pitch: 0.96, rate: 1.0, female: false, select: "전장으로 출격한다!", ult: "모든 힘을 해방한다!", recall: "본진으로 귀환한다." };
    },

    playHeroCue(id = "", isUlt = false) {
      if (this.muted || !this.ensureEngine()) return;
      const t0 = this.ctx.currentTime;
      const isFemale = id === "erna" || id === "johana";
      const f = isFemale ? (isUlt ? 587.33 : 440) : (isUlt ? 293.66 : 220);
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = isFemale ? "sine" : "triangle";
      osc.frequency.setValueAtTime(f, t0);
      osc.frequency.exponentialRampToValueAtTime(f * (isUlt ? 1.5 : 1.25), t0 + 0.18);
      g.gain.setValueAtTime(0.001, t0);
      g.gain.linearRampToValueAtTime(isUlt ? 0.09 : 0.06, t0 + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.22);
      osc.connect(g);
      g.connect(this.masterBus);
      if (this.reverbNode) g.connect(this.reverbNode);
      osc.start(t0);
      osc.stop(t0 + 0.25);
    },

    _missingVoices: {},
    _lastVoiceChoice: {},
    _getVoiceVolume(clipKey = "") {
      if (/_ult$|_enrage$|_spawn$|bonedragon|graham|^venus_/.test(clipKey)) return 0.98;
      if (/^lord_|^guard_|^royal_|^court_|^academy_/.test(clipKey)) return 0.82;
      return 0.88;
    },
    playCustomVoice(clipKey, onMissing) {
      if (!clipKey || this.muted) { if (onMissing) onMissing(); return; }
      const vol = this._getVoiceVolume(clipKey);
      const manifest = window.ESENDAR_VOICE_MANIFEST?.[clipKey];
      if (Array.isArray(manifest) && manifest.length > 0) {
        let pickIdx = Math.floor(Math.random() * manifest.length);
        if (manifest.length > 1 && this._lastVoiceChoice[clipKey] === pickIdx) {
          pickIdx = (pickIdx + 1) % manifest.length;
        }
        this._lastVoiceChoice[clipKey] = pickIdx;
        const chosen = manifest[pickIdx];
        try {
          const a = new Audio(`assets/voices/${chosen}`);
          a.volume = vol;
          a.onerror = () => { if (onMissing) onMissing(); };
          a.play().catch(() => { if (onMissing) onMissing(); });
          return;
        } catch (_) {
          if (onMissing) onMissing();
          return;
        }
      }
      if (this._missingVoices[clipKey]) { if (onMissing) onMissing(); return; }
      const tryExt = (exts, idx) => {
        if (idx >= exts.length) {
          this._missingVoices[clipKey] = true;
          if (onMissing) onMissing();
          return;
        }
        try {
          const a = new Audio(`assets/voices/${clipKey}.${exts[idx]}`);
          a.volume = vol;
          let moved = false;
          const next = () => {
            if (moved) return;
            moved = true;
            tryExt(exts, idx + 1);
          };
          a.onerror = next;
          a.play().catch(next);
        } catch (_) {
          tryExt(exts, idx + 1);
        }
      };
      tryExt(["mp3", "wav"], 0);
    },

    _lastNpcVoice: 0,
    speakNpc(clipKey, cooldownMs = 5500) {
      if (this.muted || !clipKey) return;
      const now = performance.now();
      if (now - this._lastNpcVoice < cooldownMs) return;
      this._lastNpcVoice = now;
      this.playCustomVoice(clipKey, null);
    },

    speakHero(id, kind = "select") {
      if (this.muted || !id) return;
      const now = performance.now();
      if (now - (this._lastHeroVoice || 0) < 1600) return;
      this._lastHeroVoice = now;
      const prof = this.getHeroVoiceProfile(id);
      const line = prof[kind] || prof.select;
      const sLang = window.ESENDAR_I18N?.speechLang() || "ko-KR";
      const runTts = () => {
        if ("speechSynthesis" in window) {
          try {
            const langPrefix = sLang.split("-")[0];
            const voices = window.speechSynthesis.getVoices().filter((v) => new RegExp(`^${langPrefix}`, "i").test(v.lang));
            const maleVoice = voices.find((v) => /injoon|hyunsu|bongjin|gookmin|male|남|david|mark|ichiro|keita|kangkang|pablo/i.test(v.name));
            const femaleVoice = voices.find((v) => /heami|sunhi|yuna|jiyoon|female|여|zira|aria|haruka|nanami|xiaoxiao|helena/i.test(v.name));
            if (langPrefix === "ko" && !prof.female && !maleVoice) {
              this.playHeroCue(id, kind === "ult");
              return;
            }
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(line);
            u.lang = sLang;
            if (prof.female && femaleVoice) u.voice = femaleVoice;
            else if (!prof.female && maleVoice) u.voice = maleVoice;
            u.pitch = prof.pitch;
            u.rate = prof.rate;
            u.volume = 0.84;
            window.speechSynthesis.speak(u);
            return;
          } catch (_) {}
        }
        this.playHeroCue(id, kind === "ult");
      };
      this.playCustomVoice(`${id}_${kind}`, runTts);
    },

    getBossVoiceProfile(name = "") {
      if (/제이나/.test(name)) return { pitch: 1.12, rate: 1.0, female: true, spawn: "하하 다 부숴졌네? 꺄하하! 저것도 부숴볼까?", enrage: "꺄핳! 이제 진짜 재밌어지는데?" };
      if (/르니에사/.test(name)) return { pitch: 1.15, rate: 0.96, female: true, spawn: "어리석은 자들이여, 마력의 심연을 보라.", enrage: "대기를 가르는 마법이 너희를 삼키리라!" };
      if (/본 드래곤/.test(name)) return { pitch: 0.76, rate: 0.84, female: false, spawn: "크아아아! 모든 산 자를 뼈와 재로!", enrage: "죽음의 숨결 앞에 무릎 꿇어라!" };
      if (/렐린/.test(name)) return { pitch: 0.88, rate: 0.92, female: false, spawn: "죽음은 끝이 아니지. 이제부터가 진짜다.", enrage: "일어나라, 나의 영원한 시체 군단들이여!" };
      if (/무라가/.test(name)) return { pitch: 0.79, rate: 0.89, female: false, spawn: "하하하! 저까짓 성벽, 한 방에 부숴주마!", enrage: "더 세게! 전부 짓밟아 으깨버려!" };
      if (/그라함/.test(name)) return { pitch: 0.82, rate: 0.91, female: false, spawn: "자네들은 선을 넘었어. 왕국의 이름으로 심판한다.", enrage: "전군 총공격! 에젠다르를 함락시켜라!" };
      if (/벨리르|아르벨로|몰타|그륀/.test(name)) return { pitch: 0.85, rate: 0.94, female: false, spawn: "귀족의 명예를 걸고 성문을 열어젖히겠다!", enrage: "물러서지 마라! 끝까지 밀어붙여!" };
      if (/오데논/.test(name)) return { pitch: 0.84, rate: 0.93, female: false, spawn: "저까짓 성벽, 반나절도 못 버틸 거다.", enrage: "내 대검 맛을 좀 봐야 정신을 차리겠군!" };
      if (/윌리엄/.test(name)) return { pitch: 0.90, rate: 0.98, female: false, spawn: "하루면 충분하다. 기마대, 돌격.", enrage: "속도를 높여라! 적진을 돌파한다!" };
      if (/엘리엇/.test(name)) return { pitch: 0.96, rate: 1.02, female: false, spawn: "화살 비를 피해볼 테면 피해보아라!", enrage: "한 놈도 살려보내지 마라!" };
      if (/칼데라/.test(name)) return { pitch: 0.91, rate: 1.0, female: false, spawn: "내 검을 받아낼 자, 누가 있는가.", enrage: "진정한 검극을 보여주마!" };
      if (/클라크|정찰대장/.test(name)) return { pitch: 0.93, rate: 1.0, female: false, spawn: "에젠다르는 당장 성문을 열고 투항하라!", enrage: "제법이구나! 하지만 여기서 끝이다!" };
      if (/반소른/.test(name)) return { pitch: 0.88, rate: 0.88, female: false, spawn: "...시끄럽군. 숲에서 물러나라.", enrage: "...결국 잠을 깨웠구나." };
      if (/코볼트|나흐낙/.test(name)) return { pitch: 1.04, rate: 1.04, female: false, spawn: "우리 영역에 발을 들인 대가를 치러라!", enrage: "피의 사냥을 시작하자!" };
      if (/아소르안/.test(name)) return { pitch: 0.88, rate: 0.92, female: false, spawn: "숲의 평온을 깨뜨린 자여, 자연의 심판을 받으라.", enrage: "대지의 분노가 깨어났다!" };
      if (/쟈카디/.test(name)) return { pitch: 0.92, rate: 0.96, female: false, spawn: "누가 내 고요한 구석을 건드렸는가...", enrage: "단 한 발의 쐐기로 꿰뚫어주마!" };
      if (/파수꾼/.test(name)) return { pitch: 0.94, rate: 1.0, female: false, spawn: "그림자 숲을 침범한 대가를 치러라!", enrage: "어둠에서 벗어날 수 없다!" };
      return { pitch: 0.90, rate: 0.96, female: false, spawn: `${name}, 출격한다!`, enrage: "끝까지 버텨봐라!" };
    },

    playBossCue(name = "", isEnrage = false) {
      if (this.muted || !this.ensureEngine()) return;
      const t0 = this.ctx.currentTime;
      const isDragon = /본 드래곤/.test(name);
      const isMage = /르니에사|렐린|반소른/.test(name);
      const isHeavy = /무라가|그라함|오데논|벨리르|아르벨로|몰타|그륀/.test(name);
      const baseF = isDragon ? 62 : (isHeavy ? 88 : (isMage ? 132 : 112));
      const dur = isDragon ? 0.85 : 0.55;

      // Formant-filtered dark vocal/horn resonance (distinct per boss archetype, never a pitched-down robot)
      const bp = this.ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(isMage ? 620 : 340, t0);
      bp.frequency.exponentialRampToValueAtTime(isDragon ? 190 : 520, t0 + dur);
      bp.Q.value = 2.2;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(isEnrage ? 0.16 : 0.13, t0 + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);

      [1, isEnrage ? 1.498 : 1.25].forEach((mult, i) => {
        const osc = this.ctx.createOscillator();
        osc.type = i === 0 ? "sawtooth" : "triangle";
        osc.frequency.setValueAtTime(baseF * mult, t0);
        osc.frequency.exponentialRampToValueAtTime(baseF * mult * (isDragon ? 0.68 : 0.88), t0 + dur);
        osc.connect(bp);
        osc.start(t0);
        osc.stop(t0 + dur + 0.05);
      });
      bp.connect(gain);
      gain.connect(this.masterBus);
      if (this.reverbNode) gain.connect(this.reverbNode);
    },

    getBossKey(bossName = "") {
      if (/제이나/.test(bossName)) return "jaina";
      if (/오데논/.test(bossName)) return "odenon";
      if (/윌리엄/.test(bossName)) return "william";
      if (/엘리엇/.test(bossName)) return "elliot";
      if (/그라함/.test(bossName)) return "graham";
      if (/본 드래곤/.test(bossName)) return "bonedragon";
      if (/르니에사/.test(bossName)) return "reniesa";
      if (/렐린/.test(bossName)) return "rellin_boss";
      if (/무라가/.test(bossName)) return "muraga";
      if (/벨리르|아르벨로|몰타|그륀/.test(bossName)) return "noble";
      if (/칼데라/.test(bossName)) return "caldera";
      if (/클라크|정찰대장/.test(bossName)) return "clark";
      if (/반소른/.test(bossName)) return "bansorn";
      if (/코볼트|나흐낙/.test(bossName)) return "kobold";
      return "";
    },

    speakBossKind(bossName = "", kind = "taunt") {
      if (this.muted || !bossName) return;
      const bk = this.getBossKey(bossName);
      if (bk) this.playCustomVoice(`${bk}_${kind}`, null);
    },

    speak(text, pitch = 0.92, rate = 0.98, preferFemale = null, bossName = "") {
      if (this.muted || !text) return;
      const sLang = window.ESENDAR_I18N?.speechLang() || "ko-KR";
      const bossKey = this.getBossKey(bossName);
      const runTts = () => {
        if ("speechSynthesis" in window) {
          try {
            const langPrefix = sLang.split("-")[0];
            const voices = window.speechSynthesis.getVoices().filter((v) => new RegExp(`^${langPrefix}`, "i").test(v.lang));
            const maleVoice = voices.find((v) => /injoon|hyunsu|bongjin|gookmin|male|남|david|mark|ichiro|keita|kangkang|pablo/i.test(v.name));
            const femaleVoice = voices.find((v) => /heami|sunhi|yuna|jiyoon|female|여|zira|aria|haruka|nanami|xiaoxiao|helena/i.test(v.name));

            if (langPrefix === "ko" && preferFemale === false && !maleVoice) {
              this.playBossCue(bossName, rate > 1.0);
              return;
            }

            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(text);
            u.lang = sLang;
            if (preferFemale === true && femaleVoice) u.voice = femaleVoice;
            else if (preferFemale === false && maleVoice) u.voice = maleVoice;
            u.pitch = Math.max(0.86, Math.min(1.16, pitch));
            u.rate = Math.max(0.88, Math.min(1.1, rate));
            u.volume = 0.85;
            window.speechSynthesis.speak(u);
          } catch (_) {}
        }
      };
      if (bossKey) {
        const suffix = rate > 1.0 ? "enrage" : "spawn";
        this.playCustomVoice(`${bossKey}_${suffix}`, runTts);
      } else {
        runTts();
      }
    },

    playStrings(midi, dur, vol = 0.045, sendReverb = true) {
      if (!midi || this.muted || !this.ensureEngine()) return;
      const t0 = this.ctx.currentTime;
      const f = 440 * Math.pow(2, (midi - 69) / 12);
      const lp = this.ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(1400, t0);
      lp.frequency.linearRampToValueAtTime(2200, t0 + Math.min(0.25, dur * 0.4));
      lp.frequency.exponentialRampToValueAtTime(850, t0 + dur + 0.14);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0008, t0);
      gain.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.08, dur * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.0008, t0 + dur + 0.14);
      [-6, 0, 7].forEach((det) => {
        const osc = this.ctx.createOscillator();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(f, t0);
        osc.detune.value = det;
        osc.connect(lp);
        osc.start(t0);
        osc.stop(t0 + dur + 0.18);
      });
      lp.connect(gain);
      gain.connect(this.masterBus);
      if (sendReverb && this.reverbNode) gain.connect(this.reverbNode);
    },

    playBrass(midi, dur, vol = 0.04) {
      if (!midi || this.muted || !this.ensureEngine()) return;
      const t0 = this.ctx.currentTime;
      const f = 440 * Math.pow(2, (midi - 69) / 12);
      const lp = this.ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(750, t0);
      lp.frequency.linearRampToValueAtTime(2600, t0 + 0.06);
      lp.frequency.exponentialRampToValueAtTime(1100, t0 + dur + 0.08);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0008, t0);
      gain.gain.linearRampToValueAtTime(vol, t0 + 0.035);
      gain.gain.exponentialRampToValueAtTime(0.0008, t0 + dur + 0.08);
      [-4, 5].forEach((det) => {
        const osc = this.ctx.createOscillator();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(f, t0);
        osc.detune.value = det;
        osc.connect(lp);
        osc.start(t0);
        osc.stop(t0 + dur + 0.11);
      });
      lp.connect(gain);
      gain.connect(this.masterBus);
      if (this.reverbNode) gain.connect(this.reverbNode);
    },

    playHarp(midi, dur, vol = 0.032) {
      if (!midi || this.muted || !this.ensureEngine()) return;
      const t0 = this.ctx.currentTime;
      const f = 440 * Math.pow(2, (midi - 69) / 12);
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(f, t0);
      gain.gain.setValueAtTime(0.0008, t0);
      gain.gain.linearRampToValueAtTime(vol, t0 + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0008, t0 + Math.max(0.24, dur));
      osc.connect(gain);
      gain.connect(this.masterBus);
      if (this.reverbNode) gain.connect(this.reverbNode);
      osc.start(t0);
      osc.stop(t0 + Math.max(0.26, dur) + 0.03);
    },

    playBass(midi, dur, vol = 0.062) {
      if (!midi || this.muted || !this.ensureEngine()) return;
      const t0 = this.ctx.currentTime;
      const f = 440 * Math.pow(2, (midi - 69) / 12);
      const osc = this.ctx.createOscillator();
      const lp = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(f, t0);
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(420, t0);
      gain.gain.setValueAtTime(0.0008, t0);
      gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, t0 + dur + 0.06);
      osc.connect(lp);
      lp.connect(gain);
      gain.connect(this.masterBus);
      osc.start(t0);
      osc.stop(t0 + dur + 0.09);
    },

    playBell(midi, dur, vol = 0.03) {
      if (this.muted || !this.ensureEngine()) return;
      const t0 = this.ctx.currentTime;
      const f = 440 * Math.pow(2, (midi - 69) / 12);
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, t0);
      gain.gain.setValueAtTime(0.0005, t0);
      gain.gain.linearRampToValueAtTime(vol, t0 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0005, t0 + Math.max(0.25, dur));
      osc.connect(gain);
      gain.connect(this.masterBus);
      if (this.reverbNode) gain.connect(this.reverbNode);
      osc.start(t0);
      osc.stop(t0 + Math.max(0.28, dur) + 0.03);
    },

    playChoir(midi, dur, vol = 0.024) {
      if (this.muted || !this.ensureEngine()) return;
      const t0 = this.ctx.currentTime;
      const f = 440 * Math.pow(2, (midi - 69) / 12);
      const bp = this.ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(820, t0);
      bp.Q.value = 1.6;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0005, t0);
      gain.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.22, dur * 0.3));
      gain.gain.exponentialRampToValueAtTime(0.0005, t0 + dur + 0.12);
      [-5, 6].forEach((det) => {
        const osc = this.ctx.createOscillator();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(f, t0);
        osc.detune.value = det;
        osc.connect(bp);
        osc.start(t0);
        osc.stop(t0 + dur + 0.16);
      });
      bp.connect(gain);
      gain.connect(this.masterBus);
      if (this.reverbNode) gain.connect(this.reverbNode);
    },

    playPizz(midi, vol = 0.042) {
      if (this.muted || !this.ensureEngine()) return;
      const t0 = this.ctx.currentTime;
      const f = 440 * Math.pow(2, (midi - 69) / 12);
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(f, t0);
      gain.gain.setValueAtTime(vol, t0);
      gain.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.14);
      osc.connect(gain);
      gain.connect(this.masterBus);
      if (this.reverbNode) gain.connect(this.reverbNode);
      osc.start(t0);
      osc.stop(t0 + 0.16);
    },

    playTimpani(accent = false) {
      if (this.muted || !this.ensureEngine()) return;
      const t0 = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(accent ? 128 : 98, t0);
      osc.frequency.exponentialRampToValueAtTime(48, t0 + 0.28);
      gain.gain.setValueAtTime(accent ? 0.14 : 0.09, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.34);
      osc.connect(gain);
      gain.connect(this.masterBus);
      if (this.reverbNode) gain.connect(this.reverbNode);
      osc.start(t0);
      osc.stop(t0 + 0.36);
    },

    playSnare(accent = false) {
      if (this.muted || !this.ensureEngine() || !this.noiseBuffer) return;
      const t0 = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 1900;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(accent ? 0.055 : 0.03, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.09);
      src.connect(bp);
      bp.connect(gain);
      gain.connect(this.masterBus);
      src.start(t0);
      src.stop(t0 + 0.1);
    },

    playCymbal(crash = false) {
      if (this.muted || !this.ensureEngine() || !this.noiseBuffer) return;
      const t0 = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const hp = this.ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = crash ? 5200 : 7500;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(crash ? 0.05 : 0.015, t0);
      gain.gain.exponentialRampToValueAtTime(0.0008, t0 + (crash ? 0.5 : 0.06));
      src.connect(hp);
      hp.connect(gain);
      gain.connect(this.masterBus);
      src.start(t0);
      src.stop(t0 + (crash ? 0.55 : 0.07));
    },

    _bgmAudios: {},
    _bgmMissing: {},
    _activeBgmKey: "",
    bossBgmKey: "",
    _bossBgmSet: new Set(["jaina", "rellin_boss", "bonedragon", "graham", "william", "reniesa", "muraga", "caldera", "bansorn"]),
    syncBgmAudio() {
      const wantPlay = !this.muted;
      const useBoss = this.isRunning() && this.bgmMode === "auto" && this.bossBgmKey && this._bossBgmSet.has(this.bossBgmKey) && !this._bgmMissing[`boss_${this.bossBgmKey}`];
      const targetKey = useBoss ? `boss_${this.bossBgmKey}` : `bgm_${this.bgmTrack || 0}`;
      if (!wantPlay || this._bgmMissing[targetKey]) {
        if (this._activeBgmKey && this._bgmAudios[this._activeBgmKey]) {
          this._bgmAudios[this._activeBgmKey].pause();
          this._activeBgmKey = "";
        }
        return false;
      }
      if (this._activeBgmKey !== targetKey) {
        if (this._activeBgmKey && this._bgmAudios[this._activeBgmKey]) {
          this._bgmAudios[this._activeBgmKey].pause();
        }
        if (!this._bgmAudios[targetKey]) {
          const a = new Audio(`assets/bgm/${targetKey}.mp3`);
          a.loop = true;
          a.volume = useBoss ? 0.34 : 0.30;
          a.onerror = () => { this._bgmMissing[targetKey] = true; };
          this._bgmAudios[targetKey] = a;
        }
        this._activeBgmKey = targetKey;
      }
      const cur = this._bgmAudios[targetKey];
      if (cur && cur.paused && !this._bgmMissing[targetKey]) {
        cur.play().catch(() => {});
      }
      return !this._bgmMissing[targetKey];
    },

    startBgm() {
      if (this.bgmTimer) return;
      const tick = () => {
        const tr = this.bgmTracks[this.bgmTrack] || this.bgmTracks[0];
        const usingCustomBgm = this.syncBgmAudio();
        if (!this.muted && !usingCustomBgm) {
          const fullStep = this.bgmStep % 256;
          const sec = Math.floor(fullStep / 64);
          const s = fullStep % 64;
          const stepSec = tr.stepMs / 1000;
          const isBridge = sec === 2;
          const isClimax = sec === 3;
          const isVarA = sec === 1;

          if (tr.bass[s]) {
            if (isBridge) this.playPizz(tr.bass[s] + 12, 0.04);
            else this.playBass(tr.bass[s], stepSec * 0.92, isClimax ? 0.07 : 0.058);
          }
          if (tr.arp[s]) {
            const arpNote = isBridge ? tr.arp[s] + 12 : tr.arp[s];
            this.playHarp(arpNote, stepSec * 2.1, isBridge ? 0.036 : 0.028);
            if ((isVarA || isBridge) && s % 4 === 0) this.playBell(arpNote + 12, stepSec * 2.5, 0.022);
          }
          if (tr.lead[s]) {
            let hold = 1;
            while (s + hold < 64 && tr.lead[s + hold] === 0 && hold < 4) hold++;
            const mDur = stepSec * hold * 0.96;
            const leadNote = isBridge ? tr.lead[(s + 32) % 64] || tr.lead[s] : tr.lead[s];
            if (leadNote) {
              if (isBridge) {
                this.playBell(leadNote, mDur * 1.2, 0.03);
                this.playStrings(leadNote - 12, mDur * 1.1, 0.026, true);
              } else if (isClimax || tr.brassLead) {
                this.playBrass(leadNote, mDur, isClimax ? 0.045 : 0.038);
                this.playStrings(leadNote, mDur * 1.1, 0.032, true);
              } else {
                this.playStrings(leadNote, mDur * 1.15, 0.048, true);
                if (isVarA) this.playBell(leadNote + 12, mDur, 0.018);
              }
            }
          }
          if (tr.counter && tr.counter[s]) {
            if (isBridge) this.playPizz(tr.counter[s] + 12, 0.03);
            else if (isVarA || isClimax) this.playStrings(tr.counter[s], stepSec * 1.85, 0.026, true);
          }
          if (s % 4 === 0) {
            const chord = tr.chords[Math.floor(s / 4) % tr.chords.length];
            chord.forEach((cf, ci) => {
              this.playStrings(cf, stepSec * 3.85, isBridge ? 0.015 : 0.02, true);
              if ((isBridge || isClimax || tr.choir) && ci < 2) {
                this.playChoir(cf + (isBridge ? 12 : 0), stepSec * 3.9, 0.018);
              }
            });
          }
          if (s === 0 || s === 32) {
            this.playTimpani(!isBridge);
            if (!isBridge || s === 0) this.playCymbal(true);
          } else if (!isBridge && s % 8 === 0) {
            this.playTimpani(false);
          }
          if (!isBridge && (tr.snareMarch || isClimax)) {
            if (s % 4 === 2) this.playSnare(true);
            else if (s % 8 === 7 || (s >= 60 && s % 2 === 1)) this.playSnare(s === 63);
          } else if (isBridge && s >= 60) {
            this.playSnare(s === 63);
          }
          if (!isBridge && s % 2 === 1) this.playCymbal(false);

          this.bgmStep = (this.bgmStep + 1) % 256;
        }
        this.bgmTimer = setTimeout(tick, tr.stepMs);
      };
      tick();
    }
  };
  return sys;
})();
