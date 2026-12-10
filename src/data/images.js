/**
 * Every image URL used on the site lives in this file.
 * Swap a base URL here and it updates everywhere.
 * All photography: Unsplash (https://unsplash.com/license).
 */

const U = (id) => `https://images.unsplash.com/photo-${id}`

export const IMAGES = {
  // ── Bridal gowns ─────────────────────────────────────────────
  gownLaceBack: U('1585241920473-b472eb9ffbae'),
  gownMannequin: U('1594552072238-b8a33785b261'),
  gownHanger: U('1519657337289-077653f724ed'),
  gownMermaid: U('1546193430-c2d207739ed7'),
  gownSheer: U('1583391733956-3750e0ff4e8b'),
  gownBouquet: U('1525258946800-98cfd641d0de'),

  // ── Eastern bridal (lehenga & saree) ─────────────────────────
  lehengaRani: U('1610173827043-9db50e0d8ef9'),
  lehengaGulnaar: U('1610173826608-bd1f53a52db1'),
  sareeKanjeevaram: U('1617627143750-d86bc21e42bb'),
  sareeNoor: U('1610030469983-98e550d6193c'),

  // ── Reception & occasion ─────────────────────────────────────
  eveningAubergine: U('1566174053879-31528523f8ae'),
  eveningScarlet: U('1595777457583-95e059d581b8'),
  eveningJade: U('1609357605129-26f69add5d6e'),
  eveningBlush: U('1581044777550-4cfa60707c03'),

  // ── Jewellery ────────────────────────────────────────────────
  ringRoseSapphire: U('1603561591411-07134e71a2a9'),
  ringHalo: U('1605100804763-247f67b3557e'),
  ringBands: U('1606800052052-a08af7148866'),
  ringRoses: U('1515934751635-c81c6bc9a2d8'),
  necklacePearl: U('1515562141207-7a88fb7ce338'),
  necklaceCrescent: U('1599643478518-a784e5dc4c8f'),
  necklaceHeart: U('1588444837495-c6cfeb53f32d'),
  earringSapphire: U('1535632066927-ab7c9ab60908'),
  earringKnot: U('1617038260897-41a1f14a8ca0'),
  earringBlue: U('1630019852942-f89202989a59'),
  braceletDiamond: U('1573408301185-9146fe634ad0'),
  braceletChain: U('1602173574767-37ac01994b2a'),
  braceletGold: U('1611591437281-460bfbe1220a'),

  // ── Editorial & atmosphere ───────────────────────────────────
  veilKissBW: U('1460978812857-470ed1c77af0'),
  veilBeach: U('1537633552985-df8429e8048b'),
  veilField: U('1546032996-6dfacbacbf3f'),
  veilSunset: U('1606490194859-07c18c9f0968'),
  mehndiHands: U('1597157639073-69284dc0fdaf'),
  bridalSuite: U('1513278974582-3e1b4a4fa21e'),
  ivoryPortrait: U('1571513722275-4b41940f54b8'),
  bouquetArch: U('1529636798458-92182e662485'),
  earringPortrait: U('1600721391776-b5cd0e0048f9'),
  handsRings: U('1533091090875-1ff4acc497dd'),
  ringHand: U('1545232979-8bf68ee9b1af'),
  coupleChapel: U('1595407753234-0882f1e77954'),
}

/** Build a sized Unsplash URL. */
export function img(base, w = 1200, opts = {}) {
  const { h, q = 78 } = opts
  const p = new URLSearchParams({ auto: 'format', fit: 'crop', w: String(w), q: String(q) })
  if (h) p.set('h', String(h))
  return `${base}?${p.toString()}`
}

/** Responsive srcset for a given base URL. */
export function srcSet(base, widths = [480, 800, 1200, 1800], opts = {}) {
  return widths.map((w) => `${img(base, w, opts)} ${w}w`).join(', ')
}
