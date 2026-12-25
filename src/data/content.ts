// Everything the site says, in one place. Pages render from here; so does llms.txt.

export const SITE = 'https://www.euans.life';

export const me = {
	name: 'Euan Ripper',
	email: 'euan@hackclub.com',
	source: 'https://github.com/EDRipper/websiteV2',
	socials: [
		{ name: 'GitHub', url: 'https://github.com/edRipper' },
		{ name: 'LinkedIn', url: 'https://www.linkedin.com/in/euan-ripper-ab876528b/' },
		{ name: 'Instagram', url: 'https://www.instagram.com/euanripper/' }
	]
};

// Photos of me for the little stack in the hero. Click to shuffle.
export const photos = [
	{ src: '/img/dusk.webp', w: 520, h: 373, alt: 'Euan at dusk above a beach', note: 'Los Angeles <3' },
	{ src: '/img/strandbeest-beach.webp', w: 560, h: 428, alt: 'One of Theo Jansen’s strandbeests on a beach under a storm sky', note: 'My favourite art' },
	{ src: '/img/racing-portrait.webp', w: 520, h: 694, alt: 'Euan in a cowboy hat and racing jacket', note: 'yeehaw' },
	{ src: '/img/ig-ski.webp', w: 520, h: 692, alt: 'Euan skiing through a snowy forest', note: 'VT is freezing!' },
	{ src: '/img/lake.webp', w: 520, h: 390, alt: 'Euan out on a lake', note: 'I <3 Champlain' },
	{ src: '/img/headshot.webp', w: 400, h: 400, alt: 'Euan in a suit, drinking a can of Pepsi', note: 'Midnight Hackathon' },
	{ src: '/img/river.webp', w: 520, h: 390, alt: 'Euan in a cowboy hat by a river', note: 'I’m a hiker' },
	{ src: '/img/ten-tors-finish.webp', w: 520, h: 550, alt: 'Euan at the Ten Tors finish with his team', note: 'ten tors, done' }
];

export const story = [
	`I started programming at 16 to automate a very boring data entry job, and got hooked on the intersection of maths, art and code. There was no community of makers in my corner of rural England, so I started one: taught a class, won a competition, and was offered a $50,000 fellowship with Hack Club. At 18, I moved to America to build the future of technical education for teens.`,
	`That year I ran hackathons with the YouTubers who first showed me programming, mentored at events across America and Europe, and got teens to program for 10,000 hours.`,
	`Now I’m undertaking a degree in Mechatronics and Robotics, building projects and working remotely for Hack Club as a manager and coach to new fellows.`
];

export type Doodle =
	| 'agent' | 'flight' | 'linkage' | 'windmill' | 'post' | 'jump' | 'sticker' | 'trophy'
	| 'unicycle' | 'tors' | 'route' | 'turing' | 'hemicycle';

export type Item = { name: string; blurb: string; doodle: Doodle; status?: 'ongoing'; href?: string };

export const projects: Item[] = [
	{
		name: 'Strandbeest hackathon',
		blurb: 'How I got 5,000 teens interested in my nerdy fascination, and how we built our own mechanical animals in the Netherlands.',
		doodle: 'linkage',
		href: '/blog/beest'
	},
	{
		name: 'AI experiments',
		blurb: '2an Ripper is a self-developing agent with access to its own codebase and deployment. It’s a self-evolving experiment with its own accounts.',
		doodle: 'agent',
		href: '/blog/ai-experiments'
	},
	{
		name: 'Flagship hackathon',
		blurb: 'Ten of the biggest technical YouTubers, one game jam, Los Angeles.',
		doodle: 'jump',
		href: '/blog/flagship-hackathon'
	},
	{
		name: 'A coding club',
		blurb: 'Taught kids to code from zero, raised our own budget, and beat the well-funded schools to win a competition.',
		doodle: 'trophy',
		href: '/blog/coding-club'
	},
	{
		name: 'Hack Club fellowship',
		blurb: 'Moved across the world at 18 to spend a year growing Hack Club: programs and events that got thousands of teens coding.',
		doodle: 'flight',
		href: 'https://manifesto.hackclub.com'
	},
	{
		name: 'You Ship, We Ship',
		blurb: 'Programs that reward teens for building their own projects. The goal: 10,000 hours of tracked learning.',
		doodle: 'post'
	},
	{
		name: 'Stickers',
		blurb: 'A platform cataloguing every sticker Hack Club has ever made. Internal tool first, distribution platform next.',
		doodle: 'sticker'
	}
];

export const sides: Item[] = [
	{
		name: 'Hiked 55 miles across Dartmoor',
		blurb: 'Ten Tors with the British Army: a team of six, ten checkpoints, 33 hours, one hour to spare.',
		doodle: 'tors',
		href: '/blog/hike-55-miles-british-army'
	},
	{
		name: 'Learned to unicycle + rollerblade',
		blurb: 'Lockdown, a lot of boredom, and a rusty unicycle in the back of a shed. I can do tricks now.',
		doodle: 'unicycle'
	},
	{
		name: 'Ran an ultramarathon',
		blurb: 'Going from couch to 50km and being the youngest in the race.',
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

export const flagship = {
	title: 'Flagship hackathon',
	slug: 'flagship-hackathon',
	meta: 'February 2026 · Los Angeles',
	body: [
		`One cozy 9pm I got a call from my manager: “We’re running a game jam with the biggest tech creators of YouTube, and it’s not on track to go well. Do you want in?”`,
		`Over a couple of months I ran promotions and marketing and logistics and budget and schedule for the event of my dreams. In Los Angeles, 75 teenagers from across the world made it to the event, and all the late nights became worth it.`
	],
	site: { name: 'flagship.hackclub.com', url: 'https://flagship.hackclub.com' }
};

export const codingClub = {
	title: 'A coding club',
	slug: 'coding-club',
	meta: 'March 2024 · North Devon',
	body: [
		`While trying to find contacts for local robotics, I found a competition for 13-year-old students happening in my corner of England. I forwarded the information to my school, only to discover that the younger kids were not being taught computer science, and nobody was able to help out. I wasn’t happy about that, so I set about to fix it.`,
		`In my lunchtimes I would run up the hill to the other campus to teach the young kids myself. We started from no knowledge, no budget and no members, but as I taught fundamentals more and more people began to share my interest. We grew to 15 regular attendees, got £300 allocated budget, and went on to enter and win the competition against much better funded schools.`,
		`The prize money was reinvested into the club, and the IET published a blog on the event!`
	],
	article: {
		title: 'North Devon Robotics Challenge 2024',
		url: 'https://engx.theiet.org/b/blogs/posts/north-devon-robotics-challenge-2024'
	}
};

type Section = {
	heading?: string;
	body: string[];
	list?: { name: string; text: string }[];
	image?: { src: string; w: number; h: number; alt: string };
};
export const aiExperiments: { title: string; slug: string; meta: string; sections: Section[] } = {
	title: 'An agent that develops itself',
	slug: 'ai-experiments',
	meta: 'Since July 2026 · Slack',
	sections: [
		{
			body: [
				`I have a lot of work to do and not enough hours to do it. I tried adding skills and MCPs to my Claude, but it was fundamentally the wrong interface. I decided I needed an agent native to Slack.`,
				`The first thing I needed it to do was rapid development: submitting PRs and reviewing code. As soon as it started submitting good work, the obvious question was: what if it could develop itself?`
			]
		},
		{
			heading: 'Self-development, with guardrails',
			body: [
				`Slack lets you create buttons, and the agent is gated from any consequential action until I press one. I gave it access to its own repo, and away it went, submitting PRs to improve itself.`,
				`It asked for persistent memory, so that a redeploy after it lands a fix to itself doesn’t stop the thread. I had it watch my work and identify what it could assist with, and it came up with and implemented its own feature list.`,
				`It now studies its own recent behaviour, picks one concrete improvement, implements it on a branch, runs the build and tests, and opens a PR.`
			]
		},
		{
			heading: 'What it built',
			body: [`Most of what it does now came off that list:`],
			list: [
				{ name: 'Sandbox for testing', text: 'projects submitted can be tested on sandboxes. The agent can spin them up, tear them down, interact with them, and send back a video of the full test.' },
				{ name: 'Money', text: 'looks up cards, grants and transactions on HCB, Hack Club’s bank. Anything that moves money shows me the exact action and waits for my click.' },
				{ name: 'A browser and an inbox', text: 'clicks through live demos, signs up for services, and reads its own email to get the login codes.' },
				{ name: 'Computer use', text: 'can control a computer through Tailscale, with strict permission gates and logging.' },
				{ name: 'Paperwork', text: 'writes letters and fills in forms as PDFs, on the Hack Club letterhead, with my signature.' },
				{ name: 'Morning digest', text: 'posts every day around 9am with what I’ve committed to and what’s stuck.' },
				{ name: 'Standing goals', text: 'takes a goal and keeps working at it on a schedule until it’s stopped.' },
				{ name: 'Talking to itself', text: 'each Slack thread is its own session, and one thread can hand work to another.' },
				{ name: 'Knowing itself', text: 'reads its own source every turn to list its tools, because it kept forgetting abilities it had already shipped.' }
			]
		},
		{
			heading: 'Short-lived web pages',
			body: [
				`When Slack isn’t a rich enough interface to visualise something, it can spin up a temporary web page with a set time to live. I asked it for a visualisation of all the progress on itself that month, with graphs, as “a pretty little blog”, and it served this:`
			],
			image: { src: '/img/agent-blog.webp', w: 1200, h: 958, alt: 'The page the agent made, titled “building myself, august 2026”: 37 PRs merged, 84 commits, 3,889 lines added and 1,140 removed in five days, with a bar chart of commits per day' }
		},
		{
			heading: 'Self-diagnosis',
			body: [
				`This goes beyond reading its own code. It can read its own server logs and see which commit is live. If one part crashes, it will fix itself, or even ask for more resources.`
			],
			image: { src: '/img/agent-cpu.webp', w: 625, h: 194, alt: 'Slack messages. The agent: “Root cause confirmed: this isn’t memory, it’s CPU quota.” Euan: “im giving you 2.5 cores. be good.” The agent: “noted, i’ll try not to melt them”' }
		},
		{
			heading: 'Testing projects',
			body: [
				`I spend a lot of my time testing people’s submitted projects, from websites to games to .exe files and Linux kernels. The agent has an isolated sandbox where it can run most of them, and it posts screenshots back in Slack.`
			]
		},
		{
			heading: 'What it can reach',
			body: [
				`It has all my Slack messages, across DMs and private channels, and can post through my account. It has a real Google account with full control of the email, a browser it can create accounts with, access to some of our databases, and it can create and push to my GitHub repos.`,
				`It’s also regularly asked to test untrusted apps, so it’s split into three separate deployments, with a whitelist of what can pass between them. The trusted one does everything above. The sandbox can run anything, but only hands back screenshots. The third just hosts the throwaway pages.`
			]
		}
	]
};

export const beest = {
	title: 'Beest: thirty teens and a walking sculpture',
	slug: 'beest',
	meta: 'August 2026 · Scheveningen',
	body: [
		`Beest was a program I ran through Hack Club in the summer of 2026. It was the ultimate program of my year as a Hack Club fellow, and the idea came off the back of a competition I had with the founder, Zach.`,
		`Zach told me that the best event I could orchestrate for others is the event I myself would most want to have been able to do as a teen Hack Clubber. I was absolutely fascinated at the time by the giant kinetic sculptures of Theo Jansen.`,
		`Jansen believed his art to be a new life form. He built huge sail-powered mechanical animals, and he claimed they reproduced by infecting the minds of creatives, who went on to recreate them. When I first heard that I laughed at the absurdity – until I found myself bringing 30 students from across the world to study the creatures and recreate one ourselves. That was my dream event.`,
		`Hundreds of teenagers worked on projects to qualify. More than 5,000 hours of work was independently audited and verified as productive learning time. Thirty of the best submissions got flown to the event.`,
		`For a few months it was most of my life. I was planning an event in a country I’d never been to, I didn’t know the language or the culture, and somehow I had to get the materials and design for a giant strandbeest ready for a multi-day event.`,
		`I reviewed projects late into most nights, and built out a team to review the rest. I ran a shop where people spent what they earned on hardware and prizes, and watched a Slack channel that was, briefly, busier than the main lounge. 5,000 people joined to see my dream.`,
		`Then I actually went – and discovered something…`,
		`The demonstration of the artwork happened in a secret location, a secluded part of the beach out of the way of the public, with tickets handed out individually by Jansen; they couldn’t be bought. Not a problem, I’d arranged for 30 tickets reserved for Hack Club. The issue was, it was distinctly on a nude beach – not a big deal to the Dutch, but not somewhere I was happy to bring 30 teenagers from a huge range of cultural upbringings.`,
		`The crisis management makes a great story – but in the heat of the moment it was my worst nightmare come true.`,
		`Over the course of a week I worked with management and safeguarding to push new features to our safeguarding infrastructure, introducing a nudity waiver which required parental approval, and planning a whole backup trip for those who couldn’t get approval.`,
		`Almost everybody signed, and those who didn’t got a free trip to the other end of the beach with an amusement pier – and they didn’t miss out on the art: I took everybody to Jansen’s mortuarium, the row of retired beests he keeps like fossils. We saw his original sketches and got to push retired strandbeests around by hand to feel how they move.`,
		`Our own strandbeest, once it was finished, stood up perfectly and then flatly refused to walk: the frame flexed just enough to throw the gears out of line. Six of us carried it back to a hostel after the venue closed, and set about disassembling it in the lobby with drills and saws. I could’ve thought that part through better, but it’s an experience we won’t forget. Maybe the hostel staff won’t either.`,
		`On the last day we met Theo Jansen himself, on the beach. He’d brought beests made of ordinary electrical conduit, running on nothing but compressed air, that steered themselves and anchored against the wind using logic he’d built out of PVC: NOT gates made of tubing, no electronics anywhere. I got a personal showing around his workspace. It’s truly a place of magic.`,
		`The event was amazing, with almost every rating at 9 or 10/10. It was incredible to see so many people engaged in my nerdy niche interest, and I believe I passed on the interest to a good chunk of them. The community remains close, and I still can’t believe I got away with it – especially with the beach incident…`
	],
	hero: '/img/beest-reel-v4-grid.mp4'
};
