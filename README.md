# Constellation Narrative CHILLS · V3

Site stratégique interactif de l'architecture narrative CHILLS · PAMOJA Bénin 2026 · ONG RAES.

Refonte complète sur le cadre éditorial V3 (juin 2026) : la question mère « Avoir 20 ans au Bénin »,
6 thèmes culturels, 6 valeurs, 6 personnages, 60 récits satellites, 5 audiences.

## Sections du site

| Section | Contenu |
| --- | --- |
| Constellation | Graphe interactif D3 : CHILLS au centre, thèmes, personnages, 60 récits. Clic = détail dans le panneau latéral. |
| Matrice | Les portes d'entrée par audience : porte principale, porte secondaire, à éviter en première intention. |
| Les 60 récits | Explorateur filtrable par thème, audience et arc de transformation (Révéler · Normaliser · Orienter). |
| Personnages | Les 6 personnages comme portes d'entrée vers les thèmes. |
| Boussole | Les 2 questions de validation avant production d'un récit. |

## Structure

```
index.html        Page unique
css/style.css     Styles
js/data.js        Données V3 (window.CHILLS_DATA, un seul objet global)
js/app.js         Application (IIFE : graphe, panneau, matrice, explorateur)
```

## Données

`js/data.js` est la seule source de vérité. Pour mettre à jour un récit, un thème ou la matrice,
modifier ce fichier uniquement. Chaque récit possède un champ `status`
(`a_produire` | `en_production` | `publie`), non affiché pour l'instant : il est prévu pour
l'évolution du site en outil de pilotage du calendrier éditorial.

## Déploiement

GitHub Pages, branche `main`, racine du repo. Aucun build : fichiers statiques.
D3 v7 est chargé via CDN (jsdelivr) : le site doit être servi en http(s), pas ouvert en `file://`.

## Source

Document maître : Constellation Narrative CHILLS, Version 3, juin 2026 (refonte sur cadre auteurs).
