// sortableTasks.js
import Sortable from "sortablejs";
import Flash from "../utils/FlashMessage.js";
import taskState from "../domain/tasks/TaskState.js";

export function setupTaskSorting() {
    const list = document.getElementById("sortable-list");
    if (!list) return;

    const reorderUrl = list.dataset.url;
    const csrfToken = list.dataset.csrf;
    const isSortable = list.dataset.sortable === "true";
    if (!isSortable) return;

    let initialOrder = Array.from(list.querySelectorAll("li")).map(
        (ele, index) => ({ id: ele.dataset.id, position: index + 1 })
    );

    new Sortable(list, {
        animation: 150,
        ghostClass: "bg-yellow-100",

        onEnd() {
            const newOrder = Array.from(list.querySelectorAll("li")).map(
                (ele, index) => ({ id: ele.dataset.id, position: index + 1 })
            );

            const changed = newOrder.some(
                (item, i) => item.id !== initialOrder[i]?.id
            );

            if (!changed) return;

            // 1️⃣ Update taskState WITHOUT clearing the DOM
            // Keep the current DOM order, only update the internal entities map
            const entitiesMap = new Map(taskState.entities);
            newOrder.forEach((item, index) => {
                const entity = entitiesMap.get(item.id);
                if (entity) entity._position = index + 1; // optional
            });

            // 2️⃣ Update server
            fetch(reorderUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRF-TOKEN": csrfToken,
                },
                body: JSON.stringify({ order: newOrder }),
            })
                .then((res) => {
                    if (!res.ok) throw new Error("Request failed");
                    return res.json();
                })
                .then(() => {
                    taskState.showFlash("success", "✓ Task order updated");
                    initialOrder = [...newOrder];
                })
                .catch(() => {
                    taskState.showFlash("error", "Failed to save order");
                });
        },
    });
}
