/* global ParsonsWidget */

import {LitElement, html} from 'lit';
import {unsafeHTML} from 'lit/directives/unsafe-html.js';
import {ref, createRef} from 'lit/directives/ref.js';

const ZONE_LABELS = {
	zh: {
		trash: '从这里拖拽代码块（共 9 块）',
		solution: '在此构建完整解答（注意上下顺序与缩进）',
		questionPrefix: '第',
		questionSuffix: '题',
	},
	en: {
		trash: 'Drag code blocks from here (9 blocks)',
		solution: 'Construct your solution here (order & indentation matter)',
		questionPrefix: 'QUESTION ',
		questionSuffix: '',
	},
};

export class ProblemElement extends LitElement {
	static properties = {
		name: {type: String},
		problemId: {type: String},
		problemCode: {type: String},
		form: {type: String},
		lang: {type: String},
		moduleEn: {type: String},
		moduleZh: {type: String},
		problemNameEn: {type: String},
		problemNameZh: {type: String},
		descriptionEn: {type: String},
		descriptionZh: {type: String},
		codeLines: {type: String},
		scoringPoints: {type: Array},
		blankAnswers: {type: Array},
		lineWeight: {type: Number},
		questionNumber: {type: Number},
		onProgressChange: {attribute: false},
	};

	starterRef = createRef();
	solutionRef = createRef();

	constructor() {
		super();
		this.lang = 'zh';
		this.lineWeight = 1;
	}

	createRenderRoot() {
		return this;
	}

	render() {
		const isZh = this.lang !== 'en';
		const labels = isZh ? ZONE_LABELS.zh : ZONE_LABELS.en;
		const title = isZh
			? this.problemNameZh || this.problemNameEn
			: this.problemNameEn || this.problemNameZh;
		const moduleLabel = isZh
			? this.moduleZh || this.moduleEn
			: this.moduleEn || this.moduleZh;
		const description = isZh
			? this.descriptionZh || this.descriptionEn
			: this.descriptionEn || this.descriptionZh;
		const qLabel = isZh
			? `${labels.questionPrefix} ${String(this.questionNumber).padStart(2, '0')} ${labels.questionSuffix}`
			: `${labels.questionPrefix}${String(this.questionNumber).padStart(2, '0')}`;

		return html`
			<section class="question-heading">
				<span>${qLabel}</span>
				<span class="module-pill">${moduleLabel}</span>
				<h2>${title}</h2>
			</section>
			<div class="row">
				<div class="col-sm-12">
					<div class="card">
						<div class="card-body">${unsafeHTML(description)}</div>
					</div>
				</div>
			</div>

			<div class="row mt-4">
				<div class="col-sm-12">
					<div class="card">
						<div class="card-body">
							<div
								${ref(this.starterRef)}
								class="sortable-code starter"
							></div>
							<div
								${ref(this.solutionRef)}
								class="sortable-code solution"
							></div>
							<div style="clear:both"></div>
						</div>
					</div>
				</div>
			</div>
		`;
	}

	firstUpdated() {
		const labels = this.lang === 'en' ? ZONE_LABELS.en : ZONE_LABELS.zh;
		this.parsonsWidget = new ParsonsWidget({
			sortableId: this.solutionRef.value,
			trashId: this.starterRef.value,
			idPrefix: `sortable-${this.name}-`,
			trash_label: labels.trash,
			solution_label: labels.solution,
			onSortableUpdate: () => {
				if (typeof this.onProgressChange === 'function') {
					this.onProgressChange();
				}
			},
		});
		this.parsonsWidget.init(this.codeLines);
		this.parsonsWidget.alphabetize();

		this.addEventListener('input', (event) => {
			if (
				event.target &&
				event.target.classList &&
				event.target.classList.contains('text-box') &&
				typeof this.onProgressChange === 'function'
			) {
				this.onProgressChange();
			}
		});
	}

	updated(changedProperties) {
		if (changedProperties.has('lang') && this.parsonsWidget) {
			const labels = this.lang === 'en' ? ZONE_LABELS.en : ZONE_LABELS.zh;
			this.parsonsWidget.setLabels(labels.trash, labels.solution);
		}
	}

	progress() {
		if (!this.parsonsWidget) {
			return {
				placed_lines: 0,
				total_lines: 9,
				filled_blanks: 0,
				total_blanks: 4,
			};
		}
		return this.parsonsWidget.progress();
	}

	submission() {
		const scoringSpec =
			Array.isArray(this.scoringPoints) && this.scoringPoints.length > 0
				? this.scoringPoints
				: this.blankAnswers;
		return {
			problem: this.name,
			problem_id: this.problemId,
			problem_code: this.problemCode,
			form: this.form,
			module_en: this.moduleEn,
			module_zh: this.moduleZh,
			answer: this.parsonsWidget.answer(),
			...this.parsonsWidget.grade(scoringSpec, this.lineWeight),
		};
	}
}

customElements.define('problem-element', ProblemElement);
