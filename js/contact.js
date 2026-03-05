
// On récupère le formulaire
const form = document.getElementById("cont");

// On écoute l'envoi
form.addEventListener("submit", function(e) {

    // Empêche l'envoi automatique
    e.preventDefault();

    // Récupération des valeurs
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const sujet = document.getElementById("sujet");
    const message = document.getElementById("message");
    const successMessage = document.getElementById("successMessage");

    let valid = true;

    // Réinitialiser les erreurs
    document.querySelectorAll(".error").forEach(el => el.textContent = "");
    successMessage.textContent = "";

    // Vérification nom
    if (name.value.trim() === "") {
        name.nextElementSibling.textContent = "Le nom est obligatoire.";
        valid = false;
    }

    // Vérification email simple
    if (!email.value.includes("@")) {
        email.nextElementSibling.textContent = "Email invalide.";
        valid = false;
    }

    // Vérification message
    if (message.value.trim().length < 10) {
        message.nextElementSibling.textContent = "Message trop court.";
        valid = false;
    }

    // Si tout est valide
    if (valid) {
        
        fetch("/", {
            method:"POST", headers: {"Content-Type" : "application/x-www-form-urlencoded"
            },
            body:new URLSearchParams(new FormData(form)).toString()
        })
        .then(() => {      

            successMessage.textContent = "Message envoyé avec succès ✅";
            successMessage.style.display = "block"; // on l'affiche
            form.reset(); 
            
            setTimeout(() => {
          successMessage.style.display = "none"; // on cache après 5s
        }, 5000);
        })
        .catch(() => {
            successMessage.textContent = "Erreur lors de l'envoi ❌";
            successMessage.style.display = "block"; // on l'affiche
           
            setTimeout(() => {
          successMessage.style.display = "none"; // on cache après 5s
        }, 5000);

        });
        
    }

});