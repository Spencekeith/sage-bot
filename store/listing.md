# Chrome Web Store listing

Everything to paste into the Developer Dashboard for Sage. Images are in this
folder.

## Store listing tab

**Name** (comes from the manifest): Sage: wisdoms in every new tab

**Summary** (comes from the manifest, max 132 characters):
Short wisdoms from around the world in every new tab, in the original script, transliterated and translated.

**Description:**

```
Every new tab brings a short wisdom from somewhere in the world: a proverb, saying or idiom, shown in its original script, then transliterated so you can say it aloud, then translated into English.

七転び八起き
nana korobi ya oki
Fall down seven times, get up eight.

Over 100 sayings from 15 cultures: Arabic, Chinese, Finnish, German, Greek, Hebrew, Hindi, Japanese, Korean, Persian, Russian, Spanish, Swahili, Turkish and Yoruba. Each one is a saying people actually use, not an "ancient proverb" invented in English.

• About this saying: what it really means, the closest English equivalent, and a note on where it comes from.
• Pick a culture to see only its sayings. Your choice syncs to your other computers.
• No repeats until you've seen them all.
• Calm, readable design in light and dark mode, following your system setting.
• Works offline for Latin, Cyrillic and Greek scripts.

Private by design: Sage has no account, no ads, no tracking and no analytics. It collects no data. The only thing it saves is your culture choice, in Chrome's own sync storage.

Keyboard: click the page, then press Space or → for another saying, I for more about it, Esc to close.
```

**Category:** Lifestyle (or Productivity)

**Language:** English

**Store icon:** 128×128. Use `extension/public/icons/icon-128.png`.

**Screenshots** (1280×800, upload in this order):
1. `screenshot-1-japanese.png`
2. `screenshot-2-russian-about.png`
3. `screenshot-3-arabic-dark.png`
4. `screenshot-4-hindi.png`
5. `screenshot-5-greek-dark.png`

**Small promo tile** (440×280): `promo-small-440x280.png`

**Marquee promo tile** (1400×560, optional): `promo-marquee-1400x560.png`

**Homepage URL / Support URL:** optional. Your Vercel site URL or the GitHub repo both work.

## Privacy tab

**Single purpose:**

```
Replaces the new-tab page with a short proverb from a world culture, shown in its original script with a transliteration and an English translation.
```

**Permission justification, `storage`:**

```
Saves the user's chosen culture filter so it stays the same across new tabs and syncs to their other computers. Nothing else is stored.
```

**Are you using remote code?** No.

(Sage loads font files and font stylesheets from Google Fonts for some
scripts. Those aren't remote code; all JavaScript ships in the package.)

**Data usage:** tick none of the data types. Then tick all three
certifications (no selling data, no unrelated use, no creditworthiness use).

**Privacy policy URL:** not required, since Sage collects no user data.

## Distribution tab

**Visibility:** Public (or Unlisted for a soft launch: only people with the
link can install it).

**Regions:** all regions.

## Package

```
npm run build:ext && cd dist-extension && zip -r ../sage-extension.zip . && cd ..
```

Upload `sage-extension.zip`. For each update, bump `version` in
`package.json` first; the store rejects a version it has already seen.
