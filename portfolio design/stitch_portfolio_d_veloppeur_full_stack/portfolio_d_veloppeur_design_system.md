---
name: "OuagaDev — Linear Dark"
description: "Système de design sombre, sobre et technique inspiré de Linear et Vercel pour un portfolio de développeur full-stack basé à Ouagadougou."
---

## Overview

**OuagaDev — Linear Dark** est un système de design pensé pour la lisibilité immédiate et la crédibilité technique. Inspiré de la précision de Linear et de la clarté structurelle de Vercel, il s'adresse aux recruteurs techniques et clients qui évaluent un profil de développeur full-stack en moins d'une minute avant d'explorer les réalisations en profondeur.

L'esthétique repose sur un minimalisme technique à fort contraste : un fond bleu nuit profond (`#0B0F19`), une typographie blanc cassé nette, des bordures fines à faible contraste et une seule couleur d'accentuation bleu électrique (`#3B82F6`) réservée aux actions principales et repères actifs.

## Colors

La palette repose sur des neutres froids très sombres pour éviter toute fatigue visuelle, associés à un texte blanc cassé haute lisibilité et à un unique accent bleu (`#3B82F6`). Les couleurs sémantiques de statut ne sont utilisées que pour les retours d'état (disponibilité, validation de formulaire).

- **Surface & Fond (`#0B0F19`) :** Toile de fond principale, profonde et sans noir pur `#000000`.
- **Conteneurs (`#111624`, `#161B27`, `#1E2536`) :** Hiérarchie subtile par paliers tonals pour les cartes, filtres et barres de navigation.
- **Accent unique (`#3B82F6`) :** Réservé aux boutons d'action principaux, états actifs de navigation/filtres, liens clés et repères de frise.

```yaml
colors:
  primary: "#3B82F6"
  on-primary: "#001A42"
  primary-container: "#172554"
  on-primary-container: "#D8E2FF"
  surface: "#0B0F19"
  on-surface: "#F1F5F9"
  surface-container-low: "#111624"
  surface-container: "#161B27"
  surface-container-high: "#1E2536"
  on-surface-variant: "#94A3B8"
  outline: "#2C303B"
  outline-variant: "#1E2433"
  success: "#22C55E"
  on-success: "#052E16"
  error: "#EF4444"
  on-error: "#3C0909"
```

## Typography

Une paire typographique technique et contemporaine : **Inter** assure la clarté des titres et du texte courant grâce à sa grande hauteur d'x, tandis que **JetBrains Mono** structure les détails techniques (étiquettes de technologies, dates de parcours, métadonnées de projets et rôles).

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 58px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.6px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.7px
  headline-lg-mobile:
    fontFamily: "Inter"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.3px
  title-md:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.1px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

La page suit une grille fixe centrée d'une largeur maximale de `1152px` (`max-w-6xl`) avec de larges marges latérales et une respiration verticale généreuse entre les 7 sections. L'échelle d'espacement repose sur un pas strict de `4px` / `8px`.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 96px
  page-margin: 32px
```

## Elevation & Depth

La hiérarchie visuelle repose sur des **surfaces tonales étagées** (`surface` → `surface-container-low` → `surface-container`) et des **bordures fines à faible contraste** (`1px solid #1E2433` / `#2C303B`), sans ombres portées lourdes ni flous décoratifs excessifs. Au survol d'une carte interactive, la bordure s'éclaircit subtilement vers `#2C303B` ou l'accent `#3B82F6`.

## Shapes

Des rayons d'angles modérés et cohérents renforcent l'aspect rigoureux et structuré : `8px` par défaut pour les boutons et champs de saisie, `12px` pour les cartes de projets et compétences, et `9999px` pour les étiquettes techniques et indicateurs de statut.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Les transitions restent rapides, sèches et fonctionnelles : retour immédiat au survol des boutons, liens et filtres (`150ms`), et apparition discrète des cartes filtrées. Aucune animation en boucle ni effet purement décoratif.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Ton :** Direct, factuel, professionnel et sans emphase publicitaire. Zéro buzzword, zéro chiffre inventé.
- **Casse :** Casse de phrase française standard (majuscule uniquement au premier mot et aux noms propres).
- **Libellés d'action :** Verbes à l'infinitif ou expressions claires (« Voir mes projets », « Télécharger mon CV », « Voir les détails », « Code », « Envoyer le message »).
- **Détails techniques :** Noms exacts des technologies (`Java 17`, `Spring Boot`, `Hibernate/JPA`, `Angular`, `MySQL`, `JWT`, `BCrypt`, `Git`, `Linux`) en police monospace.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
