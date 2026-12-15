document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("frmClb");
  const ketQua = document.getElementById("ketQua");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const hoTen = document.getElementById("hoTen").value.trim();
    const masv = document.getElementById("masv").value.trim();
    const lop = document.getElementById("lop").value;
    const kyNangEl = form.querySelector('input[name="kn"]:checked');
    const kyNang = kyNangEl ? kyNangEl.value : "";

    ketQua.textContent = `Đăng ký thành công: ${hoTen} (${masv} - ${lop}) | Kỹ năng: ${kyNang}`;
    ketQua.classList.remove("d-none");
  });

  form.addEventListener("reset", () => {
    ketQua.classList.add("d-none");
    ketQua.textContent = "";
  });
});