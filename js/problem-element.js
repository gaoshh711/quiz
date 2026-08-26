/* global ParsonsWidget */

import {LitElement, html} from 'lit';
import {unsafeHTML} from 'lit/directives/unsafe-html.js';
import {ref, createRef} from 'lit/directives/ref.js';

export class ProblemElement extends LitElement {
	static properties = {
		name: {type: String},
		description: {type: String},
		codeLines: {type: String},
		blankAnswers: {type: Array},
		problemTitle: {type: String},
		questionNumber: {type: Number},
	};

	starterRef = createRef();
	solutionRef = createRef();

	createRenderRoot() {
		return this;
	}

	render() {
		return html`
			<section class="question-heading">
				<span
					>QUESTION ${String(this.questionNumber).padStart(2, '0')}</span
				>
				<h2>${this.problemTitle}</h2>
			</section>
			<div class="row">
				<div class="col-sm-12">
					<div class="card">
						<div class="card-body">${unsafeHTML(this.description)}</div>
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
		this.parsonsWidget = new ParsonsWidget({
			sortableId: this.solutionRef.value,
			trashId: this.starterRef.value,
			idPrefix: `sortable-${this.name}-`,
		});
		this.parsonsWidget.init(this.codeLines);
		this.parsonsWidget.alphabetize();
	}

	submission() {
		return {
			problem: this.name,
			answer: this.parsonsWidget.answer(),
			...this.parsonsWidget.grade(this.blankAnswers),
		};
	}
}

customElements.define('problem-element', ProblemElement);
