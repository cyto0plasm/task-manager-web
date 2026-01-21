import taskState from "../domain/tasks/TaskState.js";
import { $ } from "../utils/domHelpers.js";

function showDeleteConfirm(taskTitle) {
    return new Promise((resolve) => {
        const cleanup = (result) => {
            overlay.remove();
            document.removeEventListener("keydown", keyHandler);
            resolve(result);
        };

        const keyHandler = (e) => {
            if (e.key === "Enter") cleanup(true);
            else if (e.key === "Escape") cleanup(false);
        };

        const overlay = document.createElement("div");
        overlay.className =
            "fixed inset-0 bg-black/40 flex items-center justify-center z-50 animate-fade-in";
        overlay.innerHTML = `
            <div class="bg-white dark:bg-[#222321] rounded-lg shadow-lg p-6 max-w-xs text-center transform transition-all scale-100">
                <p class="mb-4 text-gray-800 dark:text-white">Delete "<strong>${taskTitle}</strong>"?</p>
                <div class="flex justify-center gap-4">
                    <button class="confirm-delete px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition">Delete</button>
                    <button class="cancel-delete px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition">Cancel</button>
                </div>
            </div>
        `;

        overlay.querySelector(".confirm-delete").onclick = () => cleanup(true);
        overlay.querySelector(".cancel-delete").onclick = () => cleanup(false);
        overlay.onclick = (e) => {
            if (e.target === overlay) cleanup(false);
        };

        document.body.appendChild(overlay);
        document.addEventListener("keydown", keyHandler);
    });
}

export async function deleteTaskById(taskId) {
    const task = taskState.get(taskId);
    if (!task) return;

    const confirmed = await showDeleteConfirm(task.title);
    if (!confirmed) return;

    // Optimistic update - remove immediately for better UX
    const taskBackup = { ...task };
    taskState.delete(taskId);

    try {
        const { deleteTask } = await import(
            "../controllers/tasks/TaskController.js"
        );
        await deleteTask(taskId);
        taskState.showFlash("success", `"${task.title}" deleted`);
    } catch (err) {
        console.error("Delete failed:", err);
        // Rollback on failure
        taskState.set(taskId, taskBackup);
        taskState.showFlash("error", err.message || "Delete failed");
    }
}

export function setupDeleteHandler() {
    const container = $("#sortable-list");
    if (!container) return;

    // Use event delegation - only one listener for all delete buttons
    container.addEventListener("click", async (e) => {
        const btn = e.target.closest(".delete-task-btn");
        if (!btn) return;

        e.preventDefault();
        e.stopPropagation();

        const taskId = btn.dataset.taskId ? Number(btn.dataset.taskId) : null;
        if (taskId) await deleteTaskById(taskId);
    });
}
