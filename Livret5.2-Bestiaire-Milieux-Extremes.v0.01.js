/**
 * TRAME - Livret 5 — Module 2 : Gravité & Milieux Extrêmes
 * Base de données des créatures adaptées aux milieux extrêmes et moteur d'indexation dynamique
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
            butin: "<strong>1 UB Opulent</strong> (si l'animal est capturé vivant et apprivoisé, richesse inestimable pour le fret aérien) ou <strong>1 UB Riche</strong> sur une dépouille — Le sang lumineux de la Raie-Nuage (extraction délicate : Test de <em>Survie</em> Difficulté 1) constitue un composant alchimique rare permettant de distiller des <a href=\"javascript:void(0)\" onclick=\"navigateToDocSection('livret3-2', 'objet-elixir-vol', 'livret5-2-mod', 'creature-raie-nuage', 'Raie-Nuage')\" class=\"codex-link\"><strong>élixirs de vol</strong></a>, tandis que ses vastes membranes souples et nacrées servent à façonner des voiles légères et des étoffes isolantes.<br><strong>• Harnachement de caravane (si montée) :</strong> <strong>1 à 2 UB Peuple</strong> — Nacelle légère en bois d'altitude et cordages de soie suspendus sous son ventre, contenant généralement des marchandises de troc (pelotes de soie, herbes médicinales, vivres et outres)."
        },

        // --- ARAIGNÉES ---
        araignee_des_ombres: {
            id: "creature-araignee-des-ombres",
            nom: "Araignée des ombres",
            type: "Araignée",
            type_id: "section-araignees",
            type_label: "Araignées",
            dangerosite: "1",
            dangerosite_id: "danger-1",
            echelon: "Figurant",
            description: "Cousine de l'<em>Araignée Géante</em> du continent ayant évolué dans les cavernes et corniches renversées des îles flottantes. De la taille d'un poney, elle s'en distingue physiquement par un corps plus effilé et recouvert de soies sombres et veloutées qui se fondent dans l'obscurité des voûtes inversées. Élevée en semi-captivité par les Silphes des Ombres qui récoltent sa soie fine et résistante pour tisser leurs vêtements et leurs cordages, elle chasse également à l'état sauvage.",
            autre_details: "<strong>• Profil technique &amp; Butin :</strong> Hormis son apparence sombre et son habitat inversé, ses caractéristiques, sa dangerosité (<em>Dangerosité : 1</em>), sa tactique et son butin sont strictement identiques à ceux de l'<strong>Araignée Géante</strong> décrits dans le <a href=\"javascript:void(0)\" onclick=\"navigateToDocSection('livret5', 'section-araignees', 'livret5-2-mod', 'creature-araignee-des-ombres', 'Araignée des ombres')\" class=\"codex-link\">Livret 5 : Bestiaire (Section Araignées)</a> (sa soie produisant simplement des étoffes et cordages noirs)."
        },

        // --- CHAUVES-SOURIS ---
        chauve_souris_geante: {
            id: "creature-chauve-souris-geante",
            nom: "Chauve-souris géante",
            type: "Chauve-souris",
            type_id: "section-chauves-souris",
            type_label: "Chauves-souris",
            dangerosite: "1+",
            dangerosite_id: "danger-1-plus",
            echelon: "Figurant",
            description: "Chiroptère nocturne massif de la taille d'un cheval, doté d'une envergure de près de six mètres, d'un pelage sombre et d'oreilles démesurées. Commune dans les cavernes des voûtes célestes comme dans les strates supérieures des profondeurs continentales, elle est apprivoisée par les Silphes des Ombres qui l'utilisent comme monture agile pour leurs patrouilles nocturnes de courte durée (sa morphologie ne lui permettant pas de soutenir de longs trajets avec un cavalier).",
            allonge: "Moyenne (Morsure, Serres).",
            stats: "Att: dir +1 (Morsure) et saisie +1 (Serres), Tal: Félin +1, Percep +1.",
            autre_details: "<strong>• Écholocalisation :</strong> Se dirige, chasse et combat en vol dans l'obscurité totale sans subir aucun malus lié au noir complet. En revanche, un vacarme assourdissant ou une attaque sonore la désoriente temporairement (désavantage de -1 à ses actions jusqu'à la fin de l'effet).",
            tactique: "À l'état sauvage, elle plane silencieusement sous les voûtes (Félin +1) et fond en piqué pour saisir une proie isolée dans ses serres (Att: saisie) ou la mordre (Att: dir), cherchant à la faire chuter ou à l'emporter vers son perchoir. Montée par un Silphe des Ombres, elle privilégie les manœuvres aériennes rapides et les embuscades nocturnes à proximité des voûtes.",
            butin: "<strong>1 UB Peuple</strong> — Un spécimen capturé vivant et dressé constitue une monture aérienne agile pour les déplacements courts dans l'obscurité. Sur une dépouille, ses vastes membranes alaires souples permettent de façonner des voiles légères ou des capes de cuir fin, et ses crocs servent de trophées (ses perchoirs abritent rarement plus que quelques restes digérés et menus objets métalliques tombés des proies)."
        },

        // --- MYCONIDES ---
        myconides_abyssaux: {
            id: "creature-myconides-abyssaux",
            nom: "Myconides Abyssaux",
            type: "Myconide",
            type_id: "section-myconides",
            type_label: "Myconides",
            dangerosite: "1+ à 3+",
            dangerosite_id: "danger-variable",
            echelon: "Adaptation Livret 5",
            description: "Colonies fongiques établies au fond des <em>Dômes Abyssaux</em> et dans les cavernes sombres des voûtes renversées, où elles cultivent des forêts de coraux-champignons bioluminescents. Bien qu'elles partagent la même morphologie, la même hiérarchie et les mêmes profils techniques que les Myconides décrits dans le <strong>Livret 5</strong> (<em>Ouvrier</em> [Dangerosité : 1+], <em>Gardien</em> [Dangerosité : 2+], <em>Souverain</em> [Dangerosité : 3+] et <em>Zombie myconide</em> [Dangerosité : 1+]), elles ont développé des adaptations propres à la vie sans soleil.",
            autre_details: "<strong>• Profils techniques :</strong> Utiliser directement les fiches du <a href=\"javascript:void(0)\" onclick=\"navigateToDocSection('livret5', 'section-myconides', 'livret5-2-mod', 'creature-myconides-abyssaux', 'Myconides Abyssaux')\" class=\"codex-link\">Livret 5 : Bestiaire (Section Myconides)</a> selon le rang de l'individu rencontré.<br><strong>• Particularités abyssales :</strong> Insensibles à l'obscurité totale des fosses comme aux eaux stagnantes des dômes sous-marins, ils diffusent une faible bioluminescence bleutée ou verdâtre lorsqu'ils communiquent par spores télépathiques. Leurs cultures fournissent des spores et du mycélium adaptés aux milieux humides et obscurs, très recherchés par les Néréides et les Silphes des Ombres.",
            tactique: "Contrairement aux colonies souterraines classiques, les <strong>colonies pacifiques</strong> entretiennent un commerce prudent et régulier avec les <strong>Néréides</strong>, troquant des champignons comestibles et des spores médicinales contre des boutures d'<em>Éther-Basalte</em> ou des coquillages travaillés. À l'inverse, les colonies dirigées par un <strong>Souverain hostile</strong> mènent des guerres d'expansion silencieuses dans les dômes, relevant systématiquement les morts des batailles sous forme de <em>Zombies myconides</em> incrustés de corail fongique."
        }
    };

    const TYPES_ORDRE = [
        { id: "section-araignees", label: "Araignées", typeKey: "Araignée" },
        { id: "section-chauves-souris", label: "Chauves-souris", typeKey: "Chauve-souris" },
        { id: "section-myconides", label: "Myconides", typeKey: "Myconide" },
        { id: "section-pagures", label: "Pagures", typeKey: "Pagure" },
        { id: "section-raies", label: "Raies", typeKey: "Raie" }
    ];

    const DANGER_ORDRE = [
        { id: "danger-0", label: "Dangerosité 0", code: "0" },
        { id: "danger-1", label: "Dangerosité 1", code: "1" },
        { id: "danger-1-plus", label: "Dangerosité 1+", code: "1+" },
        { id: "danger-6-plus", label: "Dangerosité 6+", code: "6+" },
        { id: "danger-variable", label: "Dangerosité Variable (Adaptations)", code: "1+ à 3+" }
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
