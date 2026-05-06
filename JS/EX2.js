/**
 * đầu vào : Nhập tên khách hàng và số KW tiêu thụ
 * Xử lý :
 * Tạo biến user , soKW cho người dùng nhập vào
 * Tạo biến kết quả rs_2
 * xét điền kiện soKW <= 50 thì rs_2=soKW*500
 * xét điền kiện 50 < soKW <= 100 thì rs_2=50 * 500 + (soKW - 50) * 650
 * xét điền kiện 100 < soKW <= 200 thì rs_2=50 * 500 + 50 * 650 + (soKW - 100) * 850
 * xét điền kiện 200 < soKW <= 350 thì rs_2= 50 * 500 + 50 * 650 + 100 * 850 + (soKW - 200) * 1100
 * xét điền kiện  soKW > 350 thì rs_2= 50 * 500 + 50 * 650 + 100 * 850 + 150 * 1100 + (soKW - 350) * 1300
 * đầu ra : in kết quả ra màn hình
 */

function tienDien() {
  let user = document.getElementById("user").value;
  let soKW = document.getElementById("soKW").value * 1;
  let divInfo_2 = document.getElementById("divInfo_2");
  let rs_2 = 0;
  if (soKW <= 50) {
    rs_2 = soKW * 500;
  } else if (soKW > 50 && soKW <= 100) {
    rs_2 = 50 * 500 + (soKW - 50) * 650;
  } else if (soKW > 100 && soKW <= 200) {
    rs_2 = 50 * 500 + 50 * 650 + (soKW - 100) * 850;
  } else if (soKW > 200 && soKW <= 350) {
    rs_2 = 50 * 500 + 50 * 650 + 100 * 850 + (soKW - 200) * 1100;
  } else if (soKW > 350) {
    rs_2 = 50 * 500 + 50 * 650 + 100 * 850 + 150 * 1100 + (soKW - 350) * 1300;
  }
  divInfo_2.innerHTML = `Tên khách hàng : ${user} ; Tiền Điện là : ${rs_2}`;
  divInfo_2.classList.add("showInfo");
}
