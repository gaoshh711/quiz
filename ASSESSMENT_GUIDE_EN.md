# Algorithm Faded Parsons Assessment & Scoring Rubric (Instructor Guide)

This assessment suite provides two structurally isomorphic intermediate parallel forms (**Form A** and **Form B**) designed for counterbalanced **AB / BA** pre-test and post-test evaluation across four core algorithms modules: **Divide & Conquer**, **Greedy Algorithms**, **Dynamic Programming**, and **Network Flow**.

---

## 1. Unified Structure & Scoring Rubric (100 Points per Form)

1. **Uniform Problem Structure**: Each of the 4 problems per form consists of **9 draggable code blocks** (no distractor blocks) and **4 faded blanks**. Participants place all 9 blocks in the workspace with the correct vertical order and Python indentation, and fill in all 4 blanks.
2. **Fine-Grained Objective Scoring (25 pts/problem × 4 problems = 100 pts/form)**:
   - **Structure & Indentation (9 pts/problem)**: **1 pt** per code block placed at the exact expected line index and indentation level.
   - **Algorithmic Blank Checkpoints (16 pts/problem)**: **4 pts** per blank, each targeting a distinct cognitive decision point aligned between Form A and Form B.
   - **Canonical Equivalence Matching**: The scorer normalizes whitespace around Python operators and accepts mathematically equivalent expressions (e.g., `arr[i] - arr[j] > diff` and `arr[i] > arr[j] + diff`).
3. **Blind Administration**: The interface tracks only neutral completion counts (blocks placed / blanks filled) and **never displays correctness or scores** to participants. Clicking *Complete & Export* downloads a structured JSON file containing the full rubric breakdown.

---

## 2. Isomorphic Form A ↔ Form B Blueprint & Scoring Checkpoints

### Module 1: Divide & Conquer (`01_DC_A` ↔ `01_DC_B`)
- **Form A (`01_DC_A`)**: `count_diff_threshold_pairs(nums, diff)` — count `(i < j)` with `nums[i] - nums[j] > diff`
- **Form B (`01_DC_B`)**: `count_ratio_threshold_pairs(nums, factor)` — count `(i < j)` with `nums[j] >= factor * nums[i]`
- **Shared Skeleton**: 9 blocks (indent profile `[0, 4, 8, 8, 8, 12, 8, 8, 4]`), merge-sort D&C with decoupled linear two-pointer cross-midpoint sweep before ascending merge.

| Checkpoint | Pts | Cognitive Focus | Form A Canonical (Distractors) | Form B Canonical (Distractors) |
|---|---:|---|---|---|
| Blocks & Indents | 9 | Line order & indentation | 9 × 1 pt | 9 × 1 pt |
| `B1` | 4 | Right-half pointer initialization | `mid` (`lo` / `mid + 1`) | `mid` (`lo` / `mid + 1`) |
| `B2` | 4 | Cross-midpoint threshold predicate | `arr[i] - arr[j] > diff` (`>=` / `arr[i] > arr[j]`) | `arr[j] < factor * arr[i]` (`<=` / `>=`) |
| `B3` | 4 | Valid cross-pair accumulation | `j - mid` (`hi - j` / `j - lo`) | `hi - j` (`j - mid` / `hi - mid`) |
| `B4` | 4 | In-place sorted slice write-back | `lo:hi` (`lo:mid` / `0:hi`) | `lo:hi` (`lo:mid` / `0:hi`) |

### Module 2: Greedy Algorithms (`02_GREEDY_A` ↔ `02_GREEDY_B`)
- **Form A (`02_GREEDY_A`)**: `min_intervals_to_cover(intervals, target_start, target_end)`
- **Form B (`02_GREEDY_B`)**: `min_sprinklers_to_cover(sprinklers, length)`
- **Shared Skeleton**: 9 blocks (indent profile `[0, 4, 4, 4, 8, 12, 8, 8, 4]`), start-endpoint sorting + farthest-reach greedy sweep + gap detection.

| Checkpoint | Pts | Cognitive Focus | Form A Canonical (Distractors) | Form B Canonical (Distractors) |
|---|---:|---|---|---|
| Blocks & Indents | 9 | Line order & indentation | 9 × 1 pt | 9 × 1 pt |
| `B1` | 4 | Primary greedy sort key | `x[0]` (`x[1]` / `-x[0]`) | `x[0]` (`x[1]` / `-x[0]`) |
| `B2` | 4 | Closed-interval continuity predicate | `<=` (`<` / `>=`) | `<=` (`<` / `>=`) |
| `B3` | 4 | Greedy farthest-reach update | `ordered[idx][1]` (`ordered[idx][0]` / length) | `intervals[idx][1]` (`intervals[idx][0]` / length) |
| `B4` | 4 | Unreachable gap sentinel | `-1` (`0` / `count`) | `-1` (`0` / `count`) |

### Module 3: Dynamic Programming (`03_DP_A` ↔ `03_DP_B`)
- **Form A (`03_DP_A`)**: `exact_capacity_max_value(capacity, items)`
- **Form B (`03_DP_B`)**: `exact_target_min_cost(target_score, modules)`
- **Shared Skeleton**: 9 blocks (indent profile `[0, 4, 4, 8, 12, 16, 16, 20, 4]`), unreachable sentinel initialization + 1D reverse-loop 0-1 transition.

| Checkpoint | Pts | Cognitive Focus | Form A Canonical (Distractors) | Form B Canonical (Distractors) |
|---|---:|---|---|---|
| Blocks & Indents | 9 | Line order & indentation | 9 × 1 pt | 9 × 1 pt |
| `B1` | 4 | Exact-constraint sentinel init | `neg_inf` / `-10**18` (`0` / `-1`) | `pos_inf` / `10**18` (`0` / `-1`) |
| `B2` | 4 | 0-1 reverse loop step | `-1` (`1` / `-weight`) | `-1` (`1` / `-score`) |
| `B3` | 4 | Predecessor state index | `c - weight` (`c - 1` / `c + weight`) | `s - score` (`s - 1` / `s + score`) |
| `B4` | 4 | Optimization comparison operator | `>` / `>=` (`<` / `==`) | `<` / `<=` (`>` / `==`) |

### Module 4: Network Flow (`04_FLOW_A` ↔ `04_FLOW_B`)
- **Form A (`04_FLOW_A`)**: `multi_source_sink_max_flow(n, sources, sinks, edges)`
- **Form B (`04_FLOW_B`)**: `min_unmet_supply_demand(n, supplies, demands, links)`
- **Shared Skeleton**: 9 blocks (indent profile `[0, 4, 4, 4, 8, 8, 8, 8, 4]`), super-source/sink construction + Edmonds-Karp BFS residual augmentation.

| Checkpoint | Pts | Cognitive Focus | Form A Canonical (Distractors) | Form B Canonical (Distractors) |
|---|---:|---|---|---|
| Blocks & Indents | 9 | Line order & indentation | 9 × 1 pt | 9 × 1 pt |
| `B1` | 4 | Parallel edge capacity accumulation | `+=` (`=` / `-=`) | `+=` (`=` / `-=`) |
| `B2` | 4 | Positive residual capacity BFS check | `>` (`>=` / `==`) | `>` (`>=` / `==`) |
| `B3` | 4 | Reverse residual edge update | `+=` (`-=` / `=`) | `+=` (`-=` / `=`) |
| `B4` | 4 | Final reduction return expression | `total_flow` (`bottleneck` / diff) | `total_demand - total_flow` (`total_flow` / reversed) |

---

## 3. Exported JSON Schema

Each submission exports `assessment-form-<A|B>[-<ParticipantID>].json` containing:
- Session metadata: `schema_version`, `form`, `participant_id`, `language`, `started_at`, `completed_at`, `elapsed_seconds`.
- Aggregate totals: `score` (0–100), `max_score` (100), `accuracy`, `line_score` (0–36), `blank_score` (0–64), and correct/incorrect line & blank counts.
- Per-problem breakdown (`problems[]`): `problem_id`, `problem_code`, `module_en`, `module_zh`, `score` (0–25), raw `answer`, and `blank_details[]` (checkpoint id, bilingual label, weight, user input, accepted answers, correctness, and earned points).
