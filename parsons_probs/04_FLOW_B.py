def min_unmet_supply_demand(n, supplies, demands, links):
    from collections import deque
    total_demand = sum(req for _, req in demands if req > 0)
    if n <= 0 or total_demand == 0:
        return 0
    if not supplies:
        return total_demand
    src, sink, total_nodes = n, n + 1, n + 2
    cap = [[0] * total_nodes for _ in range(total_nodes)]
    for u, amt in supplies:
        if amt > 0: cap[src][u] += amt
    for v, req in demands:
        if req > 0: cap[v][sink] += req
    for u, v, w in links:
        if w > 0:
            cap[u][v] += w
            cap[v][u] += w
    total_flow = 0
    while True:
        parent = [-1] * total_nodes
        parent[src] = src
        q = deque([src])
        while q and parent[sink] == -1:
            u = q.popleft()
            for v in range(total_nodes):
                if parent[v] == -1 and cap[u][v] > 0:
                    parent[v] = u
                    q.append(v)
        if parent[sink] == -1:
            break
        bottleneck, v = 10**18, sink
        while v != src:
            u = parent[v]
            bottleneck = min(bottleneck, cap[u][v])
            v = u
        v = sink
        while v != src:
            u = parent[v]
            cap[u][v] -= bottleneck
            cap[v][u] += bottleneck
            v = u
        total_flow += bottleneck
    return total_demand - total_flow
