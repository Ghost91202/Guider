const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const CodingProblem = require('./models/CodingProblem');

const testProblems = [
  // Easy Array Problems
  {
    title: "Two Sum",
    description: "Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target.",
    difficulty: "Easy",
    category: "Arrays",
    constraints: [
      "2 <= nums.length <= 104",
      "-109 <= nums[i] <= 109",
      "-109 <= target <= 109"
    ],
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "nums[0] + nums[1] = 2 + 7 = 9"
      }
    ],
    hints: [
      "A really brute force way would be to search for complementary value",
      "Use a hash map to store values"
    ],
    testCases: [
      { input: "[2,7,11,15],9", output: "[0,1]", isVisible: true },
      { input: "[3,2,4],6", output: "[1,2]", isVisible: true },
      { input: "[3,3],6", output: "[0,1]", isVisible: false }
    ],
    editorial: {
      approaches: [
        {
          title: "Brute Force",
          description: "Check every pair",
          complexity: "O(n²)"
        },
        {
          title: "Hash Map",
          description: "Use hash map for O(1) lookup",
          complexity: "O(n)"
        }
      ],
      solutions: [
        {
          code: "const twoSum = (nums, target) => {\n  const map = {};\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map[complement] !== undefined) {\n      return [map[complement], i];\n    }\n    map[nums[i]] = i;\n  }\n  return [];\n};",
          language: "JavaScript"
        }
      ]
    },
    acceptedSolution: "const twoSum = (nums, target) => { const map = {}; for (let i = 0; i < nums.length; i++) { const complement = target - nums[i]; if (map[complement] !== undefined) { return [map[complement], i]; } map[nums[i]] = i; } return []; };",
    isActive: true,
    companies: ["Google", "Amazon", "Uber"],
    popularity: 95,
    statistics: {
      totalSubmissions: 5000,
      acceptedSubmissions: 2500,
      acceptanceRate: 50
    }
  },
  {
    title: "Reverse String",
    description: "Write a function that reverses a string. The input string is given as an array of characters.",
    difficulty: "Easy",
    category: "Strings",
    constraints: [
      "1 <= s.length <= 105",
      "s[i] is a printable ascii character"
    ],
    examples: [
      {
        input: 's = ["h","e","l","l","o"]',
        output: '["o","l","l","e","h"]'
      }
    ],
    hints: [
      "Try using two pointers"
    ],
    testCases: [
      { input: "[h,e,l,l,o]", output: "[o,l,l,e,h]", isVisible: true },
      { input: "[H,a,n,n,a,h]", output: "[h,a,n,n,a,H]", isVisible: true }
    ],
    editorial: {
      approaches: [
        {
          title: "Two Pointers",
          description: "Swap elements from both ends",
          complexity: "O(n)"
        }
      ],
      solutions: [
        {
          code: "const reverseString = (s) => { let left = 0, right = s.length - 1; while (left < right) { [s[left], s[right]] = [s[right], s[left]]; left++; right--; } return s; };",
          language: "JavaScript"
        }
      ]
    },
    acceptedSolution: "const reverseString = (s) => { let left = 0, right = s.length - 1; while (left < right) { [s[left], s[right]] = [s[right], s[left]]; left++; right--; } return s; };",
    isActive: true,
    companies: ["Amazon", "Google", "Microsoft"],
    popularity: 80,
    statistics: {
      totalSubmissions: 4000,
      acceptedSubmissions: 3200,
      acceptanceRate: 80
    }
  },
  {
    title: "Maximum Subarray",
    description: "Given an integer array nums, find the subarray with the largest sum, and return its sum.",
    difficulty: "Medium",
    category: "Arrays",
    constraints: [
      "1 <= nums.length <= 105",
      "-104 <= nums[i] <= 104"
    ],
    examples: [
      {
        input: "nums = [-2,1,-3,4,-1,2,1,-5,4]",
        output: "6",
        explanation: "The subarray [4,-1,2,1] has the largest sum = 6"
      }
    ],
    hints: [
      "Try dynamic programming",
      "Keep track of max ending here"
    ],
    testCases: [
      { input: "[-2,1,-3,4,-1,2,1,-5,4]", output: "6", isVisible: true },
      { input: "[1]", output: "1", isVisible: true },
      { input: "[5,-3,5]", output: "7", isVisible: false }
    ],
    editorial: {
      approaches: [
        {
          title: "Kadane's Algorithm",
          description: "Dynamic programming approach",
          complexity: "O(n)"
        }
      ],
      solutions: [
        {
          code: "const maxSubArray = (nums) => { let max = nums[0], current = nums[0]; for (let i = 1; i < nums.length; i++) { current = Math.max(nums[i], current + nums[i]); max = Math.max(max, current); } return max; };",
          language: "JavaScript"
        }
      ]
    },
    acceptedSolution: "const maxSubArray = (nums) => { let max = nums[0], current = nums[0]; for (let i = 1; i < nums.length; i++) { current = Math.max(nums[i], current + nums[i]); max = Math.max(max, current); } return max; };",
    isActive: true,
    companies: ["Google", "Microsoft", "Amazon"],
    popularity: 85,
    statistics: {
      totalSubmissions: 4500,
      acceptedSubmissions: 2700,
      acceptanceRate: 60
    }
  },
  {
    title: "Valid Parentheses",
    description: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    difficulty: "Easy",
    category: "Stack",
    constraints: [
      "1 <= s.length <= 104",
      "s[i] is '(', ')', '{', '}', '[' or ']'"
    ],
    examples: [
      {
        input: 's = "()"',
        output: "true"
      }
    ],
    hints: [
      "Use a stack to track opening brackets"
    ],
    testCases: [
      { input: "()", output: "true", isVisible: true },
      { input: "(]", output: "false", isVisible: true },
      { input: "{[]}", output: "true", isVisible: false }
    ],
    editorial: {
      approaches: [
        {
          title: "Stack Approach",
          description: "Use stack for matching brackets",
          complexity: "O(n)"
        }
      ],
      solutions: [
        {
          code: "const isValid = (s) => { const stack = []; const pairs = { ')': '(', '}': '{', ']': '[' }; for (const c of s) { if (pairs[c]) { if (stack.pop() !== pairs[c]) return false; } else { stack.push(c); } } return stack.length === 0; };",
          language: "JavaScript"
        }
      ]
    },
    acceptedSolution: "const isValid = (s) => { const stack = []; const pairs = { ')': '(', '}': '{', ']': '[' }; for (const c of s) { if (pairs[c]) { if (stack.pop() !== pairs[c]) return false; } else { stack.push(c); } } return stack.length === 0; };",
    isActive: true,
    companies: ["Google", "Amazon", "Facebook"],
    popularity: 90,
    statistics: {
      totalSubmissions: 5500,
      acceptedSubmissions: 3300,
      acceptanceRate: 60
    }
  },
  {
    title: "Merge Two Sorted Lists",
    description: "You are given the heads of two sorted linked lists list1 and list2. Merge the two lists in a one sorted list.",
    difficulty: "Easy",
    category: "Linked Lists",
    constraints: [
      "The number of nodes in both lists is in the range [0, 50]",
      "-100 <= Node.val <= 100"
    ],
    examples: [
      {
        input: "list1 = [1,2,4], list2 = [1,3,4]",
        output: "[1,1,2,3,4,4]"
      }
    ],
    hints: [
      "Compare nodes from both lists",
      "Build merged list iteratively"
    ],
    testCases: [
      { input: "[1,2,4],[1,3,4]", output: "[1,1,2,3,4,4]", isVisible: true },
      { input: "[][]", output: "[]", isVisible: true }
    ],
    editorial: {
      approaches: [
        {
          title: "Iterative Merge",
          description: "Compare and merge nodes",
          complexity: "O(n+m)"
        }
      ],
      solutions: [
        {
          code: "const mergeTwoLists = (list1, list2) => { const dummy = new ListNode(0); let current = dummy; while (list1 && list2) { if (list1.val <= list2.val) { current.next = list1; list1 = list1.next; } else { current.next = list2; list2 = list2.next; } current = current.next; } current.next = list1 || list2; return dummy.next; };",
          language: "JavaScript"
        }
      ]
    },
    acceptedSolution: "const mergeTwoLists = (list1, list2) => { const dummy = new ListNode(0); let current = dummy; while (list1 && list2) { if (list1.val <= list2.val) { current.next = list1; list1 = list1.next; } else { current.next = list2; list2 = list2.next; } current = current.next; } current.next = list1 || list2; return dummy.next; };",
    isActive: true,
    companies: ["Google", "Amazon", "Microsoft"],
    popularity: 82,
    statistics: {
      totalSubmissions: 3800,
      acceptedSubmissions: 2850,
      acceptanceRate: 75
    }
  },
  // Medium Problems
  {
    title: "Longest Substring Without Repeating Characters",
    description: "Given a string s, find the length of the longest substring without repeating characters.",
    difficulty: "Medium",
    category: "Strings",
    constraints: [
      "0 <= s.length <= 5 * 104",
      "s consists of English letters, digits, symbols and spaces"
    ],
    examples: [
      {
        input: 's = "abcabcbb"',
        output: "3",
        explanation: 'The answer is "abc"'
      }
    ],
    hints: [
      "Use a sliding window approach",
      "Use a hash map to track characters"
    ],
    testCases: [
      { input: "abcabcbb", output: "3", isVisible: true },
      { input: "bbbbb", output: "1", isVisible: true },
      { input: "pwwkew", output: "3", isVisible: false }
    ],
    editorial: {
      approaches: [
        {
          title: "Sliding Window",
          description: "Use two pointers and hash map",
          complexity: "O(n)"
        }
      ],
      solutions: [
        {
          code: "const lengthOfLongestSubstring = (s) => { const map = {}; let max = 0, left = 0; for (let right = 0; right < s.length; right++) { if (map[s[right]] !== undefined) { left = Math.max(left, map[s[right]] + 1); } map[s[right]] = right; max = Math.max(max, right - left + 1); } return max; };",
          language: "JavaScript"
        }
      ]
    },
    acceptedSolution: "const lengthOfLongestSubstring = (s) => { const map = {}; let max = 0, left = 0; for (let right = 0; right < s.length; right++) { if (map[s[right]] !== undefined) { left = Math.max(left, map[s[right]] + 1); } map[s[right]] = right; max = Math.max(max, right - left + 1); } return max; };",
    isActive: true,
    companies: ["Google", "Amazon", "Microsoft"],
    popularity: 88,
    statistics: {
      totalSubmissions: 4800,
      acceptedSubmissions: 2400,
      acceptanceRate: 50
    }
  },
  {
    title: "Add Two Numbers",
    description: "You are given two non-empty linked lists representing two non-negative integers in reverse order.",
    difficulty: "Medium",
    category: "Linked Lists",
    constraints: [
      "The number of nodes in each linked list is in the range [1, 100]",
      "0 <= Node.val <= 9"
    ],
    examples: [
      {
        input: "l1 = [2,4,3], l2 = [5,6,4]",
        output: "[7,0,8]",
        explanation: "342 + 465 = 807"
      }
    ],
    hints: [
      "Add numbers node by node",
      "Handle carry over"
    ],
    testCases: [
      { input: "[2,4,3],[5,6,4]", output: "[7,0,8]", isVisible: true },
      { input: "[0],[0]", output: "[0]", isVisible: true }
    ],
    editorial: {
      approaches: [
        {
          title: "Iterative Addition",
          description: "Add nodes with carry",
          complexity: "O(max(n,m))"
        }
      ],
      solutions: [
        {
          code: "const addTwoNumbers = (l1, l2) => { const dummy = new ListNode(0); let current = dummy, carry = 0; while (l1 || l2 || carry) { const sum = (l1?.val || 0) + (l2?.val || 0) + carry; carry = Math.floor(sum / 10); current.next = new ListNode(sum % 10); current = current.next; l1 = l1?.next; l2 = l2?.next; } return dummy.next; };",
          language: "JavaScript"
        }
      ]
    },
    acceptedSolution: "const addTwoNumbers = (l1, l2) => { const dummy = new ListNode(0); let current = dummy, carry = 0; while (l1 || l2 || carry) { const sum = (l1?.val || 0) + (l2?.val || 0) + carry; carry = Math.floor(sum / 10); current.next = new ListNode(sum % 10); current = current.next; l1 = l1?.next; l2 = l2?.next; } return dummy.next; };",
    isActive: true,
    companies: ["Google", "Amazon", "Microsoft"],
    popularity: 85,
    statistics: {
      totalSubmissions: 4200,
      acceptedSubmissions: 2100,
      acceptanceRate: 50
    }
  },
  {
    title: "Binary Search",
    description: "Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. Return its index if the target is found. Otherwise, return -1.",
    difficulty: "Easy",
    category: "Searching",
    constraints: [
      "1 <= nums.length <= 10^4",
      "-10^4 < nums[i], target < 10^4"
    ],
    examples: [
      {
        input: "nums = [-1,0,3,5,9,12], target = 9",
        output: "4"
      }
    ],
    hints: [
      "Use two pointers",
      "Divide search space in half"
    ],
    testCases: [
      { input: "[-1,0,3,5,9,12],9", output: "4", isVisible: true },
      { input: "[-1,0,3,5,9,12],13", output: "-1", isVisible: true }
    ],
    editorial: {
      approaches: [
        {
          title: "Binary Search",
          description: "Divide and conquer approach",
          complexity: "O(log n)"
        }
      ],
      solutions: [
        {
          code: "const search = (nums, target) => { let left = 0, right = nums.length - 1; while (left <= right) { const mid = Math.floor((left + right) / 2); if (nums[mid] === target) return mid; if (nums[mid] < target) left = mid + 1; else right = mid - 1; } return -1; };",
          language: "JavaScript"
        }
      ]
    },
    acceptedSolution: "const search = (nums, target) => { let left = 0, right = nums.length - 1; while (left <= right) { const mid = Math.floor((left + right) / 2); if (nums[mid] === target) return mid; if (nums[mid] < target) left = mid + 1; else right = mid - 1; } return -1; };",
    isActive: true,
    companies: ["Google", "Amazon", "Microsoft"],
    popularity: 87,
    statistics: {
      totalSubmissions: 4600,
      acceptedSubmissions: 2760,
      acceptanceRate: 60
    }
  },
  {
    title: "Sorted Square Array",
    description: "Given an integer array nums sorted in non-decreasing order, return an array of the squares of each number sorted in non-decreasing order.",
    difficulty: "Easy",
    category: "Arrays",
    constraints: [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4",
      "nums is sorted in non-decreasing order"
    ],
    examples: [
      {
        input: "nums = [-4,-1,0,3,10]",
        output: "[0,1,9,16,100]"
      }
    ],
    hints: [
      "Negative numbers squared are positive"
    ],
    testCases: [
      { input: "[-4,-1,0,3,10]", output: "[0,1,9,16,100]", isVisible: true },
      { input: "[-7,-3,2,3,11]", output: "[4,9,9,49,121]", isVisible: true }
    ],
    editorial: {
      approaches: [
        {
          title: "Two Pointer from Ends",
          description: "Compare absolute values",
          complexity: "O(n)"
        }
      ],
      solutions: [
        {
          code: "const sortedSquares = (nums) => { const result = new Array(nums.length); let left = 0, right = nums.length - 1; for (let i = nums.length - 1; i >= 0; i--) { if (Math.abs(nums[left]) > Math.abs(nums[right])) { result[i] = nums[left] * nums[left]; left++; } else { result[i] = nums[right] * nums[right]; right--; } } return result; };",
          language: "JavaScript"
        }
      ]
    },
    acceptedSolution: "const sortedSquares = (nums) => { const result = new Array(nums.length); let left = 0, right = nums.length - 1; for (let i = nums.length - 1; i >= 0; i--) { if (Math.abs(nums[left]) > Math.abs(nums[right])) { result[i] = nums[left] * nums[left]; left++; } else { result[i] = nums[right] * nums[right]; right--; } } return result; };",
    isActive: true,
    companies: ["Amazon", "Google"],
    popularity: 78,
    statistics: {
      totalSubmissions: 3200,
      acceptedSubmissions: 2560,
      acceptanceRate: 80
    }
  }
];

async function seedProblems() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/guider');
    console.log('Connected to MongoDB');

    // Clear existing problems
    await CodingProblem.deleteMany({});
    console.log('Cleared existing problems');

    // Insert test problems
    const result = await CodingProblem.insertMany(testProblems);
    console.log(`✅ Seeded ${result.length} test problems`);

    // Display summary
    console.log('\nProblems by difficulty:');
    const counts = await CodingProblem.aggregate([
      { $group: { _id: '$difficulty', count: { $sum: 1 } } }
    ]);
    counts.forEach(c => console.log(`  ${c._id}: ${c.count}`));

    console.log('\nProblems by category:');
    const catCounts = await CodingProblem.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);
    catCounts.forEach(c => console.log(`  ${c._id}: ${c.count}`));

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seedProblems();
