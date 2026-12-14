type ArchiveParticipant = { name: string; affiliation?: string };

type ArchiveTalk = {
  number?: number;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  speaker?: string;
  speakers?: ArchiveParticipant[];
  affiliation?: string;
  comment?: string;
  date: string;
  time: string;
  location?: string;
  context?: string;
  chair?: string;
  discussant?: string;
  presentations?: (ArchiveParticipant & { title: string })[];
  participants?: ArchiveParticipant[];
};

export const archiveSeasons: { season: string; slug: string; talks: ArchiveTalk[] }[] = [
  {
    season: "Spring 2026",
    slug: "spring-2026",
    talks: [
      {
        number: 40,
        title: "How to Think Like a Space Billionaire",
        speaker: "Valerie A. Olson",
        affiliation: "University of California, Irvine",
        date: "Tuesday, 17 February 2026",
        time: "10–11:30 EST",
        location: "Location: Online",
      },
      {
        number: 41,
        title: "Italy's Participation in Spacelab: A Case of Space Diplomacy?",
        speaker: "Piero Messina",
        affiliation: "Università degli Studi di Padova",
        date: "Tuesday, 10 March 2026",
        time: "10–11:30 EDT",
        location: "Location: Online",
      },
      {
        number: 42,
        title: "Eyes in the Sky: Inversion and Imagination from Earth to Satellite and Back",
        speaker: "Lilian Kroth",
        affiliation: "Université de Fribourg",
        date: "Tuesday, 14 April 2026",
        time: "10–11:30 EDT",
        location: "Location: Online",
      },
      {
        number: 43,
        title: "Prelude to the Space Age? Tracing the Cosmic in European Art around 1900",
        speaker: "Christina Ntanovasili",
        affiliation: "Aarhus Universitet",
        comment: "Comment by Joes Segal (The Wende Museum)",
        date: "Tuesday, 12 May 2026",
        time: "10–11:30 EDT",
        location: "Location: Online",
      },
    ],
  },
  {
    season: "Fall 2025",
    slug: "fall-2025",
    talks: [
      {
        number: 36,
        title: "History, Communication and the Global Imagination: A Roundtable in Honor of Martin J. Collins",
        speakers: [
          { name: "John Krige", affiliation: "Georgia Institute of Technology" },
          { name: "Teasel Muir-Harmony", affiliation: "Smithsonian National Air and Space Museum" },
          { name: "James Schwoch", affiliation: "Northwestern University" },
          { name: "James Merle Thomas", affiliation: "Helen Frankenthaler Foundation" },
          { name: "Adelheid Voskuhl", affiliation: "University of Pennsylvania" },
        ],
        comment: "Chair: Alexander C. T. Geppert (New York University/NYU Shanghai)",
        date: "Tuesday, 16 September 2025",
        time: "10–11:30 EDT",
        location: "Location: Online",
      },
      {
        number: 37,
        title: "Territory beyond Earth: Expansionist Cosmic Imaginaries and the China Dream",
        speaker: "Paloma Puente Lozano",
        affiliation: "Universidad Carlos III de Madrid",
        date: "Tuesday, 21 October 2025",
        time: "10–11:30 EDT",
        location: "Location: Online",
      },
      {
        number: 38,
        title: "The Post-Soviet Space Deal: Survival, Adaptation, Commercialization",
        speaker: "Olga Dubrovina",
        affiliation: "Università degli Studi di Milano",
        date: "Tuesday, 18 November 2025",
        time: "10–11:30 EST",
        location: "Location: Online",
      },
      {
        number: 39,
        title: "'New Planet, Dad. Please!' Multiplanetarity and Terralectics in Contemporary North American Astroculture",
        speaker: "Jens Temmen",
        affiliation: "Katholische Universität Eichstätt-Ingolstadt",
        date: "Tuesday, 2 December 2025",
        time: "10–11:30 EST",
        location: "Location: Online",
      },
    ],
  },
  {
    season: "Spring 2025",
    slug: "spring-2025",
    talks: [
      {
        number: 32,
        title: "History and Narrative in China's Space Program",
        speaker: "Tonio Savina",
        affiliation: "Sapienza Università di Roma",
        date: "Tuesday, 18 February 2025",
        time: "10–11:30 EST",
        location: "Location: Online",
      },
      {
        number: 34,
        title: "Where Were They? The Search for Extraterrestrial Intelligence in the First Space Age",
        speaker: "Robert Poole",
        affiliation: "University of Central Lancashire",
        date: "Tuesday, 18 March 2025",
        time: "10–11:30 EDT",
        location: "Location: Online",
      },
      {
        number: 33,
        title: "The Société Astronomique de France: A Global Popular Astronomy Network in the Belle Époque",
        speaker: "Laurence Guignard",
        affiliation: "Université Paris-Est Créteil",
        date: "Tuesday, 15 April 2025",
        time: "10–11:30 EDT",
        location: "Location: Online",
      },
      {
        number: 35,
        title: "Space on Display: A Conversation among Curators",
        speakers: [
          { name: "Aron Schöpf", affiliation: "Deutsches Museum" },
          { name: "Doug Millard", affiliation: "Science Museum" },
          { name: "Margaret Weitekamp", affiliation: "Smithsonian National Air and Space Museum" },
        ],
        comment: "Moderation: Alexander C. T. Geppert (NYU/NYU Shanghai)",
        date: "Tuesday, 20 May 2025",
        time: "10–11:30 EDT",
        location: "Location: Online",
      },
    ],
  },
  {
    season: "Fall 2024",
    slug: "fall-2024",
    talks: [
      {
        number: 28,
        title: "Heralds of the Search for Extraterrestrial Intelligence: The C/SETI Novel",
        speaker: "De Witt Douglas Kilgore",
        affiliation: "Indiana University",
        date: "Wednesday, 11 September 2024",
        time: "10–11:30 EDT",
        location: "Location: Online",
      },
      {
        number: 29,
        title: "Whither a Planetary Turn? A Roundtable",
        speakers: [
          { name: "Thore Bjørnvig", affiliation: "Copenhagen" },
          { name: "Alexander C. T. Geppert", affiliation: "NYU/NYU Shanghai" },
          { name: "Haitian Ma", affiliation: "Universiteit van Amsterdam" },
          { name: "Tilmann Siebeneichner", affiliation: "ZZF Potsdam" },
          { name: "Brad Tabas", affiliation: "ENSTA Bretagne" },
        ],
        comment: "Moderation: Fabienne Will (Deutsches Museum)",
        date: "Wednesday, 9 October 2024",
        time: "12–13:30 EDT",
        location: "Location: Online",
      },
      {
        number: 30,
        title: "Computer World: Satellites, Planetization and Pixelation",
        speaker: "Mia Bennett",
        affiliation: "University of Washington",
        date: "Wednesday, 6 November 2024",
        time: "10–11:30 EST",
        location: "Location: Online",
      },
      {
        number: 31,
        title: "New Directions in NASA History",
        speaker: "Brian Odom",
        affiliation: "NASA",
        date: "Wednesday, 4 December 2024",
        time: "10–11:30 EST",
        location: "Location: Online",
      },
    ],
  },
  {
    season: "Spring 2024",
    slug: "spring-2024",
    talks: [
      {
        number: 24,
        title: "Interplanetary Contamination: Insights from Apollo for Asteroids, Artemis and Mars",
        speaker: "Jonathan B. Wiener",
        affiliation: "Duke University",
        date: "Wednesday, 21 February 2024",
        time: "10–11:30 EST",
        location: "Location: Online",
      },
      {
        number: 25,
        title: "Words in Orbit: A Linguistic Inquiry into Outer Space",
        speaker: "Kajsa Törmä",
        affiliation: "Umeå universitet",
        date: "Wednesday, 13 March 2024",
        time: "10–11:30 EDT",
        location: "Location: Online",
      },
      {
        number: 26,
        title: "SETI during the Cold War: The Prague Spring and an International Symposium that Wasn't",
        speaker: "Gabriela Radulescu",
        affiliation: "Technische Universität Berlin",
        date: "Wednesday, 10 April 2024",
        time: "10–11:30 EDT",
        location: "Location: Online",
      },
      {
        number: 27,
        title: "Cosmism: A Spiritual Reenchantment of Technological Modernity",
        speaker: "Juliette Faure",
        affiliation: "Sciences Po/Université Paris II Panthéon-Assas",
        comment: "Comment by Michael Hagemeister (Ruhr-Universität Bochum)",
        date: "Wednesday, 8 May 2024",
        time: "10–11:30 EDT",
        location: "Location: Online",
      },
    ],
  },
  {
    season: "Fall 2023",
    slug: "fall-2023",
    talks: [
      {
        number: 20,
        title: "Mexico in Orbit: Modernity, Nationality and Satellite Fetishism",
        speaker: "Anne W. Johnson",
        affiliation: "Universidad Iberoamericana",
        date: "Wednesday, 13 September 2023",
        time: "10–11:30 EDT",
        location: "Location: Online",
      },
      {
        number: 22,
        title: "Woman/Astronaut: Sally Ride, Work and Gender in Space",
        speaker: "Michèle Matetschk",
        affiliation: "Humboldt-Universität zu Berlin",
        date: "Thursday, 5 October 2023",
        time: "10–11:30 EDT",
        location: "Location: Online",
      },
      {
        number: 21,
        title: "Politics, Personalities and Space Programs: The Case of Japan",
        speaker: "Brian Harvey",
        affiliation: "FBIS",
        date: "Wednesday, 8 November 2023",
        time: "10–11:30 EST",
        location: "Location: Online",
      },
      {
        number: 23,
        title: "The LDEF: How a Returned Satellite Changed the Perception of Near-Earth Space",
        speaker: "Luca Thanei",
        affiliation: "ETH Zürich",
        date: "Wednesday, 29 November 2023",
        time: "10–11:30 EST",
        location: "Location: Online",
      },
    ],
  },
  {
    season: "Spring 2023",
    slug: "spring-2023",
    talks: [
      {
        number: 16,
        title: "Historicizing the European Space Agency: An Archival Overview, 1987-2000",
        speaker: "Gherardo Bonini",
        affiliation: "Historical Archives of the European Union, Florence",
        date: "Wednesday, 22 February 2023",
        time: "10–11:30 EST",
        location: "Location: Online",
      },
      {
        number: 17,
        title: "Rocket Boys: Space Enthusiasm in Early 1960s France",
        speaker: "Catherine Radtka",
        affiliation: "Conservatoire national des arts et métiers, Paris",
        date: "Wednesday, 22 March 2023",
        time: "10–11:30 EDT",
        location: "Location: Online",
      },
      {
        number: 18,
        title: "Remaining in the Cradle: Amateurs and Children in Space",
        speaker: "Denis Sivkov",
        affiliation: "Russian Academy of National Economy and Public Administration, Moscow",
        date: "Wednesday, 19 April 2023",
        time: "10–11:30 EDT",
        location: "Location: Online",
      },
      {
        number: 19,
        title: "Planetizing History",
        speakers: [
          { name: "Alexander C. T. Geppert", affiliation: "NYU/NYU Shanghai" },
          { name: "Brad Tabas", affiliation: "ENSTA Bretagne" },
        ],
        comment: "Moderation: Anne Johnson (Universidad Iberoamericana)",
        date: "Thursday, 11 May 2023",
        time: "10–11:30 EDT",
        location: "Location: Online",
      },
    ],
  },
  {
    season: "Fall 2022",
    slug: "fall-2022",
    talks: [
      {
        number: 12,
        title: "'The Widest Practical and Appropriate Dissemination of Information:' Origins and Operations of NASA's History Program",
        speaker: "William P. Barry",
        affiliation: "former NASA Chief Historian",
        date: "Tuesday, 13 September 2022",
        time: "10:00–11:30 EDT",
        location: "Location: Online",
      },
      {
        number: 13,
        title: "How (Not) to Become a Superpower in Space: Spacelab, Europe and the Politics of Post-Apollo, 1972-1987",
        speaker: "Tilmann Siebeneichner",
        affiliation: "Zentrum für Zeithistorische Forschung Potsdam",
        date: "Tuesday, 18 October 2022",
        time: "10:00–11:30 EDT",
        location: "Location: Online",
      },
      {
        number: 14,
        title: "Aliens in Mexico! Extraterrestrials, Astroculture and Space Imaginaries",
        speaker: "Gloria Maritza Gómez Revuelta",
        affiliation: "El Colegio de México",
        date: "Tuesday, 1 November 2022",
        time: "10:00–11:30 EDT",
        location: "Location: Online",
      },
      {
        number: 15,
        title: "Making the Ariane Rocket: European Integration and Europe’s Future in Outer Space",
        speaker: "Nina Klimburg-Witjes",
        affiliation: "Universität Wien",
        date: "Tuesday, 6 December 2022",
        time: "9:00–10:30 EDT",
        location: "Location: Online",
        context: "Listed in the original Fall 2022 program.",
      },
    ],
  },
  {
    season: "Spring 2022",
    slug: "spring-2022",
    talks: [
      {
        number: 8,
        title: "How to Paint What You Can't See: Astronomical Illustration in the Space Age",
        speaker: "Lois Rosson",
        affiliation: "University of California, Berkeley",
        date: "Thursday, 24 February 2022",
        time: "12:00–13:30 EST",
        location: "Location: Online",
      },
      {
        number: 9,
        title: "The Cosmo-Political: Rethinking the Political in Outer Space",
        speaker: "Rory Rowan",
        affiliation: "Trinity College Dublin",
        date: "Friday, 8 April 2022",
        time: "12:00–13:30 EDT",
        location: "Location: Online",
      },
      {
        number: 10,
        title: "Demonstrating Friendship, Showcasing Parity: Decision-Making in the Apollo-Soyuz Test Project",
        speaker: "Darina Volf",
        affiliation: "Ludwig-Maximilians Universität München",
        date: "Thursday, 14 April 2022",
        time: "12:00–13:30 EDT",
        location: "Location: Online",
      },
      {
        number: 11,
        title: "The Intellectual Roots of Space Law: Jurists, Astroculture and Internationalism in the 1950s and 1960s",
        speaker: "François Rulier",
        affiliation: "Université Jean Jaurès, Toulouse",
        date: "Thursday, 12 May 2022",
        time: "12:00–13:30 EDT",
        location: "Location: Online",
      },
    ],
  },
  {
    season: "Fall 2021",
    slug: "fall-2021",
    talks: [
      {
        number: 4,
        title: "When Did Space Turn Dark?",
        speaker: "Vladimir Brljak",
        affiliation: "Durham University",
        date: "Thursday, 23 September 2021",
        time: "14:00–15:30 EDT",
        location: "Location: Online",
      },
      {
        number: 5,
        title: "Playing Utopia, Performing Nostalgia? The Contemporary Appeal of Space Race Science Fiction Cinema",
        speaker: "Natalija Majsova",
        affiliation: "University of Ljubljana",
        date: "Thursday, 21 October 2021",
        time: "14:00–15:30 EDT",
        location: "Location: Online",
      },
      {
        number: 6,
        title: "The Limits of Human Reality and the Senses of Outer Space: Philosophical Anthropology and the Study of Astroculture",
        speaker: "Brad Tabas",
        affiliation: "ENSTA Bretagne",
        date: "Thursday, 11 November 2021",
        time: "14:00–15:30 EST",
        location: "Location: Online",
      },
      {
        number: 7,
        title: "Rocket Stars in the Global Space Age: Clarke, Qian, Sarabhai, Jähn, Merbold and Tamayo",
        speakers: [
          { name: "Alexander Geppert", affiliation: "NYU/Caltech" },
          { name: "Maritza Gómez", affiliation: "Colegio de México" },
          { name: "Lu Liu", affiliation: "Georgia Institute of Technology" },
          { name: "Haitian Ma", affiliation: "University of Amsterdam" },
          { name: "Asif Siddiqi", affiliation: "Fordham University" },
          { name: "Tilmann Siebeneichner", affiliation: "Humboldt-Universität zu Berlin" },
          { name: "David Skogerboe", affiliation: "Utrecht University" },
        ],
        date: "Friday, 3 December 2021",
        time: "12:00–14:00 EST",
        location: "Location: Online",
      },
    ],
  },
  {
    season: "Summer 2021",
    slug: "summer-2021",
    talks: [
      {
        title: "Planetary Poetics and Politics in Post-War Europe",
        context: "Europe's Past, Present, and Future: Utopias and Dystopias. 27th International Conference of Europeanists, 21-25 June 2021. Mini-symposium 'European Space Futures, Real and Imagined'.",
        date: "Thursday, 24 June 2021",
        time: "10:00–11:30 EDT",
        chair: "Alexander C. T. Geppert (New York University and NYU Shanghai)",
        presentations: [
          { title: "From Dystopia on Earth to Utopia in Space, 1944-1969", name: "Robert Poole", affiliation: "University of Central Lancashire" },
          { title: "Speaking Space, 1954-1988", name: "Alexander Geppert" },
          { title: "Outer Space and the Cosmos in Environmental Poetry, 1970-1990", name: "Thore Bjørnvig", affiliation: "University of Copenhagen" },
          { title: "Europe, Utopia and the late Cold War", name: "Tilmann Siebeneichner", affiliation: "Humboldt-Universität zu Berlin" },
          { title: "Forgetting Nâzim Hikmet on the Ship to Mars", name: "Nicola Thomas", affiliation: "University of Bristol" },
        ],
        discussant: "Caitríona Ní Dhúill (University College Cork)",
      },
      {
        title: "European Astroculture and Beyond: A Roundtable",
        context: "Europe's Past, Present, and Future: Utopias and Dystopias. 27th International Conference of Europeanists, 21-25 June 2021. Mini-symposium 'European Space Futures, Real and Imagined'.",
        date: "Thursday, 24 June 2021",
        time: "12:00–13:30 EDT",
        chair: "Alexander C. T. Geppert (New York University and NYU Shanghai)",
        participants: [
          { name: "Martin Collins", affiliation: "Smithsonian National Air and Space Museum" },
          { name: "De Witt Douglas Kilgore", affiliation: "Indiana University" },
          { name: "Nina Wormbs", affiliation: "KTH Royal Institute of Technology" },
          { name: "Richard Toye", affiliation: "University of Exeter" },
        ],
      },
      {
        title: "Imagining, Limiting, Militarizing: European Astroculture and Beyond",
        context: "Tensions of Europe Digital Workshop Festival 2021, 28 June - 2 July 2021",
        date: "Monday, 28 June 2021",
        time: "17:00–19:00 CET",
        chair: "Alexander C. T. Geppert (New York University and NYU Shanghai)",
        participants: [
          { name: "Martin Collins", affiliation: "Smithsonian National Air and Space Museum" },
          { name: "Valerie Olson", affiliation: "UC Irvine" },
          { name: "Amanda Rees", affiliation: "University of York" },
          { name: "Tilmann Siebeneichner", affiliation: "Humboldt-Universität zu Berlin" },
          { name: "Guillaume de Syon", affiliation: "Albright College" },
          { name: "Brad Tabas", affiliation: "ENSTA Bretagne" },
        ],
      },
    ],
  },
  {
    season: "Spring 2021",
    slug: "spring-2021",
    talks: [
      {
        number: 1,
        title: "Dark Skies: Geography, Geopolitics and Geohistory of Outer Space",
        speaker: "Daniel Deudney",
        affiliation: "Johns Hopkins University",
        date: "Wednesday, 10 February 2021",
        time: "14:00–15:30 EST",
        location: "Location: Online",
      },
      {
        number: 2,
        title: "The Eighth Continent: Lunar Enclosures in the Twenty-First Century Race for the Moon",
        speaker: "Tamara Álvarez",
        affiliation: "The New School",
        date: "Wednesday, 24 March 2021",
        time: "14:00–15:30 EST",
        location: "Location: Online",
      },
      {
        number: 3,
        title: "Militant Astroculture and the Cold War: A Roundtable",
        speakers: [
          { name: "Alexander Geppert", affiliation: "NYU" },
          { name: "Daniel Brandau", affiliation: "FU Berlin" },
          { name: "Tilmann Siebeneichner", affiliation: "HU Berlin" },
        ],
        comment: "In conversation with Martin Collins (Smithsonian National Air and Space Museum), Amanda Rees (York) and Guillaume de Syon (Albright College).",
        date: "Wednesday, 21 April 2021",
        time: "14:00–15:30 EST",
        location: "Location: Online",
      },
    ],
  },
];

export const fall2026Talks = [
  {
    number: 44,
    startsAt: "2026-09-15T14:00:00Z",
    title:
      "A Mountain in Space: Taixu and the Buddhist Imagination of the Cosmos",
    speaker: "Ben Van Overmeire",
    affiliation: "Duke Kunshan University",
    date: "Tuesday, 15 September 2026",
    time: "10–11:30 EDT/15–16:30 BST/16–17:30 CEST/22:00–23:30 CST",
    registrationUrl:
      "https://nyu.zoom.us/meeting/register/4_SxPo5hQ9e9UAOptjBw-g",
    image: "/talk-images/van-overmeire-taixu-london-1929.png",
    imageAlt: "Taixu in London in 1929",
    description:
      "When the famous Chinese Buddhist monk and reformer Taixu (1890-1947) attempted to make sense of how Western astronomy could be reconciled to Buddhist cosmology, he did something strange and original: he claimed that the traditional flat-earth geocentric Buddhist geography, which posited that at the center of the world there is a gigantic mountain around which sentient beings lived, was in fact a map of the solar system. This talk will first explain how and why Taixu justified this argument, drawing on an important but hitherto untranslated essay. Then it will place Taixu's work within a broader framework, showing that Buddhism has been a persistent influence on the human imagination of outer space, from 'Star Wars' to 'The Three Body Problem.'",
  },
  {
    number: 45,
    startsAt: "2026-10-13T14:00:00Z",
    title:
      "SETI@home 2.0: UFOs, Politics and the Science of Extraterrestrial Intelligence",
    speaker: "Christian Peters",
    affiliation: "Universität Bremen",
    comment: "Comment by Thore Bjørnvig (Copenhagen)",
    date: "Tuesday, 13 October 2026",
    time: "10–11:30 EDT/15–16:30 BST/16–17:30 CEST/22:00–23:30 CST",
    registrationUrl:
      "https://nyu.zoom.us/meeting/register/W-t9YWNjRhOrsbJt6dB7EQ",
    image: "/talk-images/peters-uap.jpg",
    imageAlt: "UAP footage still",
    description:
      "Since the launch of Project Ozma in 1960, SETI researchers have searched for extraterrestrial intelligence, while UFO researchers have argued that evidence of non-human intelligence may already exist on Earth. Despite this apparent overlap, the two fields remained largely separate for decades. That divide is now under pressure. Since the 2022 Congressional hearings, whistleblower claims, government reports, and growing academic engagement have pushed unidentified anomalous phenomena (UAP) from the margins into political and scientific debate. While their nature remains contested, this talk examines what their changing status reveals about the social organization of knowledge. Why did UAP become a scientific taboo, and why are some governments less willing to sustain it? The answer may illuminate how societies respond to evidence of other capable minds, whether extraterrestrial or artificial.",
  },
  {
    number: 46,
    startsAt: "2026-11-03T15:00:00Z",
    title:
      "The Kuafu Paradox: Why China's Flagship Solar Mission Failed to Launch",
    speaker: "Zhihui Zhang",
    affiliation: "Chinese Academy of Sciences",
    comment: "Comment by Zuoyue Wang (California State Polytechnic University)",
    date: "Tuesday, 3 November 2026",
    time: "10–11:30 EST/15–16:30 GMT/16–17:30 CET/23:00–00:30 CST",
    registrationUrl:
      "https://nyu.zoom.us/meeting/register/kxh78i4OTk-BZyZlbngJIw",
    image: "/talk-images/zhang-kuafu-project.png",
    imageAlt: "Diagram of the Kuafu Project solar monitoring mission",
    description:
      "This paper examines the stalled Kuafu Program, a Chinese solar-terrestrial observation mission proposed in 2003 by leading space scientists, including Tu Chuanyi. Designed as a three-satellite constellation aligned with NASA's International Living With a Star (ILWS) framework and extending SOHO's observational legacy, Kuafu received official approval and attracted international attention. Yet the program was indefinitely suspended in 2014. The paper argues that its stagnation reflected the intersection of geopolitical tensions, institutional priorities, and divisions within Chinese and international scientific communities. Although China launched a smaller solar-observation satellite, Kuafu-1, in 2022, officials have not confirmed continuity with the original program. Kuafu thus reveals the fragile politics behind international collaboration in emerging space-science programs.",
  },
  {
    number: 47,
    startsAt: "2026-12-01T15:00:00Z",
    title:
      "When Is a Planet Just Right? Su-Shu Huang and the Concept of the Habitable Zone",
    speaker: "Michael Robinson",
    affiliation: "University of Hartford",
    date: "Tuesday, 1 December 2026",
    time: "10–11:30 EST/15–16:30 GMT/16–17:30 CET/23:00–00:30 CST",
    registrationUrl:
      "https://nyu.zoom.us/meeting/register/rOBtgTQjQJizfH_MB4ntyw",
    image: "/talk-images/robinson-habitable-zone.jpg",
    imageAlt: "Habitable zone diagram showing too hot, just right, and too cold regions",
    description:
      "In 1961, a group of scientists met at the Green Bank Observatory in West Virginia, USA, to discuss the search for extraterrestrial intelligence. The meeting included men who would become Space Age celebrities: Frank Drake, John Lilly and Carl Sagan. Yet one of the scientists at this meeting, Su-Shu Huang, was barely mentioned by his peers and remained unknown to the public, even though his research on planetary 'habitable zones' has become an ur-text of exoplanet research, cited ten times more frequently now than when he was alive. This talk examines the evolution of Huang's habitable zone as an idea. Although astronomers have now brought thousands of exoplanets into focus, the identification of a 'Goldilocks Zone' favorable to life remains controversial and difficult to resolve.",
  },
];

type UpcomingSeasonTalk = {
  number: number;
  startsAt: string;
  title: string;
  speakers: ArchiveParticipant[];
  chair?: ArchiveParticipant;
  date: string;
  time: string;
  registrationUrl: string;
  image: string;
  imageAlt: string;
  imageCredit: string;
  description: string;
  descriptionEmphasis?: string;
};

const spring2027Talks: UpcomingSeasonTalk[] = [
  {
    number: 48,
    startsAt: "2027-02-02T15:00:00Z",
    title: "Space on Display, pt. 2: Ottawa, Paris, Vienna",
    speakers: [
      { name: "Christian Klösch", affiliation: "Technisches Museum Wien" },
      { name: "Mark Read", affiliation: "Cité des Sciences et de l’Industrie" },
      { name: "Valerie Wood", affiliation: "Ingenium – Canada's Museums of Science and Innovation" },
    ],
    date: "Tuesday, 2 February 2027",
    time: "10–11:30 EST/15–16:30 GMT/16–17:30 CET/23–00:30 CST",
    registrationUrl: "https://nyu.zoom.us/meeting/register/i91en_W1ToGGqS7ej3f-qA",
    image: "/talk-images/space-on-display-part-2.jpg",
    imageAlt: "A full-size spacecraft module displayed in a museum gallery",
    imageCredit: "A. Robin/EPPDCSI",
    description:
      "This NYU Space Talk continues a conversation begun in 2025 with museum specialists from London, Munich and Washington, DC. This time, curators from the Canada Aviation and Space Museum in Ottawa, the Cité des Sciences et de l’Industrie in Paris and the Technisches Museum in Vienna will discuss the challenges and opportunities of putting space on display for a broader audience. The three speakers will consider how rapid changes in spaceflight and exploration worldwide bear on their collecting, display and interpretation practices, with particular attention to practical and conceptual issues in space historiography, museology and public history.",
  },
  {
    number: 49,
    startsAt: "2027-03-02T15:00:00Z",
    title: "Chronicling the Space Age",
    speakers: [{ name: "Jonathan McDowell", affiliation: "Durham University" }],
    date: "Tuesday, 2 March 2027",
    time: "10–11:30 EST/15–16:30 GMT/16–17:30 CET/23–00:30 CST",
    registrationUrl: "https://nyu.zoom.us/meeting/register/rjuYUeZbTXCLs5Y7fTi6IA",
    image: "/talk-images/mcdowell-orbital-population.jpg",
    imageAlt: "Stacked chart showing the growth of satellites and debris in orbit since the 1950s",
    imageCredit: "Jonathan's Space Home Page",
    descriptionEmphasis: "Jonathan’s Space Report",
    description:
      "The General Catalog of Space Objects (GCAT) is a comprehensive database covering space activities since the earliest suborbital launches of the 1940s. Released in 2020, it grew out of Jonathan’s Space Report (JSR), a newsletter that has tracked satellite launches since 1989. This talk will describe the structure of the catalog, the research that goes into compiling it, and the challenges involved in keeping individual records accurate and up to date. It will also discuss some of the decisions about what to include. Examples will then show how the catalog can provide insight into the dramatic changes in spaceflight over the past decade, including the advent of mega-constellations, the rise of China's commercial space sector and the increase in satellite reentries.",
  },
  {
    number: 50,
    startsAt: "2027-04-06T14:00:00Z",
    title: "NYU Space Talks @ 50: A Roundtable",
    speakers: [
      { name: "Christoph Conrad", affiliation: "Université de Genève" },
      { name: "Kathryn Denning", affiliation: "York University" },
      { name: "De Witt Douglas Kilgore", affiliation: "Indiana University" },
      { name: "Robert Poole", affiliation: "University of Lancashire" },
      { name: "Denis Sivkov", affiliation: "Saint Tikhon's Orthodox University" },
      { name: "Brad Tabas", affiliation: "ENSTA Institut Polytechnique de Paris" },
      { name: "Itir Toksöz", affiliation: "Doğuş University" },
    ],
    chair: { name: "Alexander C. T. Geppert", affiliation: "New York University/NYU Shanghai" },
    date: "Tuesday, 6 April 2027",
    time: "10–11:30 EDT/15–16:30 BST/16–17:30 CEST/22–23:30 CST",
    registrationUrl: "https://nyu.zoom.us/meeting/register/DJeatg0WTc-Gx76WB0Ergw",
    image: "/talk-images/space-talks-50-roundtable.jpg",
    imageAlt: "Illustrated solar system map showing planetary orbits and early spacecraft trajectories",
    imageCredit: "Jan Klima, Slunecni soustava (1965)",
    description:
      "The fiftieth installment of the 'NYU Space Talks: History, Politics, Astroculture' lecture series is an occasion to pause and take stock. Seven regular participants and longtime contributors from Canada, France, Great Britain, Switzerland, Turkey, Russia and the United States, representing history, anthropology, literary studies, philosophy and political science, will discuss the achievements and challenges of this globe-spanning collective effort. What have we learned? What is the state of the field (if there is one)? And which topics and approaches merit closer attention? After the brief presentations, audience members are invited to share their own reflections and suggestions.",
  },
  {
    number: 51,
    startsAt: "2027-05-04T14:00:00Z",
    title: "A Trip to the Moon at the Fairground: From Coney Island to the Viennese Prater",
    speakers: [{ name: "Gudrun Rath", affiliation: "Kunstuniversität Linz" }],
    date: "Tuesday, 4 May 2027",
    time: "10–11:30 EDT/15–16:30 BST/16–17:30 CEST/22–23:30 CST",
    registrationUrl: "https://nyu.zoom.us/meeting/register/0yl9I2qSRKytasGlC8OkQg",
    image: "/talk-images/rath-prater-rocket-ride.jpg",
    imageAlt: "Pink German-language ticket for a single ride on the Raketenbahn at Vienna’s Prater",
    imageCredit: "E. Zawadil, Praterhütte Nr. 68, Wien Museum (ca. 1944)",
    description:
      "This paper examines how mid-nineteenth- to mid-twentieth-century fairground attractions such as the 'Trip to the Moon' at New York’s Coney Island made outer space experiences accessible to a wider public, combining distinctive aesthetic and bodily sensations with an escape from everyday life. The focus is on the Viennese Prater. From the 1840s to the 1960s, its space-themed rides included one inspired by the original lunar ride as well as ‘Festival on the Mars’. The paper argues that these fairground attractions provided more than just popular pleasures because of their close ties to the Prater’s history as a testing ground for new technologies and aeronautical engineering and, more broadly, as a site of social experimentation.",
  },
];

export const currentSeason = {
  label: "Spring 2027",
  shortLabel: "Spr 27",
  title: "Season XIII",
  talks: spring2027Talks,
};
