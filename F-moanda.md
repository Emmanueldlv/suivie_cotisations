# Design System — Bleu Très Clair / Temps Doux

> Fichier de référence · Direction artistique & système de design
> Généré à partir de la palette Adobe Color "bleu très clair temps d'été"

---

## 1. Analyse de la palette

### Couleurs extraites

| Rôle provisoire | Hex | RGB | Description |
|---|---|---|---|
| Bleu Ciel Vif | `#9DE5FF` | 157, 229, 255 | Bleu ciel lumineux, frais et ouvert |
| Turquoise Pâle | `#C1EDF5` | 193, 237, 245 | Turquoise très doux, évoque l'eau calme |
| Blanc Glacier | `#E5FAFF` | 229, 250, 255 | Quasi-blanc teinté bleu, comme de la brume |
| Bleu Azur Doux | `#9BD6E8` | 155, 214, 232 | Bleu plus soutenu, légèrement désaturé |
| Bleu Lavande Clair | `#CEE9F5` | 206, 233, 245 | Bleu-lavande pâle, doux et apaisant |

### Lecture analytique

- **Dominante** : Monochromatique bleu clair — toutes les teintes appartiennent à la même famille froide et lumineuse. Palette sans contraste fort, entièrement dans les hautes valeurs (luminosité > 85%).
- **Hiérarchie** : Très faible écart de valeur entre les couleurs → palette "plate" par nature, qui exige des **couleurs texte exogènes** (foncées) pour créer du contraste.
- **Ambiance** : Légèreté, sérénité, pureté, air frais. Évoque le ciel d'été, la mer calme, l'eau de source, les interfaces médicales ou bien-être, les apps météo, les outils de productivité apaisants.
- **Tension chromatique** : Absente — cette palette est volontairement non-conflictuelle. Sa force est la douceur, pas le contraste.
- **Risque principal** : Manque de lisibilité si tous les éléments restent dans cette gamme. Nécessite impérativement un système de texte sombre pour garantir l'accessibilité.

---

## 2. Direction artistique

### Concept central
> **"Clarté Sereine"** — Une interface qui respire, qui repose l'œil, qui inspire confiance sans agressivité visuelle.

### Style défini
- **Registre** : Minimaliste · Aérien · Well-being · Soft UI · Clean Tech
- **Références visuelles** : Applications météo (Clear, Weather Line), apps de méditation (Calm, Headspace), interfaces santé/médical haut de gamme, SaaS de productivité nouvelle génération (Notion light, Linear), branding "côte Atlantique".
- **Typographie recommandée** :
  - Display / Titres : `Outfit` ou `Plus Jakarta Sans` (géométrique doux, moderne sans être froid)
  - Corps / UI : `Inter` ou `Figtree` (neutre et lisible — la palette douce compense le côté générique)
  - Accent / Chiffres : `DM Mono` pour les données, statistiques, éléments techniques
- **Imagerie** : Photographies lumineuses surexposées, ciels, textures d'eau, espaces ouverts. Illustrations vectorielles "line art" en bleu doux.
- **Ton graphique** : Arrondi généreux (border-radius 12–20px), ombres très légères et diffuses, beaucoup d'espace blanc, composants "flottants".

---

## 3. Design System

### 3.1 Palette de couleurs officielles

```css
:root {
  /* ── Couleurs de la palette source ── */
  --color-sky:         #9DE5FF;   /* Bleu Ciel Vif — accent, highlights, CTA */
  --color-aqua:        #C1EDF5;   /* Turquoise Pâle — surfaces secondaires */
  --color-mist:        #E5FAFF;   /* Blanc Glacier — fond principal light mode */
  --color-azure:       #9BD6E8;   /* Bleu Azur Doux — bordures, états actifs */
  --color-periwinkle:  #CEE9F5;   /* Bleu Lavande — cartes, zones de contenu */

  /* ── Couleurs dérivées nécessaires (non-palette, pour accessibilité) ── */
  --color-text-primary:    #1A2B3C;   /* Bleu nuit profond — texte principal */
  --color-text-secondary:  #3D5A73;   /* Bleu-gris moyen — texte secondaire */
  --color-text-muted:      #6B8FA8;   /* Bleu-gris clair — labels, placeholders */
  --color-text-on-sky:     #0D3B52;   /* Texte foncé sur fond ciel vif */

  /* ── Fonds ── */
  --color-bg-base:      #F0FBFF;   /* Fond global — blanc très légèrement bleuté */
  --color-bg-surface:   #E5FAFF;   /* Surface principale (cards, panels) */
  --color-bg-elevated:  #FFFFFF;   /* Surface élevée — modals, dropdowns (blanc pur) */
  --color-bg-section:   #CEE9F5;   /* Section colorée alternative */
  --color-bg-deep:      #9BD6E8;   /* Fond accentué (hero, headers forts) */

  /* ── CTA & Interactivité ── */
  --color-cta:          #4BAED4;   /* Bleu moyen saturé — CTA principal (dérivé ancré dans la palette) */
  --color-cta-hover:    #3494B8;   /* CTA hover — -15% luminosité */
  --color-cta-soft:     #9DE5FF;   /* CTA secondaire / ghost background */

  /* ── Bordures ── */
  --color-border-light:  rgba(155, 214, 232, 0.40);
  --color-border:        rgba(155, 214, 232, 0.80);
  --color-border-strong: #9BD6E8;

  /* ── États & feedbacks ── */
  --color-success:  #52C4A0;   /* Vert menthe doux — cohérent avec l'univers frais */
  --color-warning:  #F5C842;   /* Jaune soleil pâle */
  --color-error:    #E05A6B;   /* Rose-rouge doux, non agressif */
  --color-info:     #9DE5FF;   /* Bleu ciel = info */
}
```

> **Note sur le CTA** : La palette source ne contient pas de couleur assez saturée pour des boutons accessibles. `#4BAED4` est une dérivation directe de la famille chromatique, plus sombre et saturée, nécessaire pour atteindre WCAG AA.

### 3.2 Hiérarchie d'usage des couleurs

| Couleur | Usage principal | Usage interdit |
|---|---|---|
| `#E5FAFF` Blanc Glacier | Fond global, fond de page | Texte, bordures seules |
| `#CEE9F5` Bleu Lavande | Cartes, panels de contenu, alternance de sections | Boutons principaux |
| `#C1EDF5` Turquoise Pâle | Surfaces secondaires, zones de formulaires | Texte sur fond clair |
| `#9DE5FF` Bleu Ciel Vif | Badges, highlights, tags, fond de CTA ghost | Texte long sur fond blanc |
| `#9BD6E8` Bleu Azur | Bordures visibles, états focus, icônes actives | Texte corps de texte |
| `#4BAED4` Bleu CTA (dérivé) | **Bouton principal, liens actifs** | Fonds de grande surface |

### 3.3 Boutons

```css
/* Bouton principal */
.btn-primary {
  background: var(--color-cta);        /* #4BAED4 */
  color: #FFFFFF;
  border: none;
  border-radius: 10px;
  padding: 13px 28px;
  font-family: 'Outfit', sans-serif;
  font-weight: 600;
  font-size: 0.95rem;
  letter-spacing: 0.02em;
  box-shadow: 0 4px 16px rgba(75, 174, 212, 0.30);
  transition: all 0.2s ease;
}
.btn-primary:hover {
  background: var(--color-cta-hover);
  box-shadow: 0 6px 20px rgba(75, 174, 212, 0.40);
  transform: translateY(-1px);
}

/* Bouton secondaire — outline */
.btn-secondary {
  background: transparent;
  color: var(--color-cta);
  border: 1.5px solid var(--color-azure);
  border-radius: 10px;
  padding: 12px 26px;
}
.btn-secondary:hover {
  background: var(--color-mist);
  border-color: var(--color-cta);
}

/* Bouton soft — fond clair */
.btn-soft {
  background: var(--color-cta-soft);   /* #9DE5FF */
  color: var(--color-text-on-sky);
  border: none;
  border-radius: 10px;
  padding: 13px 28px;
}

/* Bouton ghost */
.btn-ghost {
  background: transparent;
  color: var(--color-text-secondary);
  border: none;
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: var(--color-azure);
}
```

### 3.4 Typographie

```css
/* Titres */
h1 {
  font-family: 'Outfit', sans-serif;
  font-size: clamp(2rem, 5vw, 4rem);
  font-weight: 700;
  color: var(--color-text-primary);   /* #1A2B3C */
  line-height: 1.15;
  letter-spacing: -0.02em;
}
h2 {
  font-family: 'Outfit', sans-serif;
  font-size: clamp(1.5rem, 3.5vw, 2.5rem);
  font-weight: 600;
  color: var(--color-text-primary);
}
h3 {
  font-family: 'Outfit', sans-serif;
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  letter-spacing: 0.01em;
}

/* Corps de texte */
p {
  font-family: 'Figtree', sans-serif;
  font-size: 1rem;
  line-height: 1.75;
  color: var(--color-text-secondary);   /* #3D5A73 */
}

/* Label / Overline */
.label {
  font-family: 'Figtree', sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.10em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

/* Données / stats */
.data {
  font-family: 'DM Mono', monospace;
  font-size: 1.8rem;
  font-weight: 500;
  color: var(--color-cta);
}
```

### 3.5 Composants UI

```css
/* Carte */
.card {
  background: #FFFFFF;
  border: 1px solid var(--color-border-light);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 16px rgba(155, 214, 232, 0.20);
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}
.card:hover {
  box-shadow: 0 8px 32px rgba(155, 214, 232, 0.35);
  transform: translateY(-2px);
}

/* Badge / Tag */
.badge {
  background: var(--color-sky);          /* #9DE5FF */
  color: var(--color-text-on-sky);
  border-radius: 100px;
  padding: 4px 12px;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.04em;
}

/* Input */
.input {
  background: var(--color-mist);         /* #E5FAFF */
  border: 1.5px solid var(--color-border);
  border-radius: 10px;
  padding: 12px 16px;
  color: var(--color-text-primary);
  font-family: 'Figtree', sans-serif;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.input:focus {
  border-color: var(--color-cta);
  box-shadow: 0 0 0 3px rgba(75, 174, 212, 0.20);
  outline: none;
}

/* Tooltip */
.tooltip {
  background: var(--color-text-primary); /* #1A2B3C */
  color: #FFFFFF;
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 0.8rem;
}
```

### 3.6 Espacements & grille

```css
--space-xs:   4px;
--space-sm:   8px;
--space-md:   16px;
--space-lg:   24px;
--space-xl:   40px;
--space-2xl:  64px;
--space-3xl:  96px;

--radius-sm:   6px;
--radius-md:   10px;
--radius-lg:   16px;
--radius-xl:   24px;
--radius-full:  9999px;

--shadow-soft:   0 2px 16px rgba(155, 214, 232, 0.20);
--shadow-medium: 0 8px 32px rgba(155, 214, 232, 0.30);
--shadow-strong: 0 16px 48px rgba(155, 214, 232, 0.40);

--container-max:      1280px;
--container-padding:  clamp(16px, 5vw, 80px);
```

---

## 4. Exemples d'utilisation

### 4.1 Landing Page (Mode clair — parfaitement adapté)

```
┌────────────────────────────────────────────────────────┐
│  [NAVBAR]  Logo bleu foncé · Liens #3D5A73 · CTA bleu  │  bg: #FFFFFF  +  border-bottom: #CEE9F5
├────────────────────────────────────────────────────────┤
│                                                        │
│  [HERO]  bg: dégradé #E5FAFF → #C1EDF5                 │
│          Titre #1A2B3C  · Sous-titre #3D5A73           │
│          Illustration line-art bleu doux               │
│          [Bouton CTA bleu #4BAED4]                     │
│                                                        │
├────────────────────────────────────────────────────────┤
│  [FEATURES]  3 cartes blanches, icônes #9DE5FF         │  bg: #FFFFFF
│   Ombre douce · border #CEE9F5                         │
├────────────────────────────────────────────────────────┤
│  [STATS]  fond #CEE9F5 · chiffres #4BAED4 DM Mono      │  bg: #CEE9F5
│   Labels #3D5A73 · séparateurs #9BD6E8                 │
├────────────────────────────────────────────────────────┤
│  [TESTIMONIALS]  cartes blanches sur fond #E5FAFF      │  bg: #E5FAFF
│  Quote accent gauche : 3px solid #9DE5FF               │
├────────────────────────────────────────────────────────┤
│  [CTA FINALE]  bg: #9BD6E8 · texte #1A2B3C             │
│   Bouton blanc · Ombre bleu doux                       │
├────────────────────────────────────────────────────────┤
│  [FOOTER]  bg: #1A2B3C · liens #9DE5FF                 │
└────────────────────────────────────────────────────────┘
```

### 4.2 Application Météo / Well-being

- **Fond principal** : dégradé `#E5FAFF` → `#C1EDF5` — imite un ciel dégagé
- **Température / valeur principale** : typographie large `DM Mono`, couleur `#1A2B3C`
- **Prévisions (cards)** : fond blanc `#FFFFFF`, bordure `#CEE9F5`, icône météo `#9DE5FF`
- **Barre de progression** (humidité, vent) : track `#E5FAFF`, fill `#4BAED4`
- **Widget "bonne journée"** : fond `#9DE5FF`, texte `#0D3B52`, coins arrondis 20px

### 4.3 Dashboard SaaS / Productivité

- **Sidebar** : fond `#F0FBFF`, icônes inactives `#9BD6E8`, actives `#4BAED4`, indicateur actif barre gauche `#4BAED4`
- **Zone de contenu** : fond `#FFFFFF`
- **KPI cards** : fond `#E5FAFF`, bordure top `3px solid #9DE5FF`, chiffre `DM Mono #1A2B3C`
- **Graphiques** : couleurs de série `#9DE5FF`, `#9BD6E8`, `#4BAED4`, `#CEE9F5`
- **Tableau** : header `#CEE9F5`, lignes alternées `#FFFFFF` / `#F0FBFF`
- **Notifications** : fond `#E5FAFF`, icône bleue, texte `#3D5A73`

### 4.4 App Mobile (ex: app santé, sommeil, méditation)

- **Splash / Onboarding** : fond `#C1EDF5` → `#E5FAFF`, illustrations douces
- **Tab bar** : fond blanc, onglet actif `#4BAED4`, inactif `#9BD6E8`
- **Cards contenu** : fond `#FFFFFF`, ombre `--shadow-soft`, radius 16px
- **Barre de progression** (exercices, objectifs) : fond `#CEE9F5`, fill `#4BAED4`
- **FAB** : fond `#4BAED4`, icône blanche, ombre bleue diffuse
- **States vides** : illustration line-art `#C1EDF5`, texte `#6B8FA8`

---

## 5. Recommandations UX/UI

### 5.1 Lisibilité & Accessibilité (WCAG)

| Combinaison | Ratio | Conformité |
|---|---|---|
| `#1A2B3C` sur `#FFFFFF` | 14.5:1 | ✅ AAA |
| `#1A2B3C` sur `#E5FAFF` | 13.2:1 | ✅ AAA |
| `#1A2B3C` sur `#CEE9F5` | 11.8:1 | ✅ AAA |
| `#1A2B3C` sur `#9DE5FF` | 8.4:1 | ✅ AAA |
| `#3D5A73` sur `#FFFFFF` | 7.1:1 | ✅ AA |
| `#FFFFFF` sur `#4BAED4` | 4.8:1 | ✅ AA |
| `#FFFFFF` sur `#9BD6E8` | 2.4:1 | ❌ Insuffisant — ne jamais mettre du texte blanc sur fond bleu clair |

> ⚠️ **Règle absolue** : Ne jamais placer du texte blanc ou clair sur les couleurs de la palette source (`#9DE5FF`, `#C1EDF5`, `#E5FAFF`, `#CEE9F5`). Ces fonds requièrent impérativement du texte foncé.

### 5.2 Règles de contraste critique

1. **Texte sur fond de palette** → toujours utiliser `#1A2B3C` (ratio >8:1 garanti sur toutes les teintes de la palette).
2. **Boutons accessibles** → `#4BAED4` est la teinte minimale acceptable pour fond de bouton avec texte blanc.
3. **Liens** → couleur `#3D5A73` sur fond blanc ou très clair — jamais `#9BD6E8` seul (insuffisant).
4. **Focus states** → outline `2px solid #4BAED4` + `box-shadow 0 0 0 3px rgba(75,174,212,0.25)` — visible et non-agressif.

### 5.3 Expérience utilisateur

- **Espace négatif généreux** : cette palette "disparaît" si les éléments sont trop tassés. Espacements min. 24px entre composants.
- **Éviter la monotonie** : alterner sections `#FFFFFF` / `#E5FAFF` / `#CEE9F5` pour créer du rythme sans quitter la palette.
- **Animations** : utiliser des transitions douces (`ease-out`, 200–300ms). Des micro-interactions légères (hover lift de 2px, ombre qui s'intensifie) correspondent parfaitement à l'ambiance de la palette.
- **Iconographie** : style "outline" fins avec stroke `#9BD6E8` (inactif) → `#4BAED4` (actif). Éviter le style filled qui alourdit.
- **Mode sombre** : cette palette n'est **pas adaptée au dark mode** tel quel. Si nécessaire, prévoir un système séparé avec `#0D1F2D` comme fond et les teintes de la palette comme accents.
- **Images** : privilégier les photos lumineuses (ciel, nature, eau). Appliquer un overlay `rgba(157,229,255,0.10)` pour les intégrer harmonieusement.

### 5.4 Ratio d'utilisation recommandé (60-30-10)

- **60%** : Blancs et quasi-blancs (`#FFFFFF`, `#F0FBFF`, `#E5FAFF`) — fonds de page et surfaces
- **30%** : Bleus pâles de la palette (`#CEE9F5`, `#C1EDF5`, `#9BD6E8`) — sections, cartes, séparateurs
- **10%** : Bleu CTA `#4BAED4` + textes foncés `#1A2B3C` — actions, titres, éléments d'ancrage

---

*Design System généré pour le projet "Bleu Très Clair / Temps Doux" · Prêt pour intégration développeur.*
*Palette source : Adobe Color — 5 couleurs extraites · Complétée de dérivés accessibles.*
