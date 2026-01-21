import { setActiveItem } from "../utils/domHelpers.js";
import * as TaskController from "../controllers/tasks/TaskController.js";

/* DOM */
const listEl = document.querySelector("#sortable-list");

/* public API */
export async function switchTask(id) {
    const li = listEl.querySelector(`.task-item[data-id="${id}"]`);
    if (li) setActiveItem("#sortable-list", ".task-item", li);

    // Just load the task; UI updates handled by taskState internally
    try {
        await TaskController.loadTask(id);
    } catch (e) {
        console.error("Failed to load task", e);
    }
}

/* list click handling */
listEl?.addEventListener("click", (e) => {
    const li = e.target.closest(".task-item");
    if (!li || e.target.closest("form")) return;

    const id = Number(li.dataset.id);
    if (id) switchTask(id);
});

/* initial state (after list render elsewhere) */
export function syncListState(tasks = []) {
    if (!tasks.length) {
        document.querySelector("#tasks-empty")?.classList.remove("hidden");
    } else {
        listEl?.classList.remove("hidden");
        document.querySelector("#tasks-empty")?.classList.add("hidden");
    }
}
