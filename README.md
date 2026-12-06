# Laélien Cavé — Site vitrine

Site vitrine en une page, sans dépendance ni build : HTML, CSS et JavaScript natifs.
Style inspiré d'iOS : verre dépoli, coins arrondis, dégradés doux, mode clair/sombre, animations au scroll.

## Ouvrir le site

- **Simple aperçu** : ouvre `index.html` dans un navigateur (design uniquement).
- **Pour tester l'envoi du formulaire** : double-clique sur **`servir.bat`**. Il lance un petit serveur local et ouvre `http://localhost:8000/index.html`.
  Le formulaire n'envoie pas depuis un fichier `file://` : il faut passer par cette adresse `http://localhost` ou par le site mis en ligne.

## Configurer le formulaire (à faire une seule fois)

Le service utilisé est **[Web3Forms](https://web3forms.com/)** : gratuit (250 envois/mois), rapide (~1 seconde), aucun serveur à héberger.

1. Va sur **https://web3forms.com/** et clique sur **« Create your Form – Free »**.
2. Saisis `laelien.cve@gmail.com`, vérifie ta boîte mail (et les courriers indésirables) et confirme ton adresse.
3. Copie la **clé d'accès** affichée (un UUID).
4. Colle-la dans `script.js` à la ligne : `const WEB3FORMS_KEY = 'A_REMPLACER_PAR_TA_CLE';`
5. Remplace aussi `A_REMPLACER_PAR_TA_CLE` par la même clé dans l'attribut `value` du champ caché `access_key` de `index.html`.

Tant que la clé n'est pas collée, le formulaire affiche un message clair au lieu d'envoyer. Une fois configuré, l'email arrive en quelques secondes avec l'adresse du visiteur en « Répondre à ».

Si tu ouvres `index.html` directement (aperçu OpenCode ou fichier local), un avertissement s'affiche : utilise `servir.bat` ou le site en ligne pour envoyer.

## Publier le site

Dépose `index.html`, `styles.css` et `script.js` sur un hébergeur statique (GitHub Pages, Netlify, Vercel, OVH…).
`server.js` et `servir.bat` servent uniquement aux tests locaux et n'ont pas besoin d'être publiés.

## Personnaliser

- **Textes et sections** : directement dans `index.html`.
- **Tarifs** : tarifs indicatifs et négociables — **15 €** (Site Express), **49 €** (Site Pro), **gratuite selon le projet** (Supervision, sinon 29 €/mois), avec un bloc « Votre projet, votre prix » pour les demandes sur mesure. Modifie les montants directement dans la section `#tarifs` de `index.html`. Les boutons pré-remplissent le formulaire de contact (type de projet et message). Une FAQ répond aux questions fréquentes, dont la négociation des prix.
- **Adresse email** : `laelien.cve@gmail.com` apparaît dans le bloc Contact et dans le lien de secours de `index.html`. L'email de réception est défini par la clé Web3Forms.
- **Couleurs, arrondis, espacements** : variables en haut de `styles.css` (`:root` et `[data-theme="dark"]`).
- **Photo de profil** : remplacer le carré `.about-avatar` par une balise `<img>` dans `index.html`.
- Un lien de secours sous le formulaire permet d'écrire directement par email si l'envoi automatique échoue.
