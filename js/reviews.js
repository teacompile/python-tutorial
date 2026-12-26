/* ============================================================
   reviews.js - a "Session review" quiz at the end of each
   section. The questions are APPLIED, not definitional: they
   ask you to trace code, predict output, compute a result or
   choose the fix - things you can only answer if you can
   actually use the idea, not just recite what it is.

   Each question: { q, code?, options[], answer(index), explain }
   Order matches the lesson sections.
   ============================================================ */

export const SECTION_REVIEWS = [
  {
    section: "Getting Started",
    slug: "review-getting-started",
    title: "Session review - Getting Started",
    intro: "Trace the code in your head before you pick. These test whether you can read a line, not define a word.",
    xp: 40,
    questions: [
      {
        q: "What exactly appears on screen?",
        code: `print("Score:", 3 + 4)`,
        options: ["Score: 7", "Score: 3 + 4", "Score:7", '"Score:" 7'],
        answer: 0,
        explain: "Python works out 3 + 4 first, and the comma puts a single space between the two things printed.",
      },
      {
        q: "After these two lines run, what is the value of x?",
        code: `x = 5\nx = x + 3`,
        options: ["8", "5", "3", "53"],
        answer: 0,
        explain: "The right side (5 + 3) is calculated first, then the result 8 is stored back into x.",
      },
      {
        q: "How do these two lines compare on screen?",
        code: `print(10)\nprint("10")`,
        options: ["Both display 10 the same way", 'The second shows "10" with quotes', "The second is an error", "They show different numbers"],
        answer: 0,
        explain: "print() shows the value, not the quotes. 10 and \"10\" look identical on screen - the difference is their type (number vs text).",
      },
    ],
  },
  {
    section: "Core Basics",
    slug: "review-core-basics",
    title: "Session review - Core Basics",
    intro: "Each answer is a value you have to work out. No definitions here.",
    xp: 60,
    questions: [
      {
        q: "What does this expression produce?",
        code: `"5" + "3"`,
        options: ['"53"', "8", '"5 3"', "an error"],
        answer: 0,
        explain: "Both are text, so + joins them end to end. To add the numbers you'd need int(\"5\") + int(\"3\").",
      },
      {
        q: "What is the result?",
        code: `7 // 2`,
        options: ["3", "3.5", "4", "1"],
        answer: 0,
        explain: "// is floor division: it divides and throws away the remainder, giving the whole number 3.",
      },
      {
        q: "What is the result?",
        code: `10 % 3`,
        options: ["1", "3", "0", "3.33"],
        answer: 0,
        explain: "% gives the remainder: 3 goes into 10 three times (9), leaving 1 left over.",
      },
      {
        q: "Does the body of this if run?",
        code: `if "":\n    print("yes")`,
        options: ["No - an empty string is falsy", "Yes", "It raises an error", "Only the first time"],
        answer: 0,
        explain: "An empty string counts as False in a condition, so the body is skipped. Any non-empty string would be truthy.",
      },
      {
        q: "What does this give you?",
        code: `"Python"[1]`,
        options: ['"y"', '"P"', '"t"', "1"],
        answer: 0,
        explain: "Indexing starts at 0, so position 1 is the second character: 'y'.",
      },
    ],
  },
  {
    section: "Collections",
    slug: "review-collections",
    title: "Session review - Collections",
    intro: "Pick the value each snippet produces - you have to run it in your head.",
    xp: 60,
    questions: [
      {
        q: "What is len(nums) at the end?",
        code: `nums = [1, 2, 3]\nnums.append(4)`,
        options: ["4", "3", "5", "1"],
        answer: 0,
        explain: "append adds one item to the end, so the list grows from 3 items to 4.",
      },
      {
        q: "What is the result?",
        code: `len({1, 2, 2, 3})`,
        options: ["3", "4", "2", "1"],
        answer: 0,
        explain: "A set keeps only unique values, so the duplicate 2 is dropped, leaving {1, 2, 3}.",
      },
      {
        q: "What does this return?",
        code: `d = {"a": 1}\nd.get("b", 0)`,
        options: ["0", "1", "None", "an error"],
        answer: 0,
        explain: "\"b\" is not a key, so .get() returns its fallback, 0 - instead of crashing like d[\"b\"] would.",
      },
      {
        q: "Which one cannot be changed after it is created?",
        code: `a = [1, 2]\nb = (1, 2)\nc = {1: 2}`,
        options: ["b (the tuple)", "a (the list)", "c (the dict)", "all of them"],
        answer: 0,
        explain: "Tuples are immutable - once built, their contents are fixed. Lists and dicts can be edited in place.",
      },
    ],
  },
  {
    section: "Control Flow",
    slug: "review-control-flow",
    title: "Session review - Control Flow",
    intro: "Follow the flow step by step. The answer is what actually happens when it runs.",
    xp: 60,
    questions: [
      {
        q: "Which numbers get printed?",
        code: `for i in range(3):\n    print(i)`,
        options: ["0, 1, 2", "1, 2, 3", "0, 1, 2, 3", "3"],
        answer: 0,
        explain: "range(3) counts from 0 up to (but not including) 3, so you get 0, 1, 2.",
      },
      {
        q: "What gets printed?",
        code: `x = 7\nif x > 10:\n    print("big")\nelif x > 5:\n    print("medium")\nelse:\n    print("small")`,
        options: ['"medium"', '"big"', '"small"', "nothing"],
        answer: 0,
        explain: "7 is not > 10, but it is > 5, so the elif branch wins and the rest is skipped.",
      },
      {
        q: "What is count after the loop ends?",
        code: `count = 0\nwhile count < 3:\n    count = count + 1`,
        options: ["3", "2", "4", "it loops forever"],
        answer: 0,
        explain: "It runs while count is 0, 1, 2 - adding 1 each time. When count hits 3 the condition is false and it stops.",
      },
      {
        q: "What is the result?",
        code: `sum(range(1, 5))`,
        options: ["10", "15", "5", "4"],
        answer: 0,
        explain: "range(1, 5) is 1, 2, 3, 4 (5 is excluded). Their sum is 10.",
      },
      {
        q: "What does this print?",
        code: `for n in [1, 2, 3, 4]:\n    if n == 3:\n        break\n    print(n)`,
        options: ["1, 2", "1, 2, 3", "3", "1, 2, 3, 4"],
        answer: 0,
        explain: "It prints 1 and 2, then hits n == 3 and break stops the loop before printing 3.",
      },
    ],
  },
  {
    section: "Functions & Beyond",
    slug: "review-functions",
    title: "Session review - Functions & Beyond",
    intro: "These combine functions, loops and objects. Work out what each one evaluates to.",
    xp: 70,
    questions: [
      {
        q: "What is the result?",
        code: `def f(n):\n    return n * 2\n\nf(f(3))`,
        options: ["12", "6", "9", "3"],
        answer: 0,
        explain: "The inner f(3) is 6, then f(6) doubles it again to 12.",
      },
      {
        q: "What list does this build?",
        code: `[x * x for x in range(4)]`,
        options: ["[0, 1, 4, 9]", "[1, 4, 9, 16]", "[0, 1, 2, 3]", "[1, 2, 3, 4]"],
        answer: 0,
        explain: "x runs 0, 1, 2, 3 and each is squared: 0, 1, 4, 9.",
      },
      {
        q: "What gets printed?",
        code: `try:\n    print(1 / 0)\nexcept ZeroDivisionError:\n    print("oops")`,
        options: ['"oops"', "a crash", "0", "nothing"],
        answer: 0,
        explain: "Dividing by zero raises ZeroDivisionError, which the except catches - so it prints \"oops\" instead of crashing.",
      },
      {
        q: "A function that never hits a return statement gives back what?",
        code: `def greet(name):\n    print("Hi", name)\n\nresult = greet("Sam")`,
        options: ["None", "\"Hi Sam\"", "\"Sam\"", "an error"],
        answer: 0,
        explain: "greet prints but never returns a value, so result is None. Printing and returning are different things.",
      },
      {
        q: "What is d.name?",
        code: `class Dog:\n    def __init__(self, name):\n        self.name = name\n\nd = Dog("Rex")`,
        options: ['"Rex"', "an error", "None", '"name"'],
        answer: 0,
        explain: "__init__ stores the argument on the object as self.name, so d.name is \"Rex\".",
      },
    ],
  },
  {
    section: "Capstone",
    slug: "review-capstone",
    title: "Session review - Capstone",
    intro: "These tie several ideas together, like real code does.",
    xp: 70,
    questions: [
      {
        q: "What is counts at the end?",
        code: `counts = {}\nfor w in ["a", "b", "a"]:\n    counts[w] = counts.get(w, 0) + 1`,
        options: ['{"a": 2, "b": 1}', '{"a": 1, "b": 1}', '{"a": 3}', "an error"],
        answer: 0,
        explain: "get(w, 0) starts a new word at 0, then +1 each time it appears: 'a' twice, 'b' once.",
      },
      {
        q: "What does total become?",
        code: `nums = [3, 5, 2]\ntotal = 0\nfor n in nums:\n    if n > 2:\n        total += n`,
        options: ["8", "10", "3", "5"],
        answer: 0,
        explain: "Only values greater than 2 are added: 3 + 5 = 8. The 2 is skipped because 2 > 2 is false.",
      },
      {
        q: "What is result?",
        code: `def apply(fn, value):\n    return fn(value)\n\nresult = apply(len, "hello")`,
        options: ["5", '"hello"', "len", "an error"],
        answer: 0,
        explain: "Functions can be passed as arguments. apply calls len(\"hello\"), which is 5.",
      },
    ],
  },
  {
    section: "Intermediate → Advanced",
    slug: "review-intermediate",
    title: "Session review - Intermediate to Advanced",
    intro: "map, filter, lambda, *args and generators - predict what each produces.",
    xp: 80,
    questions: [
      {
        q: "What list comes out?",
        code: `list(map(lambda x: x + 1, [1, 2, 3]))`,
        options: ["[2, 3, 4]", "[1, 2, 3]", "[2, 4, 6]", "[1, 3, 5]"],
        answer: 0,
        explain: "map applies the lambda to each item, adding 1: 1->2, 2->3, 3->4.",
      },
      {
        q: "What list comes out?",
        code: `list(filter(lambda x: x % 2 == 0, range(6)))`,
        options: ["[0, 2, 4]", "[1, 3, 5]", "[0, 1, 2, 3, 4, 5]", "[2, 4]"],
        answer: 0,
        explain: "filter keeps only items where the test is True - here the even numbers 0, 2, 4.",
      },
      {
        q: "What is the result?",
        code: `def total(*args):\n    return sum(args)\n\ntotal(1, 2, 3, 4)`,
        options: ["10", "4", "[1, 2, 3, 4]", "an error"],
        answer: 0,
        explain: "*args gathers all the arguments into one tuple (1, 2, 3, 4), and sum adds them to 10.",
      },
      {
        q: "What does calling gen() give you, before you loop over it?",
        code: `def gen():\n    yield 1\n    yield 2\n\ngen()`,
        options: ["a generator object", "[1, 2]", "1", "2"],
        answer: 0,
        explain: "A function with yield returns a generator. The values only come out when you iterate (e.g. list(gen()) or a for loop).",
      },
      {
        q: "What is the result?",
        code: `sorted([3, 1, 2], reverse=True)`,
        options: ["[3, 2, 1]", "[1, 2, 3]", "[3, 1, 2]", "[2, 1, 3]"],
        answer: 0,
        explain: "sorted orders the list, and reverse=True flips it to largest-first: 3, 2, 1.",
      },
    ],
  },
  {
    section: "Advanced → Master",
    slug: "review-master",
    title: "Session review - Advanced to Master",
    intro: "Closures, decorators, context managers and dunders - reason about what each really does.",
    xp: 90,
    questions: [
      {
        q: "What is the result?",
        code: `def outer():\n    x = 10\n    def inner():\n        return x\n    return inner\n\nouter()()`,
        options: ["10", "an error", "None", "inner"],
        answer: 0,
        explain: "inner is a closure: it remembers x from the enclosing function even after outer has finished, so it returns 10.",
      },
      {
        q: "What does a decorator let you do?",
        code: `@timer\ndef work():\n    ...`,
        options: [
          "Run extra code around a function without editing its body",
          "Delete the function",
          "Make the function run twice as fast automatically",
          "Turn the function into a variable",
        ],
        answer: 0,
        explain: "A decorator wraps the function, so you can add behaviour (timing, logging, caching) before/after it without touching its code.",
      },
      {
        q: "What does a with block guarantee for the file?",
        code: `with open("data.txt") as f:\n    process(f)`,
        options: [
          "It is closed afterwards, even if process raises an error",
          "It can never raise an error",
          "It stays open until the program ends",
          "It is deleted when the block ends",
        ],
        answer: 0,
        explain: "That is the point of a context manager: the file's cleanup (closing) runs no matter how the block exits.",
      },
      {
        q: "Defining __str__ on a class controls what?",
        code: `class Point:\n    def __str__(self):\n        return "a point"`,
        options: [
          "How the object looks when you print it",
          "How the object is stored in memory",
          "Whether the object can be created",
          "The object's type name",
        ],
        answer: 0,
        explain: "__str__ decides the human-readable text shown by print(obj) or str(obj).",
      },
      {
        q: "What does @lru_cache change about a slow recursive function?",
        code: `@lru_cache\ndef fib(n):\n    ...`,
        options: [
          "Repeat calls with the same input return instantly from a stored result",
          "It makes the function run in parallel",
          "It removes the recursion",
          "It prints each result",
        ],
        answer: 0,
        explain: "lru_cache remembers past results, so a repeated call skips the work and returns the cached answer.",
      },
    ],
  },
];

/* ---------- lookups + progress ---------- */
export function reviewForSection(section) {
  return SECTION_REVIEWS.find((r) => r.section === section) || null;
}
export function reviewBySlug(slug) {
  return SECTION_REVIEWS.find((r) => r.slug === slug) || null;
}

const REVIEW_KEY = "py3d:reviews";
export function getPassedReviews() {
  try { return new Set(JSON.parse(localStorage.getItem(REVIEW_KEY) || "[]")); }
  catch { return new Set(); }
}
export function isReviewPassed(slug) { return getPassedReviews().has(slug); }
/** Mark a review passed. Returns true the first time (for XP). */
export function markReviewPassed(slug) {
  const set = getPassedReviews();
  if (set.has(slug)) return false;
  set.add(slug);
  try { localStorage.setItem(REVIEW_KEY, JSON.stringify([...set])); } catch {}
  return true;
}
