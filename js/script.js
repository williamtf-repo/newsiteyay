/* 
    Add Js Here blud
*/
const btn = document.querySelector(".bar-button");

btn.addEventListener("mousemove", (e) => {
  const rct = btn.getBoundingClientRect();

// anchor point
  const x = e.clientX - rct.left - rect.width / 2;
  const y = e.clientY - rct.top - rect.height / 2;

  btn.style.setProperty("--btx", `${x * 0.3}px`);
  btn.style.setProperty("--bty", `${y * 0.3}px`);
});

btn.addEventListener("mouseleave", () => {
  btn.style.setProperty("--btx", "0px");
  btn.style.setProperty("--bty", "0px");
});