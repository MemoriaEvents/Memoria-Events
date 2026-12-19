# Memoria Events · installer l'application

Compte environ 20 minutes la première fois.

## 1. Le classeur Google (tes données)

1. Va sur sheets.google.com et crée un classeur vide nommé **Memoria Events**.
2. Menu **Extensions > Apps Script**.
3. Efface le contenu du fichier `Code.gs` et colle à la place tout le fichier **Code.gs** fourni.
4. Ligne `const CLE = 'CHANGE-MOI';` : remplace `CHANGE-MOI` par un code secret de ton choix (au moins 12 caractères). Garde-le : l'appli te le demandera.
5. Clique sur l'icône disquette (Enregistrer).
6. En haut, choisis la fonction **installer** puis clique sur **▶ Exécuter**. Google demande des autorisations : accepte-les (« Paramètres avancés » puis « Accéder à… » si un avertissement s'affiche ; c'est normal, le script est le tien). Les onglets Clients, Devis et Factures apparaissent dans le classeur.
7. **Déployer > Nouveau déploiement** > roue dentée > **Application Web** :
   - Exécuter en tant que : **Moi**
   - Qui peut accéder : **Tout le monde**
8. Clique sur **Déployer** et copie l'**URL de l'application Web** (elle finit par `/exec`).

Plus tard, si tu modifies le script : Déployer > Gérer les déploiements > crayon > Version : « Nouvelle version ». L'URL reste la même.

## 2. GitHub (l'hébergement gratuit)

1. Crée un compte sur github.com.
2. Bouton **+** > **New repository**, nom par exemple `memoria`, **Public**, puis **Create repository**.
3. Clique sur **uploading an existing file** et glisse **tout le contenu** du dossier (index.html, manifest.webmanifest, sw.js, et les dossiers `icons` et `lib`). Puis **Commit changes**.
4. **Settings > Pages** : Source « Deploy from a branch », branche **main**, dossier **/ (root)**, **Save**.
5. Après 1 à 2 minutes, l'adresse s'affiche : `https://ton-nom.github.io/memoria/`.

Aucune donnée client n'est stockée sur GitHub : seulement l'appli. Ne mets jamais le fichier Code.gs sur GitHub (il contient ton code secret).

## 3. Installer l'appli

- **iPhone** : ouvre l'adresse dans **Safari** > bouton Partager > **Sur l'écran d'accueil**.
- **Android** : ouvre l'adresse dans **Chrome** > menu ⋮ > **Installer l'application**.
- **Ordinateur** : dans Chrome ou Edge, icône d'installation à droite de la barre d'adresse.

Au premier lancement, colle l'URL `/exec` et ton code secret. Fais pareil sur chaque appareil.

## 4. Personnaliser

- **Ton logo** : remplace `icons/logo.png` par ton logo (PNG carré de préférence) dans GitHub. Il apparaît dans l'appli et sur les PDF. Les icônes de l'écran d'accueil sont `icon-180.png`, `icon-192.png`, `icon-512.png` et `icon-maskable-512.png` (mêmes noms, mêmes tailles).
- **Réglages** dans l'appli : adresse, téléphone, SIRET, tarifs, acompte, mention TVA, IBAN, messages d'envoi.

## Bon à savoir

- **E-mail** : le devis part en pièce jointe depuis ton Gmail (environ 100 envois par jour avec un compte Gmail gratuit).
- **WhatsApp** : sur téléphone, le bouton ouvre le partage avec le PDF joint ; choisis WhatsApp puis le client. Sur ordinateur, le PDF est téléchargé et WhatsApp s'ouvre sur la conversation du client.
- **Devis signé** : « Importer le devis signé » range le PDF ou la photo dans Google Drive (dossier « Memoria Events - Devis signés ») et passe le devis en « Signé ».
- **Hors connexion** : l'appli s'ouvre quand même ; les modifications partent vers le classeur dès le retour du réseau.
- **Sauvegarde** : le classeur Google est ta sauvegarde. Réglages > « Télécharger une sauvegarde » en crée une copie en plus.
