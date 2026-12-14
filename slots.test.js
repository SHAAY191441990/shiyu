const test = require('node:test')
const assert = require('node:assert/strict')
const { minutesOf, clock, daySlots } = require('./slots.js')

const available = (duration, busy = []) =>
  daySlots('12:00', '18:00', duration, busy).filter(s => s.available).map(s => clock(s.start))

test('时间转换保留分钟，拒绝不存在的时刻', () => {
  assert.equal(clock(minutesOf('9:05')), '09:05')
  for (const invalid of ['12:60', '24:00', '09:1', '']) assert.equal(minutesOf(invalid), null)
})

test('可以在已有预约开始前刚好结束，也可以紧接着开始', () => {
  assert.deepEqual(available(120, [['14:00', '16:00']]), ['12:00', '16:00'])
})

test('中途有短预约也会冲突，预约先后顺序不影响结果', () => {
  const busy = [['15:10', '15:20'], ['13:00', '14:00']]
  assert.deepEqual(available(120, busy), ['15:30', '16:00'])
  assert.deepEqual(available(120, busy.reverse()), ['15:30', '16:00'])
})

test('结束时间不能超出当日范围', () => {
  assert.deepEqual(available(360), ['12:00'])
  assert.deepEqual(available(361), [])
})

test('无效时长和颠倒的区间会报错', () => {
  assert.throws(() => available(0), RangeError)
  assert.throws(() => available(60, [['15:00', '14:30']]), RangeError)
  assert.throws(() => daySlots('23:00', '01:00', 60), RangeError)
})
