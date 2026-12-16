// MOCK DATA: fictional gyms, coaches and classes in Thessaloniki, for the demo.
// Seeded into Postgres by `npm run db:seed`; also used directly when there is no DATABASE_URL.
import type { AgeGroup } from "./catalog";

export const AREAS = ["Κέντρο", "Καλαμαριά", "Τούμπα", "Πυλαία–Πανόραμα", "Δυτικά", "Θέρμη"] as const;
export type Area = (typeof AREAS)[number];

// Areas close enough to count as a partial match.
export const NEIGHBOURS: Record<Area, Area[]> = {
  "Κέντρο": ["Τούμπα", "Δυτικά"],
  "Καλαμαριά": ["Πυλαία–Πανόραμα", "Τούμπα"],
  "Τούμπα": ["Κέντρο", "Καλαμαριά", "Πυλαία–Πανόραμα"],
  "Πυλαία–Πανόραμα": ["Καλαμαριά", "Τούμπα", "Θέρμη"],
  "Δυτικά": ["Κέντρο"],
  "Θέρμη": ["Πυλαία–Πανόραμα"],
};

export type Gym = {
  id: string;
  name: string;
  area: Area;
  address: string;
  phone: string;
  rating: number;
  reviews: number;
  priceLevel: 1 | 2 | 3;
  description: string;
  amenities: string[];
  tags: string[];
};

export type Coach = {
  id: string;
  gymId: string;
  name: string;
  rank: string;
  years: number;
  bio: string;
};

export type Level = "beginner" | "all" | "advanced";

export type GymClass = {
  id: string;
  gymId: string;
  programId: string;
  coachId: string;
  days: string[];
  time: string; // HH:MM
  durationMin: number;
  level: Level;
  ages: AgeGroup[];
  priceMonth: number;
  spots: number; // free spots this month
};

export const GYMS: Gym[] = [
  {
    id: "leon", name: "Leon Fight Club", area: "Κέντρο", address: "Τσιμισκή 98, Θεσσαλονίκη", phone: "2310 000 101",
    rating: 4.8, reviews: 212, priceLevel: 2,
    description: "Ιστορικό striking γυμναστήριο στο κέντρο, με αγωνιστική ομάδα Muay Thai και πολύ ζεστό κλίμα για αρχάριους.",
    amenities: ["Ντους", "Αποδυτήρια", "Γάντια δανεικά", "Κλιματισμός"], tags: ["Αγωνιστική ομάδα", "Δίπλα σε μετρό"],
  },
  {
    id: "thermaikos", name: "Thermaikos Grappling", area: "Καλαμαριά", address: "Πλαστήρα 40, Καλαμαριά", phone: "2310 000 202",
    rating: 4.9, reviews: 156, priceLevel: 2,
    description: "Ακαδημία BJJ και Judo δίπλα στη θάλασσα. Μεγάλο ταπί, πολλά παιδικά τμήματα, συμμετοχή σε πανελλήνια.",
    amenities: ["Ντους", "Αποδυτήρια", "Χώρος αναμονής γονιών", "Πάρκινγκ"], tags: ["Φιλικό για παιδιά", "Αγωνιστική ομάδα"],
  },
  {
    id: "iron-lotus", name: "Iron Lotus Academy", area: "Πυλαία–Πανόραμα", address: "Γεωργικής Σχολής 55, Πυλαία", phone: "2310 000 303",
    rating: 4.7, reviews: 98, priceLevel: 3,
    description: "Οικογενειακή ακαδημία με καράτε, Krav Maga και τμήμα αυτοάμυνας γυναικών. Μικρά τμήματα, μεγάλη προσοχή.",
    amenities: ["Πάρκινγκ", "Ντους", "Παιδότοπος", "Κλιματισμός"], tags: ["Φιλικό για παιδιά", "Τμήμα γυναικών"],
  },
  {
    id: "spartan", name: "Spartan Dojo", area: "Τούμπα", address: "Κλεάνθους 21, Τούμπα", phone: "2310 000 404",
    rating: 4.6, reviews: 174, priceLevel: 1,
    description: "Γειτονιάς dojo με προσιτές τιμές: Judo και Karate για παιδιά, Boxing για ενήλικες.",
    amenities: ["Αποδυτήρια", "Γάντια δανεικά"], tags: ["Οικονομικό", "Φιλικό για παιδιά"],
  },
  {
    id: "west-side", name: "West Side Boxing", area: "Δυτικά", address: "Λαγκαδά 150, Εύοσμος", phone: "2310 000 505",
    rating: 4.5, reviews: 88, priceLevel: 1,
    description: "Old-school boxing gym με ρινγκ και πολλούς σάκους. Πρωινά fitness τμήματα για όσους δουλεύουν βράδια.",
    amenities: ["Ρινγκ", "Αποδυτήρια", "Γάντια δανεικά"], tags: ["Οικονομικό", "Πρωινά τμήματα"],
  },
  {
    id: "shield", name: "Shield Krav Maga", area: "Κέντρο", address: "Εγνατίας 120, Θεσσαλονίκη", phone: "2310 000 606",
    rating: 4.7, reviews: 119, priceLevel: 2,
    description: "Εξειδικευμένο κέντρο αυτοάμυνας: Krav Maga, σεμινάρια για γυναίκες και ιδιαίτερα.",
    amenities: ["Ντους", "Αποδυτήρια", "Κλιματισμός"], tags: ["Τμήμα γυναικών", "Δίπλα σε μετρό"],
  },
  {
    id: "olympia", name: "Olympia Martial Arts", area: "Θέρμη", address: "Μ. Αλεξάνδρου 8, Θέρμη", phone: "2310 000 707",
    rating: 4.8, reviews: 64, priceLevel: 2,
    description: "Καινούργιο κέντρο στη Θέρμη με BJJ, Judo, Karate και Little Ninjas. Μεγάλος χώρος, άνετο πάρκινγκ.",
    amenities: ["Πάρκινγκ", "Ντους", "Χώρος αναμονής γονιών", "Καφέ"], tags: ["Φιλικό για παιδιά", "Νέο"],
  },
  {
    id: "nomad", name: "Nomad MMA", area: "Καλαμαριά", address: "Μεταμορφώσεως 12, Καλαμαριά", phone: "2310 000 808",
    rating: 4.7, reviews: 131, priceLevel: 3,
    description: "Επαγγελματικό MMA team με επαγγελματίες αθλητές. Τμήματα για αρχάριους και σκληρό sparring για προχωρημένους.",
    amenities: ["Κλουβί MMA", "Ντους", "Σάουνα", "Αποδυτήρια"], tags: ["Αγωνιστική ομάδα", "Επαγγελματίες"],
  },
];

export const COACHES: Coach[] = [
  { id: "leon-maria", gymId: "leon", name: "Μαρία Καραγιάννη", rank: "Kru Muay Thai, πρωταθλήτρια Ελλάδας", years: 12, bio: "Πρώην αθλήτρια εθνικής, υπομονετική με αρχάριους." },
  { id: "leon-giorgos", gymId: "leon", name: "Γιώργος Αλεξίου", rank: "Προπονητής πυγμαχίας, 40 αγώνες", years: 15, bio: "Τεχνική πρώτα, ένταση μετά." },
  { id: "thermaikos-nikos", gymId: "thermaikos", name: "Νίκος Παπαδάκης", rank: "Μαύρη ζώνη BJJ, 2ο dan", years: 14, bio: "Έχει φέρει 30+ μετάλλια σε πανελλήνια." },
  { id: "thermaikos-kostas", gymId: "thermaikos", name: "Κώστας Μαυρίδης", rank: "Μαύρη ζώνη Judo, 3ο dan", years: 18, bio: "Ειδικός στα παιδικά τμήματα, πρώην μέλος εθνικής." },
  { id: "iron-sofia", gymId: "iron-lotus", name: "Σοφία Αντωνίου", rank: "Μαύρη ζώνη Karate, 4ο dan", years: 20, bio: "Δουλεύει με παιδιά από 4 ετών με παιχνίδι και ζώνες." },
  { id: "iron-eleni", gymId: "iron-lotus", name: "Ελένη Βασιλείου", rank: "Εκπαιδεύτρια Krav Maga, πιστοποίηση IKMF", years: 9, bio: "Τμήματα αυτοάμυνας γυναικών σε ασφαλές περιβάλλον." },
  { id: "spartan-thanos", gymId: "spartan", name: "Θάνος Ιωαννίδης", rank: "Μαύρη ζώνη Judo, 2ο dan", years: 11, bio: "Αυστηρός αλλά δίκαιος, λατρεμένος από τα παιδιά." },
  { id: "spartan-anna", gymId: "spartan", name: "Άννα Γεωργίου", rank: "Μαύρη ζώνη Karate, 2ο dan", years: 8, bio: "Εστιάζει στην αυτοπεποίθηση και τη συγκέντρωση." },
  { id: "west-stelios", gymId: "west-side", name: "Στέλιος Δημητρίου", rank: "Προπονητής πυγμαχίας, πρώην επαγγελματίας", years: 22, bio: "Old-school: σχοινάκι, σάκος, σκιά, ξανά." },
  { id: "west-christina", gymId: "west-side", name: "Χριστίνα Ζαχαρίου", rank: "Fitness kickboxing instructor", years: 6, bio: "Ενέργεια, μουσική, και κανένας δεν μένει πίσω." },
  { id: "shield-dimitris", gymId: "shield", name: "Δημήτρης Σταύρου", rank: "Expert Krav Maga, πρώην αστυνομικός εκπαιδευτής", years: 16, bio: "Ρεαλιστικά σενάρια, ήρεμη καθοδήγηση." },
  { id: "shield-katerina", gymId: "shield", name: "Κατερίνα Λαμπράκη", rank: "Εκπαιδεύτρια αυτοάμυνας γυναικών", years: 7, bio: "Γνώση, αυτοπεποίθηση, πρόληψη." },
  { id: "olympia-alex", gymId: "olympia", name: "Αλέξανδρος Νικολάου", rank: "Καφέ ζώνη BJJ", years: 7, bio: "Χαλαρό κλίμα, πολλή τεχνική, λίγο ego." },
  { id: "olympia-irini", gymId: "olympia", name: "Ειρήνη Πετρίδου", rank: "Μαύρη ζώνη Karate & Judo", years: 13, bio: "Ειδικότητα στα μικρά παιδιά (Little Ninjas)." },
  { id: "nomad-vasilis", gymId: "nomad", name: "Βασίλης Κωνσταντίνου", rank: "Επαγγελματίας MMA, 15–4 ρεκόρ", years: 10, bio: "Χτίζει μαχητές από το μηδέν, χωρίς βιασύνη." },
  { id: "nomad-pavlos", gymId: "nomad", name: "Παύλος Ραφαηλίδης", rank: "Μαύρη ζώνη BJJ, 1ο dan", years: 9, bio: "No-gi και πάλη για MMA." },
];

const A: AgeGroup[] = ["adult"];
const AT: AgeGroup[] = ["adult", "teen"];
const K: AgeGroup[] = ["kid"];
const KL: AgeGroup[] = ["kid", "little"];
const L: AgeGroup[] = ["little"];
const KT: AgeGroup[] = ["kid", "teen"];

// [id, gymId, programId, coachId, days, time, level, ages, priceMonth, spots]
type Row = [string, string, string, string, string, string, Level, AgeGroup[], number, number];
const ROWS: Row[] = [
  ["leon-mt-beg", "leon", "muay-thai", "leon-maria", "Δευ/Τετ", "19:00", "beginner", AT, 55, 6],
  ["leon-mt-adv", "leon", "muay-thai", "leon-maria", "Τρι/Πεμ", "20:30", "advanced", A, 60, 3],
  ["leon-box", "leon", "boxing", "leon-giorgos", "Δευ/Τετ/Παρ", "18:00", "all", AT, 50, 8],
  ["leon-kick-am", "leon", "kickfit", "leon-giorgos", "Τρι/Πεμ", "08:00", "all", AT, 45, 10],
  ["leon-mma", "leon", "mma", "leon-maria", "Σαβ", "12:00", "all", A, 40, 5],

  ["therm-bjj", "thermaikos", "bjj", "thermaikos-nikos", "Δευ/Τετ/Παρ", "19:30", "all", AT, 60, 7],
  ["therm-bjj-noon", "thermaikos", "bjj", "thermaikos-nikos", "Τρι/Πεμ", "13:00", "all", A, 50, 9],
  ["therm-bjj-kids", "thermaikos", "bjj-kids", "thermaikos-nikos", "Τρι/Πεμ", "17:00", "beginner", KT, 40, 4],
  ["therm-judo-kids", "thermaikos", "judo-kids", "thermaikos-kostas", "Δευ/Τετ", "17:30", "beginner", KL, 40, 6],
  ["therm-judo-sat", "thermaikos", "judo-kids", "thermaikos-kostas", "Σαβ", "10:30", "beginner", KL, 30, 8],

  ["iron-karate-kids", "iron-lotus", "karate-kids", "iron-sofia", "Δευ/Τετ", "17:00", "beginner", ["kid", "teen"], 45, 5],
  ["iron-ninjas", "iron-lotus", "little-ninjas", "iron-sofia", "Σαβ", "10:00", "beginner", L, 35, 6],
  ["iron-krav", "iron-lotus", "krav-maga", "iron-eleni", "Τρι/Πεμ", "19:30", "all", AT, 60, 8],
  ["iron-women", "iron-lotus", "women-sd", "iron-eleni", "Σαβ", "11:30", "beginner", AT, 40, 10],
  ["iron-kickfit", "iron-lotus", "kickfit", "iron-eleni", "Δευ/Τετ", "09:30", "all", A, 50, 7],

  ["spartan-judo", "spartan", "judo-kids", "spartan-thanos", "Τρι/Πεμ", "17:00", "beginner", KL, 30, 9],
  ["spartan-karate", "spartan", "karate-kids", "spartan-anna", "Δευ/Τετ", "18:00", "beginner", ["kid", "little", "teen"], 30, 8],
  ["spartan-box", "spartan", "boxing", "spartan-thanos", "Δευ/Τετ/Παρ", "20:00", "all", AT, 40, 6],
  ["spartan-private", "spartan", "private", "spartan-anna", "Κατόπιν ραντεβού", "—", "all", ["adult", "teen", "kid"], 30, 4],

  ["west-box", "west-side", "boxing", "west-stelios", "Δευ–Παρ", "19:00", "all", AT, 40, 12],
  ["west-box-am", "west-side", "boxing", "west-stelios", "Τρι/Πεμ", "07:30", "all", A, 35, 6],
  ["west-kickfit", "west-side", "kickfit", "west-christina", "Δευ/Τετ/Παρ", "10:00", "all", AT, 35, 10],
  ["west-mt", "west-side", "muay-thai", "west-christina", "Τρι/Πεμ", "20:00", "beginner", AT, 45, 7],

  ["shield-krav", "shield", "krav-maga", "shield-dimitris", "Δευ/Τετ", "20:00", "all", AT, 55, 9],
  ["shield-krav-sat", "shield", "krav-maga", "shield-dimitris", "Σαβ", "13:00", "beginner", AT, 40, 8],
  ["shield-women", "shield", "women-sd", "shield-katerina", "Τρι/Πεμ", "18:30", "beginner", AT, 45, 10],
  ["shield-private", "shield", "private", "shield-dimitris", "Κατόπιν ραντεβού", "—", "all", ["adult", "teen"], 40, 3],

  ["olympia-bjj", "olympia", "bjj", "olympia-alex", "Τρι/Πεμ", "20:00", "beginner", AT, 50, 8],
  ["olympia-bjj-kids", "olympia", "bjj-kids", "olympia-alex", "Δευ/Τετ", "17:30", "beginner", KT, 40, 7],
  ["olympia-karate", "olympia", "karate-kids", "olympia-irini", "Τρι/Πεμ", "17:00", "beginner", ["kid", "little", "teen"], 40, 6],
  ["olympia-ninjas", "olympia", "little-ninjas", "olympia-irini", "Σαβ", "11:00", "beginner", L, 35, 8],
  ["olympia-judo", "olympia", "judo-kids", "olympia-irini", "Παρ", "17:30", "beginner", K, 30, 6],
  ["olympia-kickfit", "olympia", "kickfit", "olympia-alex", "Δευ/Τετ", "19:00", "all", AT, 45, 10],

  ["nomad-mma-beg", "nomad", "mma", "nomad-vasilis", "Δευ/Τετ", "20:00", "beginner", A, 65, 6],
  ["nomad-mma-pro", "nomad", "mma", "nomad-vasilis", "Τρι/Πεμ/Παρ", "21:00", "advanced", A, 80, 2],
  ["nomad-mt", "nomad", "muay-thai", "nomad-vasilis", "Τρι/Πεμ", "19:00", "all", AT, 60, 5],
  ["nomad-nogi", "nomad", "bjj", "nomad-pavlos", "Δευ/Τετ", "18:30", "all", AT, 60, 6],
  ["nomad-box", "nomad", "boxing", "nomad-pavlos", "Σαβ", "11:00", "all", AT, 35, 8],
];

export const CLASSES: GymClass[] = ROWS.map(([id, gymId, programId, coachId, days, time, level, ages, priceMonth, spots]) => ({
  id, gymId, programId, coachId, days: days.split("/"), time, durationMin: 60, level, ages, priceMonth, spots,
}));

export const LEVEL_EL: Record<Level, string> = {
  beginner: "Αρχάριοι",
  all: "Όλα τα επίπεδα",
  advanced: "Προχωρημένοι",
};

export function formatDays(days: string[]): string {
  return days.join("/");
}
