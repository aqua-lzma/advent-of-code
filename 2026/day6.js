import { log, getInput } from '../helpers/aoc.js'

const input = await getInput(2026, 6)
const ex1 = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`

function buildMap (input) {
  let map = {}
  for (const line of input.split('\n')) {
    const [a, b] = line.split('-')
    for (const c of b.split(',')) {
      map[a] ??= new Set()
      map[a].add(c)
      map[c] ??= new Set()
      map[c].add(a)
    }
  }
  map = Object.entries(map)

  const biMap = {}
  const size = Math.sqrt(map.length)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const xs = x === 0 || x === size - 1
      const ys = y === 0 || y === size - 1
      const nt = xs && ys ? 2 : xs || ys ? 3 : 4
      const ns = []
      if (x !== 0) ns.push(biMap[`${x - 1},${y}`])
      if (y !== 0) ns.push(biMap[`${x},${y - 1}`])
      const i = map.findIndex(([id, set]) => set.size === nt && ns.every(n => set.has(n)))
      const id = map.splice(i, 1)[0][0]
      biMap[`${x},${y}`] = id
      biMap[id] = `${x},${y}`
    }
  }
  return { biMap, size }
}

function part1 (input) {
  const { biMap, size } = buildMap(input)
  const mid = (size - 1) / 2
  return biMap[`${mid},${mid}`]
}

function part2 (input, seeds, target) {
  const { biMap } = buildMap(input)
  const xy = s => s.split(',').map(Number)
  const transforms = [
    ([x, y]) => [x, y],
    ([x, y]) => [x, -y],
    ([x, y]) => [-x, y],
    ([x, y]) => [-x, -y],
    ([x, y]) => [y, x],
    ([x, y]) => [y, -x],
    ([x, y]) => [-y, x],
    ([x, y]) => [-y, -x]
  ]
  for (const t of transforms) {
    const [x, y] = t(xy(biMap[1]))
    const [dx, dy] = [seeds[0][0] - x, seeds[0][1] - y]
    if (seeds.every(([tx, ty], i) => {
      const [x, y] = t(xy(biMap[i + 1]))
      return x + dx === tx && y + dy === ty
    })) {
      const [x, y] = t(xy(biMap[target]))
      return `${x + dx},${y + dy}`
    }
  }
}

log('Part 1 example', part1, [ex1], '6')
log('Part 1 input', part1, [input], '1009')
log('Part 2 example', part2, [ex1, [[11, 20], [10, 22], [12, 20]], '7'], '12,22')
log('Part 2 input', part2, [input, [[47, 30], [29, 59], [56, 35]], '2026'], '32,40')
