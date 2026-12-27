# PLAN — Finaliser et publier le portfolio

> Session : « Suis `PLAN-FINALISATION.md`. » — 8 h au total, découpables.
> Objectif : une URL publique, un nom, 5 projets illustrés, un CV téléchargeable.

## État vérifié (14/12/2026)

- 6 pages projet : `projets/bibesta.html`, `esaf.html`, `vtech-digest.html`, `afro-land.html`,
  `file-attente.html` et `medirdv.html`. CSS : `style.css` (376 l.) + `projet.css` (321 l.), JS : `script.js` (44 l.).
- **Placeholders encore présents** : `Votre Nom`, `Votre ville`, `Portfolio · Votre Nom`,
  et le lien LinkedIn pointe vers `https://www.linkedin.com/` (générique).
- **`cv.pdf` référencé 2 fois mais absent** → 404.
- **Images manquantes** : `images/photo.webp` (index), `images/afroland.webp`.
  Seules `bibesta-catalogue.webp` et `bibesta-connexion.webp` existent.
- Seule la page BIBESTA a des captures ; ESAF, VTECH, AFRO_LAND, file d'attente n'en ont **aucune**.
- Dépôt **privé**, **aucun GitHub Pages** (API `pages` → 404), aucune URL publique.

## Definition of done

- [ ] `grep -ri "votre nom\|votre ville" .` ne renvoie rien
- [ ] `images/` contient au moins 2 captures par projet (12 fichiers)
- [ ] `cv.pdf` présent et identique à `NEW_CV.pdf`
- [ ] URL `https://<nom>.netlify.app` ouverte en navigation privée, sur mobile
- [ ] Les 5 pages projet répondent en 200 et toutes les images s'affichent
- [ ] Même titre et mêmes liens sur CV, portfolio, LinkedIn et GitHub

---

## Étape 1 — Identité (30 min)

```bash
cd /home/darkflash1/projet/portfolio
grep -rn "Votre\|votre ville\|linkedin.com\"" --include=*.html .
```

Remplacer partout :

| Avant | Après |
|---|---|
| `Votre Nom` | `TINGUIERI Mohamad Bachar` |
| `Votre ville` | `Ouagadougou, Burkina Faso` |
| `https://www.linkedin.com/` | ton URL LinkedIn réelle |
| `<title>Portfolio · Votre Nom</title>` | `TINGUIERI Mohamad Bachar — Développeur Java / Angular` |

Attention aux balises `aria-label`, `alt` et `<meta name="description">` : le nom y apparaît aussi.

## Étape 2 — Images (3 h)

Convention de nommage : `images/<projet>-<ecran>.webp`

| Projet | Captures attendues |
|---|---|
| BIBESTA | connexion, catalogue, fiche livre (2 déjà là) |
| ESAF | catalogue public, back-office produit, commande/facture |
| VTECH | édition du jour, note du jour, archives |
| AFRO_LAND | carte interactive, fiche pays, liste des régions |
| File d'attente | écran client, écran guichet, écran salle |
| MediRDV | connexion, disponibilités médecin, recherche de créneau |

Contraintes :

- Format `.webp`, largeur **1200 px**, poids **< 200 Ko**.
- Aucune donnée réelle : noms, e-mails, numéros, photos → jeu de démonstration.
- Aucun secret visible (mot de passe, token, `.env`, URL interne).

```bash
# si cwebp est installé
cwebp -q 80 capture.png -o images/esaf-catalogue.webp
# sinon : ImageMagick
convert capture.png -resize 1200x -quality 80 images/esaf-catalogue.webp
```

Remplacer aussi `images/photo.webp` (portrait) ou supprimer le bloc `<img>` commenté
dans `index.html` — une photo n'est pas obligatoire.

## Étape 3 — Contenu des pages projet (3 h)

Structure imposée pour chacune des 5 pages :

1. **Problème** (2 phrases : pour qui, quel manque).
2. **Ce que j'ai fait** (3 puces max, à la première personne).
3. **Stack** (une ligne).
4. **3 décisions techniques** (et pourquoi, pas seulement quoi).
5. **Résultat chiffré** (tests, commits, fichiers, temps de réponse).
6. **Liens** : démo (si elle existe) + code (si public).

Règles :

- Pas de lien mort : si la démo n'existe pas encore, écrire « Démo sur demande ».
- ESAF et RH Suite : ne jamais publier le code, seulement archi + captures + chiffres.
- Une page sans chiffre n'est pas terminée.

## Étape 4 — CV + contact (30 min)

```bash
cp /home/darkflash1/projet/NEW_CV.pdf /home/darkflash1/projet/portfolio/cv.pdf
grep -n "cv.pdf" index.html      # 2 occurrences
```

- Vérifier que le bouton « Télécharger mon CV » fonctionne.
- Section contact : `mailto:` + `tel:` cliquables, GitHub, LinkedIn, nedawork.com.
- Supprimer le texte « Un stage à proposer ? » s'il sonne trop quémandeur → « Disponible pour un stage ».

## Étape 5 — Déploiement (1 h)

### Option A — Netlify Drop (recommandée, 10 min)

1. Aller sur `https://app.netlify.com/drop`.
2. Glisser **le dossier `portfolio/`** (pas le `.zip`).
3. Renommer le site : `tinguieri-bachar` → `https://tinguieri-bachar.netlify.app`.
4. Vérifier en navigation privée et sur téléphone.

> Le dossier contient `.git/` et un `.zip` : les exclure du glisser-déposer
> (Netlify ignore `.git`, mais pas le zip — le supprimer avant).

### Option B — GitHub Pages (si tu veux tout garder sur GitHub)

1. Rendre le dépôt public **ou** passer à un plan qui autorise Pages sur dépôt privé.
2. `Settings → Pages → Source: Deploy from a branch → main / (root)`.
3. Attendre 1–2 min → `https://darkflash1.github.io/portfolio/`.
4. Vérifier que les chemins relatifs (`images/`, `projets/`, `style.css`) fonctionnent.

### Après déploiement

- Ajouter l'URL dans le README du dépôt `portfolio`.
- Ajouter l'URL dans l'en-tête du CV (`cv-source.html`) **puis régénérer le PDF**.
- Ajouter l'URL dans la bio GitHub et LinkedIn.

## Étape 6 — Contrôle final (30 min)

```bash
# liens internes cassés
grep -rhoE 'href="[^"]+"' *.html projets/*.html | sort -u

# images référencées mais absentes
for f in $(grep -rhoE '(src|href)="[^"]+\.(webp|jpg|png|pdf)"' *.html projets/*.html | cut -d'"' -f2); do
  [ -f "$f" ] || [ -f "projets/$f" ] || echo "MANQUANT: $f"
done
```

Checklist manuelle :

- [ ] 6 pages accessibles depuis l'accueil
- [ ] Retour à l'accueil depuis chaque page
- [ ] `cv.pdf` se télécharge
- [ ] Aucune image cassée
- [ ] Lisibilité mobile (texte ≥ 14 px, boutons ≥ 44 px)
- [ ] Titre et description présents sur chaque page (`<title>`, `<meta description>`)
- [ ] Aucun lien `localhost`

## Risques

| Risque | Parade |
|---|---|
| Données réelles dans les captures (ESAF/RH) | jeu de démo, floutage, accord écrit |
| Google Fonts inaccessible | accepter la police système en repli (`font-family` déjà en cascade) |
| Site publié avec des placeholders | ne publier qu'après l'étape 1 |
| Portfolio privé sans Pages | Netlify Drop, ou rendre le dépôt public |

## Hors périmètre

Refonte graphique, blog, version anglaise du site, nom de domaine payant.
