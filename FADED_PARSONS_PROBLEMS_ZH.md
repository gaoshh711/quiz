# CodeCraft Faded Parsons Problems（教师版）

本题集依据当前研究题库的 5 个知识点设计，每个知识点 2 题，共 10 题。所有题目均为项目原创练习，不复用 Exercism 的题目表述或测试。

## 统一作答规则

1. 每题必须使用 A–H 八个代码块且每块恰好使用一次。
2. 只能调整代码块的上下顺序；不得修改块内代码或缩进。
3. 每个渐隐空只能从该空给出的三个候选项中选择一个。
4. 函数必须满足题目契约和全部示例。
5. “唯一答案”指在以上封闭作答空间内，代码块顺序与三个填空的组合唯一；不讨论脱离给定代码块后重新编写的其他算法。

## 难度配平

| 知识点 | 题目 | 难度 | 代码块 | 渐隐空 | 干扰块 | 建议时间 |
|---|---|---|---:|---:|---:|---:|
| 序列遍历与局部状态 | FPP-SEQ-01 / 02 | 中等 | 8 / 8 | 3 / 3 | 0 / 0 | 10 / 10 分钟 |
| 有序搜索与候选边界 | FPP-SEARCH-01 / 02 | 中等 | 8 / 8 | 3 / 3 | 0 / 0 | 10 / 10 分钟 |
| 网格与图状态遍历 | FPP-GRAPH-01 / 02 | 中等 | 8 / 8 | 3 / 3 | 0 / 0 | 12 / 12 分钟 |
| 动态状态转移与优化 | FPP-DP-01 / 02 | 中等 | 8 / 8 | 3 / 3 | 0 / 0 | 12 / 12 分钟 |
| 递归与嵌套数据不变量 | FPP-STRUCT-01 / 02 | 中等 | 8 / 8 | 3 / 3 | 0 / 0 | 12 / 12 分钟 |

## 唯一性验证

- 10 份参考答案均已从本文档代码块直接编译，并通过 32 个正常、边界与反例检查。
- 每题已穷举 `8! × 3³ = 1,088,640` 种“代码块顺序 × 填空”组合；在固定缩进和题目契约下，每题恰有 1 个组合通过。

---

## 学生题目

### FPP-SEQ-01：最长连续上升段

**知识点：** 序列遍历与局部状态  
**任务：** 完成 `longest_rise(nums)`，返回列表中最长的“严格连续上升”片段长度；空列表返回 `0`。

示例：

```python
longest_rise([1, 2, 3, 2, 4]) == 3
longest_rise([1, 2, 2, 3]) == 2
```

已打乱代码块：

```python
# 块 F
        else:
            current = 1

# 块 C
    for i in range([空1], len(nums)):

# 块 A
def longest_rise(nums):

# 块 H
    return best

# 块 E
            current += 1

# 块 B
    if not nums:
        return 0
    current = best = 1

# 块 G
        best = max(best, [空3])

# 块 D
        if nums[i] [空2] nums[i - 1]:
```

候选项：

- 空1：`0` / `1` / `2`
- 空2：`>` / `>=` / `<`
- 空3：`current` / `nums[i]` / `i`

### FPP-SEQ-02：固定窗口最大和

**知识点：** 序列遍历与局部状态  
**任务：** 完成 `max_window_sum(nums, k)`，返回长度恰好为 `k` 的连续窗口的最大元素和。保证 `1 <= k <= len(nums)`。

示例：

```python
max_window_sum([4, -1, 2, 10, -3], 2) == 12
max_window_sum([-5, -2, -3], 2) == -5
```

已打乱代码块：

```python
# 块 G
        best = max(best, [空3])

# 块 D
    for i in range(k, len(nums)):

# 块 B
    window = sum(nums[:[空1]])

# 块 H
    return best

# 块 E
        leaving = nums[[空2]]

# 块 A
def max_window_sum(nums, k):

# 块 C
    best = window

# 块 F
        window = window - leaving + nums[i]
```

候选项：

- 空1：`k - 1` / `k` / `k + 1`
- 空2：`i - 1` / `i - k` / `i`
- 空3：`window` / `leaving` / `nums[i]`

### FPP-SEARCH-01：第一个不小于目标值的位置

**知识点：** 有序搜索与候选边界  
**任务：** 完成 `lower_bound(values, target)`。`values` 已按非降序排列；函数返回第一个满足 `values[i] >= target` 的索引，不存在时返回 `len(values)`。

示例：

```python
lower_bound([1, 3, 3, 7], 3) == 1
lower_bound([1, 3, 3, 7], 4) == 3
```

已打乱代码块：

```python
# 块 D
        mid = (lo + hi) // 2

# 块 H
    return lo

# 块 B
    lo, hi = 0, [空1]

# 块 F
        else:

# 块 A
def lower_bound(values, target):

# 块 G
            hi = mid

# 块 C
    while lo < hi:

# 块 E
        if values[mid] [空2] target:
            lo = [空3]
```

候选项：

- 空1：`len(values) - 1` / `len(values)` / `len(values) + 1`
- 空2：`<` / `<=` / `>`
- 空3：`mid - 1` / `mid` / `mid + 1`

### FPP-SEARCH-02：整数平方根下界

**知识点：** 有序搜索与候选边界  
**任务：** 完成 `floor_sqrt(n)`，返回非负整数 `n` 的平方根向下取整值。

示例：

```python
floor_sqrt(15) == 3
floor_sqrt(16) == 4
```

已打乱代码块：

```python
# 块 E
        if [空3]:
            lo = mid

# 块 C
    while [空2]:

# 块 H
    return lo

# 块 A
def floor_sqrt(n):

# 块 G
            hi = mid

# 块 D
        mid = (lo + hi) // 2

# 块 B
    lo, hi = 0, [空1]

# 块 F
        else:
```

候选项：

- 空1：`1` / `n // 2` / `n + 1`
- 空2：`lo < hi` / `lo + 1 < hi` / `lo + 2 < hi`
- 空3：`mid * mid < n` / `mid * mid <= n` / `mid * mid >= n`

### FPP-GRAPH-01：网格最短路径

**知识点：** 网格与图状态遍历  
**任务：** 完成 `shortest_path(grid, start, goal)`。非空矩形网格中 `0` 可通行、`1` 不可通行，只能上下左右移动；`start` 与 `goal` 均为可通行的 `(行, 列)`。返回最少步数，不可达时返回 `-1`。

示例：

```python
shortest_path([[0, 0], [1, 0]], (0, 0), (1, 1)) == 2
shortest_path([[0, 1], [1, 0]], (0, 0), (1, 1)) == -1
```

已打乱代码块：

```python
# 块 F
            if (0 <= nr < rows and 0 <= nc < cols
                    and grid[nr][nc] == 0
                    and (nr, nc) [空2] seen):

# 块 B
    rows, cols = len(grid), len(grid[0])
    queue = deque([(start, 0)])
    seen = {start}

# 块 H
    return -1

# 块 D
        (r, c), distance = queue.[空1]()
        if (r, c) == goal:
            return distance

# 块 A
from collections import deque

def shortest_path(grid, start, goal):

# 块 G
                seen.add((nr, nc))
                queue.append(((nr, nc), [空3]))

# 块 C
    while queue:

# 块 E
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
```

候选项：

- 空1：`append` / `pop` / `popleft`
- 空2：`in` / `not in` / `==`
- 空3：`distance - 1` / `distance` / `distance + 1`

### FPP-GRAPH-02：岛屿数量

**知识点：** 网格与图状态遍历  
**任务：** 完成 `count_islands(grid)`。矩形网格中 `1` 是陆地、`0` 是水；上下左右相邻的陆地属于同一岛屿。空网格返回 `0`。

示例：

```python
count_islands([[1, 1, 0], [0, 1, 0], [0, 0, 1]]) == 2
count_islands([[0, 0], [0, 0]]) == 0
```

已打乱代码块：

```python
# 块 E
            islands += 1
            stack = [(r, c)]
            seen.add((r, c))

# 块 H
    return islands

# 块 C
    for r in range(rows):
        for c in range(cols):

# 块 A
def count_islands(grid):

# 块 G
                    if (0 <= nr < rows and 0 <= nc < cols
                            and grid[nr][nc] == 1
                            and (nr, nc) [空3] seen):
                        seen.add((nr, nc))
                        stack.append((nr, nc))

# 块 B
    if not grid:
        return 0
    rows, cols = len(grid), len(grid[0])
    seen = set()
    islands = 0

# 块 F
            while stack:
                cr, cc = stack.[空2]()
                for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nr, nc = cr + dr, cc + dc

# 块 D
            if grid[r][c] == [空1] or (r, c) in seen:
                continue
```

候选项：

- 空1：`0` / `1` / `None`
- 空2：`append` / `pop` / `popleft`
- 空3：`in` / `not in` / `==`

### FPP-DP-01：最少硬币数

**知识点：** 动态状态转移与优化  
**任务：** 完成 `min_coins(coins, amount)`。硬币面额均为正整数，每种可重复使用；返回凑成 `amount` 的最少硬币数，不可达时返回 `-1`。

示例：

```python
min_coins([1, 3, 4], 6) == 2
min_coins([2, 4], 7) == -1
```

已打乱代码块：

```python
# 块 C
    for total in range(1, amount + 1):

# 块 H
    return -1 if dp[amount] [空3] else dp[amount]

# 块 F
                candidate = dp[[空2]] + 1
                if candidate < dp[total]:

# 块 A
def min_coins(coins, amount):

# 块 G
                    dp[total] = candidate

# 块 D
        for coin in coins:

# 块 B
    impossible = [空1]
    dp = [0] + [impossible] * amount

# 块 E
            if coin <= total:
```

候选项：

- 空1：`0` / `amount` / `amount + 1`
- 空2：`coin` / `total` / `total - coin`
- 空3：`== 0` / `< impossible` / `== impossible`

### FPP-DP-02：0/1 背包

**知识点：** 动态状态转移与优化  
**任务：** 完成 `max_value(items, capacity)`。`items` 中每项为 `(重量, 价值)`，重量为正整数且每件最多选一次；返回不超过容量时的最大总价值。

示例：

```python
max_value([(2, 3), (3, 4), (4, 5)], 5) == 7
max_value([(2, 3)], 4) == 3
```

已打乱代码块：

```python
# 块 G
                dp[c] = candidate

# 块 D
        for c in [空2]:

# 块 B
    dp = [0] * ([空1])

# 块 H
    return dp[capacity]

# 块 E
            candidate = [空3]

# 块 A
def max_value(items, capacity):

# 块 C
    for weight, value in items:

# 块 F
            if candidate > dp[c]:
```

候选项：

- 空1：`1` / `capacity` / `capacity + 1`
- 空2：`range(weight, capacity + 1)` / `range(capacity, weight, -1)` / `range(capacity, weight - 1, -1)`
- 空3：`dp[c] + value` / `dp[c - weight]` / `dp[c - weight] + value`

### FPP-STRUCT-01：根到叶路径

**知识点：** 递归与嵌套数据不变量  
**任务：** 二叉树用 `None` 或 `{"value": 值, "left": 子树, "right": 子树}` 表示。完成 `leaf_paths(tree)`，按从左到右的顺序返回所有根到叶路径；每条路径为元组。

示例：

```python
leaf_paths(None) == []
leaf_paths({"value": 1, "left": None, "right": None}) == [(1,)]
```

已打乱代码块：

```python
# 块 G
    else:
        children = [空3]

# 块 C
        return []

# 块 A
def leaf_paths(tree):

# 块 H
    return [(value,) + path for path in children]

# 块 E
    if left is None [空2] right is None:

# 块 B
    if tree is [空1]:

# 块 F
        return [(value,)]

# 块 D
    value = tree["value"]
    left, right = tree["left"], tree["right"]
```

候选项：

- 空1：`False` / `{}` / `None`
- 空2：`or` / `and` / `and not`
- 空3：`leaf_paths(right) + leaf_paths(left)` / `leaf_paths(left)` / `leaf_paths(left) + leaf_paths(right)`

### FPP-STRUCT-02：由遍历序列重建二叉树

**知识点：** 递归与嵌套数据不变量  
**任务：** `preorder` 与 `inorder` 是同一棵二叉树的前序和中序遍历，值互不重复。完成 `build_tree(preorder, inorder)`，返回与上一题相同字典结构的树。

示例：

```python
build_tree([], []) is None
build_tree([2, 1, 3], [1, 2, 3]) == {
    "value": 2,
    "left": {"value": 1, "left": None, "right": None},
    "right": {"value": 3, "left": None, "right": None},
}
```

已打乱代码块：

```python
# 块 H
    return {"value": root, "left": left, "right": right}

# 块 E
    split = [空2]

# 块 B
    if not preorder:

# 块 F
    left_preorder = preorder[1:split + 1]
    left = build_tree(left_preorder, inorder[:split])

# 块 A
def build_tree(preorder, inorder):

# 块 G
    right_preorder = preorder[[空3]:]
    right = build_tree(right_preorder, inorder[split + 1:])

# 块 C
        return None

# 块 D
    root = [空1]
```

候选项：

- 空1：`preorder[-1]` / `inorder[0]` / `preorder[0]`
- 空2：`preorder.index(root)` / `len(inorder) // 2` / `inorder.index(root)`
- 空3：`len(left_preorder)` / `len(left_preorder) + 1` / `len(left_preorder) + 2`

---

## 参考答案

### FPP-SEQ-01 答案

块顺序：`A → B → C → D → E → F → G → H`  
填空：空1 = `1`；空2 = `>`；空3 = `current`

```python
def longest_rise(nums):
    if not nums:
        return 0
    current = best = 1
    for i in range(1, len(nums)):
        if nums[i] > nums[i - 1]:
            current += 1
        else:
            current = 1
        best = max(best, current)
    return best
```

唯一性检查：递减序列排除从 `0` 开始，重复值排除 `>=`，较大元素值排除把元素或索引当成长度。

### FPP-SEQ-02 答案

块顺序：`A → B → C → D → E → F → G → H`  
填空：空1 = `k`；空2 = `i - k`；空3 = `window`

```python
def max_window_sum(nums, k):
    window = sum(nums[:k])
    best = window
    for i in range(k, len(nums)):
        leaving = nums[i - k]
        window = window - leaving + nums[i]
        best = max(best, window)
    return best
```

唯一性检查：首窗口、离开窗口的索引和滚动和形成逐步依赖；全负数用例排除错误初始化与错误比较对象。

### FPP-SEARCH-01 答案

块顺序：`A → B → C → D → E → F → G → H`  
填空：空1 = `len(values)`；空2 = `<`；空3 = `mid + 1`

```python
def lower_bound(values, target):
    lo, hi = 0, len(values)
    while lo < hi:
        mid = (lo + hi) // 2
        if values[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo
```

唯一性检查：空列表、重复目标值、目标位于范围外的用例共同固定半开区间 `[lo, hi)` 的三个边界选择。

### FPP-SEARCH-02 答案

块顺序：`A → B → C → D → E → F → G → H`  
填空：空1 = `n + 1`；空2 = `lo + 1 < hi`；空3 = `mid * mid <= n`

```python
def floor_sqrt(n):
    lo, hi = 0, n + 1
    while lo + 1 < hi:
        mid = (lo + hi) // 2
        if mid * mid <= n:
            lo = mid
        else:
            hi = mid
    return lo
```

唯一性检查：`n = 1` 固定初始上界，终止条件避免边界停滞，完全平方数区分 `<` 与 `<=`。

### FPP-GRAPH-01 答案

块顺序：`A → B → C → D → E → F → G → H`  
填空：空1 = `popleft`；空2 = `not in`；空3 = `distance + 1`

```python
from collections import deque

def shortest_path(grid, start, goal):
    rows, cols = len(grid), len(grid[0])
    queue = deque([(start, 0)])
    seen = {start}
    while queue:
        (r, c), distance = queue.popleft()
        if (r, c) == goal:
            return distance
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if (0 <= nr < rows and 0 <= nc < cols
                    and grid[nr][nc] == 0
                    and (nr, nc) not in seen):
                seen.add((nr, nc))
                queue.append(((nr, nc), distance + 1))
    return -1
```

唯一性检查：存在“深搜先找到较长路径”的网格用于区分 `pop` 与 `popleft`；可达性与距离用例固定另两空。

### FPP-GRAPH-02 答案

块顺序：`A → B → C → D → E → F → G → H`  
填空：空1 = `0`；空2 = `pop`；空3 = `not in`

```python
def count_islands(grid):
    if not grid:
        return 0
    rows, cols = len(grid), len(grid[0])
    seen = set()
    islands = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 0 or (r, c) in seen:
                continue
            islands += 1
            stack = [(r, c)]
            seen.add((r, c))
            while stack:
                cr, cc = stack.pop()
                for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nr, nc = cr + dr, cc + dc
                    if (0 <= nr < rows and 0 <= nc < cols
                            and grid[nr][nc] == 1
                            and (nr, nc) not in seen):
                        seen.add((nr, nc))
                        stack.append((nr, nc))
    return islands
```

唯一性检查：全水、单岛和多岛用例分别固定跳过条件、栈操作及去重条件。

### FPP-DP-01 答案

块顺序：`A → B → C → D → E → F → G → H`  
填空：空1 = `amount + 1`；空2 = `total - coin`；空3 = `== impossible`

```python
def min_coins(coins, amount):
    impossible = amount + 1
    dp = [0] + [impossible] * amount
    for total in range(1, amount + 1):
        for coin in coins:
            if coin <= total:
                candidate = dp[total - coin] + 1
                if candidate < dp[total]:
                    dp[total] = candidate
    return -1 if dp[amount] == impossible else dp[amount]
```

唯一性检查：只有 `amount + 1` 同时大于任何可行硬币数并可作不可达标记；金额 `0` 与不可达用例固定返回判断。

### FPP-DP-02 答案

块顺序：`A → B → C → D → E → F → G → H`  
填空：空1 = `capacity + 1`；空2 = `range(capacity, weight - 1, -1)`；空3 = `dp[c - weight] + value`

```python
def max_value(items, capacity):
    dp = [0] * (capacity + 1)
    for weight, value in items:
        for c in range(capacity, weight - 1, -1):
            candidate = dp[c - weight] + value
            if candidate > dp[c]:
                dp[c] = candidate
    return dp[capacity]
```

唯一性检查：单件物品与双倍容量用例排除正向遍历造成的重复选取，恰好装满用例排除遗漏容量下界。

### FPP-STRUCT-01 答案

块顺序：`A → B → C → D → E → F → G → H`  
填空：空1 = `None`；空2 = `and`；空3 = `leaf_paths(left) + leaf_paths(right)`

```python
def leaf_paths(tree):
    if tree is None:
        return []
    value = tree["value"]
    left, right = tree["left"], tree["right"]
    if left is None and right is None:
        return [(value,)]
    else:
        children = leaf_paths(left) + leaf_paths(right)
    return [(value,) + path for path in children]
```

唯一性检查：空树、单节点、不平衡树与左右双分支树分别固定基例、叶节点条件和输出顺序。

### FPP-STRUCT-02 答案

块顺序：`A → B → C → D → E → F → G → H`  
填空：空1 = `preorder[0]`；空2 = `inorder.index(root)`；空3 = `len(left_preorder) + 1`

```python
def build_tree(preorder, inorder):
    if not preorder:
        return None
    root = preorder[0]
    split = inorder.index(root)
    left_preorder = preorder[1:split + 1]
    left = build_tree(left_preorder, inorder[:split])
    right_preorder = preorder[len(left_preorder) + 1:]
    right = build_tree(right_preorder, inorder[split + 1:])
    return {"value": root, "left": left, "right": right}
```

唯一性检查：非平衡树排除用中点猜根的位置；右子树依赖 `left_preorder` 的长度，使 F 必须先于 G。

## 教师使用说明

- 建议向学生仅发放“学生题目”部分，提交后再显示对应答案。
- 这 10 题是形成性练习，不应在未经试测时直接解释为已验证的测量工具。
- 若平台只支持逐行 Parsons 块，可将多行块保持为不可拆分的复合块；否则会破坏本题集声明的唯一性。
