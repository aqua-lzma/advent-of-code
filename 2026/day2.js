import { log, getInput } from '../helpers/aoc.js'

const input = await getInput(2026, 2)
const ex1 = 'roygbv'
const ex2 = 'vbgyor'
const ex3 = 'vvvvvv'
const ex4 = 'vrvbvg'
const ex5 = 'groovyyoyo'
const ex6 = 'roygbvroygbvroygbv'

function part1 (input) {
  let cur = 0
  let total = 0
  for (const i of input) {
    const index = 'roygbv'.indexOf(i)
    let d = index - cur
    if (d < 1) d += 6
    total += d
    cur = index
  }
  return total
}

function part2 (input) {
  input = Array.from(input)
  input = input.sort((a, b) =>
    'rvbgyo'.indexOf(a) - 'rvbgyo'.indexOf(b))
  return part1(input)
}

log('Part 1 example', part1, [ex1], 11)
log('Part 1 example', part1, [ex2], 30)
log('Part 1 example', part1, [ex3], 35)
log('Part 1 input', part1, [input])
log('Part 2 example', part2, [ex4], 33)
log('Part 2 example', part2, [ex5], 55)
log('Part 2 example', part2, [ex6], 103)
log('Part 2 input', part2, [input])
