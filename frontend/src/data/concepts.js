// DSA Concept Cards - Covering major topics
export const conceptCards = [
  // Big-O Notation
  {
    id: 'big-o-1',
    topic: 'Big-O',
    question: 'What is O(1) constant time?',
    answer: 'The algorithm takes the same time regardless of input size. Example: array index access, hash table lookup.',
    tags: ['fundamentals', 'time-complexity']
  },
  {
    id: 'big-o-2',
    topic: 'Big-O',
    question: 'What is O(n) linear time?',
    answer: 'Time grows linearly with input size. Example: simple loop through all elements.',
    tags: ['fundamentals', 'time-complexity']
  },
  {
    id: 'big-o-3',
    topic: 'Big-O',
    question: 'What is O(n²) quadratic time?',
    answer: 'Time grows with square of input. Example: nested loops. Bubble sort, insertion sort.',
    tags: ['fundamentals', 'time-complexity']
  },
  {
    id: 'big-o-4',
    topic: 'Big-O',
    question: 'What is O(log n) logarithmic time?',
    answer: 'Time grows logarithmically - input halved each step. Example: binary search, balanced BST operations.',
    tags: ['fundamentals', 'time-complexity']
  },
  {
    id: 'big-o-5',
    topic: 'Big-O',
    question: 'What is O(n log n) linearithmic time?',
    answer: 'Combines linear and logarithmic. Example: merge sort, heap sort, quick sort (average case).',
    tags: ['fundamentals', 'time-complexity']
  },
  {
    id: 'big-o-6',
    topic: 'Big-O',
    question: 'What is O(2^n) exponential time?',
    answer: 'Time doubles with each input. Example: recursive fibonacci, generating all subsets.',
    tags: ['fundamentals', 'time-complexity']
  },
  // Arrays
  {
    id: 'array-1',
    topic: 'Arrays',
    question: 'Time complexity of accessing element by index?',
    answer: 'O(1) - constant time. Arrays store elements in contiguous memory.',
    tags: ['arrays', 'time-complexity']
  },
  {
    id: 'array-2',
    topic: 'Arrays',
    question: 'Time complexity of searching in unsorted array?',
    answer: 'O(n) - must check each element.',
    tags: ['arrays', 'time-complexity', 'searching']
  },
  {
    id: 'array-3',
    topic: 'Arrays',
    question: 'Time complexity of inserting at end of dynamic array?',
    answer: 'Amortized O(1) - occasional resize but average is constant.',
    tags: ['arrays', 'time-complexity']
  },
  // Linked Lists
  {
    id: 'll-1',
    topic: 'Linked Lists',
    question: 'What is the advantage of linked lists over arrays?',
    answer: 'O(1) insertion/deletion at any position (if you have pointer). No wasted memory from resizing.',
    tags: ['linked-lists', 'advantages']
  },
  {
    id: 'll-2',
    topic: 'Linked Lists',
    question: 'What is the disadvantage of linked lists?',
    answer: 'No random access (O(n) to reach index). Extra memory for pointers. Poor cache locality.',
    tags: ['linked-lists', 'disadvantages']
  },
  {
    id: 'll-3',
    topic: 'Linked Lists',
    question: 'How do you detect a cycle in a linked list?',
    answer: 'Floyd\'s Tortoise and Hare: use two pointers, one moves 2x speed. If they meet, there's a cycle.',
    tags: ['linked-lists', 'algorithms']
  },
  // Stacks & Queues
  {
    id: 'stack-1',
    topic: 'Stacks',
    question: 'What is LIFO?',
    answer: 'Last In First Out - the last element added is the first removed.',
    tags: ['stacks', 'fundamentals']
  },
  {
    id: 'stack-2',
    topic: 'Stacks',
    question: 'What are the primary operations on a stack?',
    answer: 'push (add to top), pop (remove from top), peek (view top), isEmpty.',
    tags: ['stacks', 'operations']
  },
  {
    id: 'queue-1',
    topic: 'Queues',
    question: 'What is FIFO?',
    answer: 'First In First Out - the first element added is the first removed.',
    tags: ['queues', 'fundamentals']
  },
  {
    id: 'queue-2',
    topic: 'Queues',
    question: 'What is a deque?',
    answer: 'Double-ended queue - can add/remove from both ends. O(1) operations.',
    tags: ['queues', 'variants']
  },
  // Trees
  {
    id: 'tree-1',
    topic: 'Binary Trees',
    question: 'What is a BST (Binary Search Tree)?',
    answer: 'Left subtree contains smaller values, right subtree contains larger. Enables O(log n) search/insert (when balanced).',
    tags: ['trees', 'bst']
  },
  {
    id: 'tree-2',
    topic: 'Binary Trees',
    question: 'In-order traversal of BST gives?',
    answer: 'Sorted order of elements (ascending).',
    tags: ['trees', 'traversal']
  },
  {
    id: 'tree-3',
    topic: 'Binary Trees',
    question: 'What is the height of a tree?',
    answer: 'Number of edges on longest path from root to leaf. Empty tree = -1 or 0 depending on convention.',
    tags: ['trees', 'fundamentals']
  },
  {
    id: 'tree-4',
    topic: 'Binary Trees',
    question: 'What is a complete binary tree?',
    answer: 'All levels filled except last, which is filled left to right.',
    tags: ['trees', 'types']
  },
  {
    id: 'tree-5',
    topic: 'Binary Trees',
    question: 'What is a full binary tree?',
    answer: 'Every node has either 0 or 2 children (no nodes with exactly 1 child).',
    tags: ['trees', 'types']
  },
  // BST Problems
  {
    id: 'bst-1',
    topic: 'BST Operations',
    question: 'How do you find LCA in BST?',
    answer: 'Starting from root: if both nodes are smaller, go left; if both larger, go right; otherwise current is LCA.',
    tags: ['trees', 'algorithms']
  },
  {
    id: 'bst-2',
    topic: 'BST Operations',
    question: 'How do you insert in BST?',
    answer: 'Compare with nodes, go left if smaller, right if larger. Insert when reaching null child.',
    tags: ['trees', 'algorithms']
  },
  // Heaps
  {
    id: 'heap-1',
    topic: 'Heaps',
    question: 'What is a max heap?',
    answer: 'Parent is always larger than children. Root = maximum element.',
    tags: ['heaps', 'fundamentals']
  },
  {
    id: 'heap-2',
    topic: 'Heaps',
    question: 'What is heapify?',
    answer: 'Process to maintain heap property by moving element down to correct position. O(log n).',
    tags: ['heaps', 'algorithms']
  },
  {
    id: 'heap-3',
    topic: 'Heaps',
    question: 'What is heap sort?',
    answer: 'Build max heap, repeatedly extract max (swap with end), heapify. O(n log n) always.',
    tags: ['heaps', 'sorting']
  },
  // Graphs
  {
    id: 'graph-1',
    topic: 'Graphs',
    question: 'Difference between BFS and DFS?',
    answer: 'BFS uses queue (level by level), uses more memory but finds shortest path. DFS uses stack/recursion (depth first).',
    tags: ['graphs', 'traversal']
  },
  {
    id: 'graph-2',
    topic: 'Graphs',
    question: 'When do you use BFS vs DFS?',
    answer: 'BFS: shortest path, level-order. DFS: path finding, cycle detection, topological sort.',
    tags: ['graphs', 'traversal']
  },
  {
    id: 'graph-3',
    topic: 'Graphs',
    question: 'How do you detect a cycle in a graph?',
    answer: 'DFS: if we see visited node (not parent), cycle exists. Union-Find: if adding edge connects two components already connected.',
    tags: ['graphs', 'algorithms']
  },
  {
    id: 'graph-4',
    topic: 'Graphs',
    question: 'What is topological sort?',
    answer: 'Linear ordering of vertices where all edges point forward. Only for DAG. Use DFS or Kahn\'s algorithm.',
    tags: ['graphs', 'algorithms']
  },
  {
    id: 'graph-5',
    topic: 'Graphs',
    question: 'Dijkstra vs Bellman-Ford?',
    answer: 'Dijkstra: O(E log V), works for non-negative weights. Bellman-Ford: O(VE), works with negative weights, detects negative cycles.',
    tags: ['graphs', 'shortest-path']
  },
  // Sorting
  {
    id: 'sort-1',
    topic: 'Sorting',
    question: 'Quick sort time complexity?',
    answer: 'Average O(n log n), worst O(n²) when pivot is always min/max. In-place, not stable.',
    tags: ['sorting', 'time-complexity']
  },
  {
    id: 'sort-2',
    topic: 'Sorting',
    question: 'Merge sort time complexity?',
    answer: 'Always O(n log n). Stable, but requires O(n) extra space.',
    tags: ['sorting', 'time-complexity']
  },
  {
    id: 'sort-3',
    topic: 'Sorting',
    question: 'When is bubble sort acceptable?',
    answer: 'Almost never for large data. Good for: almost sorted (O(n)), teaching, interview coding.',
    tags: ['sorting', 'use-cases']
  },
  {
    id: 'sort-4',
    topic: 'Sorting',
    question: 'What is internal vs external sorting?',
    answer: 'Internal: all data fits in memory. External: data on disk, need to handle I/O (merge sort based).',
    tags: ['sorting', 'fundamentals']
  },
  // Dynamic Programming
  {
    id: 'dp-1',
    topic: 'Dynamic Programming',
    question: 'When to use DP vs recursion?',
    answer: 'DP when same subproblems are solved multiple times (overlapping subproblems). Memoization or tabulation.',
    tags: ['dp', 'fundamentals']
  },
  {
    id: 'dp-2',
    topic: 'Dynamic Programming',
    question: 'What is memoization?',
    answer: 'Top-down: cache results of function calls. Avoid recalculating same subproblems.',
    tags: ['dp', 'techniques']
  },
  {
    id: 'dp-3',
    topic: 'Dynamic Programming',
    question: 'What is tabulation?',
    answer: 'Bottom-up: build solution from smaller subproblems. Usually iterative, better space sometimes.',
    tags: ['dp', 'techniques']
  },
  {
    id: 'dp-4',
    topic: 'Dynamic Programming',
    question: 'Classic DP problems to know?',
    answer: 'Fibonacci, Knapsack, Longest Common Subsequence, Longest Increasing Subsequence, Edit Distance, House Robber, Coin Change.',
    tags: ['dp', 'problems']
  },
  // Two Pointers
  {
    id: 'tp-1',
    topic: 'Two Pointers',
    question: 'When use two pointers?',
    answer: 'Sorted array problems, finding pairs with sum, removing duplicates in-place, palindrome problems.',
    tags: ['patterns', 'two-pointers']
  },
  {
    id: 'tp-2',
    topic: 'Two Pointers',
    question: 'Two sum in sorted array - approach?',
    answer: 'Left pointer at start, right at end. Sum > target move right left, sum < target move left right. O(n).',
    tags: ['patterns', 'two-pointers']
  },
  // Sliding Window
  {
    id: 'sw-1',
    topic: 'Sliding Window',
    question: 'When use sliding window?',
    answer: 'Finding subarrays/substrings with certain property. Maximum sum of k elements, longest substring with k distinct chars.',
    tags: ['patterns', 'sliding-window']
  },
  {
    id: 'sw-2',
    topic: 'Sliding Window',
    question: 'Fixed vs variable window?',
    answer: 'Fixed: size k, slide by 1. Variable: expand/shrink based on condition, track max/min.',
    tags: ['patterns', 'sliding-window']
  },
  // Hashing
  {
    id: 'hash-1',
    topic: 'Hashing',
    question: 'What is a hash map time complexity?',
    answer: 'Average O(1) for insert, delete, lookup. Worst O(n) if many collisions.',
    tags: ['hashing', 'time-complexity']
  },
  {
    id: 'hash-2',
    topic: 'Hashing',
    question: 'How to handle collisions?',
    answer: 'Chaining (linked list at each bucket) or Open Addressing (linear/quadratic probing, double hashing).',
    tags: ['hashing', 'fundamentals']
  },
  // Recursion
  {
    id: 'rec-1',
    topic: 'Recursion',
    question: 'Key parts of recursive function?',
    answer: '1) Base case (stop condition) 2) Recursive case (call itself) 3) Work toward base case.',
    tags: ['recursion', 'fundamentals']
  },
  {
    id: 'rec-2',
    topic: 'Recursion',
    question: 'Stack overflow risk?',
    answer: 'Deep recursion can overflow call stack. Consider iterative or tail recursion optimization.',
    tags: ['recursion', 'gotchas']
  },
  // Backtracking
  {
    id: 'bt-1',
    topic: 'Backtracking',
    question: 'When to use backtracking?',
    answer: 'Problems needing to try all possibilities: combinations, permutations, subsets, N-Queens, Sudoku.',
    tags: ['backtracking', 'use-cases']
  },
  {
    id: 'bt-2',
    topic: 'Backtracking',
    question: 'Backtracking template?',
    answer: 'Choose -> Explore (recurse) -> Unchoose. Use visited/used arrays. Prune branches that can\'t lead to solution.',
    tags: ['backtracking', 'template']
  },
  // Greedy
  {
    id: 'greedy-1',
    topic: 'Greedy',
    question: 'When does greedy work?',
    answer: 'When local optimal leads to global optimal. Activity selection, Huffman coding, minimum spanning tree.',
    tags: ['greedy', 'use-cases']
  },
  {
    id: 'greedy-2',
    topic: 'Greedy',
    question: 'Greedy vs DP difference?',
    answer: 'Greedy: make best choice now, never reconsider. DP: considers all options, finds global optimum.',
    tags: ['greedy', 'comparison']
  },
  // Binary Search
  {
    id: 'bs-1',
    topic: 'Binary Search',
    question: 'Standard binary search pattern?',
    answer: 'while left <= right, mid = left + (right-left)/2, adjust left/right based on comparison.',
    tags: ['searching', 'binary-search']
  },
  {
    id: 'bs-2',
    topic: 'Binary Search',
    question: 'Find first/last occurrence in sorted array?',
    answer: 'Standard BS, but when found continue searching in left half for first, right half for last.',
    tags: ['searching', 'binary-search']
  },
  {
    id: 'bs-3',
    topic: 'Binary Search',
    question: 'Find square root using binary search?',
    answer: 'Search from 0 to x. If mid*mid <= x and (mid+1)*(mid+1) > x, then mid is answer.',
    tags: ['searching', 'binary-search']
  }
];

export const topics = [
  'All',
  'Big-O',
  'Arrays',
  'Linked Lists',
  'Stacks',
  'Queues',
  'Binary Trees',
  'BST Operations',
  'Heaps',
  'Graphs',
  'Sorting',
  'Dynamic Programming',
  'Two Pointers',
  'Sliding Window',
  'Hashing',
  'Recursion',
  'Backtracking',
  'Greedy',
  'Binary Search'
];