const elNam = document.getElementById("nam");
const elThang = document.getElementById("thang");
const elNgay = document.getElementById("ngay");
const elThu = document.getElementById("thu");
const elLoiChao = document.getElementById("loi-chao");

function layLoiChaoTheoGio() {
  const gio = new Date().getHours();
  if (gio < 12) return "Chào buổi sáng!";
  if (gio < 18) return "Chào buổi chiều!";
  return "Chào buổi tối!";
}

elLoiChao.textContent = layLoiChaoTheoGio();