
const form = document.getElementById("cont");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // empêche le reload

  const formData = new FormData(form);

  fetch("/", {
    method: "POST",
    body: new URLSearchParams(formData).toString(),
    headers: { "Content-Type": "application/x-www-form-urlencoded" }
  })

  .then(() => {      

            successMessage.textContent = "Message envoyé avec succès";
            successMessage.style.display = "block"; // on l'affiche
            form.reset(); 
            
            setTimeout(() => {
          successMessage.style.display = "none"; // on cache après 5s
        }, 3000);
        })

    .then(() => {
      successMessage.style.display = "block";
      form.reset();
    })
    .catch((error) => {
      alert("Erreur lors de l'envoi");
    });
});