// 取自时遇的时间工具。把时刻转成当天的分钟数，避免依赖本机时区。
function minutesOf(hhmm) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm || ''))
  if (!m) return null
  const h = Number(m[1])
  const mi = Number(m[2])
  if (h > 23 || mi > 59) return null
  return h * 60 + mi
}

function clock(minutes) {
  const pad = n => String(n).padStart(2, '0')
  return pad(Math.floor(minutes / 60)) + ':' + pad(minutes % 60)
}

// 单日演示，每半小时一个起点。所有区间均含起点、不含终点。
function daySlots(open, close, duration, busy = []) {
  function range(from, to) {
    const start = minutesOf(from)
    const end = minutesOf(to)
    if (start === null || end === null || start >= end) throw new RangeError('请提供有效的同日时段')
    return [start, end]
  }
  if (!Number.isInteger(duration) || duration <= 0) throw new RangeError('时长须为正整数分钟')
  const [first, last] = range(open, close)
  const bookings = busy.map(([from, to]) => range(from, to))
  const slots = []
  for (let start = first; start < last; start += 30) {
    const end = start + duration
    const overlap = bookings.some(([a, b]) => start < b && a < end)
    slots.push({ start, available: end <= last && !overlap })
  }
  return slots
}

if (typeof module !== 'undefined') module.exports = { minutesOf, clock, daySlots }
