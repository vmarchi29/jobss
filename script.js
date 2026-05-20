const darkmode = document.querySelector(".darkmode");
if (localStorage.getItem("darkmode") === "enabled") {
    document.body.classList.add("drk");
}

darkmode.addEventListener("click", () => {
    document.body.classList.toggle("drk");
    if (document.body.classList.contains("drk")) {
        localStorage.setItem("darkmode", "enabled");
    } else {
        localStorage.setItem("darkmode", "disabled");
    }
});