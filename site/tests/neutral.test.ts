import assert from 'node:assert/strict';
import { test } from 'node:test';
import { findDiscriminatoryWording } from '../src/lib/neutral.ts';

const kinds = (text: string) => findDiscriminatoryWording(text).map((f) => f.kind);

const bad: [string, string][] = [
  ['gender', 'Praca dla mężczyzn'],
  ['gender', 'Требуются мужчины'],
  ['gender', 'Faqat erkaklar uchun'],
  ['gender', 'Wir suchen Männer für die Baustelle'],
  ['gender', 'Strong men wanted'],
  ['age', 'Osoby do 35 lat'],
  ['age', 'Praca, 25-45 lat'],
  ['age', 'Возраст от 20'],
  ['age', 'до 40 лет'],
  ['age', '35 yoshgacha'],
  ['age', 'bis 45 Jahre'],
  ['age', 'Young team players, under 35'],
  ['nationality', 'Tylko obywatele UE'],
  ['nationality', 'Только граждане Украины'],
  ['nationality', "O'zbeklar uchun"],
  ['nationality', 'Oʻzbekistonliklar uchun'],
  ['nationality', 'Deutsche Staatsangehörigkeit'],
  ['nationality', 'Polish workers only'],
];
for (const [kind, text] of bad) {
  test(`flags ${kind}: ${text}`, () => assert.ok(kinds(text).includes(kind as never), kinds(text).join()));
}

const fine = [
  'Minimum 2 lata doświadczenia w malowaniu, 5 lat mile widziane',
  'Опыт от 2 лет, бригадир говорит по-польски и по-русски',
  "Kamida 2 yil tajriba, brigadir o'zbek tilida gaplashadi",
  'Maler- und Tapezierarbeiten (m/w/d), 3 Jahre Erfahrung',
  'Team leader speaks Polish. Manage your own section; page 2 of the plan',
  'Опыт работы, полный день, покраска полов',
  'Prawo do pracy w Niemczech, umowa o pracę',
];
for (const text of fine) {
  test(`allows: ${text}`, () => assert.deepEqual(findDiscriminatoryWording(text), []));
}
