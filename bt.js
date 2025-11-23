const mySlideshowEl = document.querySelector("#my-slideshow");
const slideEls = document.querySelectorAll(".slide");
const totalSlides = slideEls.length;
let currentSlideIndex = 0;

// chuyển silde cụ thể
function showSlide(index) {
  // 1. Ẩn slide hiện tại
  const currentActiveSlide = document.querySelector(".slide.active");
  if (currentActiveSlide) {
    currentActiveSlide.classList.remove("active");
  }

  // 2. Cập nhật index (tính năng lặp vô tận)
  currentSlideIndex = index;
  if (currentSlideIndex >= totalSlides) {
    currentSlideIndex = 0;
  } else if (currentSlideIndex < 0) {
    currentSlideIndex = totalSlides - 1;
  }

  // 3. Hiển thị slide mới
  slideEls[currentSlideIndex].classList.add("active");

  // 4. Cập nhật trạng thái các nút nhỏ (dot indicators)
  updateDotsStatus();
}

//   cập nhật trạng thái nút
function updateDotsStatus() {
  const dots = document.querySelectorAll(".nav-dot");
  dots.forEach((dot, index) => {
    dot.classList.remove("active");
    if (index === currentSlideIndex) {
      dot.classList.add("active");
    }
  });
}

//   tạo nút trái phải

const leftButton = document.createElement("button");
leftButton.textContent = "❮";
leftButton.classList.add("nav-arrow", "left");
leftButton.addEventListener("click", () => showSlide(currentSlideIndex - 1)); // Gọi hàm prevSlide inline
mySlideshowEl.appendChild(leftButton);

const rightButton = document.createElement("button");
rightButton.textContent = "❯";
rightButton.classList.add("nav-arrow", "right");
rightButton.addEventListener("click", () => showSlide(currentSlideIndex + 1)); // Gọi hàm nextSlide inline
mySlideshowEl.appendChild(rightButton);

// tạo các nút nhỏ

const dotsContainer = document.createElement("div");
dotsContainer.classList.add("nav-dots-container");

for (let i = 0; i < totalSlides; i++) {
  const dotButton = document.createElement("button");
  dotButton.classList.add("nav-dot");

  // Khi bấm vào dot nào thì chuyển đến đúng slide đó
  dotButton.addEventListener("click", function () {
    showSlide(i);
  });

  dotsContainer.appendChild(dotButton);
}

// Thêm container chứa các chấm vào slideshow chính
mySlideshowEl.appendChild(dotsContainer);

// khởi tạo
// Hiển thị slide đầu tiên khi tải trang
showSlide(0);
