// Sample Coding Problems for Seeding Database
// Use this to populate your database with problems

const sampleProblems = [
  {
    title: 'Two Sum',
    problemId: '001',
    description: 'Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target.',
    difficulty: 'Easy',
    category: 'Arrays',
    companies: ['Amazon', 'Google', 'Microsoft'],
    tags: ['Array', 'Hash Table'],
    problemStatement: `Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.`,
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Only one valid answer exists.'
    ],
    examples: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].'
      },
      {
        input: 'nums = [3,2,4], target = 6',
        output: '[1,2]',
        explanation: 'Because nums[1] + nums[2] == 6, we return [1, 2].'
      }
    ],
    hints: [
      'A really brute force way would be to search for all pairs in the array which sum to target. That would be an O(n^2) solution.',
      'Better approach is to use a hash map. While we're iterating, we can check if element target - num exists in the hash map.',
      'If it exists, we found our pair!'
    ],
    visibleTestCases: [
      {
        input: '[2,7,11,15], target = 9',
        expectedOutput: '[0,1]'
      },
      {
        input: '[3,2,4], target = 6',
        expectedOutput: '[1,2]'
      }
    ],
    hiddenTestCases: [
      {
        input: '[3,3], target = 6',
        expectedOutput: '[0,1]'
      }
    ],
    editorial: {
      explanation: 'Use a hash map to store the values we have seen so far. For each number, check if target - number exists in the map.',
      approach: 'Hash Map',
      complexity: { time: 'O(n)', space: 'O(n)' },
      code: `function twoSum(nums, target) {
  const map = {};
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map[complement] !== undefined) {
      return [map[complement], i];
    }
    map[nums[i]] = i;
  }
  return [];
}`,
      language: 'JavaScript'
    },
    statistics: {
      acceptanceRate: 47.2,
      totalSubmissions: 5200000,
      totalAccepted: 2454400,
      totalWrongAnswer: 1820000,
      totalRuntimeError: 900000,
      totalTimeLimit: 25600
    }
  },
  {
    title: 'Reverse String',
    problemId: '002',
    description: 'Write a function that reverses a string.',
    difficulty: 'Easy',
    category: 'Strings',
    companies: ['Google'],
    tags: ['String', 'Two Pointers'],
    problemStatement: `Write a function that reverses a string. The input string is given as an array of characters s.

You must do this by modifying the input array in-place with O(1) extra memory.`,
    constraints: [
      '1 <= s.length <= 10^5',
      "s[i] is a printable ascii character."
    ],
    examples: [
      {
        input: 's = ["h","e","l","l","o"]',
        output: 'true',
        explanation: 'The string "hello" reversed is "olleh".'
      }
    ],
    hints: [
      'The idea is to use two pointers, one at the beginning and one at the end.',
      'Swap the characters at the two pointers and move the pointers towards each other.',
      'Continue until the pointers meet.'
    ],
    visibleTestCases: [
      {
        input: '["h","e","l","l","o"]',
        expectedOutput: '["o","l","l","e","h"]'
      }
    ],
    statistics: {
      acceptanceRate: 78.5,
      totalSubmissions: 1200000,
      totalAccepted: 942000
    }
  },
  {
    title: 'Maximum Subarray',
    problemId: '003',
    description: 'Find the contiguous subarray with the largest sum.',
    difficulty: 'Medium',
    category: 'Dynamic Programming',
    companies: ['Amazon', 'Microsoft'],
    tags: ['Array', 'Divide and Conquer', 'Dynamic Programming'],
    problemStatement: `Given an integer array nums, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.

A subarray is a contiguous part of an array.`,
    constraints: [
      '1 <= nums.length <= 10^5',
      '-10^4 <= nums[i] <= 10^4'
    ],
    examples: [
      {
        input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]',
        output: '6',
        explanation: '[4,-1,2,1] has the largest sum = 6.'
      }
    ],
    hints: [
      'This is a classic DP problem.',
      'For each position, keep track of the maximum sum ending at that position.',
      'The answer is the maximum of all these values.'
    ],
    visibleTestCases: [
      {
        input: '[-2,1,-3,4,-1,2,1,-5,4]',
        expectedOutput: '6'
      }
    ],
    editorial: {
      explanation: 'Use Kadane\'s Algorithm to find the maximum subarray sum in linear time.',
      approach: 'Kadane\'s Algorithm',
      complexity: { time: 'O(n)', space: 'O(1)' }
    },
    statistics: {
      acceptanceRate: 46.8,
      totalSubmissions: 3100000,
      totalAccepted: 1450800
    }
  },
  {
    title: 'Valid Parentheses',
    problemId: '004',
    description: 'Check if provided string of parentheses is valid.',
    difficulty: 'Easy',
    category: 'Stacks & Queues',
    companies: ['Google', 'Amazon'],
    tags: ['String', 'Stack'],
    problemStatement: `Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.`,
    constraints: [
      '1 <= s.length <= 10^4',
      "s consists of parentheses only '()[]{}'"
    ],
    examples: [
      {
        input: 's = "()"',
        output: 'true'
      },
      {
        input: 's = "()[]{}"',
        output: 'true'
      },
      {
        input: 's = "(]"',
        output: 'false'
      }
    ],
    visibleTestCases: [
      {
        input: '"()"',
        expectedOutput: 'true'
      },
      {
        input: '"()[]{}"',
        expectedOutput: 'true'
      }
    ],
    editorial: {
      explanation: 'Use a stack to track opening brackets and match with closing brackets.',
      approach: 'Stack',
      complexity: { time: 'O(n)', space: 'O(n)' }
    },
    statistics: {
      acceptanceRate: 40.5,
      totalSubmissions: 2800000,
      totalAccepted: 1134000
    }
  },
  {
    title: 'Merge Two Sorted Lists',
    problemId: '005',
    description: 'Merge two sorted linked lists into one sorted list.',
    difficulty: 'Easy',
    category: 'Linked Lists',
    companies: ['Amazon', 'Google'],
    tags: ['Linked List', 'Recursion'],
    problemStatement: `You are given the heads of two sorted linked lists list1 and list2.

Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the two lists.

Return the head of the merged linked list.`,
    constraints: [
      'The number of nodes in both lists is in the range [0, 50].',
      '-100 <= Node.val <= 100',
      'Both list1 and list2 are sorted in non-decreasing order.'
    ],
    examples: [
      {
        input: 'list1 = [1,2,4], list2 = [1,3,4]',
        output: '[1,1,2,3,4,4]'
      }
    ],
    visibleTestCases: [
      {
        input: '[1,2,4], [1,3,4]',
        expectedOutput: '[1,1,2,3,4,4]'
      }
    ],
    statistics: {
      acceptanceRate: 60.8,
      totalSubmissions: 1900000,
      totalAccepted: 1155200
    }
  }
];

// Export for use in seed scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = sampleProblems;
}
