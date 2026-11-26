function tinhSoNgay() {
  const thang = parseInt(document.getElementById("thang").value, 10);
  const out = document.getElementById("ket_qua_ngay");

  switch (thang) {
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
      out.textContent = `Tháng ${thang} có 31 ngày`;
      break;
    case 4:
    case 6:
    case 9:
    case 11:
      out.textContent = `Tháng ${thang} có 30 ngày`;
      break;
    case 2:
      out.textContent = "Tháng 2 có 28 hoặc 29 ngày";
      break;
    default:
      out.textContent = "Vui lòng nhập tháng hợp lệ từ 1 đến 12.";
  }
}