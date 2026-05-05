const lessons = [
  {
    id: "daily",
    title: "Daily Essentials",
    subtitle: "Greetings and common replies",
    accent: "teal",
    terms: [
      {
        hanzi: "你好",
        pinyin: "nǐ hǎo",
        plain: "ni hao",
        english: "hello",
        example: "你好，我叫 Ben。",
        tones: [3, 3],
        components: [
          ["你", "person + you"],
          ["好", "good; common greeting component"]
        ]
      },
      {
        hanzi: "谢谢",
        pinyin: "xiè xie",
        plain: "xie xie",
        english: "thank you",
        example: "谢谢你的帮助。",
        tones: [4, 0],
        components: [
          ["讠", "speech radical"],
          ["射", "phonetic component"]
        ]
      },
      {
        hanzi: "再见",
        pinyin: "zài jiàn",
        plain: "zai jian",
        english: "goodbye",
        example: "明天再见。",
        tones: [4, 4],
        components: [
          ["再", "again"],
          ["见", "to see"]
        ]
      },
      {
        hanzi: "请",
        pinyin: "qǐng",
        plain: "qing",
        english: "please",
        example: "请坐。",
        tones: [3],
        components: [
          ["讠", "speech radical"],
          ["青", "phonetic component"]
        ]
      },
      {
        hanzi: "对不起",
        pinyin: "duì bu qǐ",
        plain: "dui bu qi",
        english: "sorry",
        example: "对不起，我迟到了。",
        tones: [4, 0, 3],
        components: [
          ["对", "toward; correct"],
          ["起", "rise; begin"]
        ]
      }
    ]
  },
  {
    id: "food",
    title: "Food Market",
    subtitle: "Ordering and shopping",
    accent: "coral",
    terms: [
      {
        hanzi: "水",
        pinyin: "shuǐ",
        plain: "shui",
        english: "water",
        example: "我要一杯水。",
        tones: [3],
        components: [["水", "water radical and character"]]
      },
      {
        hanzi: "茶",
        pinyin: "chá",
        plain: "cha",
        english: "tea",
        example: "你喝茶吗？",
        tones: [2],
        components: [
          ["艹", "grass radical"],
          ["人", "person component"],
          ["木", "wood component"]
        ]
      },
      {
        hanzi: "米饭",
        pinyin: "mǐ fàn",
        plain: "mi fan",
        english: "rice",
        example: "米饭很好吃。",
        tones: [3, 4],
        components: [
          ["米", "rice grain"],
          ["饭", "meal; cooked rice"]
        ]
      },
      {
        hanzi: "多少钱",
        pinyin: "duō shao qián",
        plain: "duo shao qian",
        english: "how much money",
        example: "这个多少钱？",
        tones: [1, 0, 2],
        components: [
          ["多", "many"],
          ["少", "few"],
          ["钱", "money"]
        ]
      },
      {
        hanzi: "好吃",
        pinyin: "hǎo chī",
        plain: "hao chi",
        english: "tasty",
        example: "这个菜很好吃。",
        tones: [3, 1],
        components: [
          ["好", "good"],
          ["吃", "eat"]
        ]
      }
    ]
  },
  {
    id: "travel",
    title: "Travel Basics",
    subtitle: "Moving through a city",
    accent: "blue",
    terms: [
      {
        hanzi: "车站",
        pinyin: "chē zhàn",
        plain: "che zhan",
        english: "station",
        example: "车站在哪里？",
        tones: [1, 4],
        components: [
          ["车", "vehicle"],
          ["站", "station; stand"]
        ]
      },
      {
        hanzi: "地铁",
        pinyin: "dì tiě",
        plain: "di tie",
        english: "subway",
        example: "我坐地铁去学校。",
        tones: [4, 3],
        components: [
          ["地", "ground"],
          ["铁", "iron"]
        ]
      },
      {
        hanzi: "左边",
        pinyin: "zuǒ biān",
        plain: "zuo bian",
        english: "left side",
        example: "银行在左边。",
        tones: [3, 1],
        components: [
          ["左", "left"],
          ["边", "side"]
        ]
      },
      {
        hanzi: "右边",
        pinyin: "yòu biān",
        plain: "you bian",
        english: "right side",
        example: "商店在右边。",
        tones: [4, 1],
        components: [
          ["右", "right"],
          ["边", "side"]
        ]
      },
      {
        hanzi: "机场",
        pinyin: "jī chǎng",
        plain: "ji chang",
        english: "airport",
        example: "机场很远。",
        tones: [1, 3],
        components: [
          ["机", "machine"],
          ["场", "place"]
        ]
      }
    ]
  },
  {
    id: "people",
    title: "People",
    subtitle: "Family and identity",
    accent: "gold",
    terms: [
      {
        hanzi: "朋友",
        pinyin: "péng you",
        plain: "peng you",
        english: "friend",
        example: "她是我的朋友。",
        tones: [2, 0],
        components: [
          ["朋", "companion"],
          ["友", "friend"]
        ]
      },
      {
        hanzi: "老师",
        pinyin: "lǎo shī",
        plain: "lao shi",
        english: "teacher",
        example: "老师说得很快。",
        tones: [3, 1],
        components: [
          ["老", "old; respected"],
          ["师", "teacher; master"]
        ]
      },
      {
        hanzi: "学生",
        pinyin: "xué sheng",
        plain: "xue sheng",
        english: "student",
        example: "我是中文学生。",
        tones: [2, 0],
        components: [
          ["学", "study"],
          ["生", "life; student suffix"]
        ]
      },
      {
        hanzi: "家",
        pinyin: "jiā",
        plain: "jia",
        english: "home; family",
        example: "我家有四个人。",
        tones: [1],
        components: [
          ["宀", "roof radical"],
          ["豕", "pig component"]
        ]
      },
      {
        hanzi: "名字",
        pinyin: "míng zi",
        plain: "ming zi",
        english: "name",
        example: "你的名字是什么？",
        tones: [2, 0],
        components: [
          ["名", "name"],
          ["字", "character; word"]
        ]
      }
    ]
  }
];

const toneReference = [
  { tone: 1, label: "First tone", pinyin: "mā", detail: "high and level", points: [4.5, 4.5, 4.5, 4.5] },
  { tone: 2, label: "Second tone", pinyin: "má", detail: "rising", points: [2.4, 3.1, 3.8, 4.5] },
  { tone: 3, label: "Third tone", pinyin: "mǎ", detail: "low dipping", points: [2.2, 1.2, 1.8, 3.1] },
  { tone: 4, label: "Fourth tone", pinyin: "mà", detail: "sharp falling", points: [4.7, 3.4, 2.2, 1] },
  { tone: 0, label: "Neutral tone", pinyin: "ma", detail: "short and light", points: [2.8, 2.8, 2.8, 2.8] }
];

const els = {
  lessonTitle: document.querySelector("#lessonTitle"),
  lessonTabs: document.querySelector("#lessonTabs"),
  navItems: document.querySelectorAll(".nav-item"),
  views: document.querySelectorAll("[data-view-panel]"),
  searchInput: document.querySelector("#searchInput"),
  knownCount: document.querySelector("#knownCount"),
  streakCount: document.querySelector("#streakCount"),
  resetProgress: document.querySelector("#resetProgress"),
  cardHanzi: document.querySelector("#cardHanzi"),
  cardPinyin: document.querySelector("#cardPinyin"),
  cardEnglish: document.querySelector("#cardEnglish"),
  cardExample: document.querySelector("#cardExample"),
  characterFocus: document.querySelector("#characterFocus"),
  speakCard: document.querySelector("#speakCard"),
  prevCard: document.querySelector("#prevCard"),
  markKnown: document.querySelector("#markKnown"),
  nextCard: document.querySelector("#nextCard"),
  deckCount: document.querySelector("#deckCount"),
  progressRing: document.querySelector("#progressRing"),
  termList: document.querySelector("#termList"),
  quizPrompt: document.querySelector("#quizPrompt"),
  quizTarget: document.querySelector("#quizTarget"),
  answerGrid: document.querySelector("#answerGrid"),
  quizFeedback: document.querySelector("#quizFeedback"),
  newQuiz: document.querySelector("#newQuiz"),
  accuracyValue: document.querySelector("#accuracyValue"),
  accuracyBar: document.querySelector("#accuracyBar"),
  correctCount: document.querySelector("#correctCount"),
  attemptCount: document.querySelector("#attemptCount"),
  toneWord: document.querySelector("#toneWord"),
  toneCanvas: document.querySelector("#toneCanvas"),
  toneOptions: document.querySelector("#toneOptions"),
  toneFeedback: document.querySelector("#toneFeedback"),
  speakTone: document.querySelector("#speakTone"),
  toneKeyList: document.querySelector("#toneKeyList"),
  writeChar: document.querySelector("#writeChar"),
  ghostChar: document.querySelector("#ghostChar"),
  writingCanvas: document.querySelector("#writingCanvas"),
  clearPad: document.querySelector("#clearPad"),
  nextWrite: document.querySelector("#nextWrite"),
  componentTitle: document.querySelector("#componentTitle"),
  componentList: document.querySelector("#componentList")
};

const storeKey = "mandarin-studio-progress";
const allTerms = lessons.flatMap((lesson) => lesson.terms.map((term) => ({ ...term, lessonId: lesson.id })));

let state = {
  lessonId: lessons[0].id,
  cardIndex: 0,
  writeIndex: 0,
  toneTerm: allTerms[0],
  quizTerm: allTerms[0],
  quizMode: "english",
  correct: 0,
  attempts: 0,
  streak: 0,
  known: {},
  query: ""
};

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey));
    if (saved && typeof saved === "object") {
      state = { ...state, ...saved, known: saved.known || {} };
    }
  } catch {
    localStorage.removeItem(storeKey);
  }
}

function saveProgress() {
  const { lessonId, cardIndex, writeIndex, correct, attempts, streak, known } = state;
  localStorage.setItem(storeKey, JSON.stringify({ lessonId, cardIndex, writeIndex, correct, attempts, streak, known }));
}

function currentLesson() {
  return lessons.find((lesson) => lesson.id === state.lessonId) || lessons[0];
}

function currentTerms() {
  const lesson = currentLesson();
  const query = state.query.trim().toLowerCase();
  if (!query) return lesson.terms;
  return lesson.terms.filter((term) => {
    return [term.hanzi, term.pinyin, term.plain, term.english, term.example]
      .join(" ")
      .toLowerCase()
      .includes(query);
  });
}

function termKey(term) {
  return `${term.hanzi}-${term.pinyin}`;
}

function activeTerm() {
  const terms = currentTerms();
  if (!terms.length) return currentLesson().terms[0];
  return terms[state.cardIndex % terms.length];
}

function toneName(tone) {
  const found = toneReference.find((item) => item.tone === tone);
  return found ? found.label : "Tone";
}

function tonePattern(term) {
  return term.tones.map((tone) => (tone === 0 ? "neutral" : tone)).join(" · ");
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  utterance.rate = 0.82;
  window.speechSynthesis.speak(utterance);
}

function setFeedback(element, message, kind) {
  element.textContent = message;
  element.classList.toggle("is-good", kind === "good");
  element.classList.toggle("is-bad", kind === "bad");
}

function renderShell() {
  els.lessonTabs.innerHTML = lessons
    .map((lesson) => {
      const knownInLesson = lesson.terms.filter((term) => state.known[termKey(term)]).length;
      return `
        <button class="lesson-tab ${lesson.id === state.lessonId ? "is-active" : ""}" type="button" data-lesson="${lesson.id}">
          <strong>${lesson.title}</strong>
          <span>${knownInLesson}/${lesson.terms.length} known · ${lesson.subtitle}</span>
        </button>
      `;
    })
    .join("");

  els.lessonTabs.querySelectorAll("[data-lesson]").forEach((button) => {
    button.addEventListener("click", () => {
      state.lessonId = button.dataset.lesson;
      state.cardIndex = 0;
      saveProgress();
      renderAll();
    });
  });

  els.lessonTitle.textContent = currentLesson().title;
  els.knownCount.textContent = Object.keys(state.known).length;
  els.streakCount.textContent = state.streak;
}

function renderStudy() {
  const terms = currentTerms();
  const term = activeTerm();
  const known = Boolean(state.known[termKey(term)]);
  const lesson = currentLesson();
  const knownInLesson = lesson.terms.filter((item) => state.known[termKey(item)]).length;
  const pct = lesson.terms.length ? Math.round((knownInLesson / lesson.terms.length) * 100) : 0;

  els.cardHanzi.textContent = term.hanzi;
  els.cardPinyin.textContent = term.pinyin;
  els.cardEnglish.textContent = term.english;
  els.cardExample.textContent = term.example;
  els.deckCount.textContent = `${terms.length} ${terms.length === 1 ? "term" : "terms"}`;
  els.markKnown.textContent = known ? "Known" : "Mark Known";
  els.prevCard.disabled = !terms.length;
  els.nextCard.disabled = !terms.length;
  els.markKnown.disabled = !terms.length;
  els.progressRing.style.setProperty("--progress", `${pct * 3.6}deg`);
  els.progressRing.dataset.label = `${pct}%`;

  els.characterFocus.innerHTML = [...term.hanzi]
    .filter((char) => /[\u3400-\u9fff]/.test(char))
    .map((char) => `<div class="character-tile">${char}</div>`)
    .join("");

  if (!terms.length) {
    els.termList.innerHTML = `<div class="term-row"><span class="term-char">无</span><span class="term-meta"><strong>No matches</strong><span>Try another search</span></span><span class="term-check">-</span></div>`;
    return;
  }

  els.termList.innerHTML = terms
    .map((item, index) => {
      const isActive = item.hanzi === term.hanzi && item.pinyin === term.pinyin;
      const isKnown = Boolean(state.known[termKey(item)]);
      return `
        <button class="term-row ${isActive ? "is-active" : ""} ${isKnown ? "is-known" : ""}" type="button" data-index="${index}">
          <span class="term-char">${item.hanzi}</span>
          <span class="term-meta">
            <strong>${item.pinyin}</strong>
            <span>${item.english}</span>
          </span>
          <span class="term-check">${isKnown ? "✓" : ""}</span>
        </button>
      `;
    })
    .join("");

  els.termList.querySelectorAll("[data-index]").forEach((button) => {
    button.addEventListener("click", () => {
      state.cardIndex = Number(button.dataset.index);
      saveProgress();
      renderStudy();
      renderWriting();
    });
  });
}

function makeQuiz() {
  const pool = shuffle(allTerms);
  state.quizTerm = pool[0];
  state.quizMode = Math.random() > 0.5 ? "english" : "hanzi";
  renderQuiz();
}

function renderQuiz() {
  const term = state.quizTerm;
  const wantsEnglish = state.quizMode === "english";
  const choices = shuffle([
    term,
    ...shuffle(allTerms.filter((item) => item.hanzi !== term.hanzi)).slice(0, 3)
  ]);

  els.quizPrompt.textContent = wantsEnglish ? "Choose the meaning" : "Choose the Chinese";
  els.quizTarget.textContent = wantsEnglish ? term.hanzi : term.english;
  els.answerGrid.innerHTML = choices
    .map((choice) => {
      const label = wantsEnglish ? choice.english : choice.hanzi;
      return `<button class="answer-button" type="button" data-answer="${termKey(choice)}">${label}</button>`;
    })
    .join("");

  setFeedback(els.quizFeedback, "", "");
  els.answerGrid.querySelectorAll(".answer-button").forEach((button) => {
    button.addEventListener("click", () => answerQuiz(button));
  });
  renderScores();
}

function answerQuiz(button) {
  const selected = button.dataset.answer;
  const correctKey = termKey(state.quizTerm);
  const isCorrect = selected === correctKey;

  state.attempts += 1;
  if (isCorrect) {
    state.correct += 1;
    state.streak += 1;
    state.known[correctKey] = true;
    button.classList.add("is-correct");
    setFeedback(els.quizFeedback, `Correct: ${state.quizTerm.pinyin} means ${state.quizTerm.english}.`, "good");
  } else {
    state.streak = 0;
    button.classList.add("is-wrong");
    const correctButton = els.answerGrid.querySelector(`[data-answer="${CSS.escape(correctKey)}"]`);
    if (correctButton) correctButton.classList.add("is-correct");
    setFeedback(els.quizFeedback, `Answer: ${state.quizTerm.hanzi} · ${state.quizTerm.pinyin} · ${state.quizTerm.english}.`, "bad");
  }

  els.answerGrid.querySelectorAll(".answer-button").forEach((item) => {
    item.disabled = true;
  });
  saveProgress();
  renderScores();
  renderShell();
}

function renderScores() {
  const accuracy = state.attempts ? Math.round((state.correct / state.attempts) * 100) : 0;
  els.accuracyValue.textContent = `${accuracy}%`;
  els.accuracyBar.style.width = `${accuracy}%`;
  els.correctCount.textContent = state.correct;
  els.attemptCount.textContent = state.attempts;
}

function drawTone(term) {
  const canvas = els.toneCanvas;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#fbfcfa";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "#d7dde1";
  ctx.lineWidth = 2;
  for (let i = 1; i <= 4; i += 1) {
    const y = (height / 5) * i;
    ctx.beginPath();
    ctx.moveTo(28, y);
    ctx.lineTo(width - 28, y);
    ctx.stroke();
  }

  const syllables = term.tones.length || 1;
  const segment = (width - 70) / syllables;
  term.tones.forEach((tone, syllableIndex) => {
    const ref = toneReference.find((item) => item.tone === tone) || toneReference[4];
    const startX = 35 + syllableIndex * segment;
    const points = ref.points.map((level, pointIndex) => {
      const x = startX + (segment / (ref.points.length - 1)) * pointIndex;
      const y = height - 34 - (level / 5) * (height - 68);
      return [x, y];
    });

    ctx.strokeStyle = ["#157f78", "#d95d4f", "#3269a8", "#b77a19"][syllableIndex % 4];
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    points.forEach(([x, y], index) => {
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    ctx.fillStyle = "#17212b";
    ctx.font = "700 18px system-ui";
    ctx.textAlign = "center";
    ctx.fillText(tone === 0 ? "neutral" : `tone ${tone}`, startX + segment / 2, height - 12);
  });
}

function makeToneQuestion() {
  state.toneTerm = shuffle(allTerms)[0];
  renderTones();
}

function renderTones() {
  const term = state.toneTerm;
  const correct = tonePattern(term);
  const options = shuffle([
    correct,
    tonePattern(shuffle(allTerms.filter((item) => tonePattern(item) !== correct))[0]),
    tonePattern(shuffle(allTerms.filter((item) => item.tones.length === term.tones.length && tonePattern(item) !== correct))[0] || allTerms[1]),
    term.tones.map(() => "1").join(" · ")
  ]).filter((value, index, array) => array.indexOf(value) === index).slice(0, 4);

  els.toneWord.textContent = `${term.hanzi} · ${term.pinyin}`;
  els.toneOptions.innerHTML = options
    .map((option) => `<button class="tone-button" type="button" data-tone="${option}">${option}</button>`)
    .join("");
  setFeedback(els.toneFeedback, "", "");
  drawTone(term);

  els.toneOptions.querySelectorAll(".tone-button").forEach((button) => {
    button.addEventListener("click", () => {
      const isCorrect = button.dataset.tone === correct;
      button.classList.add(isCorrect ? "is-correct" : "is-wrong");
      if (!isCorrect) {
        const correctButton = els.toneOptions.querySelector(`[data-tone="${CSS.escape(correct)}"]`);
        if (correctButton) correctButton.classList.add("is-correct");
      }
      state.streak = isCorrect ? state.streak + 1 : 0;
      if (isCorrect) state.known[termKey(term)] = true;
      setFeedback(els.toneFeedback, isCorrect ? `Correct: ${correct}.` : `Tone pattern: ${correct}.`, isCorrect ? "good" : "bad");
      els.toneOptions.querySelectorAll(".tone-button").forEach((item) => {
        item.disabled = true;
      });
      saveProgress();
      renderShell();
    });
  });
}

function renderToneReference() {
  els.toneKeyList.innerHTML = toneReference
    .map((item) => `
      <div class="tone-key-row">
        <strong>${item.pinyin} · ${item.label}</strong>
        <span>${item.detail}</span>
      </div>
    `)
    .join("");
}

function setupWritingCanvas() {
  const canvas = els.writingCanvas;
  const ctx = canvas.getContext("2d");
  let drawing = false;
  let lastPoint = null;

  function fitPoint(event) {
    const rect = canvas.getBoundingClientRect();
    const source = event.touches ? event.touches[0] : event;
    return {
      x: ((source.clientX - rect.left) / rect.width) * canvas.width,
      y: ((source.clientY - rect.top) / rect.height) * canvas.height
    };
  }

  function start(event) {
    event.preventDefault();
    drawing = true;
    lastPoint = fitPoint(event);
  }

  function move(event) {
    if (!drawing) return;
    event.preventDefault();
    const point = fitPoint(event);
    ctx.strokeStyle = "#17212b";
    ctx.lineWidth = 18;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(lastPoint.x, lastPoint.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
    lastPoint = point;
  }

  function end() {
    drawing = false;
    lastPoint = null;
  }

  canvas.addEventListener("mousedown", start);
  canvas.addEventListener("mousemove", move);
  window.addEventListener("mouseup", end);
  canvas.addEventListener("touchstart", start, { passive: false });
  canvas.addEventListener("touchmove", move, { passive: false });
  window.addEventListener("touchend", end);
}

function clearWritingPad() {
  const ctx = els.writingCanvas.getContext("2d");
  ctx.clearRect(0, 0, els.writingCanvas.width, els.writingCanvas.height);
}

function renderWriting() {
  const chars = [...new Set(currentLesson().terms.flatMap((term) => [...term.hanzi].filter((char) => /[\u3400-\u9fff]/.test(char))))];
  const char = chars[state.writeIndex % chars.length] || "你";
  const term = currentLesson().terms.find((item) => item.hanzi.includes(char)) || activeTerm();
  els.writeChar.textContent = char;
  els.ghostChar.textContent = char;
  els.componentTitle.textContent = `${term.hanzi} parts`;
  els.componentList.innerHTML = term.components
    .map(([part, detail]) => `
      <div class="component-row">
        <strong>${part}</strong>
        <span>${detail}</span>
      </div>
    `)
    .join("");
}

function showView(view) {
  els.navItems.forEach((item) => {
    item.classList.toggle("is-active", item.dataset.view === view);
  });
  els.views.forEach((panel) => {
    panel.classList.toggle("is-visible", panel.dataset.viewPanel === view);
  });
  if (view === "tones") drawTone(state.toneTerm);
}

function bindEvents() {
  els.navItems.forEach((button) => {
    button.addEventListener("click", () => showView(button.dataset.view));
  });

  els.searchInput.addEventListener("input", (event) => {
    state.query = event.target.value;
    state.cardIndex = 0;
    renderStudy();
  });

  els.prevCard.addEventListener("click", () => {
    const terms = currentTerms();
    if (!terms.length) return;
    state.cardIndex = (state.cardIndex - 1 + terms.length) % terms.length;
    saveProgress();
    renderStudy();
  });

  els.nextCard.addEventListener("click", () => {
    const terms = currentTerms();
    if (!terms.length) return;
    state.cardIndex = (state.cardIndex + 1) % terms.length;
    saveProgress();
    renderStudy();
  });

  els.markKnown.addEventListener("click", () => {
    if (!currentTerms().length) return;
    const term = activeTerm();
    const key = termKey(term);
    if (state.known[key]) delete state.known[key];
    else state.known[key] = true;
    saveProgress();
    renderAll();
  });

  els.speakCard.addEventListener("click", () => speak(activeTerm().hanzi));
  els.speakTone.addEventListener("click", () => speak(state.toneTerm.hanzi));
  els.newQuiz.addEventListener("click", makeQuiz);
  els.clearPad.addEventListener("click", clearWritingPad);
  els.nextWrite.addEventListener("click", () => {
    state.writeIndex += 1;
    clearWritingPad();
    saveProgress();
    renderWriting();
  });
  els.resetProgress.addEventListener("click", () => {
    const confirmed = window.confirm("Reset progress and session scores?");
    if (!confirmed) return;
    state.known = {};
    state.correct = 0;
    state.attempts = 0;
    state.streak = 0;
    localStorage.removeItem(storeKey);
    renderAll();
  });
}

function renderAll() {
  renderShell();
  renderStudy();
  renderScores();
  renderTones();
  renderToneReference();
  renderWriting();
}

loadProgress();
bindEvents();
setupWritingCanvas();
makeQuiz();
makeToneQuestion();
renderAll();
