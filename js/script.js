/* 
    Add Js Here blud
*/
const btn = document.querySelectorAll(".bar-button");

btn.forEach((btn) => { 

    btn.addEventListener("mousemove", (e) => {
    const rct = btn.getBoundingClientRect();

    // anchor point Bro hello
        const x = e.clientX - rct.left - rct.width / 2;
        const y = e.clientY - rct.top - rct.height / 2;

        btn.style.setProperty("--btx", `${x * 0.3}px`);
        btn.style.setProperty("--bty", `${y * 0.3}px`);
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.setProperty("--btx", "0px");
        btn.style.setProperty("--bty", "0px");
    });
})