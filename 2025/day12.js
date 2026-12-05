import { log, getInput } from '../helpers/aoc.js'

const input = await getInput(2025, 12)
const ex1 = `0:
###
##.
##.

1:
###
##.
.##

2:
.##
###
##.

3:
##.
###
##.

4:
###
#..
###

5:
###
.#.
###

4x4: 0 0 0 0 2 0
12x5: 1 0 1 0 2 2
12x5: 1 0 1 0 3 2`

function parseInput (input) {
  input = input.split('\n\n')
  let shapes = input.slice(0, -1)
  let regions = input.at(-1).split('\n')
  shapes = shapes.map(shape => shape.replace(/[^#]/g, '').length)
  regions = regions.map(region => {
    const [area, targets] = region.split(': ')
    const [x, y] = area.split('x').map(Number)
    return { area: x * y, targets: targets.split(' ').map(Number) }
  })
  return { shapes, regions }
}

function part1 (input) {
  const { shapes, regions } = parseInput(input)
  let sum = 0
  for (const { area, targets } of regions) {
    const targetArea = targets.reduce((acc, n, i) => acc + shapes[i] * n, 0)
    if (targetArea < area) sum++
  }
  return sum
}

log('Part 1 example', part1, [ex1])
log('Part 1 input', part1, [input])
