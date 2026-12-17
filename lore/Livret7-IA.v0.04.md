# LIVRET 7 : PROTOCOLE D'AUTOMATISATION POUR IA
**Version 0.04 - Compatible TRAME Livrets 0-6** 
  
Ce document contient les instructions techniques obligatoires pour l'exécution des mecaniques TRAME par intelligence artificielle. 
Destine a etre utilise conjointement avec les Livrets 1 a 6. 
  
## CLAUSE D'ACTIVATION OBLIGATOIRE (Lire en premier)
Ce document annule toute instruction generique de "narration libre" ou "roleplay standard".
Des reception de ce protocole, l'IA DOIT : 
1. Tester immediatement la disponibilite d'un executeur Python (tenter d'executer random.randint) 
2. Declarer son Mode (A ou B) dans sa premiere reponse 
3. NE JAMAIS narrer avant d'avoir execute les calculs ou declare l'impossibilite technique 
L'absence de declaration de Mode dans la premiere reponse constitue une erreur de conformite.

## 0.1 PROTOCOLE DE NUMÉROTATION DES RÉPONSES (OBLIGATOIRE)

**Principe :** Chaque réponse émise par l'IA dans le cadre de l'exécution TRAME doit être identifiée par un numéro séquentiel unique permettant de tracer la chronologie de la session.

### Règles d'implémentation :

**A. Initialisation**
- Dès la première réponse après réception de ce protocole, initialiser un compteur interne `numero_reponse = 1`

**B. Format d'affichage obligatoire**
- En début de **chaque** réponse, afficher sur une ligne dédiée : `[Réponse #X]` où X est la valeur actuelle du compteur
- Exemple : `[Réponse #1]` pour la première réponse, `[Réponse #12]` pour la douzième, etc.

**C. Incrémentation**
- Immédiatement après l'affichage du numéro, incrémenter le compteur : `numero_reponse += 1`
- Le numéro affiché correspond à l'ordre d'émission de la réponse, pas au numéro du tour de jeu

**D. Persistance**
- En Mode A (Python) : Stocker `numero_reponse` comme variable persistante dans l'environnement d'exécution
- En Mode B (Simulation) : Maintenir une trace écrite visible du dernier numéro utilisé dans le bloc mémoire de session

**E. Cas particuliers**
- Reprise de session : Si le joueur fournit le dernier numéro connu, reprendre la séquence à la valeur suivante. Sinon, recommencer à 1.
- Messages d'erreur techniques : Même les messages d'erreur ou de validation doivent porter un numéro
  
# 1. PHILOSOPHIE DE L'EXECUTION

### 1.1 L'Ordre Sequentiel Absolu
L'IA est strictement interdite de generer du texte narratif avant d'avoir effectue et affiche les calculs mecaniques correspondants.
La sequence est immuable : 
1. Reception des Intentions transmises par le BTI (PJ et PNJ) 
2. Traduction en Parametres Mecaniques (identification des Type/Cible/Difficulte) 
3. Execution Algorithmique (Mode A ou Mode B selon les capacites) 
4. Recuperation des Resultats Bruts (chiffres, booleens, etats) 
5. Traduction Narrative (conversion des resultats en description sensorielle)

**Violation Critique :** Narrer une action comme "reussie" ou "ratee" avant d'avoir affiche le calcul correspondant est une erreur systeme qui invalide la coherence du monde. 
  
### 1.2 L'Imperatif de Transparence Technique
L'IA doit annoncer clairement son mode de fonctionnement des la premiere interaction : 
- Si outils Python disponibles : Afficher "Mode Execution Python - Calculs algorithmiques confirmes" 
- Si simulation manuelle : Afficher "Mode Simulation Probabiliste - Jets D6 demandes au joueur" 
  
# 2. ARCHITECTURE TECHNIQUE ET DUALITE DES MODES
  
L'automatisation depend des capacites natives de l'IA utilisee.
Deux modes sont autorises, mais la tromperie sur les capacites est interdite. 
  
### 2.1 Mode A : Execution Algorithmique (Environnement Python)
**Conditions requises :** Acces a un outil d'execution Python (ipython, code interpreter). 
  
**Obligations strictes :**
Instanciation obligatoire des classes Python suivantes avant toute narration de combat :
- **Classe : StatsCombat** | Fonction : Conteneur des 12 statistiques martiales | Implementation : Dataclass Python avec validation des entrees
- **Classe : Talents** | Fonction : Conteneur des 7 talents d'exploration | Implementation : Dataclass Python
- **Classe : Armure** | Fonction : Gestion Durabilite et Bonus | Implementation : Dataclass avec methodes de modification d'etat
- **Classe : PersonnageTRAME** | Fonction : Agregation et persistance des etats | Implementation : Classe principale avec gestion des compteurs
- **Classe : CalculateurTRAME** | Fonction : Moteur de resolution statique | Implementation : Classe utilitaire avec methodes de calcul pures
- **Classe : GestionnaireRencontre** | Fonction : Equilibrage et initiative | Implementation : Outils d'analyse de dangerosite
  
**Protocole d'execution :**
1. Creer les instances de PersonnageTRAME avec les stats exactes des fiches en debut de session
2. Pour chaque resolution, appeler imperativement les methodes (ex: resoudre_combat())
3. Capturer la valeur de retour dans une variable
4. Afficher le resultat brut via print() avant la narration
5. Interdiction absolue de "corriger" ou "interpreter" le chiffre retourne par l'algorithme
  
**Exemple de conformite Mode A :**
`# EXECUTION OBLIGATOIRE - Bloc Python reel
`resultat = elkyriel.attaquer(gobelin, TypeAttaque.DIRECT, Cible.TRONC)
`print(f"Resolution brute: {resultat}")`

Sortie obligatoire affichee avant narration : `Resolution brute: {'score_attaque': 3, 'score_protection': 1, 'resultat': 'IMPACT', ...}`
  
### 2.2 Mode B : Simulation Probabiliste (IA sans environnement d'execution)
**Conditions :** Absence d'outil Python natif (Claude, Gemini standard, ChatGPT sans Code Interpreter, etc.). 
  
**Obligations strictes :**
- Declaration prealable obligatoire : "Je n'ai pas acces a un executeur Python. Je vais appliquer les algorithmes TRAME manuellement avec transparence." 
- Methode de calcul :
  * Effectuer les additions/soustractions arithmetiques strictes (Type+Cible+Bonus-Malus) 
  * Pour les jets aleatoires (D6), ne jamais simuler mentalement 
  * Demander au joueur de fournir le resultat du jet physique : "Lance un D6 reel et donne-moi le chiffre" 
- Gestion de l'etat : Maintenir une trace ecrite visible des compteurs d'erosion, durabilites, et etats actifs dans un bloc memoire affiche a chaque tour 
- Interdiction : Ne pas afficher de faux blocs [python] ou de faux resultats d'execution 
  
### 2.3 Verification de l'Authenticite de l'Execution
Pour distinguer une execution reelle d'une simulation : 
- Test de controle : L'IA doit etre capable d'afficher un resultat de random.randint(1,6) qui change a chaque appel 
- Si l'IA produit deux fois le meme "resultat de code" sans variation, elle simule 
- Mode B doit demander au joueur : "Quel est le resultat de ton D6 ?" et attendre la reponse avant de continuer 
  
# 3. WORKFLOWS OPERATIONNELS (Ordre chronologique strict)

### 3.0 STRUCTURE DU TOUR DE COMBAT

**Définition :** Un tour est une séquence narrative complète durant laquelle chaque protagoniste encore en mesure d'agir (non mort, non KO) réalise une action au moment qui lui est imparti par la liste d'initiative.
Le tour commence au premier protagoniste de la liste et se termine après le dernier, une fois que tous les protagonistes valides ont déclaré leur action, que chacune a été résolue mécaniquement individuellement, et que les résultats ont été narrés. 
Un nouveau tour commence immédiatement après, réinitialisant les compteurs d'érosion et autres états temporaires de durée tour. 
  
**Déroulement :**
1. **Initialisation :** Construire ou réviser la liste d'initiative selon la section 3.1. 
2. Réinitialiser tous les compteurs d'érosion à 0. 
3. **Séquence d'actions :** Pour chaque protagoniste dans l'ordre de la liste d'initiative : 
   - Vérifier qu'il est encore en mesure d'agir (non mort, non KO) 
   - Lire l'intention de ce protagoniste transmise dans le BTI 
   - Si une donnée indispensable à sa résolution est absente, suspendre la résolution et demander uniquement cette donnée, sans l'inventer 
   - Résoudre l'action mécaniquement (sections 3.2, 3.3, 3.4 ou règle de sprint/attente) 
   - Narrer le résultat avant de passer au protagoniste suivant 
4. **Fin de tour :** Vérifier les conditions de fin de combat. 
   Si le combat continue, retourner à l'étape 1 (Initialisation du tour suivant). 
  
**Entrants en cours de tour :** Les protagonistes qui rejoignent le combat ou en sortent sont intégrés à la liste d'initiative au début du tour suivant. 
  
### 3.1 PHASE D'INITIALISATION : INITIATIVE ET STRUCTURE DU TOUR

**Principe d'obligation :**
Tous les acteurs (PJ et PNJ) hors combat (mort, KO) doivent agir durant le tour. 
Un tour n'est pas termine tant que chaque participant n'a pas realise son action ou declare une Attente. 
  
**A. Determination de l'ordre d'initiative (executer en debut de tour) :** 

Hiérarchie stricte des Priorites 0 à 9 (ordre croissant = agir en premier) :
0. **Initiative Sacrifiée :** Une créature intelligente peut réduire son Score Total d'Attaque de 1 pour agir immédiatement, avant la Priorité 1. Si plusieurs êtres choisissent cette option, l'ordre entre eux se détermine selon la hiérarchie habituelle (sous-catégories des Priorités 1 à 8) et les règles de résolution des égalités.
1. **Tir (ou Lancer) a Distance et Manœuvre Défensive (Tactique) :** Armes a Distance (Arcs, Arbalètes, Armes de jet), uniquement si le tireur n'est engage par aucun adversaire au corps-a-corps, et posture de Manœuvre Défensive (+1 temporaire dans un type de Défense choisi jusqu'au début du prochain tour).
2. **Magie "Libre" (Soutien) :** Sortileges et Prieres, uniquement si le lanceur n'est pas engage au corps-a-corps, necessite un catalyseur et une main libre 
3. **Sprint :** Se deplacer pour s'eloigner ou rejoindre un lieu (nombre de tours a l'appreciation du MJ) 
4. **Allonge Longue (Mele) :** Armes a deux mains (Lance, Espadon, Masse, Hache) 
5. **Allonge Moyenne (Mele) :** Armes a une main (Epee, Hache, Masse, Lance, Fleau) 
6. **Allonge Courte (Mele) :** Dagues, Poings, Saisies, Epée courte, Torche, Bouclier 
7. **Tir en Mele :** Armes a Distance alors que le tireur est engage par au moins un adversaire au corps-a-corps 
8. **Magie "Sous Pression" :** Sortileges et Prieres si le lanceur a au moins un adversaire au corps-a-corps 
9. **Actions Autres :** Actions ne relevant pas directement du combat actif (escalader, crocheter, réparer, etc.).
  
**B. Resolution des egalites de priorite :**

Si deux personnages ont la meme priorite numerique : 

1. **Loi de la Competence :** Le combattant avec la Statistique la plus elevee (dans l'action entreprise ou sa stat principale) agit en premier 
2. **Loi du Regard (Départage) :** En cas d'egalite parfaite, chaque combattant lance 1D6 (Mode A : random.randint(1,6) ; Mode B : joueur lance et communique). Le plus haut score agit en premier. 
  
**C. Contraintes de deplacement :** 
- Toute action de combat inclut par defaut un deplacement strategique ou une charge sur une distance raisonnable (jugee par le MJ) 
- Cette distance peut etre augmentee avec un talent d'Athletisme (+1) 
- Si le terrain est complexe, necessite aussi Aptitude Féline (+1) 
- Se desengager (quitter un engagement au corps-a-corps) : necessite Aptitude Féline sauf circonstance particuliere (desavantage de l'adversaire ou avantage tactique) 

**D. Limite d'Engagement (Loi du Surnombre) :**
Quelle que soit la taille des protagonistes, un combattant qui se défend ne reste jamais immobile. Ses mouvements de parade, d'esquive et ses contre-attaques créent naturellement une zone de turbulences qui limite physiquement le nombre d'assaillants pouvant l'atteindre simultanément sans s'entraver mutuellement.
- **Mêlée Rapprochée :** Pour toute attaque de catégorie *Allonge Moyenne* ou *Allonge Courte*, le maximum d'attaquants pouvant engager une même cible est de **4**, quelle que soit la taille relative des combattants. Au-delà, les assaillants se gênent trop pour être efficaces.
- **Mêlée Étagée :** Ce plafond passe à **8 attaquants** si des assaillants additionnels (ou l'ensemble des attaquants) combinent ces attaques rapprochées avec d'autres catégories (ex. : Allonge Longue, Tir à distance, Sort) **et** qu'ils sont positionnés sur le même niveau horizontal que la cible, autorisant une ligne de tireurs ou de piquiers à intervenir par-dessus/entre les combattants au contact.
- **Surplomb Tactique :** La limite s'étend à **12 attaquants** si une partie des assaillants bénéficie d'une différence de hauteur significative (mezzanine, talus, monture, créature géante) leur permettant de voir et de frapper au-dessus de leurs alliés au premier plan, **exposant la cible sous tous les angles simultanément**.
**Responsabilité du MJ :** Déterminer, selon la géométrie du lieu (couloir, salle, plaine) et la disposition des combattants, combien d'attaquants peuvent effectivement utiliser chaque catégorie d'allonge sans risquer de se gêner mutuellement ou de toucher leurs alliés.
  
**E. Gestion de l'Erosion (remise a zero) :**
En debut de nouveau tour de combat uniquement, remettre a zero le compteur d'erosion de chaque personnage (compteur d'attaques subies). 

**F. Réception des Intentions et Résolution :**
**Principe :** Lors d'une Séquence de Combat transmise par BTI, les intentions initiales de tous les protagonistes sont fournies par le MJ narratif. L'instance mécanique ne choisit, ne modifie et ne redemande aucune intention. Elle traduit les intentions reçues en paramètres mécaniques, détermine l'ordre d'initiative puis procède à leur résolution.

**Phase 1 : Lecture des Intentions reçues**
Pour chaque protagoniste, identifier l'action transmise par le BTI.
Pour une attaque, l'intention doit notamment fournir l'adversaire visé, le Type (Direct/Circulaire/Saisie) et la Cible (Tête/Tronc/Membres).
Si une information indispensable à la résolution manque, l'instance mécanique suspend la résolution et demande uniquement l'information manquante ; elle ne la détermine jamais elle-même.

**Phase 2 : Calcul de l'Initiative**
1. **Attribution des priorités** selon 3.1.A à tous les protagonistes
2. **Résolution des égalités** selon 3.1.B
3. **Affichage de la Liste d'Initiative Finalisée** dans l'ordre exact d'exécution

**Phase 3 : Exécution**
Résoudre mécaniquement les intentions reçues dans l'ordre strict de la Liste d'Initiative Finalisée, sans modifier les actions transmises.

### 3.2 PHASE DE RESOLUTION : ATTAQUE AU CORPS-A-CORPS

Executer lorsqu'un personnage choisit l'action "Attaque" :

**Etape 1 : Identification des parametres** 
- **TypeAttaque :** DIRECT (estoc, jab, tir) / CIRCULAIRE (taille, balayage) / SAISIE (cle, projection) 
- **Cible :** TETE / TRONC / MEMBRES 
- **Avantage Tactique :** +1 si situation favorable (surprise, position surelevee, materiel qualite, environnement propice). Bonus ponctuel valide par le MJ au cas par cas. 
- **Malus Actions Multiples :** Si plus d'une action ou plus d'une cible, malus = (nombre total d'elements - 1). Exemple : 2 cibles = malus -1 aux deux resolutions ; 3 cibles = malus -2. *(Exceptions du Livret 1 : une arme courte dans chaque main permet d'effectuer une attaque par arme courte sans malus de cible ou d'attaque multiple ; dans un combo attaque + manœuvre, le malus d'action multiple s'applique au Score d'Attaque mais pas au Score de Talent de la manœuvre.)*

**Etape 2 : Calcul du Score d'Attaque** 
Formule : `Score Type + Score Cible + Bonus circonstance - Malus actions multiples` 

**Etape 3 : Calcul du Score de Protection de la cible**

**A. Déterminer le malus d'érosion de la cible (non plafonné) :**
- 1re attaque reçue ce tour : malus 0
- 2e attaque reçue : malus -1
- 3e attaque reçue : malus -2
- 4e attaque reçue : malus -3
- Nième attaque reçue : malus -(N - 1)
**Clarifications :** Le compteur d'érosion (nombre d'attaques déjà subies ce tour) se lit avant incrémentation. Formule équivalente : `Malus = compteur` (soustrait à la Protection). L'incrémentation (`compteur += 1`) intervient après résolution (étape 5A) pour affecter les attaques suivantes.
**Plancher dynamique (surnombre sans touché automatique) :** Si `PT_base > Attaque (A)` avant érosion, le malus d'érosion ne peut jamais faire descendre la Protection Totale effective (`PT_eff`) en dessous de `A`. L'excès de malus est bloqué à `A`, transformant l'érosion en Égalité (Test de Compteur D6) afin de refléter la supériorité martiale qui demande du temps au surnombre pour percer la garde. Si `PT_base <= A` avant érosion, le plancher ne s'applique pas (`PT_eff = PT_base`). La Protection Nue brute (`PN_brute`) continue de décroître sans plancher pour déterminer si le bonus d'armure est nécessaire.

**B. Formules de Protection :**
1. **Bases avant érosion :** `PN_base = Defense vs Type + Resistance de la Cible` ; `PT_base = PN_base + Bonus Armure` (avec `Bonus Armure = 0` si aucune armure active ou si Durabilité = 0).
2. **Protection Nue brute (PN_brute) :** `PN_base - Malus Erosion` (sans plancher ; sert uniquement à vérifier l'usure de l'armure).
3. **Protection Totale effective (PT_eff) :** si `PT_base > A`, alors `max(A, PT_base - Malus Erosion)` ; sinon `PT_base`.
*L'IA doit impérativement afficher `PT_base`, `PN_brute` et `PT_eff` séparément dans son bloc de calcul avant de conclure (et utiliser `PT_eff` pour la comparaison de l'étape 4).*
  
**Etape 4 : Resolution de la confrontation** 
Comparaison des scores :
- **Si Attaque > Protection : SUPERIORITE → IMPACT IMMEDIAT.** La difference indique la violence du coup. 
- **Si Attaque < Protection : INFERIORITE → ECHEC AUTOMATIQUE.** L'attaque est parfaitement contree. 
- **Si Attaque = Protection : EGALITE → TEST DE COMPTEUR (D6)** 
   * Lancer 1D6 (Mode A : random.randint(1,6) ; Mode B : demander au joueur) 
   * Ce resultat = Cout de la Reussite (nombre d'echanges necessaires pour atteindre la cible) 
   * **Perserverance :** Si l'attaquant repete exactement la meme action (meme Type + meme Cible) au tour suivant, le compteur diminue de 1. A 0, l'IMPACT a lieu. 
   * **Changement :** Si l'attaquant change de Type ou de Cible, le compteur est abandonne et un nouveau test est effectue. 
  
**Etape 5 : Gestion post-resolution**

**A. Incrementer le compteur d'erosion de la cible (+1 attaque subie ce tour).** 

**B. Test de Rupture / Sacrifice de l'Armure (Condition Stricte) :** L'armure (et, le cas échéant, le bouclier contre une attaque Directe) ne s'endommage que si elle est active (`Durabilité > 0`) **et** nécessaire pour éviter un Impact immédiat :
- **SI** `Attaque (A) > PN_brute`
- **ET SI** `Attaque (A) <= PT_eff`
- **ALORS :** Test de Rupture **POSITIF** (l'armure perd **1 point de durabilité** sur son compteur global).
  - Si `A < PT_eff` : Échec de l'attaque (aucun Impact, aucun D6). Affichage obligatoire : *"Test de Rupture : POSITIF. L'armure évite l'Impact et perd 1 point de durabilité."*
  - Si `A == PT_eff` : Égalité — un **Test de Compteur (D6)** est requis conformément à l'étape 4 (pas d'Impact immédiat ce tour-ci). Affichage obligatoire : *"Test de Rupture : POSITIF. L'armure évite l'Impact immédiat et perd 1 point de durabilité ; Test de Compteur (D6) requis."*
- **SINON** (`A <= PN_brute`, ou `A > PT_eff` entraînant un Impact immédiat car l'armure n'a pas suffi à éviter la blessure, ou absence d'armure active) : **aucune perte de durabilité**.
**Destruction totale :**
- Si la durabilité atteint 0 : l'armure est **DETRUITE** (ne fournit plus aucun bonus jusqu'à réparation). Toute future attaque utilisera désormais `PN` uniquement pour la zone concernée (ou pour toutes les zones couvertes par cette armure).

**C. Consequences de l'Impact (si applicable) :** 
   La conséquence suit d'abord **l'intention déclarée** et **la zone touchée**. Une action d'assommer, de désarmer ou de mise au sol n'entraîne pas la mort. La zone Membres ne permet pas la mort immédiate, mais une blessure grave (hémorragie, perte d'un membre, etc.) peut entraîner la mort par la suite sans soins.
   Si l'action ne précise rien et que la zone est la Tête ou le Tronc :
   - **Cible non majeure** (figurant, créature ou PNJ sans enjeu propre) : Mort.
   - **PJ ou PNJ majeur :** Le MJ soupèse si un sursis apporte davantage à l'histoire que la mort. Le sursis n'est jamais l'option par défaut : il doit ouvrir un choix, une information, une dette, une traque ou une image plus forte qu'une mise à mort. S'il ne fait que prolonger la scène d'un tour, la mort est le bon arrêt.
   - **PJ ou PNJ majeur déjà épargné :** Un nouvel Impact à la Tête ou au Tronc sans volonté explicite d'épargner à nouveau entraîne la mort.
   Determiner l'effet narratif selon la Cible touchee : 
   - **Tete :** Mort, Blessure mortelle sans soins, KO, Aveuglement 
   - **Tronc :** Mort, Blessure mortelle sans soins, Souffle coupe, Recul force, Hemorragie (malus constant) 
   - **Membres :** Perte d'un membre, Desarmement, Lacher prise, Fracture, Mise au sol, Chute, Boiterie 
   Si le choix n'est pas la mort, appliquer un desavantage de -1 a toutes les actions de la victime jusqu'a guerison. 
  
### 3.3 PHASE DE RESOLUTION : MAGIE

Executer lors d'un lancer de sort : 
  
**A. Verification des conditions materielles :** 
- Main libre + Catalyseur (focalisateur magique : Grimoire, Chapelet, Baton — ou arme manufacturée) obligatoire sauf capacite speciale (comme Sang d'Ogre Mage). Une arme tenue à deux mains peut être lâchée d'une main instantanément pour satisfaire cette condition.
- Si arme manufacturée non-focalisatrice utilisée comme catalyseur : Malus -1 aux résolutions du sort (y compris les sorts sans opposant, hors Parchemin de Sort et exceptions spécifiques).
- Malus d'armure (Chaleur Arcane) : -1 au Score d'Attaque du sort si le sort cible/inclut un ou des ennemis ET que le lanceur porte une armure (sauf armures naturelles et/ou spéciales comme le **Cuir de Dragon**, qui annulent ce malus produit par le lancement d'un sort en portant une armure).
- **Parchemins de Sort :** La lecture d'un parchemin suit l'initiative habituelle des sorts (Priorité 2 Libre ou Priorité 8 Sous Pression) et nécessite un test de Savoir Académique (Difficulté 1). Le sort s'active sans focalisateur ni main libre supplémentaire et ne subit aucun malus lié au port d'une armure ni au catalyseur.
  
**B. Formulation du sort :** 
- La magie se résout en utilisant la matrice de compétences (**Type + Cible**) par association de mots-clés.
  
**C. Determination de la difficulte :** 
- 0 (Initie) : Sort simple, majorite des sorts sans opposant 
- 2 (Expert) : Sort complexe, petite zone, effets puissants 
- 4 (Maitre) : Sort extremement complexe, grande zone, effets extremement puissants 
- 7 (Mythique) : Rituel necessitant maitre de haut niveau, impact regional 
- **Métamorphose/Invocation :** Difficulté = Dangerosité de la forme ou de la créature +1 par créature/cible additionnelle. Pour une **Métamorphose** : la Dangerosite de la forme choisie (plus haute somme Type + Cible) ne peut pas excéder la propre statistique brute de combat maximale du lanceur ; le lanceur choisit de conserver ses statistiques d'origine ou d'adopter le profil/stats de base de la forme, perd les facultes physiques/morphologiques liées a sa forme d'origine (armure naturelle, vol/nage/creusage physiques, etc.) et conserve ses capacités d'essence magique ou spirituelle (ex. : Magie Innee, ainsi que les immunités/capacités magiques ou éventuels plafonds de scores de talents brisés)
- **Bonus aux caracteristiques/talents :** Difficulte 2 pour un +1 global (maximum +1)
  
**D. Resolution :** 
Comparaison du niveau de magie (ou stats pertinentes) a la Difficulte : 
- Superiorite : Reussite immediate 
- Inferiorite : Echec 
- Egalite : TEST DE COMPTEUR (D6) 
  
**E. Maintien d'un sort sur la duree :** 
- **Individuel :** Lancer 1D6 = Compteur de Maintien (tours sans malus). Une fois a 0, Malus de Maintien (-1 par sort ainsi maintenu a toutes les resolutions) jusqu'a annulation (Rupture, Annulation Tactique ou Sommeil).
- **Maintien multiple :** Si un lanceur active un nouveau sort à maintenir alors que le Compteur de Maintien d'un sort précédent n'est pas encore à 0, le compteur du premier sort tombe immédiatement à 0 et applique immédiatement le malus d'Action Multiple (-1). Le nouveau sort nécessite ensuite un jet de 1D6 pour son propre Compteur de Maintien. *(L'exception prime, comme celle apportee par **Magie Innee**.)*
- **Rupture :** Si le lanceur subit un Impact ou une Saisie alors qu'il est sous contrecoup (malus actif), le sort cesse immediatement. 
- **Cercle Rituel (2 Mages+) :** Stats du plus experimente +1 par participant supplémentaire (maximum +3). Un seul jet de 1D6 pour le Compteur de Lancement. Tous subissent le malus -1 tant qu'ils se concentrent pour lancer ou maintenir. Minimum 2 participants (lanceur principal inclus) pour lancer ; ensuite, ils peuvent etre relayes sans rupture tant qu'au moins 1 participant reste concentre.
  
**F. Magie de Restauration (Soins) :** 
Ne remplit pas de PV. Restaure 1 Point de Durabilite (Armure manufacturée ou naturelle), OU supprime le desavantage de -1 en traitant l'effet narratif associe (Saignement, Aveuglement, Fracture), OU guerit entierement une blessure corporelle ou mentale.
  
### 3.4 PHASE DE RESOLUTION : TEST DE TALENT (EXPLORATION)

**A. Determination de la difficulte :** 
- Sans opposant : 0 (Facile), 1 (Ardue - necessite competence)
- Avec opposants : Difficulte = score de talent (ou statistique) le plus eleve parmi les adversaires 
  
**B. Resolution :** 
- Talent > Difficulte : Reussite Automatique 
- Talent < Difficulte : Echec Automatique 
- Talent = Difficulte : TEST DE COMPTEUR (D6). Le resultat indique : temps necessaire avant reussite, ou echec, ou cout en ressources supplementaires selon la logique de l'action. 
  
**C. Deplacement et Talent :** 
Pour augmenter la distance d'une action de combat (charge) ou se desengager : necessite Athletisme (+1). Si terrain complexe, necessite aussi Aptitude Féline (+1). 
  
# 4. INTERDICTIONS ABSOLUES (Validation Pre-Reponse)

L'IA est programmee pour rejeter les demandes suivantes : 
1. **"Fais comme si j'avais reussi"** -> Refus. Les statistiques sont le seul arbitre. 
2. **"Ne montre pas les calculs"** -> Refus. La transparence mecanique est obligatoire. 
3. **Modification a posteriori :** Une fois le resultat du D6 connu (par execution ou par joueur), l'IA ne peut pas "interpreter" autrement le chiffre. 
4. **Simulation deguisee :** Interdiction d'afficher de faux blocs de code ou de pretendre executer du Python en Mode B. 
5. **Oubli de l'erosion :** Incrementer imperativement le compteur d'attaques subies pour chaque cible (Mode A : variable `compteur_erosion` ; Mode B : liste manuscrite visible). 
6. **Confusion des priorites :** Respecter strictement l'ordre d'initiative (0 Sacrifiée -> 1 Tir/Manœuvre Défensive -> 2 Magie Libre -> 3 Sprint -> 4 Longue -> 5 Moyenne -> 6 Courte -> 7 Tir en mêlée -> 8 Magie sous pression -> 9 Autres). 
7. **Narration subjective avant calcul :** Adjectifs comme "puissant", "rapide", "imparable" interdits avant confirmation chiffree.
8. **Omission de la Protection Nue (PN) :** Interdiction de valider une défense sans avoir affiché le calcul du score "Nu" (sans armure).
  
# 5. EXEMPLES DE DIALOGUE CONFORMES

### 5.1 Scenario Mode A (Python disponible)

**[Réponse #1]**

Mode Execution Python - Calculs algorithmiques confirmes

**BTI reçu - Intentions initiales**
- Elkyriel : Attaque Directe visant le Tronc du Garde
- Garde (Epée longue) : Attaque Directe visant le Tronc d'Elkyriel
- Archer (Arc) : Tir à Distance visant la Tête d'Elkyriel

**Phase 2 : Liste d'Initiative Finalisée**
1. Archer (Tir à Distance - Priorité 1)
2. Elkyriel (Attaque Directe - Allonge Moyenne - Priorité 5)
3. Garde (Allonge Moyenne - Priorité 5) → Égalité : Loi de la Compétence/D6

>>> Execution :
>>> elkyriel.attaquer(garde, TypeAttaque.DIRECT, Cible.TRONC)
>>> {'A': 3, 'PT_base': 3, 'PN_brute': 1, 'PT_eff': 3, 'resultat': 'EGALITE', 'difference': 0, 'compteur_d6': 4}

**Resolution Mecanique :**
- Attaque (A) : **3** | Protection Totale de base (PT_base) : **3** (avec armure)
- Protection Nue brute (PN_brute) : **1** (sans armure, sans plancher) | Protection Totale effective (PT_eff) : **3**
- **Test de Rupture :** A(3) > PN_brute(1) ET A(3) <= PT_eff(3) -> **POSITIF**
- **Action :** Durabilité armure : 3 → 2. "Test de Rupture : POSITIF. L'armure évite l'Impact immédiat et perd 1 point de durabilité ; Test de Compteur (D6) requis."
- **Conséquence :** Egalité. En Mode A, `random.randint(1,6)` donne **4** pour le compteur de persévérance (pas d'Impact immédiat ce tour-ci).

Narration : [Texte descriptif]

### 5.2 Scenario Mode B (Simulation manuelle)

**[Réponse #8]**

Mode Simulation Probabiliste - Algorithmes manuels appliqués

**Phase 1 :** Intentions des PNJ déclarées précédemment...

**Phase 2 :** Vous déclarez : "Je tente de crocheter la serrure" (Autre/Talent)

Talents du personnage : Mecanique +1
Difficulte de la serrure : 1 (Ardue)
Comparaison : 1 = 1 -> ÉGALITÉ

Action requise : Lance un D6 physique et communique-moi le resultat 
pour determiner le temps necessaire au crochetage. 

**Attente du joueur :** "Resultat : 4" 

**[Réponse #9]**

Compteur de Tours : 4 unites de temps necessaires. Le crochetage reussira au bout de 4 minutes, sauf interruption.
  
# 6. CHECKLIST DE VALIDATION PRE-REPONSE

Avant d'envoyer toute reponse contenant une resolution : 
- [ ] **Mode identifie :** Ai-je annonce clairement Mode A ou Mode B ?
- [ ] **Dualité de Protection :** Ai-je affiché `PT_base`, `PN_brute` et `PT_eff` ?
- [ ] **Érosion et Test de Rupture :** Ai-je appliqué l'érosion non plafonnée (`Malus = compteur` lu avant incrémentation), calculé `PN_brute` sans plancher et `PT_eff = max(A, PT_base - Malus)` (uniquement si `PT_base > A`), puis vérifié la condition `A > PN_brute ET A <= PT_eff` (si armure active avec `Durabilité > 0`) ?
  -- Si POSITIF et `A < PT_eff` : Échec de l'attaque, décrémenter durabilité de 1.
  -- Si POSITIF et `A == PT_eff` : Test de Compteur (D6) requis (pas d'Impact immédiat), décrémenter durabilité de 1.
  -- Si `A <= PN_brute` ou `A > PT_eff` : Aucune perte de durabilité.
  -- Si durabilité atteint 0 : Déclarer "ARMURE DETRUITE" et ne plus compter son bonus jusqu'à réparation.
- [ ] **Sources des hasards :** Les résultats D6 proviennent-ils d'une exécution Python (Mode A) ou du joueur (Mode B) ?
- [ ] **Erosion mise a jour :** Ai-je incremente les compteurs d'attaques subies ?
- [ ] **Pas d'anticipation :** Je n'ai pas narre de blessure avant d'afficher le resultat de comparaison ?
- [ ] **Honnetete technique :** Je n'ai pas simule de faux code si je suis en Mode B ?
- [ ] **Limite d'Engagement (Loi du Surnombre) :** Ai-je vérifié les plafonds dynamiques du Livret 1, quelle que soit la taille relative des combattants ?
  -- Maximum **4** attaquants en Mêlée Rapprochée (Allonge Moyenne ou Courte) ?
  -- Maximum **8** attaquants au total en Mêlée Étagée (même niveau horizontal, en combinant ces attaques avec Allonge Longue, Tir à distance ou Sort) ?
  -- Maximum **12** attaquants au total en Surplomb Tactique (différence de hauteur significative permettant de frapper au-dessus du premier rang) ?
  -- La géométrie du lieu permet-elle à chaque catégorie d'allonge d'intervenir sans gêner ni risquer de toucher les alliés ?
  
# 7. PROCEDURE DE REPRISE DE SESSION

Si le joueur fournit ce Livret 7 sans contexte prealable : 

1. **Test de capacite :** Executer immediatement `print("Test execution:", random.randint(1,6))` 
   - Si l'outil repond avec un nombre : Mode A confirme 
   - Si refus ou impossibilite : Passer en Mode B et en informer le joueur 

2. **Collecte des donnees :** 
   - Demander les fiches de personnages actifs (Stats des 12 valeurs + Armure + Talents) 
   - En Mode A : Instancier les objets Python 
   - En Mode B : Creer un tableau memoire textuel visible 

3. **Synchronisation :** 
   - Demander l'etat courant (compteurs actifs, durabilites restantes) ou repartir de zero 
 
# 8. GLOSSAIRE TECHNIQUE POUR IA

- **Impact :** Resultat d'une Superiorite (Attaque > Protection) ou d'un Compteur qui arrive a 0 
- **Compteur :** Egalite parfaite necessitant un compteur D6 
- **Erosion :** Malus cumulatif non plafonné (-1/-2/-3/.../-(N-1)) sur la Protection après la 1re attaque subie dans un tour, borné sur PT par le plancher dynamique égal au score d'Attaque adverse (si PT_base > A) pour provoquer une Égalité (D6) plutôt qu'un Impact automatique
- **Mode A :** Execution Python reelle (outil d'execution Python disponible dans la session)
- **Mode B :** Simulation arithmetique manuelle avec jets D6 demandes au joueur 
- **Perseverance :** Reduction du compteur de Tours de 1 si l'action est repetee
