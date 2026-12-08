// Everything the site says, in one place. Pages render from here; so does llms.txt.

export const SITE = 'https://www.euans.life';

export const me = {
	name: 'Euan Ripper',
	email: 'euanripper2@gmail.com',
	source: 'https://github.com/EDRipper/websiteV2',
	socials: [
		{ name: 'GitHub', url: 'https://github.com/edRipper' },
		{ name: 'LinkedIn', url: 'https://www.linkedin.com/in/euan-ripper-ab876528b/' },
		{ name: 'Instagram', url: 'https://www.instagram.com/euanripper/' }
	]
};

// Photos of me for the little stack in the hero. Click to shuffle.
export const photos = [
	{ src: '/img/dusk.webp', w: 520, h: 373, alt: 'Euan at dusk above a beach', note: 'pic from Reem' },
	{ src: '/img/strandbeest-beach.webp', w: 560, h: 428, alt: 'One of Theo Jansen’s strandbeests on a beach under a storm sky', note: 'the dream' },
	{ src: '/img/racing-portrait.webp', w: 520, h: 694, alt: 'Euan in a cowboy hat and racing jacket', note: 'yeehaw' },
	{ src: '/img/ig-ski.webp', w: 520, h: 692, alt: 'Euan skiing through a snowy forest', note: 'VT is freezing!' },
	{ src: '/img/lake.webp', w: 520, h: 390, alt: 'Euan out on a lake', note: 'I <3 Champlain' },
	{ src: '/img/headshot.webp', w: 400, h: 400, alt: 'Euan in a suit, drinking a can of Pepsi', note: 'black tie (ish)' },
	{ src: '/img/river.webp', w: 520, h: 390, alt: 'Euan in a cowboy hat by a river', note: 'found a river' },
	{ src: '/img/ten-tors-finish.webp', w: 520, h: 550, alt: 'Euan at the Ten Tors finish with his team', note: 'ten tors, done' }
];

export const story = [
	`I started programming at 16 to automate a very boring warehouse job, and got hooked on the place where maths meets art. There was no community of makers in my corner of rural England, so I started one: taught a class, won a competition, and was offered a $50,000 fellowship with Hack Club. At 18, I moved to America to build the future of technical education for teens.`,
	`That year I ran hackathons with the creators who first got me into code, mentored at events across America and Europe, and got teens to program for 10,000 hours.`,
	`Now I’ve flown the other way: home to England to study Mechatronics and Robotics at Loughborough. We are yet to see where that goes.`
];

export type Doodle =
	| 'agent' | 'flight' | 'linkage' | 'windmill' | 'post' | 'jump' | 'sticker' | 'trophy'
	| 'unicycle' | 'tors' | 'route' | 'turing' | 'hemicycle';

export type Item = { name: string; blurb: string; doodle: Doodle; status?: 'ongoing'; href?: string };

export const projects: Item[] = [
	{
		name: 'Hack Club fellowship',
		blurb: 'Moved across the world at 18 to spend a year growing Hack Club: programs and events that got thousands of teens coding.',
		doodle: 'flight'
	},
	{
		name: 'Strandbeest',
		blurb: 'Designing, machining and building a wind-walking sculpture, and meeting Theo Jansen, the man who invented them.',
		doodle: 'linkage'
	},
	{
		name: 'Beest hackathon',
		blurb: 'Convincing 30 teens to fly to the Netherlands to watch the strandbeests walk.',
		doodle: 'windmill',
		href: '/blog/beest'
	},
	{
		name: 'AI experiments',
		blurb: '2an Ripper is a self-developing agent with access to its own codebase and deployment. It’s a self-evolving experiment with its own accounts.',
		doodle: 'agent'
	},
	{
		name: 'You Ship, We Ship',
		blurb: 'Programs that reward teens for building their own projects. The goal: 10,000 hours of tracked learning.',
		doodle: 'post'
	},
	{
		name: 'Flagship hackathon',
		blurb: 'Ten of the biggest technical YouTubers, one game jam, Los Angeles.',
		doodle: 'jump'
	},
	{
		name: 'Stickers',
		blurb: 'A platform cataloguing every sticker Hack Club has ever made. Internal tool first, distribution platform next.',
		doodle: 'sticker'
	},
	{
		name: 'A coding club',
		blurb: 'Taught kids to code from zero, raised our own budget, and beat the well-funded schools to win a competition.',
		doodle: 'trophy'
	}
];

export const sides: Item[] = [
	{
		name: 'Learned to unicycle + rollerblade',
		blurb: 'Lockdown, a lot of boredom, and a rusty unicycle in the back of a shed. I can do tricks now.',
		doodle: 'unicycle'
	},
	{
		name: 'Hiked 55 miles across Dartmoor',
		blurb: 'Ten Tors with the British Army: a team of six, ten checkpoints, 33 hours, one hour to spare.',
		doodle: 'tors',
		href: '/blog/hike-55-miles-british-army'
	},
	{
		name: 'Ran an ultramarathon',
		blurb: 'Couch to 54 km. Time didn’t matter, finishing did.',
		doodle: 'route'
	},
	{
		name: 'Turing patterns',
		blurb: 'Simulated Turing’s morphogenesis paper in Python to see why some fish get spots and others get stripes.',
		doodle: 'turing'
	},
	{
		name: 'European Parliament',
		blurb: 'Talked the Parliament into hosting my school after Brexit, then addressed it in Strasbourg.',
		doodle: 'hemicycle'
	}
];

export const songs = [
	{ title: 'Creature', artist: 'half·alive' },
	{ title: 'Nobody', artist: 'Hozier' },
	{ title: 'Ankles', artist: 'Lucy Dacus' },
	{ title: 'Banana Pancakes', artist: 'Jack Johnson' },
	{ title: 'Fade Into You', artist: 'Mazzy Star' },
	{ title: 'Angry Young Man', artist: 'Billy Joel' },
	{ title: 'First Love / Late Spring', artist: 'Mitski' },
	{ title: 'Vampire Empire', artist: 'Big Thief' }
];

export const tenTors = {
	title: 'Hiking 55 miles across Dartmoor',
	slug: 'hike-55-miles-british-army',
	body: [
		'May 2025 saw over 2,000 teenagers take to Dartmoor for the 62nd annual Ten Tors challenge. Ten Tors is an endurance test hosted by the armed forces: teams carry everything they need (often around 20kg each) to be self-sufficient for a weekend of gruelling hiking. Depending on age, teams of six trek 35, 45 or 55 miles through every bog Dartmoor has to offer. My team (QE School Crediton) and I have now completed every distance over the last three years.',
		"Despite this year's record dropouts from heat stroke, the whole team finished the 55-mile route in 33 hours, including 26 hours of walking and two 4am starts, with just one hour to spare.",
		"The hardest part came at the end of day one. We were exhausted, nearly out of water and too far from a river to get more, and what little we had was saved for cooking. As the sun went down we found ourselves stuck in a bog on the wrong side of our seventh checkpoint, with a twenty-minute window before it closed. We didn't make it. So we spent all of day two on the brink of disqualification, rushing into checkpoints minutes before each cut-off, reminding ourselves that it wouldn't be worth anything if it wasn't a challenge.",
		'We had trained hard over the winter, hiking together in fog, hail and even snow, but nothing prepared us for the heat. Most of our safety gear was survival blankets and extra layers: the opposite of what we needed. We had first aid kits, plasters and painkillers, but there was no avoiding the blisters. You could tell who had done the challenge for days afterwards by the distinctive "Ten Tors limp".',
		"Despite all that, I loved it. The sense of accomplishment is immense, the bond we formed as a team is unbreakable, and the finish-line pasty makes it all worth it. Ten Tors isn't a race. It's about finding your limits and pushing past them, and you need everyone around you, your own team and beyond, to do that."
	]
};

export const beest = {
	title: 'Beest: thirty teens and a walking sculpture',
	slug: 'beest',
	meta: 'August 2026 · Scheveningen',
	body: [
		`Beest was a program I ran through Hack Club in the summer of 2026. The pitch was simple, and slightly unhinged: build something real, track the hours you spend on it, and the best builders get flown to the Netherlands to watch Theo Jansen’s strandbeests walk on the beach where he makes them. Hundreds of teenagers shipped projects. Thirty of them ended up on the flight.`,
		`For a few months it was most of my life. I reviewed submissions until I couldn’t see straight, built out a team to review the rest, ran a shop where people spent what they earned on hardware and plane tickets, and watched a Slack channel that was, briefly, busier than the main lounge. It nearly got cancelled more than once. It didn’t.`,
		`Then we actually went. Scheveningen, late August, thirty people who in a lot of cases only knew each other as usernames. There was one fixed goal for the weekend: build a strandbeest together. We split into teams, each one took a leg of a giant wooden beest, and we spent the first day arguing about joints and sending people across the city to hunt down the right bolts.`,
		`We visited Jansen’s mortuarium, the row of retired beests he keeps like fossils, and got to push them around by hand to feel how they move. Ours, once it was finished, stood up perfectly and then flatly refused to walk: the frame flexed just enough to throw the gears out of line. So we stopped fighting it and decorated it instead, which was the right call.`,
		`On the last day we met Theo Jansen himself, on the beach. He’d brought beests made of ordinary electrical conduit, running on nothing but compressed air, that steered themselves and anchored against the wind using logic he’d built out of PVC: NOT gates made of tubing, no electronics anywhere. Watching the person who invented the whole thing demo it a few metres from where he builds them, surrounded by thirty kids I’d talked into crossing a continent, is hard to beat.`,
		`The best part was the part I never planned. Give people something genuinely cool to build together, and enough room around it, and the rest just happens on its own: the side quests, the in-jokes, the friendships that outlast the weekend. I’m still building my own strandbeest because of it.`
	],
	reels: [
		{ src: '/img/beest-reel-v2.mp4', caption: 'Beest, cut into a reel.' },
		{ src: '/img/beest-reel-v4-grid.mp4', caption: 'Four takes at once.' }
	]
};
