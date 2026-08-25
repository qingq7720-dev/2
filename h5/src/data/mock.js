// ============================================================
// NovelPreview H5 — mock data (100% original placeholder content)
// ============================================================

export const GENRES = ['Betrayal', 'Werewolf', 'Mafia', 'Romance', 'Vampire']

// Cover gradients keyed per book (pure CSS placeholders, no images)
const COVER_GRADIENTS = [
  'linear-gradient(135deg, #f77084, #8d169a)',
  'linear-gradient(135deg, #667eea, #764ba2)',
  'linear-gradient(135deg, #0f2027, #2c5364)',
  'linear-gradient(135deg, #f953c6, #b91d73)',
  'linear-gradient(135deg, #42275a, #734b6d)',
  'linear-gradient(135deg, #ff512f, #dd2476)',
  'linear-gradient(135deg, #1a2980, #26d0ce)',
  'linear-gradient(135deg, #603813, #b29f94)'
]

export const BOOKS = [
  {
    id: 'b1',
    title: 'The Vow She Broke',
    author: 'Aria Winslow',
    genre: 'Betrayal',
    tags: ['Betrayal', 'Revenge', 'CEO'],
    status: 'Ongoing',
    chaptersCount: 42,
    readers: '1.2M',
    rating: 4.8,
    likes: '89.2K',
    cover: COVER_GRADIENTS[0],
    blurb:
      'On the night of her engagement party, Celeste finds a folder of photographs on the terrace — her fiancé and her step-sister, smiling in a city she was told he had never visited. Instead of crying, she signs the merger papers his family has been begging for, with one silent amendment buried on page forty. Three years of careful kindness turn into a season of quiet, elegant ruin. Everyone underestimated the bride. That was their first mistake.'
  },
  {
    id: 'b2',
    title: 'Moonbound Alpha',
    author: 'Rowan Blackwood',
    genre: 'Werewolf',
    tags: ['Werewolf', 'Fated Mates', 'Alpha'],
    status: 'Completed',
    chaptersCount: 58,
    readers: '2.4M',
    rating: 4.9,
    likes: '132K',
    cover: COVER_GRADIENTS[1],
    blurb:
      'Rejected by her pack on her eighteenth birthday, Sable crosses the ridge into the one territory no rogue survives — and walks straight into the Blood Moon Alpha, who freezes mid-hunt at her scent. He has waited two hundred moons for a mate. She has sworn never to kneel to another wolf. The bond pulls; the borders burn; and somewhere in the northern pines, the pack that discarded her is about to learn exactly what they threw away.'
  },
  {
    id: 'b3',
    title: 'Bride of the Don',
    author: 'Lucia Ferraro',
    genre: 'Mafia',
    tags: ['Mafia', 'Arranged Marriage', 'Dark'],
    status: 'Ongoing',
    chaptersCount: 36,
    readers: '980K',
    rating: 4.7,
    likes: '76.4K',
    cover: COVER_GRADIENTS[2],
    blurb:
      'To settle her father\'s debt, Elena is married off to Dante Moretti — the youngest don the city has ever feared, a man who speaks softly and buries loudly. The contract says one year, separate rooms, no questions. But Elena keeps a ledger of her own, and every secret she uncovers in his marble house is worth more than the debt that sold her. In this family, love is a weapon. She intends to learn how to shoot.'
  },
  {
    id: 'b4',
    title: 'Second Chance at Willow Bay',
    author: 'June Callahan',
    genre: 'Romance',
    tags: ['Romance', 'Small Town', 'Second Chance'],
    status: 'Completed',
    chaptersCount: 30,
    readers: '640K',
    rating: 4.6,
    likes: '51.8K',
    cover: COVER_GRADIENTS[3],
    blurb:
      'Ten years after leaving Willow Bay with a one-way ticket and a broken promise, chef Maren returns to save her grandmother\'s harborside diner — and finds the boy she left behind is now the contractor hired to tear it down. Noah has thirty days, a signed demolition order, and absolutely no intention of forgiving her. She has a recipe book, a stubborn streak, and one last summer to prove that some things are worth rebuilding.'
  },
  {
    id: 'b5',
    title: 'Crimson Covenant',
    author: 'Evelyne Marsh',
    genre: 'Vampire',
    tags: ['Vampire', 'Forbidden Love', 'Immortal'],
    status: 'Ongoing',
    chaptersCount: 47,
    readers: '1.7M',
    rating: 4.8,
    likes: '104K',
    cover: COVER_GRADIENTS[4],
    blurb:
      'Every century, the House of Veyle selects one mortal archivist to record its history — and erases their memory when the work is done. Ivy took the job for the money. She stayed for the locked wing, the portraits with her own face, and Lord Cassian Veyle, who looks at her like a man rereading his favorite page. Because this is not Ivy\'s first century in the house. It is her fourth. And this time, she wrote herself a way to remember.'
  },
  {
    id: 'b6',
    title: 'The Traitor\'s Ring',
    author: 'Marcus Hale',
    genre: 'Betrayal',
    tags: ['Betrayal', 'Billionaire', 'Secrets'],
    status: 'Ongoing',
    chaptersCount: 39,
    readers: '820K',
    rating: 4.5,
    likes: '43.1K',
    cover: COVER_GRADIENTS[5],
    blurb:
      'When Adrian wakes from a six-month coma, his wife wears black, his brother wears his watch, and his company wears a new name. The doctors call his survival a miracle; the board calls it a complication. Armed with nothing but a forgotten offshore account and the loyalty of one furious secretary, Adrian returns to the fortieth floor as a "consultant" — and begins dismantling, brick by golden brick, the empire that buried him alive.'
  },
  {
    id: 'b7',
    title: 'Her Silent Luna',
    author: 'Petra Nightingale',
    genre: 'Werewolf',
    tags: ['Werewolf', 'Luna', 'Hidden Power'],
    status: 'Completed',
    chaptersCount: 52,
    readers: '1.1M',
    rating: 4.7,
    likes: '67.9K',
    cover: COVER_GRADIENTS[6],
    blurb:
      'Mute since the fire that took her family, omega Wren serves tea in the Alpha\'s hall and hears everything no one bothers to hide from a girl who cannot speak. When hunters poison the pack\'s water and the Alpha\'s heir collapses at her feet, it is Wren who knows which herb, which traitor, which door. A Luna is supposed to command with her voice. Wren is about to prove a pack can be led in perfect silence.'
  },
  {
    id: 'b8',
    title: 'Kiss the Enemy',
    author: 'Sofia Delgado',
    genre: 'Romance',
    tags: ['Romance', 'Enemies to Lovers', 'Office'],
    status: 'Ongoing',
    chaptersCount: 28,
    readers: '530K',
    rating: 4.6,
    likes: '38.5K',
    cover: COVER_GRADIENTS[7],
    blurb:
      'Two rival ad agencies. One shared floor of a downtown tower, split by a glass wall and a decade of poached clients. When a billion-dollar account demands a joint pitch, creative directors Cami and Jack are locked in a war room with two whiteboards, one coffee machine, and a no-fraternization clause their lawyers underlined twice. The campaign slogan they finally agree on? "Some rules are made to be broken."'
  }
]

// ------------------------------------------------------------
// Chapters — generated original placeholder prose.
// Chapters 1-2 free, 3+ locked (unlock price in coins).
// ------------------------------------------------------------

const CHAPTER_TITLES = [
  'The Night Everything Changed',
  'A Stranger at the Door',
  'The Price of Silence',
  'Behind the Glass Wall',
  'What the Letter Said',
  'A Debt Comes Due',
  'The First Lie',
  'Shadows in the Hallway',
  'An Unexpected Ally',
  'The Locked Room',
  'Blood and Promises',
  'The Turning Point',
  'What She Saw',
  'A Dangerous Bargain',
  'The Long Way Home',
  'Storm Warning',
  'The Truth Beneath',
  'No Way Back',
  'The Last Card',
  'Morning After the Fire'
]

const PARAGRAPH_POOL = [
  'The rain had stopped an hour ago, but the streetlights still wore their halos, and the pavement kept the storm like a secret. She counted the windows of the building across the road twice before she allowed herself to cross.',
  'He said her name the way people say a password — quietly, precisely, watching the door it was supposed to open. She decided, right then, not to open it. Not tonight. Maybe not ever.',
  'There are rooms you walk into and rooms that walk into you. This one had been waiting: the chair angled toward the window, the letter squared on the desk, the lamp already warm.',
  'The phone buzzed once and went still, the way bad news often practices before it performs. She turned it face-down and finished her coffee, because whatever it was, it could learn to wait.',
  'Old money is quiet, her grandmother used to say. It is the new debts that make all the noise. The house at the end of the drive was very, very quiet.',
  'He smiled at the exact moment the elevator doors began to close, which meant she had four seconds to decide whether it was a greeting or a warning. She spent all four of them deciding it was both.',
  'By midnight the city had folded itself into smaller and smaller squares of light. Somewhere below the fortieth floor, a car idled with its headlights off.',
  'Forgiveness, she had learned, is a door that only locks from the inside. She stood in front of it for a long time with the key in her hand, and then she put the key back in her pocket.',
  'The contract was twelve pages long, and the only sentence that mattered was hidden in the tenth. He signed it with a fountain pen and the particular calm of a man who had written that sentence himself.',
  'Snow began to fall as the last train pulled away, and for one unguarded moment the platform belonged to no one but her, the wind, and the promise she had absolutely no intention of keeping.',
  'The dress still fit. That was the first betrayal of the evening, and by far the smallest.',
  'They toasted to family, which in this house was less a word than a currency — counted, borrowed against, and never, under any circumstances, given away for free.'
]

function chapterBody(bookIndex, chapterNumber) {
  const paras = []
  const count = 3 + ((bookIndex + chapterNumber) % 2) // 3-4 paragraphs
  for (let i = 0; i < count; i++) {
    paras.push(PARAGRAPH_POOL[(bookIndex * 5 + chapterNumber * 3 + i * 7) % PARAGRAPH_POOL.length])
  }
  return paras
}

export const CHAPTERS = {}

BOOKS.forEach((book, bookIndex) => {
  const list = []
  for (let n = 1; n <= book.chaptersCount; n++) {
    list.push({
      id: `${book.id}-c${n}`,
      bookId: book.id,
      number: n,
      title: `Chapter ${n}: ${CHAPTER_TITLES[(n - 1) % CHAPTER_TITLES.length]}`,
      locked: n >= 3,
      price: n >= 3 ? 50 + (n % 3) * 10 : 0,
      paragraphs: chapterBody(bookIndex, n)
    })
  }
  CHAPTERS[book.id] = list
})

export function getBook(id) {
  return BOOKS.find((b) => b.id === id)
}

export function getChapter(chapterId) {
  const bookId = chapterId.split('-c')[0]
  return (CHAPTERS[bookId] || []).find((c) => c.id === chapterId)
}

export function getBookChapters(bookId) {
  return CHAPTERS[bookId] || []
}

// ------------------------------------------------------------
// Recharge packs
// ------------------------------------------------------------

export const VIP_PACKS = [
  {
    id: 'vip-day',
    type: 'vip',
    name: '1-Day VIP',
    duration: '24 hours',
    price: 9.99,
    original: 19.99,
    badge: 'Best',
    firstTime: true
  },
  {
    id: 'vip-week',
    type: 'vip',
    name: '7-Day VIP',
    duration: '7 days',
    price: 29.99,
    original: 37.99,
    badge: 'HOT',
    firstTime: false
  },
  {
    id: 'vip-15day',
    type: 'vip',
    name: '15-Day VIP',
    duration: '15 days',
    price: 59.99,
    original: 99.99,
    badge: '',
    firstTime: false
  },
  {
    id: 'vip-month',
    type: 'vip',
    name: 'Monthly VIP',
    duration: '30 days',
    price: 99.99,
    original: 199.99,
    badge: '',
    firstTime: false
  }
]

export const COIN_PACKS = [
  {
    id: 'coin-16999',
    type: 'coin',
    coins: 16999,
    bonus: 7000,
    price: 99.99,
    extra: '+41%'
  },
  {
    id: 'coin-40000',
    type: 'coin',
    coins: 40000,
    bonus: 10000,
    price: 199.99,
    extra: '+25%'
  }
]

export const ALL_PACKS = [...VIP_PACKS, ...COIN_PACKS]

export function getPack(id) {
  return ALL_PACKS.find((p) => p.id === id)
}

// Home page curation
export const HOME = {
  banners: ['b2', 'b5', 'b1'],
  recommendA: { title: 'Trending Now', ids: ['b1', 'b2', 'b3', 'b5', 'b7'] },
  recommendB: { title: 'Editors\' Picks', ids: ['b5', 'b6', 'b4'] },
  forYou: { title: 'For You', ids: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'] },
  newIds: ['b8', 'b6', 'b3', 'b4', 'b1', 'b7']
}

export const SEARCH_POPULAR = ['b2', 'b5', 'b1', 'b7', 'b3', 'b6', 'b4', 'b8']
