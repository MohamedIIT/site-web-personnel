// Vérifie le message avant l'envoi du formulaire
// Retourne true pour envoyer, false pour bloquer l'envoi
function verifierContact() {
    var message = document.getElementById("message").value;

    if (message.length < 10) {
        alert("Votre message est trop court (10 caractères au minimum).");
        return false;
    }

    return confirm("Voulez-vous envoyer ce message ?");
}
