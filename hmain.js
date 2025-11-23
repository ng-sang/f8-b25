//Dom Navigation: Chọn các phần tử khác từ 1 phần tử đã có
//-element.parentElement --> chọn phần tử cha
//-element.children --> chọn phần tử con gần nhất (Danh sách)

//--element.nextElementSibling --> chọn phần tử kế tiếp
//-element.previousElementSiblng --> chọn phần tử phía trước

const btnList = document.querySelectorAll("button");

// btnList.forEach((btn) => {
//   btn.addEventListener("click", () => {
//     const boxEl = btn.parentElement.parentElement;
//     console.log(btn.nextElementSibling);
//   });
// });

const items = document.querySelectorAll("ul li");

items.forEach((item) => {
  item.children[0].addEventListener("click", () => {
    if (item.children[1]) {
      item.children[1].classList.add("show");
    }
  });
});


//math.abs(-1000), tính giá trị tuyệt đối