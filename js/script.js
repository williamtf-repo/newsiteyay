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
    cursorY += (mouseY - cursorY) * 0.25;

    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;

    requestAnimationFrame(cursorAnim)
}
cursorAnim();

document.addEventListener("DOMContentLoaded", () => {
    const tabs = document.querySelectorAll('[role"tablist"]')

    tabs.forEach((tablist) => {
        const tabs = tablist.querySelectorAll('[role="tab"]');
        const container = tablist.parentElement;
        const panels = container.querySelectorAll('[role="tabpanel"]')

    function activateTab(selected) {
        tabs.forEach((t) => {
            t.setAttribute("aria-selected", "false");
            t.setAttribute("tabindex", "-1"); //incative tabs

        });

        panels.forEach((p) => {
            p.hidden = true;
        });

        selected.setAttribute("aria-selected", "true");
        selected.removeAttribute("tabindex");

        const targetid = selected.getAttribute("aria-controls");
        const targetp = container.querySelector(`#${targetId}`);
        if (targetp) {
            targetp.hidden = false;
        } 
    }

    tabs.forEach((t) => { //out here cuz the tab in there is for selection and activatetab
        t.addEventListener("click", () => activateTab(tab));
    });

    })
})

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