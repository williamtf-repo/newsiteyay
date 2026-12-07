/* 
    Add Js Here blud
*/

const cursor = document.querySelector(".cursor");

let mouseX = 0;
let mouseY = 0;

let cursorX = 0;
let cursorY = 0;

window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function cursorAnim() {
    cursorX += (mouseX - cursorX) * 0.25;
    cursorY += (mouseX - cursorX) * 0.25;

    cursor.style.transform = 'translate3d(${cursorX}px, ${cursorY}px, 0)';

    requestAnimationFrame(cursorAnim)
}
cursorAnim();

const btn = document.querySelectorAll(".bar-button");

btn.forEach((btn) => { 

    btn.addEventListener("mousemove", (e) => {
    const rct = btn.getBoundingClientRect();

    // anchor point Bro hello
        const x = e.clientX - rct.left - rct.width / 2;
        const y = e.clientY - rct.top - rct.height / 2;

        btn.style.setProperty("--btx", `${x * 0.3}px`);
        btn.style.setProperty("--bty", `${y * 0.3}px`);
        btn.classList.toggle("z-40");
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.setProperty("--btx", "0px");
        btn.style.setProperty("--bty", "0px");
        btn.classList.toggle("z-40");
    });
})