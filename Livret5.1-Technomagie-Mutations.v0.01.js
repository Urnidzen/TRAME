/**
 * TRAME - Livret 5 — Module 1 : Technomagie & Mutations
 * Base de données des créatures et utilisateurs technomagiques et moteur d'indexation dynamique
 */

window.TRAME_Bestiaire_TM = (function() {

    const CREATURES = {
        // --- UTILISATEURS DE CRACHE-FER ---
        tirailleur_leger: {
            id: "creature-tirailleur-leger",
            nom: "Tirailleur léger",
            type: "Utilisateur de Crache-Fer",
            type_id: "section-tm-utilisateurs",
            type_label: "Utilisateurs de Crache-Fer",
            dangerosite: "1+",
            dangerosite_id: "danger-1-plus",
            echelon: "Figurant",
            description: "Soldat, garde ou milicien équipé d'un <a href=\"javascript:void(0)\" onclick=\"navigateToDocSection('livret3-1-mod', 'objet-crache-fer', 'livret5-1-mod', 'creature-tirailleur-leger', 'Tirailleur léger')\" class=\"codex-link\"><strong>Crache-Fer</strong></a> standard (sans sac à dos) et d'une dague de secours. Dépourvu d'armure lourde pour conserver sa mobilité, il sert généralement en première ligne d'escarmouche ou en garnison de protection industrielle.",
            allonge: "Distance (Crache-Fer standard, 3 tirs), Courte (Dague).",
            stats: "Att: dir +1.",
            autre_details: "<strong>• Équipement (<a href=\"javascript:void(0)\" onclick=\"navigateToDocSection('livret3-1-mod', 'objet-crache-fer', 'livret5-1-mod', 'creature-tirailleur-leger', 'Tirailleur léger')\" class=\"codex-link\">Crache-Fer standard</a>) :</strong> Arme à distance à deux mains conservant la <strong>Priorité 1</strong> à l'initiative même engagé au corps-à-corps. Contient <strong>3 tirs</strong> (au coup par coup ou en une rafale de 3 tirs sans malus d'Actions Multiples). Une fois épuisés — ou avant d'être à sec lors d'un tour de calme —, il faut pomper pour recharger (<strong>1 tir rechargé par tour de pompage</strong>, action <em>Autre</em>, Priorité 9).",
            tactique: "Profite de la <strong>Priorité 1</strong> pour lâcher une rafale de 3 tirs dès le début de l'engagement (ou au coup par coup pour tenir un goulet), puis se replie derrière une ligne de mêlée ou un couvert le temps d'actionner le levier de pompage pour recharger.",
            butin: "<strong>1 UB Peuple</strong> — Sur le corps ou dans ses affaires : une dague de facture courante, une bourse contenant quelques pièces d'argent, une ration de campagne, un insigne de garnison ou de compagnie, et divers effets personnels. <strong>• Arme spéciale :</strong> <strong>1 UB Crésus</strong> — Le <a href=\"javascript:void(0)\" onclick=\"navigateToDocSection('livret3-1-mod', 'objet-crache-fer', 'livret5-1-mod', 'creature-tirailleur-leger', 'Tirailleur léger')\" class=\"codex-link\"><strong>Crache-Fer standard</strong></a> constitue une pièce exceptionnelle séparée de l'équipement courant du soldat (si récupéré intact)."
        },

        tirailleur_veteran: {
            id: "creature-tirailleur-veteran",
            nom: "Tirailleur vétéran",
            type: "Utilisateur de Crache-Fer",
            type_id: "section-tm-utilisateurs",
            type_label: "Utilisateurs de Crache-Fer",
            dangerosite: "1+",
            dangerosite_id: "danger-1-plus",
            echelon: "Évolué",
            description: "Soldat expérimenté ou chef de section aguerri, doté d'un <a href=\"javascript:void(0)\" onclick=\"navigateToDocSection('livret3-1-mod', 'objet-crache-fer', 'livret5-1-mod', 'creature-tirailleur-veteran', 'Tirailleur vétéran')\" class=\"codex-link\"><strong>Crache-Fer</strong></a> avec réservoir dorsal (sac à dos) et protégé par une armure de cuir. Il encadre généralement un groupe de tirailleurs légers et assure une puissance de feu soutenue.",
            allonge: "Distance (Crache-Fer avec réservoir dorsal, 9 tirs), Courte (Dague).",
            stats: "Att: dir +1, Pro: vs dir, cir et saisie +1, tronc et mbre +1 (Armure de cuir, Dur: 6), Tal: Percep +1.",
            autre_details: "<strong>• Équipement (<a href=\"javascript:void(0)\" onclick=\"navigateToDocSection('livret3-1-mod', 'objet-crache-fer', 'livret5-1-mod', 'creature-tirailleur-veteran', 'Tirailleur vétéran')\" class=\"codex-link\">Crache-Fer avec réservoir dorsal</a>) :</strong> Arme à distance à deux mains conservant la <strong>Priorité 1</strong> à l'initiative même engagé au corps-à-corps. Contient <strong>9 tirs</strong> (au coup par coup ou par rafales de 3 tirs maximum sans malus d'Actions Multiples). Rechargement par pompage (<strong>1 tir / tour de pompage</strong>, action <em>Autre</em>, Priorité 9). Le réservoir empêche le port d'un sac à dos.",
            tactique: "Capable de tenir jusqu'à trois rafales complètes sans avoir à pomper. Contrairement à un arbalétrier, il ne craint pas d'être chargé au contact puisqu'il conserve la <strong>Priorité 1</strong> même en mêlée. Il maintient une pression constante sur les cibles prioritaires tout en couvrant le rechargement des tirailleurs légers.",
            butin: "<strong>2 UB Peuple</strong> — Sur le vétéran ou dans ses affaires : une armure de cuir bien entretenue, une dague solide, une bourse contenant une poignée de pièces d'argent, un insigne de grade, une carte de patrouille ou un carnet de comptes militaires. <strong>• Arme spéciale :</strong> <strong>1 UB Crésus</strong> — Le <a href=\"javascript:void(0)\" onclick=\"navigateToDocSection('livret3-1-mod', 'objet-crache-fer', 'livret5-1-mod', 'creature-tirailleur-veteran', 'Tirailleur vétéran')\" class=\"codex-link\"><strong>Crache-Fer avec réservoir dorsal</strong></a> constitue une pièce exceptionnelle séparée (si récupéré intact)."
        },

        tirailleur_lourd: {
            id: "creature-tirailleur-lourd",
            nom: "Tirailleur lourd",
            type: "Utilisateur de Crache-Fer",
            type_id: "section-tm-utilisateurs",
            type_label: "Utilisateurs de Crache-Fer",
            dangerosite: "2+",
            dangerosite_id: "danger-2-plus",
            echelon: "Majeur",
            description: "Combattant d'élite lourdement cuirassé (harnois complet avec casque), maniant un <a href=\"javascript:void(0)\" onclick=\"navigateToDocSection('livret3-1-mod', 'objet-crache-fer', 'livret5-1-mod', 'creature-tirailleur-lourd', 'Tirailleur lourd')\" class=\"codex-link\"><strong>Crache-Fer</strong></a> avec réservoir dorsal (sac à dos) comme arme principale. Souvent affecté à la garde rapprochée d'installations stratégiques ou à des détachements de choc.",
            allonge: "Distance (Crache-Fer avec réservoir dorsal, 9 tirs), Courte (Dague ou gantelet).",
            stats: "Att: dir +2, Pro: vs dir, cir et saisie +1, tête, tronc et mbre +3 (Harnois, Dur: 10), Tal: Athlé 0, Percep -1 (malus d'armure inclus).",
            autre_details: "<strong>• Équipement (<a href=\"javascript:void(0)\" onclick=\"navigateToDocSection('livret3-1-mod', 'objet-crache-fer', 'livret5-1-mod', 'creature-tirailleur-lourd', 'Tirailleur lourd')\" class=\"codex-link\">Crache-Fer avec réservoir dorsal</a>) :</strong> Identique au Tirailleur vétéran (<strong>Priorité 1</strong> même en mêlée, <strong>9 tirs</strong>, rafales de 3 sans malus, pompage à 1 tir/tour, empêche le port d'un sac à dos).",
            tactique: "Véritable rempart mobile. Il avance à découvert en encaissant les ripostes grâce à son harnois (+3 Protection), sans jamais perdre la <strong>Priorité 1</strong> à l'initiative même lorsque des adversaires parviennent à l'engager au corps-à-corps. Il privilégie les rafales de 3 tirs à courte ou moyenne portée pour briser les charges ennemies.",
            butin: "<strong>1 UB Riche</strong> — Sur le corps : un harnois complet (avec casque), une dague de qualité, et une bourse rebondie contenant des pièces d'or et quelques pièces d'argent. <strong>• Arme spéciale :</strong> <strong>1 UB Crésus</strong> — Le <a href=\"javascript:void(0)\" onclick=\"navigateToDocSection('livret3-1-mod', 'objet-crache-fer', 'livret5-1-mod', 'creature-tirailleur-lourd', 'Tirailleur lourd')\" class=\"codex-link\"><strong>Crache-Fer avec réservoir dorsal</strong></a> constitue une pièce exceptionnelle séparée (si récupéré intact)."
        },

        embusque_crache_fer: {
            id: "creature-embusque-crache-fer",
            nom: "Embusqué (Crache-Fer)",
            type: "Utilisateur de Crache-Fer",
            type_id: "section-tm-utilisateurs",
            type_label: "Utilisateurs de Crache-Fer",
            dangerosite: "1+",
            dangerosite_id: "danger-1-plus",
            echelon: "Figurant",
            description: "Éclaireur, coupe-jarret ou agent clandestin ayant acquis un <a href=\"javascript:void(0)\" onclick=\"navigateToDocSection('livret3-1-mod', 'objet-crache-fer', 'livret5-1-mod', 'creature-embusque-crache-fer', 'Embusqué (Crache-Fer)')\" class=\"codex-link\"><strong>Crache-Fer</strong></a> standard (sans sac à dos) sur un marché noir ou par pillage. Habitué aux embuscades et aux terrains difficiles, il mise tout sur la surprise et le premier tir.",
            allonge: "Distance (Crache-Fer standard, 3 tirs), Courte (Dague).",
            stats: "Att: dir et saisie +1, Tal: Athlé et Félin +1.",
            autre_details: "<strong>• Équipement (<a href=\"javascript:void(0)\" onclick=\"navigateToDocSection('livret3-1-mod', 'objet-crache-fer', 'livret5-1-mod', 'creature-embusque-crache-fer', 'Embusqué (Crache-Fer)')\" class=\"codex-link\">Crache-Fer standard</a>) :</strong> Identique au Tirailleur léger (<strong>Priorité 1</strong> même en mêlée, <strong>3 tirs</strong>, rafale de 3 sans malus, pompage à 1 tir/tour).",
            tactique: "Utilise sa furtivité (<em>Aptitude Féline +1</em>) pour approcher une cible sans être repéré. Il déclenche une <strong>rafale de 3 tirs</strong> en bénéficiant de l'<strong>Avantage Tactique (+1)</strong> lié à l'effet de surprise, puis rompt immédiatement le combat ou se dissimule à nouveau pour pomper et recharger à l'abri.",
            butin: "<strong>1 UB Peuple</strong> — Sur le corps ou dissimulé dans ses cachettes : une dague affilée, une sacoche de voyage, quelques outils ou effets de hors-la-loi, et une bourse contenant quelques pièces d'argent. <strong>• Arme spéciale :</strong> <strong>1 UB Crésus</strong> — Le <a href=\"javascript:void(0)\" onclick=\"navigateToDocSection('livret3-1-mod', 'objet-crache-fer', 'livret5-1-mod', 'creature-embusque-crache-fer', 'Embusqué (Crache-Fer)')\" class=\"codex-link\"><strong>Crache-Fer standard</strong></a> constitue une pièce exceptionnelle séparée (si récupéré intact)."
        },

        // --- GOLEMS ---
        golem_tirailleur: {
            id: "creature-golem-tirailleur",
            nom: "Golem tirailleur",
            type: "Golem",
            type_id: "section-tm-golems",
            type_label: "Golems",
            dangerosite: "2+",
            dangerosite_id: "danger-2-plus",
            echelon: "",
            description: "Golem de guerre haut d'environ trois mètres dont l'un des bras — ou un affût d'épaule renforcé — a été remplacé ou équipé d'un <a href=\"javascript:void(0)\" onclick=\"navigateToDocSection('livret3-1-mod', 'objet-crache-fer', 'livret5-1-mod', 'creature-golem-tirailleur', 'Golem tirailleur')\" class=\"codex-link\"><strong>Crache-Fer</strong></a> avec réservoir dorsal directement alimenté par la pression de son cœur interne. Ses mouvements lourds et saccadés sont rythmés par le travail des vérins et des échappements de vapeur dépourvue de fumée.",
            allonge: "Distance (Crache-Fer intégré, 9 tirs), Longue (Mêlée).",
            stats: "Att: dir +2 (Crache-Fer), cir +2 et saisie +1 (Mêlée), Pro: tronc, mbre et tête +3 (Globale, Dur: 10) et +3 suppl. (Harnois, Dur: 10), Tal: Athlé +2, Percep +1.",
            autre_details: "<strong>• Tolérance élémentaire :</strong> Supporte sans dommage immédiat une exposition courte à l'acide, à la foudre, au froid ou aux chaleurs extrêmes (règles communes des Golems, Livret 5).<br><strong>• Équipement (<a href=\"javascript:void(0)\" onclick=\"navigateToDocSection('livret3-1-mod', 'objet-crache-fer', 'livret5-1-mod', 'creature-golem-tirailleur', 'Golem tirailleur')\" class=\"codex-link\">Crache-Fer intégré</a>) :</strong> Conserve la <strong>Priorité 1</strong> à l'initiative même engagé au corps-à-corps. Contient <strong>9 tirs</strong> (au coup par coup ou par rafales de 3 tirs maximum sans malus d'Actions Multiples). Une fois épuisés — ou lors d'un tour de calme —, son système interne recomprime le flux (<strong>1 tir rechargé par tour</strong>, action <em>Autre</em>, Priorité 9).",
            tactique: "Comprend l'objectif qui lui est assigné et adapte ses actions aux difficultés immédiates, sans faire preuve d'une grande intelligence. Il ouvre le feu en <strong>Priorité 1</strong> par rafales de 3 tirs pour neutraliser les menaces à distance ou au contact, puis alterne avec des coups circulaires et des saisies de mêlée si ses adversaires tentent de l'encercler.",
            butin: "<strong>2 UB Crésus</strong> si le golem est récupéré intact et fonctionnel (incluant son armement intégré et son harnois). S'il est détruit mais que son épave et son mécanisme de tir demeurent largement récupérables, l'ensemble représente <strong>1 UB Crésus</strong> ou <strong>1 UB Opulent</strong> selon l'état du Crache-Fer. Si la destruction ne laisse que quelques débris informes, leur valeur devient négligeable."
        }
    };

    const TYPES_ORDRE = [
        { id: "section-tm-utilisateurs", label: "Utilisateurs de Crache-Fer", typeKey: "Utilisateur de Crache-Fer" },
        { id: "section-tm-golems", label: "Golems", typeKey: "Golem" }
    ];

    const DANGER_ORDRE = [
        { id: "danger-1-plus", label: "Dangerosité 1+", code: "1+" },
        { id: "danger-2-plus", label: "Dangerosité 2+", code: "2+" }
    ];

    function renderCard(c) {
        if (!c) return '';
        let html = `<div class="card-start"></div>\n`;
        html += `<div class="rule-item">\n`;
        html += `    <div style="display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid rgba(0,0,0,0.2); margin-bottom: 1rem; padding-bottom: 0.5rem;">\n`;
        html += `        <h4 id="${c.id}" style="margin: 0;">${c.nom}</h4>\n`;
        html += `        <div style="display: flex; align-items: center; gap: 8px;">\n`;
        if (c.echelon) {
            html += `            <span class="tag-echelon">${c.echelon}</span>\n`;
        }
        html += `            <span class="tag-danger">Dangerosité : ${c.dangerosite}</span>\n`;
        html += `        </div>\n`;
        html += `    </div>\n`;
        html += `</div>\n`;

        if (c.description) {
            html += `<div class="rule-item"><p><strong>Description:</strong> ${c.description}</p></div>\n`;
        }
        if (c.allonge) {
            html += `<div class="rule-item"><p><strong>Allonge:</strong> ${c.allonge}</p></div>\n`;
        }
        if (c.stats) {
            html += `<div class="rule-item"><p><strong>• Stats:</strong> ${c.stats}</p></div>\n`;
        }
        if (c.autre_details) {
            html += `<div class="rule-item"><p>${c.autre_details}</p></div>\n`;
        }
        if (c.tactique) {
            html += `<div class="rule-item"><p><strong>• Tactique:</strong> ${c.tactique}</p></div>\n`;
        }
        if (c.butin) {
            html += `<div class="rule-item"><p><strong>• Butin :</strong> ${c.butin}</p></div>\n`;
        }
        html += `<div class="card-end"></div>\n`;
        return html;
    }

    function buildTypeView() {
        let html = '';
        TYPES_ORDRE.forEach(t => {
            html += `<h3 id="${t.id}">${t.label}</h3>\n`;
            const cles = Array.isArray(t.typeKey) ? t.typeKey : [t.typeKey];
            const creaturesDuType = Object.values(CREATURES).filter(c => cles.includes(c.type));
            creaturesDuType.forEach(c => {
                html += renderCard(c);
            });
        });
        return html;
    }

    function buildDangerView() {
        let html = '';
        DANGER_ORDRE.forEach(d => {
            const list = Object.values(CREATURES).filter(c => c.dangerosite === d.code);
            if (list.length > 0) {
                html += `<h3 id="${d.id}">${d.label}</h3>\n`;
                list.sort((a, b) => {
                    const nomA = `${a.type} ${a.nom}`;
                    const nomB = `${b.type} ${b.nom}`;
                    return nomA.localeCompare(nomB, 'fr', { sensitivity: 'base' });
                });
                list.forEach(c => {
                    html += renderCard(c);
                });
            }
        });
        return html;
    }

    function getIndex(mode) {
        const indexList = [];

        indexList.push({ id: "annexe5-titre", title: "0. Cadre & Principe", level: 1 });
        indexList.push({ id: "annexe5-de-quoi", title: "1. Fluide mutagène", level: 1 });
        indexList.push({ id: "annexe5-proprietes", title: "Propriétés", level: 2 });
        indexList.push({ id: "annexe5-effets", title: "Effets", level: 2 });
        indexList.push({ id: "annexe5-mutations", title: "2. Mutations", level: 1 });
        indexList.push({ id: "annexe5-frequences", title: "Lecture des fréquences", level: 2 });
        indexList.push({ id: "section-creatures-tm", title: "Créatures", level: 1 });

        if (mode === 'dangerosite') {
            DANGER_ORDRE.forEach(d => {
                const list = Object.values(CREATURES).filter(c => c.dangerosite === d.code);
                if (list.length > 0) {
                    indexList.push({ id: d.id, title: `${d.label} (${list.length})`, level: 2 });
                    list.sort((a, b) => {
                        const nomA = `${a.type} ${a.nom}`;
                        const nomB = `${b.type} ${b.nom}`;
                        return nomA.localeCompare(nomB, 'fr', { sensitivity: 'base' });
                    });
                    list.forEach(c => {
                        indexList.push({
                            id: c.id,
                            title: c.nom,
                            level: 3
                        });
                    });
                }
            });
            return indexList;
        }

        TYPES_ORDRE.forEach(t => {
            const cles = Array.isArray(t.typeKey) ? t.typeKey : [t.typeKey];
            const creaturesDuType = Object.values(CREATURES).filter(c => cles.includes(c.type));
            indexList.push({ id: t.id, title: t.label, level: 2 });
            creaturesDuType.forEach(c => {
                indexList.push({
                    id: c.id,
                    title: c.nom,
                    level: 3
                });
            });
        });

        return indexList;
    }

    function renderView(mode) {
        if (mode === 'dangerosite') return buildDangerView();
        return buildTypeView();
    }

    return {
        renderView: renderView,
        getIndex: getIndex,
        CREATURES: CREATURES
    };

})();