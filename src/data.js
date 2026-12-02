/*
    UNICO DIZIONARIO DA MODIFICARE IN QUESTO DOCUMENTO
    Ore consuntivate per persona (con totale ore per ruolo)
*/
export const members = [
  { name: 'Corrado Bacco', matr:'2148615', github: 'mrobotcb30', currentRole: 'Verificatore',
    hours: { responsabile: 3, amministratore: 0, analista: 12, progettista: 0, programmatore: 0, verificatore: 0 } },

  { name: 'Gianluca Bacco', matr:'2111937', github: 'GianlucaBacco', currentRole: 'Analista',
    hours: { responsabile: 2, amministratore: 0, analista: 2, progettista: 0, programmatore: 0, verificatore: 0 } },

  { name: 'Gianluca Brotto', matr:'2148626', github: 'Gianluca-Br', currentRole: 'Responsabile',
    hours: { responsabile: 0, amministratore: 0, analista: 13, progettista: 0, programmatore: 0, verificatore: 4 } },

  { name: 'Matteo De Col', matr:'2148619', github: 'vSmatt', currentRole: 'Analista',
    hours: { responsabile: 0, amministratore: 0, analista: 2, progettista: 0, programmatore: 0, verificatore: 4 } },

  { name: 'Filippo De Guio', matr:'2113177', github: 'degghi24', currentRole: 'Analista',
    hours: { responsabile: 0, amministratore: 0, analista: 3, progettista: 0, programmatore: 0, verificatore: 3 } },

  { name: 'Samuele Gobbi', matr:'2148004', github: 'Smoker1210', currentRole: 'Analista',
    hours: { responsabile: 0, amministratore: 4, analista: 0, progettista: 0, programmatore: 0, verificatore: 3 } },

  { name: 'Thomas Morettin', matr:'2111001', github: 'thomasmorettin', currentRole: 'Verificatore',
    hours: { responsabile: 0, amministratore: 6, analista: 12, progettista: 0, programmatore: 0, verificatore: 0 } },
]

/*
    I DATI PRESENTI DA QUESTA RIGA IN POI NON VENGONO RISCRITTI AL NETTO DI CAMBI STRAORDINARI
    Inserimento di tutti i dati statici da utilizzare all'interno della pagina web
*/

// Dati fiscali del gruppo
export const group = {
  name: 'Astrum',
  capitolato: 'AIRA: AI Requests Automation',
  proponente: 'Sanmarco Informatica S.p.A.',
  email: 'astrum.unipd@gmail.com',
  repo: 'https://github.com/team-astrum/',
  doc: 'https://www.math.unipd.it/~tullio/IS-1/2026/Progetto/C0-AIRA.pdf',
  proj: 'https://github.com/orgs/team-astrum/projects/1'
}

// Milestone: progresso 0–100%
export const milestones = [
  { id: 'Candidatura', label: null, date: '2026-10-30', progress: 100 },
  { id: 'RTB', label: 'Requirements and Technology Baseline', date: '2027-02-19', progress: 15 },
  { id: 'PB', label: 'Product Baseline', date: '2027-04-16', progress: 0 },
]

export const hourBounds = { min: 80, max: 95 }    // Ore produttive per persona: 80-95

// Valori cumulativi in euro: PV = pianificato, AC = speso
export const periods = [
  { label: 'S1', pv: 445, ac: 490 },
  { label: 'S2', pv: 1375, ac: 1660 },
  { label: 'S3', pv: 2305, ac: null },
  { label: 'S4', pv: 3561, ac: null },
  { label: 'S5', pv: 4190, ac: null },
  { label: 'S6', pv: 4819, ac: null },
  { label: 'S7', pv: 5448, ac: null },
  { label: 'S8', pv: 6077, ac: null },
  { label: 'S9', pv: 7752, ac: null },
  { label: 'S10', pv: 9427, ac: null },
  { label: 'S11', pv: 11102, ac: null },
  { label: 'S12', pv: 12775, ac: null },
]

// Array di repository dai quali leggere le issue aperte
export const issuesRepos = [
  'team-astrum/Documentazione',
  '',   // Repository del sito web
]

export const issuesRepo = 'team-astrum/Documentazione'    // Repository da cui leggere le issue aperte
// export const issuesRepo = 'team-astrum/MVP'

// Preventivo: ore pianificate per ruolo (totale di gruppo)
export const plannedHours = {
  responsabile: 55, amministratore: 55, analista: 70,
  progettista: 100, programmatore: 195, verificatore: 190,
}

// Costo orario per ruolo
export const roles = {
  responsabile: { label: 'Responsabile', rate: 30 },
  amministratore: { label: 'Amministratore', rate: 20 },
  analista: { label: 'Analista', rate: 25 },
  progettista: { label: 'Progettista', rate: 25 },
  programmatore: { label: 'Programmatore', rate: 15 },
  verificatore: { label: 'Verificatore', rate: 15 },
}

export const docsBase = 'https://team-astrum.github.io/Documentazione'   // Path di base dei documenti

// Raggruppamento dei documenti dentro ogni baseline (campo "tipo" del template)
export const utilizzi = {
  esterno: 'Documenti esterni',
  interno: 'Documenti interni',
}

// Documenti generali: validi per tutto il progetto, non legati a una milestone
export const generalDocs = [
  { titolo: 'Glossario', descrizione: 'Definizione dei termini specifici del dominio del progetto.', file: '/glossario.pdf' },
  { titolo: 'Norme di Progetto', descrizione: 'Procedure, strumenti e regole di lavoro del gruppo (Way of Working).', file: '/norme-di-progetto.pdf' },
  { titolo: 'Piano di Progetto', descrizione: 'Obiettivi, attività, risorse e rischi del progetto.', file: '/piano-di-progetto.pdf'},
]

export const teamSections = ['Diari di bordo']    // Scheda visibile solamente in modalità gruppo