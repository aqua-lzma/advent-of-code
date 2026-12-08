import { log, getInput } from '../helpers/aoc.js'

const input = await getInput(2026, 7)
const ex1 = `A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B
X is between F and C`

const re1 = /^(\w+) is at (\d+),(\d+)$/
const re2 = /^(\w+) is \+?(-?\d+),\+?(-?\d+) from (\w+)$/
const re3 = /^(\w+) is between (\w+) and (\w+)$/
function solve (input) {
  let terms = []
  const matrix = []
  for (const line of input.split('\n')) {
    if (re1.test(line)) {
      const [, a, x, y] = re1.exec(line)
      terms.push(a)
      matrix.push([[[1, a]], [x, y]])
    } else if (re2.test(line)) {
      const [, a, x, y, b] = re2.exec(line)
      terms.push(a, b)
      matrix.push([[[1, a], [-1, b]], [x, y]])
    } else {
      const [, a, b, c] = re3.exec(line)
      terms.push(a, b, c)
      matrix.push([[[2, a], [-1, b], [-1, c]], [0, 0]])
    }
  }
  terms = [...new Set(terms)]
  const idmap = new Map(terms.map((i, j) => [i, j]))
  for (const row of matrix) {
    const n = new Array(terms.length).fill(0)
    for (const [mul, id] of row[0]) n[idmap.get(id)] = mul
    row[0] = n
  }
  // Gauss-Jordan RREF
  const solution = new Map()
  for (let i = 0, h = 0; i < terms.length && h < matrix.length; i++) {
    let maxRow = h
    for (let row = h + 1; row < matrix.length; row++) {
      if (Math.abs(matrix[row][0][i]) > Math.abs(matrix[maxRow][0][i])) {
        maxRow = row
      }
    }
    if (matrix[maxRow][0][i] === 0) continue
    ;[matrix[h], matrix[maxRow]] = [matrix[maxRow], matrix[h]]
    const pivot = matrix[h][0][i]
    for (let j = i; j < terms.length; j++) {
      matrix[h][0][j] /= pivot
    }
    matrix[h][1][0] /= pivot
    matrix[h][1][1] /= pivot
    for (let row = 0; row < matrix.length; row++) {
      if (row !== h) {
        const factor = matrix[row][0][i]
        for (let j = i; j < terms.length; j++) {
          matrix[row][0][j] -= factor * matrix[h][0][j]
        }
        matrix[row][1][0] -= factor * matrix[h][1][0]
        matrix[row][1][1] -= factor * matrix[h][1][1]
      }
    }
    solution.set(terms[i], matrix[h][1])
    h++
  }
  return solution
}

function part1 (input) {
  return solve(input).get('SHOVEL').join(',')
}

function part2 (input) {
  return solve(input).get('X').join(',')
}

log('Part 1 example', part1, [ex1])
log('Part 1 input', part1, [input])
log('Part 2 example', part2, [ex1])
log('Part 2 input', part2, [input], '10066,19624')
