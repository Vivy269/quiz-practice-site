/* ============================================================
 * 题库练习 · 纯前端实现
 * - 题库解析：文本 / JSON / CSV
 * - 随机打乱：题目顺序 + 选项顺序（记录原始下标，保证判分正确）
 * - 数据持久化：localStorage
 * ============================================================ */
(function () {
  'use strict';

  var STORAGE_KEY = 'quiz-practice.bank.v1';
  var BANK_META_KEY = 'quiz-practice.bank-meta.v1';
  var WRONGBOOK_KEY = 'quiz-practice.wrongbook.v1';
  var RECORDS_KEY = 'quiz-practice.records.v1';
  var PROGRESS_KEY = 'quiz-practice.progress.v1';
  var MODE_KEY = 'quiz-practice.mode.v1';
  var PRESET_AUTOLOAD_KEY = 'quiz-practice.preset.autoload.v1';
  var LEGACY_PRESET_AUTOLOAD_KEYS = [
    'quiz-practice.preset.network.v1',
    'quiz-practice.preset.software-engineering.v1'
  ];
  var DEFAULT_PRESET_ID = 'linux';
  var MAX_RECORDS = 30;
  var LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  var MAX_FILE_BYTES = 5 * 1024 * 1024;
  var OCR_LOCAL_SCRIPT = 'vendor/tesseract/tesseract.min.js';
  var OCR_CDN_SCRIPT = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
  var OCR_MAX_BYTES = 12 * 1024 * 1024;
  var ocrBusy = false;
  var ocrScriptPromise = null;
  var ocrEngineSource = '';

  /** @type {Array<{stem:string, type?:string, options?:string[], answerIndex?:number, answers?:string[][], explanation?:string}>} */
  var bank = [];
  var activeBank = [];
  var bankMeta = { source: '', updatedAt: 0, presetId: '', presetVersion: 0 };
  var wrongbook = [];
  var practiceRecords = [];
  var storageIssueShown = false;
  /** @type {null|{items:Array<{qi:number,optOrder:number[]}>, answers:Array<number|string[]|null>, judged:Array<boolean|null>, index:number, fixed:boolean, mode:string, source:string, startedAt:number, finishedAt:number|null}} */
  var session = null;
  var submitArmed = false;
  var toastTimer = null;

  function $(selector) {
    return document.querySelector(selector);
  }

  function esc(value) {
    return String(value === null || value === undefined ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function stripBOM(text) {
    return String(text || '').replace(/^\uFEFF/, '');
  }

  function shuffle(list) {
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }
    return list;
  }

  function formatDuration(ms) {
    var totalSeconds = Math.max(0, Math.round(ms / 1000));
    var minutes = Math.floor(totalSeconds / 60);
    var seconds = totalSeconds % 60;
    if (minutes <= 0) return seconds + ' 秒';
    return minutes + ' 分 ' + seconds + ' 秒';
  }

  /* ---------------- 题型与判分辅助 ---------------- */
  var TYPE_LABELS = { choice: '选择题', fill: '填空题', judgment: '判断题' };
  var JUDGMENT_OPTIONS = ['正确', '错误'];
  var TYPE_ALIASES = {
    choice: 'choice', '选择题': 'choice', '单选': 'choice', '单选题': 'choice', single: 'choice',
    fill: 'fill', '填空题': 'fill', '填空': 'fill', blank: 'fill',
    judgment: 'judgment', judgement: 'judgment', '判断题': 'judgment', '判断': 'judgment',
    truefalse: 'judgment', tf: 'judgment'
  };

  function normalizeQuestionType(rawType) {
    var key = String(rawType === null || rawType === undefined ? '' : rawType).trim().toLowerCase();
    if (!key) return '';
    return TYPE_ALIASES[key] || 'invalid';
  }

  function questionType(question) {
    if (!question) return 'choice';
    if (question.type === 'fill') return 'fill';
    if (question.type === 'judgment') return 'judgment';
    return 'choice';
  }

  function typeLabel(type) {
    return TYPE_LABELS[type] || '选择题';
  }

  function countStemBlanks(stem) {
    var text = String(stem || '');
    var count = (text.match(/_{2,}/g) || []).length + (text.match(/\{\}/g) || []).length;
    return count > 0 ? count : 1;
  }

  function normalizeAnswerText(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/[\uFF01-\uFF5E]/g, function (ch) {
        return String.fromCharCode(ch.charCodeAt(0) - 0xFEE0);
      })
      .replace(/\s+/g, '')
      .toLowerCase();
  }

  function isFillQuestion(question) {
    return questionType(question) === 'fill';
  }

  /** 带选项池的填空题：每个空从自己的选项池中选择一个答案 */
  function isSelectFill(question) {
    return isFillQuestion(question) &&
      Array.isArray(question.blankOptions) &&
      question.blankOptions.length > 0;
  }

  function isJudgmentQuestion(question) {
    return questionType(question) === 'judgment';
  }

  function isAnswerEmpty(answer) {
    if (answer === null || answer === undefined) return true;
    if (Array.isArray(answer)) {
      return answer.every(function (item) {
        return String(item === null || item === undefined ? '' : item).trim() === '';
      });
    }
    return false;
  }

  /** 填空题：所有非空输入与各空答案做一一匹配（顺序不敏感，重复答案按数量匹配） */
  function matchFillAnswers(question, answer) {
    var blanks = question.blanks || question.answers || [];
    var typed = (Array.isArray(answer) ? answer : [])
      .map(normalizeAnswerText)
      .filter(function (value) { return value !== ''; });

    if (!blanks.length || typed.length !== blanks.length) return null;

    var acceptedList = blanks.map(function (group) {
      return (Array.isArray(group) ? group : [group]).map(normalizeAnswerText).filter(Boolean);
    });
    var used = new Array(typed.length).fill(false);
    var assignment = new Array(blanks.length).fill(-1);

    function matchFrom(blankIndex) {
      if (blankIndex >= acceptedList.length) return true;
      for (var i = 0; i < typed.length; i++) {
        if (used[i]) continue;
        if (acceptedList[blankIndex].indexOf(typed[i]) < 0) continue;
        used[i] = true;
        assignment[blankIndex] = i;
        if (matchFrom(blankIndex + 1)) return true;
        used[i] = false;
        assignment[blankIndex] = -1;
      }
      return false;
    }

    if (!matchFrom(0)) return null;
    return {
      assignment: assignment,
      typed: typed
    };
  }

  /** 带选项池的填空：每空对应固定答案，顺序不可互换；unordered 为真时按集合匹配 */
  function matchSelectFillAnswers(question, answer) {
    var blanks = question.blanks || [];
    var typed = (Array.isArray(answer) ? answer : []);
    if (!blanks.length || typed.length !== blanks.length) return null;

    if (question.unordered) {
      var expected = blanks.map(function (group) {
        var first = Array.isArray(group) ? group[0] : group;
        return normalizeAnswerText(first);
      }).sort();
      var actual = typed.map(normalizeAnswerText).sort();
      for (var k = 0; k < expected.length; k++) {
        if (!actual[k] || expected[k] !== actual[k]) return null;
      }
      return {
        assignment: typed.map(function (_, index) { return index; }),
        typed: typed.map(function (item) { return String(item === null || item === undefined ? '' : item); })
      };
    }

    var assignment = [];
    for (var i = 0; i < blanks.length; i++) {
      var group = Array.isArray(blanks[i]) ? blanks[i] : [blanks[i]];
      var accepted = group.map(normalizeAnswerText).filter(Boolean);
      var value = normalizeAnswerText(typed[i]);
      if (!value || accepted.indexOf(value) < 0) return null;
      assignment.push(i);
    }
    return {
      assignment: assignment,
      typed: typed.map(function (item) { return String(item === null || item === undefined ? '' : item); })
    };
  }

  function isAnswerCorrect(question, answer) {
    if (isFillQuestion(question)) {
      return isSelectFill(question)
        ? matchSelectFillAnswers(question, answer) !== null
        : matchFillAnswers(question, answer) !== null;
    }
    return answer === question.answerIndex;
  }

  function toast(message, tone) {
    var box = $('#toast');
    box.textContent = message;
    box.className = 'toast show' + (tone === 'err' ? ' err' : '');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      box.className = 'toast';
    }, 2800);
  }

  /* ============================================================
   * 〇、本地存储 · 错题本 · 练习记录
   * ============================================================ */
  function reportStorageIssue(action, error) {
    var detail = error && error.message ? error.message : '未知错误';
    var message = '本地存储' + action + '失败：' + detail +
      '。可能是浏览器隐私模式限制或存储空间不足，本次修改可能无法保留，建议导出数据或清理浏览器存储后重试。';
    var banner = $('#storage-warning');
    if (banner) {
      banner.textContent = message;
      banner.classList.remove('hidden');
    }
    if (!storageIssueShown) {
      storageIssueShown = true;
      toast('本地存储' + action + '失败', 'err');
    }
    console.warn('[storage] ' + action + '失败：', error);
  }

  function storageAvailable() {
    try {
      if (!window.localStorage) return false;
      var probe = '__quiz_probe__';
      window.localStorage.setItem(probe, '1');
      window.localStorage.removeItem(probe);
      return true;
    } catch (error) {
      return false;
    }
  }

  function readJSON(key, fallback) {
    try {
      if (!window.localStorage) throw new Error('当前浏览器不可用 localStorage');
      var raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed === null || parsed === undefined ? fallback : parsed;
    } catch (error) {
      reportStorageIssue('读取', error);
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      if (!window.localStorage) throw new Error('当前浏览器不可用 localStorage');
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      reportStorageIssue('写入', error);
      return false;
    }
  }

  function loadMetadata() {
    var meta = readJSON(BANK_META_KEY, null);
    bankMeta = {
      source: meta && typeof meta.source === 'string' ? meta.source : '',
      updatedAt: meta && typeof meta.updatedAt === 'number' ? meta.updatedAt : 0,
      presetId: meta && typeof meta.presetId === 'string' ? meta.presetId : '',
      presetVersion: meta && typeof meta.presetVersion === 'number' ? meta.presetVersion : 0
    };
  }

  function setBankMeta(source, presetId, presetVersion) {
    bankMeta = {
      source: source || '',
      updatedAt: Date.now(),
      presetId: typeof presetId === 'string' ? presetId : '',
      presetVersion: typeof presetVersion === 'number' ? presetVersion : 0
    };
    writeJSON(BANK_META_KEY, bankMeta);
  }

  function currentBankSource() {
    return bankMeta.source || '未命名题库';
  }

  /* ---------------- 错题本 ---------------- */
  function hashText(text) {
    var hash = 5381;
    var value = String(text || '');
    for (var i = 0; i < value.length; i++) {
      hash = ((hash << 5) + hash + value.charCodeAt(i)) & 0xffffffff;
    }
    return (hash >>> 0).toString(36);
  }

  function wrongbookId(source, stem) {
    return 'w-' + hashText(source + '|' + stem);
  }

  function loadWrongbook() {
    var data = readJSON(WRONGBOOK_KEY, []);
    if (!Array.isArray(data)) return [];
    return data.filter(function (entry) {
      if (!entry || typeof entry.stem !== 'string' || !entry.stem.trim()) return false;
      if (entry.type === 'fill') {
        return Array.isArray(entry.blanks) && entry.blanks.length > 0 ||
          Array.isArray(entry.answers) && entry.answers.length > 0;
      }
      return Array.isArray(entry.options) && entry.options.length >= 2 &&
        Number.isInteger(entry.answerIndex) && entry.answerIndex >= 0 && entry.answerIndex < entry.options.length;
    }).map(function (entry) {
      var type = entry.type === 'fill' ? 'fill' : entry.type === 'judgment' ? 'judgment' : 'choice';
      if (type === 'choice' && Array.isArray(entry.options) && entry.options.length === 2 &&
        entry.options.every(function (option) { return isJudgmentText(option); })) {
        type = 'judgment';
      }
      var rawBlanks = Array.isArray(entry.blanks) ? entry.blanks : (Array.isArray(entry.answers) ? entry.answers : []);
      return {
        id: entry.id || wrongbookId(entry.source || '', entry.stem),
        source: entry.source || '未命名题库',
        stem: entry.stem,
        type: type,
        options: type === 'fill' ? []
          : (type === 'judgment' ? JUDGMENT_OPTIONS.slice() : (Array.isArray(entry.options) ? entry.options.map(String) : [])),
        answerIndex: Number.isInteger(entry.answerIndex) ? entry.answerIndex : -1,
        blanks: rawBlanks.map(function (group) {
          return Array.isArray(group) ? group.map(String) : [String(group)];
        }),
        explanation: entry.explanation ? String(entry.explanation) : '',
        userAnswerText: entry.userAnswerText ? String(entry.userAnswerText) : '',
        correctAnswerText: entry.correctAnswerText ? String(entry.correctAnswerText) : '',
        wrongCount: Number.isInteger(entry.wrongCount) && entry.wrongCount > 0 ? entry.wrongCount : 1,
        firstAt: entry.firstAt || Date.now(),
        lastAt: entry.lastAt || Date.now()
      };
    });
  }

  function saveWrongbook() {
    if (!writeJSON(WRONGBOOK_KEY, wrongbook)) return false;
    refreshLibraries();
    return true;
  }

  function answerToText(question, userAnswer) {
    if (isFillQuestion(question)) {
      var list = Array.isArray(userAnswer) ? userAnswer : [];
      var blanks = question.blanks || question.answers || [];
      return blanks.map(function (_, index) {
        var value = list[index] === undefined ? '' : String(list[index]).trim();
        return value || '（空）';
      }).join(' / ');
    }
    if (typeof userAnswer === 'number' && question.options && question.options[userAnswer] !== undefined) {
      return question.options[userAnswer];
    }
    return '未作答';
  }

  function correctAnswerToText(question) {
    if (isFillQuestion(question)) {
      return (question.blanks || question.answers || []).map(function (group) {
        return Array.isArray(group) ? group[0] : group;
      }).join(' / ');
    }
    if (question.options && typeof question.answerIndex === 'number') {
      return question.options[question.answerIndex];
    }
    return '';
  }

  function addToWrongbook(question, userAnswer, source) {
    var entryId = wrongbookId(source, question.stem);
    var now = Date.now();
    var existing = wrongbook.find(function (entry) { return entry.id === entryId; });
    var type = questionType(question);

    if (existing) {
      existing.wrongCount += 1;
      existing.lastAt = now;
      existing.userAnswerText = answerToText(question, userAnswer);
      existing.correctAnswerText = correctAnswerToText(question);
      existing.explanation = question.explanation || existing.explanation || '';
    } else {
      wrongbook.unshift({
        id: entryId,
        source: source,
        stem: question.stem,
        type: type,
        options: type === 'fill' ? [] : (question.options || []).slice(),
        answerIndex: type === 'fill' ? -1 : question.answerIndex,
        blanks: type === 'fill'
          ? (question.blanks || question.answers || []).map(function (group) {
            return Array.isArray(group) ? group.slice() : [group];
          })
          : [],
        blankOptions: type === 'fill' && Array.isArray(question.blankOptions)
          ? question.blankOptions.map(function (pool) { return pool.slice(); })
          : [],
        unordered: type === 'fill' ? !!question.unordered : false,
        explanation: question.explanation || '',
        userAnswerText: answerToText(question, userAnswer),
        correctAnswerText: correctAnswerToText(question),
        wrongCount: 1,
        firstAt: now,
        lastAt: now
      });
    }
    saveWrongbook();
  }

  function removeWrongEntry(id) {
    var before = wrongbook.length;
    wrongbook = wrongbook.filter(function (entry) { return entry.id !== id; });
    if (wrongbook.length === before) return;
    saveWrongbook();
    renderWrongbookPage();
    toast('已从错题本移除', 'ok');
  }

  function clearWrongbook() {
    if (!wrongbook.length) {
      toast('错题本已经是空的', 'err');
      return;
    }
    if (!window.confirm('确定清空错题本吗？此操作不可撤销。')) return;
    wrongbook = [];
    saveWrongbook();
    renderWrongbookPage();
    toast('错题本已清空', 'ok');
  }

  function wrongbookToQuestion(entry) {
    if (entry.type === 'fill') {
      var restored = { stem: entry.stem, type: 'fill', blanks: entry.blanks, explanation: entry.explanation || '' };
      if (Array.isArray(entry.blankOptions) && entry.blankOptions.length) {
        restored.blankOptions = entry.blankOptions.map(function (pool) { return pool.slice(); });
      }
      if (entry.unordered) restored.unordered = true;
      return restored;
    }
    if (entry.type === 'judgment') {
      return {
        stem: entry.stem,
        type: 'judgment',
        options: JUDGMENT_OPTIONS.slice(),
        answerIndex: entry.answerIndex,
        explanation: entry.explanation || ''
      };
    }
    return {
      stem: entry.stem,
      type: 'choice',
      options: entry.options,
      answerIndex: entry.answerIndex,
      explanation: entry.explanation || ''
    };
  }

  /* ---------------- 练习记录 ---------------- */
  function loadRecords() {
    var data = readJSON(RECORDS_KEY, []);
    if (!Array.isArray(data)) return [];
    return data.filter(function (record) {
      return record && typeof record.id === 'string' && typeof record.finishedAt === 'number';
    }).slice(0, MAX_RECORDS);
  }

  function saveRecords() {
    practiceRecords = practiceRecords.slice(0, MAX_RECORDS);
    return writeJSON(RECORDS_KEY, practiceRecords);
  }

  function savePracticeRecord(correctCount) {
    var total = session.items.length;
    var composition = session.composition || compositionOf(activeBank);
    var perType = {};
    ['choice', 'fill', 'judgment'].forEach(function (type) {
      perType[type] = { total: 0, correct: 0 };
    });
    session.items.forEach(function (item, index) {
      var question = activeBank[item.qi];
      var type = questionType(question);
      perType[type].total += 1;
      if (isAnswerCorrect(question, session.answers[index])) perType[type].correct += 1;
    });

    var record = {
      id: 'r-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
      finishedAt: Date.now(),
      startedAt: session.startedAt,
      durationMs: Math.max(0, (session.finishedAt || Date.now()) - session.startedAt),
      source: session.source,
      scope: session.scope || 'all',
      composition: composition,
      perType: perType,
      mode: session.mode,
      total: total,
      correct: correctCount,
      percent: total ? Math.round((correctCount / total) * 100) : 0,
      details: session.items.map(function (item, index) {
        var question = activeBank[item.qi];
        var userAnswer = session.answers[index];
        return {
          stem: question.stem.length > 160 ? question.stem.slice(0, 160) + '…' : question.stem,
          type: questionType(question),
          isCorrect: isAnswerCorrect(question, userAnswer),
          userAnswerText: answerToText(question, userAnswer),
          correctAnswerText: correctAnswerToText(question)
        };
      })
    };
    practiceRecords.unshift(record);
    saveRecords();
    refreshLibraries();
  }

  /* ---------------- 错题本 / 练习记录视图 ---------------- */
  function formatDateTime(timestamp) {
    var date = new Date(timestamp);
    if (isNaN(date.getTime())) return '未知时间';
    function pad(value) {
      return value < 10 ? '0' + value : String(value);
    }
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) +
      ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes());
  }

  function modeLabel(mode) {
    return mode === 'instant' ? '做一题判一题' : '整卷模式';
  }

  function refreshLibraries() {
    var wrongCount = wrongbook.length;
    var recordsCount = practiceRecords.length;

    var wrongCountTag = $('#wrongbook-count');
    if (wrongCountTag) wrongCountTag.textContent = wrongCount + ' 题';
    var wrongSummary = $('#wrongbook-summary');
    if (wrongSummary) {
      wrongSummary.textContent = wrongCount
        ? '共 ' + wrongCount + ' 题，最近答错：' + formatDateTime(
          wrongbook.reduce(function (latest, entry) {
            return entry.lastAt > latest ? entry.lastAt : latest;
          }, 0)
        ) + '。可筛选、重做或移除。'
        : '答错的题目会自动收录到这里，可筛选、重做或移除。';
    }

    var recordsTag = $('#records-count');
    if (recordsTag) recordsTag.textContent = recordsCount + ' 条';
    var recordsSummary = $('#records-summary');
    if (recordsSummary) {
      recordsSummary.textContent = recordsCount
        ? '最近一次：' + formatDateTime(practiceRecords[0].finishedAt) + ' · ' +
          (practiceRecords[0].source || '未命名题库') + ' · ' + practiceRecords[0].percent + '%'
        : '每次提交或完成练习都会保存一条记录。';
    }

    var redoBtn = $('#btn-redo-wrongbook');
    if (redoBtn) redoBtn.disabled = wrongCount === 0;
    var clearBtn = $('#btn-clear-wrongbook');
    if (clearBtn) clearBtn.disabled = wrongCount === 0;

    var clearRecordsBtn = $('#btn-clear-records');
    if (clearRecordsBtn) clearRecordsBtn.disabled = recordsCount === 0;
  }

  function wrongbookSources() {
    var seen = {};
    var list = [];
    wrongbook.forEach(function (entry) {
      if (!seen[entry.source]) {
        seen[entry.source] = true;
        list.push(entry.source);
      }
    });
    return list;
  }

  function fillWrongbookFilter() {
    var select = $('#wrongbook-filter');
    if (!select) return;
    var current = select.value;
    var sources = wrongbookSources();
    var html = '<option value="">全部题库（' + wrongbook.length + '）</option>';
    sources.forEach(function (source) {
      var count = wrongbook.filter(function (entry) { return entry.source === source; }).length;
      html += '<option value="' + esc(source) + '">' + esc(source) + '（' + count + '）</option>';
    });
    select.innerHTML = html;
    if (current && sources.indexOf(current) >= 0) select.value = current;
  }

  function filteredWrongEntries() {
    var select = $('#wrongbook-filter');
    var source = select ? select.value : '';
    var typeSelect = $('#wrongbook-type');
    var type = typeSelect ? typeSelect.value : '';
    var sortSelect = $('#wrongbook-sort');
    var sort = sortSelect ? sortSelect.value : 'recent';
    var list = wrongbook.filter(function (entry) {
      if (source && entry.source !== source) return false;
      if (type && entry.type !== type) return false;
      return true;
    });
    list.sort(function (a, b) {
      if (sort === 'oldest') return a.lastAt - b.lastAt;
      if (sort === 'count') return b.wrongCount - a.wrongCount || b.lastAt - a.lastAt;
      return b.lastAt - a.lastAt;
    });
    return list;
  }

  function renderWrongbookPage() {
    var box = $('#wrongbook-list');
    if (!box) return;
    fillWrongbookFilter();

    var list = filteredWrongEntries();
    if (!wrongbook.length) {
      box.innerHTML = '<p class="empty-note">错题本为空。整卷提交或逐题判定答错后，题目会自动收录到这里。</p>';
      return;
    }
    if (!list.length) {
      box.innerHTML = '<p class="empty-note">该来源下没有错题，可切换筛选条件。</p>';
      return;
    }

    box.innerHTML = list.map(function (entry) {
      var type = entry.type || 'choice';
      return '<article class="wrong-item">' +
        '<div class="wrong-head">' +
          '<span class="wrong-source">' + esc(entry.source) + '</span>' +
          '<span class="type-badge' + (type === 'fill' ? ' is-fill' : type === 'judgment' ? ' is-judgment' : '') + '">' +
            typeLabel(type) + '</span>' +
          '<span class="badge err">错 ' + entry.wrongCount + ' 次</span>' +
          '<span class="wrong-meta">' + formatDateTime(entry.lastAt) + '</span>' +
        '</div>' +
        '<h3 class="wrong-stem">' + esc(entry.stem) + '</h3>' +
        '<div class="wrong-answer">' +
          '你的答案：<span class="err">' + esc(entry.userAnswerText || '未作答') + '</span><br />' +
          '正确答案：<span class="ok">' + esc(entry.correctAnswerText) + '</span>' +
          (type === 'fill' ? '<br /><span class="muted small">' +
            (Array.isArray(entry.blankOptions) && entry.blankOptions.length
              ? '每个空从对应选项池中选择。'
              : '填空题按空匹配，填写顺序不限。') + '</span>' : '') +
        '</div>' +
        (entry.explanation
          ? '<div class="wrong-explain"><span class="explain-label">解析</span>' + esc(entry.explanation) + '</div>'
          : '') +
        '<div class="wrong-actions">' +
          '<button type="button" class="btn ghost small" data-redo="' + entry.id + '">重做本题</button>' +
          '<button type="button" class="btn ghost small" data-remove="' + entry.id + '">移除</button>' +
        '</div>' +
        '</article>';
    }).join('');
  }

  function renderRecordsPage() {
    var box = $('#records-list');
    if (!box) return;

    var scopeSelect = $('#records-scope');
    var scopeFilter = scopeSelect ? scopeSelect.value : '';
    var list = practiceRecords.filter(function (record) {
      return !scopeFilter || (record.scope || 'all') === scopeFilter;
    });

    if (!practiceRecords.length) {
      box.innerHTML = '<p class="empty-note">还没有练习记录。完成一次整卷提交或逐题练习后，这里会自动保存摘要。</p>';
      return;
    }
    if (!list.length) {
      box.innerHTML = '<p class="empty-note">该练习入口下没有记录，可切换筛选条件。</p>';
      return;
    }

    box.innerHTML = list.map(function (record) {
      var scoreClass = record.percent >= 80 ? 'high' : record.percent < 60 ? 'low' : '';
      var scope = record.scope || 'all';
      return '<article class="record-item">' +
        '<div class="record-head">' +
          '<span class="record-time">' + formatDateTime(record.finishedAt) + '</span>' +
          '<span class="type-badge' + (scope === 'fill' ? ' is-fill' : scope === 'judgment' ? ' is-judgment' : '') + '">' +
            scopeLabel(scope) + '</span>' +
          '<span class="record-meta">' + esc(record.source || '未命名题库') + ' · ' + modeLabel(record.mode) + '</span>' +
          '<span class="record-score ' + scoreClass + '">' + record.percent + '%</span>' +
        '</div>' +
        '<p class="record-sub">共 ' + record.total + ' 题 · 答对 ' + record.correct + ' 题 · 用时 ' +
          formatDuration(record.durationMs) +
          (record.composition ? '<br />题型构成：' + compositionText(record.composition) : '') +
        '</p>' +
        '<div class="row gap wrap" style="margin-top:10px;">' +
          '<button type="button" class="btn ghost small" data-detail="' + esc(record.id) + '">查看详情</button>' +
        '</div>' +
        '<div class="record-detail hidden" id="record-detail-' + esc(record.id) + '"></div>' +
        '</article>';
    }).join('');
  }

  function renderRecordDetail(recordId, container) {
    var record = practiceRecords.find(function (item) { return item.id === recordId; });
    if (!record || !container) return;
    var details = Array.isArray(record.details) ? record.details : [];
    if (!details.length) {
      container.innerHTML = '<p class="empty-note">该记录没有可显示的题目明细。</p>';
      return;
    }
    container.innerHTML = details.map(function (detail, index) {
      return '<div class="record-row ' + (detail.isCorrect ? 'is-correct' : 'is-wrong') + '">' +
        '<span class="record-no">' + (index + 1) + '.</span>' +
        '<span>[' + typeLabel(detail.type || 'choice') + '] ' + esc(detail.stem) +
        '<br />你的答案：' + esc(detail.userAnswerText || '未作答') +
        '　正确：' + esc(detail.correctAnswerText) + '</span>' +
        '</div>';
    }).join('');
  }

  /* ---------------- 练习中进度保存与恢复 ---------------- */
  var pendingProgress = null;
  var progressTimer = null;

  function buildProgressSnapshot() {
    if (!session || session.finishedAt) return null;
    return {
      version: 1,
      savedAt: Date.now(),
      elapsedMs: Math.max(0, Date.now() - session.startedAt),
      scope: session.scope,
      composition: session.composition || compositionOf(activeBank),
      source: session.source,
      mode: session.mode,
      fixed: !!session.fixed,
      index: session.index,
      answers: session.answers.slice(),
      judged: session.judged.slice(),
      questions: session.items.map(function (item) {
        var question = activeBank[item.qi];
        var copy = {
          type: questionType(question),
          stem: question.stem,
          explanation: question.explanation || '',
          optOrder: item.optOrder.slice()
        };
        if (copy.type === 'fill') {
          copy.blanks = (question.blanks || question.answers || []).map(function (group) {
            return Array.isArray(group) ? group.slice() : [group];
          });
          if (Array.isArray(question.blankOptions) && question.blankOptions.length) {
            copy.blankOptions = question.blankOptions.map(function (pool) { return pool.slice(); });
          }
          if (question.unordered) copy.unordered = true;
        } else {
          copy.options = (question.options || []).slice();
          copy.answerIndex = question.answerIndex;
        }
        return copy;
      })
    };
  }

  function saveProgressNow(silent) {
    var snapshot = buildProgressSnapshot();
    if (!snapshot) return false;
    var ok = writeJSON(PROGRESS_KEY, snapshot);
    if (!ok && !silent) {
      renderImport({ tone: 'err', message: '练习进度保存失败，可能是浏览器存储受限或空间不足。可先不要关闭页面。' });
    }
    return ok;
  }

  function scheduleProgressSave() {
    if (!session || session.finishedAt) return;
    window.clearTimeout(progressTimer);
    progressTimer = window.setTimeout(function () {
      saveProgressNow(true);
    }, 800);
  }

  function validateProgress(data) {
    if (!data || data.version !== 1) return '进度数据版本不兼容';
    if (!Array.isArray(data.questions) || !data.questions.length) return '进度中没有题目';
    if (!Array.isArray(data.answers) || !Array.isArray(data.judged)) return '进度中的作答数据缺失';
    if (data.answers.length !== data.questions.length || data.judged.length !== data.questions.length) {
      return '进度中的题目数量与作答数量不一致';
    }
    if (!Number.isInteger(data.index) || data.index < 0 || data.index >= data.questions.length) {
      return '进度中的当前题号无效';
    }
    var types = ['choice', 'fill', 'judgment', 'all', 'mixed'];
    if (types.indexOf(data.scope) < 0) return '进度中的练习入口无效';
    var valid = data.questions.every(function (question) {
      if (!question || !question.stem) return false;
      if (question.type === 'fill') return Array.isArray(question.blanks) && question.blanks.length > 0;
      return Array.isArray(question.options) && question.options.length >= 2 &&
        Number.isInteger(question.answerIndex);
    });
    if (!valid) return '进度中的题目数据不完整';
    return '';
  }

  function readProgress() {
    if (!window.localStorage) return null;
    var raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch (error) {
      return { corrupted: true };
    }
  }

  function refreshProgressBanner() {
    var banner = $('#resume-banner');
    if (!banner) return;
    var data = readProgress();
    if (!data) {
      banner.classList.add('hidden');
      pendingProgress = null;
      return;
    }
    if (data.corrupted) {
      pendingProgress = null;
      banner.classList.remove('hidden');
      $('#resume-text').textContent = '检测到损坏的练习进度，可能无法恢复；可放弃后重新开始。';
      $('#btn-resume').disabled = true;
      return;
    }
    var error = validateProgress(data);
    if (error) {
      pendingProgress = null;
      banner.classList.remove('hidden');
      $('#resume-text').textContent = '进行中的练习无法恢复：' + error + '。可放弃该记录后重新开始。';
      $('#btn-resume').disabled = true;
      return;
    }
    pendingProgress = data;
    $('#btn-resume').disabled = false;
    banner.classList.remove('hidden');
    $('#resume-text').textContent = scopeLabel(data.scope) + ' · ' + modeLabel(data.mode) +
      ' · 第 ' + (data.index + 1) + ' / ' + data.questions.length + ' 题 · 保存于 ' +
      formatDateTime(data.savedAt) + '（' + formatDuration(data.elapsedMs || 0) + '）';
  }

  function resumePractice() {
    var data = pendingProgress || readProgress();
    var error = validateProgress(data);
    if (error) {
      renderImport({ tone: 'err', message: '练习进度恢复失败：' + error + '。可放弃该记录后重新开始。' });
      refreshProgressBanner();
      return;
    }

    activeBank = data.questions.map(function (question) {
      if (question.type === 'fill') {
        var restored = {
          stem: question.stem,
          type: 'fill',
          blanks: question.blanks.map(function (group) {
            return Array.isArray(group) ? group.map(String) : [String(group)];
          }),
          explanation: question.explanation || ''
        };
        if (Array.isArray(question.blankOptions) && question.blankOptions.length) {
          restored.blankOptions = question.blankOptions.map(function (pool) { return pool.map(String); });
        }
        if (question.unordered) restored.unordered = true;
        return restored;
      }
      return {
        stem: question.stem,
        type: question.type === 'judgment' ? 'judgment' : 'choice',
        options: question.options.map(String),
        answerIndex: question.answerIndex,
        explanation: question.explanation || ''
      };
    });

    session = {
      items: data.questions.map(function (question, index) {
        return { qi: index, optOrder: Array.isArray(question.optOrder) ? question.optOrder.slice() : [] };
      }),
      answers: data.answers,
      judged: data.judged,
      index: data.index,
      fixed: !!data.fixed,
      mode: data.mode === 'instant' ? 'instant' : 'whole',
      scope: data.scope,
      composition: data.composition || compositionOf(activeBank),
      source: data.source || '未命名题库',
      startedAt: Date.now() - (data.elapsedMs || 0),
      finishedAt: null
    };
    submitArmed = false;
    $('#quiz-mode-label').textContent = scopeLabel(session.scope) + ' · ' + modeLabel(session.mode) + ' · ' +
      (session.fixed ? '固定顺序' : '随机打乱');
    pendingProgress = null;
    $('#resume-banner').classList.add('hidden');
    renderQuiz();
    showView('quiz');
    toast('已恢复上次练习', 'ok');
    scheduleProgressSave();
  }

  function discardProgress() {
    window.clearTimeout(progressTimer);
    try {
      window.localStorage.removeItem(PROGRESS_KEY);
    } catch (error) {
      reportStorageIssue('清除', error);
    }
    pendingProgress = null;
    refreshProgressBanner();
    toast('已放弃进行中的练习', 'ok');
  }

  function clearProgressOnFinish() {
    window.clearTimeout(progressTimer);
    try {
      window.localStorage.removeItem(PROGRESS_KEY);
    } catch (error) {
      reportStorageIssue('清除', error);
    }
    pendingProgress = null;
    refreshProgressBanner();
  }

  /* ---------------- 作答模式 / 练习范围 ---------------- */
  function getSelectedMode() {
    var checked = document.querySelector('input[name="answer-mode"]:checked');
    return checked && checked.value === 'instant' ? 'instant' : 'whole';
  }

  function getSelectedScope() {
    var checked = document.querySelector('input[name="practice-scope"]:checked');
    var value = checked ? checked.value : 'choice';
    return ['choice', 'fill', 'judgment', 'all'].indexOf(value) >= 0 ? value : 'choice';
  }

  function scopeLabel(scope) {
    if (scope === 'choice') return '选择题';
    if (scope === 'fill') return '填空题';
    if (scope === 'judgment') return '判断题';
    if (scope === 'mixed') return '混合（错题重做）';
    return '整套（综合）';
  }

  function scopeFromCounts(composition) {
    var types = ['choice', 'fill', 'judgment'].filter(function (type) {
      return composition && composition[type] > 0;
    });
    if (types.length > 1) return 'mixed';
    return types.length === 1 ? types[0] : 'all';
  }

  function bankCounts() {
    var counts = { choice: 0, fill: 0, judgment: 0 };
    bank.forEach(function (question) {
      counts[questionType(question)] += 1;
    });
    counts.all = bank.length;
    return counts;
  }

  function compositionOf(pool) {
    var composition = { choice: 0, fill: 0, judgment: 0 };
    pool.forEach(function (question) {
      composition[questionType(question)] += 1;
    });
    return composition;
  }

  function compositionText(composition) {
    var parts = [];
    ['choice', 'fill', 'judgment'].forEach(function (type) {
      if (composition && composition[type]) {
        parts.push(typeLabel(type) + ' ' + composition[type] + ' 题');
      }
    });
    return parts.length ? parts.join(' · ') : '暂无题目';
  }

  function applyScopeHint() {
    var scope = getSelectedScope();
    var counts = bankCounts();
    var hint = $('#scope-hint');
    if (hint) {
      hint.textContent = scope === 'all'
        ? '已选：整套（综合）。会将三类题混合练习，并在结果、错题本与记录中标注“整套”及题型构成。'
        : '已选：' + scopeLabel(scope) + '（' + counts[scope] + ' 题）。只会加载该题型，统计、错题和记录按题型独立。';
    }
    var button = $('#btn-start');
    if (button) {
      var total = scope === 'all' ? counts.all : counts[scope];
      button.textContent = '开始练习 · ' + scopeLabel(scope) + '（' + total + ' 题）';
      button.disabled = bank.length === 0;
    }
    try {
      window.localStorage.setItem('quiz-practice.scope.v1', scope);
    } catch (error) {
      /* 偏好保存失败不影响使用 */
    }
  }

  function applyModeHint() {
    var mode = getSelectedMode();
    var hint = $('#mode-hint');
    if (hint) {
      hint.textContent = mode === 'instant'
        ? '做一题判一题：每题提交后立即判分并显示正确答案，判题后本题锁定；全部判定后点击「完成练习」。'
        : '整卷模式：全部作答后统一提交，再查看结果与错题回顾。';
    }
    try {
      window.localStorage.setItem(MODE_KEY, mode);
    } catch (error) {
      /* 模式偏好保存失败不影响使用 */
    }
  }

  function restoreScopePreference() {
    var saved = null;
    try {
      saved = window.localStorage.getItem('quiz-practice.scope.v1');
    } catch (error) {
      saved = null;
    }
    var counts = bankCounts();
    var scope = ['choice', 'fill', 'judgment', 'all'].indexOf(saved) >= 0 ? saved : 'choice';
    if (scope !== 'all' && !counts[scope]) {
      scope = ['choice', 'fill', 'judgment'].find(function (type) { return counts[type] > 0; }) || 'choice';
    }
    var radios = document.querySelectorAll('input[name="practice-scope"]');
    Array.prototype.forEach.call(radios, function (radio) {
      radio.checked = radio.value === scope;
    });
  }

  /* ============================================================
   * 一、题库解析与校验
   * ============================================================ */

  /**
   * 解析答案：支持字母、数字序号、选项原文、单个元素的数组
   * @param {*} raw
   * @param {string[]} options
   * @param {{base?: number, letters?: string[]|null}} [cfg]
   * @returns {{index:number}|{error:string}}
   */
  function resolveAnswer(raw, options, cfg) {
    var base = cfg && cfg.base === 1 ? 1 : 0;
    var letters = (cfg && cfg.letters) || null;

    if (Array.isArray(raw)) {
      if (raw.length === 1) return resolveAnswer(raw[0], options, cfg);
      if (raw.length === 0) return { error: '缺少正确答案' };
      return { error: '检测到多个正确答案，当前版本仅支持单选题' };
    }

    if (typeof raw === 'number' && isFinite(raw)) {
      var numericIndex = Math.trunc(raw) - base;
      if (numericIndex >= 0 && numericIndex < options.length) return { index: numericIndex };
      return { error: '正确答案序号 ' + raw + ' 超出范围（共 ' + options.length + ' 个选项）' };
    }

    var text = String(raw === null || raw === undefined ? '' : raw).trim();
    if (!text) return { error: '缺少正确答案' };

    var lower = text.toLowerCase();
    var exact = -1;
    for (var i = 0; i < options.length; i++) {
      if (options[i].trim().toLowerCase() === lower) {
        exact = i;
        break;
      }
    }
    if (exact >= 0) return { index: exact };

    var compact = text
      .replace(/^[（(\[]\s*/, '')
      .replace(/\s*[）)\]]$/, '')
      .replace(/[.．、:：)）\s]/g, '')
      .toUpperCase();

    if (letters && compact.length === 1 && letters.indexOf(compact) >= 0) {
      return { index: letters.indexOf(compact) };
    }
    if (/^[A-H]$/.test(compact)) {
      var letterIndex = compact.charCodeAt(0) - 65;
      if (letterIndex < options.length) return { index: letterIndex };
      return { error: '答案 ' + text + ' 超出选项范围（共 ' + options.length + ' 个选项）' };
    }
    if (/^\d+$/.test(compact)) {
      var number = parseInt(compact, 10);
      var numberIndex = number - base;
      if (numberIndex >= 0 && numberIndex < options.length) return { index: numberIndex };
      return { error: '正确答案序号 ' + number + ' 超出范围（共 ' + options.length + ' 个选项）' };
    }
    return { error: '正确答案「' + text.slice(0, 24) + '」无法匹配任何选项' };
  }

  function previewOf(raw) {
    if (!raw || typeof raw !== 'object') return String(raw || '').slice(0, 40);
    var stem = raw.stem !== undefined ? raw.stem : raw.question !== undefined ? raw.question : raw.title !== undefined ? raw.title : raw.q;
    return String(stem || '').slice(0, 40);
  }

  /**
   * 将一条原始数据标准化为题目对象
   */
  function normalizeQuestion(raw, cfg) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      return { error: '题目应为对象格式' };
    }

    var stemValue = raw.stem !== undefined ? raw.stem : raw.question !== undefined ? raw.question : raw.title !== undefined ? raw.title : raw.q !== undefined ? raw.q : raw.name;
    var stem = String(stemValue === null || stemValue === undefined ? '' : stemValue).trim();
    if (!stem) return { error: '缺少题干' };

    var rawType = raw.type !== undefined ? raw.type : raw.questionType !== undefined ? raw.questionType : raw['题型'];
    var type = normalizeQuestionType(rawType);
    if (type === 'invalid') {
      return { error: '题型「' + rawType + '」无法识别（应为 choice/fill/judgment 或 选择题/填空题/判断题）' };
    }

    if (type === 'fill') return normalizeFillQuestion(raw, stem);
    if (type === 'judgment') return normalizeJudgmentQuestion(raw, stem);

    var rawOptions = raw.options !== undefined ? raw.options : raw.choices !== undefined ? raw.choices : raw.optionList !== undefined ? raw.optionList : raw.optionsList;
    if (typeof rawOptions === 'string') rawOptions = rawOptions.split('|');

    // 旧数据兼容：没有题型字段时，有选项按选择题读取；没有选项则提示补充题型，避免误归类
    if (!type && !Array.isArray(rawOptions)) {
      return { error: '缺少题型（选择题/填空题/判断题），请在 type 字段中补充后重试' };
    }
    if (!Array.isArray(rawOptions)) return { error: '缺少选项数组（options）' };

    var options = rawOptions.map(function (option) {
      if (option && typeof option === 'object') {
        var inner = option.text !== undefined ? option.text : option.label !== undefined ? option.label : option.value;
        return String(inner === null || inner === undefined ? '' : inner).trim();
      }
      return String(option === null || option === undefined ? '' : option).trim();
    });

    // 判断题的旧写法：两个固定判断项（正确/错误、对/错）
    if (options.length === 2 && options.every(function (option) { return isJudgmentText(option); })) {
      return normalizeJudgmentQuestion(raw, stem, options);
    }

    if (options.length < 2) {
      return { error: '选项不足（识别到 ' + options.length + ' 个，至少需要 2 个）' };
    }
    if (options.length > LETTERS.length) {
      return { error: '选项数量过多（最多 ' + LETTERS.length + ' 个）' };
    }
    if (options.some(function (option) { return !option; })) {
      return { error: '存在空选项，请检查数据' };
    }

    var rawAnswer = raw.answerIndex;
    if (rawAnswer === undefined) rawAnswer = raw.correctIndex;
    if (rawAnswer === undefined) rawAnswer = raw.answer;
    if (rawAnswer === undefined) rawAnswer = raw.correct;
    if (rawAnswer === undefined) rawAnswer = raw.correctAnswer;
    if (rawAnswer === undefined) rawAnswer = raw.key;
    if (rawAnswer === undefined) rawAnswer = raw.ans;
    if (rawAnswer === undefined) rawAnswer = raw.answerKey;
    if (rawAnswer === undefined || rawAnswer === null) {
      return { error: '缺少正确答案（answer / answerIndex）' };
    }

    var resolved = resolveAnswer(rawAnswer, options, cfg);
    if (resolved.error) return { error: resolved.error };

    var question = { stem: stem, type: 'choice', options: options, answerIndex: resolved.index };
    var explanation = raw.explanation !== undefined ? raw.explanation : raw.explain !== undefined ? raw.explain : raw.analysis !== undefined ? raw.analysis : raw['解析'];
    if (explanation) question.explanation = String(explanation).trim();
    return { question: question };
  }

  function isJudgmentText(text) {
    var value = String(text || '').trim().toLowerCase();
    return ['正确', '错误', '对', '错', '√', '×', 't', 'f', 'true', 'false'].indexOf(value) >= 0;
  }

  function resolveJudgmentIndex(rawValue) {
    if (typeof rawValue === 'number' && (rawValue === 0 || rawValue === 1)) return rawValue;
    var text = String(rawValue === null || rawValue === undefined ? '' : rawValue).trim().toLowerCase();
    if (['正确', '对', '√', 't', 'true', '是', '1', 'yes'].indexOf(text) >= 0) return 0;
    if (['错误', '错', '×', 'f', 'false', '否', '0', 'no'].indexOf(text) >= 0) return 1;
    return -1;
  }

  function normalizeJudgmentQuestion(raw, stem, options) {
    var rawAnswer = raw.answerIndex;
    if (rawAnswer === undefined) rawAnswer = raw.correctIndex;
    if (rawAnswer === undefined) rawAnswer = raw.answer;
    if (rawAnswer === undefined) rawAnswer = raw.correct;
    if (rawAnswer === undefined) rawAnswer = raw.correctAnswer;
    if (rawAnswer === undefined) rawAnswer = raw.key;
    if (rawAnswer === undefined) rawAnswer = raw.ans;

    var index = -1;
    if (Array.isArray(options) && options.length === 2) {
      var asText = String(rawAnswer === null || rawAnswer === undefined ? '' : rawAnswer).trim();
      var optionIndex = options.indexOf(asText);
      if (optionIndex >= 0) index = isJudgmentText(options[optionIndex]) && /^(错|错误|×|f|false)/i.test(options[optionIndex]) ? 1 : 0;
    }
    if (index < 0) index = resolveJudgmentIndex(rawAnswer);
    if (index < 0) return { error: '判断题答案无效（应为 正确/错误、对/错、√/× 或 true/false）' };

    var judgment = { stem: stem, type: 'judgment', options: JUDGMENT_OPTIONS.slice(), answerIndex: index };
    var explanation = raw.explanation !== undefined ? raw.explanation : raw.explain !== undefined ? raw.explain : raw.analysis !== undefined ? raw.analysis : raw['解析'];
    if (explanation) judgment.explanation = String(explanation).trim();
    return { question: judgment };
  }

  /**
   * 填空题标准化：blanks 为二维数组，每个空位可有多个等价答案
   * 例：{ type:'fill', stem:'...____...____...', blanks:[['内核'], ['Tab','tab']] }
   */
  function normalizeFillQuestion(raw, stem) {
    var rawBlanks = raw.blanks !== undefined ? raw.blanks : raw.answers;
    if (rawBlanks === undefined) rawBlanks = raw.answer;
    if (rawBlanks === undefined) rawBlanks = raw.correctAnswer;
    if (rawBlanks === undefined || rawBlanks === null) {
      return { error: '填空题缺少答案（blanks / answers）' };
    }

    var blankGroups;
    if (typeof rawBlanks === 'string') {
      blankGroups = rawBlanks.indexOf('||') >= 0 ? rawBlanks.split('||') : [rawBlanks];
    } else if (Array.isArray(rawBlanks)) {
      blankGroups = rawBlanks;
    } else {
      blankGroups = [rawBlanks];
    }

    var blanks = [];
    var emptyBlank = false;
    blankGroups.forEach(function (item) {
      var alts = Array.isArray(item) ? item : String(item === null || item === undefined ? '' : item).split(/[|/]/);
      var cleaned = alts.map(function (alt) {
        return String(alt === null || alt === undefined ? '' : alt).trim();
      }).filter(function (alt) { return alt !== ''; });
      if (!cleaned.length) {
        emptyBlank = true;
        return;
      }
      blanks.push(cleaned);
    });

    if (emptyBlank) return { error: '填空题存在空答案，请为每个空至少提供一个可接受答案' };
    if (!blanks.length) return { error: '填空题答案为空' };
    if (blanks.length > 8) return { error: '填空题空位过多（最多 8 个）' };

    var rawBlankOptions = raw.blankOptions !== undefined ? raw.blankOptions : raw.blankChoices;
    var expected = Array.isArray(rawBlankOptions) && rawBlankOptions.length
      ? rawBlankOptions.length
      : countStemBlanks(stem);
    if (expected !== blanks.length) {
      return {
        error: '题干空位数量（' + expected + '）与答案组数（' + blanks.length +
          '）不一致，请用 ____ 或 {} 标记每个空，并按空提供答案'
      };
    }

    var fill = { stem: stem, type: 'fill', blanks: blanks };

    // 选项池填空：blankOptions 外层每项对应一个空，内层为该空可选项
    if (rawBlankOptions !== undefined && rawBlankOptions !== null) {
      if (!Array.isArray(rawBlankOptions)) return { error: 'blankOptions 应为数组' };
      if (rawBlankOptions.length !== blanks.length) {
        return { error: '选项池数量（' + rawBlankOptions.length + '）与空位数量（' + blanks.length + '）不一致' };
      }
      var blankOptions = [];
      var poolError = '';
      rawBlankOptions.forEach(function (pool, index) {
        if (poolError) return;
        if (!Array.isArray(pool) || pool.length < 2) {
          poolError = '第 ' + (index + 1) + ' 空的选项不足（至少需要 2 个）';
          return;
        }
        var cleanedPool = pool.map(function (item) {
          return String(item === null || item === undefined ? '' : item).trim();
        }).filter(Boolean);
        if (cleanedPool.length !== pool.length) {
          poolError = '第 ' + (index + 1) + ' 空存在空选项';
          return;
        }
        var accepted = blanks[index].map(normalizeAnswerText);
        var missing = accepted.filter(function (item) { return cleanedPool.map(normalizeAnswerText).indexOf(item) < 0; });
        if (missing.length) {
          poolError = '第 ' + (index + 1) + ' 空的正确答案不在选项池中';
          return;
        }
        blankOptions.push(cleanedPool);
      });
      if (poolError) return { error: poolError };
      fill.blankOptions = blankOptions;
    }
    if (raw.unordered === true) fill.unordered = true;

    var fillExplain = raw.explanation !== undefined ? raw.explanation : raw.explain !== undefined ? raw.explain : raw.analysis !== undefined ? raw.analysis : raw['解析'];
    if (fillExplain) fill.explanation = String(fillExplain).trim();
    return { question: fill };
  }

  function collectQuestions(rawList, cfg) {
    var questions = [];
    var errors = [];
    rawList.forEach(function (raw, index) {
      var result = normalizeQuestion(raw, cfg);
      if (result.error) {
        errors.push({ index: index + 1, message: result.error, preview: previewOf(raw) });
      } else {
        questions.push(result.question);
      }
    });
    return { questions: questions, errors: errors };
  }

  function parseJSONBank(content) {
    var data;
    try {
      data = JSON.parse(stripBOM(content));
    } catch (error) {
      throw new Error('JSON 解析失败：' + error.message);
    }
    var list = null;
    if (Array.isArray(data)) list = data;
    else if (data && Array.isArray(data.questions)) list = data.questions;
    else if (data && Array.isArray(data.items)) list = data.items;
    if (!list) throw new Error('JSON 顶层应为题目数组，或包含 questions 数组的对象');
    if (!list.length) throw new Error('JSON 中没有题目');
    return collectQuestions(list, { base: 0 });
  }

  function detectDelimiter(line) {
    var candidates = [',', '\t', ';'];
    var best = ',';
    var bestCount = 0;
    candidates.forEach(function (delimiter) {
      var count = line.split(delimiter).length - 1;
      if (count > bestCount) {
        bestCount = count;
        best = delimiter;
      }
    });
    return best;
  }

  function parseCSVRows(content, delimiter) {
    var rows = [];
    var row = [];
    var field = '';
    var inQuotes = false;
    var text = content;

    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (inQuotes) {
        if (ch === '"') {
          if (text[i + 1] === '"') {
            field += '"';
            i++;
          } else {
            inQuotes = false;
          }
        } else {
          field += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === delimiter) {
        row.push(field);
        field = '';
      } else if (ch === '\n') {
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
    row.push(field);
    rows.push(row);

    return rows.filter(function (cells) {
      return cells.some(function (cell) { return String(cell).trim() !== ''; });
    });
  }

  function parseCSVBank(content) {
    var clean = stripBOM(content).replace(/\r\n?/g, '\n');
    if (!clean.trim()) throw new Error('CSV 内容为空');

    var firstLine = clean.split('\n').find(function (line) { return line.trim() !== ''; }) || '';
    var delimiter = detectDelimiter(firstLine);
    var rows = parseCSVRows(clean, delimiter);
    if (!rows.length) throw new Error('CSV 内容为空');
    if (rows.length < 2) throw new Error('CSV 需要表头行和至少一行题目');

    var headers = rows[0].map(function (cell) { return cell.trim(); });
    var normHeaders = headers.map(function (header) {
      return header.toLowerCase().replace(/[\s_\-]/g, '');
    });

    function findHeader(keys) {
      for (var i = 0; i < normHeaders.length; i++) {
        if (keys.indexOf(normHeaders[i]) >= 0) return i;
      }
      return -1;
    }

    var stemCol = findHeader(['question', 'stem', 'title', '题目', '题干', '问题']);
    var answerCol = findHeader(['answer', 'correct', 'correctanswer', 'answerkey', 'key', '答案', '正确答案', '参考答案']);
    var typeCol = findHeader(['type', 'questiontype', '题型', '类型']);
    var blanksCol = findHeader(['blanks', 'blankanswers', '空答案', '填空答案']);
    var optionsCol = findHeader(['options', 'choices', '选项']);
    var explainCol = findHeader(['explanation', 'explain', 'analysis', '解析']);

    var optionCols = [];
    var blankCols = [];
    if (optionsCol < 0) {
      var optionPattern = /^(choices|choice|options|option|opt|选项)[\s_\-]*([a-h0-9一二三四五六七八])?$/;
      headers.forEach(function (header, index) {
        if (optionPattern.test(header.toLowerCase())) optionCols.push(index);
      });
    }
    headers.forEach(function (header, index) {
      if (/^(blank|blankanswer|空)[\s_\-]*\d+$/i.test(header)) blankCols.push({ index: index, order: parseInt(header.replace(/\D/g, ''), 10) || 0 });
    });
    blankCols.sort(function (a, b) { return a.order - b.order; });

    var dataRows = rows.slice(1);
    var stemIndex = stemCol;
    var answerIndex = answerCol;

    if (stemCol < 0) {
      if (headers.length < 4) {
        throw new Error('未识别到表头，按列位置解析至少需要 4 列（题干、选项…、答案）');
      }
      stemIndex = 0;
      answerIndex = headers.length - 1;
      optionCols = [];
      for (var i = 1; i < answerIndex; i++) optionCols.push(i);
      dataRows = rows; // 没有表头时，首行也是题目
    }

    if (stemIndex < 0) throw new Error('CSV 缺少题干列（stem / 题干 / 题目）');

    function cell(row, index) {
      if (index < 0 || index >= row.length) return '';
      return String(row[index] === undefined || row[index] === null ? '' : row[index]).trim();
    }

    function parseOptionsCell(value) {
      if (!value) return [];
      if (value.charAt(0) === '[') {
        try {
          var parsed = JSON.parse(value);
          if (Array.isArray(parsed)) return parsed.map(String).map(function (item) { return item.trim(); }).filter(Boolean);
        } catch (error) {
          return value.split('|').map(function (item) { return item.trim(); }).filter(Boolean);
        }
      }
      return value.split(/[|｜]/).map(function (item) { return item.trim(); }).filter(Boolean);
    }

    function parseBlanksCell(value) {
      if (!value) return [];
      if (value.charAt(0) === '[') {
        try {
          var parsed = JSON.parse(value);
          if (Array.isArray(parsed)) return parsed;
        } catch (error) {
          /* 回退为字符串分隔 */
        }
      }
      return value.split('||').map(function (item) { return item.trim(); }).filter(Boolean);
    }

    var rawList = dataRows.map(function (row) {
      var raw = {
        type: cell(row, typeCol),
        stem: cell(row, stemIndex),
        answer: cell(row, answerIndex)
      };

      var options = [];
      if (optionsCol >= 0) options = parseOptionsCell(cell(row, optionsCol));
      if (!options.length && optionCols.length) {
        options = optionCols.map(function (col) { return cell(row, col); }).filter(Boolean);
      }
      if (options.length) raw.options = options;

      var blanks = [];
      if (blanksCol >= 0) blanks = parseBlanksCell(cell(row, blanksCol));
      if (!blanks.length && blankCols.length) {
        blanks = blankCols.map(function (col) { return cell(row, col.index); }).filter(Boolean);
      }
      if (blanks.length) raw.blanks = blanks;

      var explanation = cell(row, explainCol);
      if (explanation) raw.explanation = explanation;

      return raw;
    });

    return collectQuestions(rawList, { base: 1 });
  }

  function matchOptionLine(line) {
    var match = line.match(/^[（(]\s*([A-Ha-h])\s*[）)]\s*(.+)$/);
    if (match) return { letter: match[1].toUpperCase(), text: match[2].trim() };

    match = line.match(/^([A-Ha-h])\s*[.．、:：)）]\s*(.+)$/);
    if (match) return { letter: match[1].toUpperCase(), text: match[2].trim() };

    return null;
  }

  function matchAnswerLine(line) {
    var match = line.match(/^\s*(?:参考|正确|标准)?答案\s*[:：]?\s*(.+?)\s*$/);
    if (match) return match[1];
    match = line.match(/^\s*(?:answer|ans)\s*[:：]\s*(.+?)\s*$/i);
    if (match) return match[1];
    return null;
  }

  function stripStemNumber(line) {
    return line.replace(/^(?:第\s*)?\d+\s*[.、．)）:：]\s*/, '');
  }

  function parseTextBank(content) {
    var lines = stripBOM(content).replace(/\r\n?/g, '\n').split('\n');
    var blocks = [];
    var current = null;
    var sectionType = '';

    function flush() {
      if (current) {
        blocks.push(current);
        current = null;
      }
    }

    function detectSection(line) {
      var match = line.match(/^[【\[]?\s*(选择题|单选题|填空题|判断题)\s*[】\]]?\s*$/);
      if (match) return normalizeQuestionType(match[1]);
      match = line.match(/^[一二三四五六七八九十]+、\s*(选择题|单选题|填空题|判断题)/);
      if (match) return normalizeQuestionType(match[1]);
      match = line.match(/^(选择题|单选题|填空题|判断题)\s*[：:]/);
      if (match) return normalizeQuestionType(match[1]);
      return '';
    }

    lines.forEach(function (rawLine) {
      var line = rawLine.trim();
      if (!line) return;

      var detected = detectSection(line);
      if (detected) {
        flush();
        sectionType = detected;
        return;
      }

      // 单行竖线格式（仅选择题）：题干|选项A|选项B|选项C|选项D|答案
      if (line.indexOf('|') >= 0 && sectionType !== 'fill') {
        var parts = line.split('|').map(function (part) { return part.trim(); }).filter(function (part) { return part !== ''; });
        if (parts.length >= 4 && sectionType !== 'judgment') {
          flush();
          var options = parts.slice(1, -1).map(function (part) {
            var matched = matchOptionLine(part);
            return matched ? matched.text : part;
          });
          blocks.push({
            type: 'choice',
            stem: stripStemNumber(parts[0]),
            options: options,
            letters: options.map(function (_, index) { return LETTERS[index]; }),
            answer: parts[parts.length - 1]
          });
          return;
        }
      }

      var answerValue = matchAnswerLine(line);
      if (answerValue !== null) {
        if (!current) {
          blocks.push({ type: sectionType, stem: '', options: [], letters: [], answer: answerValue, raw: line });
        } else {
          current.answer = answerValue;
          flush();
        }
        return;
      }

      var option = matchOptionLine(line);
      if (option) {
        if (!current) current = { type: sectionType, stem: '', options: [], letters: [], answer: '' };
        current.options.push(option.text);
        current.letters.push(option.letter);
        return;
      }

      if (current && (current.options.length > 0 || current.answer)) flush();
      if (!current) current = { type: sectionType, stem: '', options: [], letters: [], answer: '' };
      var cleaned = stripStemNumber(line);
      if (current.type !== 'fill') {
        // 支持题干中直接携带答案，如“（D）” / “(D)”
        var inlineAnswer = cleaned.match(/[（(]\s*([A-H])\s*[）)]/);
        if (inlineAnswer) {
          if (!current.answer) current.answer = inlineAnswer[1];
          cleaned = cleaned.replace(inlineAnswer[0], '');
        }
      }
      if (current.type === 'judgment') {
        var judgeMark = cleaned.match(/[（(]\s*([√×])\s*[）)]\s*$/);
        if (judgeMark) {
          if (!current.answer) current.answer = judgeMark[1];
          cleaned = cleaned.replace(judgeMark[0], '');
        }
      }
      current.stem = current.stem ? current.stem + ' ' + cleaned : cleaned;
    });
    flush();

    var usable = blocks.filter(function (block) {
      return block.stem || block.options.length || block.answer;
    });
    if (!usable.length) throw new Error('未识别到题目，请检查格式或参考下方示例');

    var rawQuestions = [];
    var errors = [];
    usable.forEach(function (block, index) {
      var no = index + 1;
      if (!block.stem) {
        errors.push({ index: no, message: '缺少题干', preview: block.raw || '' });
        return;
      }

      var type = block.type || (block.options.length ? 'choice' : '');
      if (!type) {
        errors.push({
          index: no,
          message: '无法确定题型：没有选项也不是已知题型的题目，请在文本中加入「【选择题】/【填空题】/【判断题】」分节或 type 字段',
          preview: block.stem
        });
        return;
      }

      if (!String(block.answer || '').trim()) {
        errors.push({
          index: no,
          message: type === 'fill' ? '缺少答案行（多空用 || 分隔，如 答案：方法||工具）' : '缺少答案行（示例：答案：A / 答案：正确）',
          preview: block.stem
        });
        return;
      }

      if (type === 'fill') {
        rawQuestions.push({ type: 'fill', stem: block.stem, blanks: block.answer, rawIndex: no });
      } else if (type === 'judgment') {
        rawQuestions.push({ type: 'judgment', stem: block.stem, answer: block.answer, rawIndex: no });
      } else {
        if (block.options.length < 2) {
          errors.push({ index: no, message: '选项不足（识别到 ' + block.options.length + ' 个，至少需要 2 个）', preview: block.stem });
          return;
        }
        rawQuestions.push({ type: 'choice', stem: block.stem, options: block.options, letters: block.letters, answer: block.answer, rawIndex: no });
      }
    });

    var questions = [];
    rawQuestions.forEach(function (raw) {
      var normalized = normalizeQuestion(raw, { base: 1, letters: raw.letters });
      if (normalized.error) {
        errors.push({ index: raw.rawIndex, message: normalized.error, preview: raw.stem });
      } else {
        questions.push(normalized.question);
      }
    });

    return { questions: questions, errors: errors };
  }

  function looksLikeCSV(text) {
    var firstLine = text.split(/\r?\n/).find(function (line) { return line.trim() !== ''; }) || '';
    if (!/[,;\t]/.test(firstLine)) return false;
    return /题干|题目|问题|question|stem|title/i.test(firstLine) && /答案|answer/i.test(firstLine);
  }

  /* ============================================================
   * 二、localStorage
   * ============================================================ */
  function loadBank() {
    try {
      if (!window.localStorage) return [];
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var data = JSON.parse(raw);
      if (!Array.isArray(data)) return [];
      return data
        .filter(function (item) {
          if (!item || typeof item.stem !== 'string' || !item.stem.trim()) return false;
          if (item.type === 'fill') {
            var blanks = Array.isArray(item.blanks) ? item.blanks : item.answers;
            return Array.isArray(blanks) && blanks.length > 0 &&
              blanks.every(function (group) { return Array.isArray(group) && group.length > 0; });
          }
          return Array.isArray(item.options) && item.options.length >= 2 &&
            Number.isInteger(item.answerIndex) && item.answerIndex >= 0 && item.answerIndex < item.options.length;
        })
        .map(function (item) {
          if (item.type === 'fill') {
            var rawBlanks = Array.isArray(item.blanks) ? item.blanks : item.answers;
            var fill = {
              stem: item.stem,
              type: 'fill',
              blanks: rawBlanks.map(function (group) {
                return group.map(function (alt) { return String(alt); });
              })
            };
            if (Array.isArray(item.blankOptions) && item.blankOptions.length) {
              fill.blankOptions = item.blankOptions.map(function (pool) {
                return (Array.isArray(pool) ? pool : []).map(function (text) { return String(text); });
              });
            }
            if (item.unordered === true) fill.unordered = true;
            if (item.explanation) fill.explanation = String(item.explanation);
            return fill;
          }

          var options = item.options.map(function (option) { return String(option); });
          // 旧数据迁移：两个“正确/错误”判断项的题目归为判断题
          if (options.length === 2 && options.every(function (option) { return isJudgmentText(option); })) {
            var judgment = {
              stem: item.stem,
              type: 'judgment',
              options: JUDGMENT_OPTIONS.slice(),
              answerIndex: item.answerIndex
            };
            if (item.explanation) judgment.explanation = String(item.explanation);
            return judgment;
          }

          var choice = {
            stem: item.stem,
            type: 'choice',
            options: options,
            answerIndex: item.answerIndex
          };
          if (item.explanation) choice.explanation = String(item.explanation);
          return choice;
        });
    } catch (error) {
      reportStorageIssue('读取题库', error);
      return [];
    }
  }

  function saveBank() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bank));
      return true;
    } catch (error) {
      reportStorageIssue('写入题库', error);
      return false;
    }
  }

  /* ============================================================
   * 三、界面渲染：设置页
   * ============================================================ */
  function refreshSetup() {
    var counts = bankCounts();
    $('#bank-count-tag').textContent = bank.length + ' 题';
    $('#header-meta').textContent = bank.length
      ? '本地题库 · ' + bank.length + ' 题' + (bankMeta.source ? ' · ' + bankMeta.source : '')
      : '本地题库 · 空';
    $('#btn-start').disabled = bank.length === 0;

    var countNodes = {
      choice: $('#scope-choice-count'),
      fill: $('#scope-fill-count'),
      judgment: $('#scope-judgment-count'),
      all: $('#scope-all-count')
    };
    Object.keys(countNodes).forEach(function (key) {
      if (countNodes[key]) countNodes[key].textContent = counts[key] + ' 题';
    });
    var scopeRadios = document.querySelectorAll('input[name="practice-scope"]');
    Array.prototype.forEach.call(scopeRadios, function (radio) {
      if (radio.value !== 'all') radio.disabled = counts[radio.value] === 0;
    });
    var selectedScopeRadio = document.querySelector('input[name="practice-scope"]:checked');
    if (selectedScopeRadio && selectedScopeRadio.value !== 'all' && counts[selectedScopeRadio.value] === 0) {
      var fallbackScope = ['choice', 'fill', 'judgment'].find(function (type) { return counts[type] > 0; });
      if (fallbackScope) {
        Array.prototype.forEach.call(scopeRadios, function (radio) {
          radio.checked = radio.value === fallbackScope;
        });
      }
    }

    var box = $('#bank-summary');
    if (!bank.length) {
      box.innerHTML =
        '<div class="empty-state">' +
          '<p><strong>题库为空</strong></p>' +
          '<p class="muted small">粘贴题目文本、上传 JSON / CSV 文件，或先载入内置题库体验完整流程。</p>' +
          '<button type="button" class="btn ghost small" id="btn-sample-inline">载入示例题库（20 题）</button>' +
        '</div>';
      var inlineBtn = $('#btn-sample-inline');
      if (inlineBtn) inlineBtn.addEventListener('click', loadSample);
    } else {
      var preview = bank.slice(0, 3).map(function (question, index) {
        return '<li><span class="muted">' + (index + 1) + '.</span> [' + typeLabel(questionType(question)) + '] ' +
          esc(question.stem) + '</li>';
      }).join('');
      box.innerHTML =
        '<div class="msg ok">已就绪，共 <strong>' + bank.length + '</strong> 道题' +
        (bankMeta.source ? ' · 来源：' + esc(bankMeta.source) : '') +
        '<br /><span class="small">题型构成：' + compositionText(counts) + '</span>' +
        (bank.length > 3 ? '，以下为前 3 题预览' : '') + '</div>' +
        '<ol class="bank-preview">' + preview + '</ol>';
    }
    applyScopeHint();
    refreshLibraries();
  }

  function renderImport(state) {
    var box = $('#import-messages');
    if (!state) {
      box.innerHTML = '';
      return;
    }
    var tone = state.tone || 'ok';
    var html = '<div class="msg ' + tone + '">' + esc(state.message) + '</div>';
    if (state.errors && state.errors.length) {
      html += '<ul class="error-list">' + state.errors.slice(0, 10).map(function (error) {
        var label = error.index ? '<strong>第 ' + error.index + ' 题</strong>：' : '';
        var preview = error.preview ? ' <span class="muted">「' + esc(error.preview) + '」</span>' : '';
        return '<li>' + label + esc(error.message) + preview + '</li>';
      }).join('');
      if (state.errors.length > 10) {
        html += '<li class="muted">… 另有 ' + (state.errors.length - 10) + ' 条错误未显示</li>';
      }
      html += '</ul>';
    }
    box.innerHTML = html;
  }

  /* ============================================================
   * 四、导入入口（文本 / 文件识别 / 图片识别）
   * ============================================================ */
  function importText(content, fileName, options) {
    var text = String(content || '');
    var opts = options || {};
    if (!text.trim()) {
      renderImport({ tone: 'err', message: '内容为空，请粘贴题目、选择文件或用图片识别。' });
      return;
    }

    var result;
    var format = '文本';
    try {
      var lowerName = String(fileName || '').toLowerCase();
      var trimmed = text.trim();
      if (/^[\[{]/.test(trimmed)) {
        format = 'JSON';
        result = parseJSONBank(text);
      } else if (/\.(csv|tsv)$/i.test(lowerName) || looksLikeCSV(trimmed)) {
        format = 'CSV';
        result = parseCSVBank(text);
      } else {
        result = parseTextBank(text);
      }
    } catch (error) {
      renderImport({ tone: 'err', message: '解析失败：' + (error.message || '请检查格式。') });
      return;
    }

    var source = opts.fromFile
      ? '文件识别完成（' + format + (opts.encoding ? ' · ' + opts.encoding : '') + '）：'
      : '';

    if (!result.questions.length) {
      renderImport({
        tone: 'err',
        message: source + '没有成功导入任何题目，原题库保持不变。请根据下方提示修正后重试。',
        errors: result.errors
      });
      return;
    }

    bank = result.questions;
    setBankMeta(opts.fromFile ? fileName : '手动粘贴');
    saveBank();
    refreshSetup();
    session = null;

    if (result.errors.length) {
      renderImport({
        tone: 'warn',
        message: source + '已导入 ' + bank.length + ' 道题，另有 ' + result.errors.length + ' 道未能导入（见下方原因）。',
        errors: result.errors
      });
    } else {
      renderImport({
        tone: 'ok',
        message: source + '成功导入 ' + bank.length + ' 道题，并已保存到本机浏览器。'
      });
    }
    toast('已导入 ' + bank.length + ' 道题', 'ok');
  }

  function readFileBuffer(file) {
    if (typeof file.arrayBuffer === 'function') return file.arrayBuffer();
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { resolve(reader.result); };
      reader.onerror = function () { reject(new Error('无法读取文件')); };
      reader.readAsArrayBuffer(file);
    });
  }

  function decodeFileBuffer(buffer) {
    var bytes = new Uint8Array(buffer);
    if (!bytes.length) throw new Error('文件内容为空');

    try {
      if (bytes.length >= 2 && bytes[0] === 0xFF && bytes[1] === 0xFE) {
        return { text: stripBOM(new TextDecoder('utf-16le').decode(bytes)), encoding: 'UTF-16LE' };
      }
      if (bytes.length >= 2 && bytes[0] === 0xFE && bytes[1] === 0xFF) {
        return { text: stripBOM(new TextDecoder('utf-16be').decode(bytes)), encoding: 'UTF-16BE' };
      }
    } catch (error) {
      /* 个别浏览器不支持 UTF-16 解码时继续尝试 UTF-8 / GBK */
    }

    var utf8Text = new TextDecoder('utf-8').decode(bytes);
    if (utf8Text.indexOf('\uFFFD') < 0) {
      return { text: stripBOM(utf8Text), encoding: 'UTF-8' };
    }
    try {
      var gbkText = new TextDecoder('gbk').decode(bytes);
      if (gbkText && gbkText.indexOf('\uFFFD') < 0) {
        return { text: stripBOM(gbkText), encoding: 'GBK' };
      }
    } catch (error) {
      /* 不支持 GBK 解码时退回 UTF-8 */
    }
    return { text: stripBOM(utf8Text), encoding: 'UTF-8（含无法识别字符）' };
  }

  function handleFile(file) {
    if (!file) return;
    $('#file-name').textContent = file.name;

    if (/\.docx$/i.test(file.name)) {
      if (file.size > 20 * 1024 * 1024) {
        renderImport({ tone: 'err', message: 'Word 文档超过 20MB，请精简图片或拆分后再导入。' });
        return;
      }
      handleDocx(file);
      return;
    }
    if (/\.doc$/i.test(file.name)) {
      renderImport({
        tone: 'err',
        message: '暂不支持旧版 .doc 二进制格式。请在 Word 中另存为 .docx 或 .txt 后再导入，也可以把题目直接粘贴到文本框。'
      });
      return;
    }

    var nameOk = /\.(json|csv|tsv|txt|md)$/i.test(file.name);
    var typeOk = /^text\//.test(file.type) || file.type === 'application/json';
    if (!nameOk && !typeOk) {
      renderImport({
        tone: 'err',
        message: '暂不支持该文件格式。请上传 JSON / CSV / TSV / TXT / MD / DOCX；PDF、Excel 请先另存为 CSV/TXT，或改用「图片识别」。'
      });
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      renderImport({ tone: 'err', message: '文件超过 5MB，请拆分后再导入。' });
      return;
    }

    readFileBuffer(file).then(function (buffer) {
      var decoded = decodeFileBuffer(buffer);
      importText(decoded.text, file.name, { fromFile: true, encoding: decoded.encoding });
    }).catch(function (error) {
      renderImport({
        tone: 'err',
        message: '文件识别失败：' + (error.message || '无法读取文件') + '。请确认文件未损坏后重试。'
      });
    });
  }

  /* ---------------- Word（.docx）识别：本地 mammoth.js ---------------- */
  function handleDocx(file) {
    if (!window.mammoth || typeof window.mammoth.extractRawText !== 'function') {
      renderImport({
        tone: 'err',
        message: 'Word 解析库未加载（vendor/mammoth/mammoth.browser.min.js 缺失）。可改用「图片识别」或手动粘贴题目。'
      });
      return;
    }

    renderImport({ tone: 'warn', message: '正在识别 Word 文档（本地解析，无需联网）…' });

    readFileBuffer(file).then(function (buffer) {
      return window.mammoth.extractRawText({ arrayBuffer: buffer });
    }).then(function (result) {
      var rawText = result && result.value ? result.value : '';
      var normalized = normalizeLooseText(rawText);
      if (!normalized) throw new Error('文档中没有可识别的文字');

      $('#paste-input').value = normalized;

      var parsed;
      try {
        parsed = parseTextBank(normalized);
      } catch (error) {
        throw new Error('未能从文档中解析出题目');
      }

      if (!parsed.questions.length) {
        renderImport({
          tone: 'err',
          message: 'Word 文档识别完成，但未能解析出有效题目。请核对下方文本，或另存为 .txt 后重试。',
          errors: parsed.errors.slice(0, 5)
        });
        toast('Word 文档中未识别到题目', 'err');
        return;
      }

      renderImport({
        tone: parsed.errors.length ? 'warn' : 'ok',
        message: 'Word 文档识别完成，识别到 ' + parsed.questions.length + ' 道有效题目，已填入文本框。请核对后点击「校验并导入」。' +
          (parsed.errors.length ? '另有 ' + parsed.errors.length + ' 道需要人工核对。' : ''),
        errors: parsed.errors.slice(0, 5)
      });
      toast('Word 文档识别到 ' + parsed.questions.length + ' 道题', 'ok');
    }).catch(function (error) {
      renderImport({
        tone: 'err',
        message: 'Word 文档识别失败：' + (error.message || '无法解析该文件') +
          '。请确认文件未加密、未损坏，或另存为 .docx / .txt 后重试。'
      });
      toast('Word 文档识别失败', 'err');
    });
  }

  /* ---------------- 图片识别（本地 OCR 引擎，缺失时才回退 CDN） ---------------- */
  function assetUrl(path) {
    try {
      return new URL(path, window.location.href).href;
    } catch (error) {
      return path;
    }
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = function () {
        if (window.Tesseract) resolve();
        else reject(new Error('OCR 引擎加载异常'));
      };
      script.onerror = function () {
        reject(new Error('脚本加载失败：' + src));
      };
      document.head.appendChild(script);
    });
  }

  function loadOcrEngine() {
    if (window.Tesseract) return Promise.resolve(ocrEngineSource || 'local');
    if (ocrScriptPromise) return ocrScriptPromise;

    ocrScriptPromise = loadScript(assetUrl(OCR_LOCAL_SCRIPT)).then(function () {
      ocrEngineSource = 'local';
    }).catch(function () {
      // 本地 vendor 文件缺失时回退到 CDN（可选联网）
      return loadScript(OCR_CDN_SCRIPT).then(function () {
        ocrEngineSource = 'cdn';
      });
    }).catch(function () {
      ocrScriptPromise = null;
      throw new Error('OCR 引擎加载失败（本地文件缺失且无法联网加载）');
    });
    return ocrScriptPromise;
  }

  function setOcrStatus(percent, label, tone) {
    $('#ocr-status').classList.remove('hidden');
    $('#ocr-bar').style.width = Math.max(0, Math.min(100, percent)) + '%';
    var text = $('#ocr-status-text');
    text.textContent = label;
    text.className = tone || '';
  }

  function toHalfWidth(text) {
    return String(text || '')
      .replace(/[\uFF01-\uFF5E]/g, function (ch) {
        return String.fromCharCode(ch.charCodeAt(0) - 0xFEE0);
      })
      .replace(/\u3000/g, ' ');
  }

  // 把同一行里的多个选项拆开，如“A.甲  B.乙  C.丙  D.丁”
  function splitInlineOptions(line) {
    var markers = [];
    var re = /([A-H])\s*[.．、]\s*/g;
    var match;
    while ((match = re.exec(line)) !== null) {
      markers.push({ letter: match[1], index: match.index, end: re.lastIndex });
    }
    if (markers.length < 2) return null;

    var startAt = -1;
    for (var i = 0; i < markers.length; i++) {
      if (markers[i].letter === 'A') {
        startAt = i;
        break;
      }
    }
    if (startAt < 0) return null;

    var sequence = [markers[startAt]];
    for (var j = startAt + 1; j < markers.length; j++) {
      if (markers[j].letter === LETTERS[sequence.length]) sequence.push(markers[j]);
    }
    if (sequence.length < 2) return null;

    var options = sequence.map(function (item, index) {
      var to = index + 1 < sequence.length ? sequence[index + 1].index : line.length;
      return line.slice(item.end, to).trim();
    }).filter(function (item) { return item !== ''; });
    if (options.length < 2) return null;

    return { stem: line.slice(0, sequence[0].index).trim(), options: options };
  }

  // 将 OCR / Word 得到的宽松文本整理为可解析的题库文本
  function normalizeLooseText(raw) {
    var text = toHalfWidth(raw).replace(/\r\n?/g, '\n');
    var output = [];

    text.split('\n').forEach(function (rawLine) {
      var line = rawLine.replace(/[ \t]+/g, ' ').trim();
      if (!line) return;
      if (/^\d{1,3}$/.test(line)) return;
      if (/^第\s*\d+\s*页/.test(line)) return;

      // 章节标题：保留题型分节，供解析器按题型归类
      var section = line.match(/^(?:[一二三四五六七八九十]+、)?\s*(选择题|单选题|填空题|判断题)/);
      if (section) {
        var sectionType = normalizeQuestionType(section[1]);
        if (sectionType) {
          output.push('【' + typeLabel(sectionType) + '】');
          return;
        }
      }
      if (/^[一二三四五六七八九十]+、/.test(line)) return;
      if (/^（[一二三四五六七八九十]+）/.test(line)) return;

      line = line.replace(/[【\[]\s*(?:参考|正确|标准)?答案\s*[】\]]\s*[:：]?\s*/g, '答案：');
      line = line.replace(/^(?:参考|正确|标准)?答案\s*[.．、]\s*/, '答案：');

      var inline = splitInlineOptions(line);
      if (inline) {
        if (inline.stem) output.push(inline.stem);
        inline.options.forEach(function (optionText, index) {
          output.push(LETTERS[index] + '. ' + optionText);
        });
        return;
      }
      output.push(line);
    });

    return output.join('\n').trim();
  }

  function handleImage(file) {
    if (!file) return;
    $('#image-name').textContent = file.name;
    if (!/^image\//.test(file.type)) {
      renderImport({ tone: 'err', message: '请选择图片文件（JPG / PNG / WEBP）。' });
      return;
    }
    if (file.size > OCR_MAX_BYTES) {
      renderImport({ tone: 'err', message: '图片超过 12MB，请压缩后重试。' });
      return;
    }
    if (ocrBusy) {
      toast('正在识别中，请稍候', 'err');
      return;
    }
    recognizeImage(file);
  }

  function recognizeImage(file) {
    ocrBusy = true;
    var worker = null;
    setOcrStatus(2, '正在加载本地 OCR 引擎…', '');

    loadOcrEngine().then(function () {
      setOcrStatus(10, '正在初始化识别引擎，首次使用会加载本地语言包…', '');
      var options = {
        logger: function (message) {
          if (message && typeof message.progress === 'number') {
            setOcrStatus(10 + message.progress * 80, '识别中 ' + Math.round(message.progress * 100) + '%', '');
          }
        }
      };
      if (ocrEngineSource === 'local') {
        options.workerPath = assetUrl('vendor/tesseract/worker.min.js');
        options.corePath = assetUrl('vendor/tesseract/core');
        options.langPath = assetUrl('vendor/tesseract/lang');
        options.gzip = false;
      }
      return window.Tesseract.createWorker('chi_sim+eng', 1, options);
    }).then(function (created) {
      worker = created;
      return worker.recognize(file);
    }).then(function (result) {
      var rawText = result && result.data && result.data.text ? result.data.text : '';
      var normalized = normalizeLooseText(rawText);
      if (!normalized) throw new Error('EMPTY_OCR');

      $('#paste-input').value = normalized;

      var parsed;
      try {
        parsed = parseTextBank(normalized);
      } catch (error) {
        throw new Error('NO_QUESTIONS');
      }

      if (!parsed.questions.length) {
        setOcrStatus(100, '未识别到有效题目', 'err');
        renderImport({
          tone: 'err',
          message: '图片识别完成，但未能提取出有效题目。请核对下方文本，或换一张更清晰的图片。',
          errors: parsed.errors.slice(0, 5)
        });
        toast('未识别到有效题目', 'err');
        return;
      }

      setOcrStatus(100, '识别完成', 'ok');
      renderImport({
        tone: parsed.errors.length ? 'warn' : 'ok',
        message: '图片识别完成，识别到 ' + parsed.questions.length + ' 道有效题目，已填入文本框。请核对后点击「校验并导入」。' +
          (parsed.errors.length ? '另有 ' + parsed.errors.length + ' 道需要人工核对。' : ''),
        errors: parsed.errors.slice(0, 5)
      });
      toast('识别到 ' + parsed.questions.length + ' 道题', 'ok');
    }).catch(function (error) {
      var message = error && error.message ? error.message : '';
      var friendly;
      if (message === 'EMPTY_OCR' || message === 'NO_QUESTIONS') {
        friendly = '未能从图片中识别出有效题目。请上传更清晰、正对题目的图片，或手动粘贴文本、使用「文件识别」。';
      } else if (/加载|network|fetch|CDN/i.test(message)) {
        friendly = 'OCR 引擎加载失败（本地 OCR 文件可能缺失，且无法联网回退）。请确认 vendor/tesseract 目录完整，或改用「文件识别」/手动粘贴题目。';
      } else {
        friendly = '图片识别失败：' + (message || '未知错误') + '。可换一张更清晰的图片，或手动粘贴文本。';
      }
      setOcrStatus(100, '识别失败', 'err');
      renderImport({ tone: 'err', message: friendly });
      toast('图片识别失败', 'err');
    }).finally(function () {
      ocrBusy = false;
      if (worker) {
        worker.terminate().catch(function () {});
      }
    });
  }

  function bindDropZone(element, onFile) {
    if (!element) return;
    ['dragenter', 'dragover'].forEach(function (type) {
      element.addEventListener(type, function (event) {
        event.preventDefault();
        event.stopPropagation();
        element.classList.add('drag-over');
      });
    });
    ['dragleave', 'dragend'].forEach(function (type) {
      element.addEventListener(type, function () {
        element.classList.remove('drag-over');
      });
    });
    element.addEventListener('drop', function (event) {
      event.preventDefault();
      event.stopPropagation();
      element.classList.remove('drag-over');
      var file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
      if (file) onFile(file);
    });
  }

  function loadSample() {
    var result = collectQuestions(SAMPLE_BANK, { base: 0 });
    if (!result.questions.length) {
      toast('示例题库加载失败', 'err');
      return;
    }
    bank = result.questions;
    session = null;
    setBankMeta('示例题库（20 题）');
    saveBank();
    refreshSetup();
    renderImport({ tone: 'ok', message: '已载入示例题库（' + bank.length + ' 道题），可直接开始练习。' });
    toast('已载入 ' + bank.length + ' 道示例题', 'ok');
  }

  function getPreset(id) {
    var presets = window.QUIZ_PRESETS;
    if (!presets) return null;
    var preset = Array.isArray(presets)
      ? presets.find(function (item) { return item && item.id === id; })
      : presets[id];
    return preset && Array.isArray(preset.questions) ? preset : null;
  }

  function loadPreset(id) {
    var preset = getPreset(id);
    if (!preset) {
      toast('内置题库未加载，请刷新页面后重试', 'err');
      return false;
    }
    var result = collectQuestions(preset.questions, { base: 0 });
    if (!result.questions.length) {
      renderImport({
        tone: 'err',
        message: '内置题库解析失败，没有可用题目。请刷新页面重试或改用文件导入。',
        errors: result.errors
      });
      toast('内置题库解析失败', 'err');
      return false;
    }
    bank = result.questions;
    session = null;
    setBankMeta(preset.name, id, preset.version);
    saveBank();
    refreshSetup();

    if (result.errors.length) {
      renderImport({
        tone: 'warn',
        message: '已载入「' + preset.name + '」' + bank.length + ' 道题，另有 ' + result.errors.length +
          ' 道题因数据不完整被跳过（见下方原因）。',
        errors: result.errors
      });
    } else {
      renderImport({
        tone: 'ok',
        message: '已载入「' + preset.name + '」共 ' + bank.length + ' 道题' +
          (preset.description ? '（' + preset.description + '）' : '') + '，可直接开始练习。'
      });
    }
    toast('已载入 ' + bank.length + ' 道题', 'ok');
    return true;
  }

  function isRetiredPresetSource(source, presetId) {
    var id = String(presetId || '');
    var name = String(source || '');
    if (id === 'network' || id === 'algorithms' || id === 'software-engineering') return true;
    return name.indexOf('计算机网络') >= 0 ||
      name.indexOf('算法设计与分析') >= 0 ||
      name.indexOf('算法与设计') >= 0 ||
      name.indexOf('软件工程') >= 0;
  }

  function purgeRetiredPresetBank() {
    // 算法、网络与更早的软件工程题库已移除：清理对应本地数据，其余题库保持不动。
    var retiredBank = isRetiredPresetSource(bankMeta.source, bankMeta.presetId);
    var retiredStems = [];
    function readCleanupJSON(key) {
      var raw = window.localStorage.getItem(key);
      if (!raw) return null;
      try {
        return JSON.parse(raw);
      } catch (error) {
        return null;
      }
    }
    try {
      var hadLegacyMarker = false;
      LEGACY_PRESET_AUTOLOAD_KEYS.forEach(function (key) {
        if (window.localStorage.getItem(key)) hadLegacyMarker = true;
        window.localStorage.removeItem(key);
      });

      if (retiredBank) {
        bank = [];
        bankMeta = { source: '', updatedAt: 0, presetId: '', presetVersion: 0 };
        window.localStorage.removeItem(STORAGE_KEY);
        window.localStorage.removeItem(BANK_META_KEY);
      }

      var wrongList = readCleanupJSON(WRONGBOOK_KEY);
      if (Array.isArray(wrongList)) {
        var keptWrong = wrongList.filter(function (entry) {
          if (entry && isRetiredPresetSource(entry.source, '')) {
            if (typeof entry.stem === 'string') retiredStems.push(entry.stem);
            return false;
          }
          return true;
        });
        if (keptWrong.length !== wrongList.length) {
          window.localStorage.setItem(WRONGBOOK_KEY, JSON.stringify(keptWrong));
        }
      }

      var progress = readCleanupJSON(PROGRESS_KEY);
      if (progress) {
        var fromRetiredWrongbook = typeof progress.source === 'string' &&
          progress.source.indexOf('错题重做') === 0 && Array.isArray(progress.questions) &&
          progress.questions.some(function (question) {
            return question && retiredStems.indexOf(question.stem) >= 0;
          });
        if (isRetiredPresetSource(progress.source, '') || fromRetiredWrongbook) {
          window.localStorage.removeItem(PROGRESS_KEY);
        }
      }

      var records = readCleanupJSON(RECORDS_KEY);
      if (Array.isArray(records)) {
        var keptRecords = records.filter(function (record) {
          return !(record && isRetiredPresetSource(record.source, ''));
        });
        if (keptRecords.length !== records.length) {
          window.localStorage.setItem(RECORDS_KEY, JSON.stringify(keptRecords));
        }
      }

      if (retiredBank) {
        window.localStorage.removeItem(PRESET_AUTOLOAD_KEY);
      } else if (bank.length) {
        if (!window.localStorage.getItem(PRESET_AUTOLOAD_KEY)) {
          window.localStorage.setItem(PRESET_AUTOLOAD_KEY, '1');
        }
      } else if (hadLegacyMarker) {
        // 旧版本中用户主动清空过题库时，不因迁移再次自动载入
        window.localStorage.setItem(PRESET_AUTOLOAD_KEY, '1');
      }
    } catch (error) {
      reportStorageIssue('清理已移除题库', error);
    }
  }

  function autoLoadPreset() {
    try {
      var preset = getPreset(DEFAULT_PRESET_ID);
      if (!preset) return;
      if (bank.length) {
        var storedVersion = typeof bankMeta.presetVersion === 'number' ? bankMeta.presetVersion : 0;
        var upgradeId = bankMeta.presetId;
        if (!upgradeId && bankMeta.source) {
          // 兼容早期没有 presetId 的记录：按题库名称匹配内置题库
          var presets = window.QUIZ_PRESETS || {};
          var ids = Object.keys(presets);
          for (var i = 0; i < ids.length; i++) {
            var candidate = getPreset(ids[i]);
            if (candidate && candidate.name === bankMeta.source) { upgradeId = ids[i]; break; }
          }
        }
        var currentPreset = upgradeId ? getPreset(upgradeId) : null;
        var currentVersion = currentPreset && typeof currentPreset.version === 'number' ? currentPreset.version : 0;
        if (currentPreset && currentVersion > storedVersion) {
          loadPreset(upgradeId);
        }
        return;
      }
      if (window.localStorage.getItem(PRESET_AUTOLOAD_KEY)) return;
      window.localStorage.setItem(PRESET_AUTOLOAD_KEY, '1');
      loadPreset(DEFAULT_PRESET_ID);
    } catch (error) {
      console.warn('自动载入内置题库失败：', error);
    }
  }

  function clearBank() {
    if (!bank.length) {
      renderImport({ tone: 'warn', message: '题库已经是空的。' });
      return;
    }
    if (!window.confirm('确定清空本地题库吗？此操作不可撤销。')) return;
    bank = [];
    session = null;
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(BANK_META_KEY);
    } catch (error) {
      reportStorageIssue('清除题库', error);
    }
    bankMeta = { source: '', updatedAt: 0, presetId: '', presetVersion: 0 };
    refreshSetup();
    renderImport({ tone: 'warn', message: '题库已清空。可重新导入或载入示例题库。' });
    toast('题库已清空', 'ok');
  }

  /* ============================================================
   * 五、练习流程
   * ============================================================ */
  function showView(name) {
    ['setup', 'quiz', 'result', 'wrongbook', 'records'].forEach(function (key) {
      var view = $('#view-' + key);
      if (view) view.classList.toggle('hidden', key !== name);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startPractice(pool, sourceLabel, scopeOverride) {
    var scope = scopeOverride || getSelectedScope();
    var practicePool;
    if (Array.isArray(pool) && pool.length) {
      practicePool = pool;
    } else if (scope === 'all') {
      practicePool = bank.slice();
    } else {
      practicePool = bank.filter(function (question) { return questionType(question) === scope; });
    }

    if (!practicePool.length) {
      renderImport({
        tone: 'warn',
        message: bank.length
          ? '当前题库中「' + scopeLabel(scope) + '」暂无题目，请切换练习范围或导入该题型题目。'
          : '题库为空，请先导入题目。'
      });
      toast(scopeLabel(scope) + '暂无题目', 'err');
      refreshSetup();
      return;
    }

    var fixed = $('#toggle-fixed').checked;
    var mode = getSelectedMode();
    var composition = compositionOf(practicePool);
    var actualScope = scopeOverride || scope;

    activeBank = practicePool;
    var order = practicePool.map(function (_, index) { return index; });
    if (!fixed) shuffle(order);

    var items = order.map(function (questionIndex) {
      var question = practicePool[questionIndex];
      var type = questionType(question);
      // 只有选择题打乱选项；填空题无选项，判断题固定“正确/错误”
      var optionOrder = type === 'choice'
        ? question.options.map(function (_, index) { return index; })
        : question.options ? question.options.map(function (_, index) { return index; }) : [];
      if (!fixed && type === 'choice') shuffle(optionOrder);
      return { qi: questionIndex, optOrder: optionOrder };
    });

    session = {
      items: items,
      answers: new Array(items.length).fill(null),
      judged: new Array(items.length).fill(null),
      index: 0,
      fixed: fixed,
      mode: mode,
      scope: actualScope,
      composition: composition,
      source: sourceLabel || currentBankSource(),
      startedAt: Date.now(),
      finishedAt: null
    };
    submitArmed = false;
    $('#quiz-mode-label').textContent = scopeLabel(actualScope) + ' · ' + modeLabel(mode) + ' · ' +
      (fixed ? '固定顺序' : '随机打乱');
    renderQuiz();
    showView('quiz');
    scheduleProgressSave();
  }

  function startWrongbookPractice(entries) {
    var list = Array.isArray(entries) ? entries.filter(Boolean) : [];
    if (!list.length) {
      toast('没有可重做的错题', 'err');
      return;
    }
    var questions = list.map(wrongbookToQuestion);
    var composition = compositionOf(questions);
    var scope = scopeFromCounts(composition);
    startPractice(questions, '错题重做 · ' + list.length + ' 题', scope);
  }

  function renderFillInputs(question, value, locked) {
    var values = Array.isArray(value) ? value : [];
    var blanks = question.blanks || question.answers || [];

    if (isSelectFill(question)) {
      var selectRows = blanks.map(function (_, index) {
        var pool = question.blankOptions[index] || [];
        var current = values[index] === undefined ? '' : String(values[index]);
        var options = '<option value="">请选择</option>' + pool.map(function (text, optionIndex) {
          var letter = LETTERS[optionIndex] || String(optionIndex + 1);
          return '<option value="' + esc(text) + '"' + (current === text ? ' selected' : '') + '>' +
            letter + '. ' + esc(text) + '</option>';
        }).join('');
        return '<label class="fill-row fill-row-select">' +
          '<span class="fill-key">（' + (LETTERS[index] || String(index + 1)) + '）</span>' +
          '<select class="fill-input fill-select" data-blank="' + index + '"' +
          (locked ? ' disabled' : '') + '>' + options + '</select>' +
          '</label>';
      }).join('');

      return '<div class="fill-wrap">' + selectRows +
        '<p class="muted small fill-hint">每个空从对应选项池中选择一个答案；空号与题干中的（A）（B）对应。</p>' +
        '</div>';
    }

    var rows = blanks.map(function (_, index) {
      return '<label class="fill-row">' +
        '<span class="fill-key">第 ' + (index + 1) + ' 空</span>' +
        '<input type="text" class="fill-input" data-blank="' + index + '" autocomplete="off" spellcheck="false"' +
        (locked ? ' disabled' : '') +
        ' value="' + esc(values[index] || '') + '" placeholder="输入答案" />' +
        '</label>';
    }).join('');

    return '<div class="fill-wrap">' + rows +
      '<p class="muted small fill-hint">答案比对忽略大小写与空格；同一空位有多种写法均算正确。</p>' +
      '</div>';
  }

  function answeredCount() {
    if (!session) return 0;
    if (session.mode === 'instant') {
      return session.judged.filter(function (value) { return value !== null; }).length;
    }
    return session.answers.filter(function (answer) { return !isAnswerEmpty(answer); }).length;
  }

  function judgedCounts() {
    var right = 0;
    var wrong = 0;
    if (session) {
      session.judged.forEach(function (value) {
        if (value === true) right++;
        else if (value === false) wrong++;
      });
    }
    return { right: right, wrong: wrong };
  }

  function sheetHtml() {
    return session.items.map(function (_, index) {
      var classes = 'sheet-item';
      var judged = session.mode === 'instant' ? session.judged[index] : null;
      var done = session.mode === 'instant' ? judged !== null : !isAnswerEmpty(session.answers[index]);
      if (judged === true) classes += ' judged-right';
      else if (judged === false) classes += ' judged-wrong';
      else if (done) classes += ' answered';
      if (index === session.index) classes += ' current';
      var stateText = judged === true ? '答对' : judged === false ? '答错' : done ? '已作答' : '未作答';
      return '<button type="button" class="' + classes + '" data-jump="' + index + '"' +
        ' aria-label="第 ' + (index + 1) + ' 题，' + stateText + '">' + (index + 1) + '</button>';
    }).join('');
  }

  function renderQuizStatus() {
    if (!session) return;
    var total = session.items.length;
    var answered = answeredCount();
    $('#quiz-answered').textContent = (session.mode === 'instant' ? '已判 ' : '已答 ') + answered + ' / ' + total;
    $('#quiz-progress-bar').style.width = (total ? (answered / total) * 100 : 0) + '%';

    var statsPill = $('#quiz-stats');
    var counts = judgedCounts();
    statsPill.classList.toggle('hidden', session.mode !== 'instant');
    statsPill.textContent = '答对 ' + counts.right + ' · 答错 ' + counts.wrong;

    $('#sheet-grid').innerHTML = sheetHtml();
  }

  function renderFeedback(question, answer, correct, item) {
    var box = $('#q-feedback');
    var html = '<div class="feedback-title">' + (correct ? '✓ 回答正确' : '✗ 回答错误') + '</div>';

    if (isFillQuestion(question)) {
      var blanks = question.blanks || question.answers || [];
      html += '<p class="feedback-line">你的选择：' + esc(answerToText(question, answer)) + '</p>';
      html += '<p class="feedback-line">正确答案' + (isSelectFill(question) ? '（按空对应）：' : '（填写顺序不限）：') + '<strong>' +
        esc(blanks.map(function (group) { return Array.isArray(group) ? group[0] : group; }).join(' / ')) + '</strong></p>';
    } else {
      var order = item && item.optOrder ? item.optOrder : question.options.map(function (_, index) { return index; });
      var judge = isJudgmentQuestion(question);
      var rightPosition = order.indexOf(question.answerIndex);
      var rightLetter = rightPosition >= 0 && !judge ? LETTERS[rightPosition] : '';
      html += '<p class="feedback-line">正确答案：<strong>' +
        (rightLetter ? rightLetter + '. ' : '') + esc(question.options[question.answerIndex]) + '</strong></p>';
      if (!correct) {
        var chosenPosition = order.indexOf(answer);
        var chosenLetter = chosenPosition >= 0 && !judge ? LETTERS[chosenPosition] : '';
        html += '<p class="feedback-line">你的选择：' +
          (chosenLetter ? chosenLetter + '. ' : '') + esc(question.options[answer]) + '</p>';
      }
    }

    if (question.explanation) {
      html += '<div class="feedback-explain">解析：' + esc(question.explanation) + '</div>';
    }

    box.className = 'feedback ' + (correct ? 'is-correct' : 'is-wrong');
    box.innerHTML = html;
    box.classList.remove('hidden');
  }

  function renderQuiz() {
    if (!session) return;
    var total = session.items.length;
    var item = session.items[session.index];
    var question = activeBank[item.qi];
    var selected = session.answers[session.index];
    var isInstant = session.mode === 'instant';
    var judged = session.judged[session.index];
    var locked = isInstant && judged !== null;
    var answered = answeredCount();

    submitArmed = false;
    $('#quiz-progress-text').textContent = '第 ' + (session.index + 1) + ' / ' + total + ' 题';
    $('#quiz-progress-bar').style.width = (total ? (answered / total) * 100 : 0) + '%';
    var type = questionType(question);
    $('#q-index').innerHTML = '第 ' + (session.index + 1) + ' 题' +
      ' <span class="type-badge' + (type === 'fill' ? ' is-fill' : type === 'judgment' ? ' is-judgment' : '') + '">' +
      typeLabel(type) + '</span>' +
      (session.fixed ? ' · 固定顺序' : '') + (locked ? ' · 已判定' : '');
    $('#q-stem').textContent = question.stem;
    $('#quiz-notice').classList.add('hidden');
    $('#q-feedback').classList.add('hidden');
    $('#q-feedback').innerHTML = '';
    $('#quiz-answered').textContent = (isInstant ? '已判 ' : '已答 ') + answered + ' / ' + total;
    $('#quiz-stats').classList.toggle('hidden', !isInstant);
    var counts = judgedCounts();
    $('#quiz-stats').textContent = '答对 ' + counts.right + ' · 答错 ' + counts.wrong;

    if (isFillQuestion(question)) {
      $('#q-options').innerHTML = renderFillInputs(question, selected, locked);
      if (!locked) {
        var firstInput = $('#q-options [data-blank]');
        if (firstInput) firstInput.focus();
      }
    } else {
      $('#q-options').innerHTML = item.optOrder.map(function (originalIndex, position) {
        var letter = type === 'judgment'
          ? (originalIndex === 0 ? '对' : '错')
          : (LETTERS[position] || String(position + 1));
        var isSelected = selected === originalIndex;
        var isRight = originalIndex === question.answerIndex;
        var classes = 'option' + (type === 'judgment' ? ' option-judgment' : '');
        if (isSelected) classes += ' selected';
        if (locked && isRight) classes += ' is-right';
        if (locked && isSelected && !isRight) classes += ' is-wrong';
        return '<button type="button" class="' + classes + '"' +
          (locked ? ' aria-disabled="true" tabindex="-1"' : '') +
          ' role="radio" aria-checked="' + isSelected + '"' +
          ' data-original="' + originalIndex + '" data-position="' + position + '">' +
          '<span class="option-key">' + letter + '</span>' +
          '<span class="option-text">' + esc(question.options[originalIndex]) + '</span>' +
          '</button>';
      }).join('');
    }

    if (locked) {
      renderFeedback(question, selected, judged === true, item);
    }

    $('#sheet-grid').innerHTML = sheetHtml();

    $('#btn-submit').classList.toggle('hidden', isInstant);
    $('#btn-judge').classList.toggle('hidden', !isInstant || locked);
    $('#btn-finish').classList.toggle('hidden', !isInstant);
    $('#btn-submit').textContent = '提交并查看结果';
    $('#btn-finish').textContent = '完成练习';
    $('#btn-prev').disabled = session.index === 0;
    $('#btn-next').disabled = session.index >= total - 1;
    $('#btn-submit').classList.toggle('attention', !isInstant && session.index === total - 1);
    $('#btn-finish').classList.toggle('attention', isInstant && session.index === total - 1);
    $('#keyboard-hint').textContent = isInstant
      ? '快捷键：数字 1-9 或字母 A-H 选择选项，← → 切换题目；提交本题后答案锁定，不可重复判分'
      : '快捷键：数字 1-9 或字母 A-H 选择选项，← → 切换题目';
  }

  function goTo(index) {
    if (!session) return;
    var next = Math.min(Math.max(index, 0), session.items.length - 1);
    if (next === session.index) return;
    session.index = next;
    renderQuiz();
    scheduleProgressSave();
  }

  function judgeCurrent() {
    if (!session || session.mode !== 'instant') return;
    var index = session.index;
    if (session.judged[index] !== null) {
      toast('本题已判定，不能重复作答', 'err');
      return;
    }
    var question = activeBank[session.items[index].qi];
    var answer = session.answers[index];
    if (isAnswerEmpty(answer)) {
      var notice = $('#quiz-notice');
      notice.textContent = '请先选择或填写答案，再提交本题。';
      notice.classList.remove('hidden');
      return;
    }

    var correct = isAnswerCorrect(question, answer);
    session.judged[index] = correct;
    if (!correct) addToWrongbook(question, answer, session.source);

    renderQuiz();
    scheduleProgressSave();
    toast(correct ? '答对了' : '答错了，已收入错题本', correct ? 'ok' : 'err');
  }

  function attemptFinish() {
    if (!session) return;
    var isInstant = session.mode === 'instant';
    var pending = isInstant
      ? session.judged.filter(function (value) { return value === null; }).length
      : session.answers.filter(function (answer) { return isAnswerEmpty(answer); }).length;

    if (pending > 0 && !submitArmed) {
      submitArmed = true;
      var notice = $('#quiz-notice');
      notice.textContent = '还有 ' + pending + ' 道题未' + (isInstant ? '判定' : '作答') +
        '，未完成将计为错误。再次点击按钮确认。';
      notice.classList.remove('hidden');
      var button = isInstant ? $('#btn-finish') : $('#btn-submit');
      button.textContent = '确认完成（' + pending + ' 题未完成）';
      return;
    }

    finalizeSession();
  }

  function finalizeSession() {
    if (!session) return;
    session.finishedAt = Date.now();
    clearProgressOnFinish();

    // 收录错题：整卷模式统一在提交时收录；逐题模式判错时已即时收录，避免重复
    session.items.forEach(function (item, index) {
      var question = activeBank[item.qi];
      var answer = session.answers[index];
      if (isAnswerEmpty(answer)) return;
      if (session.mode === 'instant' && session.judged[index] !== null) return;
      if (!isAnswerCorrect(question, answer)) addToWrongbook(question, answer, session.source);
    });

    var correct = 0;
    session.items.forEach(function (item, index) {
      if (isAnswerCorrect(activeBank[item.qi], session.answers[index])) correct++;
    });

    savePracticeRecord(correct);
    renderResult();
    showView('result');
    toast('练习完成，已保存记录', 'ok');
  }

  function submitQuiz() {
    attemptFinish();
  }

  /* ============================================================
   * 六、结果与错题回顾
   * ============================================================ */
  function renderResult() {
    if (!session) return;
    var total = session.items.length;
    var correct = 0;
    session.items.forEach(function (item, index) {
      if (isAnswerCorrect(activeBank[item.qi], session.answers[index])) correct++;
    });
    var wrong = total - correct;
    var percent = total ? Math.round((correct / total) * 100) : 0;

    $('#score-value').textContent = percent + '%';
    $('#score-ring').style.background = 'conic-gradient(var(--brand) ' + percent + '%, #e8eaf1 0)';
    $('#result-title').textContent = percent === 100 ? '全部答对' : percent >= 60 ? '练习完成' : '继续加油';
    $('#result-desc').textContent = '共 ' + total + ' 道题 · ' + scopeLabel(session.scope) + ' · ' +
      modeLabel(session.mode) + ' · 来源：' + session.source +
      ' · 用时 ' + formatDuration(session.finishedAt - session.startedAt);
    $('#result-composition').textContent = '题型构成：' +
      compositionText(session.composition || compositionOf(activeBank));
    $('#result-stats').innerHTML =
      '<div class="stat ok"><span>' + correct + '</span>答对</div>' +
      '<div class="stat err"><span>' + wrong + '</span>答错 / 未答</div>' +
      '<div class="stat"><span>' + percent + '%</span>正确率</div>';
    $('#toggle-wrong-only').checked = false;
    renderReview();
  }

  function renderReview() {
    if (!session) return;
    var onlyWrong = $('#toggle-wrong-only').checked;
    var html = '';

    session.items.forEach(function (item, index) {
      var question = activeBank[item.qi];
      var userAnswer = session.answers[index];
      var isCorrect = isAnswerCorrect(question, userAnswer);
      if (onlyWrong && isCorrect) return;

      var badge = isAnswerEmpty(userAnswer)
        ? '<span class="badge neutral">未作答</span>'
        : isCorrect
          ? '<span class="badge ok">答对</span>'
          : '<span class="badge err">答错</span>';

      var bodyHtml;
      if (isFillQuestion(question)) {
        var blanks = question.blanks || question.answers || [];
        bodyHtml = '<div class="review-answer">你的填写：' +
          (isAnswerEmpty(userAnswer) ? '<em class="muted">未填写</em>' : esc(answerToText(question, userAnswer))) +
          '（填写顺序不限）</div><ul class="review-options">' + blanks.map(function (group, blankIndex) {
            return '<li class="review-option">' +
              '<span class="option-key">' + (blankIndex + 1) + '</span>' +
              '<span>第 ' + (blankIndex + 1) + ' 空正确答案：' + esc(Array.isArray(group) ? group[0] : group) + '</span>' +
              '</li>';
          }).join('') + '</ul>';
      } else {
        var isJudgment = isJudgmentQuestion(question);
        bodyHtml = '<ul class="review-options">' + item.optOrder.map(function (originalIndex, position) {
          var isRight = originalIndex === question.answerIndex;
          var isChosen = userAnswer === originalIndex;
          var classes = 'review-option';
          if (isRight) classes += ' is-correct';
          if (isChosen && !isRight) classes += ' is-wrong';

          var marks = [];
          if (isRight) marks.push('正确答案');
          if (isChosen) marks.push(isJudgment ? '你的判断' : '你的选择');

          return '<li class="' + classes + '">' +
            '<span class="option-key">' + (isJudgment ? (position === 0 ? '对' : '错') : (LETTERS[position] || String(position + 1))) + '</span>' +
            '<span>' + esc(question.options[originalIndex]) + '</span>' +
            (marks.length ? '<span class="mark">' + marks.join(' · ') + '</span>' : '') +
            '</li>';
        }).join('') + '</ul>';
      }

      html += '<article class="review-item ' + (isCorrect ? 'is-correct' : 'is-wrong') + '">' +
        '<div class="review-head"><span class="review-index">第 ' + (index + 1) + ' 题</span>' +
        '<span class="type-badge' + (isFillQuestion(question) ? ' is-fill' : isJudgmentQuestion(question) ? ' is-judgment' : '') + '">' +
        typeLabel(questionType(question)) + '</span>' + badge + '</div>' +
        '<h3 class="review-stem">' + esc(question.stem) + '</h3>' +
        bodyHtml +
        (!isCorrect && question.explanation
          ? '<div class="review-explain"><span class="explain-label">解析</span>' + esc(question.explanation) + '</div>'
          : '') +
        '</article>';
    });

    $('#review-list').innerHTML = html || '<p class="empty-note">本轮的题目全部答对，没有错题。</p>';
  }

  /* ============================================================
   * 七、事件绑定与初始化
   * ============================================================ */
  function bindEvents() {
    $('#btn-import').addEventListener('click', function () {
      importText($('#paste-input').value, '');
    });

    $('#btn-sample').addEventListener('click', loadSample);
    $('#btn-preset-linux').addEventListener('click', function () {
      loadPreset('linux');
    });
    $('#btn-preset-db').addEventListener('click', function () {
      loadPreset('database');
    });
    $('#btn-preset-os').addEventListener('click', function () {
      loadPreset('os');
    });
    $('#btn-clear-bank').addEventListener('click', clearBank);

    $('#file-input').addEventListener('change', function (event) {
      var file = event.target.files && event.target.files[0];
      handleFile(file);
      event.target.value = '';
      if (!file) $('#file-name').textContent = '';
    });

    $('#image-input').addEventListener('change', function (event) {
      var file = event.target.files && event.target.files[0];
      handleImage(file);
      event.target.value = '';
    });

    bindDropZone($('#file-drop'), handleFile);
    bindDropZone($('#image-drop'), handleImage);

    $('#btn-start').addEventListener('click', function () { startPractice(); });

    Array.prototype.forEach.call(document.querySelectorAll('input[name="answer-mode"]'), function (radio) {
      radio.addEventListener('change', applyModeHint);
    });
    Array.prototype.forEach.call(document.querySelectorAll('input[name="practice-scope"]'), function (radio) {
      radio.addEventListener('change', applyScopeHint);
    });

    $('#btn-resume').addEventListener('click', resumePractice);
    $('#btn-discard-progress').addEventListener('click', function () {
      if (!window.confirm('确定放弃进行中的练习吗？当前作答将丢失。')) return;
      discardProgress();
    });

    $('#q-options').addEventListener('click', function (event) {
      var button = event.target.closest('.option');
      if (!button || !session) return;
      if (session.mode === 'instant' && session.judged[session.index] !== null) {
        toast('本题已判定，答案不可修改', 'err');
        return;
      }
      session.answers[session.index] = Number(button.dataset.original);
      renderQuiz();
      scheduleProgressSave();
    });

    $('#q-options').addEventListener('input', function (event) {
      var input = event.target.closest('[data-blank]');
      if (!input || !session) return;
      var item = session.items[session.index];
      var question = activeBank[item.qi];
      if (!isFillQuestion(question)) return;
      if (session.mode === 'instant' && session.judged[session.index] !== null) return;

      var current = session.answers[session.index];
      var values = Array.isArray(current) ? current.slice() : [];
      values[Number(input.dataset.blank)] = input.value;
      session.answers[session.index] = values;
      renderQuizStatus();
      scheduleProgressSave();
    });

    // 下拉选择在部分浏览器只触发 change，补一个监听避免漏记
    $('#q-options').addEventListener('change', function (event) {
      var select = event.target.closest('select[data-blank]');
      if (!select || !session) return;
      var item = session.items[session.index];
      var question = activeBank[item.qi];
      if (!isSelectFill(question)) return;
      if (session.mode === 'instant' && session.judged[session.index] !== null) return;

      var current = session.answers[session.index];
      var values = Array.isArray(current) ? current.slice() : [];
      values[Number(select.dataset.blank)] = select.value;
      session.answers[session.index] = values;
      renderQuizStatus();
      scheduleProgressSave();
    });

    $('#sheet-grid').addEventListener('click', function (event) {
      var button = event.target.closest('[data-jump]');
      if (!button || !session) return;
      goTo(Number(button.dataset.jump));
    });

    $('#btn-prev').addEventListener('click', function () { goTo(session ? session.index - 1 : 0); });
    $('#btn-next').addEventListener('click', function () { goTo(session ? session.index + 1 : 0); });
    $('#btn-submit').addEventListener('click', submitQuiz);
    $('#btn-judge').addEventListener('click', judgeCurrent);
    $('#btn-finish').addEventListener('click', attemptFinish);

    $('#btn-quit').addEventListener('click', function () {
      if (!session) return;
      $('#quit-modal').classList.remove('hidden');
    });

    $('#btn-quit-cancel').addEventListener('click', function () {
      $('#quit-modal').classList.add('hidden');
    });
    $('#btn-quit-save').addEventListener('click', function () {
      if (!session) return;
      var ok = saveProgressNow(false);
      $('#quit-modal').classList.add('hidden');
      session = null;
      showView('setup');
      refreshSetup();
      refreshProgressBanner();
      toast(ok ? '进度已保存，可下次继续' : '进度未能保存', ok ? 'ok' : 'err');
    });
    $('#btn-quit-discard').addEventListener('click', function () {
      $('#quit-modal').classList.add('hidden');
      window.clearTimeout(progressTimer);
      try {
        window.localStorage.removeItem(PROGRESS_KEY);
      } catch (error) {
        reportStorageIssue('清除', error);
      }
      session = null;
      showView('setup');
      refreshSetup();
      refreshProgressBanner();
      toast('已放弃本次练习', 'ok');
    });

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden' && session && !session.finishedAt) {
        saveProgressNow(true);
      }
    });
    window.addEventListener('pagehide', function () {
      if (session && !session.finishedAt) {
        saveProgressNow(true);
      }
    });

    $('#btn-restart').addEventListener('click', function () {
      var pool = activeBank.length ? activeBank : bank;
      var source = session ? session.source : null;
      startPractice(pool, source || undefined);
    });

    $('#btn-back').addEventListener('click', function () {
      session = null;
      showView('setup');
      refreshSetup();
    });

    $('#toggle-wrong-only').addEventListener('change', renderReview);

    document.addEventListener('keydown', function (event) {
      if (!session || $('#view-quiz').classList.contains('hidden')) return;
      var target = event.target;
      var tag = (target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goTo(session.index - 1);
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goTo(session.index + 1);
        return;
      }

      var position = -1;
      if (/^[1-9]$/.test(event.key)) position = Number(event.key) - 1;
      else if (/^[a-hA-H]$/.test(event.key)) position = event.key.toUpperCase().charCodeAt(0) - 65;

      var item = session.items[session.index];
      if (session.mode === 'instant' && session.judged[session.index] !== null) return;
      if (position >= 0 && position < item.optOrder.length) {
        session.answers[session.index] = item.optOrder[position];
        renderQuiz();
        scheduleProgressSave();
      }
    });

    /* ---------- 错题本 ---------- */
    function openWrongbook() {
      renderWrongbookPage();
      showView('wrongbook');
    }

    $('#btn-open-wrongbook').addEventListener('click', openWrongbook);
    $('#btn-open-wrongbook-result').addEventListener('click', openWrongbook);
    $('#btn-wrongbook-back').addEventListener('click', function () {
      showView('setup');
      refreshSetup();
    });
    $('#btn-open-records').addEventListener('click', function () {
      renderRecordsPage();
      showView('records');
    });
    $('#btn-records-back').addEventListener('click', function () {
      showView('setup');
      refreshSetup();
    });
    $('#btn-clear-wrongbook').addEventListener('click', clearWrongbook);
    $('#btn-clear-wrongbook-page').addEventListener('click', clearWrongbook);
    $('#btn-clear-records').addEventListener('click', function () {
      if (!practiceRecords.length) {
        toast('还没有练习记录', 'err');
        return;
      }
      if (!window.confirm('确定清空全部练习记录吗？此操作不可撤销。')) return;
      practiceRecords = [];
      writeJSON(RECORDS_KEY, practiceRecords);
      renderRecordsPage();
      refreshLibraries();
      toast('练习记录已清空', 'ok');
    });

    $('#wrongbook-filter').addEventListener('change', renderWrongbookPage);
    $('#wrongbook-type').addEventListener('change', renderWrongbookPage);
    $('#wrongbook-sort').addEventListener('change', renderWrongbookPage);
    $('#records-scope').addEventListener('change', renderRecordsPage);

    $('#btn-redo-wrongbook').addEventListener('click', function () {
      startWrongbookPractice(wrongbook);
    });
    $('#btn-redo-wrongbook-filtered').addEventListener('click', function () {
      startWrongbookPractice(filteredWrongEntries());
    });

    $('#wrongbook-list').addEventListener('click', function (event) {
      var redoBtn = event.target.closest('[data-redo]');
      if (redoBtn) {
        var entry = wrongbook.find(function (item) { return item.id === redoBtn.dataset.redo; });
        if (entry) startWrongbookPractice([entry]);
        return;
      }
      var removeBtn = event.target.closest('[data-remove]');
      if (removeBtn) removeWrongEntry(removeBtn.dataset.remove);
    });

    $('#records-list').addEventListener('click', function (event) {
      var button = event.target.closest('[data-detail]');
      if (!button) return;
      var container = $('#record-detail-' + button.dataset.detail);
      if (!container) return;
      var willShow = container.classList.contains('hidden');
      if (willShow && !container.innerHTML) {
        renderRecordDetail(button.dataset.detail, container);
      }
      container.classList.toggle('hidden', !willShow);
      button.textContent = willShow ? '收起详情' : '查看详情';
    });
  }

  function restoreModePreference() {
    var saved = null;
    try {
      saved = window.localStorage.getItem(MODE_KEY);
    } catch (error) {
      saved = null;
    }
    var radios = document.querySelectorAll('input[name="answer-mode"]');
    Array.prototype.forEach.call(radios, function (radio) {
      radio.checked = radio.value === (saved === 'instant' ? 'instant' : 'whole');
    });
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (window.location.protocol === 'file:') return;
    navigator.serviceWorker.register('sw.js').catch(function (error) {
      console.warn('离线缓存注册失败（不影响使用）：', error);
    });
  }

  function init() {
    bank = loadBank();
    loadMetadata();
    purgeRetiredPresetBank();
    wrongbook = loadWrongbook();
    practiceRecords = loadRecords();
    if (!storageAvailable()) {
      reportStorageIssue('访问', new Error('浏览器禁用了本地存储或处于隐私模式'));
    }
    bindEvents();
    restoreModePreference();
    restoreScopePreference();
    applyModeHint();
    autoLoadPreset();
    refreshSetup();
    refreshProgressBanner();
    showView('setup');
    registerServiceWorker();
  }

  /* ============================================================
   * 示例题库（20 道）
   * ============================================================ */
  var SAMPLE_BANK = [
    {
      question: '在 HTML 中，用于定义超链接的标签是？',
      options: ['a 标签', 'p 标签', 'img 标签', 'div 标签'],
      answer: 'A'
    },
    {
      question: '下面哪个 CSS 属性用于设置文字大小？',
      options: ['font-weight', 'font-size', 'line-height', 'text-align'],
      answer: 'B'
    },
    {
      question: 'JavaScript 中，用于声明块级作用域变量的关键字是？',
      options: ['var', 'let', 'function', 'class'],
      answer: 'B'
    },
    {
      question: '浏览器中用于长期保存键值对数据（不随会话结束清除）的 API 是？',
      options: ['sessionStorage', 'localStorage', 'fetch', 'History'],
      answer: 'B'
    },
    {
      question: 'HTTP 状态码 404 通常表示？',
      options: ['请求成功', '服务器内部错误', '请求的资源不存在', '需要身份认证'],
      answer: 'C'
    },
    {
      question: '以下哪一项不是 JavaScript 的基本数据类型？',
      options: ['string', 'number', 'boolean', 'Array'],
      answer: 'D'
    },
    {
      question: 'HTML5 中用于绘制 2D 图形的元素是？',
      options: ['<svg2d>', '<canvas>', '<draw>', '<graphics>'],
      answer: 'B'
    },
    {
      question: '在默认盒模型（content-box）下，CSS 的 width 属性指的是？',
      options: ['内容区宽度', '内容区 + padding 的宽度', '内容区 + padding + border 的宽度', '元素占位的总宽度'],
      answer: 'A'
    },
    {
      question: 'JSON 中的键名必须使用什么包裹？',
      options: ['单引号', '双引号', '反引号', '不需要包裹'],
      answer: 'B'
    },
    {
      question: '将 JSON 字符串解析为 JavaScript 对象，应使用哪个方法？',
      options: ['JSON.stringify()', 'JSON.parse()', 'Object.assign()', 'parseInt()'],
      answer: 'B'
    },
    {
      question: '在 DOM 中查找第一个匹配 CSS 选择器的元素，应使用？',
      options: ['getElementById()', 'getElementsByTagName()', 'querySelector()', 'querySelectorAll()'],
      answer: 'C'
    },
    {
      question: 'DOM 事件冒泡的传播方向是？',
      options: ['从 window 向目标元素传播', '从目标元素向祖先元素传播', '只在同级元素之间传播', '随机方向传播'],
      answer: 'B'
    },
    {
      question: '下列哪个是 HTML5 的语义化标签？',
      options: ['<article>', '<font>', '<center>', '<marquee>'],
      answer: 'A'
    },
    {
      question: 'CSS 中实现响应式布局最常用的规则是？',
      options: ['@media', '@import', '@keyframes', '@font-face'],
      answer: 'A'
    },
    {
      question: '按常见二进制换算，1 KB 等于多少字节？',
      options: ['1000', '1024', '512', '2048'],
      answer: 'B'
    },
    {
      question: 'HTTPS 协议默认使用的端口号是？',
      options: ['21', '80', '443', '8080'],
      answer: 'C'
    },
    {
      question: '关于 localStorage，下列说法正确的是？',
      options: ['关闭浏览器后数据立即清除', '存储容量通常为 5MB 左右', '只能存储数字类型', '必须联网才能读写'],
      answer: 'B'
    },
    {
      question: 'CSS 选择器 #main 表示？',
      options: ['class 为 main 的元素', 'id 为 main 的元素', '标签名为 main 的元素', 'main 的子元素'],
      answer: 'B'
    },
    {
      question: '在事件处理函数中阻止表单默认提交行为，应调用？',
      options: ['event.stopPropagation()', 'event.preventDefault()', 'return true', 'window.close()'],
      answer: 'B'
    },
    {
      question: 'Git 中用于查看工作区与暂存区状态的命令是？',
      options: ['git log', 'git status', 'git add .', 'git push'],
      answer: 'B'
    }
  ];

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
