import Flash from "../utils/flash.js";

import FloatingActionButton from "../utils/FloatingActionButton.js";
import { initModals } from "../utils/modal.js";

const flash = new Flash();

// export function toggleFabMenu(force = null) {
//     const menu = document.getElementById("fab-menu");
//     if (force === true) menu.classList.remove("hidden");
//     else if (force === false) menu.classList.add("hidden");
//     else menu.classList.toggle("hidden");
// }

document.querySelectorAll("button[data-fab-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => FloatingActionButton.toggle());
});

document.addEventListener("DOMContentLoaded", () => {
    initModals();
    function displayErrors(form, errors) {
        // Remove previous errors
        form.querySelectorAll(".error-message").forEach((el) => el.remove());

        // Loop through errors and show them
        for (const field in errors) {
            const input = form.querySelector(`[name="${field}"]`);
            if (input) {
                const span = document.createElement("span");
                span.className =
                    "error-message text-red-600 text-sm mt-1 block";
                span.textContent = errors[field][0]; // show first error
                input.insertAdjacentElement("afterend", span);
            }
        }
    }

    async function handleFormSubmit(form, modalId, onSuccess) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            const formData = new FormData(form);

            try {
                const res = await fetch(form.action, {
                    method: "POST",
                    headers: {
                        "X-CSRF-TOKEN": document.querySelector(
                            'meta[name="csrf-token"]'
                        ).content,
                    },
                    body: formData,
                });

                if (res.status === 422) {
                    // Validation error
                    const data = await res.json();
                    displayErrors(form, data.errors);
                    return;
                }

                const data = await res.json();

                if (data.success) {
                    closeModal(modalId);
                    if (onSuccess) onSuccess(data);
                } else {
                    // Server-side error
                    const generalError = document.createElement("div");
                    generalError.className =
                        "error-message text-red-600 text-sm mt-2";
                    generalError.textContent =
                        data.message || "Something went wrong";
                    form.prepend(generalError);
                }
            } catch (err) {
                console.error("Unexpected error:", err);
                const generalError = document.createElement("div");
                generalError.className =
                    "error-message text-red-600 text-sm mt-2";
                generalError.textContent = "Unexpected error occurred";
                form.prepend(generalError);
            }
        });
    }

    const projectForm = document.querySelector("#project-modal form");
    if (projectForm) {
        handleFormSubmit(projectForm, "project-modal", (data) => {
            // dynamically update project list in task modal
            const projectList = document.querySelector(
                "#task-modal .project-list"
            );
            if (projectList && data.project) {
                const li = document.createElement("li");
                li.className =
                    "list-none px-2 py-3 rounded-md hover:bg-gray-100 transition-all duration-200 truncate peer-checked:bg-[#6B3EEA] peer-checked:text-white";
                li.textContent = data.project.name;

                const label = document.createElement("label");
                label.className = "block cursor-pointer";
                const input = document.createElement("input");
                input.type = "radio";
                input.name = "project_id";
                input.value = data.project.id;
                input.className = "hidden peer";

                label.appendChild(input);
                label.appendChild(li);
                projectList.appendChild(label);
                flash.show("success", "Project created successfully");
            }
        });
    }

    const taskForm = document.querySelector("#task-modal form");
    if (taskForm) {
        handleFormSubmit(taskForm, "task-modal", (data) => {
            // dynamically update task list if needed
            console.log("New Task created:", data.task);
            const taskList = document.getElementById("sortable-list");
            if (taskList) {
                // Insert the rendered Blade component HTML at the top
                taskList.insertAdjacentHTML("afterbegin", data.taskHtml);
            }

            // Optionally reset the form and show a flash message
            taskForm.reset();
            flash.show("success", "Task created successfully");
            // closeModal('task-modal');
        });
    }
});
