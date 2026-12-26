/* ============================================================
   challenges.js - auto-graded coding challenges, keyed by lesson id.
   Each challenge: { prompt(HTML), starter(Python), xp, tests[] }
   A test is { desc, code } where `code` runs in the user's namespace
   and raises AssertionError (or any error) to fail. All tests must
   pass for the challenge to be cleared.
   Lessons without an entry here simply show no challenge panel.
   ============================================================ */

export const CHALLENGES = {
  print: {
    xp: 40,
    prompt: `Write a function <code class="inline">shout(word)</code> that returns the word in
      UPPERCASE with an exclamation mark. For example <code class="inline">shout("hi")</code>
      returns <code class="inline">"HI!"</code>.`,
    starter: `def shout(word):\n    # return the word, uppercased, with a "!" on the end\n    pass\n`,
    tests: [
      { desc: 'shout("hi") returns "HI!"', code: 'assert shout("hi") == "HI!"' },
      { desc: 'shout("python") returns "PYTHON!"', code: 'assert shout("python") == "PYTHON!"' },
      { desc: 'works on an already-uppercase word', code: 'assert shout("GO") == "GO!"' },
    ],
  },

  variables: {
    xp: 40,
    prompt: `Write a function <code class="inline">rectangle_area(width, height)</code> that
      returns the area of a rectangle (width times height).`,
    starter: `def rectangle_area(width, height):\n    # return width * height\n    pass\n`,
    tests: [
      { desc: "rectangle_area(3, 4) returns 12", code: "assert rectangle_area(3, 4) == 12" },
      { desc: "rectangle_area(10, 2) returns 20", code: "assert rectangle_area(10, 2) == 20" },
      { desc: "rectangle_area(5, 5) returns 25", code: "assert rectangle_area(5, 5) == 25" },
    ],
  },

  datatypes: {
    xp: 50,
    prompt: `Write a function <code class="inline">type_name(value)</code> that returns the name
      of the value's type as a string, e.g. <code class="inline">"int"</code>,
      <code class="inline">"str"</code>, <code class="inline">"bool"</code>.
      Hint: <code class="inline">type(value).__name__</code>.`,
    starter: `def type_name(value):\n    # return the type's name as a string\n    pass\n`,
    tests: [
      { desc: 'type_name(5) returns "int"', code: 'assert type_name(5) == "int"' },
      { desc: 'type_name("hi") returns "str"', code: 'assert type_name("hi") == "str"' },
      { desc: 'type_name(True) returns "bool"', code: 'assert type_name(True) == "bool"' },
      { desc: 'type_name(3.5) returns "float"', code: 'assert type_name(3.5) == "float"' },
    ],
  },

  strings: {
    xp: 50,
    prompt: `Write a function <code class="inline">initials(full_name)</code> that returns the
      uppercase initials of a name. For example <code class="inline">initials("ada lovelace")</code>
      returns <code class="inline">"AL"</code>.`,
    starter: `def initials(full_name):\n    # take the first letter of each word, uppercased\n    pass\n`,
    tests: [
      { desc: 'initials("ada lovelace") returns "AL"', code: 'assert initials("ada lovelace") == "AL"' },
      { desc: 'initials("grace hopper") returns "GH"', code: 'assert initials("grace hopper") == "GH"' },
      { desc: 'handles three names', code: 'assert initials("guido van rossum") == "GVR"' },
    ],
  },

  numbers: {
    xp: 50,
    prompt: `Write a function <code class="inline">to_fahrenheit(celsius)</code> that converts a
      Celsius temperature to Fahrenheit using <code class="inline">c * 9 / 5 + 32</code>.`,
    starter: `def to_fahrenheit(celsius):\n    # return the temperature in Fahrenheit\n    pass\n`,
    tests: [
      { desc: "0 C returns 32.0", code: "assert to_fahrenheit(0) == 32" },
      { desc: "100 C returns 212.0", code: "assert to_fahrenheit(100) == 212" },
      { desc: "37 C returns 98.6", code: "assert abs(to_fahrenheit(37) - 98.6) < 0.001" },
    ],
  },

  booleans: {
    xp: 50,
    prompt: `Write a function <code class="inline">can_vote(age)</code> that returns
      <code class="inline">True</code> if the age is 18 or over, otherwise
      <code class="inline">False</code>.`,
    starter: `def can_vote(age):\n    # return True when age is at least 18\n    pass\n`,
    tests: [
      { desc: "can_vote(18) is True", code: "assert can_vote(18) is True" },
      { desc: "can_vote(40) is True", code: "assert can_vote(40) is True" },
      { desc: "can_vote(17) is False", code: "assert can_vote(17) is False" },
      { desc: "returns a real bool", code: "assert isinstance(can_vote(20), bool)" },
    ],
  },

  lists: {
    xp: 60,
    prompt: `Write a function <code class="inline">total(numbers)</code> that returns the sum of a
      list of numbers. An empty list should return <code class="inline">0</code>.`,
    starter: `def total(numbers):\n    # add up every number in the list\n    pass\n`,
    tests: [
      { desc: "total([1, 2, 3]) returns 6", code: "assert total([1, 2, 3]) == 6" },
      { desc: "total([10, 20, 30, 40]) returns 100", code: "assert total([10, 20, 30, 40]) == 100" },
      { desc: "total([]) returns 0", code: "assert total([]) == 0" },
    ],
  },

  tuples_sets: {
    xp: 60,
    prompt: `Write a function <code class="inline">unique_count(items)</code> that returns how many
      <i>distinct</i> items a list contains. Hint: a <code class="inline">set</code> drops duplicates.`,
    starter: `def unique_count(items):\n    # how many different values are in the list?\n    pass\n`,
    tests: [
      { desc: "unique_count([1, 1, 2, 3]) returns 3", code: "assert unique_count([1, 1, 2, 3]) == 3" },
      { desc: "all duplicates returns 1", code: 'assert unique_count(["a", "a", "a"]) == 1' },
      { desc: "empty list returns 0", code: "assert unique_count([]) == 0" },
    ],
  },

  dicts: {
    xp: 60,
    prompt: `Write a function <code class="inline">price_of(menu, item)</code> that looks up an item
      in a dictionary of prices and returns its price, or <code class="inline">0</code> if the item
      is not on the menu. Hint: <code class="inline">dict.get</code>.`,
    starter: `def price_of(menu, item):\n    # return the price, or 0 if the item isn't there\n    pass\n`,
    tests: [
      { desc: "finds an existing item", code: 'assert price_of({"tea": 3, "cake": 5}, "cake") == 5' },
      { desc: "missing item returns 0", code: 'assert price_of({"tea": 3}, "coffee") == 0' },
      { desc: "empty menu returns 0", code: 'assert price_of({}, "tea") == 0' },
    ],
  },

  conditionals: {
    xp: 60,
    prompt: `Write a function <code class="inline">grade(score)</code> that returns a letter:
      <code class="inline">"A"</code> for 90+, <code class="inline">"B"</code> for 80-89,
      <code class="inline">"C"</code> for 70-79, otherwise <code class="inline">"F"</code>.`,
    starter: `def grade(score):\n    # return "A", "B", "C" or "F" based on the score\n    pass\n`,
    tests: [
      { desc: "95 is an A", code: 'assert grade(95) == "A"' },
      { desc: "82 is a B", code: 'assert grade(82) == "B"' },
      { desc: "71 is a C", code: 'assert grade(71) == "C"' },
      { desc: "50 is an F", code: 'assert grade(50) == "F"' },
      { desc: "boundary: 90 is an A", code: 'assert grade(90) == "A"' },
    ],
  },

  loops: {
    xp: 70,
    prompt: `Write a function <code class="inline">factorial(n)</code> that returns
      <code class="inline">n!</code> (1 x 2 x ... x n). By convention
      <code class="inline">factorial(0)</code> is <code class="inline">1</code>.`,
    starter: `def factorial(n):\n    # multiply 1 * 2 * ... * n using a loop\n    pass\n`,
    tests: [
      { desc: "factorial(5) returns 120", code: "assert factorial(5) == 120" },
      { desc: "factorial(1) returns 1", code: "assert factorial(1) == 1" },
      { desc: "factorial(0) returns 1", code: "assert factorial(0) == 1" },
      { desc: "factorial(6) returns 720", code: "assert factorial(6) == 720" },
    ],
  },

  functions: {
    xp: 70,
    prompt: `Write a function <code class="inline">power(base, exp=2)</code> that returns
      <code class="inline">base</code> raised to <code class="inline">exp</code>. The exponent
      should <b>default to 2</b> when not given.`,
    starter: `def power(base, exp=2):\n    # return base ** exp\n    pass\n`,
    tests: [
      { desc: "power(3) defaults to squaring: 9", code: "assert power(3) == 9" },
      { desc: "power(2, 3) returns 8", code: "assert power(2, 3) == 8" },
      { desc: "power(5, 0) returns 1", code: "assert power(5, 0) == 1" },
    ],
  },

  comprehensions: {
    xp: 70,
    prompt: `Using a list comprehension, write <code class="inline">squares(n)</code> that returns a
      list of the squares <code class="inline">0, 1, 4, ...</code> for the numbers
      <code class="inline">0</code> up to (but not including) <code class="inline">n</code>.`,
    starter: `def squares(n):\n    # return [0, 1, 4, 9, ...] up to n numbers\n    pass\n`,
    tests: [
      { desc: "squares(4) returns [0, 1, 4, 9]", code: "assert squares(4) == [0, 1, 4, 9]" },
      { desc: "squares(1) returns [0]", code: "assert squares(1) == [0]" },
      { desc: "squares(0) returns []", code: "assert squares(0) == []" },
    ],
  },

  errors: {
    xp: 70,
    prompt: `Write a function <code class="inline">safe_divide(a, b)</code> that returns
      <code class="inline">a / b</code>, but returns <code class="inline">None</code> instead of
      crashing when <code class="inline">b</code> is <code class="inline">0</code>. Use
      <code class="inline">try / except</code>.`,
    starter: `def safe_divide(a, b):\n    # return a / b, or None if b is 0\n    pass\n`,
    tests: [
      { desc: "safe_divide(10, 2) returns 5", code: "assert safe_divide(10, 2) == 5" },
      { desc: "safe_divide(7, 0) returns None", code: "assert safe_divide(7, 0) is None" },
      { desc: "safe_divide(9, 3) returns 3", code: "assert safe_divide(9, 3) == 3" },
    ],
  },

  classes: {
    xp: 80,
    prompt: `Define a class <code class="inline">Counter</code> that starts at
      <code class="inline">0</code>. It needs a method <code class="inline">increment()</code> that
      adds one, and the current total must be readable as <code class="inline">counter.value</code>.`,
    starter: `class Counter:\n    def __init__(self):\n        # start the count at 0\n        pass\n\n    def increment(self):\n        # add one to the count\n        pass\n`,
    tests: [
      { desc: "a new Counter starts at 0", code: "assert Counter().value == 0" },
      { desc: "increment() raises the value", code: "c = Counter()\nc.increment()\nc.increment()\nassert c.value == 2" },
      { desc: "two counters are independent", code: "a = Counter()\nb = Counter()\na.increment()\nassert b.value == 0" },
    ],
  },

  "adv-functional": {
    xp: 80,
    prompt: `Write a function <code class="inline">evens(numbers)</code> that returns a list of only
      the even numbers, in order. Try doing it with <code class="inline">filter</code> or a
      comprehension.`,
    starter: `def evens(numbers):\n    # return only the even numbers\n    pass\n`,
    tests: [
      { desc: "keeps even numbers", code: "assert evens([1, 2, 3, 4, 5, 6]) == [2, 4, 6]" },
      { desc: "no evens returns []", code: "assert evens([1, 3, 5]) == []" },
      { desc: "preserves order", code: "assert evens([10, 7, 4]) == [10, 4]" },
    ],
  },

  "adv-args": {
    xp: 80,
    prompt: `Write a function <code class="inline">sum_all(*numbers)</code> that accepts
      <b>any number of arguments</b> and returns their sum. With no arguments it returns
      <code class="inline">0</code>.`,
    starter: `def sum_all(*numbers):\n    # add up however many arguments are passed\n    pass\n`,
    tests: [
      { desc: "sum_all(1, 2, 3) returns 6", code: "assert sum_all(1, 2, 3) == 6" },
      { desc: "sum_all() returns 0", code: "assert sum_all() == 0" },
      { desc: "sum_all(5) returns 5", code: "assert sum_all(5) == 5" },
    ],
  },

  "adv-generators": {
    xp: 90,
    prompt: `Write a generator function <code class="inline">countdown(n)</code> that
      <code class="inline">yield</code>s the numbers from <code class="inline">n</code> down to
      <code class="inline">1</code>.`,
    starter: `def countdown(n):\n    # yield n, n-1, ... down to 1\n    pass\n`,
    tests: [
      { desc: "countdown(3) yields 3, 2, 1", code: "assert list(countdown(3)) == [3, 2, 1]" },
      { desc: "countdown(1) yields just 1", code: "assert list(countdown(1)) == [1]" },
      { desc: "it is a generator, not a list", code: "import types\nassert isinstance(countdown(2), types.GeneratorType)" },
    ],
  },

  "mas-closures": {
    xp: 90,
    prompt: `Write a function <code class="inline">make_adder(n)</code> that returns a <i>new
      function</i>. The returned function takes one argument and adds <code class="inline">n</code>
      to it. So <code class="inline">make_adder(5)(3)</code> is <code class="inline">8</code>.`,
    starter: `def make_adder(n):\n    # return a function that adds n to its argument\n    pass\n`,
    tests: [
      { desc: "make_adder(5)(3) returns 8", code: "assert make_adder(5)(3) == 8" },
      { desc: "make_adder(10)(1) returns 11", code: "assert make_adder(10)(1) == 11" },
      { desc: "each adder remembers its own n", code: "add2 = make_adder(2)\nadd100 = make_adder(100)\nassert add2(1) == 3 and add100(1) == 101" },
    ],
  },

  "mas-decorators": {
    xp: 100,
    prompt: `Write a decorator <code class="inline">double</code> that, when applied to a function,
      doubles whatever that function returns. Applying <code class="inline">@double</code> to a
      function returning <code class="inline">5</code> should make it return
      <code class="inline">10</code>.`,
    starter: `def double(func):\n    # return a wrapper that calls func and doubles its result\n    pass\n`,
    tests: [
      { desc: "doubles a constant result", code: "@double\ndef five():\n    return 5\nassert five() == 10" },
      { desc: "passes arguments through", code: "@double\ndef add(a, b):\n    return a + b\nassert add(3, 4) == 14" },
    ],
  },
};

/* ----------------------------------------------------------------
   Hints: progressive and Socratic. They point at the right idea and
   make you think - they never hand over the finished code.
   ---------------------------------------------------------------- */
export const CHALLENGE_HINTS = {
  print: [
    "Which string method turns every letter into a capital?",
    "You can glue strings together with +. What single character belongs on the end?",
  ],
  variables: [
    "Area is one side times the other - which operator multiplies?",
    "The tests check the value that comes back, so return it rather than printing it.",
  ],
  datatypes: [
    "Every value in Python knows its own type. How do you ask a value for its type?",
    "type(x) gives a type object. There's an attribute on it that is just the name as text.",
  ],
  strings: [
    "How could you break a full name into its separate words?",
    "For each word, which character is the first letter, and how do you capitalise it?",
    "Once you have the letters, join them with an empty string \"\".",
  ],
  numbers: [
    "Translate the formula one step at a time: multiply first, then add.",
    "Watch the order of operations - does multiplication or addition happen first here?",
  ],
  booleans: [
    "A comparison like age >= 18 already evaluates to True or False on its own.",
    "So do you even need an if statement, or can you return the comparison directly?",
  ],
  lists: [
    "There's a built-in function that adds up all the numbers in a list for you.",
    "What should the answer be for an empty list? Make sure that case still works.",
  ],
  tuples_sets: [
    "Which collection type automatically drops duplicate values?",
    "After the duplicates are gone, how do you count how many items remain?",
  ],
  dicts: [
    "Looking up a missing key with square brackets crashes. Is there a gentler lookup?",
    "That gentler method takes a second argument - a fallback value. What should it be here?",
  ],
  conditionals: [
    "Check the highest band first. Why would checking in the wrong order give a wrong grade?",
    "Once one band matches you want to stop checking - that's what elif is for.",
  ],
  loops: [
    "Start a running total. For multiplication, should it start at 0 or 1?",
    "Loop over the numbers from 2 up to n and multiply each into the total.",
    "What should factorial(0) return if the loop never runs? Make sure your start value covers it.",
  ],
  functions: [
    "A default value is written in the definition itself: def power(base, exp=?).",
    "Which operator raises a number to a power?",
  ],
  comprehensions: [
    "A list comprehension looks like [ expr for x in range(n) ]. What is the expr?",
    "range(n) already stops before n - does that line up with what's being asked?",
  ],
  errors: [
    "Put the risky division inside a try. Which specific error does dividing by zero raise?",
    "In the except branch, return None instead of letting the program crash.",
  ],
  classes: [
    "What should __init__ set the starting count to?",
    "increment should change this object's own count - how do you add one to self.value?",
  ],
  "adv-functional": [
    "A number is even when its remainder after dividing by 2 is zero. Which operator gives a remainder?",
    "Keep only the numbers that pass that test - filter, or a comprehension with an if.",
  ],
  "adv-args": [
    "*numbers gathers every argument into one tuple. What built-in adds up a tuple of numbers?",
    "With no arguments that tuple is empty - does your code still give the right answer then?",
  ],
  "adv-generators": [
    "A generator uses yield, not return. What is the first value you want to yield?",
    "Count downward until you reach 1 - what condition stops the loop?",
  ],
  "mas-closures": [
    "The returned function needs to remember n, so define it inside make_adder.",
    "Return the inner function itself - don't call it, just hand it back.",
  ],
  "mas-decorators": [
    "A decorator returns a new function that wraps the original one.",
    "Inside the wrapper, call the original function and change its result before returning it.",
  ],
};
