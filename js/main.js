import yaml from 'js-yaml';

import {set} from './user-storage.js';
import './problem-element.js';

const LS_RESULT = '-result';
const SETS = {
	1: ['01_SEQ_1', '02_SEARCH_1', '03_GRAPH_1', '04_DP_1', '05_STRUCT_1'],
	2: ['01_SEQ_2', '02_SEARCH_2', '03_GRAPH_2', '04_DP_2', '05_STRUCT_2'],
};

export async function initWidget() {
	const params = new URL(document.location).searchParams;
	const setNumber = params.get('set') === '2' ? '2' : '1';
	const configs = await Promise.all(
		SETS[setNumber].map(async (name) => ({
			name,
			config: yaml.load(
				await fetch(`parsons_probs/${name}.yaml`).then((res) => res.text())
			),
		}))
	);

	document.title = `Faded Parsons 第 ${setNumber} 套卷`;
	document.getElementById('set-number').textContent = `SET 0${setNumber}`;
	document.getElementById('set-title').textContent = `第 ${setNumber} 套卷`;

	const wrapper = document.getElementById('problem-wrapper');
	configs.forEach(({name, config}, index) => {
		const problem = document.createElement('problem-element');
		problem.name = name;
		problem.description = config['problem_description'];
		problem.codeLines = config['code_lines'];
		problem.blankAnswers = config['blank_answers'];
		problem.problemTitle = config['problem_name'];
		problem.questionNumber = index + 1;
		wrapper.appendChild(problem);
	});
	const startedAt = new Date();

	document.getElementById('complete-set').addEventListener('click', () => {
		saveResult(setNumber, collectResult(setNumber, startedAt));
	});
	document.getElementById('export-set').addEventListener('click', () => {
		const result = collectResult(setNumber, startedAt);
		saveResult(setNumber, result);
		downloadResult(setNumber, result);
	});
}

function collectResult(setNumber, startedAt) {
	const completedAt = new Date();
	const problems = Array.from(
		document.querySelectorAll('problem-element'),
		(problem) => problem.submission()
	);
	return {
		set: Number(setNumber),
		started_at: startedAt.toISOString(),
		completed_at: completedAt.toISOString(),
		elapsed_seconds: Math.round((completedAt - startedAt) / 1000),
		totals: {
			questions: problems.length,
			incorrect_lines: problems.reduce(
				(total, problem) => total + problem.incorrect_lines,
				0
			),
			incorrect_blanks: problems.reduce(
				(total, problem) => total + problem.incorrect_blanks,
				0
			),
		},
		problems,
	};
}

function saveResult(setNumber, result) {
	set(`set-${setNumber}${LS_RESULT}`, JSON.stringify(result));
}

function downloadResult(setNumber, result) {
	const url = URL.createObjectURL(
		new Blob([JSON.stringify(result, null, 2)], {type: 'application/json'})
	);
	const link = document.createElement('a');
	link.href = url;
	link.download = `fpp-set-${setNumber}-result.json`;
	link.click();
	URL.revokeObjectURL(url);
}
