/* Données du Grand Quiz du Cafard : questions, listes à trier, estimations, sorts, répliques. */
window.CAFARD = {
Q: [
["Animaux",1,"Quel est le plus grand animal du monde ?","La baleine bleue","L'éléphant d'Afrique","Le requin-baleine","La girafe"],
["Animaux",1,"Combien de pattes a une araignée ?","8","6","10","12"],
["Animaux",1,"Quel animal terrestre court le plus vite ?","Le guépard","Le lion","Le cheval","Le lévrier"],
["Animaux",2,"Combien de cœurs possède une pieuvre ?","3","1","2","8"],
["Animaux",1,"Comment s'appelle le petit de la vache ?","Le veau","Le poulain","Le faon","L'agneau"],
["Animaux",2,"Quel est le seul mammifère capable de vraiment voler ?","La chauve-souris","L'écureuil volant","L'ornithorynque","Le lémurien"],
["Animaux",1,"Quel animal porte son petit dans une poche ventrale ?","Le kangourou","Le castor","Le paresseux","Le manchot"],
["Animaux",2,"Quel oiseau pond les plus gros œufs ?","L'autruche","L'émeu","L'albatros","Le condor"],
["Animaux",2,"De quelle couleur est la peau de l'ours polaire, sous sa fourrure ?","Noire","Blanche","Rose","Grise"],
["Animaux",1,"Quel insecte fabrique le miel ?","L'abeille","La guêpe","La fourmi","La coccinelle"],
["Spécial cafard",2,"Combien de temps un cafard peut-il survivre sans sa tête ?","Plusieurs jours","Quelques secondes","Une minute","Dix ans"],
["Spécial cafard",2,"Les ancêtres des cafards sont apparus sur Terre…","Avant les dinosaures","En même temps que l'Homme","Au Moyen Âge","Après les mammouths"],
["Spécial cafard",1,"Quel est l'autre nom du cafard ?","La blatte","La punaise","Le cloporte","Le hanneton"],
["Spécial cafard",1,"Combien de pattes a un cafard ?","6","4","8","10"],
["Géographie",1,"Quelle est la capitale de l'Italie ?","Rome","Milan","Venise","Naples"],
["Géographie",2,"Quelle est la capitale de l'Australie ?","Canberra","Sydney","Melbourne","Perth"],
["Géographie",1,"Quel est le plus long fleuve de France ?","La Loire","La Seine","Le Rhône","La Garonne"],
["Géographie",1,"Sur quel continent se trouve l'Égypte ?","L'Afrique","L'Asie","L'Europe","L'Océanie"],
["Géographie",2,"Quel est le plus petit pays du monde ?","Le Vatican","Monaco","Saint-Marin","Le Liechtenstein"],
["Géographie",1,"Quelle est la plus haute montagne du monde ?","L'Everest","Le mont Blanc","Le K2","Le Kilimandjaro"],
["Géographie",2,"Quel est aujourd'hui le pays le plus peuplé du monde ?","L'Inde","La Chine","Les États-Unis","L'Indonésie"],
["Géographie",1,"Quel océan borde la côte ouest de la France ?","L'Atlantique","Le Pacifique","L'océan Indien","L'Arctique"],
["Géographie",2,"Quelle est la capitale du Canada ?","Ottawa","Toronto","Montréal","Vancouver"],
["Géographie",2,"Quel est le plus grand désert chaud du monde ?","Le Sahara","Le Gobi","Le Kalahari","L'Atacama"],
["Géographie",2,"Combien de pays ont une frontière terrestre avec la France métropolitaine ?","8","5","6","10"],
["Histoire",1,"En quelle année a eu lieu la prise de la Bastille ?","1789","1515","1815","1914"],
["Histoire",1,"Qui a peint la Joconde ?","Léonard de Vinci","Michel-Ange","Picasso","Monet"],
["Histoire",2,"En quelle année l'Homme a-t-il marché sur la Lune pour la première fois ?","1969","1959","1975","1981"],
["Histoire",2,"Quel roi de France était surnommé le Roi-Soleil ?","Louis XIV","Louis XVI","François Ier","Henri IV"],
["Histoire",2,"En quelle année est tombé le mur de Berlin ?","1989","1979","1991","1968"],
["Histoire",1,"Quel navigateur a atteint l'Amérique en 1492 ?","Christophe Colomb","Magellan","Marco Polo","Vasco de Gama"],
["Histoire",1,"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?","La tour Eiffel","L'Arc de triomphe","Notre-Dame","Le Sacré-Cœur"],
["Histoire",2,"Qui fut le premier empereur des Français ?","Napoléon Ier","Charlemagne","Louis XIV","Napoléon III"],
["Sciences",1,"Quelle planète est surnommée la planète rouge ?","Mars","Vénus","Jupiter","Saturne"],
["Sciences",1,"Combien de planètes compte le système solaire ?","8","7","9","10"],
["Sciences",2,"Quel est le symbole chimique de l'or ?","Au","Or","Ag","Fe"],
["Sciences",1,"À quelle température l'eau gèle-t-elle ?","0 °C","10 °C","-10 °C","100 °C"],
["Sciences",2,"Combien d'os compte le squelette d'un adulte ?","206","106","312","86"],
["Sciences",1,"Quelle est la plus grosse planète du système solaire ?","Jupiter","Saturne","Neptune","La Terre"],
["Sciences",2,"Quel gaz les plantes absorbent-elles pour la photosynthèse ?","Le dioxyde de carbone","L'oxygène","L'azote","L'hélium"],
["Sciences",2,"Combien de dents a un adulte, dents de sagesse comprises ?","32","20","28","36"],
["Sciences",2,"Quelle est, à peu près, la vitesse de la lumière ?","300 000 km par seconde","300 000 km par heure","3 000 km par seconde","1 million de km par seconde"],
["Sciences",1,"Quel organe pompe le sang dans tout le corps ?","Le cœur","Le foie","Les poumons","L'estomac"],
["Sciences",2,"Combien de temps met la lumière du Soleil pour arriver sur Terre ?","Environ 8 minutes","Environ 8 secondes","Environ 8 heures","Environ 1 jour"],
["Écrans",1,"Comment s'appelle le bonhomme de neige dans La Reine des neiges ?","Olaf","Sven","Kristoff","Hans"],
["Écrans",1,"Quel est le métier de Mario, le héros de jeu vidéo ?","Plombier","Pompier","Cuisinier","Facteur"],
["Écrans",1,"Dans Harry Potter, quelle est la maison de Harry ?","Gryffondor","Serpentard","Poufsouffle","Serdaigle"],
["Écrans",1,"Quel poisson-clown est recherché par son père dans un film Pixar ?","Nemo","Dory","Polochon","Sébastien"],
["Écrans",2,"Dans Star Wars, qui est le père de Luke Skywalker ?","Dark Vador","Obi-Wan Kenobi","Yoda","Han Solo"],
["Écrans",1,"Dans Astérix, qu'est-ce qui rend les Gaulois invincibles ?","La potion magique","Le sanglier rôti","Le casque ailé","La cervoise"],
["Écrans",2,"Quel film de 1997 raconte le naufrage d'un célèbre paquebot ?","Titanic","Poséidon","Pearl Harbor","Abyss"],
["Écrans",1,"De quelle couleur sont les Schtroumpfs ?","Bleus","Verts","Jaunes","Rouges"],
["Écrans",2,"Qui a créé le personnage de Tintin ?","Hergé","Goscinny","Franquin","Peyo"],
["Écrans",1,"Quel Pokémon accompagne Sacha partout ?","Pikachu","Salamèche","Évoli","Bulbizarre"],
["Écrans",2,"Dans Le Roi Lion, comment s'appelle l'oncle de Simba ?","Scar","Mufasa","Zazu","Rafiki"],
["Sport",1,"Au football, combien de joueurs une équipe a-t-elle sur le terrain ?","11","9","10","12"],
["Sport",2,"En quelles années la France a-t-elle gagné la Coupe du monde de football masculine ?","1998 et 2018","1998 et 2006","1984 et 1998","2000 et 2018"],
["Sport",2,"Dans quel sport peut-on réussir un « ace » au service ?","Le tennis","Le judo","La natation","L'escrime"],
["Sport",1,"De quelle couleur est le maillot du leader du Tour de France ?","Jaune","Vert","Rouge","Blanc à pois"],
["Sport",1,"Tous les combien d'années ont lieu les Jeux olympiques d'été ?","4 ans","2 ans","3 ans","5 ans"],
["Sport",2,"Combien de points vaut un essai au rugby à XV ?","5","3","4","7"],
["Sport",1,"Quelle ville a accueilli les Jeux olympiques d'été en 2024 ?","Paris","Tokyo","Londres","Los Angeles"],
["À table",1,"Quel est l'ingrédient principal du guacamole ?","L'avocat","Le concombre","Le petit pois","Le kiwi"],
["À table",1,"De quel pays vient la pizza ?","L'Italie","L'Espagne","La Grèce","Les États-Unis"],
["À table",1,"Avec quelle céréale fait-on le pop-corn ?","Le maïs","Le blé","Le riz","L'orge"],
["À table",2,"Quel fromage met-on traditionnellement dans la tartiflette ?","Le reblochon","Le camembert","Le comté","Le roquefort"],
["À table",1,"Quelle fête célèbre-t-on avec une galette et une fève ?","L'Épiphanie","La Chandeleur","Pâques","Mardi gras"],
["À table",1,"Quel fruit fait-on sécher pour obtenir un pruneau ?","La prune","Le raisin","La figue","L'abricot"],
["À table",2,"Quelle est l'épice la plus chère du monde ?","Le safran","La vanille","La cannelle","Le poivre"],
["Culture G",1,"Combien de couleurs compte-t-on traditionnellement dans l'arc-en-ciel ?","7","5","6","9"],
["Culture G",2,"Combien de cases compte un échiquier ?","64","32","81","100"],
["Culture G",1,"Combien de jours compte une année bissextile ?","366","364","365","367"],
["Culture G",2,"Quel est le plus petit instrument à cordes de l'orchestre ?","Le violon","L'alto","Le violoncelle","La contrebasse"],
["Culture G",1,"Combien de côtés a un hexagone ?","6","5","7","8"],
["Culture G",2,"Quelle est la langue maternelle la plus parlée au monde ?","Le mandarin","L'anglais","L'espagnol","L'hindi"],
["Culture G",1,"Combien font 7 × 8 ?","56","54","48","64"],
["Culture G",2,"Qui a écrit Les Misérables ?","Victor Hugo","Émile Zola","Molière","Jules Verne"],
["Culture G",1,"Combien de minutes y a-t-il dans deux heures ?","120","90","100","200"],
["Culture G",1,"Qui a écrit Le Petit Prince ?","Antoine de Saint-Exupéry","Jules Verne","Charles Perrault","Jean de La Fontaine"],
["Culture G",2,"Combien de touches compte un piano classique ?","88","66","76","100"],
["Noël",1,"Combien de rennes tirent le traîneau du Père Noël, sans compter Rudolphe ?","8","6","10","12"],
["Noël",2,"Dans quel pays se trouve Rovaniemi, le « village du Père Noël » ?","La Finlande","La Norvège","Le Canada","L'Islande"],
["Noël",2,"Quel pays offre chaque année un sapin géant à la ville de Londres ?","La Norvège","La Suède","L'Allemagne","Le Canada"],
["Géographie",1,"Quelle est la capitale du Japon ?","Tokyo","Kyoto","Osaka","Pékin"],
["Géographie",1,"Quelle est la capitale de l'Espagne ?","Madrid","Barcelone","Séville","Lisbonne"],
["Géographie",1,"Dans quel pays se trouvent les pyramides de Gizeh ?","L'Égypte","Le Mexique","Le Maroc","L'Inde"],
["Géographie",2,"Quelle est la capitale du Brésil ?","Brasilia","Rio de Janeiro","São Paulo","Buenos Aires"],
["Géographie",2,"Quel est le plus long fleuve d'Amérique du Sud ?","L'Amazone","L'Orénoque","Le Paraná","Le Mississippi"],
["Géographie",1,"Dans quel pays vivent les kangourous à l'état sauvage ?","L'Australie","L'Afrique du Sud","Le Brésil","L'Inde"],
["Géographie",1,"Quel pays d'Europe a la forme d'une botte ?","L'Italie","La Grèce","Le Portugal","La Norvège"],
["Géographie",2,"Quelle est la capitale de la Turquie ?","Ankara","Istanbul","Izmir","Athènes"],
["Géographie",2,"Quel est le plus grand pays du monde par sa superficie ?","La Russie","Le Canada","La Chine","Les États-Unis"],
["Géographie",1,"Quel est le plus grand océan du monde ?","Le Pacifique","L'Atlantique","L'océan Indien","L'Arctique"],
["Géographie",2,"Dans quel pays se trouve le Machu Picchu ?","Le Pérou","Le Mexique","La Bolivie","Le Chili"],
["Géographie",2,"Quelle ville est surnommée « la Grosse Pomme » ?","New York","Los Angeles","Chicago","Londres"],
["Géographie",1,"Dans quelle ville se trouve l'horloge Big Ben ?","Londres","Paris","New York","Berlin"],
["Géographie",2,"Quel est le pays le plus peuplé d'Afrique ?","Le Nigeria","L'Égypte","L'Éthiopie","L'Afrique du Sud"],
["Géographie",2,"Sur quelle île vivent les lémuriens à l'état sauvage ?","Madagascar","Bornéo","La Tasmanie","Cuba"],
["Géographie",2,"Quelle est la monnaie du Japon ?","Le yen","Le yuan","Le won","Le dollar"],
["Géographie",2,"Quelle est la monnaie du Royaume-Uni ?","La livre sterling","L'euro","Le dollar","La couronne"],
["Géographie",1,"Quel pays a un drapeau rouge et blanc avec une feuille d'érable ?","Le Canada","La Suisse","Le Japon","L'Autriche"],
["Géographie",1,"Quel pays a un drapeau blanc avec un disque rouge au centre ?","Le Japon","La Chine","La Suisse","La Turquie"],
["Géographie",2,"Combien d'étoiles compte le drapeau des États-Unis ?","50","48","51","52"],
["Géographie",1,"Quelle mer sépare l'Europe de l'Afrique ?","La Méditerranée","La mer Noire","La mer Rouge","La mer Baltique"],
["Géographie",2,"Dans quel pays se trouve le Taj Mahal ?","L'Inde","Le Pakistan","L'Iran","La Thaïlande"],
["Géographie",2,"Quel est le plus haut sommet d'Afrique ?","Le Kilimandjaro","Le mont Kenya","Le Toubkal","Le mont Cameroun"],
["Géographie",2,"Quelle est la capitale de l'Argentine ?","Buenos Aires","Santiago","Montevideo","Lima"],
["Géographie",2,"Quel détroit sépare l'Espagne du Maroc ?","Le détroit de Gibraltar","Le Bosphore","Le détroit de Béring","Le détroit d'Ormuz"],
["Géographie",2,"Quelle est la plus grande île du monde ?","Le Groenland","Madagascar","Bornéo","La Nouvelle-Guinée"],
["Géographie",1,"Dans quel pays se trouve la ville de Marrakech ?","Le Maroc","La Tunisie","L'Égypte","L'Algérie"],
["Géographie",2,"Quelle chaîne de montagnes abrite l'Everest ?","L'Himalaya","Les Andes","Les Alpes","Les Rocheuses"],
["Géographie",2,"Quelle est la langue officielle du Brésil ?","Le portugais","L'espagnol","L'anglais","Le français"],
["Histoire",2,"Qui a été le premier président des États-Unis ?","George Washington","Abraham Lincoln","Thomas Jefferson","Benjamin Franklin"],
["Histoire",1,"Quel peuple a construit le Colisée ?","Les Romains","Les Grecs","Les Égyptiens","Les Gaulois"],
["Histoire",2,"En quelle année a commencé la Seconde Guerre mondiale ?","1939","1914","1936","1945"],
["Histoire",2,"Quelle civilisation a construit le Machu Picchu ?","Les Incas","Les Mayas","Les Aztèques","Les Olmèques"],
["Histoire",2,"Qui a été le premier homme à marcher sur la Lune ?","Neil Armstrong","Buzz Aldrin","Youri Gagarine","Michael Collins"],
["Histoire",2,"Qui a été le premier homme à voyager dans l'espace ?","Youri Gagarine","Neil Armstrong","John Glenn","Buzz Aldrin"],
["Histoire",1,"Comment appelait-on les rois de l'Égypte ancienne ?","Les pharaons","Les césars","Les sultans","Les tsars"],
["Histoire",1,"Quelle muraille géante traverse le nord de la Chine ?","La Grande Muraille","Le mur d'Hadrien","Le mur de Berlin","Le mur des Lamentations"],
["Histoire",2,"Dans quel pays est né Nelson Mandela ?","L'Afrique du Sud","Le Kenya","Le Nigeria","Le Sénégal"],
["Histoire",2,"Qui a peint le plafond de la chapelle Sixtine ?","Michel-Ange","Léonard de Vinci","Raphaël","Botticelli"],
["Histoire",2,"En quelle année s'est terminée la Première Guerre mondiale ?","1918","1914","1919","1945"],
["Histoire",2,"Quelle reine d'Égypte fut l'alliée de Jules César puis de Marc Antoine ?","Cléopâtre","Néfertiti","Hatchepsout","Néfertari"],
["Histoire",1,"Comment s'appelaient les guerriers japonais d'autrefois ?","Les samouraïs","Les vikings","Les gladiateurs","Les mousquetaires"],
["Histoire",1,"Quel peuple naviguait sur des drakkars ?","Les Vikings","Les Romains","Les Égyptiens","Les Grecs"],
["Histoire",2,"Quel savant a formulé la théorie de la relativité ?","Albert Einstein","Isaac Newton","Galilée","Stephen Hawking"],
["Histoire",2,"Qui a découvert la pénicilline ?","Alexander Fleming","Louis Pasteur","Marie Curie","Robert Koch"],
["Histoire",2,"Quelle scientifique a reçu deux prix Nobel, en physique puis en chimie ?","Marie Curie","Rosalind Franklin","Ada Lovelace","Irène Joliot-Curie"],
["Histoire",2,"Quel savant aurait compris la gravité en voyant tomber une pomme ?","Isaac Newton","Galilée","Albert Einstein","Archimède"],
["Animaux",1,"Quel est l'animal terrestre le plus lourd ?","L'éléphant d'Afrique","L'hippopotame","Le rhinocéros","La girafe"],
["Animaux",1,"Quel est l'animal le plus haut du monde ?","La girafe","L'éléphant","L'autruche","Le chameau"],
["Animaux",1,"Que mange presque exclusivement le panda géant ?","Du bambou","Du miel","Des poissons","Des fourmis"],
["Animaux",2,"Quel est le plus grand félin du monde ?","Le tigre","Le lion","Le jaguar","Le léopard"],
["Animaux",1,"Quel animal change de couleur pour se camoufler ?","Le caméléon","Le koala","Le hérisson","Le flamant rose"],
["Animaux",2,"Quel mammifère est réputé le plus lent du monde ?","Le paresseux","Le koala","Le panda","Le hérisson"],
["Animaux",2,"Combien de compartiments compte l'estomac d'une vache ?","4","1","2","7"],
["Animaux",1,"Quel oiseau ne vole pas mais nage très bien ?","Le manchot","Le pélican","La mouette","Le canard"],
["Animaux",2,"Quel animal est l'emblème du WWF ?","Le panda géant","Le tigre","L'ours polaire","Le dauphin"],
["Animaux",1,"Quel animal est surnommé le roi des animaux ?","Le lion","Le tigre","L'éléphant","L'ours"],
["Animaux",1,"Comment s'appelle le petit du chien ?","Le chiot","Le chaton","Le louveteau","Le poulain"],
["Animaux",2,"Combien de bras a une étoile de mer, le plus souvent ?","5","4","6","8"],
["Animaux",1,"Quel dinosaure est célèbre pour ses trois cornes ?","Le tricératops","Le tyrannosaure","Le diplodocus","Le vélociraptor"],
["Animaux",1,"Quel fruit tombe du chêne ?","Le gland","La châtaigne","La noix","La pomme de pin"],
["Sciences",2,"Quelle est la planète la plus proche du Soleil ?","Mercure","Vénus","Mars","La Terre"],
["Sciences",1,"Quel astre tourne autour de la Terre ?","La Lune","Le Soleil","Mars","Vénus"],
["Sciences",2,"Comment s'appelle notre galaxie ?","La Voie lactée","Andromède","Orion","La Grande Ourse"],
["Sciences",2,"Quel est le plus grand organe du corps humain ?","La peau","Le foie","L'intestin","Les poumons"],
["Sciences",2,"De quoi le Soleil est-il principalement composé ?","D'hydrogène","D'oxygène","De lave","De fer"],
["Sciences",1,"À quelle température l'eau bout-elle au niveau de la mer ?","100 °C","50 °C","90 °C","200 °C"],
["Sciences",2,"Quel métal est liquide à température ambiante ?","Le mercure","Le plomb","L'étain","L'aluminium"],
["Sciences",2,"Combien de chromosomes possède l'être humain ?","46","23","44","48"],
["Sciences",1,"Quel gaz avons-nous besoin de respirer pour vivre ?","L'oxygène","Le dioxyde de carbone","L'hélium","L'hydrogène"],
["Sciences",2,"Quelle est la formule chimique de l'eau ?","H2O","CO2","O2","NaCl"],
["Sciences",1,"Combien de sens attribue-t-on traditionnellement à l'être humain ?","5","4","6","7"],
["Sciences",2,"Quel est le plus petit os du corps humain ?","L'étrier","Le marteau","La rotule","Le coccyx"],
["Sciences",2,"Quelle est, à peu près, la vitesse du son dans l'air ?","340 mètres par seconde","34 mètres par seconde","3 400 mètres par seconde","300 000 km par seconde"],
["Sciences",1,"Quelle couleur obtient-on en mélangeant du bleu et du jaune ?","Du vert","Du violet","De l'orange","Du marron"],
["Sciences",1,"Quelle couleur obtient-on en mélangeant du rouge et du blanc ?","Du rose","De l'orange","Du violet","Du gris"],
["Arts",2,"Qui a composé « La Flûte enchantée » ?","Mozart","Beethoven","Bach","Chopin"],
["Arts",2,"Quel groupe britannique chantait « Yellow Submarine » ?","Les Beatles","Les Rolling Stones","Queen","Pink Floyd"],
["Arts",2,"Qui a peint « La Nuit étoilée » ?","Vincent van Gogh","Claude Monet","Pablo Picasso","Salvador Dalí"],
["Arts",2,"Qui a écrit « Roméo et Juliette » ?","William Shakespeare","Charles Dickens","Molière","Victor Hugo"],
["Arts",1,"Combien de cordes a une guitare classique ?","6","4","5","8"],
["Arts",2,"Quel peintre espagnol a peint « Guernica » ?","Pablo Picasso","Salvador Dalí","Joan Miró","Francisco de Goya"],
["Arts",1,"Qui a écrit la saga « Harry Potter » ?","J. K. Rowling","J. R. R. Tolkien","Roald Dahl","C. S. Lewis"],
["Arts",2,"Qui a écrit « Le Seigneur des anneaux » ?","J. R. R. Tolkien","J. K. Rowling","George R. R. Martin","C. S. Lewis"],
["Arts",1,"Dans le conte, qu'est-ce qui s'allonge quand Pinocchio ment ?","Son nez","Ses oreilles","Ses cheveux","Ses pieds"],
["Arts",2,"Qui a écrit « Vingt mille lieues sous les mers » ?","Jules Verne","Alexandre Dumas","Victor Hugo","Hergé"],
["Arts",2,"Quel compositeur est devenu sourd et a continué à composer ?","Beethoven","Mozart","Vivaldi","Bach"],
["Arts",2,"De quel pays vient le flamenco ?","L'Espagne","L'Argentine","Le Portugal","Le Mexique"],
["Arts",2,"De quel pays vient le tango ?","L'Argentine","L'Espagne","Le Brésil","Cuba"],
["Arts",1,"Quel instrument a des touches noires et blanches ?","Le piano","La guitare","La flûte","Le tambour"],
["Arts",2,"Quel chanteur américain est surnommé « le King » ?","Elvis Presley","Michael Jackson","Chuck Berry","Frank Sinatra"],
["Arts",2,"Qui chantait « Thriller » et « Billie Jean » ?","Michael Jackson","Prince","Stevie Wonder","Elvis Presley"],
["Arts",2,"Quel peintre est célèbre pour ses « Nymphéas » ?","Claude Monet","Auguste Renoir","Paul Cézanne","Edgar Degas"],
["Arts",1,"Dans quel musée parisien est exposée la Joconde ?","Le Louvre","Le musée d'Orsay","Le Centre Pompidou","Le musée Grévin"],
["Écrans",1,"Comment s'appelle le cow-boy de « Toy Story » ?","Woody","Buzz","Andy","Rex"],
["Écrans",1,"De quelle couleur est l'ogre Shrek ?","Vert","Bleu","Jaune","Violet"],
["Écrans",1,"Quel super-héros a été mordu par une araignée ?","Spider-Man","Batman","Superman","Iron Man"],
["Écrans",1,"Comment s'appelle le sorcier ennemi juré de Harry Potter ?","Voldemort","Dumbledore","Sauron","Gargamel"],
["Écrans",1,"Quelle princesse Disney a de très longs cheveux blonds magiques ?","Raiponce","Cendrillon","Ariel","Belle"],
["Écrans",1,"Quel animal est Dumbo ?","Un éléphant","Une souris","Un ours","Un cheval"],
["Écrans",1,"Quel animal est Baloo dans « Le Livre de la jungle » ?","Un ours","Une panthère","Un tigre","Un singe"],
["Écrans",2,"Dans « Le Seigneur des anneaux », qui est chargé de détruire l'Anneau ?","Frodon","Gandalf","Aragorn","Legolas"],
["Écrans",2,"Comment s'appelle le vaisseau de Han Solo ?","Le Faucon Millenium","L'Enterprise","L'Étoile noire","Le Nostromo"],
["Écrans",1,"Quel fruit les Minions adorent-ils ?","La banane","La pomme","La fraise","La noix de coco"],
["Écrans",1,"Comment s'appelle la souris la plus célèbre de Disney ?","Mickey","Jerry","Speedy","Stuart"],
["Écrans",1,"Dans quel jeu vidéo fait de cubes croise-t-on des Creepers ?","Minecraft","Fortnite","Roblox","Zelda"],
["Écrans",1,"Quel hérisson bleu court très vite dans les jeux vidéo ?","Sonic","Mario","Kirby","Crash"],
["Écrans",2,"Dans quelle ville vit la famille Simpson ?","Springfield","South Park","Quahog","Gotham"],
["Écrans",2,"Qui a réalisé « E.T. » et « Jurassic Park » ?","Steven Spielberg","George Lucas","James Cameron","Tim Burton"],
["Écrans",2,"Quel agent secret porte le matricule 007 ?","James Bond","Jason Bourne","Ethan Hunt","Austin Powers"],
["Écrans",1,"Comment s'appelle le meilleur ami de Bob l'éponge ?","Patrick","Carlo","Sandy","Plankton"],
["Écrans",1,"Dans « Vaiana », quel demi-dieu accompagne l'héroïne ?","Maui","Hercule","Thor","Triton"],
["Sport",2,"Dans quel pays sont nés les Jeux olympiques de l'Antiquité ?","La Grèce","L'Italie","L'Égypte","La Turquie"],
["Sport",1,"Combien d'anneaux compte le drapeau olympique ?","5","4","6","7"],
["Sport",2,"Quel pays a gagné le plus de Coupes du monde de football masculines ?","Le Brésil","L'Allemagne","L'Italie","L'Argentine"],
["Sport",2,"Au basket, combien de joueurs une équipe a-t-elle sur le terrain ?","5","6","7","11"],
["Sport",2,"Quel sprinteur jamaïcain détient le record du monde du 100 mètres ?","Usain Bolt","Carl Lewis","Yohan Blake","Asafa Powell"],
["Sport",1,"Dans quel sport frappe-t-on un volant ?","Le badminton","Le tennis","Le golf","Le ping-pong"],
["Sport",2,"Quelle est la distance d'un marathon ?","Environ 42 km","Environ 21 km","Environ 50 km","Environ 100 km"],
["Sport",2,"Dans quel sport brille l'Américaine Simone Biles ?","La gymnastique","La natation","L'athlétisme","Le tennis"],
["Sport",2,"Quel art martial japonais signifie « voie de la souplesse » ?","Le judo","Le karaté","L'aïkido","Le sumo"],
["Sport",2,"Dans quel pays se joue le tournoi de tennis de Wimbledon ?","L'Angleterre","Les États-Unis","L'Australie","La France"],
["Sport",1,"Avec quoi frappe-t-on la balle au golf ?","Un club","Une raquette","Une batte","Une crosse"],
["Sport",2,"Au volley, combien de joueurs une équipe a-t-elle sur le terrain ?","6","5","7","9"],
["Sport",2,"Dans quel pays le rugby a-t-il été inventé ?","L'Angleterre","La Nouvelle-Zélande","La France","L'Australie"],
["À table",1,"De quel pays viennent les sushis ?","Le Japon","La Chine","La Thaïlande","La Corée"],
["À table",2,"De quelle région du monde vient le couscous ?","Le Maghreb","L'Amérique du Sud","L'Inde","La Scandinavie"],
["À table",2,"Quel est l'ingrédient principal du houmous ?","Le pois chiche","La lentille","L'aubergine","Le haricot blanc"],
["À table",1,"De quelle plante vient le chocolat ?","Le cacaoyer","Le caféier","La canne à sucre","Le cocotier"],
["À table",2,"De quel pays vient la paella ?","L'Espagne","Le Portugal","L'Italie","Le Mexique"],
["À table",2,"Quel pays est le premier producteur mondial de café ?","Le Brésil","La Colombie","Le Vietnam","L'Éthiopie"],
["À table",1,"Quel légume fait pleurer quand on le coupe ?","L'oignon","La carotte","Le poireau","Le radis"],
["À table",2,"De quel pays vient la feta ?","La Grèce","La Turquie","L'Italie","La Bulgarie"],
["À table",1,"Avec quel fruit fait-on le vin ?","Le raisin","La pomme","La prune","La cerise"],
["À table",2,"Quel alcool japonais est fabriqué à partir de riz ?","Le saké","La vodka","Le rhum","Le whisky"],
["À table",2,"Au Royaume-Uni, que sert-on dans un « fish and chips » ?","Du poisson frit et des frites","Des crevettes et du riz","Du poulet et des chips","Des moules et des frites"],
["Culture G",1,"Combien de zéros y a-t-il dans un million ?","6","5","7","9"],
["Culture G",1,"Quelle est la moitié de 50 ?","25","20","15","30"],
["Culture G",2,"Combien font 12 × 12 ?","144","124","122","148"],
["Culture G",2,"Quel chiffre romain vaut 50 ?","L","V","C","D"],
["Culture G",2,"Combien de secondes y a-t-il dans une heure ?","3 600","360","1 200","6 000"],
["Culture G",1,"Dans quelle langue dit-on « gracias » pour dire merci ?","L'espagnol","L'italien","Le portugais","L'allemand"],
["Culture G",2,"Dans quelle langue « arigato » veut-il dire merci ?","Le japonais","Le chinois","Le coréen","Le thaï"],
["Culture G",1,"Combien de lettres compte l'alphabet français ?","26","24","25","28"],
["Culture G",2,"Combien de côtés a un octogone ?","8","6","7","10"],
["Culture G",2,"Quelle forme a le panneau « Stop » ?","Un octogone","Un triangle","Un rond","Un carré"],
["Culture G",1,"Combien de faces a un dé à jouer classique ?","6","4","8","12"],
["Culture G",2,"Quel réseau social a pour logo un fantôme sur fond jaune ?","Snapchat","TikTok","Instagram","WhatsApp"],
["Culture G",2,"Qui a cofondé Apple avec Steve Wozniak ?","Steve Jobs","Bill Gates","Elon Musk","Mark Zuckerberg"],
["Culture G",2,"Quelle entreprise a créé la PlayStation ?","Sony","Nintendo","Microsoft","Sega"],
["Culture G",2,"Combien de cartes compte un jeu classique, sans les jokers ?","52","32","54","48"],
["Culture G",1,"Quelle saison vient juste après l'hiver ?","Le printemps","L'été","L'automne","La mousson"],
["Culture G",2,"Combien de mois de l'année comptent 31 jours ?","7","5","6","8"],
["Culture G",1,"Quel jour fête-t-on Halloween ?","Le 31 octobre","Le 1er novembre","Le 31 décembre","Le 13 octobre"],
["Culture G",2,"Dans quel pays fête-t-on Thanksgiving, en novembre, autour d'une dinde ?","Les États-Unis","Le Royaume-Uni","L'Australie","L'Irlande"],
["Culture G",1,"Comment dit-on « chat » en anglais ?","Cat","Dog","Cow","Rat"]
],
TRI: [
["Fruit ou légume ?","Fruit","Légume",["Pomme","Banane","Fraise","Mangue","Cerise"],["Carotte","Poireau","Épinard","Radis","Brocoli"]],
["Europe ou Asie ?","Europe","Asie",["Portugal","Pologne","Grèce","Norvège","Irlande"],["Japon","Vietnam","Inde","Mongolie","Thaïlande"]],
["Mammifère ou pas ?","Mammifère","Pas mammifère",["Dauphin","Chauve-souris","Baleine","Kangourou","Ornithorynque"],["Requin","Manchot","Crocodile","Pieuvre","Grenouille"]],
["Avant ou après l'an 1900 ?","Avant 1900","Après 1900",["La tour Eiffel","L'invention du téléphone","L'imprimerie de Gutenberg","La Révolution française","La Joconde"],["La télévision","Internet","Le premier pas sur la Lune","Le naufrage du Titanic","Le smartphone"]],
["Ça vole ou ça ne vole pas ?","Ça vole","Ça ne vole pas",["Aigle","Chauve-souris","Libellule","Hélicoptère","Coccinelle"],["Autruche","Manchot","Émeu","Sous-marin","Tortue"]],
["Capitale ou pas ?","Capitale","Pas capitale",["Berlin","Ottawa","Canberra","Lisbonne","Nairobi"],["Sydney","New York","Istanbul","Rio de Janeiro","Barcelone"]],
["Vrai ou faux ?","Vrai","Faux",["Le Soleil est une étoile","Les araignées ne sont pas des insectes","L'Everest est en Asie","Les dauphins respirent de l'air","Un triangle a trois côtés"],["La Lune produit sa propre lumière","Les chauves-souris sont des oiseaux","L'Australie est en Europe","Les poissons respirent avec des poumons","Le Sahara est en Amérique"]],
["Sucré ou salé ?","Sucré","Salé",["Tiramisu","Baklava","Crème brûlée","Churros","Brownie"],["Guacamole","Houmous","Quiche","Paella","Raclette"]],
["Planète ou pas ?","Planète","Pas une planète",["Mars","Neptune","Vénus","Saturne","Mercure"],["La Lune","Le Soleil","Sirius","Andromède","La comète de Halley"]],
["Héros Disney ou pas ?","Disney","Pas Disney",["Simba","Elsa","Woody","Vaiana","Stitch"],["Shrek","Astérix","Pikachu","Mario","Tintin"]],
["Avec une balle ou sans ?","Avec balle","Sans balle",["Handball","Rugby","Tennis","Golf","Water-polo"],["Judo","Natation","Escrime","Aviron","Ski"]],
["Cordes ou vent ?","À cordes","À vent",["Violon","Harpe","Guitare","Contrebasse","Banjo"],["Flûte","Trompette","Saxophone","Clarinette","Harmonica"]],
["Herbivore ou carnivore ?","Herbivore","Carnivore",["Girafe","Koala","Lapin","Zèbre","Hippopotame"],["Lion","Requin blanc","Aigle","Crocodile","Loup"]],
["Afrique ou Amérique du Sud ?","Afrique","Amérique du Sud",["Kenya","Sénégal","Maroc","Ghana","Tanzanie"],["Pérou","Chili","Colombie","Uruguay","Bolivie"]],
["Pair ou impair ?","Pair","Impair",["12","44","68","90","116"],["7","31","59","73","105"]]
],
EST: [
["Quelle est la hauteur de la tour Eiffel, antenne comprise ?",330,"mètres"],
["Combien de marches faut-il monter pour atteindre le sommet de la tour Eiffel ?",1665,"marches"],
["Combien de pays sont membres de l'ONU ?",193,"pays"],
["En quelle année est sorti le tout premier iPhone ?",2007,""],
["Quelle est l'altitude de l'Everest ?",8849,"mètres"],
["Combien de milliers de kilomètres séparent la Terre de la Lune ?",384,"milliers de km"],
["Combien de mois dure la grossesse d'une éléphante ?",22,"mois"],
["Combien de cases compte une grille de sudoku classique ?",81,"cases"],
["En quelle année est sorti le premier film « Toy Story » ?",1995,""],
["En quelle année le Titanic a-t-il coulé ?",1912,""],
["Combien de pays compte l'Union européenne ?",27,"pays"],
["Quelle est la longueur du Nil ?",6650,"kilomètres"],
["Quelle est la température à la surface du Soleil ?",5500,"degrés Celsius"],
["Combien de films compte la saga principale « Harry Potter » ?",8,"films"],
["Combien d'années a duré la guerre de Cent Ans ?",116,"ans"],
["En quelle année est tombé l'Empire romain d'Occident ?",476,""],
["Combien de kilomètres mesure le tour de la Terre à l'équateur ?",40075,"kilomètres"],
["Combien de pièces y a-t-il sur un échiquier au début de la partie ?",32,"pièces"],
["Combien de mètres mesure une piscine olympique ?",50,"mètres"],
["Quelle est la profondeur de la fosse des Mariannes, le point le plus profond des océans ?",10935,"mètres"],
["Combien de minutes dure un match de football, sans les arrêts de jeu ?",90,"minutes"],
["Combien de lunes possède la planète Mars ?",2,"lunes"]
],
CHARS: ["Jteub","Daron","Tarine","Silfrère"],
CHAR_JOIN: ["Jteub débarque ! Planquez le saucisson.","Le Daron est dans la place. Respect aux anciens… et à celui qui paie l'électricité.","Tarine entre en scène ! Mes antennes en frétillent.","Silfrère arrive en maillot. Il va falloir courir, les amis."],
SPELLS: [
["glue","Glue verte","🟢","Ses réponses sont engluées : il faut frotter"],
["glace","Glaçon","🧊","Réponses gelées : 10 tapes pour briser la glace"],
["cafards","Invasion","🐞","6 cafards à écraser avant de répondre"],
["noir","Panne de courant","🔦","Écran noir, une lampe torche au bout du doigt"],
["miroir","Miroir","🔄","Tout est écrit à l'envers"],
["seisme","Séisme","🌋","Les réponses tremblent et changent de place"],
["mini","Rétrécisseur","🔬","Des boutons minuscules et baladeurs"],
["bouclier","Bouclier","🛡️","Pour toi : renvoie le prochain sort à l'envoyeur"]
],
L: {
 "lobby": [
  "Bonsoir la famille ! Ici Gégé le Cafard, en direct de derrière le frigo.",
  "Scannez le code. Je n'ai pas toute la nuit… enfin si, je suis nocturne.",
  "J'ai survécu aux dinosaures, je survivrai bien à vos réponses.",
  "Plus on est de fous, plus il y a de miettes.",
  "Quelqu'un lance la partie depuis son téléphone ? Mes antennes s'impatientent."
 ],
 "join": [
  "{n} entre dans la cuisine !",
  "Tiens, {n} ! Cachez les miettes.",
  "Bienvenue {n} ! Attention où tu marches."
 ],
 "joinx": [
  "Un nouveau joueur entre dans la cuisine !"
 ],
 "intro": [
  "Bienvenue au Grand Tournoi du Cafard ! Plusieurs épreuves, une grande finale, et un seul champion de la cuisine.",
  "C'est parti pour le Grand Tournoi ! Téléphones en main. Les lents finissent sous la pantoufle."
 ],
 "rules": {
  "qcm": "Quiz ! Quatre réponses, une seule bonne. Plus tu réponds vite, plus tu marques.",
  "qcmsp": "Quiz ensorcelé ! Entre deux questions, jetez des sorts à vos adversaires depuis votre téléphone. Tous les coups sont permis.",
  "tri": "Le Grand Tri ! Faites glisser chaque carte à gauche ou à droite, dans la bonne catégorie. Vite, et sans erreur.",
  "course": "La Course des Cafards ! Tapez gauche, droite, gauche, droite, le plus vite possible. Le premier derrière le frigo a gagné.",
  "estim": "Le Juste Chiffre ! Tapez votre estimation. Le plus proche de la vérité rafle la mise.",
  "reflex": "Lumière ! Quand la lumière s'allume, tapez votre écran le plus vite possible. Avant, c'est grillé.",
  "final": "La Grande Finale ! Les deux meilleurs s'affrontent en duel. Le premier à trois points gagne. Les autres, pariez sur votre champion et ensorcelez son adversaire."
 },
 "ans": [
  "Réponse A.",
  "Réponse B.",
  "Réponse C.",
  "Réponse D."
 ],
 "allok": [
  "Tout le monde a bon ! Vous avez triché, avouez.",
  "Carton plein ! Je suis presque fier de vous."
 ],
 "none": [
  "Personne ?! Même mes cousins les cloportes le savaient.",
  "Zéro pointé. Je retourne sous l'évier.",
  "Aïe aïe aïe. On va dire que c'était une question piège."
 ],
 "silent": [
  "Il y a quelqu'un ? Toc toc ?",
  "Personne n'a répondu. Vous étiez partis chercher des chips ?"
 ],
 "fast": [
  "Bravo {n} ! Plus rapide que moi quand on allume la lumière.",
  "{n}, vif comme un cafard sur une miette !",
  "{n} a été le plus rapide. Respect, de la part de mes six pattes."
 ],
 "fastx": [
  "Bien joué ! Vif comme un cafard sur une miette."
 ],
 "lead": [
  "{n} mène la danse.",
  "{n} est en tête. Les autres, on se réveille !",
  "Pour l'instant, c'est {n} qui règne sur la cuisine."
 ],
 "leadx": [
  "Le classement bouge ! Rien n'est joué."
 ],
 "tie": [
  "Égalité en tête ! Ça va se jouer à une antenne près."
 ],
 "charges": [
  "Nouveaux sorts distribués ! Les derniers en reçoivent davantage, c'est cadeau."
 ],
 "tri_win": [
  "{n} trie plus vite que son ombre !",
  "Le roi du rangement, c'est {n}. Ta chambre doit être impeccable."
 ],
 "tri_bad": [
  "Quel bazar ! On dirait le tiroir à couverts."
 ],
 "course_go": [
  "À vos marques… Prêts… Partez !"
 ],
 "course_win": [
  "{n} franchit la ligne en tête ! Quelles pattes !",
  "Victoire de {n} ! Même moi, je ne cours pas si vite."
 ],
 "est_win": [
  "{n} avait le compas dans l'œil !",
  "Le plus proche, c'est {n}. Joli flair."
 ],
 "est_exact": [
  "Pile dessus, {n} ! Tu avais les réponses, ou quoi ?"
 ],
 "est_none": [
  "Personne n'a osé un chiffre. Courageux, mais pas téméraires."
 ],
 "reflex_wait": [
  "Chut… Attendez la lumière…",
  "Pas un geste… La lumière va s'allumer…",
  "Silence dans la cuisine…"
 ],
 "reflex_win": [
  "{n} a les réflexes d'un cafard. C'est un compliment.",
  "{n} le plus rapide ! Un vrai nuisible."
 ],
 "reflex_bad": [
  "Tout le monde grillé ! Quelle bande d'impatients.",
  "Trop lents ! La pantoufle vous a eus."
 ],
 "spell_cast": [
  "{n} jette un sort !",
  "Attention, {n} sort sa baguette !"
 ],
 "spell_castx": [
  "Un sort est jeté !"
 ],
 "spell": {
  "glue": "De la glue verte pour {m} ! Ça va coller.",
  "glace": "{m} est congelé ! Il va falloir briser la glace.",
  "cafards": "Mes cousins envahissent l'écran de {m} !",
  "noir": "Panne de courant chez {m} ! Sors la lampe torche.",
  "miroir": "{m} va devoir lire à l'envers. Bon courage.",
  "seisme": "Ça tremble chez {m} !",
  "mini": "Des boutons minuscules pour {m}. Sors ta loupe."
 },
 "shield_up": [
  "{n} lève son bouclier. Prudent."
 ],
 "shield_hit": [
  "Bouclier ! Le sort repart à l'envoyeur. Bien fait."
 ],
 "fin_intro": [
  "Place à la grande finale ! {n} contre {m}."
 ],
 "fin_introx": [
  "Place à la grande finale ! Que le meilleur gagne."
 ],
 "fin_point": [
  "Point pour {n} !",
  "{n} marque !"
 ],
 "fin_pointx": [
  "Un point de plus dans ce duel !"
 ],
 "fin_none": [
  "Personne ne marque. Vous le faites exprès ?"
 ],
 "fin_match": [
  "Balle de match pour {n} !"
 ],
 "win": [
  "Et le grand gagnant est… {n} ! Tu gagnes le droit de sortir la poubelle.",
  "{n} remporte le Grand Tournoi du Cafard ! Moi, je retourne derrière le frigo.",
  "Victoire de {n} ! Les autres, vous ferez la vaisselle."
 ],
 "winx": [
  "Nous avons un champion ! Les autres, vous ferez la vaisselle."
 ],
 "wintie": [
  "Égalité parfaite au sommet ! Vous partagerez les miettes."
 ],
 "last": [
  "Dernière question de la manche ! Tout peut basculer."
 ],
 "resume": [
  "Me revoilà ! On reprend où on en était."
 ],
 "again": [
  "On remet ça ? Je n'ai rien de prévu avant l'aube."
 ]
}
};
