<script setup>
import { computed } from 'vue'
import { useFlash } from './useFlash.js'

const { flash } = useFlash()

const typeClass = computed(() => {
  return {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
  }[flash.type] || 'bg-gray-500'
})
</script>

<template>
  <transition name="flash-fade">
    <div
      v-if="flash.visible"
      :class="['fixed top-16 left-1/2 -translate-x-1/2 px-4 py-2 rounded shadow-md text-white z-50', typeClass]"
    >
      {{ flash.message }}
    </div>
  </transition>
</template>

<style>
.flash-fade-enter-active, .flash-fade-leave-active {
  transition: opacity 0.5s;
}
.flash-fade-enter-from, .flash-fade-leave-to {
  opacity: 0;
}
</style>
