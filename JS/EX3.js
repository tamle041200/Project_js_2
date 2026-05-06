/**
 * Đầu vào : nhập tên, tổng thu nhập, số người phụ thuộc
 * Xử lý :
 * Tạo biến fullName để nhập tên vào
 * Tạo biến thuNhapNam để nhập vào
 * Tạo biến phuThuoc để nhập vào
 * Tạo biến chiuThue = thuNhapNam - 4000000 - phuThuoc * 1600000
 * Tạo biến tienThue
 * Xét điều kiện theo hình và theo lũy tiến để tính tienThue
 * Đầu ra : in kết quả ra màn hình
 *
 */

function thue() {
  let fullName = document.getElementById("fullName").value;
  let thuNhapNam = document.getElementById("thuNhapNam").value * 1;
  let phuThuoc = document.getElementById("phuThuoc").value * 1;
  let divInfo_3 = document.getElementById("divInfo_3");
  let chiuThue = thuNhapNam - 4000000 - phuThuoc * 1600000;
  let tienThue = 0;
  if (chiuThue > 0 && chiuThue <= 60000000) {
    tienThue = chiuThue * 0.05;
  } else if (chiuThue > 60000000 && chiuThue <= 120000000) {
    tienThue = 60000000 * 0.05 + (chiuThue - 60000000) * 0.1;
  } else if (chiuThue > 120000000 && chiuThue <= 210000000) {
    tienThue = 60000000 * 0.05 + 60000000 * 0.1 + (chiuThue - 120000000) * 0.15;
  } else if (chiuThue > 210000000 && chiuThue <= 384000000) {
    tienThue =
      60000000 * 0.05 +
      60000000 * 0.1 +
      90000000 * 0.15 +
      (chiuThue - 210000000) * 0.2;
  } else if (chiuThue > 384000000 && chiuThue <= 624000000) {
    tienThue =
      60000000 * 0.05 +
      60000000 * 0.1 +
      90000000 * 0.15 +
      174000000 * 0.2 +
      (chiuThue - 384000000) * 0.25;
  } else if (chiuThue > 624000000 && chiuThue <= 960000000) {
    tienThue =
      60000000 * 0.05 +
      60000000 * 0.1 +
      90000000 * 0.15 +
      174000000 * 0.2 +
      240000000 * 0.25 +
      (chiuThue - 624000000) * 0.3;
  } else if (chiuThue > 960000000) {
    tienThue =
      60000000 * 0.05 +
      60000000 * 0.1 +
      90000000 * 0.15 +
      174000000 * 0.2 +
      240000000 * 0.25 +
      336000000 * 0.3 +
      (chiuThue - 960000000) * 0.35;
  }
  divInfo_3.innerHTML = ` Họ và Tên : ${fullName} ; Tiền thuế thu nhập cá nhân : ${tienThue} VNĐ`;
  divInfo_3.classList.add("showInfo");
}
