import { log, getInput } from '../helpers/aoc.js'

const input = await getInput(2026, 4)
const ex1 = `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`
const ex2 = `rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r`

function test (seq, sub) {
  for (let i = 0; i < sub; i++) {
    let c = '?'
    for (let j = i; j < seq.length; j += sub) {
      if (seq[j] !== '?') {
        if (c !== '?' && seq[j] !== c) return false
        c = seq[j]
      }
    }
  }
  return true
}

function solve (seq) {
  for (let sub = 1; sub <= seq.length; sub++) {
    if (test(seq, sub)) return sub
  }
}

function part1 (input) {
  let total = 0
  for (const seq of input.split('\n')) total += solve(seq)
  return total
}

function part2 (input) {
  return solve(input.replace(/\n/g, ''))
}

log('Part 1 example', part1, [ex1], 16)
log('Part 1 input', part1, [input], 7979)
log('Part 2 example', part2, [ex2], 16)
log('Part 2 input', part2, [input], 1724)

const bigboy = await getInput(2026, '4-bigboy')
log('Part 1 bigboy', part1, [bigboy])
log('Part 2 bigboy', part2, [bigboy])
