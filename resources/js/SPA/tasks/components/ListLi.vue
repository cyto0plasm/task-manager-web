<script setup>
    import {defineEmits} from 'vue';
    import {ref} from 'vue';
    import {deleteTask} from '@/domain/tasks/taskAPI';
    import CheckIcon from '../../svg/CheckIcon.vue';
    import progressIcon from '../../svg/progressIcon.vue';
    import pendingIcon from '../../svg/pendingIcon.vue';
    import { useFlash } from '../../components/useFlash.js';
    import FlashMessage from '../../components/FlashMessage.vue';
    //show state for fade out on delete animation for task item
    const showItem = ref(true)
    //flash message composable
    const { flash, show } = useFlash()

        const props=defineProps({
            task: {type: Object, required: true},
    });
    const emit = defineEmits({
        'select-task': task => !!task,
        'delete-task': id => typeof id === 'number'
    })
    //Handle Select
    function selectTask() {
          console.log('Selecting task:', props.task.id);

        emit('select-task', props.task.id)
    }

    //Handle Delete
   async function handleDelete() {
  try {
    await deleteTask(props.task.id)
    showItem.value = false // trigger fade-out
    show('success', 'Task deleted successfully!')
  } catch (err) {
    console.error(err)
    show('error', 'Failed to delete task')
  }
}

</script>
<template>
    <transition name="fade"  @after-leave="emit('delete-task', task.id)">
  <li
  v-if="showItem"
  @click="selectTask"
    :id="`task-${task.id}`"
    :data-id="task.id"
    :data-task-url="task.url"
    class="group task-item block border-b dark:border-0 border-gray-100
           hover:bg-gray-50 transition-colors cursor-move"
  >
    <div class="flex items-center gap-3 px-6 py-4
                dark:bg-[#222321] dark:text-white dark:hover:bg-slate-800">
      <!-- Status Icon -->
      <div class="task-status-icon flex-shrink-0">
        <div v-if="task.status === 'done'" class="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
          <CheckIcon :size="16" color="text-white" />
        </div>
        <span v-else-if="task.status === 'in_progress'">
          <progressIcon :size="24" />
        </span>
        <span v-else>
          <pendingIcon :size="24" />
        </span>
      </div>

      <!-- Task Info -->
      <div class="flex-1 min-w-0">
        <p
          class="text-lg truncate"
          :class="task.status === 'done'
            ? 'text-gray-600 dark:text-gray-100'
            : 'text-gray-800 dark:text-white font-medium'"
        >
          {{ task.title }}
        </p>

        <p
          class="text-sm font-medium"
          :class="{
            'text-green-600': task.status === 'done',
            'text-yellow-600': task.status === 'in_progress',
            'text-red-600': task.status === 'pending'
          }"
        >
          {{ task.status === 'in_progress'
            ? 'In Progress'
            : task.status.charAt(0).toUpperCase() + task.status.slice(1)
          }}
        </p>
      </div>

      <!-- Delete Button -->

        <button

        v-if="task.id"
        class="z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-150 p-2"
        @click.stop="handleDelete"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22">
            <defs>
              <linearGradient id="grayGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#6B7280" />
                <stop offset="50%" stop-color="#9CA3AF" />
                <stop offset="100%" stop-color="#D1D5DB" />
              </linearGradient>
            </defs>
            <path d="M18 6L6 18M6 6L18 18" fill="none" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
    </div>
  </li>
  </transition>
</template>




<style>
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
.fade-enter-to, .fade-leave-from {
  opacity: 1;
}
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease-in-out;
}
</style>
