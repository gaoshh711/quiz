def build_tree(preorder, inorder):
    """
    >>> build_tree([], []) is None
    True
    >>> build_tree([2, 1, 3], [1, 2, 3]) == {"value": 2, "left": {"value": 1, "left": None, "right": None}, "right": {"value": 3, "left": None, "right": None}}
    True
    >>> build_tree([1, 2, 3], [1, 2, 3]) == {"value": 1, "left": None, "right": {"value": 2, "left": None, "right": {"value": 3, "left": None, "right": None}}}
    True
    """
