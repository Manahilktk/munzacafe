// Wait for page to load fully
document.addEventListener("DOMContentLoaded", function() {

    // Splash fade effect
    const splash = document.querySelector(".splash");
    setTimeout(() => {
      splash.classList.add("fade");
    }, 2000);
  
    // Login button → go to home.html
    const loginBtn = document.getElementById("loginBtn");
    if (loginBtn) {
      loginBtn.addEventListener("click", function() {
        // Add little wow transition before redirect
        document.body.style.opacity = "0";
        setTimeout(() => {
          window.location.href = "home.html";
        }, 700);
      });
    }
  
  });
  
  
  