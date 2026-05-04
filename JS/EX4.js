const xuLyDan = 4.5;
const caoCapDan = 7.5;
const ketNoiDan = 20.5;
const xuLyDN = 15;
const caoCapDN = 50;

function hienKetNoi() {
  let khachHang = document.getElementById("khachHang").value;
  let kenhKetNoi = document.getElementById("kenhKetNoi");
  if (khachHang === "doanhnghiep") {
    kenhKetNoi.style.display = "block";
  } else {
    kenhKetNoi.style.display = "none";
  }
}

function tienCap() {
  let khachHang = document.getElementById("khachHang").value;
  let maKhachHang = document.getElementById("maKhachHang").value * 1;
  let kenhCaoCap = document.getElementById("kenhCaoCap").value * 1;
  let kenhKetNoi = document.getElementById("kenhKetNoi").value * 1;

  let divInfo_4 = document.getElementById("divInfo_4");
  let rs_4 = 0;
  if (khachHang === "doanhnghiep") {
    if (kenhKetNoi <= 10) {
      rs_4 = xuLyDN + 75 + caoCapDN * kenhCaoCap;
    } else if (kenhKetNoi > 10) {
      rs_4 = xuLyDN + 75 + (kenhKetNoi - 10) * 5 + caoCapDN * kenhCaoCap;
    }
  } else if (khachHang === "nhadan") {
    rs_4 = xuLyDan + ketNoiDan + caoCapDan * kenhCaoCap;
  }
  divInfo_4.innerHTML = `Mã Khách Hàng : ${maKhachHang} ; Tiền Cáp : ${rs_4}$`;
  divInfo_4.classList.add("showInfo");
}
