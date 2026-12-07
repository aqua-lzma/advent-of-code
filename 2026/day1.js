import { log, getInput } from '../helpers/aoc.js'

const input = await getInput(2026, 1)
const ex1 = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`

function parseInput (input) {
  return input.split('\n').map(i => parseInt(i))
}

function part1 (input) {
  input = parseInput(input)
  const count = {}
  for (const i of input) {
    count[i] ??= 0
    count[i]++
  }
  const sorted = Object.entries(count)
  sorted.sort((a, b) => b[1] - a[1])
  return sorted.slice(0, 3).reduce((a, b) => a * parseInt(b[0]), 1)
}

function part2 (input) {
  input = parseInput(input)
  const count = {}
  for (const i of input) {
    count[i] ??= 0
    count[i]++
  }
  const sorted = Object.entries(count)
  sorted.sort((a, b) => a[1] - b[1])
  return sorted.slice(0, 3).reduce((a, b) => a * parseInt(b[0]), 1)
}

log('Part 1 example', part1, [ex1], 186276)
log('Part 1 input', part1, [input])
log('Part 2 example', part2, [ex1], 193050)
log('Part 2 input', part2, [input])
