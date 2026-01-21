import { initializeModalSystem } from "../utils/modal/ModelMain.js";
import { setupTaskCreateForm } from "./modal/TaskFormHandle.js";
import { setupTaskModalLifecycle } from "./modal/taskModalLifecycle.js";
import { setupProjectCreateForm } from "./modal/ProjectFormHandler.js";
import { setupDeleteHandler } from "./taskDelete.js";
import { setupDescriptionToggle } from "../tasks/taskDescriptionToggle.js";
import * as TaskController from "../controllers/tasks/TaskController.js";
import taskState from "../domain/tasks/TaskState.js";
import { switchTask, syncListState } from "./switchTask.js";
import { setupTaskSorting } from "./sortableTasks.js";
import { setupUpdateStatus } from "./updateStatus.js";

import Flash from "../utils/FlashMessage.js";
window.addEventListener("flash", (e) => {
    const { type, message } = e.detail;
    const flash = new Flash();
    flash.show(type, message);
});
async function init() {
    try {
        // -------------------------------
        // 1️⃣ Mark loading
        // -------------------------------
        taskState.setState({ loading: true });

        // -------------------------------
        // 2️⃣ Fetch tasks from server
        // -------------------------------
        const allTasks = await TaskController.loadAllTasks();

        // -------------------------------
        // 3️⃣ Populate reactive state
        // -------------------------------
        taskState.setMany(allTasks);
        taskState.setState({ loading: false });

        // -------------------------------
        // 4️⃣ Sync list UI (empty vs list)
        // -------------------------------
        syncListState(allTasks);

        // -------------------------------
        // 5️⃣ Auto-switch to first task
        // -------------------------------
        if (allTasks.length > 0) {
            const firstId = allTasks[0].id;
            // Ensure DOM has rendered before switching
            requestAnimationFrame(() => switchTask(firstId));
        }

        // -------------------------------
        // 6️⃣ Initialize UI handlers
        // -------------------------------
        initializeModalSystem();
        setupTaskCreateForm();
        setupTaskModalLifecycle();
        setupProjectCreateForm();
        setupDeleteHandler();
        setupDescriptionToggle();
        //sorting Task Items
        setupTaskSorting();
        setupUpdateStatus();
        // -------------------------------
        // 7️⃣ Final log
        // -------------------------------
        console.log("✅ Task system initialized with full task list");
    } catch (error) {
        console.error("❌ Task system init failed:", error);
    }
}

document.addEventListener("DOMContentLoaded", init);
