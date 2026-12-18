# Algorithm Faded Parsons Assessment (Bilingual · Form A / Form B)

A static, bilingual (**中文 / English**) Faded Parsons Problems assessment web app designed for counterbalanced **AB / BA** pre-test and post-test evaluations across four core algorithmic paradigms.

## Assessment Structure

- **Two Structurally Isomorphic Parallel Forms**: **Form A** (`problem.html?form=A`) and **Form B** (`problem.html?form=B`).
- **4 Modules × 1 Intermediate Problem per Form** (4 problems per form, 8 problems total):
  1. **Divide & Conquer / 分治算法** (`01_DC_A` / `01_DC_B`)
  2. **Greedy Algorithms / 贪心算法** (`02_GREEDY_A` / `02_GREEDY_B`)
  3. **Dynamic Programming / 动态规划** (`03_DP_A` / `03_DP_B`)
  4. **Network Flow / 网络流** (`04_FLOW_A` / `04_FLOW_B`)
- **Uniform Granularity & Rubric (100 Points / Form)**:
  - Each problem has **9 draggable code blocks** (1 pt each = **9 pts** for exact line order & indentation) and **4 faded blanks** (4 pts each = **16 pts** targeting key algorithmic decisions), totaling **25 pts/problem** and **100 pts/form**.
  - Blank grading uses operator-whitespace normalization and accepts mathematically equivalent expressions.
  - Grading results are **hidden** from participants during the session and exported to a structured JSON file (`assessment-form-<A|B>[-<ID>].json`) along with elapsed time and per-checkpoint scoring details.

## Bilingual Support

- Instant **中文 / EN** switching in the navigation bar on both `index.html` and `problem.html` (also configurable via `?lang=zh` or `?lang=en`).
- Switching languages during an assessment preserves all placed blocks and typed blank entries.

## Documentation

- 中文教师版与得分点细则：[ASSESSMENT_GUIDE_ZH.md](ASSESSMENT_GUIDE_ZH.md)
- English Instructor Guide & Scoring Rubric: [ASSESSMENT_GUIDE_EN.md](ASSESSMENT_GUIDE_EN.md)

## Local Development & Build

```bash
npm install
npm run build   # builds dist/bundle.js for static hosting (e.g., GitHub Pages)
npm start       # serves locally via python3 -m http.server
```
