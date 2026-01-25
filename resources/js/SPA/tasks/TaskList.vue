<script setup>
// @ts-ignore
import Sortable from "sortablejs";
import { ref, computed, onMounted, watch, nextTick } from "vue";

import { useTaskStore } from "../store/taskStore.js";
import { reorderTasks } from "@/domain/tasks/taskAPI";

import ListHeader from "./components/ListHeader.vue";
import ListLi from "./components/ListLi.vue";
import FlashMessage from "../components/FlashMessage.vue";

// --------------------
// State & Store
// --------------------
const store = useTaskStore();
const tasks = computed(() => store.tasks);
const loading = computed(() => store.loading);
const showAll = ref(false);

// --------------------
// Functions
// --------------------

// 1️⃣ Load tasks
async function loadTasks() {
  await store.loadTasks({ showAll: showAll.value });
  await nextTick(); // wait for DOM to render
  initSortable();   // initialize Sortable after DOM is ready
}

// 2️⃣ Initialize Sortable
function initSortable() {
  if (!showAll.value) return; // only sortable when showAll

  const listEl = document.getElementById("sortable-list");
  if (!listEl) return;

  new Sortable(listEl, {
    animation: 150,
    ghostClass: "bg-yellow-100",

    // ✅ Minimal change for scroll
    scroll: true,          // enable auto-scroll
    scrollSensitivity: 40, // distance from edge before scrolling (px)
    scrollSpeed: 10,       // scroll speed in px per frame

    onEnd: async () => {
      const newOrder = Array.from(listEl.children).map((li, index) => ({
        id: li.getAttribute("data-id"),
        position: index + 1,
      }));

      // ✅ Only update positions, don't replace tasks
      newOrder.forEach((item, index) => {
        const task = store.tasks.find(t => t.id == item.id);
        if (task) task._position = index + 1;
      });

      store.tasks.sort((a, b) => a._position - b._position);

      try {
        await store.reorderTasks(newOrder.map(item => ({ id: item.id, position: item.position })));
      } catch (err) {
        console.error("Failed to save order", err);
      }
    },
  });
}

// 3️⃣ Update Pinia store after sorting
function updateStoreOrder(newOrder) {
  newOrder.forEach((item, index) => {
    const task = store.tasks.find(t => t.id == item.id);
    if (task) task._position = index + 1;
  });

  // sort tasks by updated _position
  store.tasks.sort((a, b) => a._position - b._position);
}



// 4️⃣ Toggle showAll filter
function toggleShowAll() {
  showAll.value = !showAll.value;
  loadTasks();
}

// --------------------
// Lifecycle
// --------------------
onMounted(loadTasks);

// Reload tasks whenever showAll changes
watch(showAll, loadTasks);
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

    <div class="relative">
      <!-- Loading -->
      <div v-if="loading" class="p-6">Loading...</div>

      <!-- Empty -->
      <ul v-else-if="tasks.length === 0" class="p-6 text-center text-gray-500">
        <li>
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
          @delete-task="loadTasks"
          @select-task="id => store.selectTask(id)"
        />
      </ul>
    </div>
  </div>
</template>
