def exact_target_min_cost(target_score, modules):
    if target_score < 0:
        return -1
    pos_inf = 10**18
    dp = [pos_inf] * (target_score + 1)
    dp[0] = 0
    for score, cost in modules:
        if score > target_score:
            continue
        for s in range(target_score, score - 1, -1):
            if dp[s - score] != pos_inf:
                cand = dp[s - score] + cost
                if cand < dp[s]:
                    dp[s] = cand
    return -1 if dp[target_score] == pos_inf else dp[target_score]
