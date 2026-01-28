# Frontend Mentor - Age calculator app

![Design preview for the Age calculator app coding challenge](preview.jpg)

## Présentation
Ce projet est une solution au challenge Age Calculator App de Frontend Mentor. L'objectif est de créer un formulaire interactif capable de calculer l'âge exact d'une personne en années, mois et jours à partir de sa date de naissance, tout en gérant les erreurs de saisie.

**Démo en ligne :** [Age Calculator](https://marchandbaptiste.github.io/age-calculator-app-main/)

## Objectifs du projet
* Manipuler l'objet `Date` en JavaScript pour effectuer des calculs temporels précis.
* Mettre en place une validation de formulaire robuste (champs vides, dates invalides, dates futures).
* Gérer dynamiquement le DOM pour afficher les résultats et les messages d'erreur.
* Assurer un affichage responsive adapté aux mobiles et desktops.

## Technologies utilisées
* **HTML5** : Structure sémantique du formulaire.
* **CSS3** : Mise en page responsive et gestion des états d'erreur (bordures rouges, messages).
* **JavaScript (ES6+)** : Logique de calcul, gestion des événements et validation des données.

## Analyse technique
### Points complexes
1. **Logique de calcul d'âge** : Le calcul ne se limite pas à une soustraction des années. Il faut vérifier si le mois et le jour actuels sont antérieurs au mois et au jour de naissance pour ajuster le résultat.
2. **Validation des dates** :
    * Vérifier la validité des jours par rapport au mois (ex: empêcher le 31 avril).
    * Gérer les années bissextiles pour le mois de février (29 jours).
    * Bloquer les dates situées dans le futur.
3. **Retour visuel** : Affichage conditionnel des erreurs sous chaque champ spécifique (`input` et `label` changent de couleur).

### Ce que j'ai appris
Ce challenge m'a permis d'approfondir ma compréhension de la manipulation des dates en JS pur sans utiliser de librairies externes (comme Moment.js ou date-fns), ce qui est essentiel pour maîtriser les bases du langage.

## Sources
* Challenge & Assets : [Frontend Mentor](https://www.frontendmentor.io)
* Documentation Date JS : [MDN Web Docs - Date](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Date)
* Validation de formulaire : [MDN Web Docs - Constraint Validation](https://developer.mozilla.org/fr/docs/Learn/Forms/Form_validation)
