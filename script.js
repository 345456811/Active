// 等待 DOM 加载完成
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("helloBtn");
  button.addEventListener("click", () => {
    alert("你好！欢迎来到我的网站 🎉");
  });
});
