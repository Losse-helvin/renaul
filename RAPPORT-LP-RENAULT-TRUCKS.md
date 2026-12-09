# Rapport de livraison — Landing Pages Renault Trucks (UbePro)

Date : 2026-12-09 · Branche : `arena/99a5688a-renaul` · Dossiers livrés : `renault-trucks-e-tech-trafic/` et `renault-trucks-master-electrique/`

## Tableau de synthèse

| Élément | Statut |
|---|---|
| Analyse des deux kitsmails | ✅ Terminé |
| Audit des LP existantes (Fiat, Citroën) | ✅ Terminé — **Lexus absente du repo** (non livrée dans le clone) |
| LP E-Tech Trafic | ✅ Créée, testée localement, prête à déployer |
| LP Master électrique | ✅ Créée, testée localement, prête à déployer |
| Images officielles | ✅ Intégrées (renault-trucks.fr / media.renault.com) — 1 visuel presse à valider (voir §4) |
| Formulaires | ✅ Fonctionnels (SMS vérifié requis + CRM Hellolead + Google Sheets) — **formId CRM à enregistrer** |
| Mentions légales | 🟡 Intégrées (vérifiées sur ubepro.fr) — identité du responsable de traitement Renault Trucks **[À VALIDER]** |
| Responsive | 🟡 CSS mobile-first testé (parse + jsdom) — **à valider visuellement** (aucun navigateur headless dans le sandbox ; CDN Playwright inaccessibles) |
| Tracking | 🟡 UTM / gclid / msclkid / fbclid / page_url propagés (tests jsdom OK) · GA4 partagé conservé · **conteneur GTM Renault Trucks [À VALIDER]** |
| Publication UbePro.fr | ❌ **Non publié** — aucun accès de production fourni |

## 1. Contenu des kitsmails (analysé)

Les deux kitsmails sont des e-mails 600px (header.jpg + cta.png + img1/img2 + logo.png, hébergés sur pics.nocibpo.com — domaine **inaccessible depuis le sandbox**, assets non téléchargeables ; logo et CTA ont été recréés en SVG/CSS).

**Trafic** : accroche « Entre pros, on se comprend » ; pitch « brouette / skateboard » ; CTA « Échanger avec un conseiller » ; H2 « Nouveau Renault Trucks E-Tech Trafic » ; mention « *Selon la première échéance » ; réseau Hellolead (CNIL 1750751).
**Master** : même accroche/pitch ; CTA « Réserver un essai » ; H2 « Thermique ou électrique » ; mention « *Selon la première échéance ».

Les kitsmails ne contiennent **aucun prix, aucune offre chiffrée** : n’en affiche aucun et marque **[À VALIDER]** tout ajout commercial.

## 2. Pages créées

Structure (les deux pages) : topbar (wordmark + « Offre réservée aux professionnels ») → hero (H1 kitmail, CTA jaune Renault) → bandeau chiffres clés (chevauchant le hero) → pitch kitmail « brouette/skateboard » → 2 cartes versions → 6 arguments (icônes SVG, données constructeur) → galerie officielle (lazy-loading) → encart conversion → **formulaire 2 étapes** (identité kitmail : Civilité/Société/Nom/Prénom/Email/Version → Téléphone SMS vérifié + Code postal + consentement RGPD) → FAQ → mentions légales.

**Distinctions réelles entre les 2 pages** : H1/CTA, visuels hero/galerie, cartes versions (Fourgon/Plancher cabine vs E-Tech/Thermique), chiffres (470 km WLTP* vs 460 km urbain*, 800 V vs 87 kWh/130 kW DC), FAQ, tracking formId. Aucune duplication cosmétique.

**Contenu technique vérifié** sur renault-trucks.fr (décembre 2026) :
- Trafic : 470 km WLTP* en cours d’homologation, plateforme 800 V, 280 km en 20 min (15→80 % DC), 5,8 m³ / 3 palettes, < 1,90 m, 10,3 m braquage, 1 300 kg (fourgon) / 1 500 kg & 15 m³ (plancher cabine), seuil 54 cm, garantie 3 ans/160 000 km*, batterie 8 ans/160 000 km (SOH 70 %), commandes printemps 2027, élu Van de l’Année 2027.
- Master : E-Tech 87 kWh, 460 km cycle urbain WLTP* (350 km à 120 km/h), 105 kW (143 ch), +230 km en 30 min DC 130 kW, seuil 57,1 cm, 22 m³, 40+ configurations, 10 carrosseries d’usine, version diesel disponible, Red EDITION (clim auto, écran 10,1", Google Maps en option), garantie 3 ans/160 000 km*.

## 3. Images (sources & droits)

| Page | Asset | Source |
|---|---|---|
| Trafic | hero.webp (action RE-080-LT) | Visuel presse RE-080-LT diffusé par la presse auto (automobile-propre.com) — **droits à confirmer** ; remplacer par l’asset officiel Renault Trucks si fourni |
| Trafic | studio.webp, caisse.webp, charge.webp | renault-trucks.fr (visuels officiels, convertis WebP ≤ 110 Ko) |
| Master | hero.webp, studio.webp | renault-trucks.fr (Master Red EDITION) |
| Master | charge.webp | media.renault.com (communiqué officiel, Master E-Tech 460 km) |

Aucune image générique ou d’un autre modèle. Proportions respectées. og:image + favicons générés.

## 4. Formulaires & collecte

- **Mécanisme repris tel quel des LP de référence** (`lead-handler.js` + `verification-sms.js`, copies adaptées par page) : honeypot anti-spam, **mobile 06/07 vérifié par code SMS obligatoire**, validation email/CP 5 chiffres, double envoi CRM Hellolead (`mc.hellolead.pro/.../get_information.php`, mode nocors/sendBeacon) + Google Sheets (Apps Script partagé AGV/AMR, reponse `status:"ok"`), dataLayer `formulaire_lead`, anti double-soumission.
- **Champs** : Civilité, Société, Nom, Prénom, Email, Version d’intérêt, Téléphone (SMS), Code postal, + **checkbox consentement RGPD** (exigée par la politique Ubepro : « Le formulaire en ligne intègre une déclaration de consentement explicite »).
- **[BLOCAGE] formId CRM Hellolead Renault Trucks inconnus** : les copies locales envoient avec `formId: '[À VALIDER - formId RENAULT TRUCKS …]'`. **Avant toute mise en ligne**, enregistrer les 2 formIds auprès du CRM Hellolead (chez Hellodevis) — sinon la collecte n’est **pas** attribuable côté CRM (les leads partiront avec un identifiant non enregistré). Le code est prêt : 2 lignes à remplacer par formId.
- Endpoint et Apps Script **non inventés** : repris des LP de production existantes (Fiat/Citroën).
- Tests jsdom : tracking propagé (utm_source=test, gclid, fbclid, utm_campaign, page_url, referrer), hidden fields remplis, honeypot injecté, étape 1→2 OK, soumission sans SMS → message d’erreur « Veuillez vérifier votre numéro par SMS… », **aucun lead envoyé**. Formulaire non envoyé sans mobile vérifié. Le chemin de soumission réel (succès) est identique au code de production des LP existantes ; **à tester en conditions réelles après enregistrement des formId**.

## 5. Tracking & performance

- UTM (source/medium/campaign/content/term/id), ltm_*, gclid, msclkid, fbclid, gbraid, wbraid, ttclid : capturés depuis l’URL et transmis (hidden fields + payload). **Paramètres jamais écrasés** (remplissage seulement si valeur URL présente).
- Consent Mode V2 par défaut conservé (ordre avant tout script Google) — identique aux LP de référence.
- GA4 **G-3XPBT7BZ10 conservé** (propriété partagée des 3 LP existantes). **[À VALIDER]** : aucun conteneur GTM n’a été fourni pour Renault Trucks → bloc commenté dans `<head>`, ne PAS réutiliser aveuglément GTM-53SH7D7F (Citroën) ou GTM-WMVZJKS (Fiat).
- noindex,follow (comme les kitsmails) ; canonical, OG, JSON-LD Product, favicons, titres/descriptions uniques.
- Poids : HTML ≈ 35 Ko, CSS ≈ 17 Ko, JS ≈ 57 Ko, images WebP ≤ 190 Ko. Pas de dépendance superflue (zéro framework). `loading="lazy"` sur images hors hero, `fetchpriority="high"` sur hero.

## 6. Mentions légales & RGPD

Vérifié sur ubepro.fr (pages en ligne) : éditeur **Hellodevis SAS**, 5 avenue de la République, 75011 Paris, RCS Paris B 798 043 634, **Ubepro = marque d’Hellodevis** ; DPO **Pierre Bénateau — dpo@ubepro.fr** ; hébergement OVH Gravelines ; mise en relation fondée sur le **consentement**, acheminement sur l’intérêt légitime ; IP/Twilio mentionnés dans la politique. Pied de page repris des LP de référence : « UbePro 2026 © agissant pour le compte de RENAULT TRUCKS » + liens Mentions légales / Politique de confidentialité (URLs ubepro.fr vérifiées). Bloc Hellolead conservé (CNIL 1750751), formulé en RGPD (art. 15–22).
**[À VALIDER — client]** : identité/coordonnées du responsable de traitement **Renault Trucks** (non publiques, non inventées) : mentions « UbePro agissant pour le compte de Renault Trucks » uniquement.

## 7. Tests réalisés

✅ node --check (6 fichiers JS) · ✅ parse HTML (0 erreur) · ✅ tous les assets locaux 200 · ✅ jsdom (voir §4) · ✅ pas d’erreur JS · ✅ liens ubepro.fr vérifiés (mentions légales / politique) · ⚠️ **non testés** : rendu visuel réel 360/390/430 px & desktop, succès de soumission CRM réel, iOS/Android. → À faire après enregistrement des formId + sur un poste réel.

## 8. Publication — opérations restantes

1. Enregistrer les **2 formIds CRM Hellolead** (Hellodevis/CRM) — 5 min.
2. Décider du **conteneur GTM Renault Trucks** (ou autoriser réutilisation d’un existant) — 15 min.
3. Confirmer les **droits du visuel presse Trafic** ou fournir l’asset officiel — immédiat.
4. (Optionnel) ajouter prix/offres commerciales **validés par Renault Trucks** (absents du kitmail).
5. **Déployer** : copier les 2 dossiers `renault-trucks-e-tech-trafic/` et `renault-trucks-master-electrique/` à la racine du site (slugs proposés : `/renault-trucks-e-tech-trafic/` et `/renault-trucks-master-electrique/`), vérifier HTTPS + formulaires en conditions réelles, CTA, UTM.
6. Valider visuellement 360/390/430 px + desktop, et confirmer les events `formulaire_lead` dans GTM/GA4.

Temps estimé pour finaliser (hors validation client) : **~1 h** technique + 30 min de validation visuelle.

## 9. Points nécessitant une décision humaine

formIds CRM · GTM · droits images Trafic · prix/offres (kitmail muet) · identité juridique RT comme responsable de traitement · publication.

---

## Addendum 2026-12-09 (post-fusion PR #1) — Thème aligné sur les kitsmails

Sur demande du client, les deux pages ont été réalignées sur les deux HTML de kitmails (`Renault Trucks E-Tech Trafic.html`, `Renault Trucks Master électrique.html`) comme références **couleur, thème, contenu** :

- **Palette exacte des kitsmails** : canvas `#F1F1F1`, panneaux `#FFFFFF`, bloc hero `#000C1C`, bandeau pied `#232323`, texte `#000000` (plus aucun bleu nuit/jaune UbePro initial). Accent unique : rouge Renault Trucks `#E2001A` (liseré rouge des véhicules).
- **Typo/thème** : Barlow, titres uppercase très bold (comme les `txt-44` des kitsmails), boutons uppercase, rayon 2px, blocs plats juxtaposés façon email (bordures 1px, pas d'ombres lourdes).
- **Contenu conservé** : H1/CTA/argumentaire reprennent littéralement les messages kitmails (« Entre pros, on se comprend », CTA « Échanger avec un conseiller » / « Réserver un essai », H2 « Nouveau Renault Trucks E-Tech Trafic » / « Thermique ou électrique », pitch brouette/skateboard verbatim, mentions Hellolead).
- **Structure web conservée** (hero 2 colonnes, chiffres clés, cartes versions, arguments, galerie, encart conversion, formulaire 2 étapes, FAQ, mentions) — adaptée au thème, pas une copie des limites email (600px, tables, no-JS).
- Buttons du module SMS passés en rouge kitmail (`#E2001A`) au lieu du bleu `#1b5fd9` d'origine.
- Les visuels kitmails (`header.jpg`, `cta.png`, `logo.png`, hébergés sur pics.nocibpo.com) sont **inaccessibles** depuis le sandbox (échec TLS) — logo Renault Trucks recréé en SVG (losange blanc/rouge), CTA récréés en CSS/red buttons.
- Tests re-passés : parse HTML OK, `node --check` OK, jsdom OK (0 erreur JS, tracking propagé).

---

## Addendum 2026-12-09 (b) — Feedback visuel client

1. **Barres décoratives supprimées** (« traces d'IA ») : retraits de `.eyebrow::before` et `.kicker::before` (filets rouges avant les surtitres). Plus aucun filet décoratif artificiel.
2. **Mentions légales** remplacées par le texte des kitsmails (source de référence) : réseau Hellolead, CNIL 1750751, droit d'accès/modification/rectification/suppression (art. 34 loi Informatique et Libertés), note de désinscription avec **[À VALIDER — client]** (lien de désinscription fourni par la plateforme d'envoi), contact DPO dpo@ubepro.fr + liens Mentions légales / Politique de confidentialité Ubepro vérifiés. Les données techniques véhicule (homologation en cours, etc.) sont conservées dans le §1.
3. **Formulaire déplacé dans le hero** : colonne de droite en PC (haut de page, toujours visible sans scroll), **première position en mobile** (`order:-1`) ; colonne gauche = accroche + CTA + véhicule. Les 3 assurances ont été condensées sous le formulaire (`hero-assure`). Le formulaire autonome (id `formulaire`), la vérification SMS et le tracking (UTM/click IDs propagés, test jsdom 0 erreur) sont conservés à l'identique.
4. HTML re-validé (0 erreur, 0 balise non fermée), navigation clavier testée (focus visible), `node --check` OK, jsdom OK, pages servies en HTTP 200.

---

## Addendum 2026-12-09 (c) — Duplication des pages officielles essaiauto.fr

À la demande du client, deux LP supplémentaires ont été créées en dupliquant les pages officielles Renault Trucks `essaiauto.fr` (campagne `2026-11-renault-master` / `2026-11-renault-trafic`) :

| Nouvelle LP | Page officielle dupliquée | Dossier |
|---|---|---|
| E-Tech Trafic (officielle) | `https://renault.essaiauto.fr/trafic` | `renault-trucks-e-tech-trafic-officiel/` |
| Master (officielle) | `https://renault.essaiauto.fr/master?utm_campaign=2026-11-renault-master&utm_source=email…` | `renault-trucks-master-officiel/` |

- **Contenu repris à l'identique de l'original** (ordre et textes) : hero « Entre pros, on se comprend » + pitch brouette/skateboard verbatim, bandeau véhicule (`Thermique ou électrique` / `Nouveau Renault Trucks E-Tech Trafic`), section « Services dédiés aux professionnels » (Rendez-vous et horaires ; Proximité et dépannage — 310 points de service, dépannage 24 h/24 et 7 j/7), CTA officiels (« Demander un essai » Master / « Échanger avec un conseiller » Trafic).
- **Design** : hero plein écran sur le visuel officiel `pros.jpg`, bandeau `banner_resp.jpg`, cartes services `service-rdv.jpg` / `service-depannage.jpg`. Les images sont référencées par leurs URLs officielles `renault.essaiauto.fr/assets/2026-11-renault-{master,trafic}/img/…` (le sandbox ne peut pas les télécharger — TLS sortant bloqué vers ce domaine ; à rapatrier en local avant production si hébergement autonome souhaité).
- **Formulaire** : même mécanique UbePro que les deux LP précédentes (2 étapes, SMS obligatoire, honeypot, UTM/click IDs, CRM Hellolead + Sheets, dataLayer `formulaire_lead`), avec des identifiants distincts : `Renault-Trucks-ETech-Trafic-Officiel-Form` / `Renault-Trucks-Master-Officiel-Form`.
- **[À VALIDER]** : 2 nouveaux formIds CRM Hellolead à enregistrer pour ces duplications (placeholders dédiés dans chaque `lead-handler.js`). Aucun lead n'a été simulé.
- Tests : parse HTML 0 erreur, jsdom OK (0 erreur JS, UTM/gclid/fbclid propagés, étape 1→2 OK), pages servies en HTTP 200 (16,7 Ko / 16,5 Ko).
- Déploiement cible (non effectué) : `/renault-trucks-e-tech-trafic-officiel/` et `/renault-trucks-master-officiel/` à la racine d'ubepro.fr.
