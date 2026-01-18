let users = JSON.parse(localStorage.getItem("users")) || [];
let trips = JSON.parse(localStorage.getItem("trips")) || [];

if(trips.length === 0){
  for(let i=0;i<30;i++){
    trips.push({
      id:701+i,
      name:`رحلة رقم ${i+1}`,
      seats:30,
      line:"الجامعة - المدينة",
      driver:`السواق ${i+1}`
    });
  }
  localStorage.setItem("trips",JSON.stringify(trips));
}

function register(){
  const name = regName.value.trim();
  const academic = regAcademic.value.trim();
  const phone = regPhone.value.trim();
  const national = regNational.value.trim();
  const pass = regPassword.value.trim();

  if(name.split(" ").length < 3) return registerError.textContent="الاسم ثلاثي";
  if(!academic) return registerError.textContent="اكتب الرقم الأكاديمي";
  if(phone.length !== 11) return registerError.textContent="رقم الهاتف 11 رقم";
  if(national.length !== 14) return registerError.textContent="الرقم القومي 14 رقم";
  if(pass.length < 5) return registerError.textContent="كلمة السر ضعيفة";

  users.push({
    name,academic,phone,national,pass,image:"",booked:[]
  });
  localStorage.setItem("users",JSON.stringify(users));
  alert("تم إنشاء الحساب");
  location.href="login.html";
}

function login(){
  const academic = loginAcademic.value.trim();
  const pass = loginPassword.value.trim();

  const user = users.find(u=>u.academic===academic && u.pass===pass);
  if(!user) return loginError.textContent="بيانات غير صحيحة";

  localStorage.setItem("currentUser",JSON.stringify(user));
  location.href="trips.html";
}

if(document.getElementById("tripsGrid")){
  tripsGrid.innerHTML="";
  trips.forEach(t=>{
    const div=document.createElement("div");
    div.className="trip-card";
    div.innerHTML=`<h4>${t.name}</h4><p>مقاعد: ${t.seats}</p>`;
    div.onclick=()=>{
      localStorage.setItem("currentTrip",JSON.stringify(t));
      location.href="trip-details.html";
    };
    tripsGrid.appendChild(div);
  });
}

if(document.getElementById("tripCode")){
  const t = JSON.parse(localStorage.getItem("currentTrip"));
  tripName.textContent = t.name;
  tripCode.textContent = t.id;
  tripLine.textContent = t.line;
  driverName.textContent = t.driver;
  seats.textContent = t.seats;
}

function bookTrip(){
  let trip = JSON.parse(localStorage.getItem("currentTrip"));
  let user = JSON.parse(localStorage.getItem("currentUser"));

  if(trip.seats<=0){
    detailsMsg.textContent="❌ الرحلة غير متاحة";
    return;
  }

  trip.seats--;
  user.booked.push(trip.name);
  detailsMsg.innerHTML="✅ تم الحجز بنجاح";

  trips = trips.map(t=>t.id===trip.id?trip:t);
  users = users.map(u=>u.academic===user.academic?user:u);

  localStorage.setItem("trips",JSON.stringify(trips));
  localStorage.setItem("users",JSON.stringify(users));
  localStorage.setItem("currentUser",JSON.stringify(user));
  localStorage.setItem("currentTrip",JSON.stringify(trip));
  seats.textContent=trip.seats;
}

/* PROFILE */
if(document.getElementById("profileName")){
  const user = JSON.parse(localStorage.getItem("currentUser"));
  profileName.textContent=user.name;
  profileAcademic.textContent="الرقم الأكاديمي: "+user.academic;
  if(user.image) profileImg.src=user.image;
}

function changeImage(e){
  const r=new FileReader();
  r.onload=()=>{
    let user=JSON.parse(localStorage.getItem("currentUser"));
    user.image=r.result;
    users=users.map(u=>u.academic===user.academic?user:u);
    localStorage.setItem("users",JSON.stringify(users));
    localStorage.setItem("currentUser",JSON.stringify(user));
    profileImg.src=r.result;
  };
  r.readAsDataURL(e.target.files[0]);
}

function changePassword(){
  let user=JSON.parse(localStorage.getItem("currentUser"));
  if(newPass.value.length<5) return alert("كلمة السر ضعيفة");
  user.pass=newPass.value;
  users=users.map(u=>u.academic===user.academic?user:u);
  localStorage.setItem("users",JSON.stringify(users));
  localStorage.setItem("currentUser",JSON.stringify(user));
  alert("تم تغيير كلمة السر");
}

function logout(){
  localStorage.removeItem("currentUser");
  location.href="login.html";
}
function goProfile(){
  location.href="profile.html";
}
function togglePassword(){
  loginPassword.type =
  loginPassword.type==="password"?"text":"password";
}
document.addEventListener("DOMContentLoaded", () => {
  const inputs = document.querySelectorAll("input");

  inputs.forEach((input, index) => {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault(); 
        const nextInput = inputs[index + 1];
        if (nextInput) {
          nextInput.focus(); 
        }
      }
    });
  });
});
function validateInput(input, condition){
  if(condition){
    input.classList.remove("error-border");
    input.classList.add("success-border");
    return true;
  }else{
    input.classList.remove("success-border");
    input.classList.add("error-border");
    return false;
  }
}

function register(){
  const name = regName.value.trim();
  const academic = regAcademic.value.trim();
  const email = regEmail.value.trim();
  const phone = regPhone.value.trim();
  const national = regNational.value.trim();
  const pass = regPassword.value.trim();
  let valid = true;

  valid &= validateInput(regName, name.split(" ").length === 3);
  valid &= validateInput(regAcademic, academic.length === 7 && !isNaN(academic));
  valid &= validateInput(regEmail, email.includes("@") && email.includes("."));
  valid &= validateInput(regPhone, phone.length === 11 && !isNaN(phone));
  valid &= validateInput(regNational, national.length === 14 && !isNaN(national));
  valid &= validateInput(regPassword, pass.length >= 8);

  if(!valid){
    registerError.textContent = "تأكد من إدخال البيانات بشكل صحيح";
    return;
  }

  users.push({
    name,
    academic,
    email,
    phone,
    national,
    pass,
    image:"",
    booked:[]
  });

  localStorage.setItem("users", JSON.stringify(users));
  alert("تم إنشاء الحساب بنجاح ✅");
  location.href = "login.html";
}
