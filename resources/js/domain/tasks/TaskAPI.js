// domain/tasks/TaskAPI.js
import {
    apiRequest,
    patchRequest,
    deleteRequest,
} from "../../utils/apiHelpers.js";

const csrf = document.querySelector('meta[name="csrf-token"]')?.content || "";

/* ---------- reads ---------- */

export const fetchAllTasks = () => apiRequest("/tasks/json/all");

export const fetchTask = (id) => apiRequest(`/tasks/show/${id}`);

/* ---------- writes ---------- */

export const createTask = (formData) =>
    apiRequest("/tasks/store", {
        method: "POST",
        headers: { "X-CSRF-TOKEN": csrf },
        body: formData,
    });

export const updateTask = (id, formData) =>
    apiRequest(`/tasks/update/${id}`, {
        method: "POST",
        // headers: { "X-CSRF-TOKEN": csrf },
        body: formData,
    });

export const deleteTask = (id) => deleteRequest(`/tasks/delete/${id}`, csrf);

export const markAsCompleteTask = (id) =>
    patchRequest(`/tasks/status-update/${id}`, { status: "done" }, csrf);

export const reorderTasks = (order) =>
    apiRequest("/tasks/reorder", {
        method: "POST",
        headers: {
            "X-CSRF-TOKEN": csrf,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ order }),
    });
