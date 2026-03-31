document.addEventListener("DOMContentLoaded", function () {
  const usernameInput = document.getElementById("userName");
  const passwordInput = document.getElementById("userPassword");
  const resetButton = document.getElementById("resetLoginBtn");
  const loginButton = document.getElementById("submitLoginBtn");
  const signupModal = document.getElementById("signupModal");
  const forgotPasswordModal = document.getElementById("forgotPasswordModal");
  const companyInput = document.getElementById("companyName");

  const loginForm = document.getElementById("loginForm");
  const otpForm = document.getElementById("otpForm");
  const submitOtpButton = document.getElementById("submitOtpBtn");
  const otpInput = document.getElementById("otp");
  const recreateOtpButton = document.getElementById("recreateOtpBtn");

  const submitForgotPasswordBtn = document.getElementById("submitForgotPasswordBtn");
  const userLoginForgotPassword = document.getElementById("userLoginForgotPassword")

 const api ="https://holocron.keross.com/api";
// const api = "https://ikoncloud-dev.keross.com/ikon-api";
const urlPrefix = "/ikon-portal";

  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get("sessionExpired") === "true") {
    showAlert("Your session has expired. Please log in again.");
  }
  const companyAvailabilityStatus = document.getElementById(
    "companyAvailabilityStatus"
  );
  let currentRequestId = 0;
  document.getElementById("showSignupBtn").addEventListener("click", () => {
    signupModal.classList.remove("hidden");
    signupModal.classList.add("flex");
  });
  document
    .getElementById("openForgotPassordModalBtn")
    .addEventListener("click", () => {
      forgotPasswordModal.classList.remove("hidden");
      forgotPasswordModal.classList.add("flex");
    });

  document
    .getElementById("closeSignUpFormBtn")
    .addEventListener("click", () => {
      resetSignupForm();
      signupModal.classList.add("hidden");
      signupModal.classList.remove("flex");
    });
  document
    .getElementById("closeForgotPasswordModal")
    .addEventListener("click", () => {
      forgotPasswordModal.classList.add("hidden");
      forgotPasswordModal.classList.remove("flex");
    });
  document
    .getElementById("submitSignUpbtn")
    .addEventListener("click", async function (e) {
      e.preventDefault(); // Prevent default form submission

      // Collect form values
      const data = {
        login: document.getElementById("userLoginInput").value.trim(),
        firstName: document.getElementById("firstName").value.trim(),
        lastName: document.getElementById("lastName").value.trim(),
        phoneNumber: document.getElementById("phoneNumber").value.trim(),
        email: document.getElementById("emailAddress").value.trim(),
        companyName: document.getElementById("companyName").value.trim(),
        address: document.getElementById("address").value.trim(),
        city: document.getElementById("city").value.trim(),
        state: document.getElementById("state").value.trim(),
        zipCode: document.getElementById("postalCode").value.trim(),
        country: document.getElementById("country").value,
      };

      try {
        const response = await fetch(`${urlPrefix}/api/auth/signUp`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          throw new Error(`Server responded with status: ${response.status}`);
        }

        const result = await response.json();

        // Optionally close modal and reset form
        document.getElementById("signupForm").reset();
        document.getElementById("signupModal").classList.add("hidden");

        showAlert(
          "Sign-up successful! Please check your mail for login credentials .",
          "success"
        );
      } catch (error) {
        console.error("Error submitting sign-up form:", error);
        showAlert("Failed to sign up. Please try again.");
      }
      document.getElementById("signupModal").classList.add("hidden");
    });

  usernameInput.setAttribute("autocomplete", "off");
  passwordInput.setAttribute("autocomplete", "off");

  resetButton.addEventListener("click", function (e) {
    e.preventDefault();
    usernameInput.value = "";
    passwordInput.value = "";
  });

  companyInput.addEventListener("input", async function () {
    const companyName = this.value.trim();
    const requestId = ++currentRequestId;
    if (!companyName) {
      companyAvailabilityStatus.textContent = "";
      return;
    }

    try {
      const res = await fetch(
        `${urlPrefix}/api/auth/signUp?accountname=${encodeURIComponent(companyName)}`
      );
      if (requestId !== currentRequestId) return;
      const result = await res.json();
      console.log("res return to signup page");
      console.log(res);
      if (result.status == "success") {
        if (result.text) {
          companyAvailabilityStatus.textContent = "✅ Available";
          companyAvailabilityStatus.className = "text-green-600";
        } else {
          companyAvailabilityStatus.textContent = "❌ Not Available";
          companyAvailabilityStatus.className = "text-red-600";
        }
      } else if (
        result.status == "faliure" &&
        result.text == "HTTP error! Status: 400"
      ) {
        companyAvailabilityStatus.textContent = "❌ Not Available";
        companyAvailabilityStatus.className = "text-red-600";
      } else {
        companyAvailabilityStatus.textContent = "Error checking availability";
        companyAvailabilityStatus.className = "text-yellow-600";
      }
    } catch (err) {
      console.error("Error checking availability", err);
      companyAvailabilityStatus.textContent = "Server error";
      companyAvailabilityStatus.className = "text-red-600";
    }
  });

  // Function to show custom alerts
  function showAlert(message, type = "error") {
    const alertContainer = document.getElementById("alertContainer");

    const alertDiv = document.createElement("div");
    alertDiv.className = `flex items-center justify-between p-3 text-white rounded-md shadow-lg ${
      type === "success" ? "bg-green-600" : "bg-red-600"
    } transition-transform transform translate-x-5 opacity-0`;

    alertDiv.innerHTML = `
      <span>${message}</span>
      <button class="ml-3 text-white font-bold px-2 py-1 rounded hover:bg-gray-700 transition" onclick="this.parentElement.remove()">✖</button>
    `;

    alertContainer.appendChild(alertDiv);

    // Animate alert (slide in effect)
    setTimeout(() => {
      alertDiv.classList.remove("translate-x-5", "opacity-0");
      alertDiv.classList.add("opacity-100");
    }, 100);

    // Remove alert after 3 seconds
    setTimeout(() => {
      alertDiv.classList.add("opacity-0");
      setTimeout(() => alertDiv.remove(), 500);
    }, 3000);
  }

  loginButton.addEventListener("click", async function (event) {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    try {
      // const response = await fetch("/web/portal/api/auth/login", {

      const response = await fetch(`${urlPrefix}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userName: username, password }),
      });

      const result = await response.json();

      if (response.ok) {

        // If MFA enabled
        if(result?.mfaEnabled){
          otpForm.classList.remove("hidden");
          loginForm.classList.add("hidden");
        }else{
          showAlert("Login successful!", "success");
          setTimeout(() => {
            if (result.defaultApp) {
              window.location.href = result.defaultApp;
            } else {
              window.location.href = "/ikon-portal/home/";
            }
          }, 1500);
        }

        
      } else {
        showAlert(result.error || "Login failed.");
      }
    } catch (error) {
      showAlert("Error connecting to the server.");
    }
  });

  submitOtpButton.addEventListener("click", async function (event) {

    event.preventDefault();

    const otpValue = otpInput.value.trim();

    try{

      const response = await fetch(`${urlPrefix}/api/auth/mfa/otpvalidation`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ otp: otpValue }),
      });

      const result = await response.json();

      if (response.ok) {
        showAlert("Login successful!", "success");
        setTimeout(() => {
          if (result.defaultApp) {
            window.location.href = result.defaultApp;
          } else {
            window.location.href = "/ikon-portal/home/";
          }
        }, 1500);
      }else{
        showAlert(result.error || "Submit OTP failed.");
      }

    }catch (error) {
        showAlert("Error connecting to the server.");
    }
  });

  recreateOtpButton.addEventListener("click", async function (event) {

    event.preventDefault();

    const otpMedium_ = "EMAIL";

    try {

      const response = await fetch(`${urlPrefix}/api/auth/mfa/otpRecreate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ otpMedium: otpMedium_ }),
      });

      const result = await response.json();

      if (response.ok) {
        showAlert("OTP send successful!", "success");
      }else {
          showAlert(result.error || "OTP send failed.");
      }


    }catch (error) {
      showAlert("Error connecting to the server.");
    }


  });

  submitForgotPasswordBtn.addEventListener("click", async function (event) {
    event.preventDefault();

    const userlogin_ = userLoginForgotPassword.value.trim();
    const credentialType_ = "PASSWORD";

    try {

      const response = await fetch(`${urlPrefix}/api/auth/forgotPassword`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userlogin: userlogin_ , credentialType : credentialType_ }),
      });

      console.log("in login.js : ",response);

      if(response.ok){
        showAlert("Password reset link send to your registered email" , "success");
        forgotPasswordModal.classList.add("hidden");
        forgotPasswordModal.classList.remove("flex");
      }else{
        showAlert(result.error || "Submit forgot password failed.");
      }

    } catch (error) {
      showAlert("Error connecting to the server.");
    }


  });


});



function resetSignupForm() {
  const signupForm = document.getElementById("signupForm");
  signupForm.reset();
  companyAvailabilityStatus.textContent = "";
  companyAvailabilityStatus.className = "";
}

// document.addEventListener("DOMContentLoaded", function () {
//   const usernameInput = document.getElementById("userName");
//   const passwordInput = document.getElementById("userPassword");
//   const resetButton = document.getElementById("resetLoginBtn");
//   const loginButton = document.getElementById("submitLoginBtn");
//   const signupModal = document.getElementById("signupModal");
//   const forgotPasswordModal = document.getElementById("forgotPasswordModal");

//   document.getElementById("showSignupBtn").addEventListener("click", () => {
//     signupModal.classList.remove("hidden");
//     signupModal.classList.add("flex");
//   });
//   document
//     .getElementById("openForgotPassordModalBtn")
//     .addEventListener("click", () => {
//       forgotPasswordModal.classList.remove("hidden");
//       forgotPasswordModal.classList.add("flex");
//     });

//   document
//     .getElementById("closeSignUpFormBtn")
//     .addEventListener("click", () => {
//       signupModal.classList.add("hidden");
//       signupModal.classList.remove("flex");
//     });
//   document
//     .getElementById("closeForgotPasswordModal")
//     .addEventListener("click", () => {
//       forgotPasswordModal.classList.add("hidden");
//       forgotPasswordModal.classList.remove("flex");
//     });
//   document
//     .getElementById("submitSignUpbtn")
//     .addEventListener("click", async function (e) {
//       e.preventDefault(); // Prevent default form submission

//       // Collect form values
//       const data = {
//         login: document.getElementById("userLoginInput").value.trim(),
//         firstName: document.getElementById("firstName").value.trim(),
//         lastName: document.getElementById("lastName").value.trim(),
//         phoneNumber: document.getElementById("phoneNumber").value.trim(),
//         email: document.getElementById("emailAddress").value.trim(),
//         companyName: document.getElementById("companyName").value.trim(),
//         address: document.getElementById("address").value.trim(),
//         city: document.getElementById("city").value.trim(),
//         state: document.getElementById("state").value.trim(),
//         zipCode: document.getElementById("postalCode").value.trim(),
//         country: document.getElementById("country").value,
//       };
//       console.log(data);
//       try {
//         const response = await fetch("/api/auth/signUp", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(data),
//         });

//         if (!response.ok) {
//           throw new Error(`Server responded with status: ${response.status}`);
//         }

//         const result = await response.json();
//         console.log("Success:", result);

//         // Optionally close modal and reset form
//         document.getElementById("signupForm").reset();
//         document.getElementById("signupModal").classList.add("hidden");

//         showAlert(
//           "Sign-up successful! Please check your mail for login credentials .",
//           "success"
//         );
//       } catch (error) {
//         console.error("Error submitting sign-up form:", error);
//         showAlert("Failed to sign up. Please try again.");
//       }
//       document.getElementById("signupModal").classList.add("hidden");
//     });

//   usernameInput.setAttribute("autocomplete", "off");
//   passwordInput.setAttribute("autocomplete", "off");

//   resetButton.addEventListener("click", function (e) {
//     e.preventDefault();
//     usernameInput.value = "";
//     passwordInput.value = "";
//   });

//   // Function to show custom alerts
//   function showAlert(message, type = "error") {
//     const alertContainer = document.getElementById("alertContainer");

//     const alertDiv = document.createElement("div");
//     alertDiv.className = `flex items-center justify-between p-3 text-white rounded-md shadow-lg ${
//       type === "success" ? "bg-green-600" : "bg-red-600"
//     } transition-transform transform translate-x-5 opacity-0`;

//     alertDiv.innerHTML = `
//       <span>${message}</span>
//       <button class="ml-3 text-white font-bold px-2 py-1 rounded hover:bg-gray-700 transition" onclick="this.parentElement.remove()">✖</button>
//     `;

//     alertContainer.appendChild(alertDiv);

//     // Animate alert (slide in effect)
//     setTimeout(() => {
//       alertDiv.classList.remove("translate-x-5", "opacity-0");
//       alertDiv.classList.add("opacity-100");
//     }, 100);

//     // Remove alert after 3 seconds
//     setTimeout(() => {
//       alertDiv.classList.add("opacity-0");
//       setTimeout(() => alertDiv.remove(), 500);
//     }, 3000);
//   }

//   loginButton.addEventListener("click", async function (event) {
//     event.preventDefault();

//     const username = usernameInput.value.trim();
//     const password = passwordInput.value.trim();

//     console.log("Username:", username);
//     console.log("Password:", password);
//     try {
//       // const response = await fetch("/web/portal/api/auth/login", {
//       const response = await fetch("/api/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ userName: username, password }),
//       });

//       const result = await response.json();

//       if (response.ok) {
//         showAlert("Login successful!", "success");
//         setTimeout(() => {
//           window.location.href = "/home/";
//         }, 1500);
//       } else {
//         showAlert(result.error || "Login failed.");
//       }
//     } catch (error) {
//       showAlert("Error connecting to the server.");
//     }
//   });
// });
 const forgotPasswordModal = document.getElementById("forgotPasswordModal");
  const openForgotBtn = document.getElementById("openForgotPassordModalBtn");

  function closeForgotPassword() {
    forgotPasswordModal.classList.add("hidden");
  }

  openForgotBtn?.addEventListener("click", () => {
    forgotPasswordModal.classList.remove("hidden");
    forgotPasswordModal.classList.add("flex");
  });

  // Close on backdrop click
  forgotPasswordModal?.addEventListener("click", (e) => {
    if (e.target === forgotPasswordModal) {
      closeForgotPassword();
    }
  });
  const signupModal = document.getElementById("signupModal");
  const openSignupBtn = document.getElementById("showSignupBtn");

  function openSignup() {
    signupModal.classList.remove("hidden");
    signupModal.classList.add("flex");
  }

  function closeSignup() {
    signupModal.classList.add("hidden");
    signupModal.classList.remove("flex");
  }

  openSignupBtn?.addEventListener("click", openSignup);

  // Close when clicking backdrop
  signupModal?.addEventListener("click", (e) => {
    if (e.target === signupModal) {
      closeSignup();
    }
  });


  