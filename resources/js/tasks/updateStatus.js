// updateStatus.js
import taskState from "../domain/tasks/TaskState.js";
import * as TaskController from "../controllers/tasks/TaskController.js";
import { $, on } from "../utils/domHelpers.js";

/**
 * Handles updating a task's status
 */
async function updateStatus(taskId, statusValue) {
    if (taskState.state.updating) return;

    try {
        if (statusValue.toLowerCase() === "done") {
            await TaskController.markComplete(taskId);
        } else {
            await TaskController.updateStatus(taskId, statusValue);
        }

        // Fire global event for other UI parts
        document.dispatchEvent(
            new CustomEvent("task:updated", { detail: { taskId } })
        );
    } catch (err) {
        console.error("❌ Status update failed:", err);
    }
}

/**
 * Setup update status form handling
 * Can be called from init() as a setup method
 */
export function setupUpdateStatus(formId = "update-status-form") {
    const form = $(formId.startsWith("#") ? formId : `#${formId}`);
    if (!form) return;

    // Avoid duplicate listeners
    if (form.dataset.updateStatusBound) return;
    form.dataset.updateStatusBound = "true";

    on(form, "submit", async (e) => {
        e.preventDefault();

        const taskId = form.dataset.taskId;
        if (!taskId) return;

        const statusInput = form.querySelector('input[name="status"]');
        const statusValue = statusInput?.value || "";

        await updateStatus(taskId, statusValue);
    });
}
