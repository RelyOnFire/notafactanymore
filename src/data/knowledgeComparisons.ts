import type { ErrorPatternId, CorrectionMechanismId } from './knowledgeOntology';
import type { knowledgeAssignments } from './knowledgeOntology';
import type { SiteLocale } from '../lib/i18n';

type Copy = Record<SiteLocale, string>;
export type CaseReference = {
  entry: keyof typeof knowledgeAssignments;
  source: { url: string; purpose: string };
};
type Case = CaseReference & {
  name: Copy;
  finding: Copy;
  term: ErrorPatternId | CorrectionMechanismId;
};
type Comparison = {
  id: string;
  question: Copy;
  insight: Copy;
  limit: Copy;
  cases: [Case, Case];
  challenge: CaseReference & { question: Copy; answer: Copy };
};

export const comparisons: Comparison[] = [
  {
    id: 'when-is-one-observation-enough',
    question: {
      en: 'When is one observation enough?',
      de: 'Wann genügt eine einzige Beobachtung?',
    },
    insight: {
      en: 'A trawler brings up a fish thought to be extinct. Now imagine a worker with back pain who returns to work after two days in bed. Both observations could be perfectly accurate. Why can one settle a scientific dispute while the other leaves the crucial question open?',
      de: 'Ein Fischerboot holt einen Fisch an Bord, der als ausgestorben galt. Stell dir nun einen Mann mit Kreuzschmerzen vor, der nach zwei Tagen Bettruhe wieder zur Arbeit geht. Beide Berichte können völlig zutreffen. Warum kann der eine einen wissenschaftlichen Streit entscheiden, während der andere die entscheidende Frage offenlässt?',
    },
    cases: [
      {
        entry: 'coelacanth-extinct',
        term: 'counterexample-discovery',
        name: { en: 'Could any coelacanth still be alive?', de: 'Konnte es noch lebende Quastenflosser geben?' },
        finding: {
          en: 'In 1938 Marjorie Courtenay-Latimer spotted an unfamiliar fish in a South African trawler’s catch. J. L. B. Smith identified it as a coelacanth. If the entire lineage had died out millions of years earlier, that fish could never have been in the net. One verified specimen settled the question.',
          de: '1938 entdeckte Marjorie Courtenay-Latimer im Fang eines südafrikanischen Trawlers einen ungewöhnlichen Fisch. J. L. B. Smith identifizierte ihn als Quastenflosser. Wäre die ganze Linie vor Millionen von Jahren ausgestorben, hätte dieser Fisch nie im Netz landen können. Ein sicher bestimmtes Exemplar genügte.',
        },
        source: { url: 'https://www.nhm.ac.uk/discover/coelacanths-the-fish-that-outdid-the-loch-ness-monster.html', purpose: 'Historical context' },
      },
      {
        entry: 'back-pain-requires-bed-rest',
        term: 'controlled-experiment',
        name: { en: 'Did bed rest speed up recovery?', de: 'Beschleunigte Bettruhe die Genesung?' },
        finding: {
          en: 'The worker might have returned just as soon, or sooner, by staying active. A trial in Helsinki randomly assigned 186 people with acute, nonspecific low-back pain to two days of bed rest, exercises or ordinary activity as tolerated. Over 12 weeks the median time off work was six days with bed rest and four with ordinary activity.',
          de: 'Der Mann hätte bei normaler Alltagsaktivität ebenso schnell oder sogar früher zurückkehren können. In Helsinki teilten Forschende 186 Personen mit akuten unspezifischen Kreuzschmerzen nach dem Zufallsprinzip in drei Gruppen ein. Sie sollten zwei Tage im Bett bleiben, Übungen machen oder im Rahmen ihrer Beschwerden den Alltag fortsetzen. Über zwölf Wochen betrug die Fehlzeit im Median sechs Tage bei Bettruhe und vier bei Alltagsaktivität.',
        },
        source: { url: 'https://www.nejm.org/doi/full/10.1056/NEJM199502093320602', purpose: 'Primary research' },
      },
    ],
    limit: {
      en: 'Could you see the same thing if your explanation were wrong? A living coelacanth rules out the extinction of its entire lineage millions of years ago. A worker can get better even if bed rest slows recovery. The trial estimates the difference between groups, while the exact day this worker would have returned under the other treatment remains unknowable.',
      de: 'Hätte man dasselbe beobachten können, wenn die Vermutung falsch wäre? Ein bestätigter Fang schließt das frühere Aussterben der ganzen Linie aus. Ein Mensch kann auch dann genesen, wenn Bettruhe die Genesung verzögert. Die Studie schätzt den Unterschied zwischen Gruppen. Wann genau dieser Mann unter der anderen Behandlung zurückgekehrt wäre, bleibt offen.',
    },
    challenge: {
      entry: 'appendicitis-always-requires-immediate-surgery',
      question: {
        en: 'A patient with confirmed uncomplicated appendicitis recovers after antibiotics, without immediate surgery. Can that one recovery show that immediate surgery is sometimes avoidable? Can it show that antibiotics caused the recovery?',
        de: 'Eine Patientin mit gesicherter unkomplizierter Appendizitis erholt sich nach einer Antibiotikabehandlung ohne sofortige Operation. Zeigt dieser eine Fall, dass eine sofortige Operation manchmal vermeidbar ist? Belegt er auch, dass die Antibiotika die Genesung bewirkt haben?',
      },
      answer: {
        en: 'Yes to the first question. This patient recovered without an immediate operation, which is enough to rule out “every case requires one.” The second question needs a comparison. The same patient might also have recovered without antibiotics. The risk of recurrence is a further question that takes follow-up.',
        de: 'Die erste Frage lässt sich bejahen. Die Genesung ohne sofortige Operation widerlegt die Aussage, dass jeder Fall eine solche erfordert. Die zweite Frage verlangt einen Vergleich. Vielleicht wäre die Patientin auch ohne Antibiotika genesen. Um das Rückfallrisiko zu bestimmen, braucht man außerdem Nachbeobachtungen.',
      },
      source: { url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7386163/', purpose: 'Current evidence' },
    },
  },
  {
    id: 'what-repeated-observations-miss',
    question: {
      en: 'When can a hundred observations repeat the same mistake?',
      de: 'Wann können hundert Beobachtungen denselben Irrtum bestätigen?',
    },
    insight: {
      en: 'Another night at the telescope and another statue in a museum could each reinforce an error. The crucial question was what had to happen for a particular view to reach the observer at all.',
      de: 'Eine weitere Nacht am Teleskop und eine weitere Statue im Museum konnten einen Irrtum festigen. Entscheidend war, unter welchen Bedingungen die Beobachter überhaupt etwas zu sehen bekamen.',
    },
    cases: [
      {
        entry: 'mercury-synchronous-rotation',
        term: 'appearance-as-reality',
        name: { en: 'The face of Mercury', de: 'Merkurs scheinbar unverändertes Gesicht' },
        finding: {
          en: 'At favorable viewing times, Mercury repeatedly presented nearly the same terrain. That made an 88-day rotation look plausible. In 1965 radar measured the spin independently of recognizable surface markings and put it at about 59 days.',
          de: 'Zu günstigen Beobachtungszeiten zeigte Merkur immer wieder fast dieselbe Landschaft. Eine Drehung in 88 Tagen erschien plausibel. 1965 ergab eine Radarmessung rund 59 Tage, ohne dass dafür Oberflächenmerkmale wiedererkannt werden mussten.',
        },
        source: { url: 'https://ui.adsabs.harvard.edu/abs/1965Natur.206Q1240P', purpose: 'Primary research' },
      },
      {
        entry: 'classical-statues-were-unpainted-white',
        term: 'appearance-as-reality',
        name: { en: 'The color of ancient marble', de: 'Die Farbe antiker Marmorstatuen' },
        finding: {
          en: 'Marble survived centuries of weathering and cleaning better than its paint. A gallery full of pale statues could therefore give remarkably consistent evidence about what survives. Pigment traces recovered on the stone answered the different question of what viewers once saw.',
          de: 'Marmor überstand Verwitterung und Reinigung besser als seine Bemalung. Ein ganzer Saal heller Statuen konnte also zuverlässig zeigen, was erhalten blieb. Pigmentspuren auf dem Stein gaben Auskunft darüber, was Menschen in der Antike sahen.',
        },
        source: { url: 'https://www.metmuseum.org/essays/polychromy-of-roman-marble-sculpture', purpose: 'Current evidence' },
      },
    ],
    challenge: {
      entry: 'deep-ocean-floor-flat-featureless',
      question: {
        en: 'Imagine a ship measures the same stretch of smooth seabed on a hundred crossings. You have one voyage left to test whether the whole basin is flat. Where would you sail?',
        de: 'Ein Schiff misst auf hundert Überfahrten immer denselben ebenen Abschnitt des Meeresbodens. Du hast noch eine Fahrt, um zu prüfen, ob das ganze Becken flach ist. Welche Route wählst du?',
      },
      answer: {
        en: 'Cross the old route and take soundings in unsurveyed water. Repeating the original line improves your estimate along that line. A new route can reveal a ridge that every earlier voyage missed. In the 1870s, surveys across the Pacific found evidence of both ridges and trenches.',
        de: 'Kreuze die bisherige Route und lote bisher unerforschte Gebiete aus. Wiederholte Messungen auf derselben Strecke machen die Tiefenangaben dort genauer. Auf einer neuen Route kann ein bislang übersehener Rücken auftauchen. Bei Vermessungen quer durch den Pazifik in den 1870er-Jahren fanden sich Hinweise auf Rücken und Tiefseegräben.',
      },
      source: { url: 'https://oceanexplorer.noaa.gov/history/timeline-the-breakthrough-years-1866-1922/', purpose: 'Historical context' },
    },
    limit: {
      en: 'Mercury’s missing views still existed and could be measured another way. Much ancient paint is gone for good. A surviving trace can establish the presence of color while leaving the complete design uncertain.',
      de: 'Die übrigen Seiten Merkurs waren weiterhin da und ließen sich auf anderem Weg untersuchen. Viel antike Farbe ist endgültig verloren. Eine Pigmentspur kann Bemalung belegen, auch wenn das vollständige Muster offenbleibt.',
    },
  },
  {
    id: 'a-test-of-timing',
    question: { en: 'What dates would have to line up for this story to work?', de: 'Welche Ereignisse müssten zeitlich zusammenpassen?' },
    insight: {
      en: 'A migration attributed to a technology requires the technology to be widespread in time. Two craters attributed to a single incoming pair require simultaneous impacts. Both explanations made a prediction about dates that could be tested independently of the resemblance that suggested them.',
      de: 'Soll eine Technik eine Wanderung erklären, muss sie rechtzeitig verbreitet gewesen sein. Sollen zwei Krater auf einen Doppelasteroiden zurückgehen, müssen die Einschläge gleichzeitig erfolgt sein. Beide Erklärungen machten eine zeitliche Vorhersage, die sich unabhängig prüfen ließ.',
    },
    cases: [
      {
        entry: 'yamnaya-expansion-was-powered-by-domestic-horses',
        term: 'dating-chronology',
        name: { en: 'Horses and the Yamnaya migration', de: 'Pferde und die Ausbreitung der Jamnaja' },
        finding: {
          en: 'Ancient genomes place the rapid spread of the main domestic horse lineage around 2200 BCE. The major Yamnaya expansion into Europe had already taken place around 3000 BCE. Herds from that later expansion arrived too late to account for the migration.',
          de: 'Alte Genome datieren die rasche Verbreitung der wichtigsten Hauspferdelinie auf etwa 2200 v. Chr. Die große Ausbreitung der Jamnaja nach Europa hatte bereits um 3000 v. Chr. stattgefunden. Herden aus der späteren Expansion kamen als Motor dieser Wanderung zu spät.',
        },
        source: { url: 'https://doi.org/10.1038/s41586-024-07597-5', purpose: 'Primary research' },
      },
      {
        entry: 'ries-steinheim-were-one-double-impact',
        term: 'dating-chronology',
        name: { en: 'The Ries and Steinheim craters', de: 'Die Krater im Ries und in Steinheim' },
        finding: {
          en: 'The two German craters lie only about 40 km apart. Researchers identified two layers disturbed by seismic shaking, with undisturbed sediment between them. They inferred an interval of roughly half a million to a million years between the impacts.',
          de: 'Die beiden Krater liegen nur rund 40 km auseinander. Forschende fanden zwei durch Erschütterungen verformte Schichten, zwischen denen ungestörtes Sediment lag. Daraus und aus Fossilfunden erschlossen sie einen Abstand von etwa einer halben bis einer Million Jahren.',
        },
        source: { url: 'https://www.nature.com/articles/s41598-022-21409-8', purpose: 'Primary research' },
      },
    ],
    challenge: {
      entry: 'stonehenge-was-built-by-druids',
      question: {
        en: 'Suppose someone found a reliable account of Druids holding a ceremony at Stonehenge. Would that settle who built it?',
        de: 'Angenommen, jemand findet einen verlässlichen Bericht über eine Zeremonie von Druiden in Stonehenge. Wäre damit geklärt, wer die Anlage gebaut hat?',
      },
      answer: {
        en: 'It would tell us who used the site on one occasion. To identify the builders, the account would have to connect the Druids to construction. Stonehenge had already been abandoned for at least a thousand years when Druids first appeared in written records.',
        de: 'Der Bericht würde eine Nutzung der Anlage belegen. Um die Erbauer zu bestimmen, müsste er die Druiden mit den Bauarbeiten in Verbindung bringen. Als Druiden erstmals in schriftlichen Quellen auftauchten, war Stonehenge bereits seit mindestens tausend Jahren aufgegeben.',
      },
      source: { url: 'https://www.english-heritage.org.uk/learn/story-of-england/prehistory/religion/', purpose: 'Historical context' },
    },
    limit: {
      en: 'The crater interpretation depends on linking each disturbed layer to its impact. The horse evidence concerns population-wide mobility. It leaves open whether individual Yamnaya people handled or rode horses.',
      de: 'Bei den Kratern hängt die Deutung davon ab, dass jede gestörte Schicht dem jeweiligen Einschlag zugeordnet werden kann. Die Pferdegenome geben Auskunft über Mobilität im großen Maßstab. Ob einzelne Menschen der Jamnaja Pferde hielten oder ritten, bleibt offen.',
    },
  },
  {
    id: 'the-outcome-that-wasnt-measured',
    question: { en: 'What if the measurement improves and the outcome gets worse?', de: 'Was, wenn der Messwert besser und das Ergebnis schlechter wird?' },
    insight: {
      en: 'An indicator can be measured accurately and still answer the wrong question. In these cases the gap becomes visible by naming the outcome, the population and the time span the original measurement left out.',
      de: 'Ein Indikator kann präzise gemessen sein und trotzdem die falsche Frage beantworten. In beiden Fällen wird die Lücke sichtbar, sobald man benennt, welches Ergebnis, welche Population und welchen Zeitraum die Messung ausließ.',
    },
    cases: [
      {
        entry: 'suppressing-arrhythmias-after-heart-attack-saves-lives',
        term: 'population-outcomes',
        name: { en: 'A better-looking ECG', de: 'Ein unauffälligeres EKG' },
        finding: {
          en: 'After a heart attack, premature ventricular beats predicted higher risk. Encainide and flecainide suppressed those beats. When the CAST trial compared survival, more patients died on the drugs than on placebo.',
          de: 'Nach einem Herzinfarkt gingen vorzeitige Kammerschläge mit einem höheren Risiko einher. Encainid und Flecainid unterdrückten diese Schläge. Als die CAST-Studie das Überleben verglich, starben unter den Wirkstoffen mehr Patienten als unter Placebo.',
        },
        source: { url: 'https://www.nejm.org/doi/full/10.1056/NEJM198908103210629', purpose: 'Primary research' },
      },
      {
        entry: 'ddt-is-environmentally-harmless',
        term: 'population-outcomes',
        name: { en: 'A pesticide’s short-term safety', de: 'Die kurzfristige Sicherheit eines Insektizids' },
        finding: {
          en: 'DDT killed insects and had relatively low immediate toxicity to humans. Bird reproduction depended on another exposure entirely. Its persistent breakdown product DDE accumulated in food webs and thinned eggshells in sensitive species.',
          de: 'DDT tötete Insekten und war für Menschen vergleichsweise wenig akut giftig. Für die Fortpflanzung von Vögeln zählte eine andere Belastung. Das langlebige Abbauprodukt DDE reicherte sich in Nahrungsnetzen an und ließ bei empfindlichen Arten die Eierschalen dünner werden.',
        },
        source: { url: 'https://archive.epa.gov/epa/aboutepa/eagles-other-birds-thrive-after-epas-1972-ddt-ban.html', purpose: 'Current evidence' },
      },
    ],
    challenge: {
      entry: 'radical-mastectomy-best-survival',
      question: {
        en: 'A more extensive operation removes more tissue around an early breast cancer. What would you need to measure before telling patients it gives them a better chance of living longer?',
        de: 'Bei einer größeren Operation wird mehr Gewebe um einen frühen Brusttumor entfernt. Was müsste man messen, um Patientinnen sagen zu können, dass sie dadurch bessere Überlebenschancen haben?',
      },
      answer: {
        en: 'Compare survival over time in similar groups assigned to the different operations. The amount of tissue removed describes the operation. Randomized trials found no survival advantage for radical surgery in the women with early breast cancer they studied.',
        de: 'Man müsste das Überleben vergleichbarer Gruppen über längere Zeit verfolgen, nachdem die Operationsverfahren zufällig zugeteilt wurden. Die Menge des entfernten Gewebes beschreibt den Eingriff. In randomisierten Studien hatten die untersuchten Frauen mit frühem Brustkrebs durch die radikalere Operation keinen Überlebensvorteil.',
      },
      source: { url: 'https://prevention.cancer.gov/about-dcp/history-and-timeline/commemoration-50th/umberto-veronesi', purpose: 'Historical context' },
    },
    limit: {
      en: 'CAST compared a marker and survival in the same patient population. The DDT inference crossed species and time scales. A short-term toxicity test could be accurate for humans and still say very little about the next generation of birds.',
      de: 'CAST verglich einen Messwert und das Überleben in derselben Patientengruppe. Bei DDT übertrug man Befunde auf andere Arten und Zeiträume. Ein Test zur akuten Giftigkeit für Menschen konnte zutreffen und dennoch kaum etwas über die nächste Vogelgeneration aussagen.',
    },
  },
  {
    id: 'how-far-one-exception-reaches',
    question: { en: 'Exactly how much can one exception overturn?', de: 'Wie viel kann ein einziges Gegenbeispiel widerlegen?' },
    insight: {
      en: 'One specimen can settle an existence question. How often something occurs, where it occurs and under what conditions it persists are separate questions that require more observations.',
      de: 'Ein einziges Exemplar kann eine Existenzfrage entscheiden. Wie häufig etwas vorkommt, wo es vorkommt und unter welchen Bedingungen es Bestand hat, erfordert weitere Beobachtungen.',
    },
    cases: [
      {
        entry: 'coelacanth-extinct',
        term: 'counterexample-discovery',
        name: { en: 'A living coelacanth', de: 'Ein lebender Quastenflosser' },
        finding: {
          en: 'A fish caught off South Africa in 1938 belonged to a lineage known only from fossils. That one catch established that the lineage had living representatives. It could not establish the size of the population or which fossil species had survived.',
          de: 'Ein 1938 vor Südafrika gefangener Fisch gehörte zu einer bis dahin nur fossil bekannten Linie. Ein Fang belegte, dass die Linie lebende Vertreter hatte. Über die Größe der Population oder das Überleben einzelner fossiler Arten gab er keine Auskunft.',
        },
        source: { url: 'https://www.nhm.ac.uk/discover/coelacanths-the-fish-that-outdid-the-loch-ness-monster.html', purpose: 'Historical context' },
      },
      {
        entry: 'noble-gases-are-completely-inert',
        term: 'counterexample-discovery',
        name: { en: 'A compound of xenon', de: 'Eine Xenonverbindung' },
        finding: {
          en: 'In 1962 Neil Bartlett produced a compound of xenon. A single successful reaction was enough to overturn the prohibition on noble-gas compounds. The familiar observation that most noble gases rarely react under ordinary conditions still held.',
          de: '1962 stellte Neil Bartlett eine Xenonverbindung her. Eine erfolgreiche Reaktion genügte, um die angenommene Unmöglichkeit von Edelgasverbindungen zu widerlegen. Dass die meisten Edelgase unter gewöhnlichen Bedingungen kaum reagieren, galt weiterhin.',
        },
        source: { url: 'https://pubs.rsc.org/en/content/articlelanding/2013/cc/c3cc41387j', purpose: 'Current evidence' },
      },
    ],
    challenge: {
      entry: 'all-mammals-give-live-birth',
      question: {
        en: 'You see a platypus lay an egg. What else must you establish before that observation can overturn the rule that all mammals give birth to live young?',
        de: 'Du siehst, wie ein Schnabeltier ein Ei legt. Was musst du außerdem belegen, bevor diese Beobachtung die Regel widerlegen kann, dass alle Säugetiere lebende Junge zur Welt bringen?',
      },
      answer: {
        en: 'You need independent grounds for counting a platypus as a mammal. Its hair and the milk it produces for its young help establish that. If you excluded every egg layer by definition, the rule would survive any possible observation.',
        de: 'Du brauchst unabhängige Gründe dafür, das Schnabeltier zu den Säugetieren zu zählen. Sein Fell und die Milch, mit der es seine Jungen ernährt, sprechen dafür. Wer alle eierlegenden Tiere schon per Definition ausschließt, macht die Regel gegen jede Beobachtung immun.',
      },
      source: { url: 'https://www.nhm.ac.uk/discover/the-platypus-puzzle.html', purpose: 'Current evidence' },
    },
    limit: {
      en: 'The catch documented something already present in nature. The reaction established what chemists could produce under particular conditions. Each settled a different meaning of “exists.”',
      de: 'Der Fang wies etwas nach, das in der Natur bereits vorkam. Die Reaktion zeigte, was sich unter bestimmten Bedingungen herstellen ließ. In beiden Fällen hatte „existiert“ eine andere Bedeutung.',
    },
  },
  {
    id: 'taking-apart-what-looks-uniform',
    question: { en: 'Does the apparatus reveal a difference or create it?', de: 'Macht das Experiment einen Unterschied sichtbar oder erzeugt es ihn?' },
    insight: {
      en: 'When a uniform input yields different outputs, the apparatus itself becomes a rival explanation. The next experiment has to show why those differences belong to the sample.',
      de: 'Wenn aus etwas Einheitlichem verschiedene Bestandteile hervorgehen, bietet sich die Apparatur selbst als Erklärung an. Ein weiterer Versuch muss zeigen, weshalb die Unterschiede zur Probe gehören.',
    },
    cases: [
      {
        entry: 'white-light-is-simple',
        term: 'controlled-experiment',
        name: { en: 'White light through a prism', de: 'Weißes Licht im Prisma' },
        finding: {
          en: 'A spectrum alone allowed two readings. The prism might make colors, or it might separate colors already present. Newton sent selected rays through a second prism and brought the separated colors back together to recover white.',
          de: 'Das Spektrum allein ließ zwei Deutungen zu. Das Prisma konnte Farben erzeugen oder vorhandene Farben trennen. Newton schickte ausgewählte Strahlen durch ein zweites Prisma und führte die getrennten Farben wieder zu Weiß zusammen.',
        },
        source: { url: 'https://www.newtonproject.ox.ac.uk/view/texts/normalized/NATP00006', purpose: 'Historical context' },
      },
      {
        entry: 'air-is-a-single-element',
        term: 'controlled-experiment',
        name: { en: 'The gases in ordinary air', de: 'Die Gase in gewöhnlicher Luft' },
        finding: {
          en: 'Early chemists collected different “airs” with reproducibly different properties. Following which gases were consumed in combustion and respiration helped Lavoisier explain how ordinary air could be a mixture despite its uniform appearance.',
          de: 'Frühe Chemiker sammelten verschiedene „Luftarten“, deren Eigenschaften sich reproduzierbar unterschieden. Welche Gase bei Verbrennung und Atmung verbraucht wurden, half Lavoisier zu erklären, wie gewöhnliche Luft trotz ihres einheitlichen Erscheinungsbilds ein Gemisch sein konnte.',
        },
        source: { url: 'https://www.acs.org/education/whatischemistry/landmarks/josephpriestleyoxygen.html', purpose: 'Historical context' },
      },
    ],
    challenge: {
      entry: 'memory-is-a-faithful-recording',
      question: {
        en: 'A witness recalls a blue car after an interviewer asks how fast the blue car was going. How could you test whether the question itself supplied the color?',
        de: 'Nach der Frage, wie schnell das blaue Auto fuhr, erinnert sich ein Zeuge an ein blaues Auto. Wie ließe sich prüfen, ob die Frage selbst die Farbe vorgegeben hat?',
      },
      answer: {
        en: 'Show everyone the same scene with a red car. Randomly give some viewers a question that says “blue” and others a question that leaves out the color. Later, ask everyone the same neutral question. More reports of blue in the first group would implicate the interview. The test measures what people report, leaving open how their memories changed.',
        de: 'Zeige allen dieselbe Szene mit einem roten Auto. Teile die Personen zufällig in zwei Gruppen ein. In einer Frage kommt „blau“ vor, in der anderen keine Farbe. Frage später alle auf dieselbe neutrale Weise. Mehr Berichte über ein blaues Auto in der ersten Gruppe sprächen für einen Einfluss der Befragung. Wie sich die Erinnerung selbst verändert hat, bleibt dabei offen.',
      },
      source: { url: 'https://dictionary.apa.org/misinformation-effect', purpose: 'Current evidence' },
    },
    limit: {
      en: 'Newton could reverse the separation in a single optical setup. The chemical case took many experiments and a way to distinguish gases already in air from gases newly produced in reactions.',
      de: 'Newton konnte die Trennung in einer optischen Anordnung rückgängig machen. Bei der Luft brauchte es viele Experimente und eine Möglichkeit, bereits vorhandene Gase von Reaktionsprodukten zu unterscheiden.',
    },
  },
];
