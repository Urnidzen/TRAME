/**
 * TRAME - Module d'exportation Markdown autonome
 */
const TRAME_Exporteur = (function() {

    // 1. Convertisseur HTML brut -> Markdown dense et compact
    function htmlToMarkdown(htmlString) {
        if (!htmlString) return '';

        let propre = htmlString
            .replace(/<br\s*\/?>/gi, ' ')
            .replace(/&nbsp;|\xa0/g, ' ')
            .replace(/\u200b/g, '');

        const parser = new DOMParser();
        const doc = parser.parseFromString(propre, 'text/html');
        const root = doc.body;

        // 1. Suppression des balises d'interface et conteneurs vides
        root.querySelectorAll('script, style, .card-start, .card-end, .page-break, .legal-notice, .page-number, .empty-line').forEach(el => el.remove());

        // 2. Préservation du gras et de l'italique
        root.querySelectorAll('strong, b').forEach(el => {
            const txt = el.textContent.trim();
            if (txt) el.replaceWith(doc.createTextNode(`**${txt}**`));
            else el.remove();
        });
        root.querySelectorAll('em, i').forEach(el => {
            const txt = el.textContent.trim();
            if (txt) el.replaceWith(doc.createTextNode(`*${txt}*`));
            else el.remove();
        });

        // 3. Étiquettes du Bestiaire (Échelon / Dangerosité)
        root.querySelectorAll('.tag-echelon, .tag-danger').forEach(el => {
            el.textContent = ` [${el.textContent.trim()}]`;
        });

        // 4. Conversion des grilles CSS (*-grid et rangs-table) en tableaux Markdown
        const gridItems = Array.from(root.querySelectorAll('.rule-item[class*="-grid"], .rule-item.rangs-table'));
        let i = 0;
        while (i < gridItems.length) {
            const group = [gridItems[i]];
            let next = gridItems[i].nextElementSibling;
            while (next && (next.matches('.rule-item[class*="-grid"], .rule-item.rangs-table'))) {
                group.push(next);
                next = next.nextElementSibling;
            }

            let mdTable = '\n\n';
            group.forEach((row, idx) => {
                let cells;
                if (row.classList.contains('rangs-table')) {
                    cells = Array.from(row.querySelectorAll('.rang-pair'))
                        .map(p => p.textContent.trim().replace(/\s+/g, ' ').replace(/\|/g, '\\|'))
                        .filter(Boolean);
                } else {
                    cells = Array.from(row.children)
                        .map(c => c.textContent.trim().replace(/\s+/g, ' ').replace(/\|/g, '\\|'));
                }
                if (cells.length > 0) {
                    mdTable += `| ${cells.join(' | ')} |\n`;
                    if (idx === 0) {
                        mdTable += `| ${cells.map(() => '---').join(' | ')} |\n`;
                    }
                }
            });
            mdTable += '\n';

            group[0].replaceWith(doc.createTextNode(mdTable));
            for (let j = 1; j < group.length; j++) group[j].remove();
            i += group.length;
        }

        // 5. Conversion des éventuelles balises <table> classiques
        root.querySelectorAll('table').forEach(table => {
            let mdTable = '\n\n';
            const rows = Array.from(table.querySelectorAll('tr'));
            rows.forEach((row, idx) => {
                const cells = Array.from(row.querySelectorAll('th, td'))
                    .map(c => c.textContent.trim().replace(/\s+/g, ' ').replace(/\|/g, '\\|'));
                if (cells.length > 0) {
                    mdTable += `| ${cells.join(' | ')} |\n`;
                    if (idx === 0) {
                        mdTable += `| ${cells.map(() => '---').join(' | ')} |\n`;
                    }
                }
            });
            mdTable += '\n';
            table.replaceWith(doc.createTextNode(mdTable));
        });

        // 6. Normalisation des listes (pseudo-li et vraies balises li)
        root.querySelectorAll('.pseudo-li').forEach(el => {
            el.textContent = `\n- ${el.textContent.trim()}`;
        });
        root.querySelectorAll('.pseudo-li-level2').forEach(el => {
            el.textContent = `\n  - ${el.textContent.trim()}`;
        });
        root.querySelectorAll('li').forEach(el => {
            el.textContent = `\n- ${el.textContent.trim()}`;
        });

        // 7. Conversion des titres (en retirant le double gras superflu dans les titres)
        ['h6', 'h5', 'h4', 'h3', 'h2', 'h1'].forEach(tag => {
            const level = '#'.repeat(parseInt(tag[1]));
            root.querySelectorAll(tag).forEach(el => {
                const titre = el.textContent.trim().replace(/\*\*/g, '');
                el.textContent = `\n\n${level} ${titre}\n\n`;
            });
        });

        // 8. Espacement des paragraphes standards
        root.querySelectorAll('p:not(.pseudo-li):not(.pseudo-li-level2)').forEach(el => {
            el.textContent = `\n\n${el.textContent.trim()}\n\n`;
        });

        let texte = root.textContent;
        texte = texte.replace(/[ \t]+/g, ' ');
        texte = texte.replace(/^[ \t]+$/gm, '');
        texte = texte.replace(/\n\s*-\s+/g, '\n- ');
        texte = texte.replace(/\n\s{2,}-\s+/g, '\n  - ');
        texte = texte.replace(/\n{3,}/g, '\n\n');

        return texte.trim();
    }

    // 1 bis. Conversion complète d'un profil de personnage (TRAME_Registre) en Markdown
    const FICHE_DATA = {
        WEAPONS: {
            "Dragon": { stats: { init: "-", magie: 0 }, items: ["Griffes ou Morsure", "Souffle"] },
            "Pagure": { stats: { init: "4", magie: 0 }, items: ["Tentacules"] },
            "Distance": { stats: { init: "1/7", magie: -1 }, items: ["Arc", "Arbalète", "Fronde", "Arc en Bois de Tréant"] },
            "Focalisateur": { stats: { init: "6", magie: 0 }, items: ["Grimoire", "Chapelet", "Bâton", "Grimoire de l'Érudit"] },
            "Longue": { stats: { init: "4", magie: -1 }, items: ["Lance (Longue)", "Épée à deux mains", "Hache à deux mains", "Masse à deux mains", "Lance Diam. (Longue)", "Hache Lun. (2 mains)", "Épée à deux mains lun."] },
            "Moyenne": { stats: { init: "5", magie: -1 }, items: ["Épée", "Hache", "Masse", "Lance (1 main)", "Fléau", "Épée Lun.", "Hache Lun.", "Lance Diam. (1 main)"] },
            "Courte": { stats: { init: "6", magie: -1 }, items: ["Dague", "Épée courte", "Torche", "Main Libre"] }
        },
        MAGIC_EFFECTS: {
            "Arc en Bois de Tréant": "+1 Attaque Directe",
            "Épée Lun.": "+1 Attaque Circulaire",
            "Épée à deux mains lun.": "+1 Attaque Circulaire",
            "Hache Lun.": "+1 Attaque Circulaire",
            "Hache Lun. (2 mains)": "+1 Attaque Circulaire",
            "Lance Diam. (1 main)": "+1 Attaque Directe",
            "Lance Diam. (Longue)": "+1 Attaque Directe",
            "Grimoire de l'Érudit": "+1 Savoir Académique"
        },
        ARMORS: {
            "Aucune": { label: "Sans Armure", dur: 0, res: 0, malus: [] },
            "Naturelle_Cuir_Ecailles": { label: "Naturelle (cuir et écailles)", dur: 20, res: 3, malus: [] },
            "Gambison": { label: "Gambison sans Casque", dur: 6, res: 1, malus: ["magie"] },
            "Gambison_Casque": { label: "Gambison avec Casque", dur: 6, res: 1, malus: ["magie", "perception", "aptitude_feline"] },
            "Cuir": { label: "Cuir sans Casque", dur: 6, res: 1, malus: ["magie"] },
            "Cuir_Casque": { label: "Cuir avec Casque", dur: 6, res: 1, malus: ["magie", "perception", "aptitude_feline"] },
            "Cotte_Maille": { label: "Cotte de mailles sans Casque", dur: 8, res: 2, malus: ["magie", "mecanique", "fourberie"] },
            "Cotte_Maille_Casque": { label: "Cotte de mailles avec Casque", dur: 8, res: 2, malus: ["magie", "mecanique", "fourberie", "perception", "aptitude_feline"] },
            "Brigandine": { label: "Brigandine sans Casque", dur: 8, res: 2, malus: ["magie", "aptitude_feline", "athletisme"] },
            "Brigandine_Casque": { label: "Brigandine avec Casque", dur: 8, res: 2, malus: ["magie", "aptitude_feline", "athletisme", "perception", "aptitude_feline"] },
            "Harnois": { label: "Harnois sans Casque", dur: 10, res: 3, malus: ["magie", "mecanique", "fourberie", "aptitude_feline", "athletisme", "perception"] },
            "Harnois_Casque": { label: "Harnois avec Casque", dur: 10, res: 3, malus: ["magie", "mecanique", "fourberie", "aptitude_feline", "athletisme", "perception", "perception", "aptitude_feline"] },
            "Carapace_Pagure_1": { label: "Carapace fine (+1) sans Casque", dur: 6, res: 1, malus: ["magie", "mecanique", "fourberie"] },
            "Carapace_Pagure_1_Casque": { label: "Carapace fine (+1) avec Casque", dur: 6, res: 1, malus: ["magie", "mecanique", "fourberie", "perception", "aptitude_feline"] },
            "Carapace_Pagure_2": { label: "Carapace épaisse (+2) sans Casque", dur: 8, res: 2, malus: ["magie", "mecanique", "fourberie"] },
            "Carapace_Pagure_2_Casque": { label: "Carapace épaisse (+2) avec Casque", dur: 8, res: 2, malus: ["magie", "mecanique", "fourberie", "perception", "aptitude_feline"] },
            "Carapace_Pagure_3": { label: "Carapace titan (+3) sans Casque", dur: 10, res: 3, malus: ["magie", "mecanique", "fourberie"] },
            "Carapace_Pagure_3_Casque": { label: "Carapace titan (+3) avec Casque", dur: 10, res: 3, malus: ["magie", "mecanique", "fourberie", "perception", "aptitude_feline"] },
            "Cuir_Dragon": { label: "Cuir de dragon sans Casque", dur: 6, res: 1, malus: [] },
            "Cuir_Dragon_Casque": { label: "Cuir de dragon avec Casque", dur: 6, res: 1, malus: ["perception", "aptitude_feline"] },
            "Cotte_Maille_Elfique": { label: "Cotte de mailles elfique sans Casque", dur: 8, res: 2, malus: ["magie"] },
            "Cotte_Maille_Elfique_Casque": { label: "Cotte de mailles elfique avec Casque", dur: 8, res: 2, malus: ["magie", "perception", "aptitude_feline"] },
            "Cotte_Maille_Elfique_Draconique": { label: "Cotte de mailles elf. draco. sans Casque", dur: 8, res: 2, malus: [] },
            "Cotte_Maille_Elfique_Draconique_Casque": { label: "Cotte de mailles elf. draco. avec Casque", dur: 8, res: 2, malus: ["perception", "aptitude_feline"] },
            "Gambison_Nain": { label: "Gambison nain sans Casque", dur: 20, res: 2, malus: ["magie"] },
            "Gambison_Nain_Casque": { label: "Gambison nain avec Casque", dur: 20, res: 2, malus: ["magie", "perception", "aptitude_feline"] },
            "Gambison_Nain_Draconique": { label: "Gambison nain draco. sans Casque", dur: 20, res: 2, malus: [] },
            "Gambison_Nain_Draconique_Casque": { label: "Gambison nain draco. avec Casque", dur: 20, res: 2, malus: ["perception", "aptitude_feline"] },
            "Plaques_Naine": { label: "Plaques naines sans Casque", dur: 22, res: 3, malus: ["magie", "aptitude_feline", "athletisme"] },
            "Plaques_Naine_Casque": { label: "Plaques naines avec Casque", dur: 22, res: 3, malus: ["magie", "aptitude_feline", "athletisme", "perception", "aptitude_feline"] },
            "Harnois_Draconique": { label: "Harnois draco. sans Casque", dur: 10, res: 3, malus: ["mecanique", "fourberie", "aptitude_feline", "athletisme", "perception"] },
            "Harnois_Draconique_Casque": { label: "Harnois draco. avec Casque", dur: 10, res: 3, malus: ["mecanique", "fourberie", "aptitude_feline", "athletisme", "perception", "perception", "aptitude_feline"] },
            "Harnois_Elfique": { label: "Harnois elfique sans Casque", dur: 10, res: 3, malus: ["magie", "aptitude_feline", "athletisme", "perception"] },
            "Harnois_Elfique_Casque": { label: "Harnois elfique avec Casque", dur: 10, res: 3, malus: ["magie", "aptitude_feline", "athletisme", "perception", "perception", "aptitude_feline"] },
            "Harnois_Nain": { label: "Harnois nain sans Casque", dur: 24, res: 4, malus: ["magie", "mecanique", "fourberie", "aptitude_feline", "athletisme", "perception"] },
            "Harnois_Nain_Casque": { label: "Harnois nain avec Casque", dur: 24, res: 4, malus: ["magie", "mecanique", "fourberie", "aptitude_feline", "athletisme", "perception", "perception", "aptitude_feline"] },
            "Harnois_Elfique_Draconique": { label: "Harnois elf. draco. sans Casque", dur: 10, res: 3, malus: ["aptitude_feline", "athletisme", "perception"] },
            "Harnois_Elfique_Draconique_Casque": { label: "Harnois elf. draco. avec Casque", dur: 10, res: 3, malus: ["aptitude_feline", "athletisme", "perception", "perception", "aptitude_feline"] },
            "Harnois_Nain_Draconique": { label: "Harnois nain draco. sans Casque", dur: 24, res: 4, malus: ["mecanique", "fourberie", "aptitude_feline", "athletisme", "perception"] },
            "Harnois_Nain_Draconique_Casque": { label: "Harnois nain draco. avec Casque", dur: 24, res: 4, malus: ["mecanique", "fourberie", "aptitude_feline", "athletisme", "perception", "perception", "aptitude_feline"] },
            "Harnois_Nain_Elfique_Draconique": { label: "Harnois nain, elf., draco. sans Casque", dur: 24, res: 4, malus: ["aptitude_feline", "athletisme", "perception"] },
            "Harnois_Nain_Elfique_Draconique_Casque": { label: "Harnois nain, elf., draco. avec Casque", dur: 24, res: 4, malus: ["aptitude_feline", "athletisme", "perception", "perception", "aptitude_feline"] }
        },
        TALENTS: [
            { id: 'athletisme', label: 'Athlétisme' },
            { id: 'aptitude_feline', label: 'Aptitude Féline' },
            { id: 'mecanique', label: 'Mécanique' },
            { id: 'fourberie', label: 'Fourberie' },
            { id: 'perception', label: 'Perception' },
            { id: 'survie', label: 'Survie' },
            { id: 'savoir_acad', label: 'Savoir Académique' }
        ],
        RACE_LABELS: {
            "HUMAIN": "Humain",
            "ELFE": "Elfe",
            "NAIN": "Nain",
            "ORQUE": "Orque",
            "PAGURE": "Pagure",
            "OGRE_MAGE": "Ogre-Mage",
            "DRAGON": "Dragon Noble"
        }
    };

    function getWeaponInfo(weaponName) {
        if (["Grimoire", "Chapelet", "Bâton", "Grimoire de l'Érudit"].includes(weaponName)) {
            return { cat: "Focalisateur", init: "6", magie: 0 };
        }
        if (weaponName === "Griffes ou Morsure") return { cat: "Dragon", init: "4", magie: 0 };
        if (weaponName === "Souffle") return { cat: "Dragon", init: "2/8", magie: 0 };
        for (const [cat, group] of Object.entries(FICHE_DATA.WEAPONS)) {
            if (group.items.includes(weaponName)) {
                return { cat, init: group.stats.init, magie: group.stats.magie };
            }
        }
        return { cat: "Courte", init: "-", magie: 0 };
    }

    function personnageToMarkdown(profile) {
        const d = profile.content || {};
        const nom = (d['char-name'] || profile.name || 'Sans Nom').trim();
        const raceCode = d['race-select'] || 'HUMAIN';
        const genre = d['gender-select'] || 'MASCULIN';
        const pa = d['val-pa'] || '0';
        const blood = d['magical-blood-select'] || '';
        const shape = d['shape-select'] || '';
        const yeux = (d['identity-eyes'] || '').trim() || '—';
        const cheveux = (d['identity-hair'] || '').trim() || '—';

        const isOgreMage = blood === "Sang d'Ogre Mage" || raceCode === "OGRE_MAGE";
        const isDragon = blood === "Dragon";
        const isPagure = raceCode === "PAGURE";
        const isDragonTrueForm = isDragon && (shape === "DRAGON" || !shape);
        const isPagureSansExo = isPagure && shape === "SANS_EXOSQUELETTE";

        // Normalisation des armes (y compris anciens noms)
        const weaponLegacy = {
            "Épée Lunaire": "Épée Lun.",
            "Hache Lunaire": "Hache Lun.",
            "Hache Lunaire (2 mains)": "Hache Lun. (2 mains)",
            "Lance Diamantine (1 main)": "Lance Diam. (1 main)",
            "Lance Diamantine (Longue)": "Lance Diam. (Longue)",
            "Épée à deux mains lunaire": "Épée à deux mains lun."
        };
        const normWeapon = (val, fallback) => {
            const v = val || fallback;
            return weaponLegacy[v] || v;
        };

        let w1 = normWeapon(d['weapon-select-1'], 'Main Libre');
        let o1 = normWeapon(d['offhand-select-1'], 'Main Libre');
        let w2 = normWeapon(d['weapon-select-2'], 'Main Libre');
        let o2 = normWeapon(d['offhand-select-2'], 'Main Libre');

        if (isDragonTrueForm) {
            w1 = "Griffes ou Morsure"; o1 = "Occupée";
            w2 = "Souffle"; o2 = "Occupée";
        } else if (isPagureSansExo) {
            w1 = "Tentacules";
            w2 = "Tentacules";
        }

        const equipped = [w1, o1, w2, o2];

        const evalWeaponSet = (wp, off) => {
            const info = getWeaponInfo(wp);
            const isRightFree = wp === "Main Libre";
            const isLeftFree = off && (off.includes("Libre") || off.includes("Occupée"));
            const hasFreeHand = isRightFree || isLeftFree || isPagureSansExo;

            const isRightCat = !["Main Libre", "Torche"].includes(wp);
            const isLeftCat = off && !["Main Libre", "Main Libre (Incantation)", "Bouclier", "Torche", "Occupée", "Occupée ou Libre"].includes(off);
            const hasCatalyst = isRightCat || isLeftCat || isOgreMage || isDragon || isPagureSansExo;
            const canCast = hasFreeHand && hasCatalyst;

            let initTxt = info.init;
            if (canCast) {
                const wpInit = (wp === "Bâton") ? "5 (1m) / 4 (2m)" : info.init;
                initTxt = `Arme ${wpInit} / Sort 2 (lib) 8 (eng)`;
            } else if (info.init.includes('/')) {
                const [v1, v2] = info.init.split('/');
                initTxt = `${v1} (lib) / ${v2} (eng)`;
            }

            let magieTxt = "imp.";
            if (hasFreeHand && hasCatalyst) {
                const val = (info.cat === "Focalisateur" || isOgreMage || isDragon || isPagureSansExo) ? 0 : info.magie;
                magieTxt = val === 0 ? "0" : val.toString();
            }

            const effets = [FICHE_DATA.MAGIC_EFFECTS[wp], FICHE_DATA.MAGIC_EFFECTS[off]].filter(Boolean);
            return { wp, off, initTxt, magieTxt, effets };
        };

        const set1 = evalWeaponSet(w1, o1);
        const set2 = evalWeaponSet(w2, o2);

        // Normalisation de l'armure
        const armorLegacy = {
            "Légère": "Cuir", "Légère_Heaume": "Cuir_Casque",
            "Moyenne": "Cotte_Maille", "Moyenne_Heaume": "Cotte_Maille_Casque",
            "Plaques": "Brigandine", "Plaques_Heaume": "Brigandine_Casque",
            "Lourde": "Harnois", "Lourde_Heaume": "Harnois_Casque",
            "Carapace_Pagure": "Carapace_Pagure_2"
        };
        let armorKey = d['armor-select'] || 'Aucune';
        if (armorLegacy[armorKey]) armorKey = armorLegacy[armorKey];
        if (isDragonTrueForm) armorKey = "Naturelle_Cuir_Ecailles";
        else if (isPagureSansExo) armorKey = "Aucune";

        const armorData = FICHE_DATA.ARMORS[armorKey] || FICHE_DATA.ARMORS["Aucune"];
        const baseRes = armorData.res;
        const headRes = (armorKey.includes("_Heaume") || armorKey.includes("_Casque") || armorKey === "Naturelle_Cuir_Ecailles") ? baseRes : 0;
        const malusMagieArmure = armorData.malus.includes("magie") ? "-1" : "+0";

        // Caractéristiques d'attaque et de défense
        const attDirect = d['__clean_input_0'] || '0';
        const attCircu = d['__clean_input_1'] || '0';
        const attSaisie = d['stat-att-saisie'] || '0';
        const attTete = d['__clean_input_2'] || '0';
        const attTronc = d['stat-att-tronc'] || '0';
        const attMembres = d['__clean_input_3'] || '0';

        const defDirect = d['__clean_input_4'] || '0';
        const defCircu = d['__clean_input_5'] || '0';
        const defSaisie = d['__clean_input_6'] || '0';

        const resNatTete = d['res-nat-tete'] || '0';
        const resNatTronc = d['res-nat-tronc'] || '0';
        const resNatMembres = d['res-nat-membres'] || '0';

        // Libellés d'identité
        const raceLabel = FICHE_DATA.RACE_LABELS[raceCode] || raceCode;
        const genreLabel = genre.charAt(0) + genre.slice(1).toLowerCase();
        const labelPoils = isDragonTrueForm ? "Écailles et aura" : (isPagure ? "Tentacules" : "Cheveux");

        let md = `# ${nom}\n\n`;
        md += `## Identité\n\n`;
        md += `- **Espèce :** ${raceLabel}\n`;
        md += `- **Genre :** ${genreLabel}\n`;
        md += `- **PA :** ${pa}\n`;
        if (blood) md += `- **Particularité :** ${blood}\n`;
        if (isDragon && shape) {
            const shapeLabel = FICHE_DATA.RACE_LABELS[shape] || shape;
            md += `- **Forme actuelle :** ${shapeLabel}\n`;
        } else if (isPagure && shape) {
            md += `- **Forme actuelle :** ${shape === "SANS_EXOSQUELETTE" ? "Sans exosquelette" : "Exosquelette"}\n`;
        }
        md += `- **Couleur des yeux :** ${yeux}\n`;
        md += `- **${labelPoils} :** ${cheveux}\n\n`;

        md += `## Combat\n\n`;
        md += `| Attaque (Type) | Score | Attaque (Cible) | Score | Défense | Score | Résistance | Nat. | Arm. |\n`;
        md += `| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n`;
        md += `| Direct | ${attDirect} | Tête | ${attTete} | vs Direct | ${defDirect} | Tête | ${resNatTete} | +${headRes} |\n`;
        md += `| Circulaire | ${attCircu} | Tronc | ${attTronc} | vs Circulaire | ${defCircu} | Tronc | ${resNatTronc} | +${baseRes} |\n`;
        md += `| Saisie | ${attSaisie} | Membres | ${attMembres} | vs Saisie | ${defSaisie} | Membres | ${resNatMembres} | +${baseRes} |\n\n`;

        md += `## Équipement\n\n`;
        md += `### Armes\n\n`;
        md += `| Configuration | Main Droite | Main Gauche | Initiative | Malus Magie | Effets |\n`;
        md += `| --- | --- | --- | --- | --- | --- |\n`;
        md += `| Configuration 1 | ${set1.wp} | ${set1.off} | ${set1.initTxt} | ${set1.magieTxt} | ${set1.effets.join(', ') || '—'} |\n`;
        md += `| Configuration 2 | ${set2.wp} | ${set2.off} | ${set2.initTxt} | ${set2.magieTxt} | ${set2.effets.join(', ') || '—'} |\n\n`;

        md += `### Armure\n\n`;
        md += `- **Type d'armure :** ${armorData.label}\n`;
        md += `- **Durabilité :** ${armorData.dur}/${armorData.dur}\n`;
        md += `- **Malus Magie :** ${malusMagieArmure}\n\n`;

        const hideArmorCols = (armorKey === "Aucune" || armorKey === "Naturelle_Cuir_Ecailles");

        md += `## Talents\n\n`;
        if (hideArmorCols) {
            md += `| Talent | Base | Bonus ou malus | Total |\n`;
            md += `| --- | --- | --- | --- |\n`;
        } else {
            md += `| Talent | Base | Bonus ou malus | Total sans armure | Armure | Total avec armure |\n`;
            md += `| --- | --- | --- | --- | --- | --- |\n`;
        }

        const savedTalents = d.__state_talents || {};
        FICHE_DATA.TALENTS.forEach(t => {
            const isChecked = !!savedTalents[t.id];
            const baseScore = isChecked ? 1 : 0;
            const armorMalus = -(armorData.malus.filter(m => m === t.id).length);
            const magicBonus = (t.id === 'savoir_acad' && equipped.includes("Grimoire de l'Érudit")) ? 1 : 0;
            const baseBonusInt = parseInt(savedTalents[t.id + "_bonus"]) || 0;
            const isDragonTalent = isDragon && (t.id === 'athletisme' || t.id === 'perception');
            const isPagureBonus = isPagureSansExo && (t.id === 'aptitude_feline');
            const isPagureMalus = isPagureSansExo && (t.id === 'mecanique' || t.id === 'fourberie');

            const totalBonusInt = baseBonusInt + magicBonus + (isDragonTalent ? 1 : 0) + (isPagureBonus ? 1 : 0) - (isPagureMalus ? 1 : 0);
            const bonusDisplay = totalBonusInt === 0 ? "0" : (totalBonusInt > 0 ? `+${totalBonusInt}` : `${totalBonusInt}`);
            const totalSansArmure = baseScore + totalBonusInt;
            const totalAvecArmure = totalSansArmure + armorMalus;
            const armorDisplay = armorMalus === 0 ? "0" : `${armorMalus}`;
            const coche = isChecked ? "[x]" : "[ ]";

            if (hideArmorCols) {
                md += `| ${coche} ${t.label} | ${baseScore} | ${bonusDisplay} | ${totalSansArmure} |\n`;
            } else {
                md += `| ${coche} ${t.label} | ${baseScore} | ${bonusDisplay} | ${totalSansArmure} | ${armorDisplay} | ${totalAvecArmure} |\n`;
            }
        });

        const notesMain = (d['__area_0'] || '').trim();
        const notesExtra = (d['notes-extra'] || '').trim();
        const hasExtraPage = d['notes-page-enabled'] === '1' || d['notes-page-enabled'] === true || d['notes-page-enabled'] === 'true';

        if (notesMain || (hasExtraPage && notesExtra)) {
            md += `\n## Notes\n\n`;
            if (notesMain) md += `${notesMain}\n`;
            if (hasExtraPage && notesExtra) {
                if (notesMain) md += `\n### Notes supplémentaires\n\n`;
                md += `${notesExtra}\n`;
            }
        }

        return md.trim();
    }

    // 1 ter. Construit la liste complète (documents + modules .1 / .2)
    function listerTousLesDocuments() {
        const liste = (typeof documents !== 'undefined') ? documents : (window.documents || []);
        const resultat = [];

        liste.forEach(doc => {
            if (doc.isTempModule) return;
            resultat.push(doc);

            if (doc.hasModules && Array.isArray(doc.modules)) {
                doc.modules.forEach(mod => {
                    // Évite de dupliquer le livret de base déjà présent dans `documents` et exclut la vue combinée
                    if (mod.id === doc.id || mod.id === 'livret5-all') return;
                    const matchNum = mod.file.match(/Livret(\d+\.\d+)/i);
                    const numero = matchNum ? matchNum[1] : mod.id;
                    resultat.push({
                        id: mod.id,
                        file: mod.file,
                        icon: doc.icon,
                        title: `Livret ${numero}`,
                        subtitle: `${doc.subtitle} — ${mod.label}`
                    });
                });
            }
        });

        return resultat;
    }

    // 2. Récupération du contenu de chaque document du site
    async function recupererContenuDocument(doc) {
        // Cas A : L'Atlas (généré par les scripts en mémoire)
        if (doc.id === 'lore_atlas' && window.TRAME_Atlas) {
            return window.TRAME_Atlas.renderView();
        }

        // Cas B : Les Personnages (généré par le script en mémoire)
        if (doc.id === 'lore_personnages' && window.TRAME_Personnages) {
            return window.TRAME_Personnages.renderView('region');
        }

        // Cas C : Le Bestiaire (HTML introductif + data JS)
        if (doc.id === 'livret5' && window.TRAME_Bestiaire) {
            const res = await fetch(doc.file);
            const raw = await res.text();
            return raw.replace(
                '<div id="bestiaire-dynamic-container">',
                '<div id="bestiaire-dynamic-container">' + window.TRAME_Bestiaire.renderView('type')
            );
        }

        // Cas C bis : Le Bestiaire Technomagie & Mutations (HTML introductif + data JS)
        if (doc.id === 'livret5-1-mod' && window.TRAME_Bestiaire_TM) {
            const res = await fetch(doc.file);
            const raw = await res.text();
            return raw.replace(
                '<div id="bestiaire-tm-dynamic-container">',
                '<div id="bestiaire-tm-dynamic-container">' + window.TRAME_Bestiaire_TM.renderView('type')
            );
        }

        // Cas C ter : Le Bestiaire de l'Archipel (HTML introductif + data JS)
        if (doc.id === 'livret5-2-mod' && window.TRAME_Bestiaire_Archipel) {
            const res = await fetch(doc.file);
            const raw = await res.text();
            return raw.replace(
                '<div id="bestiaire-archipel-dynamic-container">',
                '<div id="bestiaire-archipel-dynamic-container">' + window.TRAME_Bestiaire_Archipel.renderView('type')
            );
        }

        // Cas D : Fichier Markdown direct (.md)
        if (doc.file.endsWith('.md')) {
            const res = await fetch(doc.file);
            return await res.text();
        }

        // Cas E : Fichier HTML standard (Livrets 1 à 4, Introduction, Annexe 5)
        if (doc.file.endsWith('.html') || doc.file.endsWith('.htm')) {
            const res = await fetch(doc.file);
            return await res.text();
        }

        return '';
    }

    // 3. Téléchargement d'un fichier Markdown
    function telechargerMarkdown(nomFichier, contenu) {
        const blob = new Blob([contenu], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = nomFichier;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    // Définition des catégories de documents pour la modale
    function classerDocumentsExport(docsExportables) {
        const idsBase = ['intro', 'livret1', 'livret2', 'livret3', 'livret4', 'livret5'];
        const idsModule1 = ['livret1-1-mod', 'livret2-1-mod', 'livret3-1-mod', 'livret5-1-mod'];
        const idsModule2 = ['livret1-2', 'livret2-2', 'livret3-2', 'livret5-2-mod'];
        const idsMj = ['lore_mj_style', 'lore_mj_pnj', 'lore_mj1', 'lore_mj2', 'lore_mj3', 'lore_mj4', 'lore_mj5', 'lore_mj6', 'lore_mj7'];

        const categories = [
            { id: 'base', label: 'Livrets de base (0 à 5)', items: [], defaultChecked: false },
            { id: 'mod1', label: 'Module 1 — Technomagie & Mutations', items: [], defaultChecked: false },
            { id: 'mod2', label: 'Module 2 — Gravité & Milieux Extrêmes', items: [], defaultChecked: false },
            { id: 'mj', label: 'Livrets MJ & IA', items: [], defaultChecked: false },
            { id: 'lore_base', label: 'Lore', items: [], defaultChecked: false }
        ];

        docsExportables.forEach(doc => {
            if (idsBase.includes(doc.id)) {
                categories[0].items.push(doc);
            } else if (idsModule1.includes(doc.id)) {
                categories[1].items.push(doc);
            } else if (idsModule2.includes(doc.id)) {
                categories[2].items.push(doc);
            } else if (doc.isMj || doc.group === 'mj' || idsMj.includes(doc.id)) {
                categories[3].items.push(doc);
            } else {
                categories[4].items.push(doc);
            }
        });

        // Ne retourner que les catégories non vides (ex: si Lore ou MJ est verrouillé)
        return categories.filter(c => c.items.length > 0);
    }

    // 4. Modale de sélection
    function ouvrirModale() {
        const liste = listerTousLesDocuments();

        // Vérification des mots de passe Lore et MJ (en mémoire ou dans sessionStorage)
        const estLoreDeverrouille = (typeof loreUnlocked !== 'undefined' && loreUnlocked) || 
                                     (sessionStorage.getItem('lore_unlocked') === 'true');
        const estMjDeverrouille = (typeof mjUnlocked !== 'undefined' && mjUnlocked) || 
                                   (sessionStorage.getItem('mj_unlocked') === 'true');

        // Filtrage : pas de fiche interactive, pas de contact, et pas de Lore/MJ si verrouillé
        const docsExportables = liste.filter(d => {
            if (d.id === 'fiche' || d.id === 'contact') return false;
            if (d.isLore && !estLoreDeverrouille) return false;
            if (d.isMj && !estMjDeverrouille) return false;
            return true;
        });

        const categories = classerDocumentsExport(docsExportables);

        let modale = document.getElementById('exportMarkdownModal');
        if (!modale) {
            modale = document.createElement('div');
            modale.id = 'exportMarkdownModal';
            modale.style.cssText = 'display:flex; position:fixed; inset:0; z-index:10006; background:rgba(12,10,8,0.8); align-items:center; justify-content:center;';
            document.body.appendChild(modale);
        }

        let html = `
            <div style="background:#e3d5b8; background-image:url('parchment.png'); border:3px solid #1c1917; border-radius:6px; width:480px; max-width:92vw; padding:20px; box-shadow:0 15px 40px rgba(0,0,0,0.7); color:#1c1917; font-family:'Cormorant Garamond',serif;">
                <h3 style="font-family:'Cinzel',serif; font-size:1.3rem; border-bottom:2px solid #7c2d12; padding-bottom:8px; margin-top:0; margin-bottom:12px; text-align:center;">Exporter en Markdown</h3>
                
                <div style="margin-bottom:10px; border-bottom:1px dashed rgba(0,0,0,0.2); padding-bottom:6px;">
                    <label style="cursor:pointer; font-weight:bold; color:#7c2d12; font-family:'Cinzel',serif; font-size:0.85rem; display:flex; align-items:center; gap:8px;">
                        <input type="checkbox" id="exportMasterCb" onchange="TRAME_Exporteur.cocherTout(this.checked)" style="width:16px; height:16px; cursor:pointer;">
                        Sélectionner tous les documents
                    </label>
                </div>

                <div id="exportDocsList" style="max-height:48vh; overflow-y:auto; margin-bottom:15px; padding-right:5px; font-size:1.05rem;">
        `;

        categories.forEach((cat, idx) => {
            const topBorder = idx === 0 ? '' : 'margin-top:12px; border-top:2px solid #7c2d12; padding-top:8px;';
            html += `
                <div style="${topBorder} margin-bottom:6px; border-bottom:1px dashed rgba(0,0,0,0.2); padding-bottom:4px;">
                    <label style="cursor:pointer; font-weight:bold; color:#7c2d12; font-family:'Cinzel',serif; font-size:0.85rem; display:flex; align-items:center; gap:8px;">
                        <input type="checkbox" class="export-cat-master-cb" data-cat="${cat.id}" ${cat.defaultChecked ? 'checked' : ''} onchange="TRAME_Exporteur.cocherCategorie('${cat.id}', this.checked)" style="width:16px; height:16px; cursor:pointer;">
                        ${cat.label} (${cat.items.length})
                    </label>
                </div>
            `;
            cat.items.forEach(doc => {
                let titreAffiche = doc.title;
                if (doc.group === 'chrono') {
                    titreAffiche = `Annexe ${doc.title}`;
                } else if (doc.group === 'mj' && doc.title.startsWith('6.')) {
                    titreAffiche = `Livret ${doc.title}`;
                }
                html += `
                    <div style="margin-bottom:4px; padding-left:6px;">
                        <label style="cursor:pointer; display:flex; align-items:center; gap:8px;">
                            <input type="checkbox" class="export-doc-cb" data-cat="${cat.id}" value="${doc.id}" ${cat.defaultChecked ? 'checked' : ''} style="width:16px; height:16px; cursor:pointer;">
                            <span>${titreAffiche}</span> <span style="opacity:0.6; font-size:0.85rem;">(${doc.subtitle})</span>
                        </label>
                    </div>
                `;
            });
        });

        const profils = (typeof TRAME_Registre !== 'undefined') ? TRAME_Registre.getAllProfiles() : [];
        if (profils.length > 0) {
            html += `
                <div style="margin-top:12px; margin-bottom:8px; border-top:2px solid #7c2d12; border-bottom:1px dashed rgba(0,0,0,0.2); padding:8px 0 6px 0;">
                    <label style="cursor:pointer; font-weight:bold; color:#7c2d12; font-family:'Cinzel',serif; font-size:0.85rem; display:flex; align-items:center; gap:8px;">
                        <input type="checkbox" id="exportPersosMasterCb" onchange="TRAME_Exporteur.cocherTousPersos(this.checked)" style="width:16px; height:16px; cursor:pointer;">
                        Fiches de Personnages (${profils.length})
                    </label>
                </div>
            `;
            profils.forEach(p => {
                const nomPerso = (p.content && p.content['char-name']) || p.name || 'Sans Nom';
                html += `
                    <div style="margin-bottom:4px; padding-left:6px;">
                        <label style="cursor:pointer; display:flex; align-items:center; gap:8px;">
                            <input type="checkbox" class="export-perso-cb" value="${p.id}" style="width:16px; height:16px; cursor:pointer;">
                            <span>📝 ${nomPerso}</span>
                        </label>
                    </div>
                `;
            });
        }

        html += `
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; border-top:1px solid rgba(0,0,0,0.2); padding-top:12px;">
                    <button type="button" onclick="TRAME_Exporteur.fermerModale()" style="background:rgba(28,25,23,0.1); border:1px solid #1c1917; padding:6px 12px; border-radius:4px; cursor:pointer; font-family:'Cinzel',serif; font-weight:bold;">Annuler</button>
                    <div style="display:flex; gap:6px;">
                        <button type="button" onclick="TRAME_Exporteur.executerExport('zip')" style="background:rgba(124,45,18,0.15); color:#7c2d12; border:1px solid #7c2d12; padding:6px 12px; border-radius:4px; cursor:pointer; font-family:'Cinzel',serif; font-weight:bold;">Archive ZIP</button>
                        <button type="button" onclick="TRAME_Exporteur.executerExport('unique')" style="background:#7c2d12; color:#f4ecd8; border:1px solid #1c1917; padding:6px 14px; border-radius:4px; cursor:pointer; font-family:'Cinzel',serif; font-weight:bold;">Fichier unique</button>
                    </div>
                </div>
            </div>
        `;

        modale.innerHTML = html;
        modale.style.display = 'flex';
    }

    function fermerModale() {
        const m = document.getElementById('exportMarkdownModal');
        if (m) m.style.display = 'none';
    }

    function cocherTout(etat) {
        document.querySelectorAll('.export-doc-cb').forEach(cb => cb.checked = etat);
        document.querySelectorAll('.export-cat-master-cb').forEach(cb => cb.checked = etat);
    }

    function cocherCategorie(catId, etat) {
        document.querySelectorAll(`.export-doc-cb[data-cat="${catId}"]`).forEach(cb => cb.checked = etat);
    }

    function cocherTousPersos(etat) {
        document.querySelectorAll('.export-perso-cb').forEach(cb => cb.checked = etat);
    }
    
    // 5. Exécution de l'exportation
    async function executerExport(mode) {
        const cochesDocs = Array.from(document.querySelectorAll('.export-doc-cb:checked')).map(cb => cb.value);
        const cochesPersos = Array.from(document.querySelectorAll('.export-perso-cb:checked')).map(cb => cb.value);

        if (cochesDocs.length === 0 && cochesPersos.length === 0) {
            alert('Veuillez cocher au moins un document ou un personnage.');
            return;
        }

        fermerModale();
        const liste = listerTousLesDocuments();
        const selectionDocs = liste.filter(d => cochesDocs.includes(d.id));
        const tousProfils = (typeof TRAME_Registre !== 'undefined') ? TRAME_Registre.getAllProfiles() : [];
        const selectionPersos = tousProfils.filter(p => cochesPersos.includes(p.id));

        if (mode === 'unique') {
            let texteGlobal = '# Sommaire de la Compilation\n\n';
            let idx = 1;

            if (selectionDocs.length > 0) {
                texteGlobal += '**Documents inclus dans ce fichier :**\n';
                selectionDocs.forEach(doc => {
                    texteGlobal += `${idx++}. ${doc.title} — ${doc.subtitle}\n`;
                });
                texteGlobal += '\n';
            }

            if (selectionPersos.length > 0) {
                texteGlobal += '**Fiches de personnages incluses :**\n';
                selectionPersos.forEach(p => {
                    const nom = (p.content && p.content['char-name']) || p.name || 'Sans Nom';
                    texteGlobal += `${idx++}. Fiche de personnage : ${nom}\n`;
                });
                texteGlobal += '\n';
            }

            texteGlobal += '---\n\n';

            const chapitres = [];
            for (const doc of selectionDocs) {
                const brut = await recupererContenuDocument(doc);
                const mdTxt = doc.file.endsWith('.md') ? brut.trim() : htmlToMarkdown(brut);
                if (mdTxt) {
                    const entete = mdTxt.startsWith('# ') ? '' : `# ${doc.title}\n\n`;
                    chapitres.push(entete + mdTxt);
                }
            }

            for (const perso of selectionPersos) {
                chapitres.push(personnageToMarkdown(perso));
            }

            texteGlobal += chapitres.join('\n\n---\n\n');
            const nomSortie = (selectionDocs.length === 0 && selectionPersos.length === 1)
                ? `TRAME_Heros_${((selectionPersos[0].content && selectionPersos[0].content['char-name']) || selectionPersos[0].name || 'Sans_Nom').replace(/[^\wÀ-ÿ0-9-_]/g, '_')}.md`
                : 'Compilation_TRAME.md';
            telechargerMarkdown(nomSortie, texteGlobal);

        } else if (mode === 'zip' && typeof JSZip !== 'undefined') {
            const zip = new JSZip();

            for (const doc of selectionDocs) {
                const brut = await recupererContenuDocument(doc);
                const mdTxt = doc.file.endsWith('.md') ? brut.trim() : htmlToMarkdown(brut);
                const nomFichier = `${doc.title.replace(/[^\wÀ-ÿ0-9-_]/g, '_')}.md`;
                zip.file(nomFichier, mdTxt);
            }

            const nomsUtilises = {};
            for (const perso of selectionPersos) {
                let baseNom = ((perso.content && perso.content['char-name']) || perso.name || 'Sans_Nom')
                    .trim()
                    .replace(/[^\wÀ-ÿ0-9-_]/g, '_');
                if (nomsUtilises[baseNom]) {
                    nomsUtilises[baseNom]++;
                    baseNom = `${baseNom}_(${nomsUtilises[baseNom]})`;
                } else {
                    nomsUtilises[baseNom] = 1;
                }
                const chemin = selectionDocs.length > 0 ? `Personnages/TRAME_Heros_${baseNom}.md` : `TRAME_Heros_${baseNom}.md`;
                zip.file(chemin, personnageToMarkdown(perso));
            }

            const blob = await zip.generateAsync({ type: 'blob' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'Documents_TRAME_Markdown.zip';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }
    }

    return {
        ouvrir: ouvrirModale,
        fermerModale: fermerModale,
        cocherTout: cocherTout,
        cocherCategorie: cocherCategorie,
        cocherTousPersos: cocherTousPersos,
        executerExport: executerExport
    };

})();
