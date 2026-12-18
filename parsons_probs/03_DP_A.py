def exact_capacity_max_value(capacity, items):
    if capacity < 0:
        return -1
    neg_inf = -10**18
    dp = [neg_inf] * (capacity + 1)
    dp[0] = 0
    for weight, value in items:
        if weight > capacity:
            continue
        for c in range(capacity, weight - 1, -1):
            if dp[c - weight] != neg_inf:
                cand = dp[c - weight] + value
                if cand > dp[c]:
                    dp[c] = cand
    return -1 if dp[capacity] == neg_inf else dp[capacity]
