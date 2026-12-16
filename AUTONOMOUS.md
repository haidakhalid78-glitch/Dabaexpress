# DabaExpress Autonomous — version 0.2

## Objectif
Console gratuite de suivi commercial DabaExpress, avec six modules déterministes dans un navigateur :
1. Prospection et import des prospects de Salé
2. Qualification avec score explicable
3. Préparation de messages en français et darija
4. Suivi des paiements avec contrôle PayPal manuel
5. Préparation de la production après accord du commerçant
6. Contrôle qualité et suivi de livraison

## Import Salé
Le bouton « Importer les 5 prospects de Salé » ajoute les cinq fiches initiales intégrées à la console. Les doublons par nom sont ignorés. Chaque fiche comprend les coordonnées publiques disponibles, l'adresse, le secteur et les notes de provenance. Les coordonnées doivent être revérifiées avant contact. Les prospects ne sont pas réputés intéressés et aucun message n'est envoyé.

## Limites et sécurité
- Les données sont enregistrées dans le localStorage du navigateur utilisé.
- Export JSON et import JSON sont disponibles.
- Les scores sont indicatifs ; ils ne prouvent ni le besoin réel ni une intention d'achat.
- Aucun message WhatsApp/e-mail n'est envoyé.
- Aucun paiement n'est vérifié automatiquement.
- Aucun site client n'est publié automatiquement.
- Ne pas enregistrer de mot de passe, de donnée bancaire, de donnée privée ou de secret API.
- Le contact doit être fait manuellement via un canal professionnel approprié, après vérification.
- Paiement : contrôle du statut dans le compte PayPal officiel obligatoire.
- Production : accord explicite du commerçant sur les informations, les visuels et les droits d'utilisation.
- La console n'utilise pas de modèle IA externe, de base distante, de service payant ou de tâche planifiée.

## Exécution locale
Node.js 20 ou plus récent :
```bash
npm install
npm start
```
Ouvrir `http://localhost:3000/autonomous.html`.

## Déploiement
Le déploiement Render précédemment planifié est bloqué par une demande d'informations de paiement. Aucun service Render n'a été créé. Ne pas activer de ressource payante pour contourner ce blocage.
