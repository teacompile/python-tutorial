/* ============================================================
   studio.js - starter "spells" for the Creative Canvas.
   Each is real Python using the turtle-style drawing API:
     forward(d) / backward(d)   move the pen
     left(deg) / right(deg)     turn
     setheading(deg)            face an absolute angle (0 = right, 90 = up)
     jump(x, y)                 move without drawing
     pencolor(name | "#hex" | (r,g,b))   set colour
     width(w)                   set line thickness
     circle(r)                  draw a circle
     dot(size)                  draw a filled dot
   ============================================================ */

export const CANVAS_DEFAULT =
`# Draw with real Python! Change the numbers and press Run.
palette = ["#6f9bff", "#a98cff", "#4fc08a", "#e6b84a"]

for i in range(90):
    pencolor(palette[i % len(palette)])
    width(1 + i * 0.04)
    forward(i * 2)
    left(61)
`;

export const CANVAS_SPELLS = [
  {
    name: "Spiral",
    code: CANVAS_DEFAULT,
  },
  {
    name: "Starburst",
    code:
`# A burst of coloured rays
for i in range(72):
    red   = (i * 7) % 255
    blue  = 255 - (i * 5) % 255
    pencolor((red, 110, blue))
    width(2)
    forward(170)
    backward(170)
    left(5)
`,
  },
  {
    name: "Rosette",
    code:
`# Overlapping circles make a flower
width(1.6)
for petal in range(18):
    pencolor((120, 90 + petal * 7, 200))
    circle(90)
    left(20)
`,
  },
  {
    name: "Fractal tree",
    code:
`# Recursion: a branch that grows two smaller branches.
def branch(length, depth):
    if depth == 0:
        return
    width(depth)
    pencolor((110, 70 + depth * 18, 50))
    forward(length)
    left(26)
    branch(length * 0.74, depth - 1)
    right(52)
    branch(length * 0.74, depth - 1)
    left(26)
    backward(length)

setheading(90)     # face up
jump(0, -170)      # start near the bottom
branch(95, 9)
`,
  },
  {
    name: "Square spiral",
    code:
`# Almost-right-angles spin the square into a vortex
for i in range(110):
    pencolor(((i * 3) % 255, 90, 210))
    width(1.4)
    forward(i * 4)
    right(89)
`,
  },
];
