// Martial arts disciplines (program types). Gyms offer classes of these (lib/mockData.ts).

export type AgeGroup = "adult" | "teen" | "kid" | "little";

export type Program = {
  id: string;
  title: string;
  emoji: string;
  summary: string;
  ages: AgeGroup[];
  tags: Record<string, number>; // tag -> weight (goal/style tags from lib/questions.ts)
  contact: number; // 0 none, 1 light, 2 full sparring
  intensity: number; // 0 gentle, 1 medium, 2 hard
  beginnerFriendly: boolean;
  risk: string; // what to watch out for, used by the fallback
};

export const PLATFORM = {
  name: "martiAI",
  city: "Θεσσαλονίκη",
  trialNote: "Το πρώτο μάθημα είναι δωρεάν σε όλα τα γυμναστήρια. Φέρε φόρμα, νερό και πετσέτα.",
};

export const CATALOG: Program[] = [
  {
    id: "bjj",
    title: "Brazilian Jiu-Jitsu",
    emoji: "🤼",
    summary: "Πάλη στο έδαφος με λαβές και ακινητοποιήσεις. Ο μικρότερος νικά τον μεγαλύτερο με τεχνική, όχι με δύναμη.",
    ages: ["adult", "teen"],
    tags: { grappling: 5, selfdefense: 3, skill: 3, compete: 2, stress: 2, mixed: 1 },
    contact: 1, intensity: 1, beginnerFriendly: true,
    risk: "Ξεκίνα με χαλαρό rolling· πες στον coach για τραυματισμούς σε γόνατα ή αυχένα.",
  },
  {
    id: "muay-thai",
    title: "Muay Thai",
    emoji: "🦵",
    summary: "Η «τέχνη των 8 όπλων»: γροθιές, κλωτσιές, γόνατα, αγκώνες. Τεράστια φυσική κατάσταση και αυτοπεποίθηση.",
    ages: ["adult", "teen"],
    tags: { striking: 5, fitness: 3, compete: 3, stress: 3, selfdefense: 2 },
    contact: 1, intensity: 2, beginnerFriendly: true,
    risk: "Οι πρώτες εβδομάδες κουράζουν πολύ· πάρε επιγονατίδες και κράτα σταθερό ρυθμό.",
  },
  {
    id: "boxing",
    title: "Boxing",
    emoji: "🥊",
    summary: "Καθαρή τεχνική στις γροθιές, κινήσεις ποδιών και αντανακλαστικά. Απλό για αρχάριους, βαθύ για προχωρημένους.",
    ages: ["adult", "teen"],
    tags: { striking: 4, fitness: 3, stress: 3, compete: 2, skill: 2 },
    contact: 1, intensity: 2, beginnerFriendly: true,
    risk: "Δέσε σωστά τους καρπούς (bandages) από την πρώτη μέρα.",
  },
  {
    id: "kickfit",
    title: "Kickboxing Fitness",
    emoji: "🔥",
    summary: "Προπόνηση σε σάκο με μουσική, χωρίς sparring. Καίει θερμίδες, βγάζει το άγχος, μαθαίνεις βασικά χτυπήματα.",
    ages: ["adult", "teen"],
    tags: { fitness: 5, stress: 4, striking: 2 },
    contact: 0, intensity: 1, beginnerFriendly: true,
    risk: "Μην το παρακάνεις την πρώτη εβδομάδα· ζέσταμα ώμων πριν από κάθε μάθημα.",
  },
  {
    id: "mma",
    title: "MMA",
    emoji: "⚔️",
    summary: "Συνδυασμός χτυπημάτων και πάλης. Το πιο ολοκληρωμένο σύστημα για αγώνες και ρεαλιστική αυτοάμυνα.",
    ages: ["adult"],
    tags: { mixed: 5, compete: 4, striking: 2, grappling: 2, selfdefense: 2 },
    contact: 2, intensity: 2, beginnerFriendly: false,
    risk: "Καλύτερα με βάση σε BJJ ή Muay Thai πρώτα· θέλει καλή φυσική κατάσταση.",
  },
  {
    id: "krav-maga",
    title: "Krav Maga",
    emoji: "🛡️",
    summary: "Πρακτική αυτοάμυνα για πραγματικές καταστάσεις: απελευθερώσεις από λαβές, άμυνα σε επίθεση, διαφυγή.",
    ages: ["adult", "teen"],
    tags: { selfdefense: 5, mixed: 2, fitness: 2, striking: 1, grappling: 1 },
    contact: 1, intensity: 1, beginnerFriendly: true,
    risk: "Οι ασκήσεις πίεσης είναι έντονες· σταμάτα πάντα αν κάτι πονάει.",
  },
  {
    id: "women-sd",
    title: "Αυτοάμυνα Γυναικών",
    emoji: "💪",
    summary: "Τμήμα μόνο για γυναίκες, σε ασφαλές περιβάλλον: επίγνωση κινδύνου, βασικές απελευθερώσεις, αυτοπεποίθηση.",
    ages: ["adult", "teen"],
    tags: { selfdefense: 5, discipline: 2, stress: 2 },
    contact: 0, intensity: 0, beginnerFriendly: true,
    risk: "Χρειάζεται τακτική εξάσκηση για να γίνουν αντανακλαστικά.",
  },
  {
    id: "judo-kids",
    title: "Judo Παιδικό",
    emoji: "🥋",
    summary: "Ρίψεις, πτώσεις με ασφάλεια και σεβασμός στον συναθλητή. Ιδανικό για πειθαρχία και συντονισμό.",
    ages: ["kid", "little"],
    tags: { discipline: 5, grappling: 3, skill: 3, compete: 2, fitness: 1, selfdefense: 1 },
    contact: 1, intensity: 0, beginnerFriendly: true,
    risk: "Τον πρώτο μήνα μαθαίνουν κυρίως πτώσεις· θέλει υπομονή μέχρι τις ρίψεις.",
  },
  {
    id: "karate-kids",
    title: "Karate Παιδικό",
    emoji: "🎌",
    summary: "Κλασική τέχνη με ζώνες και καθαρούς στόχους. Χτίζει αυτοσυγκέντρωση, αυτοπεποίθηση και καλούς τρόπους.",
    ages: ["kid", "little", "teen"],
    tags: { discipline: 5, skill: 4, striking: 3, compete: 1 },
    contact: 0, intensity: 0, beginnerFriendly: true,
    risk: "Οι εξετάσεις ζωνών θέλουν τακτική παρουσία· 2 φορές την εβδομάδα το λιγότερο.",
  },
  {
    id: "bjj-kids",
    title: "BJJ Kids",
    emoji: "🐯",
    summary: "Jiu-Jitsu μέσα από παιχνίδι: λαβές χωρίς χτυπήματα, ομαδικότητα, και άμυνα απέναντι σε bullying.",
    ages: ["kid", "teen"],
    tags: { grappling: 4, discipline: 4, selfdefense: 3, skill: 2 },
    contact: 1, intensity: 0, beginnerFriendly: true,
    risk: "Βάλε κοντά νύχια και καθαρή στολή· τα παιδιά μαθαίνουν μέσα από επαφή.",
  },
  {
    id: "little-ninjas",
    title: "Little Ninjas",
    emoji: "🥷",
    summary: "Κίνηση, ισορροπία και βασικές πολεμικές κινήσεις μέσα από παιχνίδι, για τους πιο μικρούς.",
    ages: ["little"],
    tags: { discipline: 4, fitness: 3, skill: 1, stress: 1 },
    contact: 0, intensity: 0, beginnerFriendly: true,
    risk: "Τα πρώτα μαθήματα μπορεί να θέλει γονιό κοντά μέχρι να προσαρμοστεί.",
  },
  {
    id: "private",
    title: "Ιδιαίτερα 1-προς-1",
    emoji: "🎯",
    summary: "Προσωπική προπόνηση στο δικό σου ωράριο και ρυθμό, σε όποια τέχνη θέλεις. Ιδανικό για τραυματισμούς ή στόχους.",
    ages: ["adult", "teen", "kid"],
    tags: { skill: 3, compete: 2, selfdefense: 2, fitness: 2 },
    contact: 0, intensity: 1, beginnerFriendly: true,
    risk: "Συνδύασέ το με ομαδικό μάθημα για να έχεις και sparring partners.",
  },
];

export function getProgram(id: string): Program | undefined {
  return CATALOG.find((p) => p.id === id);
}
