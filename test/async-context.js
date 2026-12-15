const test = require('brittle')
const { AsyncLocalStorage } = require('bare-async-context')
const timers = require('..')

test('setTimeout runs in the context it was scheduled in', (t) => {
  t.plan(3)

  const storage = new AsyncLocalStorage()

  storage.run(1, () => timers.setTimeout(() => t.is(storage.getStore(), 1), 10))
  storage.run(2, () => timers.setTimeout(() => t.is(storage.getStore(), 2), 10))
  timers.setTimeout(() => t.is(storage.getStore(), undefined), 10)
})

test('setInterval runs every tick in the context it was scheduled in', (t) => {
  t.plan(3)

  const storage = new AsyncLocalStorage()

  let ticks = 0

  const interval = storage.run(1, () =>
    timers.setInterval(() => {
      t.is(storage.getStore(), 1)

      if (++ticks === 3) timers.clearInterval(interval)
    }, 10)
  )
})

test('setImmediate runs in the context it was scheduled in', (t) => {
  t.plan(3)

  const storage = new AsyncLocalStorage()

  storage.run(1, () => timers.setImmediate(() => t.is(storage.getStore(), 1)))
  storage.run(2, () => timers.setImmediate(() => t.is(storage.getStore(), 2)))
  timers.setImmediate(() => t.is(storage.getStore(), undefined))
})
