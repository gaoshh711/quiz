def min_sprinklers_to_cover(sprinklers, length):
    if length <= 0:
        return 1 if any(p - r <= 0 <= p + r for p, r in sprinklers) else -1
    intervals = sorted([(p - r, p + r) for p, r in sprinklers], key=lambda x: (x[0], -x[1]))
    cur_reach, idx, count = 0, 0, 0
    n = len(intervals)
    while cur_reach < length:
        best_reach = cur_reach
        while idx < n and intervals[idx][0] <= cur_reach:
            best_reach = max(best_reach, intervals[idx][1])
            idx += 1
        if best_reach == cur_reach:
            return -1
        count += 1
        cur_reach = best_reach
    return count
