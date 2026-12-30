/* Everything the page knows about episodes and the story map, in one place.
   Loaded before main.js and map.js; both read window.AT_DATA. */
(function () {
  "use strict";

  // ---------------------------------------------------------------------------
  // Data. IDs, titles, lengths and playlist membership were checked against
  // YouTube on 2026-12-26. Adding an episode is one entry here.
  //
  // An episode that is finished but not yet published has `soon: true` and no real YouTube ID: use
  // a key such as "soon-<slug>". The site then shows "Coming soon" instead of a link. When it goes
  // up, replace the key with the real ID everywhere (EPISODES, EVENTS) and drop `soon`.
  // ---------------------------------------------------------------------------
  var EPISODES = {
    "_eKElXW9Hk4": { thumb: "antikythera", dur: "4:06", label: "Greece · the wreck of 1900",
      title: "Divers Found a 2,000-Year-Old Greek Computer in a Shipwreck",
      hook: "Sponge divers raise a lump of bronze. Inside it are gears that tracked the Sun and Moon and predicted eclipses." },
    "aE1EFPZLo3E": { thumb: "greek-gods-1", dur: "4:03", label: "Greek Gods · Part 1",
      title: "Zeus, Poseidon and Hades Drew Lots for the Universe (Greek Gods, Part 1)",
      hook: "Three brothers divide the sky, the sea and the underworld. The place to start the series." },
    "MZ5I5s2hapA": { thumb: "tyr-and-fenrir", dur: "3:31", label: "Norse myth",
      title: "The God Who Sacrificed His Hand to Save the World",
      hook: "The gods bind the wolf Fenrir with a ribbon made of six impossible things. Týr pays the price." },
    "DBGWroAot-4": { thumb: "harem-conspiracy", dur: "4:35", label: "Egypt · c. 1155 BC",
      title: "The Harem Conspiracy That Killed Ramesses III",
      hook: "A plot against the pharaoh from inside his own palace, and a nameless mummy in a goatskin that may be linked to it." },
    "NHMGOOVNNk0": { thumb: "heavenly-horses", dur: "4:42", label: "Han China · 104–102 BC",
      title: "A Kingdom Refused to Sell Its Horses. So China Sent an Army",
      hook: "Dayuan would not sell its horses. The emperor would not let his beaten army back through the Jade Gate." },
    "nUQkW9Umv8M": { thumb: "marathon", dur: "5:08", label: "Greece · 490 BC",
      title: "The Battle of Marathon: The Battle Won by a Dead Man's Army",
      hook: "Athens against the Persian landing at Marathon, told from an unexpected angle." },
    "tCUBTJ4WTFU": { thumb: "greek-gods-3", dur: "4:50", label: "Greek Gods · Part 3",
      title: "The Greek Gods Born Against All Odds - Athena, Apollo & Artemis",
      hook: "Hera hunted Leto across the world, and Athena came out of Zeus's head. Three gods who were never supposed to be born." },
    "asH-WNx94kA": { thumb: "greek-gods-2", dur: "4:41", label: "Greek Gods · Part 2",
      title: "Marriage, Harvest or Hearth: Which Goddess Held the Real Power?",
      hook: "Hera, Demeter and Hestia got no kingdom of their own. Each found a different kind of power." },
    "_1h_EAjb_wk": { thumb: "sack-of-rome", dur: "3:38", label: "Rome · 390 BC",
      title: "The Gallic Sack of Rome after the Battle of the Allia in 390 BC",
      hook: "The Gauls broke a Roman army at the river Allia and walked into the city itself." },
    "Mrai30wItZI": { thumb: "polynesian", dur: "3:49", label: "The Pacific",
      title: "How Humans Learned to Cross Entire Oceans Without a Compass",
      hook: "Polynesian navigators found islands by reading the stars, the swells, the birds and the clouds." },
    "hsGI3xlJ-SY": { thumb: "croesus", dur: "3:09", label: "Lydia · 546 BC",
      title: "The Last Lydian King: The Prophecy That Destroyed His Kingdom",
      hook: "Croesus asks Delphi whether to attack Persia. The answer is true, and it ruins him." },
    "ovdOrU00qX4": { thumb: "substitute-king", dur: "4:17", label: "Assyria · 671 BC",
      title: "The Ancient Ritual of Crowning Another Man to Die in the King's Place",
      hook: "When an eclipse threatened the king of Assyria, his scholars put another man on the throne to die in his place." },
    "nxcTrVYjtcg": { thumb: "hero-twins", dur: "4:10", label: "Maya myth · the Popol Vuh",
      title: "Hunahpu and Xbalanque Went Down to the Maya Underworld, Where Their Father Died",
      hook: "The lords of death invite two brothers to a ball game. It is the trap that killed their father, and the brothers know it." },
    "JQyt0JaRJ8Q": { thumb: "greek-gods-4", dur: "4:18", label: "Greek Gods · Part 4",
      title: "Hephaestus, Aphrodite & Ares: The Net That Caught the God of War",
      hook: "Hera threw her lame son off Olympus. He answered with a golden throne, and later with chains too fine for any god to see." },
    "e5QGFphahok": { thumb: "el-dorado", dur: "4:06", label: "Colombia · the Muisca",
      title: "From a Gilded Heir on a Raft to a Lost City on European Maps: The Story of El Dorado",
      hook: "Before it was a lost city on European maps, El Dorado was a man: a Muisca heir dusted with gold who threw gold into Lake Guatavita from a reed raft." },
    "HadHCOi3_3E": { thumb: "mansa-musa", dur: "3:40", label: "Mali and Cairo · 1324",
      title: "The King Who Gave Away So Much Gold That Cairo's Price Fell, or Did It?",
      hook: "Mansa Musa, the king of Mali, would not kiss the ground before the sultan. Then he began to give, and one chronicler says the price of gold in Cairo stayed low for twelve years." },
    "T1dXXCCkmfI": { thumb: "emu-war", dur: "3:32", label: "Western Australia · 1932",
      title: "The Emu War: Australia Sent Machine Guns Against Birds. Who Won?",
      hook: "Veteran wheat farmers, facing as many as twenty thousand emus by one count, asked the army for machine guns. Two Lewis guns came, and nobody could agree on how many birds they hit." },
    "IU1ZoHmM86U": { thumb: "greek-gods-saga", dur: "15:51", label: "Greek Gods · All four parts",
      title: "The Complete Saga of the 12 Greek Gods: Story of Zeus, Hera, Athena, Apollo, Aphrodite and 7 More",
      hook: "A Titan swallowed his children so that none of them could overthrow him, and one got away. All four parts of the Greek Gods series in one story, from Cronus's prophecy to Hephaestus's net." },
    "8XpZAhOYXFk": { thumb: "buffalo-jump", dur: "6:03", label: "Alberta · Head-Smashed-In",
      title: "Wolf Hides, a Lost Calf's Cry and a Hidden Cliff: The Buffalo Jump Hunt",
      hook: "With no horse and no rifle, hunters on the northern Plains did not chase the bison. They persuaded the herd toward a hidden sandstone cliff." },
    "_LrnEwaxqnY": { thumb: "berlin-wall", dur: "13:17", label: "Berlin · 1961–1989",
      title: "The Berlin Wall, the Cold War and Life in Divided Germany (1944–1990)",
      hook: "It went up in one August night, along a line drawn on paper in 1944. Twenty-eight years later another sheet of paper, read a day early, opened it." },
    "Ncd1rk0OauE": { thumb: "la-navidad", dur: "6:30", label: "Hispaniola · 1492–1493",
      title: "Columbus Wrecked His Ship on Christmas and Built a Fort From It. Then It Vanished - La Navidad",
      hook: "On Christmas Eve 1492 the Santa María slid onto a sandbank. Columbus had a fort built from her timbers and left thirty-nine men in it. Eleven months later he fired his cannons, and nothing answered." },
    "bCKdt4r6yrw": { thumb: "pompeii", dur: "10:48", label: "Pompeii · AD 79",
      title: "Pompeii: The 79 AD Eruption of Vesuvius — Who Escaped, Who Stayed & What DNA Revealed",
      hook: "For about eighteen hours it rained stones, and for much of that time a person could still walk away. Many did. So who were the people found in the ash, and why did they stay?" }
  };

  var SHORTS = {
    "ya6UUlhU648": "Poseidon and Apollo Both Proposed. Hestia Refused Them Both",
    "cU085EwoFs8": "Zeus Promised Their Daughter to Hades Without Telling Demeter",
    "IGr4Zwxyetk": "Hera the Widow, Wife of a God Who Could Never Die",
    "VIWp3jvBtwo": "The Greek Gods Divided Universe Except One Thing",
    "BSsP9n2tbSc": "Why Were the Gods Afraid of This Wolf? Who Is Fenrir?",
    "qAfoX8bUg_k": "When Rome Was Almost Erased from History",
    "2vnd3hiaP2U": "The Plot Against Ramesses III",
    "hAbpc4Q_14Q": "He Sent an Army to War. Then Refused to Let Them Home",
    "u9WZwX3Iktw": "One of China's Biggest Military Problems Wasn't Weapons, but Horses",
    "Ci5iIipPjEk": "Divers Thought the Seabed Was Covered in Bodies",
    "Pk5ssjyOLN8": "Zeus Heard His Father's Prophecy and Swallowed His Wife",
    "HqpnbC-z_VU": "Apollo Was Born on Delos. Centuries Later, Nobody Else Could Be",
    "jyWoxvOcqgM": "Athena - The Daughter Zeus Gave Birth to Held the Keys to His Thunderbolt",
    "g2bzPMek2kM": "Apollo Asked Hermes if He Would Take Such Chains for a Night With Aphrodite",
    "pXAqkOXhptQ": "Helios Saw Aphrodite With Ares and Went Straight to Her Husband",
    "b3Q45EOYVik": "Miltiades Wanted to Fight at Marathon. Others Said Wait for the Spartans",
    "YJXu48VsENg": "People Say the Ghosts of Warriors Still Fight at Marathon Field After Dark",
    "3I4feLCRJjg": "Before Attacking Persia, Croesus Tested the Oracles of the Ancient World",
    "SQWGCcpbR3s": "Croesus Had to Choose Between Waiting for Persia and Striking First",
    "CEVHoFV1ySs": "Damqi \"Ruled\" Assyria, Babylonia and All the Countries, Then Died in the King's Place",
    "5n38G3QJn9M": "How the Maya Twins Greeted Every Lord of Death by Name",
    "gZcaizyy3MU": "The Medieval Historian Who Counted What Mansa Musa's Gold Did to Cairo",
    "hKaTreeUIps": "Why Did Australian Farmers Ask the Army for Machine Guns in 1932? War against 20,000 Emus",
    "pAxDHruyTE0": "The Greek Gods in Under a Minute: Zeus, Poseidon, Hades, Hera, Athena, Aphrodite, and Six More",
    "Vb4cio3CA4M": "The Man Who Wrote Down El Dorado Went Hunting for Gold Himself",
    "EGkDfh1oqdk": "Hermes Said He Would Take Three Times as Many Chains, With Every God Looking On",
    "NT7frMJDO1E": "How Hunters Moved a Bison Herd Without Chasing It",
    "hhebxxe78jg": "\"You Are Calling Me Because of This Nonsense?\" - The Night the Berlin Wall Opened",
    "nymuB_wW3LY": "The Only Time East Germany and West Germany Played Each Other at Football",
    "BrYYjo6fxPs": "Michael Sendsitzky Steered His Barge Along the Berlin Wall, Followed by Guards",
    "5sV4NBUtrg4": "Columbus Fell Asleep, and His Flagship Ran Aground",
    "V52_hsFqGxk": "It Rained Stones on Pompeii for About Eighteen Hours"
  };

  var FEATURED = ["_eKElXW9Hk4", "aE1EFPZLo3E", "MZ5I5s2hapA", "DBGWroAot-4", "NHMGOOVNNk0", "nUQkW9Umv8M"];

  var PLAYLISTS = [
    { id: "PLCYDtXyl-EcU", chip: "Greek Mythology", name: "Greek Mythology", emblem: "bolt",
      blurb: "The Greek Gods series in order: the lottery for the universe, the three sisters, the gods born against the odds, the net that caught the god of war, and all four parts as one story.",
      videos: ["aE1EFPZLo3E", "asH-WNx94kA", "tCUBTJ4WTFU", "JQyt0JaRJ8Q", "IU1ZoHmM86U"], shorts: ["ya6UUlhU648", "cU085EwoFs8", "IGr4Zwxyetk", "VIWp3jvBtwo", "Pk5ssjyOLN8", "HqpnbC-z_VU", "jyWoxvOcqgM", "g2bzPMek2kM", "pXAqkOXhptQ", "EGkDfh1oqdk", "pAxDHruyTE0"] },
    { id: "PLfVGPcCCcFU8", chip: "Norse Mythology", name: "Norse Mythology", emblem: "wolf",
      blurb: "Gods, giants and the wolf who could only be held by a ribbon.",
      videos: ["MZ5I5s2hapA"], shorts: ["BSsP9n2tbSc"] },
    { id: "PLBQAMHoMK26c", chip: "Greek History", name: "Greek History", emblem: "amphora",
      blurb: "Marathon, the oracle at Delphi and a machine pulled out of a shipwreck.",
      videos: ["_eKElXW9Hk4", "hsGI3xlJ-SY", "nUQkW9Umv8M"], shorts: ["SQWGCcpbR3s", "3I4feLCRJjg", "YJXu48VsENg", "b3Q45EOYVik"] },
    { id: "PLc1nD6MP3I24", chip: "Rome", name: "Rome History", emblem: "aquila",
      blurb: "The night the Gauls walked into Rome, and the two days in which Vesuvius buried Pompeii.",
      videos: ["_1h_EAjb_wk", "bCKdt4r6yrw"], shorts: ["qAfoX8bUg_k", "V52_hsFqGxk"] },
    { id: "PLMwghrro-9SQ", chip: "Egypt", name: "Egypt Stories", emblem: "ankh",
      blurb: "Pharaohs, a palace plot and its papyrus records, and the gold a king of Mali brought to medieval Cairo.",
      videos: ["DBGWroAot-4", "HadHCOi3_3E"], shorts: ["2vnd3hiaP2U", "gZcaizyy3MU"] },
    { id: "PLBZM4bQhitS0", chip: "Egypt History", name: "Egypt History", emblem: "pyramid",
      blurb: "Cairo in 1324 and the gold a king of Mali brought with him.",
      videos: ["HadHCOi3_3E"], shorts: ["gZcaizyy3MU"] },
    { id: "PLckjrsCMM-LY", chip: "China", name: "China History", emblem: "horse",
      blurb: "Han China and the long war for the horses of the Ferghana valley.",
      videos: ["NHMGOOVNNk0"], shorts: ["hAbpc4Q_14Q", "u9WZwX3Iktw"] },
    { id: "PLCJ0-2X4_lHM", chip: "Mysteries", name: "Ancient Mysteries & Discoveries", emblem: "compass",
      blurb: "Things that look impossible for their time, and what is actually known about them.",
      videos: ["_eKElXW9Hk4", "Mrai30wItZI", "e5QGFphahok", "Ncd1rk0OauE"], shorts: ["Ci5iIipPjEk", "Vb4cio3CA4M", "5sV4NBUtrg4"] },
    { id: "PLJV7xQyHhydw", chip: "Battles", name: "History Battles", emblem: "helmet",
      blurb: "Armies, decisions and what they cost: Marathon, the Han war for horses, and the machine guns Australia sent against the emus.",
      videos: ["T1dXXCCkmfI", "NHMGOOVNNk0", "nUQkW9Umv8M"], shorts: ["hKaTreeUIps", "hAbpc4Q_14Q", "u9WZwX3Iktw"] },
    { id: "PLGuJpZpkxY3g", chip: "Australia", name: "Australia History", emblem: "compass",
      blurb: "Western Australia in 1932: wheat farmers, emus and two machine guns.",
      videos: ["T1dXXCCkmfI"], shorts: ["hKaTreeUIps"] },
    { id: "PLA7y22Sz8NpI", chip: "Americas", name: "Ancient Americas", emblem: "pyramid",
      blurb: "Myths and histories from the Americas: the Maya hero twins of the Popol Vuh, the gilded man of Lake Guatavita who became El Dorado, the buffalo jump of the northern Plains, and the fort Columbus built from his wrecked flagship.",
      videos: ["nxcTrVYjtcg", "e5QGFphahok", "8XpZAhOYXFk", "Ncd1rk0OauE"], shorts: ["5n38G3QJn9M", "Vb4cio3CA4M", "NT7frMJDO1E", "5sV4NBUtrg4"] },
    { id: "PLfrKqH2aX25Y", chip: "Underworld", name: "Underworld", emblem: "gate",
      blurb: "Journeys into the land of the dead, and the people and gods who went down on purpose.",
      videos: ["nxcTrVYjtcg"], shorts: ["5n38G3QJn9M"] },
    { id: "PLPmjV6ewoYx0", chip: "Mesopotamia", name: "Ancient Mesopotamia", emblem: "tablet",
      blurb: "Assyria and Babylon, told from the clay-tablet letters that survive from them.",
      videos: ["ovdOrU00qX4"], shorts: ["CEVHoFV1ySs"] },
    { id: "PLEBO7vEBCib8", chip: "Kings", name: "Kings, Crowns & Conspiracies", emblem: "crown",
      blurb: "Thrones, the people who sat on them, and what it took to keep them alive.",
      videos: ["ovdOrU00qX4", "e5QGFphahok", "HadHCOi3_3E"], shorts: ["Vb4cio3CA4M", "gZcaizyy3MU"] },
    { id: "PLNjuysAEuKd8", chip: "Historical Events", name: "Historical Events", emblem: "scroll",
      blurb: "Moments on the record that changed how people lived.",
      videos: ["_LrnEwaxqnY"], shorts: ["hhebxxe78jg", "nymuB_wW3LY", "BrYYjo6fxPs"] },
    { id: "PLbpKUTtI3da0", chip: "Documentaries", name: "Documentaries", emblem: "film",
      blurb: "Longer history documentaries, told in still pictures.",
      videos: ["_LrnEwaxqnY", "bCKdt4r6yrw"], shorts: ["hhebxxe78jg", "nymuB_wW3LY", "BrYYjo6fxPs", "V52_hsFqGxk"] }
  ];

  // ---------------------------------------------------------------------------
  // Story map. One video, one pin: the pin marks what the video is MAINLY about, and a video is
  // never on the map twice. One pin can hold several videos (Greek Gods has four parts and the saga).
  //
  // To add a tale: add the episode above, then one entry in EVENTS (or add the video ID to an
  // existing event). The era is computed from `year`, so it is never typed by hand; the region
  // seals and counters follow on their own.
  //
  //   year   negative = BC. Leave it out and set `myth: true` for stories with no date.
  //   circa  true shows "c." before the year; `when` overrides the printed date entirely.
  //   claim  "record" | "tradition" | "debate", the same three kinds as the "How it's made"
  //          section. Pick what the PIN's text claims, not the whole episode.
  //   lat/lon  Real place where there is one. For myth, the region the story is set in.
  //   era    Only when the story has no single date but you know its age: it overrides `year`.
  // ---------------------------------------------------------------------------

  // Order is the order of the era bar. "all" is not an era, only the unfiltered state. The
  // boundaries live in eraOf() below.
  var ERAS = [
    { id: "all",       name: "All ages",             range: "Every tale" },
    { id: "myth",      name: "Myth & Legend",        range: "No fixed date" },
    { id: "ancient",   name: "Ancient World",        range: "Before 800 BC" },
    { id: "classical", name: "Classical Antiquity",  range: "800 BC to AD 476" },
    { id: "medieval",  name: "Middle Ages",          range: "AD 476 to 1492" },
    { id: "modern",    name: "Modern Era",           range: "1492 to today" }
  ];

  function eraOf(ev) {
    if (ev.era) return ev.era;
    if (ev.myth) return "myth";
    if (ev.year < -800) return "ancient";
    if (ev.year < 476) return "classical";
    if (ev.year < 1492) return "medieval";
    return "modern";
  }

  function whenOf(ev) {
    if (ev.myth) return "Myth and legend";
    if (ev.when) return ev.when;
    var y = ev.year, s = y < 0 ? (-y) + " BC" : (y < 1000 ? "AD " + y : String(y));
    return (ev.circa ? "c. " : "") + s;
  }

  // `chip` names the region on the buttons below the map and `short` (optional) on its seal.
  // `fit` is [lonW, latS, lonE, latN]: the camera frames this box. Keep it wide rather than tall (the
  // stage is 2.3:1, so a tall box shows far more than it names), and east of 130°W: the map is cut
  // there, and a box that crosses the cut wraps to the other side of the world. `seal` is where the region's
  // seal sits on the world view. Regions are places, not civilisations, so "Classical Antiquity"
  // and "Italy" never contradict each other.
  var REGIONS = [
    { id: "greece",    name: "Greece & the Aegean",  chip: "Greece",           fit: [19.2, 34.4, 28.0, 41.6],   seal: [22.6, 38.9] },
    { id: "italy",     name: "Italy",                chip: "Italy",            fit: [6.5, 36.3, 19.0, 47.3],    seal: [12.6, 42.8] },
    { id: "near-east", name: "Egypt & the Near East", chip: "Egypt & Near East", short: "Near East", fit: [23.0, 21.5, 48.5, 41.5], seal: [34.5, 30.6] },
    { id: "central-europe", name: "Central Europe",  chip: "Central Europe",   fit: [3.0, 46.0, 22.0, 56.0],    seal: [13.0, 51.5] },
    { id: "north",     name: "The North",            chip: "The North",        fit: [2.0, 55.5, 19.0, 67.5],    seal: [9.5, 62.0] },
    { id: "asia",      name: "Central & East Asia",  chip: "Asia",             fit: [44.0, 10.0, 126.0, 52.0],  seal: [72.0, 41.0] },
    { id: "pacific",   name: "The Pacific",          chip: "Pacific",          fit: [164.0, -33.0, -133.0, -1.0], seal: [-166.0, -15.0] },
    { id: "americas",  name: "The Americas",         chip: "Americas",         fit: [-120.0, 2.0, -62.0, 54.0], seal: [-90.0, 17.0] },
    { id: "australia", name: "Australia",            chip: "Australia",        fit: [113.0, -38.0, 154.0, -12.0], seal: [134.0, -25.0] }
  ];

  var EVENTS = [
    { id: "greek-gods", name: "Greek Gods", place: "Mount Olympus, in Greek myth",
      lat: 40.09, lon: 22.36, myth: true, region: "greece", claim: "tradition",
      text: "Three brothers draw lots for the sky, the sea and the underworld, their sisters are left with marriage, the harvest and the hearth, the next generation, Athena, Apollo and Artemis, is born against the odds, and Hephaestus catches his wife and the god of war in a net of bronze chains. The series follows the Olympian family one generation at a time, and one longer film tells all four parts as a single story.",
      videos: ["aE1EFPZLo3E", "asH-WNx94kA", "tCUBTJ4WTFU", "JQyt0JaRJ8Q", "IU1ZoHmM86U"], shorts: ["ya6UUlhU648", "cU085EwoFs8", "IGr4Zwxyetk", "VIWp3jvBtwo", "Pk5ssjyOLN8", "HqpnbC-z_VU", "jyWoxvOcqgM", "g2bzPMek2kM", "pXAqkOXhptQ", "EGkDfh1oqdk", "pAxDHruyTE0"] },

    { id: "tyr-and-fenrir", name: "Týr and Fenrir", place: "Scandinavia, in Norse myth",
      lat: 61.6, lon: 8.3, myth: true, region: "north", claim: "tradition",
      text: "The gods fear the wolf Fenrir and try to bind him. Two chains break. The third, Gleipnir, is a ribbon made of six impossible things, and Fenrir will only let it be put on if one of the gods puts a hand in his mouth. Týr does.",
      videos: ["MZ5I5s2hapA"], shorts: ["BSsP9n2tbSc"] },

    { id: "medinet-habu", name: "The harem conspiracy", place: "Thebes (Medinet Habu), Egypt",
      lat: 25.72, lon: 32.6, year: -1155, circa: true, region: "near-east", claim: "record",
      text: "A plot against the pharaoh grew inside his own palace around 1155 BC. We know it from the trial records on papyrus, which name the accused. In a hidden tomb lay a nameless young man in a goatskin, catalogued as Unknown Man E.",
      videos: ["DBGWroAot-4"], shorts: ["2vnd3hiaP2U"] },

    // Polynesia has no single place or date in the video, so none is claimed. The pin sits at the
    // Society Islands, in the heart of Polynesia; `era` is a placeholder until the period is chosen.
    { id: "polynesia", name: "Polynesian wayfinding", place: "Polynesia (pinned at the Society Islands)",
      lat: -17.65, lon: -149.45, era: "ancient", when: "Over many centuries", region: "pacific", claim: "tradition",
      text: "Polynesian navigators crossed enormous stretches of the Pacific without instruments. They found islands by reading the stars, the swells, the winds, the birds and the clouds, and accumulated knowledge made voyages that seem impossible possible.",
      videos: ["Mrai30wItZI"], shorts: [] },

    { id: "sardis", name: "The fall of Sardis", place: "Sardis, Lydia (modern Turkey)",
      lat: 38.49, lon: 28.04, year: -546, circa: true, region: "near-east", claim: "tradition",
      text: "Croesus, the last king of Lydia, asked the oracle at Delphi whether to attack Persia and was told a great empire would fall. It was his own: Cyrus of Persia took Sardis around 546 BC. The oracle story comes to us from Herodotus.",
      videos: ["hsGI3xlJ-SY"], shorts: ["SQWGCcpbR3s", "3I4feLCRJjg"] },

    { id: "marathon", name: "The Battle of Marathon", place: "The plain of Marathon, Greece",
      lat: 38.12, lon: 23.98, year: -490, region: "greece", claim: "record",
      text: "In 490 BC a Persian force landed on the plain of Marathon, and the Athenians marched out to meet it. The episode tells the battle from an unexpected angle.",
      videos: ["nUQkW9Umv8M"], shorts: ["b3Q45EOYVik", "YJXu48VsENg"] },

    { id: "allia", name: "The Gauls take Rome", place: "Rome and the river Allia, Italy",
      lat: 41.9, lon: 12.5, year: -390, circa: true, region: "italy", claim: "record",
      text: "The Gauls broke a Roman army at the river Allia and walked into Rome itself. The city came close to ending there. The date is traditionally given as 390 BC.",
      videos: ["_1h_EAjb_wk"], shorts: ["qAfoX8bUg_k"] },

    { id: "dayuan", name: "The war for the heavenly horses", place: "The Ferghana valley (Dayuan)",
      lat: 40.4, lon: 71.8, year: -103, when: "104 to 102 BC", region: "asia", claim: "record",
      text: "Dayuan would not sell its horses, so the Han emperor sent an army. It came back beaten, and he would not let it back through the Jade Gate.",
      videos: ["NHMGOOVNNk0"], shorts: ["hAbpc4Q_14Q", "u9WZwX3Iktw"] },

    { id: "antikythera", name: "The Antikythera mechanism", place: "Off the island of Antikythera, Greece",
      lat: 35.88, lon: 23.31, year: -146, when: "Built c. 205 to 87 BC", region: "greece", claim: "record",
      text: "In 1900 sponge divers sheltering from a storm found an ancient shipwreck off Antikythera. Two years later a lump of corroded bronze split open and the archaeologist Valerios Stais saw a gear wheel. The mechanism tracked the Sun and the Moon and predicted eclipses.",
      videos: ["_eKElXW9Hk4"], shorts: ["Ci5iIipPjEk"] },

    { id: "substitute-king", name: "The Substitute King", place: "Nineveh, Assyria (modern Iraq)",
      lat: 36.36, lon: 43.15, year: -671, region: "near-east", claim: "record",
      text: "When the moon went dark, the scholars of Esarhaddon, king of Assyria, had a way to save his life: put another man on the throne and let the omen fall on him. Hundreds of their letters survive, and in 671 BC the stand-in was Damqi, the son of a high temple official in Akkad.",
      videos: ["ovdOrU00qX4"], shorts: ["CEVHoFV1ySs"] },

    // The Popol Vuh was written down in the K'iche' highlands of Guatemala, so the pin sits there; Xibalba
    // itself has no place on a map. Undated: nobody knows how old the story is.
    { id: "hero-twins", name: "The Maya hero twins", place: "The K'iche' highlands, Guatemala (the Popol Vuh)",
      lat: 15.03, lon: -91.18, myth: true, region: "americas", claim: "tradition",
      text: "The lords of Xibalba, the underworld of the K'iche' Maya, invite two brothers to a ball game. It is the trap that killed their father, and the twins know it. The story comes from the Popol Vuh, written down in Guatemala in the 1550s, and scholars still argue about how much of it is older than the Spanish conquest.",
      videos: ["nxcTrVYjtcg"], shorts: ["5n38G3QJn9M"] },

    // Lake Guatavita, where Freyle sets the ceremony. The ceremony itself has no date and Freyle wrote it
    // down in 1636, so the year is the Spanish arrival in the Muisca highlands (Quesada, March 1537).
    { id: "el-dorado", name: "El Dorado", place: "Lake Guatavita, Colombia (the Muisca highlands)",
      lat: 4.98, lon: -73.78, year: 1537, region: "americas", claim: "debate",
      text: "The chronicler Juan Rodríguez Freyle, writing in 1636, tells of a Muisca heir dusted with gold who threw gold and emeralds into Lake Guatavita from a reed raft. The Spaniards who reached these highlands in 1537 never saw the ceremony, and historians still argue whether it happened as told. The name El Dorado moved on to a lost city on European maps.",
      videos: ["e5QGFphahok"], shorts: ["Vb4cio3CA4M"] },

    // The story happens in Cairo, so the pin is there (region near-east), not in Mali.
    { id: "mansa-musa", name: "Mansa Musa in Cairo", place: "Cairo, Egypt (a king of Mali on his way to Mecca)",
      lat: 30.04, lon: 31.24, year: 1324, region: "near-east", claim: "debate",
      text: "In 1324 Mansa Musa, the ruler of Mali, stopped in Cairo on his pilgrimage to Mecca and gave away gold. The historian al-Umari wrote that its price stayed low for about twelve years. Al-Maqrizi gives a different figure, and a modern study of exchange rates finds changes within the normal swings of the time.",
      videos: ["HadHCOi3_3E"], shorts: ["gZcaizyy3MU"] },

    // Campion, where Meredith's detachment arrived on 2 November 1932; the farms around Chandler and Walgoolan
    // are close by. `debate`: the pin's text is about the tally, which historians doubt.
    { id: "emu-war", name: "The Emu War", place: "Campion, the wheatbelt of Western Australia",
      lat: -31.03, lon: 118.5, year: 1932, region: "australia", claim: "debate",
      text: "In November 1932 Major Meredith brought two soldiers, two Lewis guns and ten thousand rounds to the wheat farms around Campion, where veteran farmers were losing their crops to emus. His report claimed 986 birds for 9,860 rounds, exactly ten each, and historians doubt it. A bounty paid since 1923 recorded 57,034 claims in six months of 1934.",
      videos: ["T1dXXCCkmfI"], shorts: ["hKaTreeUIps"] },

    // The practice lasted nearly six thousand years; `year` only places the pin's era and order, `when` is what
    // gets printed. `record`: the text is about the cliff, the cairns and the bone layers.
    { id: "buffalo-jump", name: "Head-Smashed-In Buffalo Jump", place: "Head-Smashed-In, Alberta, Canada",
      lat: 49.71, lon: -113.65, year: -3800, when: "For nearly 6,000 years, into the 1800s", region: "americas", claim: "record",
      text: "Hunters on foot drove bison over a sandstone cliff about ten metres high in the foothills of the Rocky Mountains. Lanes of stone cairns, more than ten kilometres of them, narrowed toward the edge, and the bones of nearly six thousand years of hunts still lie below in layers about ten metres deep.",
      videos: ["8XpZAhOYXFk"], shorts: ["NT7frMJDO1E"] },

    // The pin sits at the Bornholmer Strasse crossing, where the video opens and ends.
    { id: "berlin-wall", name: "The Berlin Wall", place: "Bornholmer Strasse, Berlin, Germany",
      lat: 52.55, lon: 13.40, year: 1961, when: "1961 to 1989", region: "central-europe", claim: "record",
      text: "East Germany closed the line through Berlin with wire on the night of 13 August 1961, and the wall that followed stood for 28 years. On 9 November 1989 a new travel rule was read out a day too early, and at Bornholmer Strasse Lieutenant Colonel Harald Jäger raised the barrier for the crowd.",
      videos: ["_LrnEwaxqnY"], shorts: ["hhebxxe78jg", "nymuB_wW3LY", "BrYYjo6fxPs"] },

    // Nobody has proven where the fort stood, so the pin sits at the most likely candidate, En Bas Saline on
    // Haiti's north coast, and `place` says so. `debate`: the text ends on the unproven site.
    { id: "la-navidad", name: "La Navidad", place: "En Bas Saline, northern Haiti (the most likely site)",
      lat: 19.69, lon: -72.10, year: 1492, when: "1492 to 1493", region: "americas", claim: "debate",
      text: "The Santa María ran onto a sandbank on Christmas Eve 1492. The people of the Taíno chief Guacanagarí saved her cargo, and Columbus had a fort built from her timbers and left thirty-nine men there, by his own count. When he came back in November 1493 it had burned to the ground and none of them was alive. Excavators at En Bas Saline found a large burned structure and Spanish pottery, but the site has not been proven.",
      videos: ["Ncd1rk0OauE"], shorts: ["5sV4NBUtrg4"] },

    // No month in the text: the video itself says the traditional August date was probably wrong.
    { id: "pompeii", name: "The last hours of Pompeii", place: "Pompeii, on the Bay of Naples, Italy",
      lat: 40.75, lon: 14.49, year: 79, region: "italy", claim: "record",
      text: "In the year 79 Vesuvius rained stones on Pompeii for about eighteen hours before the worst came. For much of that time people could still leave, and many did. The bodies of about 1,150 who were there at the end have been found. In 2024 ancient DNA showed that the adult with the golden bracelet, long believed to be a mother holding her child, was a man who was not related to the child.",
      videos: ["bCKdt4r6yrw"], shorts: ["V52_hsFqGxk"] }
  ];

  // The three kinds of claim, worded as in the "How it's made" section.
  var CLAIMS = {
    record:    { label: "Historical record", note: "Backed by records or physical evidence." },
    tradition: { label: "Tradition",         note: "A story handed down, not a documented fact." },
    debate:    { label: "Debate",            note: "Uncertain or disputed." }
  };

  window.AT_DATA = {
    EPISODES: EPISODES, SHORTS: SHORTS, FEATURED: FEATURED, PLAYLISTS: PLAYLISTS,
    ERAS: ERAS, REGIONS: REGIONS, EVENTS: EVENTS, CLAIMS: CLAIMS,
    eraOf: eraOf, whenOf: whenOf
  };
})();
