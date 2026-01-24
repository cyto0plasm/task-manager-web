<script setup>
    import {ref,computed,onMounted,watch} from 'vue';
        import {defineEmits} from 'vue';
        import { useTaskStore } from '../store/taskStore.js';

    import {fetchAllTasks,reorderTasks} from '@/domain/tasks/taskAPI';
    import ListHeader from './components/ListHeader.vue';
    import ListLi from './components/ListLi.vue';
    import FlashMessage from '../components/FlashMessage.vue';
    //Task Store
    const store = useTaskStore();
    //State
    const tasks = computed(() => store.tasks);
    const loading = computed(() => store.loading);
    const showAll=ref(false);


    //Methods


    //on load => load tasks
    // onMounted(loadTasks);
    onMounted(() => store.loadTasks({ showAll: showAll.value }));

    //Watch showAll to reload tasks
    // watch(showAll, loadTasks)
    watch(showAll, () => store.loadTasks({ showAll: showAll.value }));

    //Toggle show all
    function toggleShowAll(){
        showAll.value=!showAll.value;
        // Reload tasks
    }

</script>

<template>
     <FlashMessage />
  <div
    id="tasksList"
    class="w-full lg:min-w-[320px] lg:w-[28rem] lg:max-w-[32rem]
           bg-white dark:bg-[#222321] rounded-lg shadow-md lg:ml-[5rem]"
  >
    <ListHeader
      :tasks="tasks"
      :showAll="showAll"
      @toggle-show-all="toggleShowAll"
    />

    <!-- Tasks List -->
    <div class="relative">

      <!-- Loading -->
      <div v-if="loading" class="p-6">
        <!-- replace with skeleton component if you want -->
        Loading...
      </div>

      <!-- Empty -->
      <ul
        v-else-if="tasks.length === 0"
        class="p-6 text-center text-gray-500"
      >
        <li>
          <!-- same SVG as before -->
          <p class="text-sm sm:text-base">No tasks yet</p>
        </li>
      </ul>

      <!-- Tasks -->
      <ul
        v-else
        id="sortable-list"
        :data-sortable="showAll"
        class="p-0 max-h-[50vh] sm:max-h-[60vh] lg:max-h-[65vh] overflow-y-auto"
      >
            <ListLi
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @delete-task="store.loadTasks"
        @select-task="id => store.selectTask(id)"
        />


      </ul>

    </div>
  </div>
</template>

