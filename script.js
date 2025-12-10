document.getElementById("showreelBtn").addEventListener("click", () => {
    alert("Showreel video would play here!");
});

const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".text");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));


    tab.classList.add("active");
    document
      .querySelector(`.text[data-content="${tab.dataset.tab}"]`)
      .classList.add("active");
  });
});

document.querySelectorAll(".event-btn").forEach(btn => {
  btn.addEventListener("click", e => {
    e.preventDefault();
    alert("Event page will be here!");
  });
});

document.querySelectorAll(".blog-link").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    alert("Post page will be here!");
  });
});

document.querySelector(".subscribe-form").addEventListener("submit", e => {
  e.preventDefault();
  alert("Thank you for subscribing!");
});

function openSignIn() {
  document.getElementById("signInModal").style.display = "flex";
}

function closeSignIn() {
  document.getElementById("signInModal").style.display = "none";
}

function togglePassword() {
  const input = document.getElementById("passwordInput");
  input.type = input.type === "password" ? "text" : "password";
}

document.getElementById("signInForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Sign in successful!");
});

function openSignUp() {
  document.getElementById("signUpModal").style.display = "flex";
}

function closeSignUp() {
  document.getElementById("signUpModal").style.display = "none";
}

function switchToSignIn() {
  closeSignUp();
  openSignIn();
}

function toggleSignUpPassword() {
  const input = document.getElementById("signUpPassword");
  input.type = input.type === "password" ? "text" : "password";
}

function toggleSignUpConfirm() {
  const input = document.getElementById("signUpConfirm");
  input.type = input.type === "password" ? "text" : "password";
}

document.getElementById("signUpForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const pass = document.getElementById("signUpPassword").value;
  const confirm = document.getElementById("signUpConfirm").value;

  if (pass !== confirm) {
    alert("Passwords do not match!");
    return;
  }

  alert("Registration successful!");
  closeSignUp();
});


const lessons = document.querySelectorAll(".lesson");

lessons.forEach((lesson) => {
  lesson.addEventListener("click", () => {
    lessons.forEach((item) => {
      item.classList.remove("active");
      item.querySelector("span").textContent = "+";
      item.querySelector(".lesson-body").style.display = "none";
    });

    lesson.classList.add("active");
    lesson.querySelector("span").textContent = "−";
    lesson.querySelector(".lesson-body").style.display = "block";
  });
});

// ✅ TESTIMONIAL SLIDER

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
let index = 0;

document.getElementById("next").onclick = () => {
  slides[index].classList.remove("active");
  dots[index].classList.remove("active");

  index = (index + 1) % slides.length;

  slides[index].classList.add("active");
  dots[index].classList.add("active");
};

document.getElementById("prev").onclick = () => {
  slides[index].classList.remove("active");
  dots[index].classList.remove("active");

  index = (index - 1 + slides.length) % slides.length;

  slides[index].classList.add("active");
  dots[index].classList.add("active");
};

const regForm = document.getElementById("registerForm");
const regMsg = document.getElementById("registerMessage");

regForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = regName.value.trim();
  const email = regEmail.value.trim();
  const phone = regPhone.value.trim();

  if (!name || !email || !phone) {
    regMsg.style.color = "red";
    regMsg.textContent = "❌ Please fill all fields!";
    return;
  }

  regMsg.style.color = "green";
  regMsg.textContent = "✅ You have successfully registered!";

  regForm.reset();
});

const altSlider = document.getElementById("altSlider");
const altNext = document.getElementById("altNext");
const altPrev = document.getElementById("altPrev");

altNext.addEventListener("click", () => {
  altSlider.scrollLeft += 340;
});

altPrev.addEventListener("click", () => {
  altSlider.scrollLeft -= 340;
});

// ALL View more buttons
document.querySelectorAll(".view").forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Opening event details...");
    });
});

// Search filter (basic)
document.getElementById("search").addEventListener("input", function () {
    let value = this.value.toLowerCase();
    document.querySelectorAll(".event").forEach(event => {
        event.style.display = event.innerText.toLowerCase().includes(value)
            ? "flex"
            : "none";
    });
});
