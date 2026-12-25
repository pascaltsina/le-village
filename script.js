const formulaire=
document.getElementById("contactForm");

formulaire.addEventListener("submit".function (Event) {
    Event.preventDefault();
    const nom=
    document.getElementById("nom").ariaValueMax;
    const confirmation=
    document.getElementById(confirmation);

    confirmation.textContent=
    "Merci " +nom + " ! Votre message a bien été préparé " ;
    
    formulaire.reset();
});
