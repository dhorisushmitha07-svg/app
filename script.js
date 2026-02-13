// Array to store donors
let donors = [];

// Form Event
document.getElementById("donorForm").addEventListener("submit", function(event) {

    event.preventDefault(); // prevent page reload

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let blood = document.getElementById("bloodGroup").value;

    // Basic validation
    if (name === "" || email === "" || blood === "Select Blood Group") {
        alert("Please fill all fields");
        return;
    }

    // Create object
    let donor = {
        name: name,
        email: email,
        blood: blood
    };

    // Add to array
    donors.push(donor);

    // Display updated list
    displayDonors();

    // Clear form
    this.reset();
});


// Display Function
function displayDonors() {

    let list = document.getElementById("donorList");
    list.innerHTML = "";

    donors.forEach(function(donor, index) {

        let li = document.createElement("li");
        li.className = "list-group-item";

        li.innerHTML = donor.name + " - " + donor.blood +
        " <button class='btn btn-sm btn-danger float-end' onclick='removeDonor(" + index + ")'>Delete</button>";

        list.appendChild(li);
    });
}


// Remove donor (splice method)
function removeDonor(index) {
    donors.splice(index, 1);
    displayDonors();
}


// Bootstrap Modal
function openModal() {
    let modal = new bootstrap.Modal(document.getElementById("infoModal"));
    modal.show();
}


// Fetch API example (HTTP + JSON)
fetch("https://jsonplaceholder.typicode.com/users")
.then(function(response) {
    return response.json();
})
.then(function(data) {
    console.log("Sample API Data:", data);
});