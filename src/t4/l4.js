// T4 Module 4 diagnostic ladders (Weeks 12-15). Options are correct-first.
module.exports = [
// ---------------------------------------------------------------- WEEK 12
{ id: "T4-W12-A", term: "T4", week: 12, lec: "L101 Equine Medical Respiratory Conditions",
  ilo: "Design appropriate treatment plans for respiratory conditions and diseases in horses.",
  concept: "Strangles: fever comes before shedding",
  fact: "Horses infected with Streptococcus equi begin shedding 2-3 days after fever and keep shedding for 2-3 weeks, so temperatures are monitored and any horse with a fever is isolated (ACVIM consensus slide).",
  items: {
    R: { steps: [],
      stem: "A boarding stable has a confirmed strangles case, and the manager asks how much warning a fever gives. How long after the fever begins does an infected horse start shedding Streptococcus equi?",
      options: ["2-3 days", "Within hours", "7-10 days", "2-3 weeks", "4-6 weeks"],
      why: "The ACVIM consensus slide in L101 (Week 12) says infected horses shed bacteria starting 2-3 days after fever and continue for 2-3 weeks. That gap is why temperatures are monitored: a fever flags a new case before it becomes infectious.",
      wrong: [
        "Tempting if fever and contagiousness are assumed to start together. The slide places the start of shedding 2-3 days after the fever, and that window is what makes temperature monitoring useful.",
        "Tempting as a typical incubation-style interval. The slide gives 2-3 days after fever, so a week of waiting would let a new case spread the organism.",
        "This is how long shedding continues, not when it starts. The slide gives 2-3 days for the start and 2-3 weeks for the duration.",
        "Tempting for students who remember that the organism persists in carriers and the environment. The slide gives 2-3 days after fever as the start of shedding."
      ],
      patterns: ["Common Misconception", "Half-Truth", "Right Fact Wrong Context", "Selectivity Trap"],
      flags: "None." },
    O: { steps: ["A fever in an exposed horse marks a possible new case that will start shedding within 2-3 days, so she must leave the group now, before she is infectious."],
      stem: "During a strangles outbreak on a training farm, every exposed horse has its rectal temperature taken twice daily. This morning a 6-year-old Standardbred mare reads 103.4°F (39.7°C). She is bright and eating, with no nasal discharge or lymph node swelling. Which action is indicated?",
      options: ["Move to isolation today", "Recheck in 24 hours", "Wait for abscess formation", "Intranasal live vaccine", "PCR carrier screening"],
      why: "A fever in an exposed horse is the earliest sign of a new strangles case, and L101 (Week 12) says shedding begins 2-3 days after fever. The ACVIM key points are to monitor temperatures and isolate any horse with a fever, so she moves out today, before shedding starts.",
      wrong: [
        "Tempting because one reading could be a fluke. The slide says to isolate any horse with a fever, and waiting a day uses up part of the 2-3 day window before shedding.",
        "Tempting because discharge and abscesses make the picture obvious. Those signs come later; the slide uses fever as the trigger so the horse is moved before it sheds.",
        "Tempting as herd prevention. The vaccine slide says never to give it to an infected or exposed animal, and this mare is exposed and possibly infected.",
        "The slide uses culture or PCR to look for carriers and requires 3 negatives before release. That fits a recovered horse; this mare is at the start of a possible infection, and isolation must come first."
      ],
      patterns: ["Near neighbor", "Near neighbor", "Right Fact Wrong Context", "Overreach"],
      flags: "Temperature value is supplied." },
    M: { steps: [
        "A recent purchase with fever, one-sided purulent nasal discharge, and a ruptured abscess behind the jaw has strangles, even before culture confirms it.",
        "The febrile paddock mate is a possible new case; waiting 3 days for the culture would carry it past the 2-3 day point when shedding begins.",
        "Because fever comes before shedding, the febrile yearling is isolated now; the other options fit the index horse or are excluded for exposed or bright horses."
      ],
      stem: "A 3-year-old Quarter Horse gelding bought at auction 9 days ago developed fever and a purulent left nasal discharge; 2 days later a hot swelling behind the left jaw ruptured and drained pus. Until this morning he shared a paddock with four yearlings. One yearling now has a temperature of 103.6°F (39.8°C) but is eating, with no discharge. The gelding's culture result is due in 3 days. Which step is indicated for that yearling now?",
      options: ["Move to isolation today", "Await laboratory confirmation", "Intranasal live vaccine", "Hot packs and flushing", "Procaine penicillin course"],
      why: "The gelding's fever, one-sided purulent discharge, and ruptured abscess behind the jaw match strangles in L101 (Week 12). The ACVIM slide says shedding starts 2-3 days after fever and that any horse with a fever is isolated, so the febrile yearling is moved now rather than after the culture returns.",
      wrong: [
        "Tempting because confirmation feels responsible. The culture is due in 3 days, but the yearling could begin shedding within 2-3 days of its fever, so waiting defeats the purpose.",
        "Tempting as outbreak control. The slide says never to vaccinate an infected or exposed animal, and this yearling is both exposed and febrile.",
        "This is the right care for the gelding's abscess (hot packs, guttural pouch flushing). The question asks about the febrile yearling, which has no abscess to treat.",
        "Tempting because penicillin is the drug of choice. The slide reserves antibiotics for sick horses; this yearling is eating with no discharge, and isolation is the step that stops spread."
      ],
      patterns: ["Near neighbor", "Near neighbor", "Misreading", "Near neighbor"],
      flags: "Temperatures supplied. The penicillin distractor uses only the 'if not sick, no antibiotics' column; the slide's conflicting 'Antibiotic GP infusions' wording is not tested." }
  } },

{ id: "T4-W12-B", term: "T4", week: 12, lec: "L105 Cardiovascular and Respiratory Toxins",
  ilo: "Discuss the prognosis and treatment plan for the commonly encountered cardiac and respiratory toxins.",
  concept: "Decontamination after chocolate ingestion: emetic by species",
  fact: "Chocolate (methylxanthine) toxicosis is decontaminated, usually within 2 hours of ingestion, by inducing vomiting: apomorphine is listed for dogs and dexmedetomidine 7 mcg/kg IM for cats.",
  items: {
    R: { steps: [],
      stem: "A cat ate chocolate 30 minutes ago, and the clinician decides to induce vomiting. According to the toxins lecture, which drug is listed for inducing emesis in cats?",
      options: ["Dexmedetomidine", "Apomorphine", "Maropitant citrate", "Ondansetron", "Methocarbamol"],
      why: "L105 (Week 12) says to decontaminate, usually within 2 hours of ingestion, by inducing vomiting, and lists dexmedetomidine 7 mcg/kg IM for cats. Apomorphine is the drug listed for dogs.",
      wrong: [
        "Tempting because the slide calls it the most commonly used emetic. It is listed for dogs; the cat entry is dexmedetomidine.",
        "Maropitant appears under GI support as an anti-nausea drug. It prevents vomiting rather than inducing it.",
        "Ondansetron is also listed as an anti-nausea drug under GI support, so it works against emptying the stomach.",
        "Methocarbamol is listed for tremor activity under CNS support, not for decontamination."
      ],
      patterns: ["Right Fact Wrong Context", "The Opposite", "The Opposite", "Right Fact Wrong Context"],
      flags: "None." },
    O: { steps: ["Ingestion 1 hour ago is inside the usual 2-hour decontamination window, so inducing vomiting comes first, with the emetic listed for cats."],
      stem: "A 5-year-old spayed domestic shorthair cat ate part of a bar of unsweetened baker's chocolate about 1 hour ago. She is bright and alert, with a normal heart rate and rhythm and no tremors. Which of the following is the most appropriate first treatment?",
      options: ["Dexmedetomidine IM", "Apomorphine IV", "Maropitant citrate SQ", "Methocarbamol IV", "Lidocaine CRI"],
      why: "Unsweetened baker's chocolate is one of the most toxic types, and she ate it 1 hour ago, inside the window (usually 2 hours) in which L105 (Week 12) says to decontaminate. The slide lists dexmedetomidine 7 mcg/kg IM to induce vomiting in cats.",
      wrong: [
        "Tempting because it is the most commonly used emetic on the slide, but it is listed for dogs. For cats the slide lists dexmedetomidine.",
        "Maropitant is listed under GI support as an anti-nausea drug. Giving it first would block the emesis that decontamination needs.",
        "Methocarbamol is listed for tremor activity, and this cat has no tremors.",
        "Lidocaine CRI is listed for ventricular tachyarrhythmias and would fit only if monitoring showed them. Her heart rate and rhythm are normal."
      ],
      patterns: ["Near neighbor", "Near neighbor", "Right Fact Wrong Context", "Overreach"],
      flags: "None." },
    M: { steps: [
        "Work out the timing: he could only have eaten it between 7:30 and 8:00 pm, so at 8:15 pm ingestion was 15 to 45 minutes ago, inside the usual 2-hour decontamination window.",
        "Judge the exposure: cocoa powder is one of the most toxic types and a quarter of a tin is missing, so this is not a minor ingestion for home monitoring; with no tremors or rhythm change, inducing vomiting comes before cardiac or CNS drugs.",
        "The patient is a cat, so the listed emetic is dexmedetomidine IM rather than the dog drug, apomorphine."
      ],
      stem: "A 4-year-old neutered male domestic shorthair cat is presented at 8:15 pm. His owner left an open tin of cocoa powder on the counter at 7:30 pm and returned at 8:00 pm to find it tipped over, about a quarter of it gone, and brown powder on the cat's face. He is bright, with a normal heart rate and rhythm, no tremors, and no vomiting. Which first step is most appropriate?",
      options: ["Dexmedetomidine IM", "Apomorphine IV", "Home monitoring for 12-24 h", "Methocarbamol IV", "Propranolol IV"],
      why: "L105 (Week 12) names cocoa powder and unsweetened baker's chocolate as the most toxic types and says to decontaminate, usually within 2 hours, by inducing vomiting. He ate it no more than 45 minutes ago and is a cat, so the listed emetic is dexmedetomidine 7 mcg/kg IM.",
      wrong: [
        "Apomorphine is the right emetic for a dog. Missing that this patient is a cat leads here; the slide lists dexmedetomidine for cats.",
        "Home monitoring for 12-24 hours was the plan for a 20-kg dog that ate a few M&M's and Hershey kisses. Cocoa powder is one of the most toxic forms, and he is still inside the 2-hour decontamination window.",
        "Methocarbamol is listed for tremor activity, and he has none.",
        "Propranolol is listed for persistent tachycardia, and his heart rate and rhythm are normal."
      ],
      patterns: ["Misreading", "Near neighbor", "Near neighbor", "Near neighbor"],
      flags: "None." }
  } },

// ---------------------------------------------------------------- WEEK 13
{ id: "T4-W13-A", term: "T4", week: 13, lec: "L118 Feline Dermatoses",
  ilo: "Create a diagnostic plan to determine the cause of feline dermatoses (lesson summary: some disease processes require advanced diagnostics such as diagnostic imaging).",
  concept: "Paraneoplastic alopecia: image to find the primary tumor",
  fact: "Paraneoplastic alopecia ('mirror belly') in older cats, with rapidly progressive alopecia and smooth shiny skin, is most often associated with pancreatic carcinoma (also hepatic tumors); diagnostic imaging (ultrasound, radiographs) is used to find the primary tumor, while histopathology is classic but non-specific.",
  items: {
    R: { steps: [],
      stem: "A 12-year-old cat has a shiny, hairless belly, and paraneoplastic alopecia is suspected. Which test does the feline dermatoses lecture use to find the primary tumor?",
      options: ["Abdominal ultrasound", "Skin biopsy with histopathology", "LDDST", "Total T4", "Fungal culture"],
      why: "L118 (Week 13) lists diagnostic imaging (ultrasound, radiographs) to find the primary tumor in paraneoplastic alopecia, which is most often associated with pancreatic carcinoma and also with hepatic tumors. Abdominal ultrasound images both organs.",
      wrong: [
        "The slide calls the histopathology classic but non-specific (follicular atrophy, hyperkeratosis). It supports the skin diagnosis but cannot locate the tumor.",
        "The LDDST is listed for feline hypercortisolism (acquired skin fragility), a different alopecic disease.",
        "Total T4 confirms hyperthyroidism, which causes an unkempt coat and overgrooming, not a shiny alopecic belly.",
        "Fungal culture goes with the Wood's lamp in the dermatology minimum database for dermatophytosis, not for finding an internal tumor."
      ],
      patterns: ["Half-Truth", "Right Fact Wrong Context", "Right Fact Wrong Context", "Common Misconception"],
      flags: "None." },
    O: { steps: ["Paraneoplastic alopecia signals an internal tumor (most often pancreatic carcinoma), so the next step is imaging to find it."],
      stem: "A 14-year-old spayed Burmese cat has lost hair from her ventral abdomen and inner thighs over 5 weeks and has lost weight. The skin is smooth and shiny, not fragile, and blood glucose is normal. Paraneoplastic alopecia is suspected. Which diagnostic step should come next?",
      options: ["Abdominal ultrasound", "Skin biopsy with histopathology", "Tape cytology", "LDDST", "Liver biopsy"],
      why: "L118 (Week 13) says paraneoplastic alopecia is most often associated with pancreatic carcinoma, also hepatic tumors, and that diagnostic imaging is used to find the primary tumor. Abdominal ultrasound is the next step.",
      wrong: [
        "Tempting because biopsy confirms many skin diseases. The slide calls this histopathology classic but non-specific, and it would not find the tumor.",
        "Tape cytology often shows Malassezia in these cats, but that is a secondary finding, not the cause.",
        "The LDDST is for hypercortisolism, and this cat's skin is not fragile and her glucose is normal.",
        "Liver biopsy would fit if imaging had already shown a hepatic mass (hepatic tumors and liver metastases are common). No imaging has been done yet."
      ],
      patterns: ["Near neighbor", "Near neighbor", "Right Fact Wrong Context", "Overreach"],
      flags: "None." },
    M: { steps: [
        "He is not seen overgrooming and the hairs epilate easily, so this is not self-induced alopecia (psychogenic alopecia or FASS).",
        "Normal T4 and glucose and skin that is not fragile argue against hyperthyroidism and hypercortisolism.",
        "Rapid ventral alopecia with glistening skin and adherent brown scale in an older, thin cat fits paraneoplastic alopecia, so imaging is used to find the primary tumor."
      ],
      stem: "An 11-year-old neutered male domestic longhair cat has lost hair from the ventral abdomen and medial limbs over 4 weeks; the owner has never seen him overgroom. The exposed skin glistens, hairs epilate easily, and brown scale adheres in poorly groomed areas. He has lost weight. Total T4 and glucose are normal, and the skin is not fragile. Which test is most likely to identify the underlying cause?",
      options: ["Abdominal ultrasound", "Skin biopsy with histopathology", "Glucocorticoid trial", "LDDST", "Elimination diet trial"],
      why: "L118 (Week 13) describes paraneoplastic alopecia as rapidly progressive alopecia with characteristic smooth, shiny skin and adherent brown scale on less groomed regions in older cats, most often with pancreatic carcinoma. Imaging such as ultrasound is used to find the primary tumor, which is the underlying cause.",
      wrong: [
        "Biopsy shows classic but non-specific changes that confirm the skin pattern. Missing the word 'underlying' leads here; it will not identify the tumor.",
        "A glucocorticoid trial is part of diagnosing psychogenic alopecia by exclusion, but he is not overgrooming and the hairs epilate.",
        "The LDDST is for hypercortisolism, but his skin is not fragile and his glucose is normal.",
        "An elimination diet trial is part of the allergy work-up for pruritic cats, and this cat is not overgrooming."
      ],
      patterns: ["Misreading", "Near neighbor", "Near neighbor", "Near neighbor"],
      flags: "'Hairs epilate easily' is supplied as the clue against self-induced alopecia." }
  } },

{ id: "T4-W13-B", term: "T4", week: 13, lec: "L117 Otitis Externa and Media/Interna",
  ilo: "Develop a treatment plan for cases of OE & OM/I recognizing when advanced or surgical intervention is required.",
  concept: "Otitis externa: clean first",
  fact: "Cleaning is always indicated in otitis externa: removal of debris is the first step in treatment, because otic debris forms a barrier between skin and medication and can deactivate some medications.",
  items: {
    R: { steps: [],
      stem: "A 3-year-old dog has bilateral otitis externa with abundant brown, waxy debris. According to the otitis lecture, what is the first step in treating otitis externa?",
      options: ["Ear cleaning", "Topical antifungal", "Oral glucocorticoid", "Culture and susceptibility", "Systemic antibiotic"],
      why: "L117 (Week 13) says cleaning is always indicated but often forgotten, and that removal of debris is the first step in treating otitis externa. Debris forms a barrier between skin and medication and can deactivate some medications.",
      wrong: [
        "Topical therapy chosen from cytology is always indicated, but the lecture puts debris removal first so the drug can reach the skin.",
        "Oral steroids are listed for severe cases with marked inflammation, pain, or stenosis, not as the first step.",
        "Culture is listed for chronic, non-responsive, or recurrent cases, not as the first step in every case.",
        "The lecture says topical therapy is always indicated and stresses stewardship; systemic antibiotics are not the first step."
      ],
      patterns: ["Half-Truth", "Overreach", "Right Fact Wrong Context", "Common Misconception"],
      flags: "None." },
    O: { steps: ["The canals are full of debris that would block the drops, so cleaning must be part of the plan from the start."],
      stem: "A 4-year-old spayed Labrador retriever has her first episode of otitis externa. Both canals hold thick, brown, waxy debris, and neither is stenotic. Cytology shows many yeast and no bacteria, and the mineral oil swab is negative. Miconazole drops are dispensed. Which additional measure belongs in the initial plan?",
      options: ["Ear cleaning", "Oral prednisone", "Culture and susceptibility", "Topical acaricide", "Gentamicin otic solution"],
      why: "L117 (Week 13) says removal of debris is the first step in treating otitis externa, because debris blocks medication and can deactivate it. The miconazole will not reach the yeast through this waxy debris, so cleaning belongs in the plan.",
      wrong: [
        "Oral steroids would be right for severe inflammation, pain, or stenosis. Her canals are not stenotic, so this goes beyond what the findings support.",
        "Culture is used for chronic, non-responsive, or recurrent otitis. This is her first episode.",
        "The mineral oil swab, which is the parasite sample, is negative, so there are no mites to treat.",
        "Gentamicin is an aminoglycoside, an antibacterial with the highest risk of ototoxicity, and cytology shows yeast with no bacteria."
      ],
      patterns: ["Overreach", "Near neighbor", "Right Fact Wrong Context", "Near neighbor"],
      flags: "None." },
    M: { steps: [
        "Appropriate drops given correctly have failed, and the history shows no cleaning for 2 weeks with canals still packed with debris.",
        "Debris forms a barrier between skin and medication and can deactivate it, so the drug is not reaching the infection.",
        "Susceptibility testing does not predict response to topical drugs, the tympanic membranes are intact, and mites are excluded, so the fix is to restart cleaning."
      ],
      stem: "A 6-year-old neutered male cocker spaniel is rechecked 2 weeks after starting a commercial antibiotic-steroid drop for otitis externa with cocci on cytology. The owner gave the drops twice daily but stopped cleaning after day 1 when the cleanser ran out. Both canals are packed with brown, waxy material, the tympanic membranes are intact, cocci persist, and the mineral oil swab is negative. Which change is most likely to make treatment succeed?",
      options: ["Restart ear flushing", "Culture and susceptibility", "Leave-in otic gel", "Fluoroquinolone solution", "Topical acaricide"],
      why: "L117 (Week 13) says cleaning is always indicated and that removal of debris is the first step, because debris blocks medication and can deactivate it. The drops have been given, but the packed canals mean they never reached the cocci, so cleaning must restart.",
      wrong: [
        "Tempting because the case is not responding. The lecture warns that susceptibility tests do not predict response to topical treatment, and the debris explains the failure.",
        "A leave-in is convenient, but the lecture notes you cannot clean the ear during leave-in treatment, so the debris barrier would remain.",
        "Fluoroquinolones are generally reserved for otitis media with a ruptured tympanic membrane. These membranes are intact, and a stronger drug will not pass the debris either.",
        "Missing the negative mineral oil swab leads here. With no mites found, an acaricide addresses nothing in this ear."
      ],
      patterns: ["Near neighbor", "Near neighbor", "Near neighbor", "Misreading"],
      flags: "None." }
  } },

// ---------------------------------------------------------------- WEEK 14
{ id: "T4-W14-A", term: "T4", week: 14, lec: "L132 Corneal Injury and Disease",
  ilo: "Recognize when a corneal ulcer has become complicated; understand the goals of therapy for a corneal ulcer.",
  concept: "Melting ulcer: slow collagen breakdown",
  fact: "Melting ulcers have active proteases and a grayish-gelatinous appearance; goal 3 of ulcer therapy is to slow collagen breakdown with anti-melting agents (serum or plasma, EDTA, N-acetylcysteine, oral doxycycline), used hourly when gross melting is present.",
  items: {
    R: { steps: [],
      stem: "A dog's stromal corneal ulcer has developed a melting appearance. Which topical agent does the corneal lecture list to slow collagen breakdown in this situation?",
      options: ["Autologous serum", "Flurbiprofen", "Prednisolone acetate", "Atropine sulfate", "Tetracaine"],
      why: "L132 (Week 14) lists serum or plasma (autologous or heterologous), EDTA, and N-acetylcysteine as anti-melting agents for goal 3, slowing collagen breakdown, used hourly when there is gross melting.",
      wrong: [
        "Topical NSAIDs such as flurbiprofen may initiate or worsen keratomalacia; the lecture says 'just say no.'",
        "Topical corticosteroids are contraindicated with ulceration and potentiate protease activity, so they speed melting.",
        "Atropine treats the reflex anterior uveitis that accompanies every ulcer (goal 2), not collagen breakdown.",
        "The lecture says not to use topical anesthetics for ulcer analgesia, and they do not slow melting."
      ],
      patterns: ["The Opposite", "The Opposite", "Right Fact Wrong Context", "Common Misconception"],
      flags: "None." },
    O: { steps: ["A gray, soft, gelatinous margin that sags into the defect describes a melting ulcer, meaning active proteases, so an anti-melting agent is added."],
      stem: "A 3-year-old neutered male Shih Tzu has a stromal ulcer in the left eye treated with a topical antibiotic since yesterday. Today the stroma around the ulcer is grayish, soft, and gelatinous and sags into the defect. There is no blue haze or descemetocele. Which addition targets this change?",
      options: ["Autologous serum", "Flurbiprofen", "Atropine sulfate", "5% sodium chloride", "Conjunctival pedicle graft"],
      why: "L132 (Week 14) describes melting ulcers as grayish-gelatinous with active proteases, and goal 3 of therapy is to slow collagen breakdown with anti-melting agents such as autologous serum, hourly when melting is gross.",
      wrong: [
        "Tempting as an anti-inflammatory that avoids steroids, but topical NSAIDs may initiate or worsen keratomalacia.",
        "Atropine is part of ulcer care for reflex uveitis, but it does not stop proteases from digesting the stroma.",
        "Topical 5% NaCl is a hyperosmotic for corneal edema (blue appearance). The stem reports no blue haze; the change is melting, not edema.",
        "Grafting would be right for a descemetocele, perforation, or an ulcer that keeps progressing despite medical therapy. None of those is present yet."
      ],
      patterns: ["Near neighbor", "Near neighbor", "Right Fact Wrong Context", "Overreach"],
      flags: "None." },
    M: { steps: [
        "A gray, gelatinous margin with stroma sagging into the defect means the ulcer is melting, which is protease activity from bacteria and neutrophils.",
        "Rods with no hyphae, and no plant material or corticosteroid history, point away from keratomycosis; there is no descemetocele.",
        "Slowing collagen breakdown needs an anti-melting agent; in horses autologous serum is the classic choice, given hourly for gross melting."
      ],
      stem: "A 9-year-old Thoroughbred gelding has had a right corneal ulcer for 4 days after a stall injury and receives a topical antibiotic through a subpalpebral lavage system. Today the ulcer margin is grayish and gelatinous, and the stroma sags into the defect. Corneal cytology shows rods and neutrophils with no fungal hyphae. No corticosteroids or plant material were involved, and there is no descemetocele. Besides the antibiotic, which treatment targets today's change?",
      options: ["Autologous serum", "Antifungal medication", "Flurbiprofen", "Prednisolone acetate", "Oral flunixin"],
      why: "L132 (Week 14) describes melting ulcers as grayish-gelatinous because proteases from bacteria and PMNs are active, and goal 3 is to slow collagen breakdown with serum or plasma (autologous or heterologous, noted for horses), EDTA, or N-acetylcysteine, hourly for gross melting. The large animal lecture links melting ulcers in horses with Pseudomonas, which fits the rods.",
      wrong: [
        "Keratomycosis is common in horses, but the lecture suspects fungi when there is plant material, corticosteroid use, or non-healing; missing the negative hyphae result leads here.",
        "Topical NSAIDs may initiate or worsen keratomalacia, the very process already under way.",
        "Topical corticosteroids are contraindicated with any corneal ulcer and potentiate proteases.",
        "Systemic NSAIDs such as flunixin treat reflex uveitis and pain, but they do not slow collagen breakdown."
      ],
      patterns: ["Misreading", "Near neighbor", "Common Misconception", "Near neighbor"],
      flags: "Flunixin as a systemic NSAID for horses is taken from the W15 uveitis drug list." }
  } },

{ id: "T4-W14-B", term: "T4", week: 14, lec: "L123 Farm Animal Dermatology",
  ilo: "Differentiate common causes of dermatologic disease in ruminants and pigs using signalment, herd history, and clinical presentation.",
  concept: "Parakeratosis: calcium blocks zinc",
  fact: "Parakeratosis is a zinc-responsive dermatosis of pigs 2-4 months old caused by dietary zinc deficiency or malabsorption; high dietary calcium interferes with zinc absorption, and treatment corrects the dietary imbalance with added zinc (zinc carbonate or sulphate in the feed).",
  items: {
    R: { steps: [],
      stem: "A swine nutritionist is reviewing a grower ration for pigs 2 to 4 months old. An excess of which dietary mineral interferes with zinc absorption and predisposes these pigs to parakeratosis?",
      options: ["Calcium", "Copper", "Selenium", "Iron", "Sodium"],
      why: "L123 (Week 14) describes parakeratosis as a zinc-responsive dermatosis of pigs 2-4 months old due to dietary zinc deficiency or malabsorption, and states that high calcium in the diet interferes with zinc absorption.",
      wrong: [
        "Copper is a familiar trace mineral in livestock rations, but the parakeratosis slide names high dietary calcium, not copper, as the mineral that interferes with zinc absorption.",
        "Selenium is another trace mineral checked in livestock, but the slide links only high calcium to impaired zinc absorption.",
        "Iron is a familiar piglet supplement, but the lecture names calcium as the mineral that interferes with zinc.",
        "Sodium is not linked to parakeratosis; the lecture names high dietary calcium."
      ],
      patterns: ["Right Fact Wrong Context", "Right Fact Wrong Context", "Common Misconception", "Selectivity Trap"],
      flags: "Copper, selenium, iron, and sodium fail only because the slide names calcium." },
    O: { steps: ["The ration is loaded with calcium, and high calcium interferes with zinc absorption, producing zinc deficiency even though zinc is being fed."],
      stem: "Five 10-week-old feeder pigs on a hobby farm eat a home-mixed ration of corn plus a calcium-rich mineral meant for dairy cattle. They are growing slowly and have non-pruritic, thick, fissured crusts on the legs, ears, and tail. Parakeratosis is diagnosed. Which mechanism best explains it?",
      options: ["Blocked zinc absorption", "Staphylococcal exfoliative toxin", "Swinepox virus infection", "Sarcoptic mite infestation", "Pemphigus foliaceus"],
      why: "L123 (Week 14) says parakeratosis is zinc deficiency in pigs 2-4 months old and that high dietary calcium interferes with zinc absorption. The calcium-rich cattle mineral explains the disease in these feeder pigs.",
      wrong: [
        "Toxigenic Staphylococcus hyicus causes exudative epidermitis, with moist, greasy crusts mainly in suckling and weaned piglets; the lecture uses age to separate it from parakeratosis.",
        "Swinepox causes umbilicated lesions, often spread by hog lice, that heal with scarring; nothing in the diet explains it.",
        "Sarcoptic mange is the pruritic differential for parakeratosis. These pigs are not pruritic.",
        "Pemphigus foliaceus would need biopsy and histopathology to support it, and its work-up includes checking zinc. A clear dietary cause makes it an overreach here."
      ],
      patterns: ["Near neighbor", "Near neighbor", "Right Fact Wrong Context", "Overreach"],
      flags: "Calcium-rich dairy mineral is a supplied detail." },
    M: { steps: [
        "Lesions starting as red macules on the ventral abdomen and medial thighs and progressing to thick, fissured crusts on legs, ears, and tail in 14-week-old pigs fit parakeratosis.",
        "Little rubbing and negative scrapings exclude mange; no lice or umbilicated lesions excludes swinepox; age and dry crusts exclude exudative epidermitis.",
        "The new high-calcium mineral blocks zinc absorption, so the plan adds zinc to the feed and corrects the imbalance."
      ],
      stem: "Three 14-week-old pigs on a small farm first developed reddened spots on the ventral abdomen and medial thighs that progressed over 3 weeks to thick, rough, fissured crusts on the legs, ears, and tail. They rub very little, skin scrapings are negative, no lice are seen, and the crusts are neither umbilicated nor greasy. Their ration recently changed to include a high-calcium mineral. Which plan addresses the cause?",
      options: ["Zinc added to feed", "Ivermectin for sarcoptic mange", "Early systemic antibiotics", "Lice and biting fly control", "Long-acting corticosteroids"],
      why: "L123 (Week 14) describes parakeratosis in pigs 2-4 months old as red macules on the ventrolateral abdomen and medial thighs that progress to thick, fissured crusts on the legs, face, ears, and tail, and says high dietary calcium interferes with zinc absorption. Treatment is zinc carbonate or sulphate in the feed (200 g per ton) with the dietary imbalance corrected.",
      wrong: [
        "Missing that the pigs rub very little and the scrapings are negative leads here. Sarcoptic mange is the pruritic differential the lecture separates from parakeratosis.",
        "Early systemic antibiotics treat exudative epidermitis, which affects younger suckling and weaned pigs and produces greasy crusts. These crusts are dry and the pigs are older.",
        "Lice and biting fly control is for swinepox, which produces umbilicated lesions. These lesions are not umbilicated and no lice are seen.",
        "Long-acting steroids are the pemphigus foliaceus treatment, but the diet change and age pattern point to a zinc problem, which the pemphigus work-up itself says to check."
      ],
      patterns: ["Misreading", "Near neighbor", "Near neighbor", "Near neighbor"],
      flags: "Zinc dose (200 g per ton) is given only in feedback, not needed for the decision." }
  } },

// ---------------------------------------------------------------- WEEK 15
{ id: "T4-W15-A", term: "T4", week: 15, lec: "L135 Diseases of the Uvea",
  ilo: "Recognize when to institute therapy, what treatment is indicated and what the expected response should be for uveal disease.",
  concept: "Posterior uveitis needs systemic therapy",
  fact: "Anterior uveitis is treated mainly with topical therapy, but posterior uveitis (chorioretinitis) needs systemic anti-inflammatory therapy (L135); the posterior segment lecture (L137) prefers systemic steroids once the cause is addressed.",
  items: {
    R: { steps: [],
      stem: "A dog has posterior uveitis (chorioretinitis) with a normal anterior segment. Which route of anti-inflammatory therapy does the uveitis lecture specify for posterior uveitis?",
      options: ["Systemic", "Topical", "Subconjunctival", "Intravitreal", "Subpalpebral lavage"],
      why: "L135 (Week 15) divides uveitis therapy by location: anterior uveitis is treated topically (with systemic drugs as needed), while posterior uveitis needs systemic therapy, with newer topical NSAIDs only as an add-on. L137 lists systemic anti-inflammatories, preferably steroids, for chorioretinitis.",
      wrong: [
        "Topical therapy is the main route for anterior uveitis. For posterior uveitis the slide specifies systemic therapy, with topical drugs only as an add-on.",
        "Subconjunctival antibiotics appear in the large animal lecture for silage eye, and the L128 routes table lists the anterior segment as its target, not the retina and choroid.",
        "Intravitreal injection appears in the glaucoma lecture to ablate the ciliary body with gentamicin, which is toxic to the retina.",
        "A subpalpebral lavage system delivers topical drugs (L128, Week 14), and topical therapy is the main route for anterior, not posterior, uveitis."
      ],
      patterns: ["Right Fact Wrong Context", "Right Fact Wrong Context", "The Opposite", "Right Fact Wrong Context"],
      flags: "Systemic steroids: L137 says 'preferably steroids' while L135 says 'use extreme caution with infections'; items state infections are excluded." },
    O: { steps: ["Active chorioretinitis is posterior uveitis, which topical drugs do not adequately reach, so a systemic anti-inflammatory is chosen; infections and hypertension are already excluded."],
      stem: "A 6-year-old neutered male Border collie has reduced vision in both eyes. The anterior segments are normal. The tapetal fundus has multiple dark gray lesions with blurred, out-of-focus borders. Tick-borne and fungal tests are negative, and blood pressure is normal. Active chorioretinitis is diagnosed. Which treatment is indicated?",
      options: ["Oral prednisone", "Prednisolone acetate eye drops", "Atropine eye drops", "Oral amlodipine", "Retinal reattachment surgery"],
      why: "L135 (Week 15) says posterior uveitis needs systemic therapy, and L137 lists systemic anti-inflammatories, preferably steroids, for chorioretinitis after the cause is looked for. With infection and hypertension excluded, oral prednisone fits.",
      wrong: [
        "Topical steroids are the mainstay for anterior uveitis, but this inflammation is in the choroid and retina, where the slide calls for systemic therapy.",
        "Atropine is a mydriatic-cycloplegic for anterior uveitis. The anterior segments are normal, and it does not treat chorioretinitis.",
        "Amlodipine treats hypertensive retinopathy, and this dog's blood pressure is normal.",
        "Surgical reattachment would be right for a retinal detachment, which this fundus does not show."
      ],
      patterns: ["Near neighbor", "Near neighbor", "Right Fact Wrong Context", "Overreach"],
      flags: "None." },
    M: { steps: [
        "Dark lesions with blurred borders and retinal edema describe active chorioretinitis, not inactive scars with sharp, hyperreflective borders.",
        "Clear anterior chambers with no flare or miosis place the inflammation in the posterior segment, which topical drugs do not adequately treat.",
        "Infectious causes and hypertension are excluded, so a systemic anti-inflammatory steroid is indicated."
      ],
      stem: "A 7-year-old spayed domestic shorthair cat has bumped into furniture for 5 days. Menace responses are reduced in both eyes. The anterior chambers are clear, with no flare or miosis, and IOP is normal. The tapetal fundus has multifocal dark gray lesions with blurred borders and patchy retinal edema. FeLV, FIV, Toxoplasma serology, and fungal antigen tests are negative, and blood pressure is normal. Which treatment is indicated?",
      options: ["Oral prednisolone", "Prednisolone acetate eye drops", "Atropine eye drops", "Oral amlodipine", "Monitoring only"],
      why: "L137 (Week 15) describes active chorioretinitis as hyporeflective, dark lesions with out-of-focus borders, edema, or detachment, and treats it with systemic anti-inflammatories, preferably steroids, once the cause is sought. L135 says posterior uveitis needs systemic therapy, so oral prednisolone fits once infection and hypertension are excluded.",
      wrong: [
        "Missing that the anterior chambers are clear leads here. Topical steroids treat anterior uveitis, but the slide calls for systemic therapy for posterior uveitis.",
        "Atropine is used for anterior uveitis with miosis and pain; this cat has neither.",
        "Amlodipine treats hypertensive retinopathy, a common cause of acute blindness in older cats, but this cat's blood pressure is normal.",
        "Monitoring would suit inactive chorioretinitis (sharp borders, hyperreflective with pigmented centers). These lesions are active: blurred borders with edema."
      ],
      patterns: ["Misreading", "Near neighbor", "Near neighbor", "Near neighbor"],
      flags: "None." }
  } },

{ id: "T4-W15-B", term: "T4", week: 15, lec: "L138 Ocular Manifestations of Systemic Disease",
  ilo: "Develop a plan for investigation into the underlying etiology when an OMSD is suspected.",
  concept: "Diabetic cataract starts at the equator: dilate to see it",
  fact: "In diabetes mellitus the lens becomes supersaturated with glucose, sorbitol draws in water, and the initial cataract changes occur at the lens equator, so the pupil may need to be dilated to appreciate them.",
  items: {
    R: { steps: [],
      stem: "A dog with diabetes mellitus is screened for early cataract formation. In which region of the lens does the systemic disease lecture say the first diabetic cataract changes occur?",
      options: ["Equator", "Nucleus", "Posterior capsule", "Anterior cortex", "Anterior capsule"],
      why: "L138 (Week 15) says diabetic cataracts form when sorbitol trapped in a glucose-saturated lens draws in water, and that the initial changes occur at the equator, so the pupil may need to be dilated to see them.",
      wrong: [
        "A gray central nucleus is the picture of nuclear sclerosis, an age change, not the first site of diabetic cataract.",
        "The posterior capsule is one of the slide's poll options, but the slide gives the equator as the starting site.",
        "The anterior cortex is a poll option too; the slide places the first changes at the equator.",
        "The capsule is not where the lens fibers swell; the slide places the first changes at the equator."
      ],
      patterns: ["Common Misconception", "Near neighbor", "Near neighbor", "Selectivity Trap"],
      flags: "Slide poll answer is shown on the following slide ('Initial changes occur at equator')." },
    O: { steps: ["Early diabetic cataract changes sit at the lens equator, which small pupils hide, so the pupils must be dilated before the lenses can be judged clear."],
      stem: "A 7-year-old neutered male Samoyed had diabetes mellitus diagnosed 3 weeks ago. His eyes are comfortable, with no squinting or discharge. In the bright exam room his pupils are small, and the central lenses look clear. The owner wants early cataract changes detected. Which step should come next?",
      options: ["Tropicamide drops", "Ocular ultrasound", "Schirmer tear test", "Fluorescein stain", "Electroretinography"],
      why: "L138 (Week 15) says diabetic cataract changes begin at the equator and may need dilation to be seen. The eye exam lecture (L128, Week 14) lists 1% tropicamide for pharmacologic dilation, with onset in 10-20 minutes.",
      wrong: [
        "Ocular ultrasound is pre-operative testing before cataract surgery, to rule out retinal detachment (L131). No cataract has been found; the problem is that small pupils hide the lens equator.",
        "Decreased tear production is part of diabetic ocular surface disease, but a Schirmer test does not look at the lens.",
        "Fluorescein is for eyes that show pain such as squinting, tearing, or redness. These eyes are comfortable.",
        "ERG would be right before cataract surgery in a dog already blind from cataracts. No cataract has been found yet."
      ],
      patterns: ["Near neighbor", "Near neighbor", "Right Fact Wrong Context", "Overreach"],
      flags: "Tropicamide is taken from the W14 eye exam lecture." },
    M: { steps: [
        "Polyuria, polydipsia, weight loss despite a good appetite, hyperglycemia, and glucosuria indicate diabetes mellitus.",
        "Diabetic cataracts begin at the lens equator, behind an undilated iris, so a clear axial lens does not rule them out.",
        "A mydriatic is needed to expose the equator; the other tests look at other diabetic eye problems, not the lens."
      ],
      stem: "A 10-year-old spayed Labrador retriever has had polyuria, polydipsia, and weight loss despite a good appetite for a month. Blood glucose is 410 mg/dL (RI 70-140), with glucosuria. Both eyes are comfortable. With the pupils undilated, the axial lenses look clear and the tapetal reflection is bright. The owner asks to check for the earliest change this disease causes in the lens. Which step comes next?",
      options: ["Tropicamide drops", "Arterial pressure measurement", "Schirmer tear test", "Corneal touch threshold", "Electroretinography"],
      why: "Her signs and glucose results indicate diabetes mellitus. L138 (Week 15) says the initial diabetic cataract changes occur at the lens equator and may need dilation to be seen, so a mydriatic such as 1% tropicamide (L128, Week 14) comes next.",
      wrong: [
        "Diabetes often travels with hypertension (46% of dogs), which drives retinopathy. That fits a question about the retina; missing that the owner asked about the lens leads here.",
        "Decreased tear production is part of diabetic ocular surface disease, but it is not a lens change.",
        "Decreased corneal sensation (CTT) is another diabetic ocular surface change, not a lens change.",
        "ERG checks retinal function before cataract surgery. No cataract has been found, and it does not reveal the lens."
      ],
      patterns: ["Misreading", "Near neighbor", "Near neighbor", "Near neighbor"],
      flags: "Glucose value supplied. Tropicamide is taken from the W14 eye exam lecture." }
  } },
];
