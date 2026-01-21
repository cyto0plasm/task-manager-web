import taskState from "../../domain/tasks/TaskState.js";
import * as TaskAPI from "../../domain/tasks/TaskAPI.js";

/* ---------------- helpers ---------------- */

const setMeta = (meta) => taskState.setState(meta);

const autoSelectFirst = (tasks) => {
    const id = tasks?.[0]?.id;
    if (id) taskState.select(id, { showLoading: false });
};

/* ---------------- init / load ---------------- */

export function initializeFromServer(data) {
    const tasks = Array.isArray(data) ? data : Object.values(data || {});
    if (!tasks.length) return setMeta({ empty: true });

    taskState.setMany(tasks);
    autoSelectFirst(tasks);
}

export async function loadAllTasks() {
    setMeta({ loading: true });

    try {
        const tasks = await TaskAPI.fetchAllTasks();

        if (!tasks?.length) {
            setMeta({ empty: true, loading: false });
            return [];
        }

        taskState.setMany(tasks);
        autoSelectFirst(tasks);
        setMeta({ loading: false });
        return tasks;
    } catch (e) {
        taskState.showFlash("error", e.message || "Failed to load tasks");
        setMeta({ loading: false });
        throw e;
    }
}

export async function refreshTasks() {
    const tasks = await loadAllTasks();
    const current = taskState.selectedId;
    if (current && taskState.get(current))
        taskState.select(current, { showLoading: false });
    return tasks;
}

/* ---------------- single task ---------------- */

export async function loadTask(id) {
    if (taskState.selectedId === id) return taskState.getSelected();

    const cached = taskState.get(id);
    taskState.select(id, { showLoading: !cached });

    try {
        const { task } = await TaskAPI.fetchTask(id);
        taskState.setEntity(task); // update state
        return task;
    } catch (e) {
        taskState.showFlash("error", e.message || "Failed to load task");
        throw e;
    } finally {
        setMeta({ loading: false });
    }
}

/* ---------------- mutations ---------------- */

export async function createTask(formData) {
    setMeta({ updating: true });

    try {
        const { task, message } = await TaskAPI.createTask(formData);
        taskState.addAndSelect(task); // add + select properly
        taskState.showFlash("success", message || "Task created");
        return task;
    } catch (e) {
        taskState.showFlash("error", e.message || "Create failed");
        throw e;
    } finally {
        setMeta({ updating: false });
    }
}

export async function updateTask(id, formData) {
    setMeta({ updating: true });

    try {
        const { task, message } = await TaskAPI.updateTask(id, formData);
        taskState.setEntity(task); // update existing task
        taskState.showFlash("success", message || "Task updated");
        return task;
    } catch (e) {
        taskState.showFlash("error", e.message || "Update failed");
        throw e;
    } finally {
        setMeta({ updating: false });
    }
}

export async function deleteTask(id) {
    setMeta({ deleting: true });

    try {
        const { message } = await TaskAPI.deleteTask(id);
        taskState.delete(id);
        taskState.showFlash("success", message || "Task deleted");
    } catch (e) {
        taskState.showFlash("error", e.message || "Delete failed");
        throw e;
    } finally {
        setMeta({ deleting: false });
    }
}

/* ---------------- misc ---------------- */

export async function markComplete(id) {
    setMeta({ updating: true });

    try {
        const { task, message } = await TaskAPI.markAsCompleteTask(id);
        taskState.setEntity(task);
        taskState.showFlash("success", message || "Task completed");
        return task;
    } finally {
        setMeta({ updating: false });
    }
}

export async function reorderTasks(ids) {
    try {
        const { message } = await TaskAPI.reorderTasks(ids);
        taskState.showFlash("success", message || "Tasks reordered");
    } catch (e) {
        taskState.showFlash("error", e.message || "Reorder failed");
        throw e;
    }
}

/* ---------------- getters ---------------- */

export const getCurrentTask = () => taskState.getSelected();
export const isTaskSelected = (id) => taskState.selectedId === id;
