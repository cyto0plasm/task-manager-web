import { $, setText } from "../utils/domHelpers.js";
export function setupDescriptionToggle() {
    const desc = $("#task-description");
    const btn = $("#toggleDescription");
    if (!desc || !btn) return;

    let expanded = false;
    const lineClamp = 3;

    const check = () => {
        const lineHeight = parseFloat(getComputedStyle(desc).lineHeight);
        btn.classList.toggle(
            "hidden",
            desc.scrollHeight <= lineHeight * lineClamp
        );
    };

    new MutationObserver(check).observe(desc, {
        childList: true,
        subtree: true,
    });
    window.addEventListener("resize", check);
    check();

    btn.addEventListener("click", () => {
        expanded = !expanded;
        desc.classList.toggle("line-clamp-3", !expanded);
        setText("#toggleDescription", expanded ? "Show less" : "Show more");
        if (!expanded)
            desc.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
}
