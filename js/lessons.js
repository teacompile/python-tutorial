/* ============================================================
   Curriculum data.
   Each lesson: { id, section, nav, title, sub, body(HTML),
                  code(starter Python), task(HTML), outro?(HTML) }
   ============================================================ */

export const LESSONS = [
  /* ===================== GETTING STARTED ===================== */
  {
    id: "welcome",
    section: "Getting Started",
    nav: "Welcome",
    title: "Welcome - learn Python by doing & seeing",
    sub: "Run real Python right here in your browser, and step through it line by line.",
    viz: "hero",
    body: `
      <p>This is a hands-on course. There is nothing to install - the code editors on every
      page run <b>real Python</b> (compiled to WebAssembly) directly in your browser.</p>
      <div class="callout"><span class="callout-ico"></span>
      <div><b>Brand new to programming?</b> Words like <i>variable</i>, <i>function</i>, or <i>string</i> are all explained in plain English on the
      <a href="#ref-glossary-basics">Basic terms - start here</a> page. Keep it open in another tab and refer back any time.</div></div>
      <div class="hero-badges">
        <span class="badge"> No setup</span>
        <span class="badge"> Real Python 3</span>
        <span class="badge"> Step-through execution</span>
        <span class="badge"> Beginner → Master</span>
        <span class="badge"> Progress saved locally</span>
      </div>
      <h3>How each lesson works</h3>
      <ul>
        <li><b>Read</b> the short explanation.</li>
        <li><b>Run</b> the code. An <b>execution trace</b> appears under the editor - press <b>Play</b>, or step through it one line at a time.</li>
        <li><b>Watch the trace</b>: the running line is highlighted, your variables and their values update at each step, and output appears as it runs.</li>
        <li><b>Edit &amp; re-run</b> - break it, fix it, experiment. Then hit <i>Mark complete</i>.</li>
      </ul>
      <div class="callout tip">
        <span class="callout-ico"></span>
        <div>The first time you press <b>Run</b>, Python downloads (~a few MB) and takes a few seconds to wake up.
        After that it is instant.</div>
      </div>
      <h3>Press Run on your very first program →</h3>`,
    code: `# Press Run ▶ - then step through the execution trace below.\nmessage = "Hello, world!"\nprint(message)\n\n# 'language' is a second variable. Change the text and run again:\nlanguage = "Python"\nprint("I'm learning", language, "")`,
    task: `Change the message to print your own name, then run it again.`
  },
  {
    id: "print",
    section: "Getting Started",
    nav: "Output: print()",
    title: "Output with print()",
    sub: "print() is how your program talks to you.",
    viz: "hero",
    body: `
      <p>The <code class="inline">print()</code> function displays whatever you put between
      its parentheses. Text goes in quotes; numbers do not need them.</p>
      <ul>
        <li>Each <code class="inline">print()</code> starts a new line.</li>
        <li>You can print several things at once, separated by commas - Python adds a space between them.</li>
      </ul>
      <div class="callout"><span class="callout-ico"></span>
      <div>Quotes can be <code class="inline">"double"</code> or <code class="inline">'single'</code> - both work the same.</div></div>
      <div class="callout tip"><span class="callout-ico"></span>
      <div>In the execution trace, press <b>Play</b> and watch each line of output appear the moment
      its <code class="inline">print()</code> runs.</div></div>`,
    code: `print("Line one")\nprint("Line two")\n\n# Store a result, then print it:\nanswer = 3 + 4\nprint("The answer is", answer)`,
    task: `Print three lines: your name, your favourite number, and that number doubled (use <code class="inline">* 2</code>).`
  },

  /* ===================== CORE BASICS ===================== */
  {
    id: "variables",
    section: "Core Basics",
    nav: "Variables",
    title: "Variables - labelled boxes",
    sub: "A variable is a name that points to a value stored in memory.",
    viz: "variable",
    body: `
      <p>A <b>variable</b> is a name you attach to a value. Think of it as a labelled box:
      the label is the name, the contents is the value. Run the code and step through it to watch that happen.</p>
      <p>You create one with <code class="inline">=</code> (the <i>assignment</i> operator). Read it as
      <i>"put the value on the right into the name on the left"</i>.</p>
      <ul>
        <li>Names use letters, numbers and underscores - but can't start with a number.</li>
        <li>Use clear names: <code class="inline">age</code>, not <code class="inline">a</code>.</li>
        <li>You can change what a variable holds at any time - just assign again.</li>
      </ul>`,
    code: `age = 25\nname = "Ada"\n\nprint(name, "is", age, "years old")\n\n# Reassign - the box now holds a new value:\nage = age + 1\nprint("Next year:", age)`,
    task: `Make two variables, <code class="inline">city</code> and <code class="inline">country</code>, and print a sentence using both.`
  },
  {
    id: "datatypes",
    section: "Core Basics",
    nav: "Data types",
    title: "Data types - values come in flavours",
    sub: "int, float, str, bool - Python tracks what kind of value each box holds.",
    viz: "datatypes",
    body: `
      <p>Every value has a <b>type</b>. The four you meet first:</p>
      <ul>
        <li><b>int</b> - whole numbers: <code class="inline">7</code>, <code class="inline">-3</code></li>
        <li><b>float</b> - decimals: <code class="inline">3.14</code>, <code class="inline">-0.5</code></li>
        <li><b>str</b> - text ("string"): <code class="inline">"hello"</code></li>
        <li><b>bool</b> - truth values: <code class="inline">True</code> / <code class="inline">False</code></li>
      </ul>
      <p>Use <code class="inline">type(x)</code> to ask Python what something is, and functions like
      <code class="inline">int()</code>, <code class="inline">str()</code>, <code class="inline">float()</code> to convert between them.</p>
      <div class="callout warn"><span class="callout-ico"></span>
      <div><code class="inline">"5" + 5</code> is an error - you can't add text to a number. Convert first:
      <code class="inline">int("5") + 5</code>.</div></div>`,
    code: `print(type(7))\nprint(type(3.14))\nprint(type("hello"))\nprint(type(True))\n\n# Converting types:\nquantity = "5"            # this is text\nprint(int(quantity) + 5)  # -> 10`,
    task: `Create one value of each type (int, float, str, bool) and print its <code class="inline">type()</code>.`
  },
  {
    id: "strings",
    section: "Core Basics",
    nav: "Strings & text",
    title: "Strings - working with text",
    sub: "Join, slice, and format text.",
    viz: "variable",
    body: `
      <p>Strings are sequences of characters. A few everyday moves:</p>
      <ul>
        <li><b>Join</b> with <code class="inline">+</code>, repeat with <code class="inline">*</code>.</li>
        <li><b>f-strings</b> drop variables straight into text: <code class="inline">f"Hi {name}"</code>.</li>
        <li><b>Methods</b> transform text: <code class="inline">.upper()</code>, <code class="inline">.lower()</code>, <code class="inline">.strip()</code>, <code class="inline">.replace()</code>.</li>
        <li><b>len()</b> counts characters; <code class="inline">text[0]</code> grabs the first one.</li>
      </ul>
      <div class="callout tip"><span class="callout-ico"></span>
      <div>Think of a string as numbered slots: <code class="inline">text[0]</code> is the first character,
      <code class="inline">text[-1]</code> the last, and <code class="inline">text[0:3]</code> slices the first three.</div></div>`,
    code: `name = "ada lovelace"\n\nprint(name.title())          # Ada Lovelace\nprint(name.upper())          # ADA LOVELACE\nprint("Length:", len(name))  # 12\n\n# f-strings are the modern way to build messages:\nage = 36\nprint(f"{name.title()} was {age}.")`,
    task: `Make a variable with your full name, then print it in UPPERCASE and print how many characters it has.`
  },
  {
    id: "numbers",
    section: "Core Basics",
    nav: "Numbers & math",
    title: "Numbers & arithmetic",
    sub: "Python is a capable calculator.",
    viz: "datatypes",
    body: `
      <p>The arithmetic operators:</p>
      <ul>
        <li><code class="inline">+ - * /</code> - add, subtract, multiply, divide (<code class="inline">/</code> always gives a float).</li>
        <li><code class="inline">//</code> - floor division (drops the remainder): <code class="inline">7 // 2 == 3</code>.</li>
        <li><code class="inline">%</code> - modulo (the remainder): <code class="inline">7 % 2 == 1</code>.</li>
        <li><code class="inline">**</code> - power: <code class="inline">2 ** 10 == 1024</code>.</li>
      </ul>
      <div class="callout tip"><span class="callout-ico"></span>
      <div><code class="inline">%</code> is secretly everywhere: <code class="inline">n % 2 == 0</code> tests if <code class="inline">n</code> is even.</div></div>
      <div class="callout tip"><span class="callout-ico"></span>
      <div>Notice <code class="inline">half</code> is <code class="inline">3.5</code> (a float) while
      <code class="inline">floor</code> is <code class="inline">3</code> - floor division snapped it down to a whole number.</div></div>`,
    code: `a = 7\nb = 2\n\nprint("a / b  =", a / b)    # 3.5  true division -> a float\nprint("a // b =", a // b)   # 3    floor division -> rounds down\nprint("a %  b =", a % b)    # 1    remainder\nprint("b ** 3 =", b ** 3)   # 8    power\n\n# Compare the results:\nhalf = a / b      # 3.5  (a float)\nfloor = a // b    # 3    (snapped down to a whole number)\ncubed = b ** 3    # 8`,
    task: `A shop sells pens at 7 units each. Compute and print the cost of 13 pens, and the change from a 100 note.`
  },
  {
    id: "booleans",
    section: "Core Basics",
    nav: "Booleans & logic",
    title: "Booleans & comparisons",
    sub: "Questions that answer True or False.",
    viz: "conditional",
    body: `
      <p>A <b>comparison</b> asks a yes/no question and returns a <code class="inline">bool</code>:</p>
      <ul>
        <li><code class="inline">==</code> equal, <code class="inline">!=</code> not equal</li>
        <li><code class="inline">&lt;</code> <code class="inline">&gt;</code> <code class="inline">&lt;=</code> <code class="inline">&gt;=</code></li>
      </ul>
      <p>Combine them with <code class="inline">and</code>, <code class="inline">or</code>, <code class="inline">not</code>.</p>
      <div class="callout warn"><span class="callout-ico"></span>
      <div><code class="inline">=</code> assigns a value; <code class="inline">==</code> compares. Mixing them up is the #1 beginner bug.</div></div>`,
    code: `age = 20\nprint(age >= 18)             # True\nprint(age == 21)            # False\n\nhas_ticket = True\nprint(age >= 18 and has_ticket)  # True\nprint(not has_ticket)            # False`,
    task: `Set a variable <code class="inline">temp</code>. Print <code class="inline">True</code> if it is between 20 and 30 (inclusive) using <code class="inline">and</code>.`
  },

  /* ===================== COLLECTIONS ===================== */
  {
    id: "lists",
    section: "Collections",
    nav: "Lists",
    title: "Lists - ordered collections",
    sub: "Store many values in one variable, in order, each at a numbered position.",
    viz: "list",
    body: `
      <p>A <b>list</b> holds several items in order inside square brackets. Each item sits at an
      <b>index</b> - and Python counts from <b>0</b>. Run it and step through to watch the list and its indices.</p>
      <ul>
        <li>Access: <code class="inline">fruits[0]</code> is the first; <code class="inline">fruits[-1]</code> is the last.</li>
        <li>Change: <code class="inline">fruits[1] = "pear"</code>.</li>
        <li>Grow: <code class="inline">fruits.append("kiwi")</code>.</li>
        <li>Measure: <code class="inline">len(fruits)</code>.</li>
        <li>Slice a range: <code class="inline">fruits[0:2]</code> (items 0 and 1).</li>
      </ul>`,
    code: `fruits = ["apple", "banana", "cherry"]\n\nprint(fruits[0])     # apple\nprint(fruits[-1])    # cherry\nprint(len(fruits))   # 3\n\nfruits.append("date")\nfruits[1] = "blueberry"\nprint(fruits)`,
    task: `Make a list of 4 numbers. Print the first, the last, and the whole list after <code class="inline">.append()</code>-ing a 5th.`
  },
  {
    id: "tuples_sets",
    section: "Collections",
    nav: "Tuples & sets",
    title: "Tuples & sets",
    sub: "Two cousins of the list, for different jobs.",
    viz: "list",
    body: `
      <p><b>Tuples</b> are like lists but <i>unchangeable</i> (immutable). Use them for fixed groups
      that shouldn't change - coordinates, RGB colours, a database row.</p>
      <p><b>Sets</b> are unordered collections of <i>unique</i> items - perfect for removing duplicates
      or membership tests.</p>`,
    code: `point = (4, 9)        # a tuple\nprint(point[0], point[1])\n\ncolors = {"red", "red", "blue"}\nprint(colors)          # duplicates gone -> {'red', 'blue'}\nprint("red" in colors) # True\n\n# Deduplicate a list in one line:\nnums = [1, 2, 2, 3, 3, 3]\nprint(set(nums))       # {1, 2, 3}`,
    task: `Make a list with duplicates, then print it with duplicates removed using <code class="inline">set()</code>.`
  },
  {
    id: "dicts",
    section: "Collections",
    nav: "Dictionaries",
    title: "Dictionaries - key → value",
    sub: "Look things up by name instead of by position.",
    viz: "dict",
    body: `
      <p>A <b>dictionary</b> stores pairs: each <b>key</b> maps to a <b>value</b>. Instead of
      "item number 2" you say "the item called <code class="inline">'email'</code>". Run it and step
      through to watch the key→value pairs fill in.</p>
      <ul>
        <li>Look up: <code class="inline">person["name"]</code>.</li>
        <li>Add / change: <code class="inline">person["age"] = 31</code>.</li>
        <li>Safe lookup: <code class="inline">person.get("phone", "none")</code>.</li>
        <li>Loop over pairs: <code class="inline">for k, v in person.items():</code></li>
      </ul>`,
    code: `person = {\n    "name": "Ada",\n    "age": 30,\n    "city": "London",\n}\n\nprint(person["name"])\nperson["age"] = 31          # update\nperson["job"] = "engineer"  # add\n\nfor key, value in person.items():\n    print(key, "->", value)`,
    task: `Build a dictionary describing a book (title, author, year) and print each pair with a loop.`
  },

  /* ===================== CONTROL FLOW ===================== */
  {
    id: "conditionals",
    section: "Control Flow",
    nav: "if / elif / else",
    title: "Making decisions - if / elif / else",
    sub: "Run different code depending on a condition.",
    viz: "conditional",
    body: `
      <p>An <code class="inline">if</code> statement runs a block only when its condition is <code class="inline">True</code>.
      Run the code and step through to see which branch ran and what it stored.</p>
      <ul>
        <li><code class="inline">if</code> - the first test.</li>
        <li><code class="inline">elif</code> - "else, if…" more tests.</li>
        <li><code class="inline">else</code> - when nothing above matched.</li>
      </ul>
      <div class="callout warn"><span class="callout-ico"></span>
      <div><b>Indentation is syntax in Python.</b> The indented lines belong to the block. Use 4 spaces,
      and be consistent - a wrong indent is an error, not a style issue.</div></div>`,
    code: `score = 72\n\nif score >= 90:\n    print("A")\nelif score >= 70:\n    print("B")\nelif score >= 50:\n    print("C")\nelse:\n    print("Try again")`,
    task: `Set an <code class="inline">age</code> variable and print "child", "teen", or "adult" using if / elif / else.`
  },
  {
    id: "loops",
    section: "Control Flow",
    nav: "Loops",
    title: "Loops - do it again",
    sub: "Repeat work without copy-pasting. Step through it and watch the loop variable change.",
    viz: "loop",
    body: `
      <p>A <b>for loop</b> walks through each item of a collection. Run the code and press
      <b>Play</b> on the execution trace below the editor - watch the loop variable and any running
      total update on <i>every pass</i> of the loop, line by line.</p>
      <ul>
        <li><code class="inline">for item in things:</code> - repeat once per item.</li>
        <li><code class="inline">range(5)</code> gives 0,1,2,3,4 - handy for counting.</li>
        <li>A <b>while loop</b> repeats <i>as long as</i> a condition stays True.</li>
      </ul>
      <div class="callout tip"><span class="callout-ico"></span>
      <div>Make sure a <code class="inline">while</code> loop can eventually become False, or it runs forever.</div></div>`,
    code: `fruits = ["apple", "banana", "cherry"]\n\nfor fruit in fruits:\n    print("I like", fruit)\n\nprint("---")\nfor i in range(1, 4):\n    print("Count", i)\n\n# while loop:\nn = 3\nwhile n > 0:\n    print("liftoff in", n)\n    n = n - 1`,
    task: `Use a <code class="inline">for</code> loop over <code class="inline">range(1, 11)</code> to print the 7× table (7, 14, …).`
  },

  /* ===================== FUNCTIONS & BEYOND (INTERMEDIATE) ===================== */
  {
    id: "functions",
    section: "Functions & Beyond",
    nav: "Functions",
    title: "Functions - reusable machines",
    sub: "Package code once, call it many times. Inputs go in, a result comes out.",
    viz: "function",
    body: `
      <p>A <b>function</b> is a named block you can reuse. Think of it as a machine: arguments go in,
      it does work, and <code class="inline">return</code> sends a value back out. Run it and step
      through to watch it enter the function and hand a value back.</p>
      <ul>
        <li>Define with <code class="inline">def name(parameters):</code></li>
        <li><code class="inline">return</code> hands a value back to the caller.</li>
        <li>Parameters can have <b>defaults</b>: <code class="inline">def greet(name="friend"):</code></li>
      </ul>`,
    code: `def area(width, height):\n    return width * height\n\n# Store the returned values:\nroom = area(3, 4)\nbig = area(10, 2)\nprint(room, big)\n\ndef greet(name="friend"):\n    return f"Hello, {name}!"\n\nhello = greet("Ada")\nprint(hello)`,
    task: `Write a function <code class="inline">to_celsius(f)</code> that returns <code class="inline">(f - 32) * 5 / 9</code>, and print it for 212 and 98.6.`
  },
  {
    id: "comprehensions",
    section: "Functions & Beyond",
    nav: "Comprehensions",
    title: "List comprehensions",
    sub: "Build a new list from an old one, in one readable line.",
    viz: "list",
    body: `
      <p>A <b>list comprehension</b> is a compact way to transform or filter a list. Read it right-to-left:
      "for each <code class="inline">n</code> in the list, keep <code class="inline">n*n</code>."</p>
      <p>Pattern: <code class="inline">[ expression for item in iterable if condition ]</code></p>`,
    code: `nums = [1, 2, 3, 4, 5, 6]\n\nsquares = [n * n for n in nums]\nprint(squares)                       # [1, 4, 9, 16, 25, 36]\n\nevens = [n for n in nums if n % 2 == 0]\nprint(evens)                         # [2, 4, 6]\n\n# Same thing the long way (for comparison):\nlong = []\nfor n in nums:\n    long.append(n * n)\nprint(long == squares)               # True`,
    task: `From <code class="inline">range(1, 11)</code>, build a list of the cubes (n**3) using one comprehension.`
  },
  {
    id: "errors",
    section: "Functions & Beyond",
    nav: "Errors & try/except",
    title: "Handling errors gracefully",
    sub: "Catch problems instead of crashing.",
    viz: "hero",
    body: `
      <p>When something goes wrong, Python raises an <b>exception</b>. Left alone it stops the program.
      Wrap risky code in <code class="inline">try / except</code> to handle it calmly.</p>
      <ul>
        <li><code class="inline">try:</code> - code that might fail.</li>
        <li><code class="inline">except SomeError:</code> - what to do if it does.</li>
      </ul>
      <div class="callout tip"><span class="callout-ico"></span>
      <div>Reading the error's last line - the <i>exception type</i> and message - is the fastest way to debug.</div></div>`,
    code: `def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return "can't divide by zero!"\n\nprint(safe_divide(10, 2))   # 5.0\nprint(safe_divide(10, 0))   # can't divide by zero!\n\n# Converting user text safely:\ntext = "not a number"\ntry:\n    print(int(text))\nexcept ValueError:\n    print("That wasn't a valid number.")`,
    task: `Write code that tries <code class="inline">int("abc")</code> inside a try/except and prints a friendly message instead of crashing.`
  },
  {
    id: "classes",
    section: "Functions & Beyond",
    nav: "Classes & objects",
    title: "Classes - your own types",
    sub: "A blueprint that stamps out objects with data and behaviour.",
    viz: "class",
    body: `
      <p>A <b>class</b> is a blueprint. From it you create <b>objects</b> (instances), each with its own
      data. Run the code and step through to watch each object (<code class="inline">rex</code>,
      <code class="inline">fido</code>) get created with its own data.</p>
      <ul>
        <li><code class="inline">__init__</code> runs when you create an object - it sets up its data.</li>
        <li><code class="inline">self</code> refers to "this particular object".</li>
        <li>Functions inside a class are called <b>methods</b>.</li>
      </ul>`,
    code: `class Dog:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def speak(self):\n        return f"{self.name} says woof!"\n\nrex = Dog("Rex", 3)\nfido = Dog("Fido", 5)\n\nprint(rex.speak())\nprint(fido.name, "is", fido.age)`,
    task: `Make a <code class="inline">Circle</code> class with a radius, and an <code class="inline">area()</code> method returning <code class="inline">3.14159 * r * r</code>.`
  },

  /* ===================== CAPSTONE ===================== */
  {
    id: "project",
    section: "Capstone",
    nav: "Mini-project",
    title: "Capstone - the number guessing game",
    sub: "Pull everything together: variables, loops, conditionals, functions, errors.",
    viz: "hero",
    body: `
      <p>Here's a complete little program that uses almost everything you've learned. Run it - it uses
      <code class="inline">input()</code>, which pops up a prompt in your browser. Then read it line by line
      and see how the pieces fit.</p>
      <ul>
        <li>A <b>function</b> holds the game.</li>
        <li>A <b>while loop</b> keeps asking until you win.</li>
        <li><b>try/except</b> handles non-numbers.</li>
        <li><b>if/elif/else</b> gives hints.</li>
      </ul>
      <div class="callout tip"><span class="callout-ico"></span>
      <div>Finish this and you have the real foundations of Python. Where next? See the roadmap below the code.</div></div>`,
    code: `import random\n\ndef guessing_game():\n    secret = random.randint(1, 20)\n    tries = 0\n    print("I'm thinking of a number between 1 and 20.")\n\n    while True:\n        guess_text = input("Your guess: ")\n        try:\n            guess = int(guess_text)\n        except ValueError:\n            print("Please type a whole number.")\n            continue\n\n        tries += 1\n        if guess < secret:\n            print("Too low")\n        elif guess > secret:\n            print("Too high")\n        else:\n            print(f"Correct! You got it in {tries} tries")\n            break\n\nguessing_game()`,
    task: `Make it harder or easier: change the range to 1-100, or add a tries limit so the game can be lost.`,
    outro: `
      <h3> You've reached intermediate. Where to go next</h3>
      <ul>
        <li><b>Practice daily:</b> <a href="https://exercism.org/tracks/python" target="_blank" rel="noopener">Exercism - Python Track</a> (free, with mentor feedback).</li>
        <li><b>Build useful things:</b> <a href="https://automatetheboringstuff.com/" target="_blank" rel="noopener">Automate the Boring Stuff</a>.</li>
        <li><b>Go deeper:</b> <a href="https://realpython.com/" target="_blank" rel="noopener">Real Python</a> tutorials, then the book <i>Fluent Python</i>.</li>
        <li><b>The source of truth:</b> <a href="https://docs.python.org/3/tutorial/" target="_blank" rel="noopener">The Official Python Tutorial</a>.</li>
      </ul>
      <div class="callout tip"><span class="callout-ico"></span>
      <div>Keep going right here - the next two sections take you from intermediate through to mastery.</div></div>`
  },

  /* ===================== INTERMEDIATE → ADVANCED ===================== */
  {
    id: "adv-comprehensions",
    section: "Intermediate → Advanced",
    nav: "Comprehensions in depth",
    title: "Comprehensions in depth",
    sub: "Build and transform whole collections in one readable expression.",
    body: `
      <p>A comprehension builds a list, dict, or set in a single expression - Python's preferred alternative to a <code class="inline">for</code> loop that only appends.</p>
      <ul>
        <li><b>List:</b> <code class="inline">[expr for x in it if cond]</code></li>
        <li><b>Dict:</b> <code class="inline">{k: v for ...}</code> &nbsp;·&nbsp; <b>Set:</b> <code class="inline">{expr for ...}</code></li>
        <li>They <b>nest</b> - great for grids and flattening.</li>
      </ul>
      <div class="callout tip"><span class="callout-ico"></span>
      <div>Reach for a comprehension when you're <i>transforming or filtering</i> a collection. For pure side-effects (like printing), a plain loop is clearer.</div></div>`,
    code: `# Build whole collections in one expression.\nnums = [1, 2, 3, 4, 5, 6]\n\nsquares = [n * n for n in nums]\nevens = [n for n in nums if n % 2 == 0]\nparity = {n: ("even" if n % 2 == 0 else "odd") for n in nums}\n\nprint(squares)\nprint(evens)\nprint(parity)\n\n# nested comprehension: a 3x3 grid\ngrid = [[r * 3 + c for c in range(3)] for r in range(3)]\nprint(grid)`,
    task: `Use a dict comprehension to map each word in <code class="inline">["hi", "hey", "hello"]</code> to its length.`
  },
  {
    id: "adv-functional",
    section: "Intermediate → Advanced",
    nav: "map, filter, sorted & lambda",
    title: "Functions as values - lambda, sorted, map, filter",
    sub: "Pass behavior around; sort and transform by a computed key.",
    body: `
      <p>Functions are values in Python - you can pass them as arguments. A <code class="inline">lambda</code> is a one-expression anonymous function, perfect as a <code class="inline">key=</code>.</p>
      <ul>
        <li><code class="inline">sorted(seq, key=...)</code> - sort by a computed value; return a <b>tuple</b> from the key for multi-level sorts.</li>
        <li><code class="inline">map</code> / <code class="inline">filter</code> - transform / keep items (a comprehension is often clearer).</li>
        <li><code class="inline">max</code> / <code class="inline">min</code> accept a <code class="inline">key=</code> too.</li>
      </ul>`,
    code: `words = ["banana", "fig", "apple", "cherry"]\n\n# sort by length, then alphabetically - the key returns a tuple\nby_len = sorted(words, key=lambda w: (len(w), w))\nprint(by_len)\n\nnums = [1, 2, 3, 4, 5]\ndoubled = list(map(lambda n: n * 2, nums))\nbig = list(filter(lambda n: n > 2, nums))\nprint(doubled)\nprint(big)\n\nlongest = max(words, key=len)\nprint("longest:", longest)`,
    task: `Sort <code class="inline">people = [("Ada", 36), ("Bo", 19), ("Cy", 28)]</code> by age using <code class="inline">sorted</code> and a lambda.`
  },
  {
    id: "adv-args",
    section: "Intermediate → Advanced",
    nav: "*args & **kwargs",
    title: "Flexible arguments - *args and **kwargs",
    sub: "Functions that take any number of positional or keyword arguments.",
    body: `
      <p><code class="inline">*args</code> gathers extra positional arguments into a <b>tuple</b>; <code class="inline">**kwargs</code> gathers extra keyword arguments into a <b>dict</b>. The same <code class="inline">*</code>/<code class="inline">**</code> also <i>unpacks</i> a sequence or dict at the call site.</p>
      <div class="callout"><span class="callout-ico"></span>
      <div>Parameter order: positional, then <code class="inline">*args</code>, then keyword-only, then <code class="inline">**kwargs</code>.</div></div>`,
    code: `def total(*args):\n    print("got:", args)\n    return sum(args)\n\nprint(total(1, 2, 3))\nprint(total(10, 20))\n\ndef tag(name, **attrs):\n    parts = [f'{k}="{v}"' for k, v in attrs.items()]\n    return "<" + name + " " + " ".join(parts) + ">"\n\nprint(tag("a", href="/home", title="Home"))\n\n# unpack a list back into positional arguments\nnums = [4, 5, 6]\nprint(total(*nums))`,
    task: `Write <code class="inline">greet(*names)</code> that prints a greeting to each name it's given.`
  },
  {
    id: "adv-generators",
    section: "Intermediate → Advanced",
    nav: "Generators & yield",
    title: "Generators & yield",
    sub: "Produce sequences lazily - one value at a time.",
    body: `
      <p>A generator function uses <code class="inline">yield</code> to produce a sequence <b>lazily</b> - one value at a time, pausing in place between them. Perfect for large or infinite streams you don't want to hold in memory.</p>
      <div class="callout warn"><span class="callout-ico"></span>
      <div>A generator is single-use: once iterated, it's exhausted. Pull one value with <code class="inline">next()</code>, or collect them all with <code class="inline">list()</code>.</div></div>`,
    code: `def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n    yield "liftoff!"\n\nfor x in countdown(3):\n    print(x)\n\n# generators are lazy - each value is produced only when asked for\ndef naturals():\n    n = 1\n    while True:\n        yield n\n        n += 1\n\ngen = naturals()\nprint(next(gen), next(gen), next(gen))`,
    task: `Write a generator <code class="inline">evens(limit)</code> that yields 0, 2, 4, … below <code class="inline">limit</code>.`
  },
  {
    id: "adv-exceptions",
    section: "Intermediate → Advanced",
    nav: "Exceptions done right",
    title: "Exceptions done right",
    sub: "Catch narrowly, raise your own, always clean up.",
    body: `
      <p>Robust code catches the <b>specific</b> exceptions it can handle, raises its own meaningful ones, and always cleans up. The full shape is <code class="inline">try / except / else / finally</code>.</p>
      <ul>
        <li><b>else</b> runs only if no exception was raised.</li>
        <li><b>finally</b> runs no matter what - cleanup goes here.</li>
        <li>Define your own by subclassing <code class="inline">Exception</code>.</li>
      </ul>`,
    code: `class WithdrawError(Exception):\n    """Raised when an account can't cover a withdrawal."""\n\ndef withdraw(balance, amount):\n    if amount > balance:\n        raise WithdrawError(f"need {amount}, have {balance}")\n    return balance - amount\n\nfor amount in [30, 80]:\n    try:\n        left = withdraw(100, amount)\n    except WithdrawError as e:\n        print("declined:", e)\n    else:\n        print("ok, left:", left)\n    finally:\n        print("- done -")`,
    task: `Add a check that raises <code class="inline">ValueError</code> when <code class="inline">amount</code> is negative, and catch it separately.`
  },

  /* ===================== ADVANCED → MASTER ===================== */
  {
    id: "mas-closures",
    section: "Advanced → Master",
    nav: "Closures & nonlocal",
    title: "Closures & nonlocal",
    sub: "Functions that remember the state of where they were born.",
    body: `
      <p>A <b>closure</b> is an inner function that remembers variables from the function that created it - even after that outer function has returned. <code class="inline">nonlocal</code> lets the inner function <i>rebind</i> one of those captured variables.</p>
      <div class="callout tip"><span class="callout-ico"></span>
      <div>Each call to the outer function creates a fresh, independent set of captured variables - so two counters never share state. Step through and watch each count on its own.</div></div>`,
    code: `def make_counter(start=0):\n    count = start\n    def increment(step=1):\n        nonlocal count          # rebind the ENCLOSING variable\n        count += step\n        return count\n    return increment\n\nc = make_counter(10)\nprint(c())    # 11\nprint(c())    # 12\nprint(c(5))   # 17\n\n# each closure keeps its own independent state\na = make_counter()\nprint(a(), a(), c())`,
    task: `Write <code class="inline">make_multiplier(factor)</code> that returns a function multiplying its argument by <code class="inline">factor</code>.`
  },
  {
    id: "mas-decorators",
    section: "Advanced → Master",
    nav: "Decorators in practice",
    title: "Decorators in practice",
    sub: "Wrap a function to add behavior - including decorators that take arguments.",
    body: `
      <p>A decorator wraps a function to add behavior without changing its body. A <b>decorator factory</b> (one that takes arguments) is three functions deep: it returns a decorator, which returns the wrapper.</p>
      <div class="callout"><span class="callout-ico"></span>
      <div><code class="inline">@wraps(fn)</code> copies the original's name and docstring onto the wrapper - without it, tools and tracebacks see <code class="inline">wrapper</code> instead of your function.</div></div>`,
    code: `from functools import wraps\n\ndef repeat(times):\n    def decorator(fn):\n        @wraps(fn)\n        def wrapper(*args, **kwargs):\n            for _ in range(times):\n                result = fn(*args, **kwargs)\n            return result\n        return wrapper\n    return decorator\n\n@repeat(3)\ndef greet(name):\n    print("Hi", name)\n\ngreet("Ada")\nprint("name is still:", greet.__name__)`,
    task: `Write an <code class="inline">@announce</code> decorator that prints "calling &lt;name&gt;" before the function runs.`
  },
  {
    id: "mas-context",
    section: "Advanced → Master",
    nav: "Custom context managers",
    title: "Custom context managers",
    sub: "Guaranteed setup and cleanup around a with block.",
    body: `
      <p>A context manager guarantees setup and cleanup around a <code class="inline">with</code> block. Build one the easy way with <code class="inline">@contextmanager</code> and a single <code class="inline">yield</code>, or the full way with <code class="inline">__enter__</code> and <code class="inline">__exit__</code>.</p>
      <div class="callout tip"><span class="callout-ico"></span>
      <div>Everything before the <code class="inline">yield</code> is "enter"; everything after (put it in <code class="inline">finally</code>) is "exit" - and exit runs even if the block raises.</div></div>`,
    code: `from contextlib import contextmanager\n\n@contextmanager\ndef tag(name):\n    print("<" + name + ">")\n    try:\n        yield\n    finally:\n        print("</" + name + ">")\n\nwith tag("p"):\n    print("hello")\n\n# the class-based form: __enter__ and __exit__\nclass Bracket:\n    def __enter__(self):\n        print("[enter]")\n        return self\n    def __exit__(self, exc_type, exc, tb):\n        print("[exit]")\n\nwith Bracket():\n    print("inside")`,
    task: `Write a context manager <code class="inline">loud()</code> that prints "START" on enter and "END" on exit.`
  },
  {
    id: "mas-dunder",
    section: "Advanced → Master",
    nav: "Dunder & operators",
    title: "Dunder methods & operator overloading",
    sub: "Make your own objects work with +, ==, print() and more.",
    body: `
      <p><b>Dunder</b> ("double underscore") methods let your objects plug into Python's built-in syntax: <code class="inline">__add__</code> powers <code class="inline">+</code>, <code class="inline">__eq__</code> powers <code class="inline">==</code>, <code class="inline">__repr__</code> controls how it prints, <code class="inline">__len__</code> powers <code class="inline">len()</code>.</p>
      <div class="callout"><span class="callout-ico"></span>
      <div>This is <b>operator overloading</b>: you decide what <code class="inline">+</code> means for your type. Use it to make domain objects (vectors, money, dates) feel native.</div></div>`,
    code: `class Vector:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __add__(self, other):      # enables  v1 + v2\n        return Vector(self.x + other.x, self.y + other.y)\n\n    def __repr__(self):            # how it shows up in print()\n        return f"Vector({self.x}, {self.y})"\n\n    def __eq__(self, other):       # enables  ==\n        return (self.x, self.y) == (other.x, other.y)\n\na = Vector(1, 2)\nb = Vector(3, 4)\nprint(a + b)\nprint(a == Vector(1, 2))`,
    task: `Add a <code class="inline">__mul__</code> method so <code class="inline">Vector(1, 2) * 3</code> gives <code class="inline">Vector(3, 6)</code>.`
  },
  {
    id: "mas-functools",
    section: "Advanced → Master",
    nav: "functools & itertools",
    title: "functools & itertools",
    sub: "The standard library's power tools for functions and iteration.",
    body: `
      <p>The standard library ships powerful function and iteration tools. <code class="inline">functools</code> gives you <code class="inline">reduce</code> (fold to one value) and <code class="inline">lru_cache</code> (memoize). <code class="inline">itertools</code> gives lazy building blocks like <code class="inline">combinations</code> and <code class="inline">accumulate</code>.</p>
      <div class="callout tip"><span class="callout-ico"></span>
      <div>Before writing a manual loop, check whether <code class="inline">itertools</code> or <code class="inline">functools</code> already has it - it's usually faster and clearer.</div></div>`,
    code: `from functools import reduce, lru_cache\nimport itertools\n\n# reduce: fold a sequence down to one value\nproduct = reduce(lambda acc, n: acc * n, [1, 2, 3, 4], 1)\nprint("product:", product)\n\n# lru_cache: remember results so repeat calls are free\n@lru_cache\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint("fib(10):", fib(10))\n\n# itertools: ready-made iteration building blocks\npairs = list(itertools.combinations(["a", "b", "c"], 2))\nprint(pairs)\nrunning = list(itertools.accumulate([1, 2, 3, 4]))\nprint(running)`,
    task: `Use <code class="inline">reduce</code> to find the largest value in <code class="inline">[4, 9, 2, 7]</code> - without <code class="inline">max</code>.`,
    outro: `
      <h3> You've gone from beginner to the edge of mastery</h3>
      <ul>
        <li>Browse the <a href="#ref-comprehensions"> Reference</a> for production tooling (venv, pytest, type hints, logging) and the glossary of terms.</li>
        <li>Read real code - the Python standard library source is famously readable.</li>
        <li>Build and ship something real. That's where mastery actually comes from.</li>
      </ul>`
  },
];

/* ============================================================
   JS → Python comparisons, keyed by lesson id.
   Shown in the "You already know JavaScript" panel for developers
   coming from JavaScript. { js, py, notes(HTML <li> items) }
   ============================================================ */
export const JS_COMPARISONS = {
  welcome: {
    js: `// JavaScript\nconsole.log("Hello, world!");`,
    py: `# Python\nprint("Hello, world!")`,
    notes: `
      <li>No semicolons and no curly braces - <b>indentation defines blocks</b>.</li>
      <li>Comments use <code class="inline">#</code>, not <code class="inline">//</code>.</li>
      <li>You already know how to program. This panel maps JS → Python so you can skim the ideas and focus on syntax and gotchas.</li>`,
  },
  print: {
    js: `console.log("a", 42);  // space-separated`,
    py: `print("a", 42)         # space-separated too`,
    notes: `
      <li><code class="inline">print()</code> joins comma-separated args with spaces, just like <code class="inline">console.log</code>.</li>
      <li>It always adds a newline. Suppress it with <code class="inline">print(x, end="")</code>.</li>`,
  },
  variables: {
    js: `let age = 25;\nconst name = "Ada";`,
    py: `age = 25\nname = "Ada"`,
    notes: `
      <li>No <code class="inline">let</code> / <code class="inline">const</code> / <code class="inline">var</code> - you just assign.</li>
      <li>Dynamically typed like JS, but <b>no hoisting</b> and no block scope (scope is function-level).</li>
      <li>There is no real <code class="inline">const</code>; <code class="inline">UPPER_CASE</code> names are a convention, not enforced.</li>`,
  },
  datatypes: {
    js: `typeof 7;      // "number"\ntypeof "hi";  // "string"\nnull, undefined`,
    py: `type(7)        # <class 'int'>\ntype("hi")    # <class 'str'>\nNone`,
    notes: `
      <li>JS has one <code class="inline">number</code>; Python splits <code class="inline">int</code> (unlimited size) and <code class="inline">float</code>.</li>
      <li>Booleans are <code class="inline">True</code> / <code class="inline">False</code> - capitalized.</li>
      <li>Both <code class="inline">null</code> and <code class="inline">undefined</code> collapse into a single <code class="inline">None</code>.</li>`,
  },
  strings: {
    js: `\`Hi \${name}\`.toUpperCase()\nname.length`,
    py: `f"Hi {name}".upper()\nlen(name)`,
    notes: `
      <li>Template literals <code class="inline">\${}</code> → <b>f-strings</b> <code class="inline">{}</code>.</li>
      <li><code class="inline">.toUpperCase()</code>→<code class="inline">.upper()</code>, <code class="inline">.trim()</code>→<code class="inline">.strip()</code>, <code class="inline">.length</code>→<code class="inline">len(s)</code>.</li>
      <li>Strings are immutable in both languages.</li>`,
  },
  numbers: {
    js: `7 / 2            // 3.5\nMath.floor(7/2)  // 3\n2 ** 10`,
    py: `7 / 2            # 3.5\n7 // 2           # 3  (floor division)\n2 ** 10`,
    notes: `
      <li><code class="inline">/</code> gives a float in both. Python adds <code class="inline">//</code> for floor division.</li>
      <li><code class="inline">%</code> is remainder, <code class="inline">**</code> is power (no <code class="inline">Math.pow</code> needed).</li>
      <li>Python integers never overflow - arbitrary precision.</li>`,
  },
  booleans: {
    js: `a === b\na && b || !c`,
    py: `a == b\na and b or not c`,
    notes: `
      <li>Python <code class="inline">==</code> compares <b>by value</b> - closest to JS <code class="inline">===</code>. Use <code class="inline">is</code> only for identity / <code class="inline">None</code>.</li>
      <li><code class="inline">&&</code> / <code class="inline">||</code> / <code class="inline">!</code> → <code class="inline">and</code> / <code class="inline">or</code> / <code class="inline">not</code>.</li>
      <li>No <code class="inline">==</code> vs <code class="inline">===</code> trap - Python <code class="inline">==</code> doesn't coerce types the way JS <code class="inline">==</code> does.</li>`,
  },
  lists: {
    js: `arr.push(x)\narr.length\narr[arr.length - 1]`,
    py: `arr.append(x)\nlen(arr)\narr[-1]`,
    notes: `
      <li>Arrays → <b>lists</b>. <code class="inline">.push</code>→<code class="inline">.append</code>, <code class="inline">.length</code>→<code class="inline">len()</code>.</li>
      <li>Python supports negative indices and slicing: <code class="inline">arr[-1]</code>, <code class="inline">arr[1:3]</code>.</li>
      <li>Mixed types allowed, like JS arrays.</li>`,
  },
  tuples_sets: {
    js: `const p = [4, 9];   // no real tuple\nnew Set([1, 1, 2])`,
    py: `p = (4, 9)          # immutable tuple\n{1, 1, 2}           # set literal`,
    notes: `
      <li>JS has no tuple; Python's <b>tuple</b> is a fixed, immutable sequence.</li>
      <li><code class="inline">Set</code> exists in both. Watch out: <code class="inline">{}</code> is an empty <b>dict</b>, not a set - use <code class="inline">set()</code>.</li>`,
  },
  dicts: {
    js: `const o = { name: "Ada" };\no["name"]; o.age = 30;\nObject.entries(o)`,
    py: `o = { "name": "Ada" }\no["name"]; o["age"] = 30\no.items()`,
    notes: `
      <li>JS object / <code class="inline">Map</code> → <b>dict</b>. Keys are usually quoted strings; no dot access - use <code class="inline">o["key"]</code>.</li>
      <li>A missing key raises <code class="inline">KeyError</code> (not <code class="inline">undefined</code>). Use <code class="inline">o.get("k", default)</code>.</li>
      <li>Iterate pairs with <code class="inline">.items()</code>, like <code class="inline">Object.entries()</code>.</li>`,
  },
  conditionals: {
    js: `if (x > 0) {\n  ...\n} else if (y) {\n  ...\n}`,
    py: `if x > 0:\n    ...\nelif y:\n    ...`,
    notes: `
      <li>No parentheses or braces - a colon <code class="inline">:</code> plus indentation.</li>
      <li><code class="inline">else if</code> → <code class="inline">elif</code>.</li>
      <li>Ternary <code class="inline">a ? b : c</code> → <code class="inline">b if a else c</code>.</li>`,
  },
  loops: {
    js: `for (const x of arr) {}\nfor (let i=0; i<n; i++) {}\narr.forEach(fn)`,
    py: `for x in arr:\n    ...\nfor i in range(n):\n    ...`,
    notes: `
      <li><code class="inline">for...of</code> → <code class="inline">for x in</code>. C-style <code class="inline">for</code> → <code class="inline">for i in range(n)</code>.</li>
      <li>Need the index too? <code class="inline">for i, x in enumerate(arr)</code>.</li>
      <li>No <code class="inline">.forEach</code> - comprehensions replace <code class="inline">map</code>/<code class="inline">filter</code>.</li>`,
  },
  functions: {
    js: `function area(w, h) { return w * h; }\nconst f = (w, h) => w * h;`,
    py: `def area(w, h):\n    return w * h`,
    notes: `
      <li><code class="inline">function</code> / arrow → <code class="inline">def</code>. Tiny inline functions use <code class="inline">lambda</code>.</li>
      <li>Default params are the same: <code class="inline">def greet(name="friend")</code>.</li>
      <li>No <code class="inline">this</code> gymnastics; functions are first-class like in JS.</li>`,
  },
  comprehensions: {
    js: `nums.map(n => n * n)\nnums.filter(n => n % 2 === 0)`,
    py: `[n * n for n in nums]\n[n for n in nums if n % 2 == 0]`,
    notes: `
      <li>A <code class="inline">.map().filter()</code> chain → one <b>list comprehension</b>.</li>
      <li>Read it left-to-right: expression, then <code class="inline">for</code>, then <code class="inline">if</code>.</li>
      <li>Works for dicts/sets too: <code class="inline">{k: v for ...}</code>.</li>`,
  },
  errors: {
    js: `try { ... }\ncatch (e) { ... }\nthrow new Error("x")`,
    py: `try:\n    ...\nexcept ValueError as e:\n    ...\n# raise ValueError("x")`,
    notes: `
      <li><code class="inline">catch</code> → <code class="inline">except</code> - and you can name the exception type.</li>
      <li><code class="inline">throw</code> → <code class="inline">raise</code>. <code class="inline">finally</code> exists in both.</li>`,
  },
  classes: {
    js: `class Dog {\n  constructor(name) { this.name = name; }\n  speak() { return this.name; }\n}\nnew Dog("Rex")`,
    py: `class Dog:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return self.name\n# Dog("Rex")  - no 'new'`,
    notes: `
      <li><code class="inline">constructor</code> → <code class="inline">__init__</code>.</li>
      <li><code class="inline">this</code> → <code class="inline">self</code>, and <code class="inline">self</code> is an <b>explicit first parameter</b> on every method.</li>
      <li>No <code class="inline">new</code> keyword - call the class like a function.</li>`,
  },
  project: {
    js: `prompt("Your guess")   // browser only\nMath.floor(Math.random() * 20) + 1`,
    py: `input("Your guess")\nrandom.randint(1, 20)`,
    notes: `
      <li><code class="inline">input()</code> always returns a <b>string</b> - convert with <code class="inline">int()</code>.</li>
      <li><code class="inline">random.randint(a, b)</code> includes <b>both</b> ends.</li>
      <li><code class="inline">import random</code> - Python ships a huge standard library ("batteries included").</li>`,
  },
  "adv-comprehensions": {
    js: `nums.map(n => n*n)\nnums.filter(n => n%2===0)`,
    py: `[n*n for n in nums]\n[n for n in nums if n%2==0]`,
    notes: `
      <li><code class="inline">.map()</code> + <code class="inline">.filter()</code> fuse into one comprehension.</li>
      <li>Dict/set comprehensions have no literal JS equivalent - you'd reach for <code class="inline">Object.fromEntries</code> or <code class="inline">new Set</code>.</li>`,
  },
  "adv-functional": {
    js: `arr.sort((a, b) => a - b)\narr.map(f); arr.filter(p)`,
    py: `sorted(arr, key=...)\nmap(f, arr); filter(p, arr)`,
    notes: `
      <li>Python's sort takes a <b>key</b> (computed once per item), not a comparator.</li>
      <li><code class="inline">map</code>/<code class="inline">filter</code> return lazy iterators - wrap them in <code class="inline">list()</code>.</li>`,
  },
  "adv-args": {
    js: `function f(...args) {}\nf(...arr)`,
    py: `def f(*args): ...\nf(*arr)`,
    notes: `
      <li><code class="inline">*args</code> ≈ rest <code class="inline">...args</code> - but it's a <b>tuple</b>.</li>
      <li><code class="inline">**kwargs</code> ≈ spreading an options object; <code class="inline">*</code> unpacks like spread.</li>`,
  },
  "adv-generators": {
    js: `function* g() { yield 1 }\ng().next().value`,
    py: `def g():\n    yield 1\nnext(g())`,
    notes: `
      <li>Same <code class="inline">yield</code> idea; Python's <code class="inline">for</code> drives a generator directly.</li>
      <li><code class="inline">next(gen)</code> ≈ <code class="inline">gen.next().value</code>.</li>`,
  },
  "adv-exceptions": {
    js: `try {} catch (e) {} finally {}\nclass MyError extends Error {}`,
    py: `try:\n    ...\nexcept MyError as e:\n    ...\nfinally:\n    ...`,
    notes: `
      <li><code class="inline">except</code>, not <code class="inline">catch</code> - and you can name the exception type.</li>
      <li>Python adds an <code class="inline">else</code> clause; subclass <code class="inline">Exception</code>, not <code class="inline">Error</code>.</li>`,
  },
  "mas-closures": {
    js: `function mk() { let c = 0; return () => ++c }`,
    py: `def mk():\n    c = 0\n    def inc():\n        nonlocal c; c += 1; return c\n    return inc`,
    notes: `
      <li>JS closures rebind captured variables freely.</li>
      <li>Python needs <code class="inline">nonlocal</code> to <b>reassign</b> a captured variable (reading is automatic).</li>`,
  },
  "mas-decorators": {
    js: `const fn2 = withLog(fn)   // wrap by hand`,
    py: `@with_log\ndef fn(): ...`,
    notes: `
      <li><code class="inline">@deco</code> is sugar for <code class="inline">fn = deco(fn)</code>.</li>
      <li>JS has no decorator syntax yet (a TC39 proposal) - you wrap manually.</li>`,
  },
  "mas-context": {
    js: `try { ... } finally { cleanup() }`,
    py: `with resource() as r:\n    ...`,
    notes: `
      <li>JS has no resource <code class="inline">with</code> - you hand-roll <code class="inline">try/finally</code>.</li>
      <li>Python's <code class="inline">with</code> is declarative setup/teardown (think <i>defer</i>).</li>`,
  },
  "mas-dunder": {
    js: `// no operator overloading\na.add(b); a.toString()`,
    py: `a + b        # __add__\nstr(a)       # __repr__ / __str__`,
    notes: `
      <li>JS can't overload <code class="inline">+</code>; Python maps operators to dunder methods.</li>
      <li><code class="inline">__repr__</code> is like a developer-facing <code class="inline">toString()</code>.</li>`,
  },
  "mas-functools": {
    js: `arr.reduce((a, n) => a * n, 1)`,
    py: `reduce(lambda a, n: a * n, arr, 1)`,
    notes: `
      <li><code class="inline">Array.reduce</code> is built-in; Python's <code class="inline">reduce</code> lives in <code class="inline">functools</code>.</li>
      <li><code class="inline">lru_cache</code> ≈ a memoize helper; <code class="inline">itertools</code> ≈ lodash-style iteration utilities.</li>`,
  },
};

/* ============================================================
   Check-your-understanding quizzes, keyed by lesson id.
   { q, options:[...], answer: index, explain }
   ============================================================ */
export const QUIZZES = {
  welcome: { q: "Which function shows output on the screen?", options: ["echo()", "print()", "show()", "log()"], answer: 1, explain: "print() writes text to the screen - it's how your program talks to you." },
  print: { q: "What does <code class='inline'>print(\"a\", \"b\")</code> display?", options: ["ab", "a b", "a,b", "'a' 'b'"], answer: 1, explain: "print() puts a space between comma-separated values." },
  variables: { q: "After <code class='inline'>x = 5</code> then <code class='inline'>x = x + 2</code>, what is <code class='inline'>x</code>?", options: ["5", "7", "52", "an error"], answer: 1, explain: "The box 'x' is reassigned to 5 + 2 = 7." },
  datatypes: { q: "What is the type of <code class='inline'>3.14</code>?", options: ["int", "float", "str", "bool"], answer: 1, explain: "A number with a decimal point is a float." },
  strings: { q: "What does <code class='inline'>len(\"cat\")</code> return?", options: ["2", "3", "'cat'", "4"], answer: 1, explain: "len() counts the characters: c, a, t = 3." },
  numbers: { q: "What is <code class='inline'>7 // 2</code>?", options: ["3.5", "3", "4", "1"], answer: 1, explain: "// is floor division - it drops the remainder, giving 3." },
  booleans: { q: "What is <code class='inline'>5 > 3 and 2 > 4</code>?", options: ["True", "False", "an error", "None"], answer: 1, explain: "2 > 4 is False, and True and False is False." },
  lists: { q: "For <code class='inline'>nums = [10, 20, 30]</code>, what is <code class='inline'>nums[1]</code>?", options: ["10", "20", "30", "1"], answer: 1, explain: "Indexing starts at 0, so nums[1] is the second item: 20." },
  tuples_sets: { q: "What does <code class='inline'>set([1, 1, 2, 3, 3])</code> give?", options: ["[1, 2, 3]", "{1, 2, 3}", "{1, 1, 2, 3, 3}", "an error"], answer: 1, explain: "A set keeps only unique values, and uses curly braces." },
  dicts: { q: "How do you read the value for key <code class='inline'>'name'</code> in dict <code class='inline'>d</code>?", options: ["d.name", "d['name']", "d(name)", "d->name"], answer: 1, explain: "Dictionaries are accessed by key in square brackets: d['name']." },
  conditionals: { q: "In Python, \"else if\" is written as:", options: ["elseif", "elif", "else if", "elsif"], answer: 1, explain: "Python spells it elif." },
  loops: { q: "How many times does <code class='inline'>for i in range(3)</code> loop?", options: ["2", "3", "4", "forever"], answer: 1, explain: "range(3) yields 0, 1, 2 - three iterations." },
  functions: { q: "Which keyword sends a value back from a function?", options: ["send", "return", "give", "out"], answer: 1, explain: "return hands a value back to whoever called the function." },
  comprehensions: { q: "What is <code class='inline'>[n * 2 for n in [1, 2, 3]]</code>?", options: ["[1, 2, 3]", "[2, 4, 6]", "[1, 4, 9]", "6"], answer: 1, explain: "Each item n is doubled, giving [2, 4, 6]." },
  errors: { q: "Which block handles an error in Python?", options: ["try", "except", "catch", "rescue"], answer: 1, explain: "Python uses except (after try). catch is JavaScript." },
  classes: { q: "Which method runs automatically when you create an object?", options: ["__start__", "__init__", "__main__", "create()"], answer: 1, explain: "__init__ sets up each new object's data." },
  project: { q: "What type does <code class='inline'>input()</code> always return?", options: ["int", "str", "float", "bool"], answer: 1, explain: "input() returns a string - convert with int() to do maths." },
  "adv-comprehensions": { q: "What is <code class='inline'>[n*2 for n in [1,2,3] if n>1]</code>?", options: ["[2, 4, 6]", "[4, 6]", "[2, 4]", "an error"], answer: 1, explain: "Only 2 and 3 pass n>1, doubled to 4 and 6." },
  "adv-functional": { q: "What does <code class='inline'>sorted([3,1,2], key=lambda x: -x)</code> give?", options: ["[1, 2, 3]", "[3, 2, 1]", "[3, 1, 2]", "an error"], answer: 1, explain: "Sorting by -x puts the largest value first." },
  "adv-args": { q: "Inside <code class='inline'>def f(*args)</code>, what type is <code class='inline'>args</code>?", options: ["list", "tuple", "dict", "set"], answer: 1, explain: "*args collects extra positional arguments into a tuple." },
  "adv-generators": { q: "Which keyword turns a function into a generator?", options: ["return", "yield", "gen", "emit"], answer: 1, explain: "yield produces a value and pauses the function in place." },
  "adv-exceptions": { q: "Which clause runs whether or not an exception was raised?", options: ["else", "except", "finally", "try"], answer: 2, explain: "finally always runs - it's the place for cleanup." },
  "mas-closures": { q: "What does <code class='inline'>nonlocal</code> do?", options: ["declares a global", "rebinds an enclosing variable", "imports a module", "nothing"], answer: 1, explain: "nonlocal lets an inner function reassign a variable from the enclosing function." },
  "mas-decorators": { q: "<code class='inline'>@deco</code> above <code class='inline'>def f</code> is the same as:", options: ["f = deco", "f = deco(f)", "deco = f", "f()"], answer: 1, explain: "A decorator replaces f with deco(f)." },
  "mas-context": { q: "Which method runs when a <code class='inline'>with</code> block exits?", options: ["__enter__", "__exit__", "__del__", "close"], answer: 1, explain: "__exit__ runs on the way out - even if the block raised." },
  "mas-dunder": { q: "Which dunder method enables <code class='inline'>a + b</code>?", options: ["__plus__", "__add__", "__sum__", "__concat__"], answer: 1, explain: "Python calls __add__ for the + operator." },
  "mas-functools": { q: "What does <code class='inline'>@lru_cache</code> do to a function?", options: ["logs its calls", "caches its results", "limits recursion", "sorts its output"], answer: 1, explain: "lru_cache remembers results so repeat calls with the same arguments are instant." },
};

/* ============================================================
   Worked solutions for each lesson's task, keyed by lesson id.
   ============================================================ */
export const SOLUTIONS = {
  welcome: `name = "Ada"\nprint(name)`,
  print: `name = "Ada"\nfav = 7\nprint(name)\nprint(fav)\nprint(fav * 2)`,
  variables: `city = "Paris"\ncountry = "France"\nprint(city, "is in", country)`,
  datatypes: `print(type(7))       # int\nprint(type(3.14))    # float\nprint(type("hi"))    # str\nprint(type(True))    # bool`,
  strings: `name = "Ada Lovelace"\nprint(name.upper())\nprint(len(name))`,
  numbers: `pens = 13\nprice = 7\ncost = pens * price\nprint("Cost:", cost)\nprint("Change:", 100 - cost)`,
  booleans: `temp = 25\nprint(temp >= 20 and temp <= 30)`,
  lists: `nums = [4, 8, 15, 16]\nprint(nums[0])\nprint(nums[-1])\nnums.append(23)\nprint(nums)`,
  tuples_sets: `nums = [1, 2, 2, 3, 3, 3]\nprint(set(nums))`,
  dicts: `book = {"title": "Dune", "author": "Herbert", "year": 1965}\nfor key, value in book.items():\n    print(key, "->", value)`,
  conditionals: `age = 15\nif age < 13:\n    print("child")\nelif age < 20:\n    print("teen")\nelse:\n    print("adult")`,
  loops: `for i in range(1, 11):\n    print(7 * i)`,
  functions: `def to_celsius(f):\n    return (f - 32) * 5 / 9\n\nprint(to_celsius(212))\nprint(to_celsius(98.6))`,
  comprehensions: `cubes = [n ** 3 for n in range(1, 11)]\nprint(cubes)`,
  errors: `try:\n    print(int("abc"))\nexcept ValueError:\n    print("That wasn't a valid number.")`,
  classes: `class Circle:\n    def __init__(self, radius):\n        self.radius = radius\n\n    def area(self):\n        return 3.14159 * self.radius * self.radius\n\nc = Circle(5)\nprint(c.area())`,
  project: `import random\n\ndef guessing_game():\n    secret = random.randint(1, 100)   # harder: 1 to 100\n    tries = 0\n    limit = 7                          # you can lose now\n    print("Guess my number between 1 and 100. You have 7 tries.")\n\n    while tries < limit:\n        try:\n            guess = int(input("Your guess: "))\n        except ValueError:\n            print("Please type a whole number.")\n            continue\n        tries += 1\n        if guess < secret:\n            print("Too low.")\n        elif guess > secret:\n            print("Too high.")\n        else:\n            print(f"Correct in {tries} tries!")\n            return\n    print(f"Out of tries! It was {secret}.")\n\nguessing_game()`,
  "adv-comprehensions": `words = ["hi", "hey", "hello"]\nlengths = {w: len(w) for w in words}\nprint(lengths)`,
  "adv-functional": `people = [("Ada", 36), ("Bo", 19), ("Cy", 28)]\nby_age = sorted(people, key=lambda p: p[1])\nprint(by_age)`,
  "adv-args": `def greet(*names):\n    for n in names:\n        print("Hello,", n)\n\ngreet("Ada", "Bo", "Cy")`,
  "adv-generators": `def evens(limit):\n    n = 0\n    while n < limit:\n        yield n\n        n += 2\n\nprint(list(evens(10)))`,
  "adv-exceptions": `class WithdrawError(Exception):\n    pass\n\ndef withdraw(balance, amount):\n    if amount < 0:\n        raise ValueError("amount can't be negative")\n    if amount > balance:\n        raise WithdrawError("insufficient funds")\n    return balance - amount\n\nfor amount in [30, -5, 80]:\n    try:\n        left = withdraw(100, amount)\n    except ValueError as e:\n        print("bad input:", e)\n    except WithdrawError as e:\n        print("declined:", e)\n    else:\n        print("ok, left:", left)`,
  "mas-closures": `def make_multiplier(factor):\n    def mul(x):\n        return x * factor\n    return mul\n\ntimes3 = make_multiplier(3)\nprint(times3(10))`,
  "mas-decorators": `def announce(fn):\n    def wrapper(*args, **kwargs):\n        print("calling", fn.__name__)\n        return fn(*args, **kwargs)\n    return wrapper\n\n@announce\ndef add(a, b):\n    return a + b\n\nprint(add(2, 3))`,
  "mas-context": `from contextlib import contextmanager\n\n@contextmanager\ndef loud():\n    print("START")\n    try:\n        yield\n    finally:\n        print("END")\n\nwith loud():\n    print("working")`,
  "mas-dunder": `class Vector:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n    def __mul__(self, k):\n        return Vector(self.x * k, self.y * k)\n    def __repr__(self):\n        return f"Vector({self.x}, {self.y})"\n\nprint(Vector(1, 2) * 3)`,
  "mas-functools": `from functools import reduce\n\nnums = [4, 9, 2, 7]\nbiggest = reduce(lambda a, b: a if a > b else b, nums)\nprint(biggest)`,
};
