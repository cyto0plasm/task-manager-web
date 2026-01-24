import {createApp} from 'vue';
import taskList from './tasks/TaskList.vue';
import taskDetails from './tasks/TaskDetails.vue';
import {createPinia} from 'pinia';

// Create ONE shared Pinia instance
const pinia = createPinia();

const taskListApp= createApp(taskList);
taskListApp.use(pinia)
taskListApp.mount('#spataskList');

const taskDetailsApp=createApp(taskDetails);
taskDetailsApp.use(pinia)
taskDetailsApp.mount('#spataskDetails');
