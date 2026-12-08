/**
 * TRAME - Livret 5.1 : Bestiaire de l'Archipel des Continents Brisés
 * Base de données des créatures endémiques et moteur d'indexation dynamique
 */

window.TRAME_Bestiaire_Archipel = (function() {

    const CREATURES = {
        // --- PAGURES ---
        pagure_titanesque: {
            id: "creature-pagure-titanesque",
            nom: "Pagure Titanesque",
            type: "Pagure",
            type_id: "section-pagures",
            type_label: "Pagures",
            dangerosite: "6+",
            dangerosite_id: "danger-6-plus",
            echelon: "Majeur",
            description: "Léviathan marin d'environ deux cents mètres de long dont le corps de céphalopode, entièrement dépourvu d'ossature interne, habite une carapace-forteresse titanesque assemblée au fil des siècles — mêlant coques d'épaves colossales, récifs coralliens vivants et épaisses plaques de métal forgé. Sa morphologie laisse émerger hors de l'eau une plateforme sèche d'environ cinquante mètres de diamètre, offrant l'espace nécessaire pour accueillir un véritable navire-ville ou port mobile insubmersible. Indifférent aux tempêtes ordinaires, il assure les liaisons lourdes entre les masses continentales au niveau de la mer, abritant sur son dos tout un clan de Pagures qui entretient et renforce sa coquille en échange du transport.",
            allonge: "Longue (Tentacules colossaux).",
            stats: "Att: saisie +6, cir +6, Pro: res tête, tronc et mbre +3, armure tronc et mbre +4 (Carapace-forteresse monumentale, Dur: 50), Tal: Athlé +2, Surv +1.",
            autre_details: "<strong>• Amphibie :</strong> Respire aussi bien sous l'eau qu'à la surface, bien qu'il navigue habituellement avec le sommet de sa carapace émergé pour préserver les cargaisons et les abris de ses passagers.<br><strong>• Symbiose communautaire :</strong> Sa coquille abrite en permanence une communauté de plusieurs dizaines à une centaine de Pagures (marchands, artisans et gardiens) qui réparent sa carapace et la défendent farouchement contre toute tentative de pillage.<br><strong>• Dualité Morphologique (hors carapace) :</strong> S'il est contraint d'abandonner sa carapace détruite (Durabilité 0), il perd son bonus d'armure de +4, subit une rage homicide aveugle contre ses agresseurs et peut se glisser dans les fosses sous-marines.",
            tactique: "D'un tempérament placide, le Pagure Titanesque ignore les provocations mineures et poursuit sa route maritime tant que sa carapace n'est pas menacée. En cas d'abordage hostile ou de tentative d'arrachage de sa coquille, il utilise ses tentacules colossaux pour balayer les flottes ennemies (Att: cir) ou saisir et broyer les coques des navires assaillants (Att: saisie), appuyé par les Pagures embarqués sur sa forteresse.",
            butin: "<strong>1 à 2 UB Crésus</strong> — Sa carapace-forteresse constitue un gisement colossal de métaux travaillés et de pièces de forge accumulés au fil des siècles, auxquels s'ajoutent les cargaisons marchandes et trésors conservés dans les cales de la communauté Pagure (Le MJ peut varier le contenu selon les escales récentes : lingots, étoffes, reliques des profondeurs ou cartes des courants)."
        },

        // --- RAIES ---
        raie_nuage: {
            id: "creature-raie-nuage",
            nom: "Raie-Nuage",
            type: "Raie",
            type_id: "section-raies",
            type_label: "Raies",
            dangerosite: "0",
            dangerosite_id: "danger-0",
            echelon: "Figurant",
            description: "Léviathan céleste d'une trentaine de mètres d'envergure, à la silhouette ondulante, lisse et entièrement dépourvue de plumes. Sa peau opalescente, traversée de lueurs arcaniques diffuses, épouse les teintes changeantes du ciel et des nuages d'altitude. Totalement pacifique, elle se nourrit du rayonnement solaire en planant au-dessus des nuages, et certains érudits avancent qu'elle absorbe également la magie ambiante. Les Silphes la vénèrent comme une créature porte-bonheur et lui portent une profonde affection ; parvenir à apprivoiser l'une de ces géantes demeure un événement rare et un immense privilège, obtenu uniquement par un lien sincère permettant d'en faire une caravane volante vivante.",
            allonge: "Aucune (créature pacifique dépourvue d'armes naturelles offensives).",
            stats: "Tal: Félin +1, Percep +1.",
            autre_details: "<strong>• Magie Innée (Vol perpétuel) :</strong> Dotée d'une magie naturelle semblable à celle des Silphes mais bien plus poussée, elle maintient en permanence et sans aucun malus ni concentration un sort de <em>Vol</em> qui la fait glisser dans les airs avec une grâce surnaturelle. Ce sort l'affranchit totalement des effets de la <em>Gravité Normale</em>, <em>Faible</em> et <em>Infime</em> (ainsi que du froid et de la raréfaction de l'air des hautes altitudes), mais ne suffit pas à compenser la <em>Gravité Élevée</em> ou <em>Extrême</em>, qui la clouent au sol.<br><strong>• Camouflage Céleste :</strong> Lorsqu'elle évolue à distance et qu'on l'observe depuis le bas vers le ciel, sa coloration azurée et nacrée lui confère un <strong>bonus supplémentaire de +1 en Aptitude Féline</strong> (portant son score à +2) pour se dissimuler. En revanche, observée depuis une altitude supérieure sur fond de terre ou de mer, sa silhouette devient nettement plus repérable (sans bonus).",
            tactique: "Dépourvue de tout instinct prédateur, la Raie-Nuage n'attaque jamais. Au moindre signe de menace ou d'agression, elle plonge silencieusement dans les bancs de nuages ou prend de l'altitude pour se fondre dans l'azur grâce à son <em>Camouflage Céleste</em>.",
            butin: "<strong>1 UB Opulent</strong> (si l'animal est capturé vivant et apprivoisé, richesse inestimable pour le fret aérien) ou <strong>1 UB Riche</strong> sur une dépouille — Le sang lumineux de la Raie-Nuage (extraction délicate : Test de <em>Survie</em> Difficulté 1) constitue un composant alchimique rare permettant de distiller des <strong>élixirs de vol</strong>, tandis que ses vastes membranes souples et nacrées servent à façonner des voiles légères et des étoffes isolantes.<br><strong>• Harnachement de caravane (si montée) :</strong> <strong>1 à 2 UB Peuple</strong> — Nacelle légère en bois d'altitude et cordages de soie suspendus sous son ventre, contenant généralement des marchandises de troc (pelotes de soie, herbes médicinales, vivres et outres)."
        }
    };

    const TYPES_ORDRE = [
        { id: "section-pagures", label: "Pagures", typeKey: "Pagure" },
        { id: "section-raies", label: "Raies", typeKey: "Raie" }
    ];

    const DANGER_ORDRE = [
        { id: "danger-0", label: "Dangerosité 0", code: "0" },
        { id: "danger-6-plus", label: "Dangerosité 6+", code: "6+" }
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

        indexList.push({ id: "section-intro-bestiaire-archipel", title: "0. Introduction", level: 1 });
        indexList.push({ id: "section-creatures-archipel", title: "Créatures", level: 1 });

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
