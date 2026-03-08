const planComptable = [
    // CLASSE 1 : COMPTES DE RESSOURCES DURABLES
    { code: "101", libelle: "Capital social", classe: "1", definition: "Valeur nominale des actions ou parts sociales souscrites par les associés." },
    { code: "111", libelle: "Réserves légales", classe: "1", definition: "Bénéfices conservés par l'entreprise par obligation juridique." },
    { code: "121", libelle: "Report à nouveau", classe: "1", definition: "Bénéfices ou pertes des exercices précédents non encore affectés." },
    { code: "131", libelle: "Résultat net", classe: "1", definition: "Solde final du compte de résultat (bénéfice ou perte)." },
    { code: "161", libelle: "Emprunts obligataires", classe: "1", definition: "Dettes à long terme représentées par des titres négociables." },
    { code: "162", libelle: "Emprunts auprès des banques", classe: "1", definition: "Dettes financières contractées auprès des institutions de crédit." },

    // CLASSE 2 : COMPTES D'ACTIF IMMOBILISÉ
    { code: "211", libelle: "Frais de recherche", classe: "2", definition: "Dépenses liées à l'étude et à la conception de nouveaux produits." },
    { code: "221", libelle: "Terrains nus", classe: "2", definition: "Espaces fonciers sans construction appartenant à l'entreprise." },
    { code: "231", libelle: "Bâtiments industriels", classe: "2", definition: "Usines et ateliers utilisés pour la production." },
    { code: "241", libelle: "Matériel industriel", classe: "2", definition: "Machines et outils utilisés pour transformer les matières." },
    { code: "244", libelle: "Matériel de transport", classe: "2", definition: "Véhicules destinés au transport de personnes ou de biens." },
    { code: "245", libelle: "Matériel informatique", classe: "2", definition: "Ordinateurs, serveurs et périphériques numériques." },

    // CLASSE 3 : COMPTES DE STOCKS
    { code: "311", libelle: "Marchandises", classe: "3", definition: "Biens achetés pour être revendus en l'état." },
    { code: "321", libelle: "Matières premières", classe: "3", definition: "Objets et substances destinés à être transformés." },
    { code: "331", libelle: "Produits en cours", classe: "3", definition: "Biens non encore terminés à la clôture de l'exercice." },
    { code: "351", libelle: "Produits finis", classe: "3", definition: "Produits ayant atteint le stade final de fabrication." },

    // CLASSE 4 : COMPTES DE TIERS
    { code: "401", libelle: "Fournisseurs", classe: "4", definition: "Dettes liées à l'achat de biens ou de services." },
    { code: "411", libelle: "Clients", classe: "4", definition: "Créances liées à la vente de biens ou de services." },
    { code: "421", libelle: "Personnel, salaires dus", classe: "4", definition: "Rémunérations nettes à payer aux employés." },
    { code: "431", libelle: "Sécurité sociale", classe: "4", definition: "Sommes dues aux organismes de protection sociale (ex: IPRES, CSS)." },
    { code: "442", libelle: "État, impôts retenus", classe: "4", definition: "Impôts collectés par l'entreprise pour le compte de l'Etat (VRS)." },
    { code: "443", libelle: "État, TVA facturée", classe: "4", definition: "TVA collectée sur les ventes à reverser à l'Etat." },
    { code: "445", libelle: "État, TVA récupérable", classe: "4", definition: "TVA payée sur les achats à déduire de la TVA due." },

    // CLASSE 5 : COMPTES DE TRÉSORERIE
    { code: "521", libelle: "Banques", classe: "5", definition: "Avoirs disponibles sur les comptes bancaires de l'entreprise." },
    { code: "531", libelle: "Caisse", classe: "5", definition: "Argent liquide disponible dans les locaux de l'entreprise." },
    { code: "571", libelle: "Virements internes", classe: "5", definition: "Compte de passage pour les mouvements entre banque et caisse." },

    // CLASSE 6 : COMPTES DE CHARGES
    { code: "601", libelle: "Achats de marchandises", classe: "6", definition: "Prix d'achat des biens revendus sans transformation." },
    { code: "602", libelle: "Achats de matières premières", classe: "6", definition: "Prix d'achat des substances destinées à la fabrication." },
    { code: "611", libelle: "Transports sur achats", classe: "6", definition: "Frais de livraison payés pour acheminer les marchandises achetées." },
    { code: "622", libelle: "Locations", classe: "6", definition: "Sommes payées pour l'usage de locaux ou matériels." },
    { code: "632", libelle: "Honoraires", classe: "6", definition: "Rémunérations payées aux professions libérales (avocats, experts)." },
    { code: "641", libelle: "Impôts directs", classe: "6", definition: "Charges liées aux impôts prélevés sur l'entreprise." },
    { code: "661", libelle: "Rémunérations directes", classe: "6", definition: "Salaires bruts versés au personnel." },

    // CLASSE 7 : COMPTES DE PRODUITS
    { code: "701", libelle: "Ventes de marchandises", classe: "7", definition: "Chiffre d'affaires lié à la revente de biens en l'état." },
    { code: "702", libelle: "Ventes de produits finis", classe: "7", definition: "Chiffre d'affaires lié à la vente d'articles fabriqués." },
    { code: "706", libelle: "Services produits", classe: "7", definition: "Revenus provenant des prestations de services." },
    { code: "751", libelle: "Produits financiers", classe: "7", definition: "Revenus tirés des placements et intérêts." },

    // CLASSE 8 : COMPTES DES AUTRES CHARGES ET PRODUITS (HAO)
    { code: "811", libelle: "Valeur comptable cessions", classe: "8", definition: "Valeur nette d'un bien immobilisé lors de sa vente." },
    { code: "821", libelle: "Produits de cessions", classe: "8", definition: "Prix de vente obtenu lors de la cession d'un actif." },
    { code: "831", libelle: "Charges Hors Activités Ordinaires", classe: "8", definition: "Dépenses exceptionnelles ne relevant pas de l'activité courante." }
];