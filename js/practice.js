/* ============================================================
   practice.js - one concept-clearing PRACTICAL per lesson.
   Shown only when a learner fails the multiple-choice quiz: a
   hands-on coding task they must actually solve. Solving it
   "clears the concept" and unlocks the lesson.
   Each: { prompt(HTML), starter(Python), tests[] }  (graded like a challenge)
   ============================================================ */

export const PRACTICALS = {
  welcome: {
    prompt: `Write a function <code class="inline">hello()</code> that returns the text
      <code class="inline">"Hello, world!"</code>.`,
    starter: `def hello():\n    # return the exact text: Hello, world!\n    pass\n`,
    tests: [{ desc: 'hello() returns "Hello, world!"', code: 'assert hello() == "Hello, world!"' }],
  },
  print: {
    prompt: `Write <code class="inline">describe(name, age)</code> that returns a sentence like
      <code class="inline">"Sam is 3"</code> - the name, the word "is", and the age.`,
    starter: `def describe(name, age):\n    # combine the name and age into one string\n    pass\n`,
    tests: [
      { desc: 'describe("Sam", 3) returns "Sam is 3"', code: 'assert describe("Sam", 3) == "Sam is 3"' },
      { desc: 'works for other values', code: 'assert describe("Ada", 36) == "Ada is 36"' },
    ],
  },
  variables: {
    prompt: `Write <code class="inline">add_three(x)</code> that adds 3 to <code class="inline">x</code>
      and returns the new value.`,
    starter: `def add_three(x):\n    x = x + 3\n    # return the updated x\n    pass\n`,
    tests: [
      { desc: "add_three(5) returns 8", code: "assert add_three(5) == 8" },
      { desc: "add_three(0) returns 3", code: "assert add_three(0) == 3" },
    ],
  },
  datatypes: {
    prompt: `Write <code class="inline">kind(value)</code> that returns the name of the value's type
      as text, e.g. <code class="inline">"int"</code> or <code class="inline">"str"</code>.`,
    starter: `def kind(value):\n    # return the type's name\n    pass\n`,
    tests: [
      { desc: 'kind(5) returns "int"', code: 'assert kind(5) == "int"' },
      { desc: 'kind("hi") returns "str"', code: 'assert kind("hi") == "str"' },
    ],
  },
  strings: {
    prompt: `Write <code class="inline">first_cap(text)</code> that returns the first character of
      the text, as a capital letter. <code class="inline">first_cap("hello")</code> is
      <code class="inline">"H"</code>.`,
    starter: `def first_cap(text):\n    # take the first character and uppercase it\n    pass\n`,
    tests: [
      { desc: 'first_cap("hello") returns "H"', code: 'assert first_cap("hello") == "H"' },
      { desc: 'first_cap("world") returns "W"', code: 'assert first_cap("world") == "W"' },
    ],
  },
  numbers: {
    prompt: `Write <code class="inline">divide(a, b)</code> that returns a tuple of the whole-number
      quotient and the remainder: <code class="inline">(a // b, a % b)</code>.`,
    starter: `def divide(a, b):\n    # return (quotient, remainder)\n    pass\n`,
    tests: [
      { desc: "divide(10, 3) returns (3, 1)", code: "assert divide(10, 3) == (3, 1)" },
      { desc: "divide(9, 2) returns (4, 1)", code: "assert divide(9, 2) == (4, 1)" },
    ],
  },
  booleans: {
    prompt: `Write <code class="inline">is_adult(age)</code> that returns <code class="inline">True</code>
      when the age is 18 or more, otherwise <code class="inline">False</code>.`,
    starter: `def is_adult(age):\n    # return the comparison directly\n    pass\n`,
    tests: [
      { desc: "is_adult(18) is True", code: "assert is_adult(18) is True" },
      { desc: "is_adult(12) is False", code: "assert is_adult(12) is False" },
    ],
  },
  lists: {
    prompt: `Write <code class="inline">ends(items)</code> that returns a tuple of the first and last
      items of a list: <code class="inline">(items[0], items[-1])</code>.`,
    starter: `def ends(items):\n    # return (first, last)\n    pass\n`,
    tests: [
      { desc: "ends([1, 2, 3]) returns (1, 3)", code: "assert ends([1, 2, 3]) == (1, 3)" },
      { desc: "ends([9]) returns (9, 9)", code: "assert ends([9]) == (9, 9)" },
    ],
  },
  tuples_sets: {
    prompt: `Write <code class="inline">distinct(items)</code> that returns how many <i>different</i>
      values a list has. Hint: a set removes duplicates.`,
    starter: `def distinct(items):\n    # count the unique values\n    pass\n`,
    tests: [
      { desc: "distinct([1, 1, 2]) returns 2", code: "assert distinct([1, 1, 2]) == 2" },
      { desc: "distinct([]) returns 0", code: "assert distinct([]) == 0" },
    ],
  },
  dicts: {
    prompt: `Write <code class="inline">safe_get(d, key)</code> that returns the value for a key, or
      the text <code class="inline">"missing"</code> if the key is not in the dictionary.`,
    starter: `def safe_get(d, key):\n    # return the value, or "missing" if absent\n    pass\n`,
    tests: [
      { desc: "finds an existing key", code: 'assert safe_get({"a": 1}, "a") == 1' },
      { desc: 'missing key returns "missing"', code: 'assert safe_get({}, "x") == "missing"' },
    ],
  },
  conditionals: {
    prompt: `Write <code class="inline">sign(n)</code> that returns <code class="inline">"positive"</code>,
      <code class="inline">"negative"</code> or <code class="inline">"zero"</code>.`,
    starter: `def sign(n):\n    # return "positive", "negative" or "zero"\n    pass\n`,
    tests: [
      { desc: "sign(5) is positive", code: 'assert sign(5) == "positive"' },
      { desc: "sign(-2) is negative", code: 'assert sign(-2) == "negative"' },
      { desc: "sign(0) is zero", code: 'assert sign(0) == "zero"' },
    ],
  },
  loops: {
    prompt: `Write <code class="inline">sum_to(n)</code> that adds up every number from 1 to
      <code class="inline">n</code> using a loop.`,
    starter: `def sum_to(n):\n    total = 0\n    # loop and add each number into total\n    return total\n`,
    tests: [
      { desc: "sum_to(5) returns 15", code: "assert sum_to(5) == 15" },
      { desc: "sum_to(1) returns 1", code: "assert sum_to(1) == 1" },
    ],
  },
  functions: {
    prompt: `Write <code class="inline">add(a, b=10)</code> where <code class="inline">b</code>
      <b>defaults to 10</b> when not given.`,
    starter: `def add(a, b=10):\n    # return a + b\n    pass\n`,
    tests: [
      { desc: "add(5) uses the default: 15", code: "assert add(5) == 15" },
      { desc: "add(5, 1) returns 6", code: "assert add(5, 1) == 6" },
    ],
  },
  comprehensions: {
    prompt: `Using a comprehension, write <code class="inline">evens(n)</code> that returns a list of
      the even numbers from 0 up to (not including) <code class="inline">n</code>.`,
    starter: `def evens(n):\n    # [ ... for x in range(n) if ... ]\n    pass\n`,
    tests: [
      { desc: "evens(6) returns [0, 2, 4]", code: "assert evens(6) == [0, 2, 4]" },
      { desc: "evens(1) returns [0]", code: "assert evens(1) == [0]" },
    ],
  },
  errors: {
    prompt: `Write <code class="inline">to_int(s)</code> that returns <code class="inline">int(s)</code>,
      or <code class="inline">0</code> if the text is not a number. Use
      <code class="inline">try / except</code>.`,
    starter: `def to_int(s):\n    # return int(s), or 0 if it can't convert\n    pass\n`,
    tests: [
      { desc: 'to_int("5") returns 5', code: 'assert to_int("5") == 5' },
      { desc: 'to_int("hi") returns 0', code: 'assert to_int("hi") == 0' },
    ],
  },
  classes: {
    prompt: `Define a class <code class="inline">Box</code> whose <code class="inline">__init__</code>
      stores a value, readable as <code class="inline">box.value</code>.`,
    starter: `class Box:\n    def __init__(self, value):\n        # store value on the object\n        pass\n`,
    tests: [
      { desc: "Box(7).value is 7", code: "assert Box(7).value == 7" },
      { desc: "stores any value", code: 'assert Box("hi").value == "hi"' },
    ],
  },
  project: {
    prompt: `Write <code class="inline">word_count(text)</code> that returns how many words a string
      has. An empty string has <code class="inline">0</code>.`,
    starter: `def word_count(text):\n    # split on spaces and count\n    pass\n`,
    tests: [
      { desc: '"a b c" has 3 words', code: 'assert word_count("a b c") == 3' },
      { desc: "empty string has 0", code: 'assert word_count("") == 0' },
    ],
  },
  "adv-comprehensions": {
    prompt: `Write <code class="inline">squares_dict(n)</code> that returns a dict mapping each number
      <code class="inline">0..n-1</code> to its square.`,
    starter: `def squares_dict(n):\n    # { x: x*x for x in range(n) }\n    pass\n`,
    tests: [
      { desc: "squares_dict(3) maps 0,1,2 to squares", code: "assert squares_dict(3) == {0: 0, 1: 1, 2: 4}" },
      { desc: "squares_dict(0) is empty", code: "assert squares_dict(0) == {}" },
    ],
  },
  "adv-functional": {
    prompt: `Write <code class="inline">keep_even(nums)</code> that returns only the even numbers,
      using <code class="inline">filter</code> or a comprehension.`,
    starter: `def keep_even(nums):\n    # return only the even numbers\n    pass\n`,
    tests: [
      { desc: "keeps evens", code: "assert keep_even([1, 2, 3, 4]) == [2, 4]" },
      { desc: "none even returns []", code: "assert keep_even([1, 3]) == []" },
    ],
  },
  "adv-args": {
    prompt: `Write <code class="inline">sum_all(*nums)</code> that accepts any number of arguments and
      returns their sum (<code class="inline">0</code> with no arguments).`,
    starter: `def sum_all(*nums):\n    # add up every argument\n    pass\n`,
    tests: [
      { desc: "sum_all(1, 2, 3) returns 6", code: "assert sum_all(1, 2, 3) == 6" },
      { desc: "sum_all() returns 0", code: "assert sum_all() == 0" },
    ],
  },
  "adv-generators": {
    prompt: `Write a generator <code class="inline">up_to(n)</code> that <code class="inline">yield</code>s
      the numbers <code class="inline">1, 2, ... n</code>.`,
    starter: `def up_to(n):\n    # yield 1 through n\n    pass\n`,
    tests: [
      { desc: "up_to(3) yields 1, 2, 3", code: "assert list(up_to(3)) == [1, 2, 3]" },
      { desc: "it is a generator", code: "import types\nassert isinstance(up_to(2), types.GeneratorType)" },
    ],
  },
  "adv-exceptions": {
    prompt: `Write <code class="inline">safe_div(a, b)</code> that returns
      <code class="inline">a / b</code>, or <code class="inline">None</code> when
      <code class="inline">b</code> is 0.`,
    starter: `def safe_div(a, b):\n    # return a / b, or None on divide-by-zero\n    pass\n`,
    tests: [
      { desc: "safe_div(6, 2) returns 3", code: "assert safe_div(6, 2) == 3" },
      { desc: "safe_div(1, 0) returns None", code: "assert safe_div(1, 0) is None" },
    ],
  },
  "mas-closures": {
    prompt: `Write <code class="inline">multiplier(n)</code> that returns a function multiplying its
      argument by <code class="inline">n</code>. So <code class="inline">multiplier(3)(4)</code>
      is <code class="inline">12</code>.`,
    starter: `def multiplier(n):\n    # return a function that multiplies its argument by n\n    pass\n`,
    tests: [
      { desc: "multiplier(3)(4) returns 12", code: "assert multiplier(3)(4) == 12" },
      { desc: "each remembers its own n", code: "triple = multiplier(3)\nassert triple(5) == 15" },
    ],
  },
  "mas-decorators": {
    prompt: `Write a decorator <code class="inline">shout</code> that uppercases whatever string a
      function returns.`,
    starter: `def shout(func):\n    # return a wrapper that uppercases func's result\n    pass\n`,
    tests: [
      { desc: "uppercases the result", code: '@shout\ndef greet():\n    return "hi"\nassert greet() == "HI"' },
    ],
  },
  "mas-context": {
    prompt: `Define a class <code class="inline">Greeting</code> usable in a
      <code class="inline">with</code> block whose <code class="inline">__enter__</code> returns
      <code class="inline">"hello"</code>.`,
    starter: `class Greeting:\n    def __enter__(self):\n        # return "hello"\n        pass\n\n    def __exit__(self, *args):\n        return False\n`,
    tests: [
      { desc: "the with target is \"hello\"", code: 'with Greeting() as g:\n    assert g == "hello"' },
    ],
  },
  "mas-dunder": {
    prompt: `Define <code class="inline">Money</code> so that adding two of them with
      <code class="inline">+</code> adds their amounts. Implement
      <code class="inline">__add__</code>.`,
    starter: `class Money:\n    def __init__(self, amount):\n        self.amount = amount\n\n    def __add__(self, other):\n        # return a new Money with the amounts added\n        pass\n`,
    tests: [
      { desc: "Money(2) + Money(3) has amount 5", code: "assert (Money(2) + Money(3)).amount == 5" },
    ],
  },
  "mas-functools": {
    prompt: `Write <code class="inline">total(nums)</code> that sums a list using
      <code class="inline">functools.reduce</code> (start the sum at 0).`,
    starter: `def total(nums):\n    from functools import reduce\n    # reduce the list to its sum\n    pass\n`,
    tests: [
      { desc: "total([1, 2, 3]) returns 6", code: "assert total([1, 2, 3]) == 6" },
      { desc: "total([]) returns 0", code: "assert total([]) == 0" },
    ],
  },
};
