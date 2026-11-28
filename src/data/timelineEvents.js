// Timeline events for "The Wider History" page.
//
// A deliberately sparse, editorial chronology (1832–1945). The gaps in the
// record are intentional — they are part of the archive's narrative and are
// never filled with invented events.
//
// Field conventions:
// - `year` is the numeric sort key (used for ordering and gap detection).
// - `endYear` marks a date range (e.g. 1914–1918).
// - `contentColour`: 'pink' for Royal Female School of Art history and
//   institutional developments; 'dark' for the wider social, political and
//   cultural history.
// - `image`: resolved via the `img()` helper, which prefixes the deployment base path.
// - `solidCircle`: when true, the node shows an empty solid-colour circle
//   (an intentional archival gap) instead of an image.
// - `verificationStatus`: 'verified' | 'needs-review'. Uncertain claims are
//   marked needs-review rather than treated as fact.

const img = (name) => `${import.meta.env.BASE_URL}images/${name}`

export const CATEGORIES = {
  social: { label: "Social & Women's Rights", shape: 'circle' },
  school: { label: 'School History', shape: 'square' },
  art: { label: 'Art & Cultural History', shape: 'diamond' },
}

export const VERIFICATION = {
  verified: 'Verified',
  'needs-review': 'Needs review',
  incomplete: 'Incomplete',
}

const RFSA = {
  title: 'The history of the Royal Female School of Art',
  institution: 'RFSA Foundation',
  url: 'https://www.rfsafoundation.org/history.html',
}

export const timelineEvents = [
  {
    id: '1832-great-reform-act',
    image: img('1.png'),
    year: 1832,
    title: 'The Great Reform Act',
    category: 'social',
    contentColour: 'dark',
    description:
      'The Great Reform Act formally excluded women from parliamentary elections by defining voters as “male persons”.',
    relatedArtistIds: [],
    sources: [
      {
        title: 'The Reform Act 1832',
        institution: 'UK Parliament',
        url: 'https://www.parliament.uk/about/living-heritage/evolutionofparliament/houseofcommons/reformacts/overview/reformact1832/',
      },
    ],
    verificationStatus: 'verified',
    verificationNote: '',
  },
  {
    id: '1842-foundation',
    image: img('2.png'),
    year: 1842,
    title: 'Foundation of the Female School of Art',
    category: 'school',
    contentColour: 'pink',
    description:
      'The Female School of Art was founded to help middle-class women gain respectable, paid employment. Classes were held separately from the Male School beneath Somerset House.',
    relatedArtistIds: [],
    sources: [RFSA],
    verificationStatus: 'verified',
    verificationNote: '',
  },
  {
    id: '1849-shirley-gower-street',
    image: img('3.png'),
    year: 1849,
    endYear: 1852,
    title: 'Shirley and the School’s Move to Gower Street',
    category: 'school',
    contentColour: 'pink',
    description:
      'Charlotte Brontë published Shirley, addressing women’s limited employment and economic independence. The school’s move to Gower Street helped it establish an independent identity and expand its curriculum beyond basic ornament into fine arts.',
    relatedArtistIds: [],
    sources: [RFSA],
    verificationStatus: 'needs-review',
    verificationNote:
      'The claim that approximately 700 women trained at Gower Street remains subject to verification.',
  },
  {
    id: '1882-married-womens-property-act',
    solidCircle: true,
    year: 1882,
    title: 'Married Women’s Property Act',
    category: 'social',
    contentColour: 'dark',
    description:
      'The Act extended married women’s property rights, allowing them to acquire, hold and control property independently.',
    relatedArtistIds: [],
    sources: [
      {
        title: 'Married women and property',
        institution: 'UK Parliament',
        url: 'https://www.parliament.uk/about/living-heritage/transformingsociety/private-lives/relationships/overview/propertychildren/',
      },
    ],
    verificationStatus: 'verified',
    verificationNote: '',
  },
  {
    id: '1885-royal-title',
    year: 1885,
    title: 'The Royal Title',
    category: 'school',
    contentColour: 'pink',
    description:
      'After decades of royal patronage and academic achievements, the institution was formally granted the title Royal Female School of Art in 1885.',
    relatedArtistIds: [],
    sources: [RFSA],
    verificationStatus: 'verified',
    verificationNote: '',
  },
  {
    id: '1909-closure',
    image: img('6.png'),
    year: 1909,
    title: 'Closure of the Royal Female School of Art',
    category: 'school',
    contentColour: 'pink',
    description:
      'The school closed due to unsustainable operations. Its administration was subsequently transferred and its institutional legacy continued through a later merger.',
    relatedArtistIds: [
      'elizabeth-southerden-thompson-butler',
      'ida-marion-kirkpatrick',
      'winifred-lucy-fison',
      'catherine-martha-wood',
      'gertrude-annie-lauder-ashton',
    ],
    sources: [RFSA],
    verificationStatus: 'needs-review',
    verificationNote: 'The details of the school’s later merger are not yet confirmed.',
  },
  {
    id: '1914-1918-first-world-war',
    solidCircle: true,
    year: 1914,
    endYear: 1918,
    title: 'The First World War',
    category: 'social',
    contentColour: 'dark',
    description:
      'During the war, women entered factories, transport, agriculture and other industries. In Britain, an estimated two million women replaced men in traditionally male jobs.',
    relatedArtistIds: [],
    sources: [
      {
        title: 'Suffrage in wartime',
        institution: 'UK Parliament',
        url: 'https://www.parliament.uk/about/living-heritage/transformingsociety/electionsvoting/womenvote/overview/suffragetteswartime/',
      },
    ],
    verificationStatus: 'verified',
    verificationNote: '',
  },
  {
    id: '1918-representation-of-the-people-act',
    image: img('8.png'),
    year: 1918,
    title: 'Representation of the People Act',
    category: 'social',
    contentColour: 'dark',
    description:
      'Some British women gained the right to vote for the first time in parliamentary elections, although voting rights remained restricted.',
    relatedArtistIds: [],
    sources: [
      {
        title: 'Women and the vote: key dates',
        institution: 'UK Parliament',
        url: 'https://www.parliament.uk/about/living-heritage/transformingsociety/electionsvoting/womenvote/keydates/',
      },
    ],
    verificationStatus: 'verified',
    verificationNote: '',
  },
  {
    id: '1922-annie-swynnerton',
    solidCircle: true,
    year: 1922,
    title: 'Annie Swynnerton’s Royal Academy Milestone',
    category: 'art',
    contentColour: 'dark',
    description:
      'Annie Swynnerton became the first woman elected as an Associate of the Royal Academy of Arts since its foundation in 1768.',
    relatedArtistIds: [],
    sources: [],
    verificationStatus: 'verified',
    verificationNote: '',
  },
  {
    id: '1928-equal-franchise-act',
    image: img('10.png'),
    year: 1928,
    title: 'Equal Franchise Act',
    category: 'social',
    contentColour: 'dark',
    description:
      'The Equal Franchise Act gave women aged 21 and over the vote on the same terms as men.',
    relatedArtistIds: [],
    sources: [
      {
        title: 'The 1928 Equal Franchise Act',
        institution: 'House of Commons Library',
        url: 'https://commonslibrary.parliament.uk/research-briefings/cbp-8361/',
      },
    ],
    verificationStatus: 'verified',
    verificationNote: '',
  },
  {
    id: '1939-1945-second-world-war',
    image: img('11.png'),
    year: 1939,
    endYear: 1945,
    title: 'The Second World War',
    category: 'social',
    contentColour: 'dark',
    description:
      'Women took on expanded roles in factories, engineering, agriculture, transport and the armed forces during the war.',
    relatedArtistIds: [],
    sources: [
      {
        title: 'Women and the Second World War',
        institution: 'The National Archives',
        url: 'https://www.nationalarchives.gov.uk/explore-the-collection/explore-by-time-period/second-world-war/women-and-the-second-world-war/',
      },
    ],
    verificationStatus: 'verified',
    verificationNote: '',
  },
]

// A "gap" is inserted between two consecutive events when they are separated by
// more than GAP_THRESHOLD years. Gaps are never filled with invented events.
export const GAP_THRESHOLD = 20

// Returns events sorted by year (stable within the same year) with archival
// gaps inserted between them. Each result is { type: 'event', ...event } or
// { type: 'gap', fromYear, toYear }.
export function orderedTimelineEvents(events = timelineEvents) {
  const sorted = events
    .map((e, i) => ({ ...e, __i: i }))
    .sort((a, b) => a.year - b.year || a.__i - b.__i)

  const out = []
  sorted.forEach((ev, i) => {
    if (i > 0) {
      const prev = sorted[i - 1]
      const prevEnd = prev.endYear || prev.year
      if (ev.year - prevEnd >= GAP_THRESHOLD) {
        out.push({ type: 'gap', fromYear: prevEnd, toYear: ev.year })
      }
    }
    const { __i, ...rest } = ev
    out.push({ type: 'event', ...rest })
  })
  return out
}

// Display label for an event's date: "1874", "1914–1918", or a custom label.
export function yearLabel(ev) {
  if (ev.dateLabel) return ev.dateLabel
  if (ev.endYear) return `${ev.year}–${ev.endYear}`
  return String(ev.year)
}
