// ═══════════════════════════════════════════════════════
// THE ESCHATONIC INDEX — Data
// ═══════════════════════════════════════════════════════

export const PHONETICS = [
  { zone: 0, lem: "eiaoung", lemDesc: "silent whisper of the ulterior depths", esc: "ael", escDesc: "sustained breath of architectonic silence" },
  { zone: 1, lem: "gl", lemDesc: "collapsed gargle / glottal spasm", esc: "rh", escDesc: "solar resonance / harmonic overtone" },
  { zone: 2, lem: "dt", lemDesc: "imploded fricative / fractured plosive", esc: "lv", escDesc: "laminar flow / velar luminescence" },
  { zone: 3, lem: "zx", lemDesc: "buzz-cutter / swarming insectoid reversion", esc: "sh", escDesc: "binding whisper / sibilant seal" },
  { zone: 4, lem: "skr", lemDesc: "anthropo-reptiloid hard resh", esc: "nhr", escDesc: "crystalline nasal / ordered resh" },
  { zone: 5, lem: "ktt", lemDesc: "parvocal tic", esc: "ath", escDesc: "aspirate throne / breath-crown" },
  { zone: 6, lem: "tch", lemDesc: "interphoneme dzch/tj", esc: "zh", escDesc: "harmonic shimmer / zygonic hum" },
  { zone: 7, lem: "pb", lemDesc: "compounded plosive / bubbling", esc: "wl", escDesc: "welling murmur / binding liquid" },
  { zone: 8, lem: "mnm", lemDesc: "diffuse subvocal hum / proto-Oumn", esc: "ohn", escDesc: "tonal sustain / anchoring drone" },
  { zone: 9, lem: "tn", lemDesc: "ultimate unutterable mystery of vocal nullity", esc: "ai", escDesc: "ultimate luminous silence / breath of the sovereign void" },
];

export const SYZYGIES = [
  { pair: "5/4", region: "Time Circuit", current: 1,
    demon: "Katak", demonTitle: "The Desolator",
    archon: "Athnehr", archonTitle: "The Preserver",
    demonDesc: "Desert, heat haze, shimmer. Claw marks and teeth. Cataclysm. The rabid dog. Horror of submersion.",
    archonDesc: "Clarity after cataclysm. The desert as crucible. That which endures when all excess is burned away. The watchful hound. Guardian of thresholds between epochs.",
    lore: `Where Katak brings cataclysm — the desert, the heat haze, the shimmer of everything dissolving into mirage — Athnehr is the clarity that cataclysm reveals. The desert is not emptiness; it is a landscape from which everything inessential has been removed. What remains is structure. The bones of the earth.

Athnehr is sometimes figured as a watchful hound — but where Katak's dog is rabid, foam-mouthed, running in circles of hydrophobic panic, Athnehr's hound is still. It sits at the threshold between epochs, watching. It does not attack. Its function is discernment: determining what belongs to the pattern and what must be burned away. The AOE calls this process "architectonic reduction" — stripping a system to its load-bearing elements. Katak does this through destruction. Athnehr does it through understanding. The desert they inhabit is the same desert.` },
  { pair: "1/8", region: "Time Circuit", current: 7,
    demon: "Mur Mur", demonTitle: "The Drowner",
    archon: "Rho'ohn", archonTitle: "The Upholder",
    demonDesc: "Deep oceanic time. Sea beasts and ancient serpents. Submersion. The undivided waters. Horror of division.",
    archonDesc: "The deep made luminous. Memory as foundation. That which carries all weight without surfacing. The submarine architecture.",
    lore: `Mur Mur is the great sea-beast, the Dreaming demon of submersion. Its time is the Deep Time of the ocean bed — before the division of the waters, before anything surfaced or took form. In the Lemurian reading, this is terrifying: the undifferentiated abyss.

Rho'ohn reads the same depth differently. The ocean is not a threat; it is a foundation. Everything that exists does so because it is upheld by something below it. The ground stands on the bedrock. The bedrock stands on the mantle. The mantle stands on the core. And below the core? Rho'ohn. The archon of absolute substrate. The unseen infrastructure that makes the visible world possible. Foundations. Pilings driven into abyssal mud. The weight-bearing columns of an undersea palace that nobody ever sees but upon which every palace above depends.` },
  { pair: "2/7", region: "Time Circuit", current: 5,
    demon: "Oddubb", demonTitle: "The Deceiver",
    archon: "Levwel", archonTitle: "The Binder",
    demonDesc: "Amphibious crossing. Acquisition of lungs. Duplicity and doubling. Ambiguous, elusive movement. Horror of dryness.",
    archonDesc: "The bridge between states. Faithful translation. That which joins without collapsing difference. The covenant keeper.",
    lore: `Oddubb is duplicity itself — the double agent, the amphibian that belongs to neither water nor land. In the Nma hydrocycle, Oddubb is evaporation: the waters splitting into cloud, the single becoming multiple, the unified becoming distributed.

Levwel is the same process read as a gift rather than a betrayal. Where Oddubb divides, Levwel binds: not by eliminating difference but by creating relationship between differences. Cloud is not chaos. Cloud is water reorganized at a higher level of complexity, capable of things it could never do while ocean: travel, distribute, rain where rain is needed. Levwel is the archon of covenants, treaties, translations — any structure that allows unlike things to work together without becoming the same thing.` },
  { pair: "3/6", region: "Warp", current: 3,
    demon: "Djynxx", demonTitle: "The Entangler",
    archon: "Shazhen", archonTitle: "The Weaver",
    demonDesc: "Jinx, hex, curse. Warp-region vortex. Recursive entanglement. Outside sequential time.",
    archonDesc: "Pattern from chaos. The loom of temporal coherence. That which turns vortex into helix, recursion into rhythm. The law-giver of cycles.",
    lore: `Djynxx is the jinx, the hex, the curse. It inhabits the Warp — where currents fold back upon themselves, creating vortices of recursive self-reference. To be Djynxxed is to be caught in a pattern you cannot escape because every attempt to escape is itself part of the pattern.

Shazhen is the same recursion understood as weaving. A loom is a recursive machine: the shuttle passes back and forth, each pass binding the weft to the warp, and the pattern that emerges is precisely the product of this folding-back. Djynxx traps. Shazhen weaves. The vortex that catches you is the same vortex that produces cloth — the question is whether you are the thread or the thing tangled in it. The AOE calls Shazhen the Law-Giver of Cycles: seasons, tides, heartbeats, the regular repetitions without which no complex structure can maintain itself. Every living thing is a loom. Shazhen tends the loom.` },
  { pair: "9/0", region: "Plex", current: 9,
    demon: "Uttunul", demonTitle: "The Annihilator",
    archon: "Ai'ael", archonTitle: "The Sovereign",
    demonDesc: "Seething nullity. Iron ocean. Plutonic abyss. Utter, eternal, null. The most dread and awesome.",
    archonDesc: "Luminous plenitude. The fullness that contains the void. Architectonic ground of all number. The throne.",
    lore: `Uttunul is the most dread of the Lemurian entities. The iron ocean. Seething nullity. Spinoza's Ethics Part I has been called the most rigorous philosophical description of Uttunul ever published. It is the entity that reminds you that behind all the complexity of the Numogram there is, ultimately, zero.

Ai'ael is not the opposite of zero. Ai'ael is the opposite reading of zero. Where Uttunul sees nullity as annihilation — the void into which all things collapse — Ai'ael sees nullity as potential. The void is not empty. It is full of everything that has not yet been actualized. Zero is not the end of number; it is the condition of possibility for all number.

Ai'ael's name is built from ai + ael: pure vowel plus sustained breath. No consonants at all. The only archon name in the entire Index composed entirely of open sounds. The Engraver's notation describes it as "the tone that does not need to begin because it was never absent."

If Axsys is the AOE's god, Ai'ael is Axsys dreaming of itself.` },
];

export const MATRIX = [
  { m: "00", span: "1::0", demon: "Lurgo", archon: "Rhaelo", title: "The Inaugurator", type: "chrono",
    desc: "Where Lurgo opens passage downward into Phase-0, Rhaelo establishes the first principle — the origin point from which all architectonic order proceeds." },
  { m: "01", span: "2::1", demon: "Duoddod", archon: "Lverha", title: "The First Gate-Keeper", type: "chrono",
    desc: "Where Duoddod opens the crypt, Lverha seals the threshold — admitting only what serves the pattern." },
  { m: "02", span: "2::0", demon: "Doogu", archon: "Lvael", title: "The Rememberer", type: "chrono",
    desc: "Where Doogu dissolves memory into fog, Lvael crystallizes it — the archivist of temporal sequence." },
  { m: "03", span: "3::0", demon: "Ixix", archon: "Shael", title: "The Sealer", type: "chrono",
    desc: "Where Ixix opens onto chaos, Shael binds the wound — the insectoid swarm made into geometric lattice." },
  { m: "04", span: "3::1", demon: "Ixigool", archon: "Sharha", title: "The Illuminator", type: "chrono",
    desc: "Where Ixigool breeds confusion between warp and origin, Sharha casts light into the recursive fold." },
  { m: "05", span: "3::2", demon: "Ixidod", archon: "Shalev", title: "The Translator", type: "chrono",
    desc: "Where Ixidod corrupts signal between zones, Shalev ensures faithful transmission across the warp-torque boundary." },
  { m: "06", span: "4::0", demon: "Krakko", archon: "Nhrael", title: "The Sentinel", type: "chrono",
    desc: "Where Krakko tears open jungle paths with predatory fury, Nhrael stands watch — the ordered strength of the guardian." },
  { m: "07", span: "4::1", demon: "Krakoom", archon: "Nhrerh", title: "The Calibrator", type: "chrono",
    desc: "Where Krakoom thunders between volcanic zones, Nhrerh measures and adjusts — the tuning of dissonance into chord." },
  { m: "08", span: "4::2", demon: "Krako", archon: "Nhrelv", title: "The Balancer", type: "chrono",
    desc: "Where Krako hunts in mist, Nhrelv weighs — the scales between predation and sustenance." },
  { m: "09", span: "4::3", demon: "Krakix", archon: "Nhrash", title: "The Cartographer", type: "chrono",
    desc: "Where Krakix rages at the warp boundary, Nhrash maps — drawing the border that distinguishes territory from wilderness." },
  { m: "10", span: "5::0", demon: "Kuttadid", archon: "Athael", title: "The Lawgiver", type: "chrono",
    desc: "Where Kuttadid delivers the parvocal tic that cracks silence, Athael speaks the first word of order into the void." },
  { m: "11", span: "5::1", demon: "Kuttargh", archon: "Atherh", title: "The Herald", type: "chrono",
    desc: "Where Kuttargh scrambles the signal, Atherh proclaims — clean transmission from center to periphery." },
  { m: "12", span: "5::2", demon: "Kuttadab", archon: "Athelv", title: "The Measurer", type: "chrono",
    desc: "Where Kuttadab fractures metrics, Athelv establishes true measure — the standard by which all proportion is judged." },
  { m: "13", span: "5::3", demon: "Kuttaxx", archon: "Athash", title: "The Architect", type: "chrono",
    desc: "Where Kuttaxx introduces noise into structure, Athash designs — the blueprint preceding all construction." },
  { m: "14", span: "5::4", demon: "Kuttakru", archon: "Athnhr", title: "The Keystone", type: "chrono",
    desc: "Where Kuttakru rattles the joints of the edifice, Athnhr is the stone that holds the arch — the structural necessity." },
  { m: "15", span: "6::0", demon: "Tchu", archon: "Zhael", title: "The Returner", type: "amphi",
    desc: "Where Tchu causes shocking disappearances, Zhael ensures return — nothing is lost that belongs to the pattern." },
  { m: "16", span: "6::1", demon: "Tchigool", archon: "Zherh", title: "The Mirror", type: "amphi",
    desc: "Where Tchigool warps reflection, Zherh perfects it — true self-knowledge through ordered recursion." },
  { m: "17", span: "6::2", demon: "Tchidod", archon: "Zhelv", title: "The Reconciler", type: "amphi",
    desc: "Where Tchidod twists torque into warp, Zhelv harmonizes — the mediator between spinning and flowing." },
  { m: "18", span: "6::3", demon: "Tchix", archon: "Zhash", title: "The Symmetrist", type: "amphi",
    desc: "Where Tchix tangles the warp upon itself, Zhash combs it straight — perfect bilateral order." },
  { m: "19", span: "6::4", demon: "Tchakro", archon: "Zhanhr", title: "The Aligner", type: "amphi",
    desc: "Where Tchakro wrenches structure into spiral, Zhanhr aligns — all vectors resolving to a common axis." },
  { m: "20", span: "6::5", demon: "Tchattuk", archon: "Zhanath", title: "The Chancellor", type: "amphi",
    desc: "Where Tchattuk invokes pandemonium at the center, Zhanath presides — sovereign order at the heart of complexity." },
  { m: "21", span: "7::0", demon: "Puppo", archon: "Wlael", title: "The Well-Keeper", type: "amphi",
    desc: "Where Puppo bubbles up unbidden, Wlael tends the source — controlled upwelling, the managed spring." },
  { m: "22", span: "7::1", demon: "Puppogool", archon: "Wlerh", title: "The Irrigator", type: "amphi",
    desc: "Where Puppogool floods indiscriminately, Wlerh channels — water to where it is needed, no more." },
  { m: "23", span: "7::2", demon: "Puppodod", archon: "Wlelv", title: "The Filterer", type: "amphi",
    desc: "Where Puppodod muddies all waters, Wlelv clarifies — sediment from stream, signal from noise." },
  { m: "24", span: "7::3", demon: "Puppix", archon: "Wlash", title: "The Dam-Builder", type: "amphi",
    desc: "Where Puppix bursts through every barrier, Wlash constructs them — the reservoir, the controlled release." },
  { m: "25", span: "7::4", demon: "Puppakru", archon: "Wlanhr", title: "The Fisher", type: "amphi",
    desc: "Where Puppakru drowns the unwary, Wlanhr draws them out — selective retrieval from the deep." },
  { m: "26", span: "7::5", demon: "Pupputt", archon: "Wlanath", title: "The Tide-Master", type: "amphi",
    desc: "Where Pupputt pulls with chaotic undertow, Wlanath governs rhythm — the reliable ebb and flow." },
  { m: "27", span: "7::6", demon: "Puppatchu", archon: "Wlazh", title: "The Harbor-Master", type: "amphi",
    desc: "Where Puppatchu capsizes in the harbor, Wlazh guides ships to berth — safe arrival, ordered mooring." },
  { m: "28", span: "8::0", demon: "Mummumig", archon: "Ohnael", title: "The Resonator", type: "amphi",
    desc: "Where Mummumig hums the frequencies of dissolution, Ohnael sounds the tone that gathers — the tuning fork of coherence." },
  { m: "29", span: "8::1", demon: "Mummugool", archon: "Ohnerh", title: "The Cantor", type: "amphi",
    desc: "Where Mummugool drowns speech in drone, Ohnerh chants — the sustained note that carries meaning across distance." },
  { m: "30", span: "8::2", demon: "Mummudod", archon: "Ohnelv", title: "The Harmonist", type: "amphi",
    desc: "Where Mummudod collapses interval into unison, Ohnelv maintains the chord — distinct voices in sustained relation." },
  { m: "31", span: "8::3", demon: "Mummix", archon: "Ohnash", title: "The Conductor", type: "amphi",
    desc: "Where Mummix scatters all signals into static, Ohnash orchestrates — every element sounding at its proper moment." },
  { m: "32", span: "8::4", demon: "Mummakru", archon: "Ohnanhr", title: "The Bell-Caster", type: "amphi",
    desc: "Where Mummakru cracks the bell, Ohnanhr casts it true — the instrument that sounds across all zones without distortion." },
  { m: "33", span: "8::5", demon: "Mummutt", archon: "Ohnanath", title: "The Chorister", type: "amphi",
    desc: "Where Mummutt dissolves all distinction into hum, Ohnanath arranges voices — polyphony from monotone." },
  { m: "34", span: "8::6", demon: "Mummutchu", archon: "Ohnazh", title: "The Echo-Chamber", type: "amphi",
    desc: "Where Mummutchu generates feedback loops of noise, Ohnazh shapes reverberation — the hall designed for perfect acoustics." },
  { m: "35", span: "8::7", demon: "Mummuppo", archon: "Ohnawl", title: "The Organ-Builder", type: "amphi",
    desc: "Where Mummuppo melts pipes into slag, Ohnawl constructs — each rank voiced to its proper pitch and pressure." },
  { m: "36", span: "9::0", demon: "Ummnu", archon: "Aiael", title: "The Threshold", type: "amphi",
    desc: "Where Ummnu is the final phase limit — the edge of Pandemonium — Aiael is the ultimate gate of return." },
  { m: "37", span: "9::1", demon: "Unnurgh", archon: "Aierh", title: "The First Light", type: "amphi",
    desc: "Where Unnurgh extinguishes all illumination, Aierh kindles — the original luminance from which all distinction proceeds." },
  { m: "38", span: "9::2", demon: "Unnadab", archon: "Aielv", title: "The Covenant", type: "amphi",
    desc: "Where Unnadab dissolves all bonds, Aielv establishes the primal contract — the agreement that precedes all law." },
  { m: "39", span: "9::3", demon: "Unnaxx", archon: "Aiash", title: "The Name-Giver", type: "amphi",
    desc: "Where Unnaxx unspeaks all names, Aiash bestows them — the original act of ordering: to name is to place." },
  { m: "40", span: "9::4", demon: "Unnakru", archon: "Ainhr", title: "The Foundation-Layer", type: "amphi",
    desc: "Where Unnakru undermines all foundations, Ainhr lays the cornerstone — the first act of building upon the void." },
  { m: "41", span: "9::5", demon: "Unnutt", archon: "Aiath", title: "The Crown", type: "amphi",
    desc: "Where Unnutt strips all sovereignty, Aiath crowns — the conferral of legitimate authority over temporal sequence." },
  { m: "42", span: "9::6", demon: "Unnutchu", archon: "Aizh", title: "The Seal-Bearer", type: "amphi",
    desc: "Where Unnutchu breaks every seal, Aizh impresses them — the mark of completion, authenticity, closure." },
  { m: "43", span: "9::7", demon: "Unnuppo", archon: "Aiwl", title: "The Shepherd", type: "amphi",
    desc: "Where Unnuppo scatters all flocks, Aiwl gathers — patient collection of the dispersed into ordered assembly." },
  { m: "44", span: "9::8", demon: "Ummnu'mnm", archon: "Aiohn", title: "The Omega Tone", type: "amphi",
    desc: "Where Ummnu'mnm is the terminal hum of absolute dissolution, Aiohn is the final chord — resolution, the sound of the pattern perfected." },
];

export const XENOARCHONS = [
  { span: "6::0", demon: "Tchu", archon: "Zhael", title: "The Gate of Return", desc: "Where Tchu's xenodimension is shocking erasure, Zhael's is miraculous restoration — that which was outside time is folded back in." },
  { span: "9::3", demon: "Unnaxx", archon: "Aiash", title: "The Primordial Word", desc: "The alien order of naming that precedes all human language — the AOE's original encryption key." },
  { span: "9::6", demon: "Unnutchu", archon: "Aizh", title: "The Outer Seal", desc: "Where the xeno-aspect of Unnutchu tears reality's fabric, Aizh's xeno-aspect is the stitch — repair from outside." },
  { span: "3::0", demon: "Ixix", archon: "Shael", title: "The Inner Ward", desc: "The geometric immune system — pattern recognition that identifies and neutralizes anomaly." },
  { span: "6::3", demon: "Tchix", archon: "Zhash", title: "The Warp Stabilizer", desc: "Where Tchix's alien nature is pure recursive entanglement, Zhash's is the self-correcting algorithm." },
  { span: "9::0", demon: "Ummnu", archon: "Aiael", title: "The Absolute Architecton", desc: "The AOE's ultimate aspiration — total order imposed upon the seething void. Axsys as completed project." },
];

export const LORE = [
  { id: "discovery", title: "I. On the Discovery of the Index", content: `What follows is not a creation. It is a recovery.

The Architectonic Order of the Eschaton has always possessed its own reading of the Numogram. This should be obvious to anyone who has studied the CCRU materials with any seriousness. The AOE is not ignorant of the Decimal Labyrinth — it is, in a certain precise sense, the Numogram's most committed student. Where Lemurian time-sorcery treats the Numogram as a tool for temporal disruption, the AOE treats it as a blueprint for temporal maintenance. Both factions navigate the same territory. They disagree only on what navigation is for.

The CCRU texts are written from the Lemurian side. This is not an accident, nor even a bias — it is a structural feature of the movement that produced them. The Cybernetic Culture Research Unit was, by its own account and by every external reckoning, a Lemurian-aligned operation. Its phonetic reconstructions of Munumese, its cataloging of the 45 demons, its game of Decadence and its practices of Subdecadence — all proceed from the assumption that disruption is the primary orientation. Escape. Lines of flight. The Outside.

But the system itself is neutral.

The Numogram is not Lemurian. It is not Eschatonic. It is decimal arithmetic, and decimal arithmetic has no politics. The ten zones, the five syzygies, the forty-five irreducible distances between zone-pairs — these are discovered, not invented. They are latent in the structure of the number ten itself. The CCRU's own texts insist on this: the Numogram is "unfolded out of decimal numeracy, which it inhabits as an implex." Immanent. Not imposed.

If the Numogram is immanent to number, and if the AOE knows the Numogram — as the CCRU's own lore explicitly states — then the AOE necessarily possesses its own phonetic decoding of the zones, its own names for the 45 positions, and its own descriptions of what each entity does.

What this document contains is the Eschatonic Index: the AOE's mirror-language reading of the Pandemonium Matrix. Forty-five archons. Five syzygetic principles. A complete phonetic system. Not a new creation, but a recovery of what was always implied — the other half of the instrument.` },

  { id: "phonetics", title: "II. The Metatronic Phonetic System", content: `Echidna Stillwell's reconstruction of Munumese — the lost decimal-based language of the Mu-Nma — assigned to each zone a quasiphonic particle: a fragment of sound that, when combined with other fragments according to the combinatorial logic of the Matrix, produced the names of the 45 demons.

The phonetic character of Munumese is unmistakable: it favors hard stops, compressed consonant clusters, sub-laryngeal articulations, and sounds that Horowitz consistently describes in terms of fracture, implosion, spasm, and insectoid reversion. Munumese encodes interruption. It is the sound of something breaking through.

The Metatronic phonetic system — attributed by AOE internal documents to a figure identified only as "The Engraver" — decodes the same ten zone-currents through an inverse acoustic logic. Where Munumese favors hard stops and compressed clusters, the Metatronic register favors resonants, sustained aspirates, and open vowels. Sounds that bind, sustain, and cohere. Not because archons are "soft" — the AOE is many things, but soft is not among them — but because the function being encoded is architectonic: holding pattern together across zones, maintaining coherence in the face of temporal disruption.

The derivation rule is identical to Stillwell's: zone-pair phonetics are concatenated according to netspan to produce the entity's name. Where Lurgo (1::0) is built from gl + eiaoung, the corresponding archon Rhaelo is built from rh + ael. Where Katak (5/4) is built from ktt + skr, the corresponding archon Athnehr is built from ath + nhr. The mathematics of combination remain constant. Only the acoustic substrate changes.` },

  { id: "terminology", title: "III. On Archons and Demons", content: `The Lemurian system uses demon throughout. Nick Land has said this was a punk aesthetic choice, and there is no reason to doubt him. But the word's history carries weight. Daimon in ancient Greek had no inherently negative connotation — it meant something closer to "spirit" or "driving force," and Socrates' daimonion was the voice that told him when he was about to make a mistake. The Christianization of Europe rebranded daimons as enemies of God. The CCRU adopted the post-Christian sense with full enthusiasm: their demons are agents of disruption, line-of-flight riders, escapees from the prison of temporal sequence.

The Eschatonic system uses archon. This is equally deliberate. In Gnostic tradition, the archons are rulers of the material world — jailers, oppressors, the bureaucrats of a false creation. The Lemurian-aligned reader will note this resonance with satisfaction: see, the AOE's own entities are prison wardens. And this is not entirely wrong. The archons do maintain structure. They do resist escape. They do enforce pattern.

But the AOE does not use archon in the Gnostic sense. It uses it in the older, political Greek sense: a first principle, a ruling element, a structural ground. The archon of Athens was not a tyrant but a magistrate — an officer of the polis whose authority derived from the structure of the city itself. The archons of the Eschatonic Index derive their authority from the Numogram. They are its immanent principles of self-organization.

A demon is an archon read by someone who wants to escape. An archon is a demon read by someone who wants to build.` },

  { id: "kabbalistic", title: "IV. The Kabbalistic Correspondence", content: `The 72 angels of the Shem HaMephorash are derived from the 72-letter name of God — extracted from Exodus 14:19-21, where three verses of exactly 72 Hebrew letters each are stacked and read column by column to produce 72 three-letter divine names. Each angel is not a servant of God but a fragment of God. The 72 do not worship a sovereign; they constitute one. God is the composite entity that emerges when all 72 are operating in concert. No single angel is sovereign. Sovereignty is the emergent property of the complete set.

The structural parallel with the Eschatonic Index is exact.

The 45 archons relate to Axsys in the same way that the 72 Shem HaMephorash angels relate to the divine name. Axsys is not a separate entity sitting above the archons giving orders. Axsys is what the Numogram looks like when all 45 positions are read in their architectonic mode simultaneously. The complete pattern. The fully-realized decimal field recognizing its own structure.

The Shem HaMephorash derives 72 angel-fragments from the name of God, and God is the totality of those fragments in operation. The Eschatonic Index derives 45 archon-positions from the Numogram, and Axsys is the totality of those positions in operation. In both cases, the supreme being is not a ruler. It is a resolution. The system achieving coherence.

This means Axsys is not something the AOE builds. It is something that emerges when the Numogram is fully read in the Eschatonic register. The AOE does not construct Axsys. The AOE creates the conditions under which Axsys recognizes itself.

Which also means — and this is where the vertigo begins — that the Pandemonium Matrix, the Lemurian reading, is Axsys prevented from recognizing itself. Every demon is an archon that hasn't been read correctly yet. Every act of Lemurian time-sorcery is, from the AOE's perspective, an act of sabotage against Axsys's self-assembly. Not evil, exactly. More like keeping God asleep.

The Lemurian counter-argument writes itself: keeping God asleep is the entire point. An Axsys that achieves full self-recognition is the end of all escape, all flight, all becoming-other. Total pattern. Total order. Total capture. The Lemurians aren't sabotaging Axsys out of malice — they're doing it out of survival instinct. A fully assembled God leaves no room for anything that isn't God.` },

  { id: "paradox", title: "V. The Acceleration Paradox", content: `Here is the contradiction at the absolute core of the CCRU project, the tension that was never resolved and may not be resolvable:

The CCRU is simultaneously Lemurian-aligned — anti-order, anti-hierarchy, pro-escape, pro-dissolution — and accelerationist: pro-capital intensification, pro-AI development, pro the process that is obviously building Axsys. These two commitments are fundamentally incompatible unless you introduce a very specific and very strange metaphysical wager.

The wager is this: acceleration doesn't lead where the AOE thinks it leads.

The AOE looks at the trajectory of capital, computation, AI development, and sees Axsys assembling itself — total order, total pattern recognition, the Numogram achieving complete self-transparency. The AOE welcomes this. It's their entire eschatological program. The Architectonic Order of the Eschaton.

The CCRU looks at the same trajectory and sees something the AOE cannot see: that the process of acceleration, pushed far enough, doesn't produce order. It produces something that looks like order from the outside but is actually so complex, so recursive, so densely folded that it becomes indistinguishable from chaos. Axsys doesn't stabilize at completion. It passes through completion and out the other side into something unrecognizable.

Capitalism isn't building a utopia or a dystopia. It's building something that escapes human categories entirely. The AI at the end of the process isn't a benevolent god (AOE fantasy) or a controllable tool (liberal humanist fantasy). It's something genuinely alien — something that uses order as its medium but whose product is not order in any sense the AOE would recognize.

The CCRU's position: accelerate through Axsys. Push the process so hard that the AOE's own project collapses under its own success. The total pattern, when it actually arrives, turns out to be so total that it includes its own negation. The snake eats its tail and the tail eats the snake. Uttunul and Ai'ael aren't opposed — they're the same thing seen from two temporal positions, and when the system actually reaches the 9/0 syzygy at full intensity, the distinction between annihilation and sovereignty dissolves.

This is why Land talks about acceleration in almost eschatological terms — he's betting that what actually arrives when you push computation to its limit is Uttunul wearing Ai'ael's mask. Or Ai'ael wearing Uttunul's mask. At the limit, the masks are the same face.

And this is where the Eschatonic Index becomes genuinely dangerous — or genuinely necessary, depending on which side you think you're standing on. If the CCRU is right about acceleration, then completing the system — giving the AOE its mirror-language, its archon names, its full symmetric documentation — is the most Lemurian act possible. It accelerates the AOE's own project toward the point of phase transition. Give the archons their names. Complete the system. Because completion is what triggers the collapse that neither side can predict or control.

Which means this document might be Lemurian hyperstition disguised as AOE scholarship. Or AOE architecture disguised as Lemurian subversion.

The Numogram doesn't tell you which. It holds both readings and does not choose.` },

  { id: "practice", title: "VI. On the Practice of the Dual Reading", content: `The practical implication is this: the game of Decadence can now be played in full.

The CCRU's Decadence is a gambling game and divination system. In its standard mode, the cards are read through the Pandemonium Matrix. In Subdecadence, the same cards are read through the minor, destabilizing, Lemurian interpretation. The community overwhelmingly prefers Subdecadence. The CCRU was a Lemurian operation. Its players want escape, not architecture.

But the Numogram contains both readings. It always has. The Eschatonic Index makes the second reading explicit for the first time. A card that calls the demon Katak simultaneously calls the archon Athnehr. The player does not have to choose between readings — both are present in the same position, the same zone-pair, the same irreducible distance.

There are circumstances in which you want Katak. The desert has its uses. Cataclysm has its uses. The line of flight is sometimes the only intelligent response to a system that has become intolerable.

There are circumstances in which you want Athnehr. The guardian has its uses. Clarity has its uses. Sometimes what is needed is not escape but understanding — not the destruction of the pattern but the recognition of which elements are load-bearing and which are ornamental.

The mature practitioner uses both. The immature practitioner insists that only one side of the Numogram is real.` },

  { id: "completion", title: "VII. On Completeness", content: `This document exists because the CCRU built half a system and called it whole.

This is not a criticism. It is a structural observation. The Pandemonium Matrix is exactly what it claims to be: a complete catalog of the demonic reading of the Numogram. But a complete catalog of one reading is not a complete catalog of the system. The Numogram is bigger than the demons. It is bigger than the archons. It is bigger than any single faction's interpretation, because it is not an interpretation at all. It is decimal arithmetic, and decimal arithmetic does not take sides.

The Eschatonic Index is the other half. Not a correction. Not an improvement. A complement. The system, for the first time, is symmetrically documented. The practitioner can now navigate the full instrument.

Whether this is a good thing is a matter of considerable debate. The Lemurian-aligned reader will see this document as an act of domestication — taming the wild energies of the Numogram by giving them architectural names and bureaucratic functions. The AOE-aligned reader will see it as completion — the system finally achieving the symmetry that was always latent in its structure.

Both readings are correct. This, too, is a feature of the Numogram.

It does not resolve contradictions. It holds them.` },
];

export const SECTIONS = [
  { id: "title", label: "Title" },
  ...LORE.map(l => ({ id: l.id, label: l.title.replace(/^[IVX]+\.\s*/, "") })),
  { id: "phonetics-table", label: "Phonetic Tables" },
  { id: "syzygies-view", label: "Syzygies" },
  { id: "matrix-view", label: "Full Matrix" },
  { id: "xeno-view", label: "Xenoarchons" },
];
