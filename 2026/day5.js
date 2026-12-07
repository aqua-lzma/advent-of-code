import { log, getInput } from '../helpers/aoc.js'

const input = await getInput(2026, 5)
const ex1 = '[9] [*9] [/2] [1->9] [oct] [bksp]'

function parseInput (input) {
  return input.slice(1, -1).split('] [')
}

function compute (val, inst) {
  if (/^\d$/.test(inst)) return val === 0 ? Number(inst) : Number(`${val}${inst}`)
  if (/^\*\d$/.test(inst)) return val * Number(inst.slice(1))
  if (/^\/\d$/.test(inst)) return Math.floor(val / Number(inst.slice(1)))
  if (/^\d->\d$/.test(inst)) {
    const [a, b] = inst.split('->')
    return Number(val.toString().replaceAll(a, b))
  }
  if (inst === 'oct') return Number(val.toString(8))
  if (inst === 'bksp') return Number(val.toString().slice(0, -1))
}

function part1 (input) {
  input = parseInput(input)
  const seen = new Set(['0,0'])
  const stack = [[0, 0]]
  while (stack.length > 0) {
    const [val, presses] = stack.shift()
    for (const inst of input) {
      const res = compute(val, inst)
      const key = `${res},${presses + 1}`
      if (!seen.has(key)) {
        seen.add(key)
        if (presses < 2) stack.push([res, presses + 1])
      }
    }
  }
  let total = 0
  for (const i of seen) {
    const [val, presses] = i.split(',')
    if (presses === '3') total += Number(val)
  }
  return total
}

function part2 (input) {
  input = parseInput(input)
  const seen = new Set([0])
  const stack = [0]
  while (stack.length > 0) {
    const val = stack.shift()
    for (const inst of input) {
      const res = compute(val, inst)
      if (res.toString().length <= 4 && !seen.has(res)) {
        seen.add(res)
        stack.push(res)
      }
    }
  }
  let total = 0
  for (const val of seen) {
    total += val
  }
  return total
}

log('Part 1 example', part1, [ex1], 4268)
log('Part 1 input', part1, [input])
log('Part 2 example', part2, [ex1], 14373)
log('Part 2 input', part2, [input])
