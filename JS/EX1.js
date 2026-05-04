function tuyenSinh() {
  let khuVuc = document.getElementById("khuVuc").value;
  let doiTuong = document.getElementById("doiTuong").value;
  let mon1 = document.getElementById("mon1").value * 1;
  let mon2 = document.getElementById("mon2").value * 1;
  let mon3 = document.getElementById("mon3").value * 1;
  let diemChuan = document.getElementById("diemChuan").value * 1;
  let divInfo_1 = document.getElementById("divInfo_1");

  if (mon1 === 0 || mon2 === 0 || mon3 === 0) {
    divInfo_1.innerHTML = "Bạn Có Môn 0 Điểm, Bạn Không Đậu";
    divInfo_1.classList.add("showInfo");
    return;
  }
  let diemKhuVuc = 0;
  if (khuVuc === "A") {
    diemKhuVuc = 2;
  } else if (khuVuc === "B") {
    diemKhuVuc = 1;
  } else if (khuVuc === "C") {
    diemKhuVuc = 0.5;
  }
  let diemDoiTuong = 0;
  if (doiTuong === "1") {
    diemDoiTuong = 2.5;
  } else if (doiTuong === "2") {
    diemDoiTuong = 1.5;
  } else if (doiTuong === "3") {
    diemDoiTuong = 1;
  }
  let rs_1 = mon1 + mon2 + mon3 + diemDoiTuong + diemKhuVuc;
  let total_1 = "";
  if (rs_1 >= diemChuan) {
    total_1 = " Đủ điểm đậu";
  } else {
    total_1 = "Không Đủ Điểm Đậu";
  }
  divInfo_1.innerHTML = `${total_1}, Tổng Điểm là : ${rs_1}`;
  divInfo_1.classList.add("showInfo");
}
