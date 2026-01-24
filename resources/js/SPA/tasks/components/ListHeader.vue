<script setup>
    import {computed } from 'vue';

    const props=defineProps({
        tasks:{ type:Array, default: () => [] },
        showAll:{ type:Boolean, default:false }
    });

    const emit=defineEmits(['toggle-show-all']);
    //reactive counters
    const doneCount = computed(() =>
    props.tasks.filter(t => t.status === 'done').length
    );

    const progressCount = computed(() =>
    props.tasks.filter(t => t.status === 'in_progress').length
    );

    const pendingCount = computed(() =>
    props.tasks.filter(t => t.status === 'pending').length
    );

</script>
<template>
  <div class="border-b dark:border-0 border-gray-200 px-4 sm:px-6 py-3 sm:py-4">
    <div class="flex items-center justify-between mb-2">
      <h2 class="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white">Tasks List</h2>

      <!-- Show All / Sorting Toggle -->
      <button
        @click="emit('toggle-show-all')"
        class="group flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200"
        :class="showAll
            ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 border border-green-200 dark:border-green-800 hover:bg-green-100 dark:hover:bg-green-900/30'
            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700'"
      >
        <span class="flex items-center gap-2">
    <span>{{ showAll ? 'Show Pages' : 'Enable Sorting' }}</span>

    <svg v-if="showAll"
         xmlns="http://www.w3.org/2000/svg"
         fill="none" viewBox="0 0 24 24"
         stroke="currentColor"
         class="w-4 h-4">
        <path stroke-linecap="round" stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16" />
    </svg>

    <svg v-else
         xmlns="http://www.w3.org/2000/svg"
         fill="none" viewBox="0 0 24 24"
         stroke="currentColor"
         class="w-4 h-4">
        <path stroke-linecap="round" stroke-linejoin="round"
              stroke-width="2"
              d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
    </svg>
</span>

      </button>
    </div>

    <!-- Status Counters -->
    <div class="flex justify-center flex-wrap gap-3 sm:gap-5 mt-3 text-xs sm:text-sm text-gray-500">
      <span class="flex items-center gap-1.5">
        <span class="text-green-500 font-bold">{{ doneCount }}</span>
        <span class="hidden md:inline dark:text-white">Done</span>
      </span>
      <span class="flex items-center gap-1.5 whitespace-nowrap">
        <span class="text-yellow-500 font-bold">{{ progressCount }}</span>
        <span class="hidden md:inline dark:text-white">In Progress</span>
      </span>
      <span class="flex items-center gap-1.5">
        <span class="text-red-500 font-bold">{{ pendingCount }}</span>
        <span class="hidden md:inline dark:text-white">Pending</span>
      </span>
    </div>

    <!-- Optional ShowAll message -->
    <div v-if="showAll" class="mt-3 px-3 py-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
      <p class="text-xs text-green-700 dark:text-green-300 font-medium text-center">
        Drag & drop enabled - All tasks loaded
      </p>
    </div>
  </div>
</template>
