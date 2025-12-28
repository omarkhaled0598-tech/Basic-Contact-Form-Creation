document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    document.getElementById("status").textContent = "Message sent successfully!";
    document.getElementById("status").style.color = "green";

    this.reset();
});