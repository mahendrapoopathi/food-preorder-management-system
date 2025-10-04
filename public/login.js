document.addEventListener("DOMContentLoaded", () => {
  const signUpButton = document.getElementById("signUpButton");
  const signInButton = document.getElementById("signInButton");
  const signUpForm = document.getElementById("signup");
  const signInForm = document.getElementById("signIn");

  if (signUpButton && signInButton && signUpForm && signInForm) {
    // Show Sign Up form
    signUpButton.addEventListener("click", () => {
      signInForm.style.display = "none";
      signUpForm.style.display = "block";
    });

    // Show Sign In form
    signInButton.addEventListener("click", () => {
      signUpForm.style.display = "none";
      signInForm.style.display = "block";
    });

    // Initial state
    signInForm.style.display = "block";
    signUpForm.style.display = "none";
  } else {
    console.warn("One or more login elements not found in the DOM.");
  }
});
