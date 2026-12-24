/* ==========================================================================
   PROJET FINAL : IBO KINKAY S.A.
   FICHIER : js/script.js
   OBJECTIF : Ajouter 3 améliorations JavaScript simples et faciles à expliquer
   ========================================================================== */

/* --------------------------------------------------------------------------
   AMÉLIORATION 1 : Bouton "Retour en haut" (présent sur toutes les pages)
   -------------------------------------------------------------------------- */
const btnRetourHaut = document.getElementById("btn-retour-haut");

if (btnRetourHaut) {
  // Afficher le bouton quand on descend de plus de 300 pixels
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      btnRetourHaut.style.display = "block";
    } else {
      btnRetourHaut.style.display = "none";
    }
  });

  // Remonter en douceur en haut de la page au clic
  btnRetourHaut.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

/* --------------------------------------------------------------------------
   AMÉLIORATION 2 : Recherche / filtre des produits (page services.html)
   -------------------------------------------------------------------------- */
const champRecherche = document.getElementById("recherche-produits");
const cartesProduits = document.querySelectorAll(".carte-produit");
const messageAucunResultat = document.getElementById("aucun-resultat");

if (champRecherche && cartesProduits.length > 0) {
  champRecherche.addEventListener("input", function () {
    const motCle = champRecherche.value.toLowerCase().trim();
    let nombreVisibles = 0;

    // Parcourir les 6 cartes et afficher seulement celles qui correspondent
    cartesProduits.forEach(function (carte) {
      const texteCarte = carte.textContent.toLowerCase();

      if (texteCarte.includes(motCle)) {
        carte.style.display = "";
        nombreVisibles++;
      } else {
        carte.style.display = "none";
      }
    });

    // Afficher un message si aucune catégorie ne correspond
    if (messageAucunResultat) {
      if (nombreVisibles === 0) {
        messageAucunResultat.classList.remove("d-none");
      } else {
        messageAucunResultat.classList.add("d-none");
      }
    }
  });
}

/* --------------------------------------------------------------------------
   AMÉLIORATION 3 : Validation et résumé du formulaire (page contact.html)
   -------------------------------------------------------------------------- */
const formulaireContact = document.getElementById("formulaire-contact");
const messageConfirmation = document.getElementById("message-confirmation");

if (formulaireContact && messageConfirmation) {
  formulaireContact.addEventListener("submit", function (event) {
    // Empêcher le rechargement automatique de la page
    event.preventDefault();

    // Récupérer les valeurs saisies par l'utilisateur
    const nom = document.getElementById("nom").value.trim();
    const telephone = document.getElementById("telephone").value.trim();
    const email = document.getElementById("email").value.trim();
    const selectSuccursale = document.getElementById("succursale");
    const succursaleTexte =
      selectSuccursale.options[selectSuccursale.selectedIndex].text;
    const selectCategorie = document.getElementById("categorie");
    const categorieTexte =
      selectCategorie.options[selectCategorie.selectedIndex].text;
    const message = document.getElementById("message").value.trim();

    // Réinitialiser la zone de message
    messageConfirmation.textContent = "";
    messageConfirmation.className = "alert mt-4";

    // Vérifier que les champs obligatoires sont remplis
    if (nom === "" || telephone === "" || message === "") {
      messageConfirmation.classList.add("alert-danger");
      messageConfirmation.textContent =
        "Veuillez remplir les champs obligatoires : Nom et Prénom, Téléphone et Message.";
      return;
    }

    // Construire le résumé de la demande en toute sécurité avec le DOM
    messageConfirmation.classList.add("alert-success");

    const titre = document.createElement("h3");
    titre.className = "h6 fw-bold mb-2";
    titre.textContent = "Merci " + nom + " ! Voici le résumé de votre demande :";
    messageConfirmation.appendChild(titre);

    const liste = document.createElement("ul");
    liste.className = "mb-2 small";

    const details = [
      "Téléphone : " + telephone,
      "Courriel : " + (email !== "" ? email : "Non renseigné"),
      "Succursale : " + succursaleTexte,
      "Catégorie : " + categorieTexte,
      "Message : " + message,
    ];

    details.forEach(function (ligne) {
      const item = document.createElement("li");
      item.textContent = ligne;
      liste.appendChild(item);
    });

    messageConfirmation.appendChild(liste);

    // Vider le formulaire après la confirmation
    formulaireContact.reset();
  });
}
