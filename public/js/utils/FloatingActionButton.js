export default class FloatingActionButton {
    static toggle(force = null) {
        const menu = document.getElementById("fab-menu");
        if (force === true) menu.classList.remove("hidden");
        else if (force === false) menu.classList.add("hidden");
        else menu.classList.toggle("hidden");
    }
}
