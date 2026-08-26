def leaf_paths(tree):
    """
    >>> leaf_paths(None)
    []
    >>> leaf_paths({"value": 1, "left": None, "right": None})
    [(1,)]
    >>> tree = {"value": 1, "left": {"value": 2, "left": None, "right": None}, "right": {"value": 3, "left": None, "right": None}}
    >>> leaf_paths(tree)
    [(1, 2), (1, 3)]
    """
