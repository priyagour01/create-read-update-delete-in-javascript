// CREATE DATA
let users = JSON.parse(localStorage.getItem("users")) || [];
let editIndex = null;
document.getElementById("userForm").addEventListener("submit", (e) => {
    e.preventDefault();

    let name = document.getElementById("name").value ;
    let email = document.getElementById("email").value ;
    let contact = document.getElementById("contact").value ;
    let age = document.getElementById("age").value ;
    let course = document.getElementById("course").value ;
    let image = document.getElementById("image").value ;

    let newUser = { name, email, contact, age, course, image };
    // 👇 UPDATE CONDITION FIX
            if (editIndex === null) {
                users.push(newUser);
                alert("User Data Added Successfully!");
            } else {
                users[editIndex] = newUser;
                editIndex = null;
                document.getElementById("btn").textContent = "Data Save";
                alert("User Data Updated Successfully!");
            }

    localStorage.setItem("users",JSON.stringify(users));
    displayUser();
    document.getElementById("userForm").reset();
});

// READ DATA
function displayUser () {
    let tbody =document.getElementById("userList");
    tbody.innerHTML = "";
    users.forEach((user, index)=> {
        tbody.innerHTML += `
        <tr>
          <td>${ index + 1 }</td>
          <td>${ user.name }</td>
          <td>${ user.email }</td>
          <td>${ user.contact }</td>
          <td>${ user.age }</td>
          <td>${ user.course }</td>
          <td>${ user.image }</td>
          <td>
            <button onclick="editUser(${index})">Edit</button>
            <button onclick="deleteUser(${index})">Delete</button>
          </td>
        </tr>
        `;
    });
}
displayUser();

// UPDATE DATA
function editUser(index) {
   let user = users[index];
   document.getElementById("name").value = user.name
   document.getElementById("email").value = user.email
   document.getElementById("contact").value = user.contact
   document.getElementById("age").value = user.age
   document.getElementById("course").value = user.course
//    document.getElementById("image").value = user.image

   editIndex = index;
   document.getElementById("btn").textContent = "Update Data";
};

// delete 
function deleteUser(index) {
    if (confirm("are you sure delete")) {
        users.splice(index, 1);
        localStorage.setItem("users", JSON.stringify(users));
        displayUser();
        alert("User data successfully!")
    }

}
