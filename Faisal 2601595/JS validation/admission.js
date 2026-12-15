// ===== Admission Inquiry form validation =====
(function () {
  var form = document.getElementById("inquiryForm");
  if (!form) return;

  var successBox = document.getElementById("successMessage");

  // Validation rules: har function error message return karta hai, ya "" agar sab theek ho
  var rules = {
    fullName: function (v) {
      if (v === "") return "Full name is required.";
      if (v.length < 3) return "Name must be at least 3 characters.";
      if (!/^[A-Za-z\s.'-]+$/.test(v)) return "Name can only contain letters and spaces.";
      return "";
    },
    email: function (v) {
      if (v === "") return "Email address is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Enter a valid email, e.g. name@example.com.";
      return "";
    },
    mobile: function (v) {
      var cleaned = v.replace(/[\s-]/g, "");
      if (cleaned === "") return "Mobile number is required.";
      // Pakistani format: 03XXXXXXXXX ya +923XXXXXXXXX
      if (!/^(03\d{9}|\+923\d{9})$/.test(cleaned)) return "Enter a valid number, e.g. 03001234567.";
      return "";
    },
    program: function (v) {
      if (v === "") return "Please select an academic program.";
      return "";
    },
    description: function (v) {
      if (v === "") return "Inquiry description is required.";
      if (v.length < 10) return "Description must be at least 10 characters.";
      return "";
    }
  };

  function validateField(name) {
    var input = document.getElementById(name);
    var errorBox = document.getElementById(name + "Error");
    var wrapper = input.parentElement;
    var message = rules[name](input.value.trim());

    errorBox.textContent = message;
    wrapper.classList.toggle("invalid", message !== "");
    wrapper.classList.toggle("valid", message === "");
    return message === "";
  }

  var names = Object.keys(rules);

  // Live feedback: field chhorne par check, aur error ke baad typing par dobara check
  names.forEach(function (name) {
    var input = document.getElementById(name);
    input.addEventListener("blur", function () { validateField(name); });
    input.addEventListener("input", function () {
      if (input.parentElement.classList.contains("invalid")) validateField(name);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    successBox.hidden = true;

    var allValid = true;
    var firstInvalid = null;

    names.forEach(function (name) {
      if (!validateField(name)) {
        allValid = false;
        if (!firstInvalid) firstInvalid = document.getElementById(name);
      }
    });

    if (!allValid) {
      firstInvalid.focus();
      return;
    }

    var userName = document.getElementById("fullName").value.trim();
    successBox.textContent = "Thank you, " + userName + "! Your admission inquiry has been submitted successfully. We will contact you soon.";
    successBox.hidden = false;

    form.reset();
    names.forEach(function (name) {
      var wrapper = document.getElementById(name).parentElement;
      wrapper.classList.remove("valid", "invalid");
    });
  });
})();
