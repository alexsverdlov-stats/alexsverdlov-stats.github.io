// Static-site contact form: no backend available (GitHub Pages), so this opens the
// visitor's own email client with the message pre-filled via a mailto: link.
(function(){
  document.addEventListener("DOMContentLoaded", function(){
    var form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", function(e){
      e.preventDefault();

      var first = document.getElementById("cf-first").value.trim();
      var last = document.getElementById("cf-last").value.trim();
      var email = document.getElementById("cf-email").value.trim();
      var subject = document.getElementById("cf-subject").value.trim();
      var message = document.getElementById("cf-message").value.trim();
      var status = document.getElementById("cf-status");

      if (!first || !last || !email || !subject || !message) {
        status.textContent = "Please fill in all required fields.";
        return;
      }

      var body = "Name: " + first + " " + last + "\nEmail: " + email + "\n\n" + message;
      var mailto = "mailto:alsverdlov@gmail.com"
        + "?subject=" + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(body);

      window.location.href = mailto;
      status.textContent = "Opening your email client to send this message…";
    });
  });
})();
