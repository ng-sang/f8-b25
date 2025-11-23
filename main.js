const btn = document.querySelector("button");
const boxEL = document.querySelector(".box");
const Lx = btn.offsetLeft;
const Ly = btn.offsetTop;

const LxBox = boxEL.offsetLeft;
const LyBox = boxEL.offsetTop;
console.log(LxBox, LyBox);

const bgro = boxEL.style.backgroundColor;

const handleDrag = (event) => {
  const mouseX = event.clientX;
  const mouseY = event.clientY;

  const btnWidth = btn.offsetWidth;
  const btnHeight = btn.offsetHeight;

  const newLeft = mouseX - btnWidth / 2;
  const newTop = mouseY - btnHeight / 2;

  btn.style.position = "absolute";
  btn.style.zIndex = 1000;
  btn.style.left = `${newLeft}px`;
  btn.style.top = `${newTop}px`;
  boxEL.style.backgroundColor = "yellow";
};

const handleMouseup = () => {
  document.removeEventListener("mousemove", handleDrag);
  if (
    btn.style.left < `${LxBox}px` ||
    btn.style.left > `${LxBox + boxEL.offsetWidth - btn.offsetWidth}px` ||
    btn.style.top < `${LyBox}px` ||
    btn.style.top > `${LyBox + boxEL.offsetHeight - btn.offsetHeight}px`
  ) {
    btn.style.left = `${Lx}px`;
    btn.style.top = `${Ly}px`;
    boxEL.style.backgroundColor = `${bgro}`;
  } else {
    console.log(boxEL.offsetTop, boxEL.clientHeight);

    btn.style.left = `${
      boxEL.offsetLeft + boxEL.clientWidth - btn.clientWidth - 2
    }px`;
    btn.style.top = `${
      boxEL.offsetTop + boxEL.clientHeight - btn.clientHeight - 2
    }px`;
    boxEL.style.backgroundColor = "red";
  }
};

const handleMouseDown = (e) => {
  if (e.button !== 0) {
    return;
  }
  boxEL.style.backgroundColor = "red";
  document.addEventListener("mousemove", handleDrag);
};

btn.addEventListener("mousedown", handleMouseDown);
document.addEventListener("mouseup", handleMouseup);
