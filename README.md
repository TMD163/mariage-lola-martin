# Lola & Martin — site de réponse

Une page HTML statique, hébergée sur GitHub Pages à l’adresse <https://chenevez-deramecourt.fr>. Les réponses du formulaire sont écrites dans la feuille Google « RSVP – Site du mariage » par un script Apps Script.

| Fichier | Rôle |
|---|---|
| `index.html` | La page, ses styles et le script du formulaire |
| `apps-script/Code.gs` | Le script à coller dans la feuille Google |
| `CNAME` | Le domaine personnalisé pour GitHub Pages |
| `favicon.jpg`, `og.jpg` | L’icône et l’image d’aperçu des liens partagés |

## 1. Déployer le script Google

1. Ouvrir la feuille « RSVP – Site du mariage », puis **Extensions › Apps Script**.
2. Remplacer le contenu de `Code.gs` par celui de `apps-script/Code.gs`, puis enregistrer.
3. **Déployer › Nouveau déploiement**, type **Application Web** :
   - Exécuter en tant que : **Moi**
   - Qui a accès : **Tout le monde**
4. Autoriser l’accès quand Google le demande, puis copier l’**URL de l’application Web** (elle finit par `/exec`).
5. Dans `index.html`, coller cette URL dans `const SCRIPT_URL = "";`.

Pour vérifier, ouvrir l’URL `/exec` dans le navigateur : elle doit afficher `{"ok":true,"message":"Le script RSVP est en ligne."}`.

Après une modification de `Code.gs`, faire **Déployer › Gérer les déploiements › Modifier › Nouvelle version** : l’URL reste la même.

## 2. Publier sur GitHub Pages

1. Envoyer ces fichiers dans un dépôt GitHub public.
2. Dans le dépôt : **Settings › Pages › Build and deployment** : *Deploy from a branch*, branche `main`, dossier `/ (root)`.
3. Le champ **Custom domain** doit afficher `chenevez-deramecourt.fr` (lu dans le fichier `CNAME`).
4. Une fois le DNS en place, cocher **Enforce HTTPS**.

## 3. Relier le domaine chez OVH

Dans **Web Cloud › Noms de domaine › chenevez-deramecourt.fr › Zone DNS** :

1. Supprimer les enregistrements **A** et **AAAA** du domaine principal et l’enregistrement de `www` créés par OVH. Ne pas toucher aux **MX**, **SPF** et **TXT** (e-mail).
2. Ajouter :

| Type | Sous-domaine | Cible |
|---|---|---|
| A | *(vide)* | `185.199.108.153` |
| A | *(vide)* | `185.199.109.153` |
| A | *(vide)* | `185.199.110.153` |
| A | *(vide)* | `185.199.111.153` |
| AAAA | *(vide)* | `2606:50c0:8000::153` |
| AAAA | *(vide)* | `2606:50c0:8001::153` |
| AAAA | *(vide)* | `2606:50c0:8002::153` |
| AAAA | *(vide)* | `2606:50c0:8003::153` |
| CNAME | `www` | `tmd163.github.io.` |

La propagation prend de quelques minutes à quelques heures.
