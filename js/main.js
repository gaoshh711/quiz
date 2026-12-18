import yaml from 'js-yaml';

import {get, set} from './user-storage.js';
import './problem-element.js';

const LS_RESULT = '-result';
const LS_LANG = 'quiz-lang';

const FORMS = {
	A: ['01_DC_A', '02_GREEDY_A', '03_DP_A', '04_FLOW_A'],
	B: ['01_DC_B', '02_GREEDY_B', '03_DP_B', '04_FLOW_B'],
};

const I18N = {
	zh: {
		htmlLang: 'zh-CN',
		navBrand: 'Faded Parsons',
		backHome: '← 返回',
		pageTitle: (form) => `算法测评 ${form} 卷 · Faded Parsons`,
		formBadge: (form) => `FORM ${form}`,
		formTitle: (form) => `${form} 卷`,
		participantPlaceholder: '参与者编号',
		completeBtn: '完成并导出',
		progress: (p) =>
			`${p.placedLines}/${p.totalLines} 块 · ${p.filledBlanks}/${p.totalBlanks} 空`,
		incompleteConfirm: (p) =>
			`仍有未完成项（${p.placedLines}/${p.totalLines} 块，${p.filledBlanks}/${p.totalBlanks} 空），确认导出？`,
		exportedBanner: (filename) => `已导出 ${filename}`,
	},
	en: {
		htmlLang: 'en',
		navBrand: 'Faded Parsons',
		backHome: '← Back',
		pageTitle: (form) => `Form ${form} · Faded Parsons`,
		formBadge: (form) => `FORM ${form}`,
		formTitle: (form) => `Form ${form}`,
		participantPlaceholder: 'Participant ID',
		completeBtn: 'Complete & Export',
		progress: (p) =>
			`${p.placedLines}/${p.totalLines} blocks · ${p.filledBlanks}/${p.totalBlanks} blanks`,
		incompleteConfirm: (p) =>
			`Incomplete items (${p.placedLines}/${p.totalLines} blocks, ${p.filledBlanks}/${p.totalBlanks} blanks). Export anyway?`,
		exportedBanner: (filename) => `Exported ${filename}`,
	},
};

function resolveForm(params) {
	const rawForm = (params.get('form') || '').toUpperCase();
	if (rawForm === 'B') return 'B';
	if (rawForm === 'A') return 'A';
	return params.get('set') === '2' ? 'B' : 'A';
}

function resolveLang(params) {
	const urlLang = params.get('lang');
	if (urlLang === 'en' || urlLang === 'zh') return urlLang;
	const saved = get(LS_LANG, 'zh');
	return saved === 'en' ? 'en' : 'zh';
}

export async function initWidget() {
	const params = new URL(document.location).searchParams;
	const formCode = resolveForm(params);
	const setNumber = formCode === 'B' ? 2 : 1;
	let currentLang = resolveLang(params);

	const configs = await Promise.all(
		FORMS[formCode].map(async (name) => ({
			name,
			config: yaml.load(
				await fetch(`parsons_probs/${name}.yaml`).then((res) => res.text())
			),
		}))
	);

	const wrapper = document.getElementById('problem-wrapper');
	const problemElements = [];

	const updateProgress = () => {
		const summary = problemElements.reduce(
			(acc, el) => {
				const p = el.progress();
				acc.placedLines += p.placed_lines;
				acc.totalLines += p.total_lines;
				acc.filledBlanks += p.filled_blanks;
				acc.totalBlanks += p.total_blanks;
				return acc;
			},
			{placedLines: 0, totalLines: 0, filledBlanks: 0, totalBlanks: 0}
		);
		const t = I18N[currentLang];
		const statusEl = document.getElementById('progress-status');
		if (statusEl) {
			statusEl.textContent = t.progress(summary);
		}
		return summary;
	};

	const applyLanguage = (lang) => {
		currentLang = lang === 'en' ? 'en' : 'zh';
		const t = I18N[currentLang];
		document.documentElement.lang = t.htmlLang;
		document.title = t.pageTitle(formCode);
		document.getElementById('nav-brand').textContent = t.navBrand;
		document.getElementById('back-home').textContent = t.backHome;
		document.getElementById('back-home').href = `index.html?lang=${currentLang}`;
		document.getElementById('nav-brand').href = `index.html?lang=${currentLang}`;
		document.getElementById('set-number').textContent = t.formBadge(formCode);
		document.getElementById('set-title').textContent = t.formTitle(formCode);
		document.getElementById('participant-id').placeholder =
			t.participantPlaceholder;
		document.getElementById('complete-set').textContent = t.completeBtn;

		document.querySelectorAll('.lang-btn').forEach((btn) => {
			btn.classList.toggle('active', btn.dataset.lang === currentLang);
		});

		problemElements.forEach((el) => {
			el.lang = currentLang;
		});

		set(LS_LANG, currentLang);
		const nextUrl = new URL(window.location.href);
		nextUrl.searchParams.set('form', formCode);
		nextUrl.searchParams.set('lang', currentLang);
		window.history.replaceState({}, '', nextUrl.toString());
		updateProgress();
	};

	configs.forEach(({name, config}, index) => {
		const problem = document.createElement('problem-element');
		problem.name = name;
		problem.problemId = config['problem_id'];
		problem.problemCode = config['problem_code'];
		problem.form = config['form'];
		problem.lang = currentLang;
		problem.moduleEn = config['module_en'];
		problem.moduleZh = config['module_zh'];
		problem.problemNameEn = config['problem_name_en'];
		problem.problemNameZh = config['problem_name_zh'];
		problem.descriptionEn = config['problem_description_en'];
		problem.descriptionZh = config['problem_description_zh'];
		problem.codeLines = config['code_lines'];
		problem.scoringPoints = config['scoring_points'];
		problem.blankAnswers = config['blank_answers'];
		problem.lineWeight = config['line_weight'] || 1;
		problem.questionNumber = index + 1;
		problem.onProgressChange = updateProgress;
		wrapper.appendChild(problem);
		problemElements.push(problem);
	});

	document.querySelectorAll('.lang-btn').forEach((btn) => {
		btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
	});

	applyLanguage(currentLang);
	const startedAt = new Date();

	document.getElementById('complete-set').addEventListener('click', () => {
		const progress = updateProgress();
		const t = I18N[currentLang];
		const isIncomplete =
			progress.placedLines < progress.totalLines ||
			progress.filledBlanks < progress.totalBlanks;
		if (isIncomplete && !window.confirm(t.incompleteConfirm(progress))) {
			return;
		}
		const participantId = sanitizeParticipantId(
			document.getElementById('participant-id').value
		);
		const result = collectResult(
			formCode,
			setNumber,
			participantId,
			currentLang,
			startedAt
		);
		saveResult(formCode, result);
		const filename = downloadResult(formCode, participantId, result);
		const banner = document.getElementById('export-banner');
		if (banner) {
			banner.textContent = t.exportedBanner(filename);
			banner.hidden = false;
		}
	});
}

function sanitizeParticipantId(raw) {
	return String(raw || '')
		.trim()
		.replace(/[^a-zA-Z0-9_-]/g, '');
}

function collectResult(formCode, setNumber, participantId, language, startedAt) {
	const completedAt = new Date();
	const problems = Array.from(
		document.querySelectorAll('problem-element'),
		(problem) => problem.submission()
	);
	const score = problems.reduce((acc, p) => acc + p.score, 0);
	const maxScore = problems.reduce((acc, p) => acc + p.max_score, 0);
	const lineScore = problems.reduce((acc, p) => acc + p.line_score, 0);
	const maxLineScore = problems.reduce((acc, p) => acc + p.max_line_score, 0);
	const blankScore = problems.reduce((acc, p) => acc + p.blank_score, 0);
	const maxBlankScore = problems.reduce((acc, p) => acc + p.max_blank_score, 0);
	return {
		schema_version: '2.0',
		form: formCode,
		set: setNumber,
		participant_id: participantId || null,
		language,
		started_at: startedAt.toISOString(),
		completed_at: completedAt.toISOString(),
		elapsed_seconds: Math.round((completedAt - startedAt) / 1000),
		totals: {
			questions: problems.length,
			score,
			max_score: maxScore,
			accuracy: maxScore > 0 ? Number((score / maxScore).toFixed(4)) : 0,
			line_score: lineScore,
			max_line_score: maxLineScore,
			blank_score: blankScore,
			max_blank_score: maxBlankScore,
			correct_lines: problems.reduce((acc, p) => acc + p.correct_lines, 0),
			incorrect_lines: problems.reduce((acc, p) => acc + p.incorrect_lines, 0),
			correct_blanks: problems.reduce((acc, p) => acc + p.correct_blanks, 0),
			incorrect_blanks: problems.reduce(
				(acc, p) => acc + p.incorrect_blanks,
				0
			),
		},
		problems,
	};
}

function saveResult(formCode, result) {
	set(`form-${formCode}${LS_RESULT}`, JSON.stringify(result));
}

function downloadResult(formCode, participantId, result) {
	const suffix = participantId ? `-${participantId}` : '';
	const filename = `assessment-form-${formCode}${suffix}.json`;
	const url = URL.createObjectURL(
		new Blob([JSON.stringify(result, null, 2)], {type: 'application/json'})
	);
	const link = document.createElement('a');
	link.href = url;
	link.download = filename;
	link.click();
	URL.revokeObjectURL(url);
	return filename;
}
