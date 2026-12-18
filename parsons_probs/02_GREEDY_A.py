def min_intervals_to_cover(intervals, target_start, target_end):
    if target_start > target_end:
        return 0
    if target_start == target_end:
        return 1 if any(s <= target_start <= e for s, e in intervals) else -1
    ordered = sorted(intervals, key=lambda x: (x[0], -x[1]))
    cur_reach, idx, count = target_start, 0, 0
    n = len(ordered)
    while cur_reach < target_end:
        best_reach = cur_reach
        while idx < n and ordered[idx][0] <= cur_reach:
            best_reach = max(best_reach, ordered[idx][1])
            idx += 1
        if best_reach == cur_reach:
            return -1
        count += 1
        cur_reach = best_reach
    return count
