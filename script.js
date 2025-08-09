function createToaster(config) {
    return function (norification) {
        const div = document.createElement("div");
        div.textContent = norification;
        div.className = `bg-gray-500 text-white px-4 py-2 rounded shadow-lg text-center pointer-events-none z-50 select-none`;
        document.querySelector(".parent").appendChild(div)

        document.querySelector(".parent").className += `${config.positionX === "left" ? " left-5" : " right-5"} ${config.positionY === "top" ? " top-5" : " bottom-5"}`
        const Delay = setTimeout(() => {
            document.querySelector(".parent").removeChild(div);
            clearTimeout(Delay)
        }, config.duration * 1000);
    }
}

let toaster = createToaster({
    positionX: "left",
    positionY: "top",
    duration: 3,
});

toaster("Download done✅");
toaster("Download(1) done✅");

// extra line added