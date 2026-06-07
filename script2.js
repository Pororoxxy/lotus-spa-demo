document.getElementById("registerform").addEventListener("submit", function(e){
  e.preventDefault

  const name = document.querySelector("#name").value.trim();
  const age = parseInt (document.querySelector("#age").value);
  const gender = document.querySelector('input[name="gender"]:checked');
  const bloodtype = document.querySelector("#bloodtype").value
  const phonenum = document.querySelector("#phonenum").value.trim();
  const terms = document.querySelector("#terms").checked

  if(name.length<=4)return alert("Must be more than 4 letters");
  if(isNaN(age) || age<17 || age>65) return alert("Must be between");
  if(!gender) return alert("pick one");
  if(!bloodtype) return alert("pick one");
  if(!terms)return alert("You must agree to the Terms & Conditions!");
  if(phonenum.length<7)return alert("pick one");

  alert("regis success")
  form.reset();
})