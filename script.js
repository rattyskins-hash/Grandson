/* GRANDSON ARMOURY — educational museum interactions */
const images = {
    'museum-main': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/National_World_War_II_Museum_exhibit%2C_New_Orleans%2C_January_2023_Firearms.jpg/1280px-National_World_War_II_Museum_exhibit%2C_New_Orleans%2C_January_2023_Firearms.jpg',
    revolver: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/France_service_revolver%2C_Model_1892%2C_8_mm_-_National_World_War_I_Museum_-_Kansas_City%2C_MO_-_DSC07474-black.jpg/960px-France_service_revolver%2C_Model_1892%2C_8_mm_-_National_World_War_I_Museum_-_Kansas_City%2C_MO_-_DSC07474-black.jpg',
    pistol: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Colt%2C_Model_1911_US_Army_Semi-Automatic_Pistol%2C_-WW1-_%2848709059466%29.jpg/960px-Colt%2C_Model_1911_US_Army_Semi-Automatic_Pistol%2C_-WW1-_%2848709059466%29.jpg',
    rifle: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Rifle%2C_bolt_action_%28AM_776242-1%29.jpg/960px-Rifle%2C_bolt_action_%28AM_776242-1%29.jpg',
    shotgun: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Shotgun_%2848708751986%29.jpg/960px-Shotgun_%2848708751986%29.jpg',
    flintlock: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/English_flintlock_blunderbuss.jpeg',
    musket: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Matchlock_Musket_MET_271767.jpg/960px-Matchlock_Musket_MET_271767.jpg',
    military: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/National_World_War_II_Museum_exhibit%2C_New_Orleans%2C_January_2023_Firearms.jpg/1280px-National_World_War_II_Museum_exhibit%2C_New_Orleans%2C_January_2023_Firearms.jpg',
    museum: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Vihorlat_Museum_in_Humenn%C3%A9_-_History_and_art_history_permanent_exhibition_-_Hallway_with_Andr%C3%A1ssy_arms%2C_armour_and_trophy_collection_-_Historic_firearms%2C_17th-19th_century%2C_including_antique_rifles%2C_shotguns%2C_wall_guns_%28October_2026%29.jpg/1280px-thumbnail.jpg',
    target: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Nordic_Field_Shooting_paper_target_17x9.jpg/1280px-Nordic_Field_Shooting_paper_target_17x9.jpg',
    glock17: 'https://upload.wikimedia.org/wikipedia/commons/4/48/Glock_17.JPG',
    p320: 'https://upload.wikimedia.org/wikipedia/commons/3/37/SIG_Sauer_P320_compact_pistol.jpg',
    p365: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/SIG_Sauer_P365_left_side.jpg',
    beretta92: 'https://upload.wikimedia.org/wikipedia/commons/6/60/Beretta-92FS.jpg',
    czp10: 'https://upload.wikimedia.org/wikipedia/commons/0/09/CZ_P-10_C_left.jpg',
    fnscar: 'https://upload.wikimedia.org/wikipedia/commons/3/36/FN_SCAR-L_and_SCAR-H.png',
    hk416: 'https://upload.wikimedia.org/wikipedia/commons/9/92/HK416N.png',
    m4: 'https://upload.wikimedia.org/wikipedia/commons/6/68/PEO_M4_Carbine_RAS_M68_CCO.png',
};
const image = id => images[id];

const firearms = [
    { title: 'Revolver', category: 'Revolvers', era: '19th century–present', aliases: ['hand gun', 'wheel gun', 'six shooter', 'cylinder pistol'], image: 'revolver', imageAlt: 'Model 1892 French service revolver displayed at a museum', intro: 'A repeating handgun category defined by a rotating cylinder that presents successive chambers in line with the barrel.', classification: 'Handgun · revolving cylinder', applications: 'Its history spans civilian life, law enforcement, military service, collecting and regulated target sports.', principle: 'The cylinder rotates between chambers as part of the mechanism, a design that became influential during the 19th century.', fact: 'The revolver helped make reliable multi-shot handguns widely recognizable in the 1800s.', safety: 'Treat all firearms as potentially loaded; safe storage and qualified, supervised education are essential.' },
    { title: 'Semi-automatic pistol', category: 'Semi-automatic pistols', era: 'Late 19th century–present', aliases: ['pistol', 'handgun', 'auto pistol', 'self-loading pistol', 'sidearm'], image: 'pistol', imageAlt: 'Model 1911 US Army semi-automatic pistol in an Auckland Museum collection', intro: 'A handgun category in which the mechanism cycles after each shot while a new round is made ready for a separate trigger press.', classification: 'Handgun · self-loading action', applications: 'Studied in design history and used in regulated sporting disciplines, alongside military and law-enforcement histories.', principle: 'Energy from a fired cartridge operates a mechanism that prepares the firearm for a subsequent shot; the cycle is distinct from fully automatic operation.', fact: 'The late 19th century saw several landmark self-loading pistol designs emerge.', safety: 'Safe handling is learned only through qualified, supervised instruction and adherence to local laws.' },
    { title: 'Bolt-action rifle', category: 'Bolt-action firearms', era: '19th century–present', aliases: ['bolt action', 'bolt gun', 'sniper rifle', 'precision rifle', 'hunting rifle', 'carbine'], image: 'rifle', imageAlt: 'Bolt-action rifle from a museum collection', intro: 'A long-gun category with a manually operated breech mechanism, historically notable for its role in military and sporting development.', classification: 'Long gun · manually operated action', applications: 'Military history, collecting, hunting history and regulated precision-sport disciplines.', principle: 'A manually operated mechanism controls the breech and is associated with a sequence of mechanical actions between shots.', fact: 'Bolt-action designs became widely associated with service rifles of the late 19th and 20th centuries.', safety: 'Any firearm should be regarded as loaded and kept secured; instruction belongs with qualified professionals.' },
    { title: 'Shotgun', category: 'Shotguns', era: '19th century–present', aliases: ['scattergun', 'double barrel', 'break action shotgun', 'pump shotgun', 'semi automatic shotgun', 'sporting shotgun', 'trap shotgun', 'skeet shotgun'], image: 'shotgun', imageAlt: 'Shotgun from the Auckland Museum collection', intro: 'A long-gun category historically associated with smoothbore barrels and several distinct sporting and utility traditions.', classification: 'Long gun · commonly smoothbore', applications: 'Clay-target disciplines, sporting history, collecting and historical military contexts.', principle: 'Shotguns are designed around shotshell cartridges, which differ in construction and historical use from typical metallic cartridges.', fact: 'Trap and skeet shooting became established clay-target sports with international competition.', safety: 'Equipment and ammunition require correct professional supervision; follow range rules, laws and secure-storage standards.' },
    { title: 'Flintlock firearm', category: 'Historical', era: '17th–19th century', aliases: ['flintlock', 'flint lock', 'blunderbuss', 'muzzleloader', 'muzzle loading firearm'], image: 'flintlock', imageAlt: 'English flintlock blunderbuss, a historical firearm', intro: 'A landmark ignition system of the early modern period, recognizable by its flint-and-steel mechanism.', classification: 'Historical ignition system · muzzle-loading arms', applications: 'Military history, museum collections, reenactment and the study of early modern engineering.', principle: 'A flint striking steel produced sparks; this represented a significant change in ignition technology, described here for historical context only.', fact: 'Flintlock systems remained influential for generations before percussion ignition gained prominence.', safety: 'Antique arms may remain hazardous regardless of age or appearance; leave inspection and handling to qualified experts.' },
    { title: 'Matchlock musket', category: 'Historical', era: '15th–17th century', aliases: ['matchlock', 'match lock', 'musket', 'arquebus', 'hand cannon', 'muzzleloader'], image: 'musket', imageAlt: 'Matchlock musket in the Metropolitan Museum of Art collection', intro: 'One of the earliest widely adopted firearm ignition systems, marking a transition toward organized early-modern infantry arms.', classification: 'Historical long gun · muzzle-loading', applications: 'Early-modern military history, museum study and material-culture research.', principle: 'Its ignition system used a mechanically held slow match, a broad design concept that predates later self-contained ignition systems.', fact: 'Matchlock firearms influenced military organization as well as arms design.', safety: 'Historical firearms are not inert objects; professional conservation and supervised handling are vital.' },
    { title: 'Service rifle', category: 'Military firearms', era: '20th century–present', aliases: ['service rifle', 'military rifle', 'battle rifle', 'assault rifle', 'military carbine', 'AK-47', 'AK47', 'Kalashnikov', 'M16', 'M-16', 'AR-15', 'AR15'], image: 'military', imageAlt: 'Firearms displayed in the National World War II Museum', intro: 'A broad historical classification for rifles adopted as standard military equipment, including battle rifles, assault rifles and modern carbines.', classification: 'Military long gun · varied mechanisms', applications: 'Military technology, industrial history, collecting and museum study.', principle: 'Military rifle designs vary by action, ammunition and intended role; this archive presents their context without operating instructions.', fact: 'Service rifles reflect changing materials, manufacturing methods and national defense policy.', safety: 'Military firearms are subject to jurisdiction-specific controls; consult relevant authorities and qualified professionals.' },
    { title: 'Sporting rifle', category: 'Rifles', era: '19th century–present', aliases: ['sporting rifle', 'target rifle', 'hunting rifle', 'deer rifle', 'small-bore rifle', 'competition rifle'], image: 'rifle', imageAlt: 'Bolt-action rifle from a museum collection', intro: 'A broad classification covering rifles designed for civilian sporting contexts and regulated competition.', classification: 'Long gun · multiple action types', applications: 'Target sports, collecting and the history of civilian manufacturing.', principle: 'Sporting rifles span a variety of actions and are classified by design and applicable regulations.', fact: 'Modern sporting disciplines use detailed rules that specify equipment and competition conditions.', safety: 'Sporting participation requires certified instruction, approved facilities, protective equipment and legal compliance.' },
    { title: 'Submachine gun', category: 'Military firearms', era: '20th century–present', aliases: ['submachine gun', 'sub machine gun', 'SMG', 'machine pistol', 'personal defense weapon', 'MP5', 'Uzi'], image: 'military', imageAlt: 'Compact military firearms displayed in a museum', intro: 'A compact firearm historically designed to use pistol-caliber ammunition and serve military or security roles.', classification: 'Military firearm · compact automatic design', applications: 'Military, security and historical collection contexts, with strict civilian controls in many jurisdictions.', principle: 'This entry summarizes classification and history; specific operation and employment are outside this educational archive.', fact: 'Submachine guns became prominent in 20th-century close-range military operations.', safety: 'Possession and use are heavily regulated. Follow applicable law and qualified institutional instruction.' },
    { title: 'Machine gun', category: 'Military firearms', era: '19th century–present', aliases: ['machine gun', 'light machine gun', 'LMG', 'medium machine gun', 'heavy machine gun', 'HMG', 'belt fed'], image: 'military', imageAlt: 'Military firearms displayed in a museum', intro: 'A weapon designed for automatic or sustained fire, usually supported or mounted and fed by a high-capacity mechanism.', classification: 'Military firearm · automatic or sustained-fire design', applications: 'Military and museum-history contexts, subject to strict legal controls in nearly every jurisdiction.', principle: 'Machine guns are grouped by role and support method rather than a single mechanism; operational detail is excluded.', fact: 'Machine guns transformed 19th- and 20th-century battlefield organization and defensive doctrine.', safety: 'Ownership and handling are regulated institutional matters requiring expert supervision.' },
    { title: 'Lever-action rifle', category: 'Rifles', era: '19th century–present', aliases: ['lever action', 'lever gun', 'cowboy rifle', 'western rifle', 'Winchester'], image: 'rifle', imageAlt: 'Historic lever-action rifle in a museum collection', intro: 'A repeating rifle operated by a lever that is part of the firearm frame and trigger assembly.', classification: 'Long gun · lever-operated repeating action', applications: 'Western and frontier history, sport, hunting and collecting.', principle: 'The lever cycles the firearm mechanism and is central to its recognizable historical design.', fact: 'Lever-action rifles became closely associated with late-19th-century civilian and frontier history.', safety: 'Follow all standard firearm safety rules and seek professional instruction for handling or storage.' },
    { title: 'Percussion firearm', category: 'Historical', era: '19th century', aliases: ['percussion', 'caplock', 'percussion rifle', 'percussion pistol', 'cap and ball'], image: 'flintlock', imageAlt: 'Historical percussion firearm from a museum collection', intro: 'A firearm category using a percussion cap rather than an external flint or slow match to ignite the propellant.', classification: 'Historical ignition system · percussion', applications: 'Civil War, frontier, hunting and museum history.', principle: 'The percussion cap was a major step between flintlock and self-contained cartridges.', fact: 'Percussion systems were widely adopted during the 19th century before metallic cartridges became dominant.', safety: 'Antique and replica arms require professional inspection and responsible storage.' },
    { title: 'Derringer', category: 'Semi-automatic pistols', era: '19th century–present', aliases: ['derringer', 'pocket pistol', 'pepperbox', 'pocket gun'], image: 'pistol', imageAlt: 'Small historical handgun in a museum collection', intro: 'A small, compact handgun historically associated with civilian carry and short barrel configurations.', classification: 'Handgun · compact pocket arm', applications: 'Collecting, early personal-defense history and museum classification.', principle: 'Modern usage varies and it may describe small pistols of several operating mechanisms.', fact: 'Small pocket pistols were important in civilian 19th-century firearm history.', safety: 'Do not rely on size as a safety feature; use licensed professional instruction and secure storage.' },
    { title: 'Air gun', category: 'Rifles', era: '16th century–present', aliases: ['airgun', 'air gun', 'air rifle', 'pellet gun', 'bb gun', 'pneumatic rifle'], image: 'target', imageAlt: 'A target used in regulated shooting sports', intro: 'A gun that uses compressed air or gas to launch a projectile and is used in target sports and pest control.', classification: 'Pneumatic or gas-powered gun · sporting equipment', applications: 'Target shooting, hunting and sporting traditions where permitted.', principle: 'Air guns use stored mechanical or gas pressure instead of a cartridge propellant system.', fact: 'Air-powered guns predate many of the cartridge firearms associated with the 19th century.', safety: 'Air guns can cause serious injury and should be treated like firearms at an approved range.' },
    { title: 'Assault rifle', category: 'Military firearms', era: '20th century–present', aliases: ['assault rifle', 'assault gun', 'select-fire rifle', 'service rifle', 'AK-47', 'AKM', 'AK-74', 'M16', 'AR-15', 'Steyr AUG', 'FN FAL'], image: 'military', imageAlt: 'Military rifle exhibit in a national museum', intro: 'A military shoulder-fired rifle category associated with a magazine-fed, select-fire design and intermediate-caliber ammunition.', classification: 'Military rifle · magazine-fed shoulder weapon', applications: 'Military service and closely regulated institutional use, with museum and historical study as the main civilian context.', principle: 'The term describes a military classification and has legal, political and historical meanings that vary by jurisdiction.', fact: 'Assault rifles emerged in the mid-20th century as a bridge between traditional rifles and submachine guns.', safety: 'Ownership and use are strictly regulated in many places. Follow law and qualified professional instruction.' },
    { title: 'Battle rifle', category: 'Military firearms', era: '20th century–present', aliases: ['battle rifle', 'full power rifle', 'FAL', 'FN FAL', 'G3', 'M14'], image: 'military', imageAlt: 'Historic military rifle in a museum collection', intro: 'A military rifle category that historically used full-power service cartridges and was commonly issued as a general infantry arm.', classification: 'Military rifle · full-power service cartridge', applications: 'Military history, service collections and specialist historical study.', principle: 'The category is distinguished by historical role and cartridge class rather than a single design or mechanism.', fact: 'Battle rifles were widely issued before many armies shifted toward smaller intermediate cartridges.', safety: 'Military firearms are subject to strict controls and should only be handled in authorized, supervised settings.' },
    { title: 'Sniper rifle', category: 'Rifles', era: '19th century–present', aliases: ['sniper rifle', 'precision rifle', 'marksman rifle', 'long range rifle', 'M24', 'Accuracy International'], image: 'rifle', imageAlt: 'Precision rifle on display in a museum', intro: 'A precision-oriented long gun used to support accuracy-focused military or sporting roles and selected for consistency over standard models.', classification: 'Long gun · precision-oriented rifle', applications: 'Military sharpshooting, regulated precision sports and historical or museum study.', principle: 'The category emphasizes accuracy, optics and careful configuration rather than a universal mechanical design.', fact: 'Dedicated military sniper rifles developed from the close relationship between precision shooting and service rifles.', safety: 'Precision firearms require trained supervision, certified ranges and full legal compliance.' },
    { title: 'Designated marksman rifle', category: 'Rifles', era: 'Late 20th century–present', aliases: ['designated marksman rifle', 'DMR', 'marksman rifle', 'M14 DMR', 'Squad Designated Marksman Rifle', 'SDMR'], image: 'rifle', imageAlt: 'Modern marksman rifle from a museum-style military exhibit', intro: 'A rifle configured to extend accurate fire support between ordinary infantry rifles and specialized sniper systems.', classification: 'Long gun · marksman-support role', applications: 'Military organizational and equipment history, institutional collections and specialist study.', principle: 'The designation describes a role within a force organization, while the underlying rifle may share many features with other categories.', fact: 'Designated marksman rifles became more prominent as armies adapted squads for longer-range engagements.', safety: 'This category is heavily regulated and should be studied through museums or authorized institutions.' },
    { title: 'Personal defense weapon', category: 'Military firearms', era: 'Late 20th century–present', aliases: ['personal defense weapon', 'PDW', 'compact submachine gun', 'P90', 'MP7', 'FN P90', 'HK MP7'], image: 'military', imageAlt: 'Compact military weapon exhibit in a museum', intro: 'A compact weapon category designed to give selected personnel a more portable option than a conventional rifle or submachine gun.', classification: 'Compact military firearm · specialist role', applications: 'Military, security and specialist institutional history, with strict civilian controls.', principle: 'Personal defense weapon is a role-based term that can cover several small weapon designs and ammunition types.', fact: 'The category grew from concerns about personnel who are armed but unlikely to carry a full-size rifle.', safety: 'Follow applicable law and institutional safety requirements; no civilian handling guidance is provided.' },
    { title: 'Carbine', category: 'Rifles', era: '16th century–present', aliases: ['carbine', 'short rifle', 'riding carbine', 'M1 carbine', 'M4 carbine', 'compact rifle'], image: 'rifle', imageAlt: 'Short-barreled military rifle in a museum collection', intro: 'A shorter and generally more portable rifle or rifle-length weapon category developed for cavalry and personnel needing compact equipment.', classification: 'Long gun · compact configuration', applications: 'Military history, equestrian history, police and security collections, sport and collecting.', principle: 'A carbine is defined in part by reduced overall length; design, action and cartridge vary widely.', fact: 'The term originated in the firearms carried by cavalry and has remained useful for compact modern designs.', safety: 'Compact size does not reduce risk. Use secure storage, approved ranges and professional instruction.' },
    { title: 'Multiple-barrel firearm', category: 'Historical', era: '16th century–present', aliases: ['multiple-barrel firearm', 'multi barrel gun', 'double rifle', 'double barrel rifle', 'pepperbox', 'volley gun', 'Gatling gun'], image: 'flintlock', imageAlt: 'Historical multiple-barrel firearm in a museum', intro: 'A broad historical category containing firearms with two or more barrels or parallel firing groups, ranging from sporting arms to early rapid-fire mechanisms.', classification: 'Historical or sporting firearm · multiple barrels', applications: 'Museum study, collecting, hunting history and the development of early automatic-fire concepts.', principle: 'Multiple-barrel designs use parallel barrels or rotating barrel groups and vary greatly between periods.', fact: 'Some early rapid-fire and volley-fire concepts used multiple barrels before modern machine-gun mechanisms became dominant.', safety: 'Historical, sporting and modern examples require expert handling and jurisdiction-specific compliance.' },
    { title: 'Grenade launcher', category: 'Military firearms', era: '20th century–present', aliases: ['grenade launcher', 'rifle grenade launcher', 'under-barrel grenade launcher', 'standalone grenade launcher', 'M203', 'M79'], image: 'military', imageAlt: 'Military equipment exhibit in a museum', intro: 'A weapon category designed to launch explosive or signaling grenades rather than conventional bullets.', classification: 'Military launcher · indirect or line-of-sight delivery system', applications: 'Military and specialist institutional history, museum collections and equipment classification.', principle: 'Launcher categories differ by mounting and ammunition role; this archive provides no loading or employment information.', fact: 'Grenade-launching methods developed from handheld and rifle-mounted concepts into dedicated systems.', safety: 'Grenade launchers and ammunition are highly regulated and dangerous, requiring authorized institutional supervision.' },
    { title: 'Anti-materiel rifle', category: 'Military firearms', era: '20th century–present', aliases: ['anti-materiel rifle', 'anti material rifle', 'anti-tank rifle', 'large caliber rifle', 'Barrett M82', 'M82', 'Boys anti-tank rifle'], image: 'rifle', imageAlt: 'Large military rifle in a museum collection', intro: 'A heavy, long-range rifle category developed to engage equipment or hardened targets rather than conventional personnel.', classification: 'Military long gun · heavy-caliber specialist rifle', applications: 'Modern military history, museum collections and specialist institutional study.', principle: 'The category varies substantially across periods and should not be confused with conventional sniper or sporting rifles.', fact: 'Early anti-materiel and anti-tank rifles appeared around the Second World War when lightly protected vehicles were a major concern.', safety: 'These specialist firearms are strictly regulated and require trained institutional handling and approved facilities.' },
    { title: 'Underwater firearm', category: 'Military firearms', era: '20th century–present', aliases: ['underwater firearm', 'underwater gun', 'spear gun', 'APS underwater rifle', 'dragunov underwater rifle'], image: 'military', imageAlt: 'Specialist military equipment in a museum exhibit', intro: 'A specialist weapon category designed to operate while submerged, usually using a dart or unique projectile rather than standard rifle ammunition.', classification: 'Specialist military firearm · underwater propulsion system', applications: 'Naval and special-operations history, technical museums and specialist collection study.', principle: 'Conventional ammunition behavior changes underwater, so specialist projectile and barrel designs are used in this category.', fact: 'Underwater firearms are rare systems developed for a limited set of military and engineering requirements.', safety: 'These devices are institutional and regulated equipment, not recreational sporting arms.' }
];

const modernModels = [
    { title: 'Glock 17', manufacturer: 'Glock', category: 'Handguns', origin: 'Austria', introduced: 1982, era: '1980s–present', aliases: ['g17', 'glock 17 gen 5', 'glock seventeen'], image: 'glock17', imageAlt: 'Glock 17 pistol photographed by Sprenger', imageSource: 'https://commons.wikimedia.org/wiki/File:Glock_17.JPG', imageCredit: 'Sprenger · Public domain', intro: 'A widely recognized full-size service pistol that helped popularize polymer-framed handguns.', classification: 'Semi-automatic, striker-fired pistol', principle: 'A polymer frame and striker-fired action are defining characteristics of this model family.', applications: 'Austrian-designed handgun adopted by police and military organizations in numerous countries.', fact: 'The Glock 17 was the first model in a family that expanded across multiple sizes and configurations.', safety: 'This identification entry is educational only; handling, ownership and storage are subject to local law.', designOverview: 'Full-size polymer-frame pistol with a striker-fired operating classification.', background: 'Introduced in Austria in the early 1980s, it became a notable modern service-pistol design.', related: ['Glock 19', 'Smith & Wesson M&P 2.0'] },
    { title: 'Glock 19', manufacturer: 'Glock', category: 'Handguns', origin: 'Austria', introduced: 1988, era: '1980s–present', aliases: ['g19', 'glock nineteen'], image: 'glock17', imageAlt: 'Glock 17 photograph used as an illustrative image for the related Glock 19 model family', imageSource: 'https://commons.wikimedia.org/wiki/File:Glock_17.JPG', imageCredit: 'Illustrative family image: Sprenger · Public domain', intro: 'A compact member of Glock’s service-pistol family, designed as a smaller-format counterpart to the Glock 17.', classification: 'Semi-automatic, striker-fired pistol', principle: 'Shares the family’s polymer-frame and striker-fired design approach in a compact format.', applications: 'Used internationally in law-enforcement, military and civilian contexts, subject to jurisdiction-specific rules.', fact: 'The Glock 19 is commonly described as a compact sibling of the original Glock 17.', safety: 'This identification entry is educational only; handling, ownership and storage are subject to local law.', designOverview: 'Compact polymer-frame pistol in the Glock striker-fired family.', background: 'Introduced later than the Glock 17, it extends the same basic model family into a smaller size class.', related: ['Glock 17'] },
    { title: 'SIG Sauer P320', manufacturer: 'SIG Sauer', category: 'Handguns', origin: 'Switzerland / United States', introduced: 2014, era: '2010s–present', aliases: ['p320', 'sig p320', 'm17', 'm18'], image: 'p320', imageAlt: 'SIG Sauer P320 compact pistol photographed by Rouven74', imageSource: 'https://commons.wikimedia.org/wiki/File:SIG_Sauer_P320_compact_pistol.jpg', imageCredit: 'Rouven74 · CC BY-SA 4.0', intro: 'A modular service-pistol family with interchangeable grip modules and several size variants.', classification: 'Semi-automatic, striker-fired pistol', principle: 'A modular chassis-based design distinguishes the P320 family from many conventional service pistols.', applications: 'Adopted in several military, law-enforcement and civilian roles; model configurations vary by contract and market.', fact: 'A variant of the P320 was selected as the U.S. military’s M17/M18 service pistol.', safety: 'This identification entry is educational only; handling, ownership and storage are subject to local law.', designOverview: 'Modular striker-fired pistol family with multiple frame and slide sizes.', background: 'Developed by SIG Sauer and introduced in the 2010s, the platform is known for its modular approach.', related: ['SIG Sauer P365'] },
    { title: 'SIG Sauer P365', manufacturer: 'SIG Sauer', category: 'Handguns', origin: 'United States', introduced: 2018, era: '2010s–present', aliases: ['p365', 'sig p365', 'p365 xl'], image: 'p365', imageAlt: 'SIG Sauer P365 photographed by Oleg Volk', imageSource: 'https://commons.wikimedia.org/wiki/File:SIG_Sauer_P365_left_side.jpg', imageCredit: 'Oleg Volk · verify attribution and license on Commons file page', intro: 'A compact, striker-fired pistol family developed for a small form factor and expanded through multiple model variants.', classification: 'Semi-automatic, striker-fired pistol', principle: 'The P365 family applies a compact polymer-frame layout to a modern striker-fired design.', applications: 'A civilian-market product family with versions used in several professional contexts.', fact: 'The P365 name has expanded to include several variants with different sizes and feature sets.', safety: 'This identification entry is educational only; handling, ownership and storage are subject to local law.', designOverview: 'Compact polymer-frame pistol family with a striker-fired operating classification.', background: 'Introduced in 2018, the P365 family became a prominent modern compact-pistol line.', related: ['SIG Sauer P320'] },
    { title: 'Beretta 92FS', manufacturer: 'Beretta', category: 'Handguns', origin: 'Italy', introduced: 1983, era: '1980s–present', aliases: ['92fs', 'beretta 92', 'm9', 'beretta nine two'], image: 'beretta92', imageAlt: 'Beretta 92FS photographed by Picanox', imageSource: 'https://commons.wikimedia.org/wiki/File:Beretta-92FS.jpg', imageCredit: 'Picanox · CC BY-SA 4.0', intro: 'A full-size Italian service-pistol model recognized for its distinctive open-slide design and long service history.', classification: 'Semi-automatic, double-action/single-action pistol', principle: 'Its open-slide profile and double-action/single-action trigger system are common points of identification.', applications: 'Used by military and law-enforcement organizations internationally, including a U.S. service variant.', fact: 'A variant of the 92FS family served as the U.S. M9 sidearm for decades.', safety: 'This identification entry is educational only; handling, ownership and storage are subject to local law.', designOverview: 'Full-size metal-frame pistol with a double-action/single-action classification.', background: 'Designed and manufactured in Italy, the 92 family became one of Beretta’s best-known modern handgun lines.', related: ['SIG Sauer P320'] },
    { title: 'CZ P-10 C', manufacturer: 'CZ', category: 'Handguns', origin: 'Czech Republic', introduced: 2017, era: '2010s–present', aliases: ['cz p10', 'p-10 c', 'cz p 10', 'p10c'], image: 'czp10', imageAlt: 'CZ P-10 C photographed by Orel, Wikimedia Commons', imageSource: 'https://commons.wikimedia.org/wiki/File:CZ_P-10_C_left.jpg', imageCredit: 'Orel · see Commons file page for license', intro: 'A compact polymer-frame pistol from the Czech manufacturer CZ, part of its modern striker-fired lineup.', classification: 'Semi-automatic, striker-fired pistol', principle: 'The P-10 C combines a polymer frame with a striker-fired action in a compact service-pistol format.', applications: 'Available for civilian sporting and professional markets, subject to local regulation.', fact: 'The P-10 line includes compact and full-size variants.', safety: 'This identification entry is educational only; handling, ownership and storage are subject to local law.', designOverview: 'Compact, polymer-frame, striker-fired pistol.', background: 'Introduced in 2017, the P-10 C marked CZ’s entry into a competitive modern striker-fired category.', related: ['Glock 19'] },
    { title: 'FN SCAR', manufacturer: 'FN Herstal', category: 'Rifles', origin: 'Belgium', introduced: 2009, era: '2000s–present', aliases: ['scar-l', 'scar-h', 'fn scar 16', 'fn scar 17'], image: 'fnscar', imageAlt: 'FN SCAR-L and SCAR-H rifles in a U.S. military public-domain image', imageSource: 'https://commons.wikimedia.org/wiki/File:FN_SCAR-L_and_SCAR-H.png', imageCredit: 'United States Special Operations Command · Public domain', intro: 'A family of modular military rifles developed by Belgian manufacturer FN Herstal for a U.S. special operations program.', classification: 'Selective-fire military rifle family', principle: 'The SCAR line is characterized by a modular architecture and multiple model variants.', applications: 'Developed for military service and primarily encountered in military, museum and institutional contexts.', fact: 'SCAR-L and SCAR-H labels distinguish two main rifle variants in the family.', safety: 'Military variants are highly regulated; this entry is limited to historical and classification information.', designOverview: 'Modern modular rifle family with light and heavy variants.', background: 'The SCAR program began in the 2000s and led to a family of rifles made by FN Herstal.', related: ['HK416', 'M4 Carbine', 'AK-12'] },
    { title: 'Heckler & Koch HK416', manufacturer: 'Heckler & Koch', category: 'Rifles', origin: 'Germany', introduced: 2004, era: '2000s–present', aliases: ['hk416', 'hk 416', 'hk416n'], image: 'hk416', imageAlt: 'Norwegian Army Heckler & Koch HK416N displayed in a Wikimedia Commons photograph', imageSource: 'https://commons.wikimedia.org/wiki/File:HK416N.png', imageCredit: 'Dybdal · see Commons file page for license', intro: 'A modern rifle platform developed by Heckler & Koch and adopted by several military and law-enforcement organizations.', classification: 'Selective-fire military rifle family', principle: 'The HK416 is a gas-operated rifle platform within the broader family of modern military service rifles.', applications: 'Military and law-enforcement service, along with institutional and historical study.', fact: 'The HK416N variant has been adopted by the Norwegian Armed Forces.', safety: 'Military variants are highly regulated; this entry is limited to historical and classification information.', designOverview: 'Modern gas-operated service rifle with multiple national and model variants.', background: 'Developed in Germany during the early 2000s, the HK416 has been adopted by several armed forces.', related: ['FN SCAR', 'M4 Carbine'] },
    { title: 'M4 Carbine', manufacturer: 'Colt / U.S. Government', category: 'Rifles', origin: 'United States', introduced: 1994, era: '1990s–present', aliases: ['m4', 'm4 carbine', 'colt m4'], image: 'm4', imageAlt: 'M4 carbine photographed for the U.S. Army PEO Soldier program', imageSource: 'https://commons.wikimedia.org/wiki/File:PEO_M4_Carbine_RAS_M68_CCO.png', imageCredit: 'PEO Soldier · see Commons file page for license', intro: 'A compact service-rifle platform developed for U.S. military use and closely related to the M16 family.', classification: 'Selective-fire military carbine', principle: 'The M4 is a compact member of a broader service-rifle family and has appeared in numerous institutional configurations.', applications: 'U.S. military service and military history; civilian variants are legally distinct and jurisdiction-dependent.', fact: 'The M4 became the U.S. Army’s standard carbine in the 1990s.', safety: 'Military variants are highly regulated; this entry is limited to historical and classification information.', designOverview: 'Compact service rifle platform developed from the M16 family.', background: 'Adopted by the U.S. military in the 1990s, the M4 became a widely recognized service carbine.', related: ['HK416', 'FN SCAR', 'AK-12'] },
    { title: 'AK-12', manufacturer: 'Kalashnikov Concern', category: 'Rifles', origin: 'Russia', introduced: 2018, era: '2010s–present', aliases: ['ak12', 'kalashnikov ak-12', 'kalashnikov ak12'], image: 'military', imageAlt: 'Museum display of modern and historical military firearms; illustrative image for the AK-12 entry', imageSource: 'https://commons.wikimedia.org/wiki/File:National_World_War_II_Museum_exhibit,_New_Orleans,_January_2023_Firearms.jpg', imageCredit: 'Kevin O’Brien · CC BY-SA 2.0 · illustrative military collection photo', intro: 'A modern Russian service-rifle design in the Kalashnikov family, adopted by Russian military forces.', classification: 'Selective-fire military rifle family', principle: 'The AK-12 is a contemporary member of a long-running rifle design family with several model revisions.', applications: 'Military service and institutional historical study.', fact: 'The AK-12 entered Russian service in the late 2010s after several development iterations.', safety: 'Military variants are highly regulated; this entry is limited to historical and classification information.', designOverview: 'Modern service-rifle design within the Kalashnikov family.', background: 'Developed in Russia as a contemporary military rifle, the AK-12 reflects a new generation of the Kalashnikov line.', related: ['FN SCAR', 'M4 Carbine'] },
    { title: 'Remington 870', manufacturer: 'Remington', category: 'Shotguns', origin: 'United States', introduced: 1950, era: '1950s–present', aliases: ['870', 'remington model 870', 'remington pump shotgun'], image: 'shotgun', imageAlt: 'Museum photograph of a sporting shotgun, shown as an illustrative image for the Remington 870 entry', imageSource: 'https://commons.wikimedia.org/wiki/File:Shotgun_(48708751986).jpg', imageCredit: 'Auckland Museum Collections · CC BY 2.0 · illustrative shotgun photo', intro: 'A long-running pump-action shotgun family used in sporting, civilian, law-enforcement and military contexts.', classification: 'Pump-action shotgun', principle: 'The model is classified by its manually cycled pump-action design; configurations vary by intended role.', applications: 'Sporting, hunting, law-enforcement, military and collecting contexts, subject to local law.', fact: 'Introduced in 1950, the Remington 870 became one of the most widely produced shotgun families.', safety: 'Shotguns require lawful ownership, secure storage and qualified safety instruction.', designOverview: 'Pump-action shotgun family available in numerous sporting and professional configurations.', background: 'Designed in the United States and introduced in 1950, the 870 has a long manufacturing history.', related: ['Benelli M4'] },
    { title: 'Benelli M4', manufacturer: 'Benelli', category: 'Shotguns', origin: 'Italy', introduced: 1998, era: '1990s–present', aliases: ['m4 super 90', 'benelli m4 super 90'], image: 'shotgun', imageAlt: 'Museum photograph of a sporting shotgun, shown as an illustrative image for the Benelli M4 entry', imageSource: 'https://commons.wikimedia.org/wiki/File:Shotgun_(48708751986).jpg', imageCredit: 'Auckland Museum Collections · CC BY 2.0 · illustrative shotgun photo', intro: 'A semi-automatic shotgun platform developed by Benelli and adopted for military and law-enforcement service.', classification: 'Semi-automatic shotgun', principle: 'The M4 is a semi-automatic design in Benelli’s line of sporting and professional shotguns.', applications: 'Military, law-enforcement, sporting and collecting contexts; regulations vary by jurisdiction.', fact: 'The M4 was adopted by the U.S. Marine Corps as the M1014 Joint Service Combat Shotgun.', safety: 'Shotguns require lawful ownership, secure storage and qualified safety instruction.', designOverview: 'Semi-automatic shotgun platform with sporting and institutional variants.', background: 'Designed in Italy by Benelli, the M4 entered military service in the late 1990s.', related: ['Remington 870'] },
    { title: 'Smith & Wesson M&P 2.0', manufacturer: 'Smith & Wesson', category: 'Handguns', origin: 'United States', introduced: 2017, era: '2010s–present', aliases: ['m&p 2.0', 'smith and wesson m&p', 'smith & wesson m&p', 'mp 2.0'], image: 'pistol', imageAlt: 'Museum photograph of a Colt 1911 pistol, shown as an illustrative handgun image for the Smith & Wesson M&P entry', imageSource: 'https://commons.wikimedia.org/wiki/File:Colt,_Model_1911_US_Army_Semi-Automatic_Pistol,_-WW1-_(48709059466).jpg', imageCredit: 'Auckland Museum Collections · CC BY 2.0 · illustrative handgun photo', intro: 'A modern polymer-frame, striker-fired pistol family from the U.S. manufacturer Smith & Wesson.', classification: 'Semi-automatic, striker-fired pistol', principle: 'The M&P 2.0 line uses a polymer frame and striker-fired design across multiple sizes and configurations.', applications: 'Civilian sporting, law-enforcement and military contexts, subject to local regulation.', fact: 'The M&P name stands for Military & Police and continues a long-running company branding lineage.', safety: 'This identification entry is educational only; handling, ownership and storage are subject to local law.', designOverview: 'Polymer-frame striker-fired pistol family made in several sizes.', background: 'Introduced in 2017 as an updated generation of Smith & Wesson’s M&P pistol line.', related: ['Glock 17', 'Glock 19'] },
    { title: 'Steyr AUG', manufacturer: 'Steyr Arms', category: 'Rifles', origin: 'Austria', introduced: 1978, era: '1970s–present', aliases: ['aug', 'steyr aug', 'stg 77'], image: 'hk416', imageAlt: 'Photograph of a Heckler & Koch rifle, shown as an illustrative modern rifle image for the Steyr AUG entry', imageSource: 'https://commons.wikimedia.org/wiki/File:HK416N.png', imageCredit: 'Dybdal · see Commons file page for license · illustrative rifle photo', intro: 'An Austrian rifle family recognized for its bullpup configuration and modular design.', classification: 'Selective-fire military rifle family', principle: 'The bullpup layout places the action behind the trigger group, resulting in a compact overall form.', applications: 'Military and law-enforcement service, sport in some markets, and historical study.', fact: 'The AUG was adopted by the Austrian Armed Forces as the StG 77 in the late 1970s.', safety: 'Military variants are highly regulated; this entry is limited to historical and classification information.', designOverview: 'Bullpup rifle design with modular components and several variants.', background: 'Developed in Austria during the 1970s, the AUG became one of the best-known bullpup rifle families.', related: ['FN SCAR', 'HK416'] },
    { title: 'IWI Tavor X95', manufacturer: 'Israel Weapon Industries', category: 'Rifles', origin: 'Israel', introduced: 2009, era: '2000s–present', aliases: ['tavor', 'x95', 'tavor x95', 'iwi tavor'], image: 'fnscar', imageAlt: 'Photograph of FN SCAR rifles, shown as an illustrative modern rifle image for the IWI Tavor entry', imageSource: 'https://commons.wikimedia.org/wiki/File:FN_SCAR-L_and_SCAR-H.png', imageCredit: 'United States Special Operations Command · Public domain · illustrative rifle photo', intro: 'A compact Israeli rifle family built around a bullpup configuration and designed for military service.', classification: 'Selective-fire bullpup rifle family', principle: 'The bullpup layout positions the action behind the trigger and supports a compact overall rifle length.', applications: 'Military and institutional service, with limited sporting-market availability depending on local law.', fact: 'The X95 is a compact development within the wider Tavor family.', safety: 'Military variants are highly regulated; this entry is limited to historical and classification information.', designOverview: 'Compact bullpup rifle family designed for military and institutional use.', background: 'Developed by Israel Weapon Industries, the X95 entered service in the 2000s.', related: ['Steyr AUG', 'FN SCAR'] },
    { title: 'MP5', manufacturer: 'Heckler & Koch', category: 'Submachine Guns', origin: 'Germany', introduced: 1966, era: '1960s–present', aliases: ['hk mp5', 'heckler koch mp5'], image: 'military', imageAlt: 'Museum display of firearms, illustrative image for the Heckler & Koch MP5 entry', imageSource: 'https://commons.wikimedia.org/wiki/File:National_World_War_II_Museum_exhibit,_New_Orleans,_January_2023_Firearms.jpg', imageCredit: 'Kevin O’Brien · CC BY-SA 2.0 · illustrative collection photo', intro: 'A German submachine-gun family recognized internationally through decades of police and military service.', classification: 'Submachine gun · military and law-enforcement classification', principle: 'The MP5 is a compact, shoulder-fired firearm family developed for institutional use.', applications: 'Military, police and historical collection contexts; civilian ownership is restricted in many jurisdictions.', fact: 'The MP5 was adopted by numerous law-enforcement and military organizations around the world.', safety: 'This category is highly regulated; the entry is limited to historical identification and context.', designOverview: 'Compact submachine-gun family made in multiple institutional configurations.', background: 'Developed by Heckler & Koch in Germany, the MP5 entered service in the 1960s.', related: ['Personal defense weapon'] },
    { title: 'M249 light machine gun', manufacturer: 'FN Herstal', category: 'Machine Guns', origin: 'Belgium / United States', introduced: 1984, era: '1980s–present', aliases: ['m249', 'saw', 'fn minimi', 'light machine gun'], image: 'military', imageAlt: 'Museum display of military firearms, illustrative image for the M249 entry', imageSource: 'https://commons.wikimedia.org/wiki/File:National_World_War_II_Museum_exhibit,_New_Orleans,_January_2023_Firearms.jpg', imageCredit: 'Kevin O’Brien · CC BY-SA 2.0 · illustrative collection photo', intro: 'A squad-level light machine gun adopted by the U.S. military, based on the Belgian FN Minimi family.', classification: 'Light machine gun · military support weapon', principle: 'Light machine guns are classified by their role within military units; this summary avoids operational detail.', applications: 'Military service, institutional collections and modern military history.', fact: 'The U.S. M249 is derived from FN Herstal’s Minimi design.', safety: 'Machine guns are strictly regulated and should only be handled by authorized institutions.', designOverview: 'A belt-fed light machine gun family used as a squad support weapon.', background: 'Developed by FN Herstal in Belgium and adopted by the U.S. military in the 1980s.', related: ['Machine gun', 'FN SCAR'] },
    { title: 'Precision sporting rifle', manufacturer: 'Multiple manufacturers', category: 'Precision Firearms', origin: 'Multiple countries', introduced: 2000, era: '2000s–present', aliases: ['competition rifle', 'precision rifle', 'target rifle'], image: 'rifle', imageAlt: 'Bolt-action sporting rifle from a museum collection, illustrative image for precision sporting rifles', imageSource: 'https://commons.wikimedia.org/wiki/File:Rifle,_bolt_action_(AM_776242-1).jpg', imageCredit: 'Savage Arms Company; Holland & Holland · CC BY 4.0 · illustrative sporting rifle photo', intro: 'A broad sporting category for rifles designed for regulated precision and competition disciplines.', classification: 'Sporting rifle · bolt-action and other designs', principle: 'Precision competition rifles are classified by sporting rules, action type and event requirements.', applications: 'Regulated target sports, competition history and sporting equipment study.', fact: 'Competition rules and equipment classes vary across organizations and change over time.', safety: 'Use only approved sporting venues and qualified instruction; follow relevant laws and competition rules.', designOverview: 'Accuracy-focused sporting rifle category covering multiple manufacturers and designs.', background: 'Modern precision sporting rifles developed alongside organized competition and changing equipment standards.', related: ['Sniper rifle', 'Bolt-action rifle'] }
];
firearms.push(...modernModels);
const correctedImageCredits = new Map([
    ['SIG Sauer P365', 'Digitallymade · CC BY-SA 4.0'],
    ['CZ P-10 C', 'Land68 · CC0'],
    ['Heckler & Koch HK416', 'Dybdal · CC BY-SA 2.0'],
    ['M4 Carbine', 'PEO Soldier / U.S. Army · Public domain']
]);
modernModels.forEach(model => {
    if (correctedImageCredits.has(model.title)) model.imageCredit = correctedImageCredits.get(model.title);
});

const timeline = [
    ['13th–14th c.', 'Early gunpowder arms', 'Early hand cannons appear across Eurasia, introducing a new material chapter in military and technological history.'],
    ['15th c.', 'Matchlock systems', 'Mechanical matchlock ignition helps shape the development of early-modern long arms and infantry organization.'],
    ['17th–18th c.', 'Flintlock era', 'Flint ignition becomes a defining technology in military arms and civilian craft for generations.'],
    ['Early 19th c.', 'Percussion ignition', 'New ignition systems contribute to a broader wave of 19th-century changes in firearms design.'],
    ['Mid–late 19th c.', 'Industrial manufacturing', 'Interchangeable parts, new machinery and larger factories reshape production and standardization.'],
    ['19th c.', 'Metallic cartridges', 'Self-contained cartridges become central to major changes in loading, manufacture and firearm classification.'],
    ['20th c.', 'Modern classifications', 'Manufacturing and design diversify into categories familiar in military, sporting and civilian histories.'],
    ['Today', 'Sport, study & stewardship', 'Museums, historians, sporting bodies and regulators approach firearms through distinct educational and civic frameworks.']
];

const grid = document.querySelector('#firearm-grid');
const searchStatus = document.querySelector('#search-status');
let searchTerm = '';
let modalTrigger = null;
let lightboxTrigger = null;

const categoryDetails = [
    { name: 'Handguns', description: 'Compact firearms designed to be held and operated with one or two hands.', image: 'pistol' },
    { name: 'Rifles', description: 'Long guns represented across sporting, military and historical classifications.', image: 'fnscar' },
    { name: 'Shotguns', description: 'Long-gun family with sporting, professional and historic variants.', image: 'shotgun' },
    { name: 'Submachine Guns', description: 'Compact automatic-fire designs studied here in institutional history.', image: 'military' },
    { name: 'Machine Guns', description: 'Broad military classification for automatic-fire support weapons.', image: 'military' },
    { name: 'Precision Firearms', description: 'Sporting and specialist designs associated with precision disciplines.', image: 'rifle' }
];

function getCatalogCategory(item) {
    const text = `${item.title} ${item.category}`.toLowerCase();
    if (/shotgun/.test(text)) return 'Shotguns';
    if (/submachine|personal defense weapon/.test(text)) return 'Submachine Guns';
    if (/machine gun|machine guns/.test(text)) return 'Machine Guns';
    if (/sniper|precision|marksman/.test(text)) return 'Precision Firearms';
    if (/pistol|revolver|handgun|derringer/.test(text)) return 'Handguns';
    return categoryDetails.some(category => category.name === item.category) ? item.category : 'Rifles';
}

function normalizeSearchText(value) {
    return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[-_]/g, ' ');
}

function getManufacturer(item) {
    return item.manufacturer || 'Historical / classification entry';
}

function getCountry(item) {
    return item.origin || 'Various / historical';
}

function getYear(item) {
    return item.introduced || Number((item.era || '').match(/\d{4}/)?.[0]) || 0;
}

function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}

function makeCard(item, compact) {
    const card = makeElement('article', `exhibit-card model-card${compact ? ' compact-card' : ''}`);
    const imageLink = item.imageSource ? document.createElement('a') : document.createElement('div');
    imageLink.className = 'exhibit-image';
    if (item.imageSource) {
        imageLink.href = item.imageSource;
        imageLink.target = '_blank';
        imageLink.rel = 'noopener noreferrer';
        imageLink.setAttribute('aria-label', `View image source for ${item.title}`);
    }
    const photo = document.createElement('img');
    photo.src = image(item.image);
    photo.alt = item.imageAlt;
    photo.loading = 'lazy';
    photo.onerror = () => {
        photo.onerror = null;
        photo.src = image('military');
        photo.alt = 'Museum collection photograph, illustrative image';
    };
    imageLink.append(photo);
    const body = makeElement('div', 'exhibit-body');
    const badges = makeElement('div', 'model-badges');
    badges.append(makeElement('span', 'card-kicker', getCatalogCategory(item)));
    if (item.manufacturer) badges.append(makeElement('span', 'card-kicker manufacturer-badge', item.manufacturer));
    body.append(badges, makeElement('h3', '', item.title), makeElement('p', '', item.intro));
    const meta = makeElement('div', 'exhibit-meta');
    meta.append(makeElement('span', '', getCountry(item)), makeElement('span', '', item.classification.split(' · ')[0]));
    body.append(meta);
    if (item.imageCredit) {
        const credit = document.createElement('a');
        credit.className = 'image-credit';
        credit.href = item.imageSource;
        credit.target = '_blank';
        credit.rel = 'noopener noreferrer';
        credit.textContent = `Photo: ${item.imageCredit}`;
        body.append(credit);
    }
    const button = makeElement('button', 'card-open', 'Discover more →');
    button.type = 'button';
    button.addEventListener('click', () => openExhibit(item));
    body.append(button);
    card.append(imageLink, body);
    return card;
}

function renderFirearms() {
    if (!grid) return;
    const category = document.querySelector('#category-filter')?.value || '';
    const manufacturer = document.querySelector('#manufacturer-filter')?.value || '';
    const country = document.querySelector('#country-filter')?.value || '';
    const period = document.querySelector('#period-filter')?.value || '';
    const sort = document.querySelector('#sort-filter')?.value || 'recent';
    const terms = normalizeSearchText(searchTerm).trim().split(/\s+/).filter(Boolean);
    const matches = firearms.filter(item => {
        const searchable = normalizeSearchText([
            item.title, getManufacturer(item), getCatalogCategory(item), getCountry(item), item.era,
            item.intro, item.classification, item.designOverview, item.fact, ...(item.aliases || [])
        ].join(' '));
        const year = getYear(item);
        const periodMatches = !period ||
            (period === 'before-1950' && year > 0 && year < 1950) ||
            (period === '1950-1999' && year >= 1950 && year <= 1999) ||
            (period === '2000-plus' && year >= 2000);
        return terms.every(term => searchable.includes(term)) &&
            (!category || getCatalogCategory(item) === category) &&
            (!manufacturer || getManufacturer(item) === manufacturer) &&
            (!country || getCountry(item) === country) && periodMatches;
    });
    if (sort === 'name') matches.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === 'manufacturer') matches.sort((a, b) => getManufacturer(a).localeCompare(getManufacturer(b)) || a.title.localeCompare(b.title));
    if (sort === 'recent') matches.reverse();
    if (searchStatus) searchStatus.textContent = `${matches.length} ${matches.length === 1 ? 'entry' : 'entries'}${searchTerm ? ` matching “${searchTerm}”` : ' in the current view'}`;
    grid.replaceChildren();
    if (!matches.length) {
        const empty = makeElement('p', 'empty-state');
        empty.textContent = searchTerm
            ? `No matches for “${searchTerm}”. Try a model, manufacturer, country, or category, or reset the filters.`
            : 'No entries match those filters yet. Reset filters to explore the full collection.';
        grid.append(empty);
        return;
    }
    matches.forEach(item => {
        const card = makeCard(item, false);
        grid.append(card);
        observeReveal(card);
    });
}

function populateSelect(select, values) {
    if (!select) return;
    [...new Set(values)].sort((a, b) => a.localeCompare(b)).forEach(value => {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = value;
        select.append(option);
    });
}

function initializeDirectory() {
    populateSelect(document.querySelector('#category-filter'), categoryDetails.map(category => category.name));
    populateSelect(document.querySelector('#manufacturer-filter'), firearms.map(getManufacturer));
    populateSelect(document.querySelector('#country-filter'), firearms.map(getCountry));
    const suggestions = document.querySelector('#search-suggestions');
    if (suggestions) {
        [...new Set(firearms.flatMap(item => [item.title, getManufacturer(item), getCountry(item)]))].forEach(value => {
            const option = document.createElement('option');
            option.value = value;
            suggestions.append(option);
        });
    }
    const params = new URLSearchParams(location.search);
    const category = params.get('category');
    if (categoryDetails.some(item => item.name === category)) document.querySelector('#category-filter').value = category;
    const query = params.get('q');
    if (query) {
        document.querySelector('#firearm-search').value = query;
        searchTerm = query;
    }
    document.querySelectorAll('#category-filter, #manufacturer-filter, #country-filter, #period-filter, #sort-filter').forEach(select => {
        select.addEventListener('change', renderFirearms);
    });
    document.querySelector('#firearm-search')?.addEventListener('input', event => {
        searchTerm = event.target.value.trim();
        renderFirearms();
    });
    document.querySelector('#search-clear')?.addEventListener('click', () => {
        document.querySelector('#firearm-search').value = '';
        searchTerm = '';
        document.querySelector('#firearm-search').focus();
        renderFirearms();
    });
    document.querySelector('#reset-filters')?.addEventListener('click', () => {
        document.querySelector('#firearm-search').value = '';
        ['category-filter', 'manufacturer-filter', 'country-filter', 'period-filter'].forEach(id => { document.querySelector(`#${id}`).value = ''; });
        document.querySelector('#sort-filter').value = 'recent';
        searchTerm = '';
        renderFirearms();
    });
    renderFirearms();
}

function renderCategories(container) {
    if (!container) return;
    container.replaceChildren(...categoryDetails.map(category => {
        const count = firearms.filter(item => getCatalogCategory(item) === category.name).length;
        const card = makeElement('article', 'category-card');
        card.style.setProperty('--category-image', `url("${image(category.image)}")`);
        card.append(makeElement('span', 'eyebrow', 'Explore classification'), makeElement('h3', '', category.name));
        const description = makeElement('p');
        description.append(document.createTextNode(category.description), document.createElement('br'));
        description.append(makeElement('strong', 'category-count', `${count} ${count === 1 ? 'entry' : 'entries'}`));
        const link = document.createElement('a');
        link.className = 'button button-outline';
        link.href = `encyclopedia.html?category=${encodeURIComponent(category.name)}#collection`;
        link.textContent = 'View collection →';
        card.append(description, link);
        return card;
    }));
}

function renderRecentItems(selector, items) {
    const root = document.querySelector(selector);
    if (!root) return;
    if (!items.length) {
        root.replaceChildren(makeElement('p', 'empty-state', 'Your discoveries will appear here as you explore.'));
        return;
    }
    root.replaceChildren(...items.map(item => {
        const card = makeCard(item, true);
        card.querySelector('.card-open').textContent = 'Discover more →';
        return card;
    }));
}

function initializeHomepage() {
    const total = document.querySelector('#collection-total');
    const categoryCount = document.querySelector('#category-total');
    const manufacturerCount = document.querySelector('#manufacturer-total');
    const recentlyAddedCount = document.querySelector('#recently-added-total');
    if (total) total.textContent = String(firearms.length);
    if (categoryCount) categoryCount.textContent = String(categoryDetails.filter(category => firearms.some(item => getCatalogCategory(item) === category.name)).length);
    if (manufacturerCount) manufacturerCount.textContent = String(new Set(modernModels.map(model => model.manufacturer)).size);
    if (recentlyAddedCount) recentlyAddedCount.textContent = String(Math.min(3, modernModels.length));
    renderCategories(document.querySelector('#home-category-grid'));
    renderRecentItems('#recently-added', modernModels.slice(-3).reverse());
    const viewed = JSON.parse(sessionStorage.getItem('grandson-armory-recent') || '[]');
    renderRecentItems('#home-recently-viewed', viewed.map(id => firearms.find(item => item.id === id)).filter(Boolean));
    const day = Math.floor(Date.now() / 86400000);
    const featured = modernModels[day % modernModels.length];
    const featureRoot = document.querySelector('#featured-firearm');
    if (featureRoot) {
        const content = makeElement('div', 'featured-content');
        const photo = document.createElement('img');
        photo.src = image(featured.image);
        photo.alt = featured.imageAlt;
        photo.loading = 'lazy';
        const copy = document.createElement('div');
        copy.append(makeElement('span', 'card-kicker', getCatalogCategory(featured)), makeElement('h3', '', featured.title), makeElement('p', '', featured.intro));
        const link = document.createElement('a');
        link.className = 'button';
        link.href = `encyclopedia.html?model=${encodeURIComponent(featured.id)}#collection`;
        link.textContent = 'Meet this design →';
        copy.append(link);
        content.append(photo, copy);
        featureRoot.replaceChildren(content);
    }
    rotateFacts();
}

function rotateFacts() {
    const target = document.querySelector('#did-you-know');
    if (!target) return;
    const facts = [
        'The bullpup layout places a rifle action behind the trigger group, making overall layout a distinctive design choice.',
        '“Semi-automatic” and “automatic” are separate classifications, even though terminology can vary by law and context.',
        'Modern polymer-frame pistols became widely adopted from the late 20th century onward.',
        'Many firearm names describe a model family, with different sizes and variants sharing a common design lineage.',
        'International sports organizations publish equipment rules that shape competition categories.'
    ];
    let index = 0;
    target.textContent = facts[index];
    window.setInterval(() => {
        index = (index + 1) % facts.length;
        target.textContent = facts[index];
    }, 6500);
}

function rememberViewed(item) {
    const recent = JSON.parse(sessionStorage.getItem('grandson-armory-recent') || '[]').filter(id => id !== item.id);
    recent.unshift(item.id);
    sessionStorage.setItem('grandson-armory-recent', JSON.stringify(recent.slice(0, 5)));
    renderRecentItems('#recently-viewed', recent.map(id => firearms.find(entry => entry.id === id)).filter(Boolean));
}

function findModel(id) {
    return firearms.find(item => item.id === id || slugify(item.title) === id);
}

function slugify(value) {
    return normalizeSearchText(value).trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function initializeInteractiveCollection() {
    firearms.forEach(item => { item.id = slugify(item.title); });
    renderCategories(document.querySelector('#directory-category-grid'));
    initializeDirectory();
    initializeHomepage();
    document.querySelectorAll('[data-random-discovery]').forEach(button => button.addEventListener('click', () => {
        const item = firearms[Math.floor(Math.random() * firearms.length)];
        if (document.querySelector('#exhibit-modal')) openExhibit(item);
        else location.href = `encyclopedia.html?random=1&model=${encodeURIComponent(item.id)}`;
    }));
    const params = new URLSearchParams(location.search);
    const requestedModel = params.get('model');
    if (requestedModel && document.querySelector('#exhibit-modal')) {
        const item = findModel(requestedModel);
        if (item) openExhibit(item);
    } else if (params.get('random') === '1' && document.querySelector('#exhibit-modal')) {
        openExhibit(firearms[Math.floor(Math.random() * firearms.length)]);
    }
}

function openExhibit(item) {
    const modal = document.querySelector('#exhibit-modal');
    if (!modal) {
        location.href = `encyclopedia.html?model=${encodeURIComponent(item.id)}#collection`;
        return;
    }
    modalTrigger = document.activeElement;
    modal.querySelector('.modal-hero').src = image(item.image);
    modal.querySelector('.modal-hero').alt = item.imageAlt;
    modal.querySelector('.modal-kicker').textContent = `${getCatalogCategory(item)} · ${item.era}`;
    modal.querySelector('h2').textContent = item.title;
    modal.querySelector('.modal-intro').textContent = item.intro;
    const credit = modal.querySelector('.modal-credit');
    if (item.imageSource && item.imageCredit) {
        credit.href = item.imageSource;
        credit.textContent = `Image source & credit: ${item.imageCredit}`;
        credit.hidden = false;
    } else {
        credit.hidden = true;
    }
    const details = [
        ['Manufacturer', getManufacturer(item)],
        ['Country of origin', getCountry(item)],
        ['General classification', item.classification],
        ['General design overview', item.designOverview || item.principle],
        ['Background', item.background || item.applications],
        ['Interesting fact', item.fact],
        ['Year introduced', item.introduced ? String(item.introduced) : item.era],
        ['Safety & responsibility', item.safety]
    ];
    const detailRoot = modal.querySelector('.modal-details');
    detailRoot.replaceChildren(...details.map(([title, text]) => {
        const section = document.createElement('section');
        section.className = 'modal-detail';
        const heading = document.createElement('h3');
        heading.textContent = title;
        const paragraph = document.createElement('p');
        paragraph.textContent = text;
        section.append(heading, paragraph);
        return section;
    }));
    const relatedRoot = modal.querySelector('#related-models');
    const related = item.related || modernModels.filter(model => model.manufacturer === item.manufacturer && model.title !== item.title).map(model => model.title).slice(0, 4);
    relatedRoot.replaceChildren();
    if (related.length) {
        relatedRoot.append(makeElement('h3', '', 'Related entries'));
        related.forEach(title => {
            const relatedItem = firearms.find(model => model.title === title);
            if (!relatedItem) return;
            const button = makeElement('button', '', title);
            button.type = 'button';
            button.addEventListener('click', () => openExhibit(relatedItem));
            relatedRoot.append(button);
        });
    }
    rememberViewed(item);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal-close').focus();
}

function closeModal() {
    const modal = document.querySelector('#exhibit-modal');
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    if (modalTrigger && modalTrigger.isConnected) modalTrigger.focus();
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    modalTrigger = null;
}

function closeLightbox() {
    const viewer = document.querySelector('#lightbox');
    if (!viewer || !viewer.classList.contains('open')) return;
    viewer.classList.remove('open');
    if (lightboxTrigger && lightboxTrigger.isConnected) lightboxTrigger.focus();
    viewer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lightboxTrigger = null;
}

const timelineRoot = document.querySelector('#timeline');
if (timelineRoot) {
    timeline.forEach(([date, title, description], index) => {
        const item = document.createElement('article');
        item.className = 'timeline-item reveal';
        item.innerHTML = `<span class="timeline-marker" aria-hidden="true"></span><details class="timeline-card"><summary><span class="timeline-date">${date}</span><h3>${title}</h3><span class="timeline-hint">Open historical note +</span></summary><div class="timeline-detail"><p>${description}</p><img class="timeline-image" src="${image(['musket','flintlock','museum'][index % 3])}" alt="Historical museum collection related to ${title}" loading="lazy"></div></details>`;
        timelineRoot.append(item);
    });
}

const componentDetails = {
    projectile: ['Projectile', 'The object that leaves the cartridge during operation. Different cartridge families have different designs and histories.'],
    case: ['Case', 'The container that holds and organizes a cartridge’s components. Historical examples have been made from a range of materials.'],
    propellant: ['Propellant', 'A chemical component that produces expanding gas when ignited. Ammunition chemistry and handling require specialist knowledge.'],
    primer: ['Primer', 'An ignition component. The location and design of primers distinguish broad cartridge families such as rimfire and centerfire.']
};
function selectComponent(key) {
    const content = document.querySelector('#component-description');
    if (!content || !componentDetails[key]) return;
    const [title, description] = componentDetails[key];
    content.innerHTML = `<strong>${title}</strong><p>${description}</p>`;
    document.querySelectorAll('[data-component]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.component === key)));
}

function observeReveal(element) {
    if (revealObserver) revealObserver.observe(element);
}
const revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: .12 }) : null;

document.querySelectorAll('.reveal').forEach(observeReveal);
initializeInteractiveCollection();
document.querySelectorAll('[data-component]').forEach(button => button.addEventListener('click', () => selectComponent(button.dataset.component)));
document.querySelectorAll('[data-lightbox]').forEach(button => button.addEventListener('click', () => {
    const viewer = document.querySelector('#lightbox');
    if (!viewer) return;
    lightboxTrigger = button;
    viewer.querySelector('img').src = button.dataset.lightbox;
    viewer.querySelector('img').alt = button.dataset.caption || '';
    viewer.querySelector('figcaption').textContent = button.dataset.caption || '';
    viewer.classList.add('open');
    viewer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}));

const menuToggle = document.querySelector('#menu-toggle');
const nav = document.querySelector('#primary-nav');
menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
}));

const modeToggle = document.querySelector('#mode-toggle');
if (localStorage.getItem('armoury-mode') === 'light') document.body.classList.add('light-mode');
function syncModeButton() {
    if (!modeToggle) return;
    const light = document.body.classList.contains('light-mode');
    modeToggle.textContent = light ? '☼' : '◐';
    modeToggle.setAttribute('aria-label', light ? 'Switch to dark reading mode' : 'Switch to light reading mode');
}
syncModeButton();
modeToggle?.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    localStorage.setItem('armoury-mode', document.body.classList.contains('light-mode') ? 'light' : 'dark');
    syncModeButton();
});

document.querySelector('#modal-close')?.addEventListener('click', closeModal);
document.querySelector('#exhibit-modal')?.addEventListener('click', event => { if (event.target.id === 'exhibit-modal') closeModal(); });
document.querySelector('#lightbox-close')?.addEventListener('click', closeLightbox);
document.querySelector('#lightbox')?.addEventListener('click', event => {
    if (event.target.id === 'lightbox') closeLightbox();
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        closeModal();
        closeLightbox();
    }
    if (event.key === 'Tab') {
        const dialog = document.querySelector('.modal-backdrop.open, .lightbox.open');
        if (!dialog) return;
        const focusable = dialog.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])');
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }
});

const backTop = document.querySelector('#back-to-top');
window.addEventListener('scroll', () => {
    backTop?.classList.toggle('visible', window.scrollY > 500);
    document.querySelector('#navbar')?.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });
backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

document.querySelectorAll('[data-count]').forEach(counter => {
    const target = Number(counter.dataset.count);
    const start = () => {
        const begin = performance.now();
        const tick = now => {
            const progress = Math.min((now - begin) / 1100, 1);
            counter.textContent = Math.floor(target * progress).toLocaleString();
            if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };
    if (revealObserver) {
        const counterObserver = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) { start(); counterObserver.disconnect(); }
        });
        counterObserver.observe(counter);
    } else start();
});
