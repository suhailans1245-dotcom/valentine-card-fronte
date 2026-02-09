const BaseUrl = "https://valentine-card-backend.vercel.app/";
function generateCard() {
  const name = document.getElementById("name").value;

  if (name.trim() === "") {
    alert("Please enter your name");
    return;
  }

  fetch(`${BaseUrl}valentine`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": getBasicAuthHeader()
      
    },
    body: JSON.stringify({ name: name })
  })
  .then(res => res.json())
  .then(data => {
    console.log("name from backend:",data.name);
    console.log("message from backend:",data.message);
    localStorage.setItem("cardName", data.name);
    localStorage.setItem("cardMessage", data.message);

    window.location.href = "card.html";
  })
  .catch(err => {
    alert("Backend not running");
    console.log(err);
  });
}

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email === "" || password === "") {
    alert("Please fill all fields");
    return;
  }

  
  fetch(`${BaseUrl}login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email: email,
      password: password
    })
  })
  .then(res => res.json())
  .then(data => {
    // console.log(data);
    if (data.success) {
      localStorage.setItem("email", email);
      localStorage.setItem("password", password);
      localStorage.setItem("loggedIn", "true");

      
      window.location.href = "list.html";
    } else {
      alert("Invalid email or password");
    }
  })
  .catch(err => {
    alert("Backend not connected");
    console.log(err);
  });
}

function signup(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  fetch(`${BaseUrl}signup`, {   
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: name,
      email: email,
      password: password
    })
  })
  .then(response => response.json())
  .then(data => {
    if (data.success === data.true) {
      alert("Account created successfully ✅");
      window.location.href = "login.html"
    } else {
      alert(data.message || "Signup failed ❌");
    }
  })
  .catch(error => {
    console.error("Error:", error);
    alert("Something went wrong ❌");
  });
}

function downloadPNG() {

  console.log("Downloading PNG...");
  const card = document.getElementById("card");

  if (!card) {
    alert("Card not found");
    return;
  }

  html2canvas(card)
  .then(canvas => {
    const link = document.createElement("a");
    link.download = "valentine-card.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
}

const layer = document.getElementById("motion-layer");

function spawnItem() {
  const el = document.createElement("div");
  el.className = "motion-item";
  el.innerText = "💕🤍";

  el.style.left = Math.random() * 100 + "vw";

  
  const size = Math.random() * 18 + 12;
  el.style.fontSize = size + "px";

  
  const speed = Math.random() * 6 + 6;
  el.style.animationDuration = speed + "s";

  layer.appendChild(el);

  
  setTimeout(() => {
    el.remove();
  }, speed * 1000);
}


setInterval(spawnItem, 250);


el.innerText = Math.random() > 0.5 ? "🤍" : "💗";
setInterval(spawnItem, 180);


function getBasicAuthHeader() {
  const email = localStorage.getItem("email");
  const password = localStorage.getItem("password");
  console.log("Email:", email);
  console.log("Password:", password);
  if (!email || !password) {}
  const token = btoa(`${email}:${password}`);
    return `Basic ${token}`;
  }


 
function fetchUsers() {
  fetch(`${BaseUrl}users`)
    .then(res => res.json())
    .then(data => {
      if (!data.success) return;

      const list = document.getElementById("userList");
      list.innerHTML = "";

      data.users.forEach(user => {
        const li = document.createElement("li");
        li.innerText = `${user.name} (${user.email})`;
        list.appendChild(li);
      });
    })
    .catch(err => console.log(err));
}


setInterval(fetchUsers, 5000);


fetchUsers();

function goToAdd() {
  window.location.href = "enter.html";
}



document.addEventListener("DOMContentLoaded", function () {
  fetchUsers();
});


function fetchUsers() {
  fetch("http://192.168.1.37:8000/users")
    .then(res => res.json())
    .then(data => {
      console.log("API data:", data);
    })
    .catch(err => console.log(err));
}
fetchUsers(); 



