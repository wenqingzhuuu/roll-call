// Artist records for the ROLL CALL archive.
// This file is the single source of truth for artist content.
//
// Homepage layout fields (topOffset, image, aspect, artwork, notes) are kept so
// the horizontal archive keeps working unchanged. Profile content (introduction,
// biography, education, rfsaConnection, artisticPractice, achievements,
// selectedWorks, historicalFootprint, sources) is added below.
//
// Content accuracy: profiles are based on the cited sources in each `sources`
// array. Uncertain facts are marked `partial` or noted in the text; nothing is
// invented. Where no reliable record was found, fields are left empty.

export const project = {
  title: ['ROLL', 'CALL'],
  subtitle: ['Hidden Histories:', 'The Royal Female', 'School of Art'],
}

const img = (name) => `${import.meta.env.BASE_URL}images/${name}`

export const artists = [
  {
    id: 'elizabeth-southerden-thompson-butler',
    name: 'Elizabeth Southerden Thompson Butler',
    birthYear: 1846,
    deathYear: 1933,
    dates: '1846–1933',
    portrait: '',
    introduction:
      'A pioneering painter of military subjects who became one of the most celebrated artists of her generation. Her painting The Roll Call, shown at the Royal Academy in 1874, made her famous and helped change how the British public saw the ordinary soldier.',
    biography:
      "Elizabeth Southerden Thompson was born in Lausanne, Switzerland, on 3 November 1846 and spent part of her childhood in Italy. She trained at the Female School of Art in London and later in Florence. In 1872, after watching army manoeuvres at Southampton, she turned to military subjects — an unusual choice for a woman of her time. Her painting The Roll Call was exhibited at the Royal Academy in 1874 and caused a sensation, drawing such crowds that a policeman had to protect it. The picture was acquired by Queen Victoria and remains in the Royal Collection. In 1877 she married Major William Butler, later a general, taking the name by which she is best known. She died on 2 October 1933 at Gormanston Castle in County Meath, Ireland.",
    education: [
      { institution: 'The Royal Female School of Art, London', detail: 'Attended in 1862 (project record)', status: 'recorded' },
    ],
    rfsaConnection: {
      status: 'partial',
      text: 'The project records note that Butler attended the Royal Female School of Art in 1862. Biographical sources describe her training at the Female School of Art in London, followed by further study in Florence; the exact dates of her time at the school remain to be confirmed.',
    },
    artisticPractice:
      "Butler worked in oil and is known above all for large canvases of military subjects. Her paintings concentrate on the endurance and humanity of ordinary soldiers — the tired, the wounded and the bereaved — rather than on heroic commanders. She was influenced by the French military painters Jean-Louis-Ernest Meissonier and Édouard Détaille, and her sombre, naturalistic manner suited her serious subjects.",
    achievements: [
      'The Roll Call exhibited at the Royal Academy, 1874',
      'The Roll Call acquired by Queen Victoria (Royal Collection, RCIN 405915)',
      'Narrowly missed election to the Royal Academy, 1879',
    ],
    selectedWorks: ['the-roll-call'],
    historicalFootprint:
      "Butler is one of the best documented of the school's women. Her works survive in the Royal Collection and other major collections, and her life is recorded in national biographical dictionaries. Her success in military painting — a genre then dominated by men — makes her a significant figure in the history of women in art. The precise details of her early training remain to be confirmed.",
    sources: [
      { title: 'The Roll Call', institution: 'Royal Collection Trust', url: 'https://www.rct.uk/collection/405915/the-roll-call' },
      { title: 'Elizabeth Butler', institution: 'Royal Academy of Arts', url: 'https://www.royalacademy.org.uk/art-artists/name/elizabeth-butler' },
      { title: 'Butler (Thompson), Elizabeth', institution: 'Dictionary of Irish Biography', url: 'https://www.dib.ie/index.php/biography/butler-thompson-elizabeth-a1246' },
      { title: 'Elizabeth, Lady Butler', institution: 'The British Museum', url: 'https://www.britishmuseum.org/collection/term/BIOG21540' },
    ],
    // homepage
    topOffset: '8vh',
    artwork: { title: 'The Roll Call', year: '1874', medium: 'Oil on Canvas' },
    notes: ['Attended RFSA in 1862.'],
    image: img('03.png'),
    aspect: 'landscape',
  },
  {
    id: 'ida-marion-kirkpatrick',
    name: 'Ida Marion Kirkpatrick',
    birthYear: 1866,
    deathYear: 1950,
    dates: '1866–1950',
    portrait: '',
    introduction:
      'A British painter and watercolourist from Jersey who trained in London and Paris and exhibited widely around the turn of the twentieth century.',
    biography:
      "Ida Marion Kirkpatrick was born in 1866 in St Helier, Jersey, and died in 1950 in Harrow, Middlesex. She trained at the Royal Female School of Art in London and at the Académie Julian in Paris. She exhibited in London from 1888 into the late 1920s, showing at the Royal Academy and with several leading exhibiting societies. In 1912 she held a solo exhibition of watercolours at the Goupil Gallery in London. Her sister, Ethel Kirkpatrick, was also a painter.",
    education: [
      { institution: 'The Royal Female School of Art (Queen Square), London', detail: 'Attended in 1887 on a scholarship (project record)', status: 'recorded' },
      { institution: 'Académie Julian, Paris', detail: '', status: 'recorded' },
    ],
    rfsaConnection: {
      status: 'recorded',
      text: "Studied at the Royal Female School of Art (Queen Square) in London and later at the Académie Julian in Paris. The project's records note that she attended the school in 1887 on a scholarship.",
    },
    artisticPractice:
      "Kirkpatrick worked mainly in watercolour. Her surviving works include coastal and landscape scenes and figure subjects, often signed 'I Kirkpatrick'. Her painting Portrait of a Milkmaid (1894) is one of her documented watercolours.",
    achievements: [
      'Exhibited at the Royal Academy and major London societies, 1888–1920s',
      'Solo exhibition at the Goupil Gallery, London, 1912',
      "Exhibited with the Society of Women Artists and the Women's International Art Club",
    ],
    selectedWorks: ['portrait-of-a-milkmaid'],
    historicalFootprint:
      'Kirkpatrick is documented through exhibition records and the AHRnet database of British artists. Some auction records mistakenly give her dates as 1860–1930; the authoritative record gives 1866–1950. Her sister Ethel was also a painter, and both are recorded through their exhibiting careers.',
    sources: [
      { title: 'Kirkpatrick, Ida Marion', institution: 'Art History Research (AHRnet)', url: 'https://www.arthistoryresearch.net/database/index1.php?designerRef=9180584' },
      { title: 'Portrait of a Milkmaid, 1894 (auction record)', institution: 'Cheffins', url: 'https://fineart.cheffins.co.uk/auction/lot/lot-596---ida-marion-kirkpatrick-channel-islands-1866-1950/' },
    ],
    // homepage
    topOffset: '18vh',
    artwork: { title: 'Portrait of a Milkmaid', year: '1894', medium: 'Watercolour on Paper' },
    notes: ['Attended RFSA in 1887 on scholarship.'],
    image: img('01.png'),
    aspect: 'portrait',
  },
  {
    id: 'winifred-lucy-fison',
    name: 'Winifred Lucy Fison',
    birthYear: 1883,
    deathYear: 1964,
    dates: '1883–1964',
    portrait: '',
    introduction:
      'A painter and poster designer who trained at the Royal Female School of Art and worked in London in the early twentieth century.',
    biography:
      'Winifred Lucy Fison was born in 1883 in Willesden, London, and died in 1964 in Wendover, Buckinghamshire. The daughter of a draper, she trained at the Royal Female School of Art. The 1911 census records her as a teacher of drawing and painting. She worked in London as a painter and poster designer.',
    education: [
      { institution: 'The Royal Female School of Art, London', detail: '', status: 'recorded' },
    ],
    rfsaConnection: {
      status: 'recorded',
      text: 'Attended the Royal Female School of Art in London. She was awarded a National Art Competition Medal in 1910.',
    },
    artisticPractice:
      'Fison worked as both a painter and a poster designer. Her recorded output combines fine art with commercial design, and she exhibited her painting with the Society of Women Artists.',
    achievements: [
      'Awarded a National Art Competition Medal, 1910',
      'Exhibited at the Society of Women Artists, 1907 and 1910',
      "Two of her posters shown in the British Arts & Crafts section of the International Exhibition, Ghent, 1913",
    ],
    selectedWorks: [],
    historicalFootprint:
      'Fison is recorded through the AHRnet database and biographical directories, with her London addresses documented for the years around 1907–1913. Much of her later career and any surviving works remain to be traced.',
    sources: [
      { title: 'Fison, Winifred Lucy', institution: 'Art History Research (AHRnet)', url: 'https://www.arthistoryresearch.net/database/index1.php?designerRef=9189176' },
      { title: 'Fison, Winifred Lucy 1883–1964', institution: 'Artbiogs', url: 'https://www.artbiogs.co.uk/1/artists/fison-winifred-lucy' },
    ],
    // homepage
    topOffset: '4vh',
    artwork: null,
    notes: [],
    image: null,
    aspect: null,
  },
  {
    id: 'catherine-martha-wood',
    name: 'Catherine Martha Wood',
    birthYear: 1857,
    deathYear: 1950,
    dates: '1857–1950',
    portrait: '',
    introduction: 'A painter of still lifes and travel views who studied at the Royal Female School of Art.',
    biography:
      'Catherine Martha Wood was born in Islington, London — sources give 1856 or 1857 — and died in 1950 in Farnham, Surrey. She trained at the Royal Female School of Art. In 1891 she married the painter Richard Henry Wright. She worked in oil, painting still lifes of flowers and fruit alongside views recorded on her travels in Egypt, Italy, Greece and Switzerland.',
    education: [
      { institution: 'The Royal Female School of Art, London', detail: 'Dates uncertain (1874–1882 or 1879–1881)', status: 'partial' },
    ],
    rfsaConnection: {
      status: 'partial',
      text: 'Attended the Royal Female School of Art. The project records give 1874–1882, while the AHRnet database gives 1879–1881; the exact period remains to be confirmed.',
    },
    artisticPractice:
      'Wood painted in oil on canvas and board. She is known for still lifes of flowers — including her painting Pelargoniums — and for landscapes and views painted during her travels in Egypt, Italy, Greece and Switzerland.',
    achievements: [
      'National Art Competition Medal Winner',
      'National Gold Medal Winner in Painting',
    ],
    selectedWorks: ['pelargoniums'],
    historicalFootprint:
      "Wood's works survive in private collections and appear at auction. She is recorded in the Oxford Art Online dictionary and through census and genealogical records. Her medals are recorded in the project's research notes but remain to be independently confirmed.",
    sources: [
      { title: 'Catherine M. Wood — Biography', institution: 'MutualArt', url: 'https://www.mutualart.com/Artist/Catherine-M--Wood/A9A1EF7AFA797DC9/Biography' },
      { title: 'Category: Catherine M. Wood', institution: 'Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/Category:Catherine_M._Wood' },
    ],
    // homepage
    topOffset: '12vh',
    artwork: { title: 'Pelargoniums', year: 'Unknown', medium: 'Oil on canvas' },
    notes: ['Attended RFSA from 1874–1882.'],
    image: img('06.png'),
    aspect: 'landscape',
  },
  {
    id: 'madeline-bach',
    name: 'Madeline Bach',
    birthYear: 1878,
    deathYear: 1961,
    dates: '1878–1961',
    portrait: '',
    introduction: '',
    biography: '',
    education: [],
    rfsaConnection: { status: 'unknown', text: '' },
    artisticPractice: '',
    achievements: [],
    selectedWorks: [],
    historicalFootprint: '',
    sources: [],
    // homepage
    topOffset: '6vh',
    artwork: null,
    notes: [],
    image: null,
    aspect: null,
  },
  {
    id: 'gertrude-annie-lauder-ashton',
    name: 'Gertrude Annie Lauder (Ashton)',
    birthYear: 1855,
    deathYear: 1918,
    dates: '1855–1918',
    portrait: '',
    introduction:
      'An English-born watercolour painter who trained at the Royal Female School of Art and built her career in Scotland.',
    biography:
      "Gertrude Annie Lauder, née Ashton, was born in 1855 in Camden Town, London, the daughter of a stockbroker. She studied at the Royal Female School of Art, where she won prizes for flower studies in 1880. She moved to Scotland after 1891 and joined the Glasgow Society of Lady Artists. In 1903 she married the Scottish watercolourist Charles James Lauder. She died on 8 August 1918 at her home in Thorntonhall, near Glasgow.",
    education: [
      { institution: 'The Royal Female School of Art (Queen Square), London', detail: 'Won prizes for flower studies in 1880', status: 'recorded' },
    ],
    rfsaConnection: {
      status: 'recorded',
      text: 'Studied at the Royal Female School of Art (Queen Square) in London. In 1880 she won the second prize for flower studies, and the 1881 census records her occupation as "Art Student".',
    },
    artisticPractice:
      'Lauder worked chiefly in watercolour, painting miniatures and subjects drawn from her travels — including Venice, Rome, Athens and Jerusalem. Her work includes English and Scottish scenes as well as European views.',
    achievements: [
      'Exhibited at the Royal Scottish Academy, 1902–1910',
      "Solo exhibition of watercolours at Annan's Gallery, Glasgow, 1913",
      'The Lauder Prize is named in her honour',
    ],
    selectedWorks: ['sketch-of-captain-cooks-cottage-staithes'],
    historicalFootprint:
      "Lauder left a lasting mark on Scottish art through her bequests to artists' charities and the Glasgow Society of Lady Artists; the Lauder Prize, awarded by the Society, is named in her honour. Her sketch of Captain Cook's cottage, Staithes, is held by the National Library of New Zealand.",
    sources: [
      { title: 'Gertrude Annie Lauder', institution: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Gertrude_Annie_Lauder' },
    ],
    // homepage
    topOffset: '26vh',
    artwork: { title: "Sketch of Captain Cook's cottage, Staithes, Yorks", year: 'Between 1890 and 1910', medium: null },
    notes: ['Attended the RFSA; won prizes for flower studies in 1880.'],
    image: img('04.png'),
    aspect: 'portrait',
  },
]
