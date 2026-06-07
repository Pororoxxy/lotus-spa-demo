const form = document.getElementById("donorForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("fullname").value.trim();
    const age = parseInt(document.getElementById("age").value);
    const phone = document.getElementById("phone").value.trim();
    const gender = document.querySelector('input[name="gender"]:checked');
    const blood = document.getElementById("blood").value;
    const terms = document.getElementById("terms").checked;

    if (name.length <= 4) return alert("Full name must be more than 4 letters!");
    if (isNaN(age) || age < 17 || age > 65) return alert("Age must be between 17 - 65!");
    if (!gender) return alert("Please select gender!");
    if (!blood) return alert("Please select blood type!");
    if (phone.length < 7) return alert("Phone number must be more than 6 digits!");
    if (!terms) return alert("You must agree to the Terms & Conditions!");

    alert("Registration Successful! ✅");
    form.reset();
  });
}

document.getElementById("registerform").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.querySelector('#fullname').value.trim();
  const age = parseInt(document.querySelector('#age').value);
  const gender = document.querySelector('input[name="gender"]:checked');
  const bloodtype = document.querySelector('#bloodtype').value;
  const phonenumber = document.querySelector('#phonenumber').value.trim();
  const terms = document.querySelector('#terms').checked;

  if (name.length <= 4) return alert("Full name must be more than 4 letters!");
  if (isNaN(age) || age < 17 || age > 65) return alert("Age must be between 17 - 65!");
  if (!gender) return alert("Please select gender!");
  if (bloodtype === "none") return alert("Please select blood type!");
  if (phonenumber.length < 7) return alert("Phone number must be more than 6 digits!");
  if (!terms) return alert("You must agree to the Terms & Conditions!");

  alert("Registration Successful! ✅");
  form.reset();
});