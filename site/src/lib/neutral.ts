/**
 * Vacancies must not mention gender, age or nationality. This finds common
 * wordings in all five languages; the content schema fails the build on a hit.
 * It is a safety net, not a replacement for reading the advert.
 */
const word = (pattern: string) => new RegExp(`(?<!\\p{L})(?:${pattern})(?!\\p{L})`, 'iu');

const AGE = '(?:1[4-9]|[2-7]\\d)';

const RULES: Record<'gender' | 'age' | 'nationality', RegExp[]> = {
  gender: [
    word('mężczyzn\\p{L}*|kobiet\\p{L}*|pan(?:ów|owie|ie|ią)|płeć|płci'),
    word('мужчин\\p{L}*|женщин\\p{L}*|мужск\\p{L}*|женск\\p{L}*|парн(?:и|ей)|девуш\\p{L}*|пол[ау]?'),
    word("erkak\\p{L}*|ayol\\p{L}*|yigit\\p{L}*|qiz(?:lar\\p{L}*)?|jins\\p{L}*"),
    word('männer\\p{L}*|mann|frau(?:en)?|männlich\\p{L}*|weiblich\\p{L}*|geschlecht\\p{L}*'),
    word('m[ae]n|wom[ae]n|males?|females?|gender|sex'),
  ],
  age: [
    word(`wiek(?:u|iem)?|młod\\p{L}*|(?:do|od|poniżej|powyżej)\\s+${AGE}\\s+(?:lat|roku)`),
    word(`возраст\\p{L}*|молод\\p{L}*|(?:до|от|старше|младше)\\s+${AGE}\\s+(?:лет|года?)`),
    word('yosh\\p{L}*'),
    word(`alter|altersgr\\p{L}*|jung\\p{L}*|(?:bis|ab|unter|über)\\s+${AGE}\\s+jahren?`),
    word(`age[ds]?|young\\p{L}*|years?\\s+old|(?:under|over)\\s+${AGE}`),
    new RegExp(`(?<!\\d)${AGE}\\s*[-–—]\\s*${AGE}\\s*(?:lat|лет|года?|jahre|years?)(?!\\p{L})`, 'iu'),
  ],
  nationality: [
    word('narodowoś\\p{L}*|obywatel\\p{L}*|pola(?:k|cy|ków|kom)|ukrai\\p{L}*|uzbek\\p{L}*|białorusin\\p{L}*'),
    word('национальн\\p{L}*|гражда\\p{L}*|поляк\\p{L}*|украин(?:ец|ц\\p{L}*|к\\p{L}*)|узбек(?!ск)\\p{L}*|белорус(?!ск)\\p{L}*|славян\\p{L}*'),
    word("millat\\p{L}*|fuqaro\\p{L}*|(?:o['‘’ʻʼ`]zbek|polyak|ukrain|rus)(?:lar\\p{L}*|istonlik\\p{L}*)"),
    word('nationalität\\p{L}*|staatsangehörig\\p{L}*|staatsbürger\\p{L}*|polen|ukrainer\\p{L}*|usbeken?'),
    word('nationalit\\p{L}*|citizen\\p{L}*|poles|ukrainians?|uzbeks|(?:polish|ukrainian|uzbek|eu)\\s+(?:workers?|nationals?|people)'),
  ],
};

export interface Finding {
  kind: keyof typeof RULES;
  text: string;
}

export function findDiscriminatoryWording(text: string): Finding[] {
  const found: Finding[] = [];
  for (const [kind, patterns] of Object.entries(RULES) as [Finding['kind'], RegExp[]][]) {
    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match) found.push({ kind, text: match[0] });
    }
  }
  return found;
}
