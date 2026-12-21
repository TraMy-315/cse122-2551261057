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
const form = document.getElementById("form-lich");
const inputNgay = document.getElementById("input-ngay");
const inputThang = document.getElementById("input-thang");
const inputNam = document.getElementById("input-nam");

function capNhatLich(ngay, thang, nam) {
  const date = new Date(nam, thang - 1, ngay);
  const hopLe =
    date.getFullYear() === nam &&
    date.getMonth() === thang - 1 &&
    date.getDate() === ngay;

  if (!hopLe) {
    alert("Ngày / Tháng / Năm không hợp lệ!");
    return;
  }

  const thuFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });
  let thuText = thuFormatter.format(date);
  thuText = thuText.charAt(0).toUpperCase() + thuText.slice(1);

  elNam.textContent = String(nam);
  elThang.textContent = `Tháng ${thang}`;
  elNgay.textContent = String(ngay);
  elThu.textContent = thuText;
  elLoiChao.textContent = layLoiChaoTheoGio();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  capNhatLich(
    Number(inputNgay.value),
    Number(inputThang.value),
    Number(inputNam.value)
  );
});