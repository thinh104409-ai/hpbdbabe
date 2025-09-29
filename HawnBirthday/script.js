const images = [];
for (let i = 1; i <= 30; i++) {
  images.push(`images/${i}.jpg`);
}

const correctPassword = "12102003"; // 🔑 mật khẩu bạn muốn

function askPassword() {
  document.getElementById("startBtn").style.display = "none";
  document.getElementById("passwordBox").style.display = "block";

  // phát nhạc khi mở quà
  const music = document.getElementById("HawnBirthday");
  music.play();
}

function checkPassword() {
  const input = document.getElementById("passwordInput").value;
  if (input === correctPassword) {
    document.getElementById("passwordBox").style.display = "none";
    showCard();
  } else {
    alert("Sai mật khẩu rồi 😝");
  }
}

function showCard() {
  const card = document.getElementById("card");
  const cardText = document.getElementById("cardText");

  card.style.display = "block";

  // hiệu ứng gõ chữ (typing)
  const message = "Chúc mừng sinh nhật tình yêu của anh 💖. Bất ngờ không bé yêu của anh , hôm nay là ngày sinh nhật của em anh chúc Hằng luôn luôn khỏe mạnh , công việc thuận lợi không có bị áp lực từ phía nào hết. Đặc biệt là phải luôn vui vẻ xinh tươi như hôm nay nha em. Nên nhớ chồng iu em lắm á và sẽ luôn là người đồng hành cùng em những lúc vui và lúc bùn , anh sẽ là 1 phần không thể thiếu trong cuộc sống của em ạ. Một lần nữa chúc Hằng của anh sang tuổi mới thật là bùng lổ nha em .Iuuuuuuuuu 💕💕💕";
  let i = 0;
  cardText.innerHTML = "";

  function typing() {
    if (i < message.length) {
      cardText.innerHTML += message.charAt(i);
      i++;
      setTimeout(typing, 60);
    }
  }
  typing();
}

function showGallery() {
  const gallery = document.getElementById("gallery");
  gallery.innerHTML = "";

  images.forEach((src, index) => {
    const img = document.createElement("img");
    img.src = src;
    img.className = "gallery-img";
    img.style.animationDelay = `${index * 0.1}s`;
    gallery.appendChild(img);
  });

  gallery.style.display = "grid";

  // Bắt đầu hiệu ứng tim rơi
  startHearts();
}

function startHearts() {
  const container = document.getElementById("hearts-container");
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 20 + "px";
    heart.style.animationDuration = (Math.random() * 3 + 2) + "s";

    container.appendChild(heart);
    setTimeout(() => {
      heart.remove();
    }, 5000);
  }, 300);
}