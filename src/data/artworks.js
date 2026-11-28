// Artwork records for the ROLL CALL archive.
// Each artwork connects to its artist via `artistId`.
//
// Content accuracy: dimensions, dates, media and locations are only given where
// they are documented in the cited sources. Unknown or unverified information is
// left empty rather than invented. Visual observations in `visualAnalysis` are
// based on the sources listed; where the archive image cannot be described from
// a reliable record, the section is left empty.

const img = (name) => `${import.meta.env.BASE_URL}images/${name}`

export const artworks = [
  {
    id: 'the-roll-call',
    title: 'The Roll Call',
    artistId: 'elizabeth-southerden-thompson-butler',
    year: 1874,
    dateDescription: '1874',
    medium: 'Oil on canvas',
    dimensions: '93.3 × 183.5 cm',
    location: 'Royal Collection, London (RCIN 405915)',
    image: img('03.png'),
    shortDescription:
      'An oil painting of a line of battle-weary Grenadier Guards answering roll call in the snow after the Crimean War. Exhibited to a sensation at the Royal Academy in 1874, it made the artist’s reputation and was acquired by Queen Victoria.',
    fullDescription:
      "Formally titled Calling the Roll After An Engagement, Crimea, the painting shows the remnant of a battalion of Grenadier Guards assembled for muster in the snow after an engagement in the Crimean War, widely understood as the Battle of Inkerman of November 1854. The men stand in a broken, irregular line, many exhausted or wounded, one slumped on the icy ground, while a sergeant marks the roll and an officer watches from horseback. Butler deliberately set aside the heroic single-figure composition of earlier battle painting, arranging her soldiers in a horizontal line that keeps the emphasis on the ordinary man. After reading A. W. Kinglake's Invasion of the Crimea, she made studies of veterans and obtained period uniforms and equipment so that the scene would be accurate.",
    visualAnalysis:
      "Notice the frieze-like, horizontal arrangement of the figures, which spreads attention evenly across the line of ordinary soldiers rather than concentrating it on a single hero. The winter cold is carried by a muted palette of black, grey, white and brown, punctuated by small accents of red in the coatees and flags. Look for the private who has slumped onto the ice and the sergeant consulting the muster roll — details that turn a military subject into a study of exhaustion and endurance.",
    historicalContext:
      "The Crimean War (1853–1856) was fought between Russia and an alliance that included Britain, France and the Ottoman Empire. The Battle of Inkerman took place in November 1854. The suffering of the British army during the war prompted public demands for reform, and Butler's sympathetic treatment of ordinary soldiers spoke directly to that mood.",
    significance:
      "Exhibited at the Royal Academy in 1874, The Roll Call was a sensation: crowds required police control, and Butler later recalled that she 'found herself famous.' Commissioned by the Manchester industrialist Charles Galloway for £126, it was ceded to Queen Victoria and remains in the Royal Collection. William Holman Hunt said it 'touched the nation's heart as few pictures have ever done.'",
    sources: [
      { title: 'The Roll Call', institution: 'Royal Collection Trust', url: 'https://www.rct.uk/collection/405915/the-roll-call', note: 'Dimensions, medium, provenance and location' },
      { title: 'The Roll Call', institution: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/The_Roll_Call', note: 'Subject, composition and reception' },
      { title: 'Lady Butler: The Reinvention of Military History', institution: 'OpenEdition Journals (LISA)', url: 'https://journals.openedition.org/lisa/3128', note: 'Background and technique' },
    ],
  },
  {
    id: 'portrait-of-a-milkmaid',
    title: 'Portrait of a Milkmaid',
    artistId: 'ida-marion-kirkpatrick',
    year: 1894,
    dateDescription: '1894',
    medium: 'Watercolour on paper',
    dimensions: '23.5 × 21.5 cm',
    location: '',
    image: img('01.png'),
    shortDescription:
      'A small watercolour portrait of a milkmaid, signed and dated 1894. It is one of the documented watercolours by Ida Marion Kirkpatrick, who trained at the Royal Female School of Art and later in Paris.',
    fullDescription:
      "The painting is a watercolour portrait of a milkmaid, signed 'I Kirkpatrick. 94' in the lower right corner, dating it to 1894. Little else is recorded about the subject or the circumstances in which the picture was made. The work belongs to the watercolour practice for which Kirkpatrick was known, alongside her coastal and landscape scenes. It appeared at auction in 2021, where it sold for £650.",
    visualAnalysis: '',
    historicalContext: '',
    significance:
      "Portrait of a Milkmaid is one of the watercolours through which Kirkpatrick's practice is documented. Its survival, and its appearance at auction in 2021, help to record a woman artist whose work is otherwise known chiefly through exhibition records.",
    sources: [
      { title: 'Portrait of a Milkmaid (auction record)', institution: 'Cheffins', url: 'https://fineart.cheffins.co.uk/auction/lot/lot-596---ida-marion-kirkpatrick-channel-islands-1866-1950/', note: 'Signature, medium, dimensions and sale' },
      { title: 'Ida Marion Kirkpatrick', institution: 'Suffolk Artists', url: 'https://suffolkartists.co.uk/?choice=painter&pid=3013', note: 'Biography and career' },
    ],
  },
  {
    id: 'pelargoniums',
    title: 'Pelargoniums',
    artistId: 'catherine-martha-wood',
    year: null,
    dateDescription: 'c. 1890–1930',
    medium: 'Oil on canvas',
    dimensions: '276 × 360 mm',
    location: 'Aberystwyth University School of Art Museum and Galleries, Wales',
    image: img('06.png'),
    shortDescription:
      'A still life in oil of a vase of pelargoniums — the flowering plants commonly known as geraniums — painted with a group of books. The painting is held by the Aberystwyth University School of Art Museum and Galleries.',
    fullDescription:
      'The painting shows a vase of pelargoniums set with a group of books, one of which lies open. The exact date is uncertain; the collection records the work as made around 1890–1930. Still life, and flowers in particular, was the subject for which Wood was best known: she exhibited at the Royal Academy for more than forty years, and her still lifes are said to have been praised by Walter Sickert. The work was purchased for the Aberystwyth collection in the 1920s.',
    visualAnalysis:
      "The documented description records a vase of pelargoniums shown with books, one of which lies open, in a quiet still-life arrangement. This places the painting firmly within Wood's well-documented flower and still-life practice. Fuller details of its colour and handling are not recorded in the available sources.",
    historicalContext:
      'Still-life and flower painting offered women artists a respected and commercially viable subject in the nineteenth century, at a time when access to academic life-drawing classes was often restricted. Floral still lifes such as Pelargoniums belong to that wider tradition.',
    significance:
      "Pelargoniums is a documented example of Wood's still-life painting, a genre in which she built an exhibiting career lasting more than forty years. As one of her works now held in a public collection, it provides a fixed and accessible record of her practice.",
    sources: [
      { title: 'Pelargoniums (collection record)', institution: 'Aberystwyth University School of Art Museum and Galleries', url: 'http://sofa.tth3.co.uk/category/object/object/person/object/OP114', note: 'Title, medium, dimensions, date and location' },
    ],
  },
  {
    id: 'sketch-of-captain-cooks-cottage-staithes',
    title: "Sketch of Captain Cook's cottage, Staithes, Yorks",
    artistId: 'gertrude-annie-lauder-ashton',
    year: null,
    dateDescription: 'Between 1890 and 1910',
    medium: 'Watercolour on Bristol board',
    dimensions: '295 × 242 mm',
    location: 'National Library of New Zealand, Wellington (Alexander Turnbull Library, A-185-018)',
    image: img('04.png'),
    shortDescription:
      "A watercolour sketch of Captain Cook's cottage in the Yorkshire fishing village of Staithes, made between 1890 and 1910. It is held by the National Library of New Zealand.",
    fullDescription:
      "The sketch records a view up a sloping street of two-storeyed stone houses in Staithes, the North Yorkshire fishing village where Captain James Cook worked as a young man before joining the Royal Navy. A young woman stands outside the nearest house while two other women, in late Victorian or Edwardian dress, walk up the street. The title is written in pencil at the lower left, and the artist signed 'G A Lauder' at the lower right.",
    visualAnalysis:
      "The eye is led up the slope of the street by the rows of stone houses, whose simple two-storeyed forms give the scene its structure. Three figures — a woman at a doorway and two women walking uphill — provide a human scale. As a watercolour on Bristol board, the sketch has the directness of a working study rather than a finished exhibition piece.",
    historicalContext:
      "Staithes is a fishing village on the North Yorkshire coast, long associated with Captain Cook's early life. In the late nineteenth century the village also attracted a colony of artists drawn to its harbour and coastline.",
    significance:
      "The sketch is a documented work by Gertrude Annie Lauder, whose watercolours of British and European subjects are otherwise known chiefly through exhibition records. Its survival in a public collection in New Zealand helps to preserve the record of a woman artist who trained at the Royal Female School of Art before building her career in Scotland.",
    sources: [
      { title: "Sketch of Captain Cook's cottage, Staithes, Yorks", institution: 'National Library of New Zealand', url: 'https://natlib.govt.nz/records/22872523', note: 'Title, medium, dimensions, description and location' },
    ],
  },
]
