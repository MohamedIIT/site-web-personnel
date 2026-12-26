// Valeur du bon bouton radio pour chaque question
var bonnesReponses = ["a", "b", "c", "b", "a", "c", "b", "a", "c", "a"];

// Texte des bonnes réponses, dans le même ordre
var textesReponses = [
    "HyperText Mark-up Language",
    "&lt;nav&gt;",
    "href",
    "&lt;tr&gt;",
    "required",
    "color",
    "#menu",
    "padding",
    "alert()",
    "0"
];

// Retourne la valeur du bouton coché, ou "" si aucun n'est coché
function lireReponse(numero) {
    var formulaire = document.getElementById("formQuiz");
    var choix = formulaire["q" + numero]; // les boutons radio de la question

    for (var i = 0; i < choix.length; i++) {
        if (choix[i].checked) {
            return choix[i].value;
        }
    }
    return "";
}

// Calcule la note et affiche la correction
function corrigerQuiz() {
    var note = 0;
    var oublis = 0;
    var liste = "";
    var total = bonnesReponses.length;

    for (var i = 0; i < total; i++) {
        var reponse = lireReponse(i + 1);
        var etat = "";

        if (reponse == bonnesReponses[i]) {
            note++;
            etat = "<span class='juste'>juste</span>";
        } else if (reponse == "") {
            oublis++;
            etat = "<span class='faux'>sans réponse</span>";
        } else {
            etat = "<span class='faux'>faux</span>";
        }

        liste = liste + "<li><strong>" + textesReponses[i] + "</strong> : " + etat + "</li>";
    }

    // On prévient le visiteur s'il a oublié des questions
    if (oublis > 0) {
        if (!confirm("Questions sans réponse : " + oublis + ". Valider quand même ?")) {
            return;
        }
    }

    var resultat = document.getElementById("resultat");
    resultat.innerHTML = "<h2>Votre résultat</h2>"
        + "<p class='note'>Note : " + note + " / " + total + "</p>"
        + "<h3>Les réponses correctes</h3>"
        + "<ol>" + liste + "</ol>";
    resultat.style.display = "block";
    window.location.hash = "resultat"; // descend jusqu'au résultat
}

// Cache le résultat quand on recommence
function cacherResultat() {
    var resultat = document.getElementById("resultat");
    resultat.innerHTML = "";
    resultat.style.display = "none";
    window.location.hash = "";
}

document.getElementById("btnValider").addEventListener("click", corrigerQuiz);
document.getElementById("btnReset").addEventListener("click", cacherResultat);
