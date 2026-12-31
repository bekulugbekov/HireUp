# Baubrig: Polsha–Germaniya qurilish ishlari sayti

Statik sayt (Astro + Tailwind), besh tilda: `pl`, `ru`, `uz`, `de`, `en`. HireUp ilovasidan mustaqil.

```bash
cd site
npm install      # Node 22.23.4+ yoki 24
npm run dev      # http://localhost:4321
npm test         # jins/yosh/millat tekshiruvi testlari
npm run build    # tiplar tekshiruvi + yig'ish
```

## Nima qayerda

| Nima | Fayl |
|---|---|
| Nom, telefon, email, rekvizitlar, KRAZ | `src/config.ts` |
| Vakansiyalar | `src/content/jobs/*.json` |
| Matnlar | `src/i18n/<til>.ts` |
| Taqiqlangan iboralar | `src/lib/neutral.ts` |

## Vakansiya qo'shish

`src/content/jobs/` dagi namunani nusxalab, yangi nom bering (nom sahifa manziliga aylanadi).

- `sample` maydonini olib tashlang, aks holda e'lon "namuna" deb chiqadi.
- Beshala tildagi matn ham majburiy.
- `validThrough` sanasidan keyin e'lon keyingi yig'ishda saytdan tushadi. Ish yopilsa `"published": false` qiling.
- Sarlavhada odamni emas, ishni yozing: "Prace malarskie", nemischada `(m/w/d)` bilan.
- Jins, yosh va millat yozilmaydi. Ortiqcha maydon yoki taqiqlangan ibora bo'lsa, yig'ish xato bilan to'xtaydi. Tekshiruv hamma iborani bilmaydi, e'lonni baribir o'qib chiqing.

## Netlify'ga chiqarish

1. HireUp saytidan **alohida** yangi sayt oching, base directory: `site`.
2. Forms bo'limida form detection'ni yoqing va email xabarnomasini qo'shing. Formalar: `employer`, `worker`, `crew`, `contact`.
3. Har bir formani sinab ko'ring: ular faqat Netlify'da ishlaydi, lokal serverda emas.

## Ommaga ochishdan oldin

- [ ] `src/config.ts` to'ldirilgan
- [ ] Haqiqiy vakansiyalar qo'shilgan
- [ ] Maxfiylik siyosati, rekvizitlar (Impressum) va KRAZ yurist tomonidan ko'rilgan
- [ ] Tarjimalarni shu tilda so'zlashuvchi odam o'qigan
- [ ] `draft: false`: banner va namunalar yo'qoladi, qidiruv tizimlariga ochiladi
