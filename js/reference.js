/* ============================================================
   reference.js - "The Python Journey".

   A single connected storyline, ordered LOW → HIGH:
     the words  →  how Python thinks  →  power features
     →  shipping real software  →  the bigger picture.

   Every page is a stop on the path. Each links back to where you
   came from and forward to where it leads (see the .ref-path footer),
   and the built-in Prev/Next buttons walk the journey in order.
   For features we say: WHAT it is, its characteristics, WHEN and WHY
   you reach for it - because an idea you can place in a story sticks,
   and a definition on its own does not.

   Read-only pages: { id, section, nav, title, sub, body(HTML) }.
   ids are kept stable so inbound links never break.
   ============================================================ */

export const REFERENCE = [
  /* ========================================================
     STOP 1 - THE WORDS (start here)
     ======================================================== */
  {
    id: "ref-glossary-basics",
    section: "1 · The Words",
    nav: "Basic terms (start here)",
    title: "Basic terms - start here",
    sub: "Stop one on the journey: the plain-English words every lesson uses.",
    body: `
      <p><span class="facet">Start</span>Welcome to <b>the Python journey</b> - a path that begins with these first words, climbs through the language's power features, and ends with you shipping real software. You don't need to memorize anything here. Read it like a short story: each group builds on the one before, so the words connect instead of floating loose. Come back whenever a term in a lesson trips you up.</p>

      <h3>Writing code, and making it run</h3>
      <p>Everything starts the same way: you write instructions, you run them, and the computer shows you what happened. These first words are about that loop.</p>
      <dl class="gloss">
        <dt>Program / code / script</dt><dd>The instructions you write for a computer to carry out, step by step. A program can be one line or thousands; a single file of it is a <b>script</b>. Every lesson here holds a small script called <code class="inline">main.py</code> - that's the program, and the computer does exactly what it says, top to bottom, nothing more.</dd>
        <dt>Statement</dt><dd>One complete instruction - usually one line. <code class="inline">print("hi")</code> is a statement; so is <code class="inline">age = 25</code>. A program is just a list of statements run one after another, which is exactly what you watch happen in the execution trace.</dd>
        <dt>Expression</dt><dd>A piece of code that works out to a single value. <code class="inline">2 + 3</code> is an expression - Python calculates it down to <code class="inline">5</code>. Anywhere a value can go, an expression can go, because it <i>produces</i> one.</dd>
        <dt>Syntax</dt><dd>The grammar of the language: where quotes, colons, and brackets must go. Break a rule and Python stops with a <i>syntax error</i> and points near the spot. It feels fussy at first and becomes second nature fast.</dd>
        <dt>Run / execute</dt><dd>To make the computer actually carry out your code. Code does nothing on its own - it just sits there until you <b>run</b> it by clicking <b>▶ Run</b>. Only then does anything happen.</dd>
        <dt>Output</dt><dd>Whatever the program shows you as it runs - here, the text that appears in the dark console box under the editor. Most of your early output comes from <code class="inline">print()</code>.</dd>
        <dt>Comment</dt><dd>A note written for humans that the computer skips completely. Everything after a <code class="inline">#</code> on a line is a comment - use it to explain <i>why</i> code does something, or to switch a line off temporarily.</dd>
      </dl>

      <h3>The data your program works with</h3>
      <p>Programs exist to juggle information. Before you can store or change anything, it helps to know what the pieces of data are called.</p>
      <dl class="gloss">
        <dt>Value</dt><dd>A single piece of information your program handles - the number <code class="inline">7</code>, the text <code class="inline">"cat"</code>, the answer <code class="inline">True</code>. Everything a program moves around is, underneath, a value.</dd>
        <dt>Data type</dt><dd>What <i>kind</i> a value is. <code class="inline">7</code> is a whole number, <code class="inline">3.14</code> a decimal, <code class="inline">"cat"</code> text, <code class="inline">True</code> a yes/no. The type decides what you can do: you can multiply numbers, while "multiplying" text repeats it. Check any value with <code class="inline">type(x)</code>.</dd>
        <dt>String</dt><dd>Text, written inside quotes: <code class="inline">"hello"</code> or <code class="inline">'hi'</code> (either quote works). The name is old programmer-speak for "a string of characters". You join strings with <code class="inline">+</code>, measure them with <code class="inline">len()</code>, and drop values inside with an f-string: <code class="inline">f"Hi {name}"</code>. → practice in <a href="#strings">Strings</a>.</dd>
        <dt>Integer (int)</dt><dd>A whole number, no decimal point: <code class="inline">0</code>, <code class="inline">42</code>, <code class="inline">-7</code>. Python integers can be as large as you like - they never overflow.</dd>
        <dt>Float</dt><dd>A number <i>with</i> a decimal point: <code class="inline">3.14</code>, <code class="inline">0.5</code>, <code class="inline">-2.0</code>. Floats and ints mix freely in maths, and dividing with <code class="inline">/</code> always gives a float.</dd>
        <dt>Boolean (bool)</dt><dd>A value that is either <code class="inline">True</code> or <code class="inline">False</code> - capital first letter, and that matters. Booleans answer yes/no questions and drive every <code class="inline">if</code> and <code class="inline">while</code> decision your program makes.</dd>
      </dl>

      <h3>Giving your data names</h3>
      <p>Raw values are far more useful once you can label them and keep them around. That's what variables are for.</p>
      <dl class="gloss">
        <dt>Variable</dt><dd>A name you attach to a value so you can reuse it by name instead of repeating it. <code class="inline">age = 25</code> makes a variable called <code class="inline">age</code> holding <code class="inline">25</code>; afterwards, writing <code class="inline">age</code> means <code class="inline">25</code>. The memory boxes in the trace <i>are</i> your variables - watch a value land in its box. → <a href="#variables">Variables</a>.</dd>
        <dt>Assign (=)</dt><dd>Putting a value into a variable, with a single <code class="inline">=</code>. Read <code class="inline">x = 5</code> as "let x be 5", not as a maths equation. A classic early mix-up: one <code class="inline">=</code> <i>stores</i> a value; two <code class="inline">==</code> <i>asks</i> whether things are equal.</dd>
        <dt>Operator</dt><dd>A symbol that performs an action on values. <code class="inline">+</code> adds (or joins text), <code class="inline">-</code> subtracts, <code class="inline">*</code> multiplies, <code class="inline">/</code> divides; <code class="inline">==</code> tests equality and <code class="inline">&gt;</code>, <code class="inline">&lt;</code> compare sizes. Operators turn values into new values.</dd>
        <dt>Case-sensitive</dt><dd>Python treats capitals and lowercase as different. <code class="inline">age</code>, <code class="inline">Age</code>, and <code class="inline">AGE</code> are three separate names, and <code class="inline">Print</code> is not <code class="inline">print</code>. A stray capital is a very common first bug.</dd>
      </dl>

      <h3>Making the program <i>do</i> things: functions</h3>
      <p>So far the data sits still. Functions are the verbs - the reusable actions that actually do something with it.</p>
      <dl class="gloss">
        <dt>Function</dt><dd>A named, reusable block of code that does a job. Python ships with many: <code class="inline">print()</code> shows output, <code class="inline">len()</code> measures length, <code class="inline">int()</code> converts to a whole number. Later you'll write your own with <code class="inline">def</code>. → <a href="#functions">Functions</a>.</dd>
        <dt>Call</dt><dd>To actually use a function - write its name followed by parentheses. <code class="inline">print()</code> is a call; <code class="inline">print("hi")</code> is a call that also passes something in. No parentheses means no call - the function just sits there unused.</dd>
        <dt>Argument</dt><dd>A value you hand a function inside its parentheses, so it has something to work with. In <code class="inline">print("hi")</code> the argument is <code class="inline">"hi"</code>; in <code class="inline">len(name)</code> it's <code class="inline">name</code>. A function can take several, separated by commas.</dd>
        <dt>Return</dt><dd>The value a function hands back when it finishes, so you can use the result. <code class="inline">len("cat")</code> returns <code class="inline">3</code>, which you can store or print. Not every function returns something useful - <code class="inline">print()</code> does its job (showing text) but hands nothing back.</dd>
      </dl>

      <h3>Holding many things at once: collections</h3>
      <p>One value at a time only gets you so far. Collections group many values together under a single name.</p>
      <dl class="gloss">
        <dt>List</dt><dd>An ordered collection of values in square brackets: <code class="inline">[10, 20, 30]</code>. Each value inside is an <b>item</b>. Lists hold anything, keep their order, and grow or shrink as needed - the workhorse collection. → <a href="#lists">Lists</a>.</dd>
        <dt>Index</dt><dd>A value's position in a list, counting <b>from 0</b>, not 1. For <code class="inline">nums = [10, 20, 30]</code>, <code class="inline">nums[0]</code> is <code class="inline">10</code> and <code class="inline">nums[1]</code> is <code class="inline">20</code>. Counting from zero surprises every beginner, then becomes natural.</dd>
        <dt>Dictionary (dict)</dt><dd>A collection of <i>key → value</i> pairs in curly braces: <code class="inline">{"name": "Ada", "age": 36}</code>. Instead of looking things up by position like a list, you look them up by a meaningful key: <code class="inline">person["name"]</code> gives <code class="inline">"Ada"</code>. Like a real dictionary - a word (key) gives its definition (value). → <a href="#dicts">Dictionaries</a>.</dd>
      </dl>

      <h3>Choosing and repeating</h3>
      <p>A program that always does the same thing isn't very smart. Conditions let it choose; loops let it repeat. Both lean on indentation to mark what belongs together.</p>
      <dl class="gloss">
        <dt>Condition</dt><dd>A yes/no (boolean) test that decides what happens next. <code class="inline">if age > 18:</code> runs the block beneath it only when the test is <code class="inline">True</code>. Conditions are how a program makes choices. → <a href="#conditionals">if / elif / else</a>.</dd>
        <dt>Loop</dt><dd>Code that repeats. A <code class="inline">for</code> loop runs once for each item in a collection; a <code class="inline">while</code> loop keeps going while a condition stays <code class="inline">True</code>. Each single pass is an <i>iteration</i>. Loops let you handle many things without copy-pasting. → <a href="#loops">Loops</a>.</dd>
        <dt>Indentation</dt><dd>The blank space at the start of a line. In most languages it's just for looks; in Python it's part of the grammar - lines indented the same amount belong together as a group. The standard is four spaces, and getting it wrong changes what your code means.</dd>
        <dt>Block</dt><dd>A group of lines that belong together because they share the same indentation - for example, all the lines that run inside a loop or an <code class="inline">if</code>. A colon <code class="inline">:</code> at the end of a line opens a block; the indented lines below it are the block.</dd>
      </dl>

      <h3>When things go wrong - and reaching for more</h3>
      <p>Two last essentials: making sense of the error messages you'll inevitably see, and knowing you don't have to build everything yourself.</p>
      <dl class="gloss">
        <dt>Error / exception</dt><dd>What Python reports when it can't do what you asked - a misspelled name, dividing by zero, text where a number was expected. The report is a <b>traceback</b>. It looks alarming but it's a help: read its <i>last line first</i> - it names exactly what went wrong, and the line above tells you where. → <a href="#errors">Errors</a>.</dd>
        <dt>Module / library</dt><dd>Ready-made code written by others that you pull into your program instead of writing it yourself. You bring one in with <code class="inline">import</code> - e.g. <code class="inline">import random</code> for random numbers. Python ships with a huge standard library ("batteries included"), and millions more packages are one <code class="inline">pip install</code> away.</dd>
      </dl>

      <div class="callout tip"><span class="callout-ico"></span><div>That's the whole vocabulary of the beginner lessons, in the order ideas actually build. Ready? Open <a href="#welcome">Lesson 1</a> and press Run - and keep this page a click away.</div></div>
      <div class="ref-path"><b>You are here:</b> The Words &nbsp;·&nbsp; <b>Next →</b> <a href="#ref-glossary-lang">Core Python terms</a></div>`
  },
  {
    id: "ref-glossary-lang",
    section: "1 · The Words",
    nav: "Core terms",
    title: "Core Python terms",
    sub: "The vocabulary that shows up in docs, errors, and code review.",
    body: `
      <p>Once the basics click, these are the next words you'll meet. Several link forward to a full stop on the journey where you can see them in action.</p>
      <dl class="gloss">
        <dt>Pythonic</dt><dd>Code that uses Python's own idioms rather than translating another language line-for-line. A compliment in review - and the whole point of the <a href="#ref-comprehensions">Power Features</a> ahead.</dd>
        <dt>PEP</dt><dd><i>Python Enhancement Proposal</i> - a numbered design doc. <b>PEP 8</b> is the style guide; <b>PEP 20</b> ("The Zen of Python", <code class="inline">import this</code>) is the philosophy.</dd>
        <dt>Dunder / magic method</dt><dd>A method with <i>double underscores</i> like <code class="inline">__init__</code>, <code class="inline">__len__</code>. Python calls them when you use <code class="inline">len(x)</code>, <code class="inline">x + y</code>, <code class="inline">print(x)</code>. → the idea of an <a href="#ref-objects">object</a>.</dd>
        <dt>Iterable vs iterator</dt><dd>An <b>iterable</b> can be looped over; an <b>iterator</b> produces items one at a time and remembers its place. → the full story in <a href="#ref-iteration">Iteration</a>.</dd>
        <dt>Generator</dt><dd>A function using <code class="inline">yield</code> that produces values lazily. → <a href="#ref-comprehensions">Comprehensions &amp; generators</a>.</dd>
        <dt>Mutable vs immutable</dt><dd>Mutable objects can change in place (<code class="inline">list</code>, <code class="inline">dict</code>); immutable ones can't (<code class="inline">int</code>, <code class="inline">str</code>, <code class="inline">tuple</code>). → why it matters in <a href="#ref-objects">How Python Thinks</a>.</dd>
        <dt>Truthy / falsy</dt><dd>Values usable directly in <code class="inline">if</code>. Falsy: <code class="inline">0</code>, <code class="inline">""</code>, <code class="inline">[]</code>, <code class="inline">{}</code>, <code class="inline">None</code>, <code class="inline">False</code>. Everything else is truthy.</dd>
        <dt>Duck typing</dt><dd>Python cares that an object <i>has</i> the method you call, not what class it is. "If it quacks like a duck…"</dd>
        <dt>Slicing</dt><dd><code class="inline">seq[start:stop:step]</code>. <code class="inline">s[::-1]</code> reverses; <code class="inline">s[1:]</code> drops the first item.</dd>
        <dt>f-string</dt><dd>A string prefixed <code class="inline">f</code> that embeds expressions: <code class="inline">f"{name} is {age}"</code>. The modern way to format.</dd>
        <dt>LEGB scope</dt><dd>Name lookup order: <b>L</b>ocal → <b>E</b>nclosing → <b>G</b>lobal → <b>B</b>uilt-in. Explains <code class="inline">global</code>/<code class="inline">nonlocal</code>.</dd>
        <dt><code class="inline">if __name__ == "__main__"</code></dt><dd>True only when a file is run directly, not imported - the standard entry-point guard.</dd>
        <dt>Traceback</dt><dd>The error report Python prints. <b>Read it bottom-up</b>: the last line is the exception.</dd>
      </dl>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-glossary-basics">Basic terms</a> &nbsp;·&nbsp; <b>Next →</b> <a href="#ref-objects">How Python Thinks: objects</a></div>`
  },

  /* ========================================================
     STOP 2 - HOW PYTHON THINKS (the mental model everything builds on)
     ======================================================== */
  {
    id: "ref-objects",
    section: "2 · How Python Thinks",
    nav: "Everything is an object",
    title: "Everything is an object",
    sub: "The one mental model that makes the rest of Python make sense.",
    body: `
      <p><span class="facet">What</span>In Python, every value - a number, a string, a list, even a function - is an <b>object</b>: a thing with a type and an identity. A <b>variable is just a name tied to an object</b>, not a box that contains it. Assignment makes a name point at an object.</p>
      <pre>a = [1, 2, 3]
b = a            # b points at the SAME list, not a copy
b.append(4)
print(a)         # [1, 2, 3, 4]  -- a changed too!</pre>
      <p><span class="facet when">When it bites</span>Two names can share one <b>mutable</b> object, so changing it through one name is visible through the other. <b>Immutable</b> objects (<code class="inline">int</code>, <code class="inline">str</code>, <code class="inline">tuple</code>) sidestep this - "changing" one really makes a new object.</p>
      <ul>
        <li><b>Identity vs equality:</b> <code class="inline">is</code> asks "the same object?"; <code class="inline">==</code> asks "the same value?". Use <code class="inline">==</code> for values, <code class="inline">is</code> only for <code class="inline">None</code>.</li>
        <li><b>Copy on purpose:</b> <code class="inline">b = a[:]</code> or <code class="inline">list(a)</code> makes a real copy.</li>
        <li>This is why a mutable default argument (<code class="inline">def f(x=[])</code>) is a trap - the same list is reused every call.</li>
      </ul>
      <p><span class="facet why">Why it matters</span>Objects, types, and <i>dunder</i> methods are the foundation the whole language stands on - classes (<a href="#classes">lesson</a>), operator overloading (<a href="#mas-dunder">lesson</a>), and iteration all flow from it.</p>
      <div class="callout real"><span class="callout-ico"></span><div><b>In the real world:</b> the shared-reference trap is a genuine production bug - a mutable default argument or a shared config dict quietly accumulates state across web requests in Flask and Django apps. Knowing the difference between pointing at an object and copying it is what prevents it.</div></div>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-glossary-lang">Core terms</a> &nbsp;·&nbsp; <b>Next →</b> <a href="#ref-iteration">Iteration - the engine</a></div>`
  },
  {
    id: "ref-iteration",
    section: "2 · How Python Thinks",
    nav: "Iteration - the engine",
    title: "Iteration - the engine of the language",
    sub: "One protocol powers for-loops, comprehensions, generators, and more.",
    body: `
      <p><span class="facet">What</span>A huge amount of Python runs on one idea: things you can step through one item at a time. A <code class="inline">for</code> loop doesn't care whether it's walking a list, a string, a dict, a file, or an endless stream - it uses the same <b>iteration protocol</b> for all of them.</p>
      <pre>for ch in "hi":        print(ch)     # strings are iterable
for k in {"a": 1}:     print(k)      # dicts yield their keys
for n in range(3):     print(n)      # range is lazy, not a list

it = iter([10, 20])    # an iterator remembers its place
print(next(it))        # 10
print(next(it))        # 20</pre>
      <ul>
        <li><b>Iterable</b> = anything you can loop over. <b>Iterator</b> = the thing that hands out the next item and tracks position.</li>
        <li>Many built-ins are <b>lazy</b> - <code class="inline">range</code>, <code class="inline">map</code>, <code class="inline">zip</code>, <code class="inline">enumerate</code> compute items only as asked, so they're cheap on memory.</li>
      </ul>
      <p><span class="facet when">When &amp; why</span>Understanding this is the key that unlocks the next section: <b>comprehensions</b> are iteration condensed into an expression, and <b>generators</b> are how you build your own lazy iterables. Everything downstream is a variation on this one theme.</p>
      <div class="callout real"><span class="callout-ico"></span><div><b>In the real world:</b> streaming a multi-gigabyte log or CSV one line at a time (<code class="inline">for row in csv.reader(f)</code>), paging through a database cursor, and feeding batches to a machine-learning model all lean on iteration - so the entire dataset never has to sit in memory at once.</div></div>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-objects">Objects</a> &nbsp;·&nbsp; <b>Next →</b> <a href="#ref-comprehensions">Comprehensions &amp; generators</a></div>`
  },

  /* ========================================================
     STOP 3 - POWER FEATURES (what makes code Pythonic)
     ======================================================== */
  {
    id: "ref-comprehensions",
    section: "3 · Power Features",
    nav: "Comprehensions & generators",
    title: "Comprehensions & generators",
    sub: "Iteration, condensed - the single most Pythonic habit.",
    body: `
      <p><span class="facet">What</span>A <b>comprehension</b> builds a list, set, or dict in one expression - the <a href="#ref-iteration">iteration</a> you just met, folded into a single readable line.</p>
      <pre>squares = [n*n for n in range(5)]              # [0, 1, 4, 9, 16]
evens   = [n for n in range(10) if n % 2 == 0]
lengths = {w: len(w) for w in ["hi", "there"]}  # dict
unique  = {c for c in "banana"}                 # set</pre>
      <p><span class="facet">What</span>A <b>generator</b> looks the same with <code class="inline">()</code> or a <code class="inline">yield</code> function, but is lazy - it hands back one value at a time instead of building the whole list.</p>
      <pre>total = sum(n*n for n in range(1_000_000))   # no giant list in memory

def count_up(n):
    i = 0
    while i < n:
        yield i        # produce a value, then pause here
        i += 1</pre>
      <ul>
        <li><b>Characteristics:</b> comprehensions are eager (build now); generators are lazy (produce on demand) and single-use.</li>
      </ul>
      <p><span class="facet when">When</span>Reach for a comprehension to <i>transform or filter</i> a collection; reach for a generator when the data is huge, infinite, or streamed. <span class="facet why">Why</span>Both replace loop-and-append boilerplate with one clear line - the hallmark of Pythonic code.</p>
      <div class="callout"><span class="callout-ico">⇄</span><div><b>For JS devs:</b> a list comprehension is <code class="inline">.map()</code> + <code class="inline">.filter()</code> fused; a generator is a lazy iterator / <code class="inline">function*</code>.</div></div>
      <div class="callout real"><span class="callout-ico"></span><div><b>In the real world:</b> nearly every data pipeline and web view uses them - cleaning rows (<code class="inline">[clean(r) for r in rows if r.valid]</code>), building a lookup dict from a query, and shaping database results into the JSON an API returns. A generator is what lets you <code class="inline">sum()</code> a billion numbers without building the list.</div></div>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-iteration">Iteration</a> &nbsp;·&nbsp; <b>Next →</b> <a href="#ref-args-lambda">Flexible arguments &amp; lambdas</a> &nbsp;·&nbsp; <b>Practice:</b> <a href="#adv-generators">Generators lesson</a></div>`
  },
  {
    id: "ref-args-lambda",
    section: "3 · Power Features",
    nav: "*args, **kwargs & lambdas",
    title: "Flexible arguments & lambdas",
    sub: "Functions that bend to fit, and tiny functions you pass around.",
    body: `
      <p><span class="facet">What</span><code class="inline">*args</code> collects extra positional arguments into a tuple; <code class="inline">**kwargs</code> collects extra keyword arguments into a dict. The same <code class="inline">*</code>/<code class="inline">**</code> <i>unpacks</i> a sequence or dict back into arguments.</p>
      <pre>def log(level, *args, **kwargs):
    print(level, args, kwargs)

log("INFO", "started", 1, user="ada")
# INFO ('started', 1) {'user': 'ada'}

nums = [3, 1, 2]
print(*nums)                 # same as print(3, 1, 2)</pre>
      <p><span class="facet">What</span>A <code class="inline">lambda</code> is a one-expression anonymous function - perfect as a <code class="inline">key=</code>.</p>
      <pre>people.sort(key=lambda p: p.age)</pre>
      <p><span class="facet when">When</span>Use <code class="inline">*args</code>/<code class="inline">**kwargs</code> for wrappers and flexible APIs (you'll see them again in <a href="#ref-decorators">decorators</a>); use a lambda for a throwaway key or callback. <span class="facet why">Why</span>They let one function serve many shapes of call without overloads.</p>
      <div class="callout warn"><span class="callout-ico"></span><div>Never use a mutable default like <code class="inline">def f(items=[])</code> - see <a href="#ref-objects">why</a>. Use <code class="inline">items=None</code> and set it inside.</div></div>
      <div class="callout real"><span class="callout-ico"></span><div><b>In the real world:</b> <code class="inline">sorted(data, key=lambda x: x.date)</code> orders anything by any field; <code class="inline">*args, **kwargs</code> is how every decorator, logging wrapper, and framework hook forwards a call it doesn't own; and <code class="inline">df.apply(lambda row: ...)</code> drives transforms across a whole pandas table.</div></div>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-comprehensions">Comprehensions</a> &nbsp;·&nbsp; <b>Next →</b> <a href="#ref-decorators">Decorators</a> &nbsp;·&nbsp; <b>Practice:</b> <a href="#adv-args">*args lesson</a></div>`
  },
  {
    id: "ref-decorators",
    section: "3 · Power Features",
    nav: "Decorators",
    title: "Decorators",
    sub: "Wrap a function to add behavior - without touching its body.",
    body: `
      <p><span class="facet">What</span>A <b>decorator</b> is a function that takes a function and returns a new one. It builds directly on <a href="#ref-args-lambda">*args/**kwargs</a> and on functions-as-values.</p>
      <pre>from functools import wraps

def timed(fn):
    @wraps(fn)                 # keep fn's name & docstring
    def wrapper(*args, **kwargs):
        import time
        start = time.perf_counter()
        result = fn(*args, **kwargs)
        print(fn.__name__, "took", time.perf_counter() - start)
        return result
    return wrapper

@timed
def work(): ...</pre>
      <p><code class="inline">@timed</code> is exactly <code class="inline">work = timed(work)</code>.</p>
      <ul>
        <li><b>You already use them:</b> <code class="inline">@property</code>, <code class="inline">@staticmethod</code>, <code class="inline">@lru_cache</code>, and web routes like <code class="inline">@app.get("/")</code>.</li>
      </ul>
      <p><span class="facet when">When</span>When many functions need the <i>same</i> wrapper - timing, caching, auth checks, logging, retries. <span class="facet why">Why</span>They move cross-cutting concerns out of each function and into one reusable place.</p>
      <div class="callout"><span class="callout-ico"></span><div>Always wrap with <code class="inline">@wraps(fn)</code>, or the function loses its name and docstring and tooling breaks.</div></div>
      <div class="callout real"><span class="callout-ico"></span><div><b>In the real world:</b> you meet them the moment you touch a framework - <code class="inline">@app.get("/users")</code> on FastAPI and Flask routes, <code class="inline">@login_required</code> for auth, <code class="inline">@lru_cache</code> for caching, <code class="inline">@pytest.fixture</code> in tests, and <code class="inline">@retry</code> wrappers around flaky network calls.</div></div>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-args-lambda">Flexible arguments</a> &nbsp;·&nbsp; <b>Next →</b> <a href="#ref-context">Context managers</a> &nbsp;·&nbsp; <b>Practice:</b> <a href="#mas-decorators">Decorators lesson</a></div>`
  },
  {
    id: "ref-context",
    section: "3 · Power Features",
    nav: "Context managers (with)",
    title: "Context managers - the with statement",
    sub: "Guaranteed setup and cleanup, even when things go wrong.",
    body: `
      <p><span class="facet">What</span>A <code class="inline">with</code> block guarantees cleanup - the resource is released whether the block finishes normally or raises.</p>
      <pre>with open("data.txt") as f:      # file is closed automatically
    text = f.read()</pre>
      <p>Build your own the easy way with <code class="inline">contextlib</code>:</p>
      <pre>from contextlib import contextmanager

@contextmanager
def timer(label):
    import time
    start = time.perf_counter()
    try:
        yield                      # the "with" body runs here
    finally:
        print(label, time.perf_counter() - start)</pre>
      <p><span class="facet when">When</span>For anything you <i>open, lock, or acquire</i>: files, database transactions, network sessions, locks, temp directories. <span class="facet why">Why</span>It's <code class="inline">try/finally</code> made declarative and impossible to forget - the cleanup lives with the setup.</p>
      <div class="callout real"><span class="callout-ico"></span><div><b>In the real world:</b> every file read (<code class="inline">with open(...)</code>), database transaction (<code class="inline">with conn.begin()</code>), network session, threading lock, and temp directory is wrapped in one - so the handle is released and the transaction committed or rolled back even if the code inside raises.</div></div>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-decorators">Decorators</a> &nbsp;·&nbsp; <b>Next →</b> <a href="#ref-dataclasses">Dataclasses &amp; records</a> &nbsp;·&nbsp; <b>Practice:</b> <a href="#mas-context">Context managers lesson</a></div>`
  },
  {
    id: "ref-dataclasses",
    section: "3 · Power Features",
    nav: "Dataclasses & records",
    title: "Dataclasses & lightweight records",
    sub: "Structured data without the boilerplate.",
    body: `
      <p><span class="facet">What</span>A <code class="inline">@dataclass</code> generates <code class="inline">__init__</code>, <code class="inline">__repr__</code>, and <code class="inline">__eq__</code> from typed fields - so a class that just holds data is three lines, not thirty.</p>
      <pre>from dataclasses import dataclass, field

@dataclass
class User:
    name: str
    age: int = 0
    roles: list = field(default_factory=list)   # safe mutable default

u = User("Ada", 36)
print(u)                 # User(name='Ada', age=36, roles=[])</pre>
      <ul>
        <li><b>Characteristics:</b> value-equality for free; add <code class="inline">frozen=True</code> for an immutable, hashable record.</li>
        <li><b>Relatives:</b> <code class="inline">NamedTuple</code> (immutable record), <code class="inline">TypedDict</code> (shape of a dict), and <b>Pydantic</b> models that <i>validate</i> data at runtime - the backbone of FastAPI.</li>
      </ul>
      <p><span class="facet when">When</span>Any time you'd reach for a struct, record, or plain "bag of fields". <span class="facet why">Why</span>Less boilerplate means fewer bugs, and the types double as documentation - which sets up <a href="#ref-typing">type hints</a>.</p>
      <div class="callout real"><span class="callout-ico"></span><div><b>In the real world:</b> config objects, API request/response shapes, and event records are dataclasses; their validating cousins - <b>Pydantic</b> models - define the request bodies of nearly every FastAPI service and turn incoming JSON into typed, checked objects.</div></div>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-context">Context managers</a> &nbsp;·&nbsp; <b>Next →</b> <a href="#ref-pattern">Pattern matching</a></div>`
  },
  {
    id: "ref-pattern",
    section: "3 · Power Features",
    nav: "Pattern matching (match/case)",
    title: "Pattern matching - match / case",
    sub: "Structural matching on the shape of your data (Python 3.10+).",
    body: `
      <p><span class="facet">What</span><code class="inline">match</code>/<code class="inline">case</code> inspects the <i>shape and structure</i> of a value, not just its equality - unpacking it as it matches. It pairs beautifully with the <a href="#ref-dataclasses">records</a> from the last stop.</p>
      <pre>def describe(point):
    match point:
        case (0, 0):
            return "origin"
        case (0, y):
            return f"on the y-axis at {y}"
        case (x, y):
            return f"at {x}, {y}"
        case _:
            return "not a point"

print(describe((0, 5)))   # on the y-axis at 5</pre>
      <ul>
        <li><b>Characteristics:</b> matches tuples, lists, dicts, and class patterns; binds names as it matches; <code class="inline">_</code> is the catch-all.</li>
      </ul>
      <p><span class="facet when">When</span>Handling data that comes in several distinct shapes - parsed commands, JSON variants, AST nodes, events. <span class="facet why">Why</span>It replaces long <code class="inline">if/elif</code> ladders with something flatter and safer. <span class="facet">Future</span>Added only in 3.10 and growing in use - worth knowing now.</p>
      <div class="callout real"><span class="callout-ico"></span><div><b>In the real world:</b> a queue consumer that handles several message or webhook shapes, a command parser, and a tool that walks a syntax tree (an AST) all use <code class="inline">match</code>/<code class="inline">case</code> to branch on the structure of the data instead of a long tangle of <code class="inline">if/elif</code>.</div></div>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-dataclasses">Dataclasses</a> &nbsp;·&nbsp; <b>Next →</b> <a href="#ref-typing">Type hints</a></div>`
  },
  {
    id: "ref-typing",
    section: "3 · Power Features",
    nav: "Type hints",
    title: "Type hints",
    sub: "Optional annotations that keep large codebases sane.",
    body: `
      <p><span class="facet">What</span>Type hints are optional annotations, <b>not enforced at runtime</b> - Python ignores them while running. Their payoff is tooling: editor autocomplete, and a checker like <code class="inline">mypy</code> that catches mismatches before you ship.</p>
      <pre>def greet(name: str, times: int = 1) -> str:
    return (f"Hi {name}! " * times).strip()

prices: dict[str, float] = {}
x: int | None = None          # either an int or None (3.10+ syntax)</pre>
      <ul>
        <li><b>Characteristics:</b> zero runtime cost; checked by a separate tool; most useful on <i>public function signatures</i>.</li>
      </ul>
      <p><span class="facet when">When</span>On any code more than one person (or one month) will touch. <span class="facet why">Why</span>They turn whole classes of "wrong type" bugs into red squiggles in your editor. <span class="facet">Future</span>Typed Python is increasingly the professional default - many teams now require it in CI.</p>
      <div class="callout"><span class="callout-ico">⇄</span><div><b>For JS devs:</b> this is Python's TypeScript - but hints layered on a dynamic language and checked by a tool, with no build step.</div></div>
      <div class="callout real"><span class="callout-ico"></span><div><b>In the real world:</b> large teams at Dropbox and Instagram added hints to tame millions of lines of code; FastAPI reads them to validate requests and auto-generate its API docs; and every day they power your editor's autocomplete and the <code class="inline">mypy</code> check running in CI.</div></div>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-pattern">Pattern matching</a> &nbsp;·&nbsp; <b>Next →</b> <a href="#ref-async">async / await</a></div>`
  },
  {
    id: "ref-async",
    section: "3 · Power Features",
    nav: "async / await",
    title: "async / await",
    sub: "Do many waits at once - concurrency for I/O-bound work.",
    body: `
      <p><span class="facet">What</span><code class="inline">async</code> lets one thread juggle many operations that spend their time <i>waiting</i> - network calls, disk, databases. While one waits, others run.</p>
      <pre>import asyncio

async def fetch(name):
    await asyncio.sleep(1)                 # pretend network call
    return f"done: {name}"

async def main():
    results = await asyncio.gather(fetch("a"), fetch("b"), fetch("c"))
    print(results)                         # ~1s total, not 3s

asyncio.run(main())</pre>
      <p><span class="facet when">When</span>I/O-bound workloads with lots of waiting: web servers, API clients, scrapers, chat. <span class="facet why">Why</span>It serves thousands of slow connections on one thread. <b>Not</b> for CPU-bound work - the <a href="#ref-glossary-eco">GIL</a> means use <code class="inline">multiprocessing</code> there.</p>
      <div class="callout"><span class="callout-ico">⇄</span><div><b>For JS devs:</b> nearly identical to Node - <code class="inline">await</code>, and <code class="inline">asyncio.gather</code> ≈ <code class="inline">Promise.all</code>. The difference: in Python async is opt-in.</div></div>
      <div class="callout real"><span class="callout-ico"></span><div><b>In the real world:</b> FastAPI and aiohttp web servers, Discord bots (<code class="inline">discord.py</code>), scrapers hitting hundreds of URLs at once, and async database drivers all use it to serve thousands of waiting connections on a single thread.</div></div>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-typing">Type hints</a> &nbsp;·&nbsp; <b>Next stop →</b> <a href="#ref-venv">Shipping Real Software</a></div>`
  },

  /* ========================================================
     STOP 4 - SHIPPING REAL SOFTWARE (production)
     ======================================================== */
  {
    id: "ref-venv",
    section: "4 · Shipping Real Software",
    nav: "Virtual environments",
    title: "Virtual environments",
    sub: "Where production begins: isolate every project's dependencies.",
    body: `
      <p><span class="facet">What</span>A <b>virtual environment</b> is a per-project folder with its own Python and packages, so Project A's <code class="inline">requests 2.0</code> never clashes with Project B's <code class="inline">requests 2.31</code>.</p>
      <pre>python -m venv .venv            # create it
source .venv/bin/activate      # macOS / Linux  (Windows: .venv\\Scripts\\activate)
# ...pip installs now land inside .venv only
deactivate</pre>
      <p><span class="facet when">When</span>Every project, from day one. <span class="facet why">Why</span>Without it, every install is global and projects silently break each other.</p>
      <div class="callout tip"><span class="callout-ico"></span><div>Modern tools - <b>uv</b>, Poetry, Hatch - manage the venv for you. <code class="inline">uv</code> is fast and increasingly the default, but it's a venv underneath.</div></div>
      <div class="callout"><span class="callout-ico">⇄</span><div><b>For JS devs:</b> the per-project isolation <code class="inline">node_modules</code> gives you automatically - just explicit. Add <code class="inline">.venv/</code> to <code class="inline">.gitignore</code>.</div></div>
      <div class="callout real"><span class="callout-ico"></span><div><b>In the real world:</b> every serious project and CI pipeline builds a fresh environment per project, so one app's <code class="inline">numpy 1.x</code> never breaks another's <code class="inline">numpy 2.x</code>; a Docker image does the very same isolation one layer up.</div></div>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-async">async</a> &nbsp;·&nbsp; <b>Next →</b> <a href="#ref-pip">pip &amp; dependencies</a></div>`
  },
  {
    id: "ref-pip",
    section: "4 · Shipping Real Software",
    nav: "pip & dependencies",
    title: "pip, PyPI & pinned dependencies",
    sub: "Install packages, and make installs reproducible.",
    body: `
      <p><span class="facet">What</span><code class="inline">pip</code> installs packages from <b>PyPI</b> (the Python Package Index) into the <a href="#ref-venv">active environment</a>. Your project records what it needs so anyone - including the server - can recreate it.</p>
      <pre>pip install requests
pip freeze > requirements.txt      # snapshot EXACT versions
pip install -r requirements.txt    # reinstall that exact set</pre>
      <p><span class="facet when">When</span>Applications should <b>pin exact versions</b>; libraries can use loose ranges. <span class="facet why">Why</span>So a deploy six months from now installs the same thing you tested.</p>
      <div class="callout warn"><span class="callout-ico"></span><div>The classic "works on my machine" bug is version drift. Commit your pinned requirements or lockfile and install from it everywhere.</div></div>
      <div class="callout"><span class="callout-ico">⇄</span><div><b>For JS devs:</b> pip ≈ npm, PyPI ≈ the npm registry, <code class="inline">requirements.txt</code> ≈ <code class="inline">package.json</code> deps; <code class="inline">uv</code>/Poetry add a real lockfile.</div></div>
      <div class="callout real"><span class="callout-ico"></span><div><b>In the real world:</b> <code class="inline">pip install requests numpy django</code> is how you pull in the ecosystem, and a committed <code class="inline">requirements.txt</code> (or a <code class="inline">uv</code>/Poetry lockfile) is what lets a teammate - or the deploy server six months later - rebuild the exact same set of versions you tested.</div></div>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-venv">Virtual environments</a> &nbsp;·&nbsp; <b>Next →</b> <a href="#ref-structure">Project layout</a></div>`
  },
  {
    id: "ref-structure",
    section: "4 · Shipping Real Software",
    nav: "Project layout & packaging",
    title: "Project layout & pyproject.toml",
    sub: "How a real project is organized and declared.",
    body: `
      <pre>myapp/
├── pyproject.toml        # metadata + dependencies + tool config
├── README.md
├── src/
│   └── myapp/
│       ├── __init__.py   # marks the folder as a package
│       └── main.py
└── tests/
    └── test_main.py</pre>
      <p><span class="facet">What</span><code class="inline">pyproject.toml</code> is the one modern config file - name, version, dependencies, and every tool's settings live here.</p>
      <pre>[project]
name = "myapp"
version = "0.1.0"
dependencies = ["requests>=2.31"]

[tool.ruff]
line-length = 100</pre>
      <p><span class="facet when">When</span>The moment a script grows past one file. <span class="facet why">Why</span>A predictable layout lets tools, imports, and teammates find everything. The <code class="inline">src/</code> layout prevents tests importing the wrong copy of your code.</p>
      <div class="callout"><span class="callout-ico">⇄</span><div><b>For JS devs:</b> <code class="inline">pyproject.toml</code> ≈ <code class="inline">package.json</code>; <code class="inline">__init__.py</code> makes a folder importable like a barrel/index.</div></div>
      <div class="callout real"><span class="callout-ico"></span><div><b>In the real world:</b> open any package on PyPI or GitHub - Django, Requests, FastAPI - and you'll find this same <code class="inline">pyproject.toml</code> + <code class="inline">src/</code> + <code class="inline">tests/</code> shape; it's what makes a project installable and keeps its imports predictable as it grows.</div></div>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-pip">pip</a> &nbsp;·&nbsp; <b>Next →</b> <a href="#ref-files">Files &amp; paths</a></div>`
  },
  {
    id: "ref-files",
    section: "4 · Shipping Real Software",
    nav: "Files & paths (pathlib)",
    title: "Files & paths with pathlib",
    sub: "Reading, writing, and navigating the filesystem the modern way.",
    body: `
      <p><span class="facet">What</span>Read and write files with <code class="inline">open()</code> inside a <a href="#ref-context"><code class="inline">with</code> block</a> (so they always close). Handle paths with <b><code class="inline">pathlib</code></b> - objects, not fragile strings.</p>
      <pre>from pathlib import Path

Path("notes.txt").write_text("hello\\nworld")
for line in Path("notes.txt").read_text().splitlines():
    print(line)

data_dir = Path("data")
for csv in data_dir.glob("*.csv"):     # every .csv in the folder
    print(csv.name)</pre>
      <ul>
        <li><b>Characteristics:</b> <code class="inline">/</code> joins paths (<code class="inline">Path("data") / "x.csv"</code>); <code class="inline">.exists()</code>, <code class="inline">.name</code>, <code class="inline">.suffix</code>, <code class="inline">.glob()</code> are built in and cross-platform.</li>
      </ul>
      <p><span class="facet when">When</span>Any time you touch the disk. <span class="facet why">Why</span><code class="inline">pathlib</code> replaces error-prone string joining and works the same on Windows, macOS, and Linux. For structured data, pair it with the <code class="inline">json</code> or <code class="inline">csv</code> modules.</p>
      <div class="callout real"><span class="callout-ico"></span><div><b>In the real world:</b> batch-renaming files, loading every CSV in a folder for a report, reading a config, or gathering a machine-learning training set are all <code class="inline">Path(...).glob(...)</code> loops - and the same code runs unchanged on Windows, macOS, and Linux.</div></div>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-structure">Project layout</a> &nbsp;·&nbsp; <b>Next →</b> <a href="#ref-testing">Testing with pytest</a></div>`
  },
  {
    id: "ref-testing",
    section: "4 · Shipping Real Software",
    nav: "Testing with pytest",
    title: "Testing with pytest",
    sub: "The de-facto test runner - plain functions, rich assertions.",
    body: `
      <p><span class="facet">What</span><b>pytest</b> finds <code class="inline">test_*.py</code> files, runs <code class="inline">test_*</code> functions, and uses plain <code class="inline">assert</code> - no ceremony.</p>
      <pre># tests/test_math.py
from myapp.calc import add

def test_add():
    assert add(2, 3) == 5

def test_add_negatives():
    assert add(-1, -1) == -2</pre>
      <pre>pytest              # run everything
pytest -k add       # only tests matching "add"
pytest --cov=myapp  # with coverage</pre>
      <p><span class="facet when">When</span>From the first function worth trusting. <span class="facet why">Why</span>Tests are what let you refactor, upgrade dependencies, and ship on a Friday without fear - they're the safety net under everything else in this section.</p>
      <div class="callout"><span class="callout-ico">⇄</span><div><b>For JS devs:</b> pytest ≈ Jest/Vitest; <code class="inline">@pytest.fixture</code> ≈ a smarter <code class="inline">beforeEach</code>; <code class="inline">parametrize</code> ≈ <code class="inline">test.each</code>.</div></div>
      <div class="callout real"><span class="callout-ico"></span><div><b>In the real world:</b> nearly every professional Python repo runs <code class="inline">pytest</code> in CI on each pull request; it's the safety net that lets a team upgrade dependencies, refactor, and ship on a Friday without breaking their users.</div></div>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-files">Files &amp; paths</a> &nbsp;·&nbsp; <b>Next →</b> <a href="#ref-quality">Linting &amp; formatting</a></div>`
  },
  {
    id: "ref-quality",
    section: "4 · Shipping Real Software",
    nav: "Linting & formatting",
    title: "Linting, formatting & type checking",
    sub: "Let tools enforce quality so reviews can focus on logic.",
    body: `
      <ul>
        <li><b>Ruff</b> - a blazing-fast linter <i>and</i> formatter; increasingly the one tool teams standardize on. <code class="inline">ruff check . --fix</code> · <code class="inline">ruff format .</code></li>
        <li><b>Black</b> - the original opinionated formatter. <code class="inline">black .</code></li>
        <li><b>mypy</b> / <b>pyright</b> - static type checkers that read your <a href="#ref-typing">hints</a>. <code class="inline">mypy src/</code></li>
      </ul>
      <p><span class="facet when">When</span>Wire them into a <b>pre-commit hook</b> and <b>CI</b> so style drift and type errors can't reach the main branch. <span class="facet why">Why</span>Automated quality means code reviews argue about design, never whitespace.</p>
      <div class="callout"><span class="callout-ico">⇄</span><div><b>For JS devs:</b> Ruff ≈ ESLint + Prettier in one fast binary; mypy ≈ <code class="inline">tsc --noEmit</code>. PEP 8 is the style these enforce.</div></div>
      <div class="callout real"><span class="callout-ico"></span><div><b>In the real world:</b> teams wire Ruff/Black and mypy into a pre-commit hook and GitHub Actions so unformatted or mistyped code can't reach <code class="inline">main</code> - which is why an open-source pull request gets auto-checked before a human even looks at it.</div></div>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-testing">Testing</a> &nbsp;·&nbsp; <b>Next →</b> <a href="#ref-logging">Logging</a></div>`
  },
  {
    id: "ref-logging",
    section: "4 · Shipping Real Software",
    nav: "Logging (not print)",
    title: "Logging, not print",
    sub: "Production needs levels, timestamps, and control - print has none.",
    body: `
      <p><span class="facet">What</span>In a running service you use the <code class="inline">logging</code> module instead of <code class="inline">print</code>: it adds <b>levels</b>, <b>timestamps</b>, and lets you route or silence output without editing code.</p>
      <pre>import logging
logging.basicConfig(level=logging.INFO,
    format="%(asctime)s %(levelname)s %(name)s: %(message)s")
log = logging.getLogger(__name__)

log.info("server started on :8000")
log.error("payment failed", exc_info=True)   # include the traceback</pre>
      <p>Levels, quietest to loudest: <code class="inline">DEBUG · INFO · WARNING · ERROR · CRITICAL</code>. Set the threshold once; everything below it is dropped.</p>
      <p><span class="facet when">When</span>Any code that runs unattended. <span class="facet why">Why</span>When something breaks at 3am, logs are the only story you get.</p>
      <div class="callout warn"><span class="callout-ico"></span><div>Never log secrets or personal data - logs are shipped elsewhere and kept a long time.</div></div>
      <div class="callout real"><span class="callout-ico"></span><div><b>In the real world:</b> every running backend logs through this module and then ships the lines to Datadog, CloudWatch, or an ELK stack - when a service misbehaves at 3am, those logs are the only record of what actually happened.</div></div>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-quality">Linting</a> &nbsp;·&nbsp; <b>Next →</b> <a href="#ref-config">Config &amp; secrets</a></div>`
  },
  {
    id: "ref-config",
    section: "4 · Shipping Real Software",
    nav: "Config & secrets",
    title: "Configuration & secrets",
    sub: "Keep settings out of code and secrets out of git.",
    body: `
      <p><span class="facet">What</span>Config that differs between laptop, staging, and production - and anything secret - lives in the <b>environment</b>, not your source.</p>
      <pre>import os
DATABASE_URL = os.environ["DATABASE_URL"]            # required
DEBUG = os.environ.get("DEBUG", "false") == "true"   # optional</pre>
      <pre># .env   (NEVER commit this)
DATABASE_URL=postgres://localhost/myapp
SECRET_KEY=dev-only</pre>
      <p><span class="facet when">When</span>The moment a value is secret or environment-specific. <span class="facet why">Why</span>A leaked secret in git history is leaked forever. Commit a <code class="inline">.env.example</code> with keys but dummy values, and <code class="inline">.gitignore</code> the real <code class="inline">.env</code>.</p>
      <div class="callout"><span class="callout-ico">⇄</span><div><b>For JS devs:</b> same as <code class="inline">process.env</code> + <code class="inline">dotenv</code>. In production the platform or a secrets manager injects these.</div></div>
      <div class="callout real"><span class="callout-ico"></span><div><b>In the real world:</b> twelve-factor apps read the database URL and API keys from environment variables; in production a platform like Heroku, Kubernetes, or AWS Secrets Manager injects them, so the exact same image runs in staging and prod with no code change.</div></div>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-logging">Logging</a> &nbsp;·&nbsp; <b>Next →</b> <a href="#ref-errors-prod">Robust error handling</a></div>`
  },
  {
    id: "ref-errors-prod",
    section: "4 · Shipping Real Software",
    nav: "Robust error handling",
    title: "Error handling that survives production",
    sub: "Catch narrowly, fail loudly, clean up always.",
    body: `
      <p><span class="facet">What</span>Catch the <b>specific</b> exceptions you can handle - a bare <code class="inline">except:</code> hides real bugs and even swallows <kbd>Ctrl-C</kbd>.</p>
      <pre>try:
    data = fetch(url)
except TimeoutError:
    data = fetch(url)              # one retry
except (ConnectionError, ValueError) as e:
    log.error("gave up: %s", e)
    raise                         # re-raise rather than hide
finally:
    cleanup()                     # always runs</pre>
      <p>Define your own for your domain: <code class="inline">class PaymentError(Exception): ...</code>, then <code class="inline">raise PaymentError("insufficient funds")</code>.</p>
      <p><span class="facet when">When</span>At every boundary where things can fail - network, disk, user input. <span class="facet why">Why</span>Narrow catching plus a top-level handler that <a href="#ref-logging">logs</a> means failures are visible and recoverable, not silent.</p>
      <div class="callout real"><span class="callout-ico"></span><div><b>In the real world:</b> retrying a timed-out API call, rolling back a failed payment, and reporting an exception to Sentry while showing the user a friendly message - production code lives or dies on catching the right error at each boundary instead of swallowing them all.</div></div>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-config">Config</a> &nbsp;·&nbsp; <b>Last stop →</b> <a href="#ref-glossary-eco">The Bigger Picture</a></div>`
  },

  /* ========================================================
     STOP 5 - THE BIGGER PICTURE
     ======================================================== */
  {
    id: "ref-glossary-eco",
    section: "5 · The Bigger Picture",
    nav: "Ecosystem & tooling",
    title: "Ecosystem & tooling terms",
    sub: "The names you meet around the language itself.",
    body: `
      <p>You've walked from words to shipped software. These are the names of the world that software lives in.</p>
      <dl class="gloss">
        <dt>CPython</dt><dd>The reference implementation, written in C - what you almost certainly run. (Alternatives: PyPy, a faster JIT.)</dd>
        <dt>GIL</dt><dd><i>Global Interpreter Lock</i> - in CPython only one thread runs Python bytecode at a time. Fine for I/O (<a href="#ref-async">async</a>); for CPU-bound parallelism use <code class="inline">multiprocessing</code>. Being made optional in recent versions.</dd>
        <dt>REPL</dt><dd><i>Read-Eval-Print Loop</i> - the interactive <code class="inline">python</code> prompt for quick experiments.</dd>
        <dt>PyPI</dt><dd>The <i>Python Package Index</i> (pypi.org) - where <a href="#ref-pip">pip</a> installs from.</dd>
        <dt>Wheel &amp; sdist</dt><dd>Package formats: a <b>wheel</b> (<code class="inline">.whl</code>) is prebuilt and fast; an <b>sdist</b> is source that may need building.</dd>
        <dt>uv / Poetry / Hatch</dt><dd>Modern project managers handling venv, resolution, lockfiles, and builds in one tool. <b>uv</b> is the fast newcomer many teams are adopting.</dd>
        <dt>Ruff / Black / mypy</dt><dd>The <a href="#ref-quality">quality toolchain</a>: lint+format fast, format, type-check.</dd>
        <dt>WSGI / ASGI</dt><dd>Interfaces between Python web apps and servers. <b>WSGI</b> is synchronous (Flask, Django); <b>ASGI</b> is the async successor (FastAPI).</dd>
        <dt>Monkeypatching</dt><dd>Replacing a function or attribute at runtime - common in tests to swap a real dependency for a fake.</dd>
        <dt>Shebang</dt><dd>The first line <code class="inline">#!/usr/bin/env python3</code> that lets a Unix system run the file as a program.</dd>
      </dl>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-errors-prod">Error handling</a> &nbsp;·&nbsp; <b>Final →</b> <a href="#ref-future">Where Python is heading</a></div>`
  },
  {
    id: "ref-future",
    section: "5 · The Bigger Picture",
    nav: "Where Python is heading",
    title: "Where Python is heading - and why it's worth your time",
    sub: "The end of the path, and why the climb pays off from here.",
    body: `
      <p>You've gone from "what is a variable" to shipping tested, typed, deployable code. Here's where the language itself is going - and why the time you've invested compounds.</p>
      <h3>The direction of travel</h3>
      <ul>
        <li><b>Typed by default.</b> <a href="#ref-typing">Type hints</a> are moving from nice-to-have to expected. New codebases are born typed; editors and CI assume it.</li>
        <li><b>Async everywhere.</b> Modern web and data stacks (FastAPI, async drivers) are built on <a href="#ref-async">async</a>. It's no longer a niche.</li>
        <li><b>Pattern matching</b> (3.10) and other recent syntax are spreading through real codebases - <a href="#ref-pattern">match/case</a> is becoming idiomatic.</li>
        <li><b>Real speed gains.</b> CPython 3.11+ brought large performance jumps, and work on <b>removing the <a href="#ref-glossary-eco">GIL</a></b> (free-threading) is underway - Python's historic weakness is being addressed.</li>
        <li><b>Tooling consolidation.</b> Fast, unified tools like <b>uv</b> and <b>Ruff</b> are collapsing a once-fragmented toolchain into something simple and quick.</li>
      </ul>
      <h3>Why learn it now</h3>
      <ul>
        <li><b>It owns the fields that are growing:</b> data, machine learning, and AI run on Python. So do automation, scripting, and a large slice of backend web.</li>
        <li><b>It reads like pseudocode,</b> so it's the language you reach for to think, prototype, and glue systems together.</li>
        <li><b>The fundamentals you learned here don't expire</b> - objects, iteration, functions, and the production habits are the same whatever you build next.</li>
      </ul>
      <div class="callout tip"><span class="callout-ico"></span><div>The journey ends where the real one begins: <b>build something</b>. Revisit the <a href="#project">Capstone project</a>, push it to GitHub, and keep going.</div></div>
      <div class="ref-path"><b>← Back:</b> <a href="#ref-glossary-eco">Ecosystem</a> &nbsp;·&nbsp; <b>Start building:</b> <a href="#project">Capstone</a> · <a href="#welcome">Lesson 1</a></div>`
  },
];
