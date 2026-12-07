# Laélien Cavé — Site vitrine

Site vitrine en une page, sans dépendance ni build : HTML, CSS et JavaScript natifs.
Style inspiré d'iOS : verre dépoli, coins arrondis, dégradés doux, mode clair/sombre, animations au scroll.

## Ouvrir le site

- **Simple aperçu** : ouvre `index.html` dans un navigateur (design uniquement).
- **Pour tester l'envoi du formulaire** : double-clique sur **`servir.bat`**. Il lance un petit serveur local et ouvre `http://localhost:8000/index.html`.
  Le formulaire n'envoie pas depuis un fichier `file://` : il faut passer par cette adresse `http://localhost` ou par le site mis en ligne.

## Formulaire (déjà configuré)

Le service utilisé est **[Web3Forms](https://web3forms.com/)** : gratuit (250 envois/mois), rapide (~1 seconde), aucun serveur à héberger.

La clé d'accès est `badc2af6-b016-4234-a193-dfcdd576d263`. Elle est renseignée dans `script.js` (`WEB3FORMS_KEY`) et dans le champ caché `access_key` de `index.html`. Les messages arrivent en quelques secondes à `laelien.cve@gmail.com`, avec l'adresse du visiteur en « Répondre à ».

Si tu crées une nouvelle clé plus tard, pense à remplacer les deux occurrences.

Si tu ouvres `index.html` directement (aperçu OpenCode ou fichier local), un avertissement s'affiche : utilise `servir.bat` ou le site en ligne pour envoyer.

## Publier le site

Dépose `index.html`, `styles.css` et `script.js` sur un hébergeur statique (GitHub Pages, Netlify, Vercel, OVH…).
`server.js` et `servir.bat` servent uniquement aux tests locaux et n'ont pas besoin d'être publiés.

## Fonctionnalités

- Menu mobile plein écran (corrigé : il ne se superpose plus au contenu), fermeture au clic extérieur ou avec Échap.
- Navigation active selon la section visible, barre de progression de lecture, bouton « retour en haut ».
- Bouton « Copier l'email », lien d'évitement pour l'accessibilité, animations au scroll respectant `prefers-reduced-motion`.
- Formulaire : validation, protection anti-spam (honeypot + `botcheck`), délai de 15 s entre deux envois, limitation de la taille des champs, double-clic bloqué.
- Arrière-plan dynamique : aurores animées, grille dérivante, grain léger et halo qui suit la souris (désactivé si l'utilisateur préfère moins d'animations).
- Section « Réalisations » : 7 projets et un bandeau défilant sur une ligne. Liens en ligne pour Montevia, Révolution Project, DevReports et Chrono. FranceConnect, ToxiBot et EasyPhone n'ont pas de lien : les deux derniers affichent leur date de dernière modification (19 février 2026 et 23 juillet 2025).
- Adaptation à tous les appareils : menu compact dès 900 px, grilles fluides, zones sûres des écrans à encoche, `100svh`, champs à 16 px sur mobile (pas de zoom iOS), mode paysage court, pas d'effets collants au toucher.
- Métadonnées Open Graph, données structurées JSON-LD, thème clair/sombre mémorisé.

## Sécurité

Le serveur local (`server.js`) envoie des en-têtes CSP, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy` et `Permissions-Policy`. Pour un hébergement statique, reproduis ces en-têtes au niveau du serveur si ton hébergeur le permet. Les fichiers `styles.css?v=9` et `script.js?v=8` évitent les caches obsolètes.

## Personnaliser

- **Textes et sections** : directement dans `index.html`.
- **Réalisations** : chaque carte de `#projets` contient son titre, sa description, ses étiquettes et un lien `target="_blank" rel="noopener noreferrer"` vers le site en ligne. Modifie le nom, le texte ou l'adresse directement dans la carte concernée. La carte FranceConnect n'a pas de lien, l'application étant prévue pour un usage local.
- **Tarifs** : tarifs indicatifs et négociables — **15 €** (Site Express), **49 €** (Site Pro), **gratuite selon le projet** (Supervision, sinon 29 €/mois), avec un bloc « Votre projet, votre prix » pour les demandes sur mesure. Modifie les montants directement dans la section `#tarifs` de `index.html`. Les boutons pré-remplissent le formulaire de contact (type de projet et message). Une FAQ répond aux questions fréquentes, dont la négociation des prix.
- **Adresse email** : `laelien.cve@gmail.com` apparaît dans le bloc Contact et dans le lien de secours de `index.html`. L'email de réception est défini par la clé Web3Forms.
- **Couleurs, arrondis, espacements** : variables en haut de `styles.css` (`:root` et `[data-theme="dark"]`).
- **Photo de profil** : remplacer le carré `.about-avatar` par une balise `<img>` dans `index.html`.
- Un lien de secours sous le formulaire permet d'écrire directement par email si l'envoi automatique échoue.
