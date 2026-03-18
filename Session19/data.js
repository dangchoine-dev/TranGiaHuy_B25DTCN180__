let form = document.getElementById("contact-form")
let nameInput = document.getElementById("contact-name")
let phoneInput = document.getElementById("contact-phone")
let emailInput = document.getElementById("contact-email")
let tbody = document.getElementById("contact-tbody")
let btn = form.querySelector("button")
let editIndex = -1
let list = []
function getDataFromTable() {
  let rows = tbody.querySelectorAll("tr")
  list = []
  rows.forEach(row => {
    let tds = row.children
    list.push({
      name: tds[1].innerText,
      phone: tds[2].innerText,
      email: tds[3].innerText
    })
  })
}
function render() {
  tbody.innerHTML = ""
  list.forEach((item, index) => {
    let tr = document.createElement("tr")
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${item.name}</td>
      <td>${item.phone}</td>
      <td>${item.email}</td>
      <td>
        <div class="action-buttons">
          <button class="btn-edit">Sửa</button>
          <button class="btn-delete">Xóa</button>
        </div>
      </td>
    `
    tbody.appendChild(tr)
  })
  addEvents()
}
function addEvents() {
  let editBtns = document.querySelectorAll(".btn-edit")
  let deleteBtns = document.querySelectorAll(".btn-delete")

  editBtns.forEach((btnEdit, index) => {
    btnEdit.onclick = function () {
      let item = list[index]
      nameInput.value = item.name
      phoneInput.value = item.phone
      emailInput.value = item.email
      editIndex = index
      btn.innerText = "Cập nhật"
    }
  })
  deleteBtns.forEach((btnDelete, index) => {
    btnDelete.onclick = function () {
      let check = confirm("Bạn có chắc chắn muốn xóa?")
      if (check) {
        list.splice(index, 1)
        alert("Xóa thành công!")
        render()
      }
    }
  })
}
form.onsubmit = function (e) {
  e.preventDefault()
  let name = nameInput.value.trim()
  let phone = phoneInput.value.trim()
  let email = emailInput.value.trim()
  if (name === "") {
    alert("Tên không được để trống!")
    return
  }
  if (name.length < 3) {
    alert("Tên phải có ít nhất 3 ký tự!")
    return
  }
  if (phone === "") {
    alert("Số điện thoại không được để trống")
    return
  }
  if (isNaN(phone) || phone.length < 9) {
    alert("Số điện thoại tối thiểu phải 10 số")
    return
  }
  if (email === "") {
    alert("Gmail không được để trống")
    return
  }
  if (editIndex === -1) {
    list.push({ name, phone, email })
  } else {
    list[editIndex] = { name, phone, email }
    editIndex = -1
    btn.innerText = "cập nhật"
    alert("Cập nhật thành công!")
  }
  form.reset()
  render()
}
getDataFromTable()
render()