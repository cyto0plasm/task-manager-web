import { reactive } from 'vue'

// single shared flash object
const flash = reactive({ message: '', type: '', visible: false })
let queue = []
let isShowing = false

function show(type, message, duration = 3000) {
  queue.push({ type, message, duration })
  if (!isShowing) next()
}

function next() {
  if (queue.length === 0) {
    isShowing = false
    return
  }

  isShowing = true
  const { type, message, duration } = queue.shift()
  flash.message = message
  flash.type = type
  flash.visible = true

  setTimeout(() => {
    flash.visible = false
    setTimeout(next, 500) // wait for fade-out
  }, duration)
}

export function useFlash() {
  return { flash, show }
}
