import { log, getInput } from '../helpers/aoc.js'

const input = await getInput(2026, 3)
const ex1 = `#...#
.....
.....
.....
#...#`
const ex2 = `.#..#
.....
.....
.#..#
.....`
const ex3 = `.....
.....
.##..
.##..
.....`
const ex4 = `#.###
.##.#
##.##
.#.#.
.##.#`
const ex5 = `#..#
.##.
.##.
#..#`
const ex6 = `#...#
.....
..#.#
.....
#.#.#`
const ex7 = `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`
const ex8 = `.##..
.##.#
.....
#.##.
..##.`
const ex9 = `#.#.#
.....
#.#.#
.....
#.#.#`
const ex10 = `#####
#####
#####
#####
#####`
const ex11 = `.#...
....#
.....
#....
...#.`
const ex12 = `..#..
.....
#...#
.....
..#..`
const ex13 = `....#..
.......
#......
.......
......#
.......
..#....`
const ex14 = `#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`
const ex15 = `..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`
const ex16 = `#.###
.##.#
##.##
.#.#.
.##.#`
const ex17 = `#######
#######
#######
#######
#######
#######
#######`

function parseInput (input) {
  return input.split('\n').map(i => Array.from(i))
}

function part1 (input) {
  input = parseInput(input)
  const size = input.length
  let squares = 0
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (input[y][x] !== '#') continue
      const maxD = Math.min(size - 1 - x, size - 1 - y)
      for (let d = 1; d <= maxD; d++) {
        if (
          input[y][x + d] === '#' &&
          input[y + d][x] === '#' &&
          input[y + d][x + d] === '#'
        ) squares++
      }
    }
  }
  return squares
}

function part2 (input) {
  input = parseInput(input)
  const size = input.length
  let squares = 0
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (input[y][x] !== '#') continue
      const maxD1 = Math.min(size - 1 - x, size - 1 - y)
      for (let d1 = 1; d1 <= maxD1; d1++) {
        const maxD2 = Math.min(x, size - 1 - y - d1)
        for (let d2 = 0; d2 <= maxD2; d2++) {
          if (
            input[y + d2][x + d1] === '#' &&
            input[y + d1][x - d2] === '#' &&
            input[y + d1 + d2][x + d1 - d2] === '#'
          ) squares++
        }
      }
    }
  }
  return squares
}

log('Part 1 example 1', part1, [ex1], 1)
log('Part 1 example 2', part1, [ex2], 1)
log('Part 1 example 3', part1, [ex3], 1)
log('Part 1 example 4', part1, [ex4], 1)
log('Part 1 example 5', part1, [ex5], 2)
log('Part 1 example 6', part1, [ex6], 2)
log('Part 1 example 7', part1, [ex7], 2)
log('Part 1 example 8', part1, [ex8], 2)
log('Part 1 example 9', part1, [ex9], 5)
log('Part 1 example 10', part1, [ex10], 30)
log('Part 1 input', part1, [input])
log('Part 2 example 11', part2, [ex11], 1)
log('Part 2 example 12', part2, [ex12], 1)
log('Part 2 example 13', part2, [ex13], 1)
log('Part 2 example 14', part2, [ex14], 6)
log('Part 2 example 15', part2, [ex15], 6)
log('Part 2 example 16', part2, [ex16], 5)
log('Part 2 example 17', part2, [ex17], 196)
log('Part 2 input', part2, [input])
