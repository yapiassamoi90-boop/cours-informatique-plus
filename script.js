/* ==========================================================================
   BANQUE DE DONNÉES COMPLÈTE (Triée par Niveaux : Débutant, Intermédiaire, Avancé)
   ========================================================================== */
const banqueQuestions = [
    // ----------------------------------------------------------------------
    // NIVEAU 1 : DÉBUTANT (Bac+1)
    // ----------------------------------------------------------------------
    {
        id: 1,
        niveau: "Débutant",
        matiere: "Logique Algorithmique",
        cours: "Une variable est un espace nommé dans la mémoire de l'ordinateur. Elle permet de stocker une donnée (un nombre, un texte) pour la réutiliser plus tard. En programmation, on dit qu'on 'affecte' une valeur à une variable.",
        coursSimplifie: "Imagine une boîte de chaussures. Tu colles une étiquette 'Age' dessus. Si tu mets le nombre 20 dedans, la boîte s'appelle 'Age' et contient 20. On peut changer ce qu'il y a dedans à tout moment !",
        question: "Comment appelle-t-on un espace de stockage nommé en mémoire ?",
        options: ["Une fonction", "Une variable", "Une condition"],
        reponseCorrecte: 1,
        faq: [{ cles: ["pourquoi", "nom", "etiquette"], reponse: "On lui donne un nom pour que l'ordinateur sache exactement quel tiroir ouvrir quand tu lui demandes de faire un calcul !" }]
    },
    {
        id: 2,
        niveau: "Débutant",
        matiere: "Bases de Données (Merise)",
        cours: "Le MCD (Modèle Conceptuel des Données) permet de représenter graphiquement la structure des informations d'un système sans contrainte technique. Il est composé d'Entités (les objets à stocker, ex: Client), d'Attributs (les propriétés, ex: Nom) et d'Associations dotées de Cardinalités (ex: 1,1 ou 0,n).",
        coursSimplifie: "Imagine que tu dessines le plan d'une maison. Les Entités sont les pièces (Cuisine, Salon) et les Associations sont les portes qui les relient. Les cardinalités disent combien de portes tu as le droit de mettre : par exemple, un client a droit à 0 ou plusieurs factures (0,n).",
        question: "Dans un MCD Merise, que représentent les valeurs comme (1,1) ou (0,n) placées sur les liens ?",
        options: ["Les clés primaires", "Les cardinalités", "Les requêtes SQL"],
        reponseCorrecte: 1,
        faq: [{ cles: ["cardinalite", "1,1", "0,n"], reponse: "Les cardinalités définissent le nombre minimum et maximum de fois qu'une entité peut participer à une association." }]
    },

    // ----------------------------------------------------------------------
    // NIVEAU 2 : INTERMÉDIAIRE (Bac+2)
    // ----------------------------------------------------------------------
    {
        id: 3,
        niveau: "Intermédiaire",
        matiere: "Algorithmique",
        cours: "Un tableau (Array) stocke des éléments de façon contiguë (côte à côte) en mémoire. Cela permet un accès instantané O(1) car l'ordinateur peut calculer l'adresse de n'importe quel index directement.",
        coursSimplifie: "C'est comme une rangée de casiers numérotés. Puisqu'ils sont collés, si tu connais l'emplacement du premier, tu connais l'emplacement de tous les autres sans chercher.",
        question: "Quelle est la principale caractéristique d'un tableau en mémoire ?",
        options: ["Stockage dispersé", "Stockage contigu", "Taille infinie"],
        reponseCorrecte: 1,
        faq: [{ cles: ["zero", "0"], reponse: "On commence à 0 parce que l'index représente la distance (le décalage) depuis le début. Le premier élément est à une distance de 0." }]
    },
    {
        id: 4,
        niveau: "Intermédiaire",
        matiere: "Bases de Données (Merise)",
        cours: "Le MLD (Modèle Logique des Données) est la traduction du MCD en structures de tables relationnelles. Lors de ce passage, les entités deviennent des tables, les identifiants deviennent des clés primaires, et les relations de type (1,n) se traduisent par la migration d'une clé étrangère.",
        coursSimplifie: "Le MCD était ton plan de maison, le MLD c'est la liste des briques et des vis nécessaires. Pour lier deux tables, on prend l'identifiant de l'une (clé primaire) et on le copie dans l'autre table (clé étrangère) pour faire le pont.",
        question: "Lors du passage du MCD au MLD, comment lie-t-on une table 'Commande' à une table 'Client' (relation 1 à n) ?",
        options: ["En créant une clé étrangère 'id_client' dans la table Commande", "En fusionnant les deux tables", "En supprimant la table Client"],
        reponseCorrecte: 0,
        faq: [{ cles: ["etrangere", "primaire", "cle"], reponse: "Une clé étrangère est simplement une colonne dans une table qui fait référence à la clé primaire d'une autre table pour créer un lien." }]
    },
    {
        id: 5,
        niveau: "Intermédiaire",
        matiere: "Bases de Données (SQL)",
        cours: "En SQL, la commande WHERE filtre les lignes brutes de la table avant tout regroupement. Si vous souhaitez filtrer les résultats agrégés d'une fonction (comme un COUNT, un SUM ou après un GROUP BY), vous devez obligatoirement utiliser la clause HAVING.",
        coursSimplifie: "Imagine que tu tries des élèves. 'WHERE', c'est éliminer les élèves de moins de 15 ans AVANT de faire des groupes de classes. 'HAVING', c'est regarder les classes une fois formées et dire : 'Je ne garde que les classes qui ont plus de 20 élèves'.",
        question: "En SQL, quelle clause utilise-t-on pour filtrer les résultats d'un GROUP BY ?",
        options: ["WHERE", "HAVING", "ORDER BY"],
        reponseCorrecte: 1,
        faq: [{ cles: ["where", "difference", "having"], reponse: "Retiens cette règle simple : WHERE agit sur les lignes individuelles au tout début. HAVING agit sur les groupes créés à la fin." }]
    },

    // ----------------------------------------------------------------------
    // NIVEAU 3 : AVANCÉ (Bac+3)
    // ----------------------------------------------------------------------
    {
        id: 6,
        niveau: "Avancé",
        matiere: "Développement Web (PWA)",
        cours: "Le Service Worker est un script qui s'exécute en arrière-plan. Il agit comme un proxy réseau capable d'intercepter les requêtes HTTP pour gérer la mise en cache via la Cache API et permettre le mode déconnecté.",
        coursSimplifie: "C'est un majordome entre ton téléphone et Internet. S'il a déjà mis la page en cache dans son placard, il te la donne tout de suite sans utiliser ton réseau, même si tu es dans le métro !",
        question: "Quel composant d'une PWA intercepte les requêtes réseau ?",
        options: ["Le Manifest", "Le Service Worker", "Le LocalStorage"],
        reponseCorrecte: 1,
        faq: [{ cles: ["cache", "hors ligne"], reponse: "Le cache permet de stocker les fichiers localement pour que l'app s'affiche même sans Internet." }]
    },
    {
        id: 7,
        niveau: "Avancé",
        matiere: "Bases de Données (Merise)",
        cours: "Le MCT (Modèle Conceptuel des Traitements) permet de modéliser l'aspect dynamique d'un système d'information. Il représente COMMENT le système réagit. Il est structuré autour d'Événements déclencheurs, d'Opérations et de Règles d'émission (ET, OU) basées sur des conditions de synchronisation.",
        coursSimplifie: "Le MCD gère les données (le côté fixe), le MCT gère les actions (le mouvement). C'est comme une recette de cuisine : 'Événement : Les ingrédients sont sur la table' -> 'Opération : Cuire' -> 'Règle : SI c'est cuit, on sert, SINON on attend'.",
        question: "Quelle est la fonction principale du MCT (Modèle Conceptuel des Traitements) ?",
        options: ["Modéliser la structure des tables SQL", "Modéliser les traitements et la dynamique des événements du système", "Créer l'interface graphique de l'application"],
        reponseCorrecte: 1,
        faq: [{ cles: ["traitement", "synchronisation", "mct"], reponse: "Le MCT cartographie le flux de travail (workflow) de l'entreprise pour s'assurer qu'aucune action ne se bloque." }]
    }
];

/* ==========================================================================
   LOGIQUE ET MOTEUR DE L'APPLICATION
   ========================================================================== */
let questionsFiltrees = [];
let indexActuel = 0;
let niveauSelectionne = "";
let aFaitUneErreur = false; // Permet de surveiller si l'étudiant fait un sans-faute

// Lancement de l'application au chargement de la page
window.onload = function() {
    mettreAJourVerrousMenu();
};

// Fonction de gestion des cadenas de progression (Sauvegarde locale)
function mettreAJourVerrousMenu() {
    // Si c'est la première fois, on initialise le niveau à "Débutant"
    let niveauMaximumAtteint = localStorage.getItem('maxNiveauAtteint') || "Débutant";

    const btnInter = document.getElementById('btn-lvl-intermediaire');
    const btnAvance = document.getElementById('btn-lvl-avance');

    if (niveauMaximumAtteint === "Débutant") {
        configurerBoutonVerrouille(btnInter, true);
        configurerBoutonVerrouille(btnAvance, true);
    } else if (niveauMaximumAtteint === "Intermédiaire") {
        configurerBoutonVerrouille(btnInter, false);
        configurerBoutonVerrouille(btnAvance, true);
    } else if (niveauMaximumAtteint === "Avancé") {
        configurerBoutonVerrouille(btnInter, false);
        configurerBoutonVerrouille(btnAvance, false);
    }
    
    // Le bouton retour doit être caché sur le menu principal
    document.getElementById('btn-retour-menu').style.display = "none";
}

function configurerBoutonVerrouille(boutonElement, estVerrouille) {
    if (estVerrouille) {
        boutonElement.classList.add('verrouille');
        boutonElement.querySelector('.lock-status').textContent = " 🔒";
    } else {
        boutonElement.classList.remove('verrouille');
        boutonElement.querySelector('.lock-status').textContent = " ✅";
    }
}

// Sélection d'un niveau depuis le menu
function choisirNiveau(niveau) {
    let niveauMaximumAtteint = localStorage.getItem('maxNiveauAtteint') || "Débutant";
    
    // Barrière de sécurité contre le clic forcé sur les boutons verrouillés
    if (niveau === "Intermédiaire" && niveauMaximumAtteint === "Débutant") return;
    if (niveau === "Avancé" && niveauMaximumAtteint !== "Avancé") {
        if (niveauMaximumAtteint === "Débutant") return;
    }

    niveauSelectionne = niveau;
    questionsFiltrees = banqueQuestions.filter(q => q.niveau === niveau);
    indexActuel = 0;
    aFaitUneErreur = false;

    document.getElementById('view-menu').style.display = "none";
    document.getElementById('btn-retour-menu').style.display = "block"; // Affiche le bouton Retour
    chargerCours();
}

// Action du bouton "Retour Menu"
function retournerAuMenu() {
    document.getElementById('view-cours').style.display = "none";
    document.getElementById('view-quiz').style.display = "none";
    document.getElementById('view-fin').style.display = "none";
    
    document.getElementById('view-menu').style.display = "block";
    mettreAJourVerrousMenu();
}

// Affichage de la fiche théorique du cours
function chargerCours() {
    const q = questionsFiltrees[indexActuel];
    document.getElementById('view-cours').style.display = "block";
    document.getElementById('view-quiz').style.display = "none";
    
    document.getElementById('matiere-cours').textContent = `📚 ${q.matiere} (${q.niveau})`;
    document.getElementById('texte-cours').textContent = q.cours;
    document.getElementById('texte-cours-simple').textContent = q.coursSimplifie;
    
    // On réinitialise les sous-modules d'aide
    document.getElementById('bloc-vulgarisation').style.display = "none";
    document.getElementById('reponse-prof').style.display = "none";
    document.getElementById('input-question').value = "";
}

// Bouton d'explication simplifiée
function afficherVulgarisation() {
    document.getElementById('bloc-vulgarisation').style.display = "block";
}

// Système de question/réponse interactif avec le prof virtuel
function poserQuestion() {
    const q = questionsFiltrees[indexActuel];
    const texteSaisi = document.getElementById('input-question').value.toLowerCase();
    const repDiv = document.getElementById('reponse-prof');
    
    if (!texteSaisi.trim()) return;

    let reponseTrouvee = "C'est une bonne question. Essaye de bien analyser l'explication 'En clair' pour conceptualiser cette notion, ou cible un mot plus précis.";
    
    // Recherche par mot-clé dans l'objet de FAQ
    q.faq.forEach(f => {
        if (f.cles.some(cle => texteSaisi.includes(cle))) {
            reponseTrouvee = f.reponse;
        }
    });

    repDiv.innerHTML = `<strong>👨‍🏫 Le Prof :</strong> ${reponseTrouvee}`;
    repDiv.style.display = "block";
}

// Passage à la phase d'évaluation par QCM
function lancerQuiz() {
    document.getElementById('view-cours').style.display = "none";
    document.getElementById('view-quiz').style.display = "block";
    
    const q = questionsFiltrees[indexActuel];
    document.getElementById('matiere-quiz').textContent = `✏️ Quiz : ${q.matiere}`;
    document.getElementById('texte-question').textContent = q.question;
    
    // Génération des boutons d'options d'évaluation
    const zoneOptions = document.getElementById('zone-options');
    zoneOptions.innerHTML = "";
    
    q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = "btn-option";
        btn.textContent = opt;
        btn.onclick = () => verifierReponse(i);
        zoneOptions.appendChild(btn);
    });
    
    document.getElementById('correction-quiz').style.display = "none";
    document.getElementById('btn-suivant').style.display = "none";
}

// Vérification de la réponse choisie
function verifierReponse(indexChoisi) {
    const q = questionsFiltrees[indexActuel];
    const estCorrect = (indexChoisi === q.reponseCorrecte);
    const correctionDiv = document.getElementById('correction-quiz');
    
    // Désactiver tous les choix après la validation
    document.querySelectorAll('.btn-option').forEach(b => b.disabled = true);
    
    if (!estCorrect) {
        aFaitUneErreur = true; // L'étudiant a fait une erreur sur le parcours
    }

    correctionDiv.innerHTML = estCorrect ? "✅ Super, c'est exact !" : `❌ Non, la réponse attendue était : ${q.options[q.reponseCorrecte]}`;
    correctionDiv.style.backgroundColor = estCorrect ? "#dcfce7" : "#fee2e2";
    correctionDiv.style.color = estCorrect ? "#166534" : "#991b1b";
    correctionDiv.style.display = "block";
    
    document.getElementById('btn-suivant').style.display = "block";
}

// Étape suivante (Soit cours suivant, soit écran de bilan de fin de niveau)
function etapeSuivante() {
    if (indexActuel < questionsFiltrees.length - 1) {
        indexActuel++;
        document.getElementById('view-quiz').style.display = "none";
        chargerCours();
    } else {
        // Traitement de fin de cycle de niveau
        document.getElementById('view-quiz').style.display = "none";
        document.getElementById('view-fin').style.display = "block";
        
        const finTitre = document.getElementById('titre-fin');
        const finTexte = document.getElementById('texte-fin');

        if (!aFaitUneErreur) {
            // SANS-FAUTE : On débloque le niveau suivant dans le stockage local
            if (niveauSelectionne === "Débutant") {
                localStorage.setItem('maxNiveauAtteint', "Intermédiaire");
                finTexte.textContent = "Parfait ! Tu as validé le niveau Bac+1 sans aucune erreur. Le niveau Intermédiaire est maintenant accessible !";
            } else if (niveauSelectionne === "Intermédiaire") {
                localStorage.setItem('maxNiveauAtteint', "Avancé");
                finTexte.textContent = "Magnifique ! Tu as validé le niveau Bac+2 avec brio. Le niveau Avancé t'attend désormais !";
            } else {
                finTexte.textContent = "Incroyable ! Tu as terminé l'ensemble du cursus d'évaluation (Bac+3) avec un score parfait !";
            }
            finTitre.textContent = "🏆 Niveau Validé avec succès !";
        } else {
            // IL Y A DES ERREURS : On invite à recommencer
            finTitre.textContent = "⚠️ Session à perfectionner";
            finTexte.textContent = "Tu es allé au bout de la session, mais tu as commis des erreurs en cours de route. Recommence ce niveau pour obtenir le sans-faute obligatoire et débloquer le palier supérieur !";
        }
    }
}