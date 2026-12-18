def multi_source_sink_max_flow(n, sources, sinks, edges):
    from collections import deque
    if n <= 0 or not sources or not sinks:
        return 0
    src, sink, total_nodes = n, n + 1, n + 2
    cap = [[0] * total_nodes for _ in range(total_nodes)]
    for u, supply in sources:
        if supply > 0: cap[src][u] += supply
    for v, demand in sinks:
        if demand > 0: cap[v][sink] += demand
    for u, v, w in edges:
        if w > 0:
            cap[u][v] += w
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
    return total_flow
