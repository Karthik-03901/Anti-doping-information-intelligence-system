export interface Substance {
    id: string;
    name: string;
    category: string;
    status: 'Prohibited At All Times' | 'Prohibited In-Competition' | 'Permitted' | 'Specified / Conditional';
    wadaClass: string;
    description: string;
    alternatives: string[];
    tueRequirement: string;
}

export const substances: Substance[] = [
    {
        id: '1',
        name: 'Clenbuterol',
        category: 'Anabolic Agents',
        status: 'Prohibited At All Times',
        wadaClass: 'S1.2 Other Anabolic Agents',
        description: 'A beta-2 agonist used primarily as a bronchodilator for asthma treatment in some countries. It is heavily abused for muscle building and fat-burning properties.',
        alternatives: ['Salbutamol (permitted by inhalation up to 1600 mcg/24 hrs)', 'Formoterol (permitted by inhalation up to 54 mcg/24 hrs)'],
        tueRequirement: 'High-level medical evidence is required. A Therapeutic Use Exemption (TUE) for clenbuterol is rarely approved due to its strong anabolic properties.'
    },
    {
        id: '2',
        name: 'Erythropoietin (EPO)',
        category: 'Peptide Hormones, Growth Factors',
        status: 'Prohibited At All Times',
        wadaClass: 'S2.1.1 Erythropoietins and agents affecting erythropoiesis',
        description: 'A hormone produced by kidneys that stimulates red blood cell production. Increased red blood cells improve oxygen-carrying capacity, enhancing endurance performance.',
        alternatives: ['Altitude training', 'Hypoxic chambers (naturally stimulating endogenous EPO)'],
        tueRequirement: 'Approved only in cases of severe anemia, kidney failure, or chemotherapy. Highly scrutinized.'
    },
    {
        id: '3',
        name: 'Ibuprofen',
        category: 'Non-steroidal Anti-inflammatory Drugs (NSAIDs)',
        status: 'Permitted',
        wadaClass: 'Not Classified (WADA Clean)',
        description: 'Common over-the-counter anti-inflammatory painkiller/fever reducer. Widely available and permitted for use in and out of competition.',
        alternatives: [],
        tueRequirement: 'None. Athletes may use open medication without declaration, but dosage should strictly conform to medical recommendations.'
    },
    {
        id: '4',
        name: 'Methylphenidate (Ritalin)',
        category: 'Stimulants',
        status: 'Prohibited In-Competition',
        wadaClass: 'S6.A Specified Stimulants',
        description: 'Central nervous system stimulant used in the treatment of ADHD and narcolepsy. It can improve focus and reaction times.',
        alternatives: ['Atomoxetine (Non-stimulant ADHD alternative, Permitted)'],
        tueRequirement: 'Athletes with ADHD must apply for a TUE. Requires extensive diagnostic documentation (DSM-5 criteria) by a pediatric or psychiatric specialist.'
    },
    {
        id: '5',
        name: 'Salbutamol (Ventolin)',
        category: 'Beta-2 Agonists',
        status: 'Specified / Conditional',
        wadaClass: 'S3 Beta-2 Agonists',
        description: 'Frequently used in asthma inhalers. Permitted only by inhalation with a maximum dose of 1600 micrograms over 24 hours in divided doses, not exceeding 800 micrograms over any 12 hours.',
        alternatives: [],
        tueRequirement: 'TUE is required if the athlete exceeds the daily threshold. Needs diagnostic documentation of asthma or exercise-induced bronchoconstriction.'
    },
    {
        id: '6',
        name: 'Insulin',
        category: 'Hormone and Metabolic Modulators',
        status: 'Prohibited At All Times',
        wadaClass: 'S4.1 Insulins and Insulin-mimetics',
        description: 'Anabolic hormone promoting glucose storage and protein synthesis. Prohibited for all non-diabetic athletes.',
        alternatives: [],
        tueRequirement: 'Requires clear, documented diagnosis of Type 1 or Type 2 Diabetes Mellitus under specialist oversight. Approved TUE is standard for diabetic athletes.'
    },
    {
        id: '7',
        name: 'Paracetamol (Acetaminophen)',
        category: 'Analgesics / Antipyretics',
        status: 'Permitted',
        wadaClass: 'Not Classified (WADA Clean)',
        description: 'Common pain reliever and fever reducer. Widely permitted for all athletes.',
        alternatives: [],
        tueRequirement: 'None. Permitted for use at standard therapeutic dosages.'
    },
    {
        id: '8',
        name: 'Prednisolone',
        category: 'Glucocorticoids',
        status: 'Prohibited In-Competition',
        wadaClass: 'S9 Glucocorticoids',
        description: 'Systemic corticosteroid used to suppress severe inflammation and allergies. Prohibited when administered orally, rectally, or by any injection during the in-competition period.',
        alternatives: ['Inhaled glucocorticoids (ciclesonide, fluticasone are permitted)', 'Local topical creams (dermatological administration is permitted)'],
        tueRequirement: 'TUE required for systemic use during in-competition, or if systemic administration occurs within the wash-out period before competition.'
    },
    {
        id: '9',
        name: 'Testosterone',
        category: 'Anabolic Agents',
        status: 'Prohibited At All Times',
        wadaClass: 'S1.1 Anabolic Androgenic Steroids',
        description: 'Primary male sex hormone. Promotes muscle bulk, strength, and bone density. Abuse in athletic settings is strictly banned.',
        alternatives: [],
        tueRequirement: 'Approved only in cases of severe primary or secondary hypogonadism. Extremely strict evaluation to prevent performance enhancement.'
    },
    {
        id: '10',
        name: 'Pseudoephedrine (Sudafed)',
        category: 'Stimulants',
        status: 'Prohibited In-Competition',
        wadaClass: 'S6.B Specified Stimulants',
        description: 'Decongestant active ingredient in cold and allergy remedies. Banned in-competition if concentration in urine is greater than 150 micrograms per milliliter.',
        alternatives: ['Phenylephrine (permitted decongestant)', 'Oxymetazoline (nasal spray decongestant, permitted)'],
        tueRequirement: 'Rarely approved for short-term cold symptoms. Athletes are advised to stop pseudoephedrine 24 hours prior to competition.'
    }
];
