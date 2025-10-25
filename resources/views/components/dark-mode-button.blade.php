<div id="darkToggle"
    class="dark_mode_container w-[60px] h-[30px] shadow-lg bg-[#f1f0f0] dark:bg-[#333] rounded-3xl flex items-center cursor-pointer transition-colors duration-300">
    <div
        class="circle bg-[#713deb] dark:bg-white w-[20px] h-[20px] rounded-full ml-[4px] transition-transform duration-300">
    </div>
</div>


<script>
    const container = document.getElementById("darkToggle");
    const circle = container.querySelector(".circle");

    const savedTheme = localStorage.getItem('theme');
    let isDark =
        savedTheme === "dark" ||
        (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches);

    document.documentElement.classList.toggle("dark", isDark);
    circle.style.transform = isDark ? "translateX(33px)" : "translateX(0)";


    container.addEventListener("click", () => {
        isDark = !isDark;
        document.documentElement.classList.toggle('dark');
        circle.style.transform = isDark ? "translateX(33px)" : "translateX(0)";
        localStorage.setItem("theme", isDark ? "dark" : "light");

    });
</script>
