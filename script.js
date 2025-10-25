const nameScreen = document.getElementById("name-screen");
const welcomeScreen = document.getElementById("welcome-screen");
const usernameInput = document.getElementById("username");
const enterBtn = document.getElementById("enter-btn");
const welcomeText = document.getElementById("welcome-text");
const userNameSpan = document.getElementById("user-name");
const body = document.body;

const sections = document.querySelectorAll("main section");
const circleBtns = document.querySelectorAll(".circle-btn");
const themeToggle = document.querySelector(".theme-toggle");

let username = "";

enterBtn.addEventListener("click", () => {
  const val = usernameInput.value.trim();
  if (!val) return alert("يرجى إدخال الاسم");
  username = val;
  userNameSpan.textContent = username;
  nameScreen.style.display = "none";
  welcomeScreen.style.display = "flex";
  let msgs = [
    "أهلا بك ، انت الآن في موقع Emizia الرسمي",
    "تصفح بسهولة واستخدم برامجنا مجانا",
    "إذا وجدت بأن هناك صفحات فارغة فهي قد تكون قيد التعديل أو الانشاء"
  ];
  let i = 0;
  function showMsg() {
    welcomeText.textContent = msgs[i];
    welcomeText.style.opacity = 1;
    setTimeout(() => {
      welcomeText.style.opacity = 0;
      i++;
      if (i < msgs.length) setTimeout(showMsg, 500);
      else setTimeout(() => {
        welcomeScreen.style.display = "none";
        sections.forEach(s => s.classList.remove("active"));
        document.getElementById("home").classList.add("active");
      }, 500);
    }, 2500);
  }
  showMsg();
});

// تبديل الثيم
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
});

// الانتقال بين الصفحات
circleBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    sections.forEach(s => s.classList.remove("active"));
    document.getElementById(btn.dataset.section).classList.add("active");
  });
});
