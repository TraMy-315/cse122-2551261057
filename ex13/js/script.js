function layTenAnh(so) {
  return "images/0" + so + ".gif";
}

function capNhat() {
  const now = new Date();
  const gio = now.getHours();
  const phut = now.getMinutes();
  const giay = now.getSeconds();

  document.getElementById("h1").src = layTenAnh(Math.floor(gio / 10));
  document.getElementById("h2").src = layTenAnh(gio % 10);

  document.getElementById("m1").src = layTenAnh(Math.floor(phut / 10));
  document.getElementById("m2").src = layTenAnh(phut % 10);

  document.getElementById("s1").src = layTenAnh(Math.floor(giay / 10));
  document.getElementById("s2").src = layTenAnh(giay % 10);

  const greetingEl = document.getElementById("greeting");
  if (gio < 12) {
    greetingEl.textContent = "Chào buổi sáng";
  } else if (gio < 18) {
    greetingEl.textContent = "Chào buổi chiều";
  } else {
    greetingEl.textContent = "Chào buổi tối";
  }
}

capNhat();
setInterval(capNhat, 1000);