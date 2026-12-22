// Everything the site says lives in this file. Edit text, numbers and links here;
// the components only decide how it looks. See README.md for how to add a chapter.

export type Link = { label: string; href: string };

export type Stat = {
  value: number;
  /** Shown after the counted number, e.g. "K+" or "+". */
  suffix?: string;
  /** Shown before the counted number, e.g. "$". */
  prefix?: string;
  label: string;
};

/** A photo or a short looping video shown with a chapter. Files live in public/media/. */
export type Media = {
  kind: "photo" | "video";
  src: string;
  /** Still frame shown before a video plays. */
  poster?: string;
  alt: string;
  caption?: string;
  /** The video has a soundtrack: it still autoplays muted, with a button to turn sound on. */
  sound?: boolean;
};

/** A post from X, shown as a card with its video playing inline. */
export type Post = {
  author: string;
  handle: string;
  avatar: string;
  verified?: boolean;
  text: string;
  url: string;
  /** ISO date the post went up. */
  date: string;
  /** Counts as they were when added to the site. */
  views: number;
  replies: number;
  reposts: number;
  likes: number;
  video: Media;
  /** Credit line shown under the card. */
  credit: string;
};

/** An article I wrote, shown as a card linking to it. */
export type Article = {
  title: string;
  url: string;
  /** X handle it was published from. */
  author: string;
  /** ISO date it was published. */
  date: string;
  cover: string;
  blurb: string;
};

export type Chapter = {
  /** Used in the URL (#launch) and by the split timer. */
  id: string;
  /** Short name shown in the split timer. */
  split: string;
  /** When this part of the run happened, shown on the timer. */
  when: string;
  title: string;
  /** One paragraph per string. */
  story: string[];
  /** Short facts shown beside the story. */
  facts?: string[];
  stats?: Stat[];
  links?: Link[];
  /** Photos and clips for this chapter; the first one is shown largest. */
  media?: Media[];
  /** "carousel" shows the media as a moving strip you can drag, instead of a grid. */
  mediaLayout?: "grid" | "carousel";
  /** "carousel" shows the numbers as a moving strip instead of a grid. */
  statsLayout?: "grid" | "carousel";
  /** A post from X shown under the story. */
  post?: Post;
  /** Articles I wrote about this part of the story. */
  articles?: Article[];
  /** Speedrun "gold split": a part of the run with a 1st-place finish. */
  gold?: boolean;
  /** Renders the chapter as the dark, full-width climax. Use for one chapter only. */
  feature?: boolean;
};

/** My projects' X accounts. Mentions of these names in the story and project list link here, with the logo. */
export type Brand = { name: string; x: string; logo: string };
export const brands: Brand[] = [
  { name: "Cryptara Conquest", x: "https://x.com/CryptaraConq", logo: "/media/logo-cryptara.jpg" },
  { name: "IntoTheVerse", x: "https://x.com/IntoTheVerse_", logo: "/media/logo-intotheverse.jpg" },
  { name: "Intrant Inferis", x: "https://x.com/IntrantInferis", logo: "/media/logo-intrant-inferis.jpg" },
  { name: "MetaMeadow Boomtown", x: "https://x.com/MetaBoomtown", logo: "/media/logo-metameadow.jpg" },
  { name: "Sushi Nads", x: "https://x.com/sushinads", logo: "/media/logo-sushinads.jpg" },
  { name: "Terrace Social", x: "https://x.com/terrace_social", logo: "/media/logo-terrace.jpg" },
];

export const profile = {
  name: "Elio Jordan Lopes",
  role: "Software engineer and game studio co-founder",
  location: "Dubai, UAE",
  /** One line above the name; the site's checkpoints sit on a coaster-like track. */
  tagline: "Life is a roller coaster. Welcome to mine.",
  /** Communities I'm part of now, shown in the header. */
  community: "Superteam India member · Chainlink Developer Expert",
  intro:
    "I started out studying computer science, but I was always building things outside the classroom. That took me from hackathons and research papers to co-founding a game studio, shipping games on-chain, and learning what it takes to keep them running in the real world. Now I'm building Terrace Social on my own, and this is how I got here.",
  /** The kind of role I'm looking for, shown in the header and the closing section. */
  openTo: "Software development roles: full-stack web and mobile apps, and blockchain-based consumer and DeFi applications",
  email: "lopeselio@gmail.com",
  github: "https://github.com/lopeselio",
  /** Shown with icons in the footer. */
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/in/lopeselio" },
    { label: "Instagram", href: "https://www.instagram.com/lopeselio_" },
    { label: "@ElioCodes", href: "https://x.com/ElioCodes" },
    { label: "GitHub", href: "https://github.com/lopeselio" },
  ] as Link[],
  cv: "/Elio_Jordan_Lopes_CV.pdf",
  portrait: { src: "/media/elio-portrait.jpg", alt: "Elio smiling beside a studio microphone." },
  /**
   * The badge on the portrait. While looking for a role: { label: "Open to work", open: true }.
   * Once in a role, e.g. { label: "Engineer at Acme", open: false } (orange dot), or label: "" to hide it.
   */
  status: { label: "Open to work", open: true },
  links: [
    { label: "GitHub", href: "https://github.com/lopeselio" },
    { label: "LinkedIn", href: "https://linkedin.com/in/lopeselio" },
    { label: "X", href: "https://x.com/ElioCodes" },
  ] as Link[],
};

export const chapters: Chapter[] = [
  {
    id: "university",
    split: "University",
    when: "2018",
    title: "Learning to build beyond the classroom",
    story: [
      "I studied Computer Science and Engineering at Vellore Institute of Technology. The degree gave me the foundations, but a lot of my learning happened outside class. I led web projects on the ACM-VIT board, won a Facebook SparkAR scholarship in 2020, and wrote three research papers along the way.",
      "One of those papers started as a hackathon project: a live-streaming service where viewers paid by the second, built on Ethereum and IPFS. It eventually made its way into Springer's Wireless Networks. I liked seeing an idea move from a working prototype into something published. It made me want to keep building beyond coursework.",
      "Toward the end of my degree, I also became a part-time technical moderator for the Celo Foundation's developer community. I spent time on Discord and the forums answering questions, mentoring developers on validators, wallets, local nodes and smart contracts, and helping teams get unstuck during hackathons.",
      "By 2021, I was ready to take that work beyond university projects and start building for people who would actually use it.",
    ],
    facts: [
      "B.Tech, Computer Science and Engineering, CGPA 8.84",
      "Web Projects Lead, ACM-VIT board, 2018 to 2021",
      "3 published papers",
      "Technical moderator, Celo Foundation developer community, 2022 to 2023",
    ],
    links: [
      { label: "Springer paper", href: "https://doi.org/10.1007/s11276-022-03009-6" },
      { label: "JETIR paper", href: "https://www.jetir.org/papers/JETIR2110348.pdf" },
      { label: "IRJET paper", href: "https://www.irjet.net/archives/V8/i10/IRJET-V8I1086.pdf" },
    ],
  },
  {
    id: "hackathons",
    split: "Hackathons",
    when: "2021",
    title: "Turning side projects into real work",
    story: [
      "In 2021, I started taking paid freelance work while entering hackathons, sometimes doing both at once. I built React Native dashboards for Vidrona in the UK and wrote smart contract tests for Footium, a football management game on Arbitrum. I was moving between different kinds of problems, learning how to deliver work for others while still making time to experiment.",
      "That year I was also one of 10 students in India to receive a fellowship from the Celo Foundation. It gave me hands-on exposure to building real-world apps on Celo, and I contributed to Celo's open-source code along the way.",
      "Two projects from that year won prizes. NiftySubs was a pay-by-the-second streaming platform that won a Protocol Labs prize at ETHGlobal HackMoney. DAOInsure used a DAO and a weather oracle I wrote to run crop insurance, and won Chainlink, Filecoin and Superfluid prizes at ETHIndia.",
      "Hackathons gave me a way to take an idea from a rough concept to something I could demonstrate and compete with. Before long, I wanted to spend that time building games with a team, rather than treating each project as a separate experiment.",
      "That was the next step: starting a studio with someone who had been part of the journey since university.",
    ],
    facts: ["Celo India Fellowship: one of 10 students in India", "Open-source contributor to Celo", "Protocol Labs developer grants"],
  },
  {
    id: "studio",
    split: "The studio",
    when: "Sep 2021",
    title: "Building a studio from scratch",
    story: [
      "In September 2021, I co-founded IntoTheVerse with Ramesh Sachan, my university batchmate and friend. We wanted to build games on public blockchains. We were one of 6 teams picked out of 30 for Celo Camp Batch 4, raised from Flori Ventures and angel investors, and incorporated the company in Delaware in January 2022.",
      "I took on the roles of CEO and CTO. That meant more than writing code: I was responsible for product, engineering and hiring, too. We grew into a remote team of 16 people and shipped games across Solana, Eclipse, Monad, Aptos, Algorand and Celo.",
      "Building a studio taught me to think beyond the game in front of me. We had to bring together a team, find support, make decisions and keep shipping. We also had to show people what we were building, not just talk about it.",
      "The next few years brought more of that work into public view. We started competing on bigger stages, and our games began to win.",
    ],
    post: {
      author: "Indies On Solana",
      handle: "indiesonsolana",
      avatar: "/media/indies-on-solana-avatar.jpg",
      verified: true,
      text: "The best duo is bringing a game of skill to Solana @CryptaraConq",
      url: "https://x.com/indiesonsolana/status/1959964154275770734",
      date: "2025-08-25T13:00:43Z",
      views: 7715,
      replies: 14,
      reposts: 12,
      likes: 66,
      video: {
        kind: "video",
        src: "/media/indies-on-solana-story.mp4",
        poster: "/media/indies-on-solana-story-poster.jpg",
        alt: "Indies On Solana's short film about Elio and Ramesh: from university batchmates to building IntoTheVerse and Cryptara Conquest.",
        sound: true,
      },
      credit: "Film by Indies On Solana (@indiesonsolana), shot at the Indies On Solana villa, Vietnam, 2025.",
    },
    media: [
      {
        kind: "photo",
        src: "/media/celo-camp-demo-day.jpg",
        alt: "A live demo of our pixel-art game world on a video call, with a dialog asking the player to donate 2 cUSD to Impact Market.",
        caption: "Demoing our game at Celo Camp Batch 4 demo day, 2021",
      },
      {
        kind: "photo",
        src: "/media/flori-retreat.jpg",
        alt: "Elio and other founders talking in a circle at a retreat.",
        caption: "Flori founders' retreat, Mas Cabanyes, Catalonia, 2022",
      },
      {
        kind: "photo",
        src: "/media/flori-family.jpg",
        alt: "A large group photo of founders on a lawn in front of a Spanish estate.",
        caption: "The Flori founder family in Spain, 2022",
      },
      {
        kind: "photo",
        src: "/media/fil-singapore-2022.jpg",
        alt: "Elio standing in front of the FIL-Singapore 2022 backdrop, with Filecoin and Protocol Labs logos.",
        caption: "FIL-Singapore, September 2022",
      },
    ],
    facts: [
      "Celo Camp Batch 4, top 6 of 30",
      "Gitcoin Kernel Fellow, 2022",
      "SolanaU Web3 Accelerator, 2022",
    ],
  },
  {
    id: "wins",
    split: "Winning",
    when: "2023",
    title: "Making games, then proving they work",
    gold: true,
    story: [
      "The studio started collecting results. IntoTheVerse took 1st place in the games track at Aptos Hack Singapore, where I presented the studio on stage. Cryptara Conquest took 1st place in the games track at the Solana Speedrun Game Jam. Intrant Inferis, our story-driven dungeon RPG for mobile, took 1st in the games track at the Solana Bonkathon, organised by Radiants DAO.",
      "We also put our games in front of people. We showed Intrant Inferis as a pre-alpha at Solana Breakpoint 2023 in Amsterdam and ran live playtests there. We launched it on mainnet in June 2024. Meanwhile, MetaMeadow Boomtown, our town builder where caring for trees retires real carbon credits, won a Celo Foundation grant.",
      "Across more than 15 hackathon wins and grants, we raised over $250K without giving up any equity. Those results mattered, but so did getting the games out of our own hands and in front of players. A pitch or a prize can get people interested; a shipped game gives them something to try.",
      "That experience set up our biggest test yet: taking Cryptara Conquest live and seeing how people would actually play it.",
    ],
    articles: [
      {
        title: "Forged in the Colosseum: enter the Cryptara realm",
        url: "https://x.com/ElioCodes/status/2055021715672183234",
        author: "ElioCodes",
        date: "2026-05-14T20:25:32Z",
        cover: "/media/article-forged-in-the-colosseum.jpg",
        blurb: "How we've built and shipped on-chain games through every major Solana hackathon since university. The first in a series.",
      },
    ],
    statsLayout: "carousel",
    stats: [
      { value: 50, prefix: "$", suffix: "K", label: "1st place, games track, Solana Summer Camp" },
      { value: 30, prefix: "$", suffix: "K", label: "1st place, Aptos Hack Singapore" },
      { value: 26, prefix: "$", suffix: "K", label: "1st place, Solana Speedrun Game Jam" },
      { value: 25, prefix: "$", suffix: "K", label: "1st place, Solana Bonkathon" },
      { value: 10, prefix: "$", suffix: "K", label: "Protocol Labs dev grants" },
      { value: 8, prefix: "$", suffix: "K", label: "Algorand Build-a-Bull Hackathon" },
      { value: 6, prefix: "$", suffix: "K", label: "Solana Foundation India grant, via Superteam India" },
      { value: 250, prefix: "$", suffix: "K+", label: "equity-free funding from 15+ wins and grants" },
    ],
    mediaLayout: "carousel",
    media: [
      {
        kind: "photo",
        src: "/media/aptos-hack-singapore-stage.jpg",
        alt: "Elio on stage presenting IntoTheVerse and its team on a big screen, with sponsor logos on either side.",
        caption: "Presenting IntoTheVerse at Aptos Hack Singapore, 2023",
      },
      {
        kind: "photo",
        src: "/media/aptos-hack-singapore-venue.jpg",
        alt: "Teams at laptops in a large dark hall under a glowing Hack Singapore sign.",
        caption: "The hall at Aptos Hack Singapore, 2023",
      },
      {
        kind: "photo",
        src: "/media/pitching-intrant-inferis.jpg",
        alt: "Elio at his desk with the Intrant Inferis logo on the monitor behind him.",
        caption: "Pitching Intrant Inferis",
      },
      {
        kind: "photo",
        src: "/media/team-zaanse-schans.jpg",
        alt: "Elio and two teammates waving in front of a windmill.",
        caption: "IntoTheVerse team trip, Zaanse Schans, 2023",
      },
      {
        kind: "photo",
        src: "/media/breakpoint-team.jpg",
        alt: "The IntoTheVerse team with other builders under the lights at Solana Breakpoint.",
        caption: "With the team at Solana Breakpoint, Amsterdam, 2023",
      },
      {
        kind: "photo",
        src: "/media/breakpoint-panel.jpg",
        alt: "Elio speaking on stage at Solana Breakpoint.",
        caption: "On a builders' panel at Breakpoint 2023",
      },
      {
        kind: "photo",
        src: "/media/intrant-inferis-breakpoint-booth.jpg",
        alt: "The Intrant Inferis booth: a banner, game T-shirts, stickers, a tablet feedback form and a laptop showing the game's logo.",
        caption: "Our Intrant Inferis booth at Breakpoint 2023, getting feedback from players",
      },
      {
        kind: "photo",
        src: "/media/web3-gaming-week.jpg",
        alt: "Elio standing next to a Web3 Gaming Week banner with another builder.",
        caption: "Web3 Gaming Week, 2023",
      },
    ],
    links: [
      { label: "Breakpoint showcase on X", href: "https://x.com/IntrantInferis/status/1722908523082682508" },
      { label: "Intrant Inferis demo", href: "https://x.com/IntrantInferis/status/1800423242961662334" },
      { label: "MetaMeadow contracts", href: "https://github.com/IntoTheVerse/IntoTheVerse-Celo-Contracts" },
    ],
  },
  {
    id: "launch",
    split: "Launch",
    when: "Jan 2025",
    title: "Cryptara Conquest goes live",
    feature: true,
    gold: true,
    story: [
      "In January 2025, we launched Cryptara Conquest in the browser on Eclipse mainnet. It's a survival shooter that runs fully on-chain, with a Unity client, Rust programs written with Anchor, and MagicBlock Ephemeral Rollups to keep gameplay moving in real time. I led the Unity client and game design.",
      "Getting a game live is different from building one for a demo. Once people are playing, the numbers start telling you what happened beyond the launch itself. Cryptara Conquest reached the figures below in its first six weeks.",
      "Those results gave us something concrete to build on. But I didn't want the game to stop at the browser. The next challenge was getting it onto phones, making the underlying tools work better, and fixing the problems that showed up along the way.",
    ],
    stats: [
      { value: 13, suffix: "K+", label: "unique players" },
      { value: 65, suffix: "K+", label: "game sessions" },
      { value: 500, suffix: "K+", label: "collectibles minted" },
      { value: 2, suffix: "M+", label: "on-chain transactions" },
      { value: 80, prefix: "$", suffix: "K", label: "revenue" },
    ],
    media: [
      {
        kind: "video",
        src: "/media/cryptara-gameplay.mp4",
        poster: "/media/cryptara-gameplay-poster.jpg",
        alt: "Cryptara Conquest gameplay: a pixel-art hero fights through a dungeon on a phone.",
        caption: "Cryptara Conquest gameplay",
      },
      {
        kind: "photo",
        src: "/media/cryptara-cover.jpg",
        alt: "Cryptara Conquest cover art: three pixel-art fighters with guns walk toward a glowing doorway under the game's logo.",
        caption: "Cryptara Conquest cover art",
      },
      {
        kind: "photo",
        src: "/media/da-nang-booth.jpg",
        alt: "A visitor looks at the Cryptara Conquest booth, with the game on screen.",
        caption: "Our booth at Solana Summit, Da Nang, 2025",
      },
    ],
  },
  {
    id: "mobile",
    split: "Mobile and open source",
    when: "2026",
    title: "Taking the game further, fixing the foundations",
    story: [
      "In June 2026, Cryptara Conquest came to Android through the Solana dApp Store for Seeker. Getting it there meant dealing with problems below the game itself, so I worked on those in the open. I made four merged contributions to MagicBlock's Solana.Unity-SDK, bringing the Solana Mobile Stack natively into Unity and putting me 4th among the repository's contributors.",
      "I also had to fix a serious problem in the game. A mainnet bug had corrupted 94% of legacy session accounts. I fixed the bug, restored the leaderboard entries it had damaged, and formally verified the program's safety rules with more than 100 theorems. Shipping the game was one part of the job; making the systems underneath it more dependable was another.",
      "We also shipped Sushi Nads that year, a cooking game on Monad where every delivery is scored on-chain. I wrote its contracts, gasless backend and Unity web3 layer. Between the game, the mobile work and the open-source contributions, I was spending as much time on the foundations as on what players could see.",
      "Eventually, I wanted to put all of those skills into a project I could shape end to end. That brought me to Terrace Social.",
    ],
    articles: [
      {
        title: "Building Cryptara Conquest: why we went all in on Solana Mobile",
        url: "https://x.com/CryptaraConq/status/2077102823347720420",
        author: "CryptaraConq",
        date: "2026-07-14T18:47:58Z",
        cover: "/media/article-all-in-on-solana-mobile.jpg",
        blurb: "Why mobile is where on-chain games actually win, and what that meant for how we built Cryptara Conquest.",
      },
    ],
    stats: [
      { value: 1000, suffix: "+", label: "players on Seeker" },
      { value: 13000, suffix: "+", label: "hours played" },
      { value: 367, suffix: "K+", label: "on-chain transactions" },
    ],
    mediaLayout: "carousel",
    media: [
      {
        kind: "photo",
        src: "/media/building-cryptara-tavern.jpg",
        alt: "A hand holding a phone showing the Cryptara Conquest tavern, with the Unity editor on the monitor behind.",
        caption: "Building Cryptara Conquest",
      },
      {
        kind: "video",
        src: "/media/sushi-nads-trailer.mp4",
        poster: "/media/sushi-nads-trailer-poster.jpg",
        alt: "Sushi Nads trailer: cartoon chefs, a mouse, a pig, a monkey and a purple character, cook sushi in a busy kitchen.",
        caption: "Sushi Nads, live at sushinads.fun",
      },
      {
        kind: "photo",
        src: "/media/fan-playing-cryptara.jpg",
        alt: "A phone running Cryptara Conquest beside a burger in a takeaway box.",
        caption: "A player's lunch break with Cryptara Conquest",
      },
      {
        kind: "photo",
        src: "/media/fan-playing-cryptara-dog.jpg",
        alt: "A phone running Cryptara Conquest on a bed, with a fluffy white dog lying beside it.",
        caption: "Cryptara Conquest, with company",
      },
      {
        kind: "video",
        src: "/media/seeker-pass.mp4",
        poster: "/media/seeker-pass-poster.jpg",
        alt: "The glowing Cryptara Conquest Seeker Pass card turning in the dark.",
        caption: "The Cryptara Conquest Seeker Pass",
      },
    ],
    links: [
      { label: "SDK contributions on X", href: "https://x.com/ElioCodes/status/2046933417737203760" },
      { label: "Play Sushi Nads", href: "https://sushinads.fun" },
    ],
  },
  {
    id: "terrace",
    split: "Terrace Social",
    when: "Apr 2026",
    title: "Building Terrace Social on my own",
    story: [
      "Terrace Social is a social app for football fans and their friends. You post a take in a match chat, and it becomes a market your mates can back or fade, alongside 1v1 challenges, parlays and private leagues. I'm building the whole thing myself, from the Solidity contracts and Chainlink settlement to the app.",
      "I also published terrace-mcp, an open-source server that lets two people's AI assistants bet each other on a match, straight from the terminal. It's another way to explore what happens when familiar conversations become something software can act on.",
      "After years of building games with a team, working across chains and dealing with everything from game design to backend infrastructure, I'm putting that experience into a product of my own. There's still plenty to build, and I'm enjoying having to work through every layer of it.",
      "In November 2026, Terrace Social received an honorable mention in the Social, Attention & Culture track at Metropolis, Monad's global hackathon, which drew 885 teams from 76 countries. Alchemy also named it one of the best projects using Alchemy.",
      "Alongside Terrace, I entered the NEAR Hackathon in November 2026. That's the next split.",
    ],
    facts: [
      "Honorable mention, Social, Attention & Culture track, Monad Metropolis, 2026",
      "One of Alchemy's best projects using Alchemy at Metropolis",
    ],
    stats: [
      { value: 340, suffix: "+", label: "markets created in the first 2 weeks" },
      { value: 1650, suffix: "+", label: "on-chain transactions" },
      { value: 7, label: "private leagues" },
    ],
    mediaLayout: "carousel",
    media: [
      {
        kind: "video",
        src: "/media/terrace-called-it.mp4",
        poster: "/media/terrace-called-it-poster.jpg",
        alt: "A match chat where one friend's call comes true, and Terrace Social turns it into a win.",
        caption: "Called it",
        sound: true,
      },
      {
        kind: "video",
        src: "/media/terrace-claude-v-claude.mp4",
        poster: "/media/terrace-claude-v-claude-poster.jpg",
        alt: "Two Claude chats betting each other on a football match through terrace-mcp.",
        caption: "Claude v Claude: AI assistants betting each other with terrace-mcp",
        sound: true,
      },
      {
        kind: "video",
        src: "/media/terrace-points.mp4",
        poster: "/media/terrace-points-poster.jpg",
        alt: "Terrace Points explained: rewards for playing, points for posting takes, and double points.",
        caption: "Terrace Points",
        sound: true,
      },
      {
        kind: "video",
        src: "/media/terrace-app-tour.mp4",
        poster: "/media/terrace-app-tour-poster.jpg",
        alt: "A tour of the Terrace Social app: passkey sign-in, backing a price, following fans, 1v1 challenges, private leagues and Chainlink settlement.",
        caption: "A quick tour of the app",
      },
      {
        kind: "video",
        src: "/media/terrace-any-take.mp4",
        poster: "/media/terrace-any-take-poster.jpg",
        alt: "An animation showing a chat message turning into a market that friends back or fade, settled by Chainlink.",
        caption: "How a take becomes a market",
      },
    ],
    links: [
      { label: "Play Terrace", href: "https://play.terrace.social" },
      { label: "Terrace demo", href: "https://x.com/ElioCodes/status/2112883327279796585" },
      { label: "Metropolis winners", href: "https://x.com/monad/status/2120551113610953111" },
      { label: "terrace-mcp on npm", href: "https://www.npmjs.com/package/terrace-mcp" },
      { label: "terrace-mcp on GitHub", href: "https://github.com/lopeselio/terrace-mcp" },
    ],
  },
  {
    id: "near",
    split: "NEAR Hackathon",
    when: "Nov 2026",
    title: "Nine games and a marketing protocol for one hackathon",
    story: [
      "In November 2026, I entered the NEAR Hackathon with two submissions. The first was NEAR Arcade: nine browser games, each with its own contract on NEAR testnet, behind one arcade page that reads every high score live from the chain.",
      "The games share one idea. On-chain games usually show players the chain, with wallet pop-ups, gas and seed phrases, and hide the parts players would want proven. I flipped that. You start as a guest with no wallet. Hidden moves, secret rolls and boards are committed on-chain before play and opened afterwards, so anyone can check a finished match. The AI rivals hold their own NEAR accounts, with keys that limit what they can spend.",
      "They range from Sushi Sabotage, a kitchen race with secret sabotage, to Fogwater, a sea battle where every hit or miss is proven against your sealed fleet, and Parkwright, a theme-park builder whose guests are AI agents with wallets.",
      "The second was Signalfire. A startup launches an attention token, and 2% of every trade goes into a marketing treasury the founders can't pocket. Creators bid in sealed auctions to run campaigns, token holders vote on which bid to fund, and the creator is paid only as new buyers arrive. It runs on NEAR testnet with no real money, and the token is not equity.",
      "In the same weeks I was building something quite different: AI that runs on your own device and talks to other devices directly. That's the next split.",
    ],
    facts: [
      "9 games, each with its own NEAR testnet contract",
      "57 AI agent accounts, each limited to capped, single-contract keys",
      "Every finished match can be re-checked against its contract",
      "Signalfire: live on NEAR testnet, no real money",
    ],
    mediaLayout: "carousel",
    media: [
      {
        kind: "video",
        src: "/media/near-arcade-trailer.mp4",
        poster: "/media/near-arcade-trailer-poster.jpg",
        alt: "The NEAR Arcade trailer: a neon arcade sign, then clips of the nine games and the arcade page reading scores from NEAR testnet.",
        caption: "NEAR Arcade: nine games, one arcade",
        sound: true,
      },
      {
        kind: "video",
        src: "/media/signalfire-hype.mp4",
        poster: "/media/signalfire-hype-poster.jpg",
        alt: "The Signalfire video: how trading fees fill a marketing fund, creators bid privately, holders vote, and creators are paid per new buyer.",
        caption: "Signalfire: attention becomes a marketing budget",
        sound: true,
      },
      {
        kind: "photo",
        src: "/media/near-arcade-lineup.jpg",
        alt: "The NEAR Arcade sign above a row of nine arcade cabinets, one for each game.",
        caption: "Nine games, nine contracts",
      },
      {
        kind: "photo",
        src: "/media/near-arcade-fogwater.jpg",
        alt: "Fogwater: two grids of ships at sea, with a miss marked on the player's waters.",
        caption: "Fogwater: every hit or miss is proven",
      },
      {
        kind: "photo",
        src: "/media/near-arcade-parkwright.jpg",
        alt: "Parkwright: a theme park with a roller coaster and crowds of guests, and a terminal asking an AI manager to build a coaster.",
        caption: "Parkwright: a park whose guests are AI agents",
      },
      {
        kind: "photo",
        src: "/media/near-arcade-kraterra.jpg",
        alt: "Kraterra: blocky green hills with two artillery pieces and a panel of munitions.",
        caption: "Kraterra: voxel artillery duels",
      },
      {
        kind: "photo",
        src: "/media/near-arcade-tracks.jpg",
        alt: "The arcade page with a row of hackathon track buttons; the NFTs track is selected and two cabinets are lit.",
        caption: "The arcade lights up the games behind each hackathon track",
      },
      {
        kind: "photo",
        src: "/media/signalfire-fund.jpg",
        alt: "A Signalfire screen: live trades on the left and a marketing fund of $47,790 in trading fees on the right.",
        caption: "Signalfire: 2% of every trade goes to the marketing fund",
      },
      {
        kind: "photo",
        src: "/media/signalfire-paid-per-buyer.jpg",
        alt: "A Signalfire screen: three payouts of $4,000 marked paid, and a receipt for 900 new buyers.",
        caption: "Signalfire: creators are paid per new buyer",
      },
    ],
    links: [
      { label: "Play NEAR Arcade", href: "https://arcade.lopeselio.online" },
      { label: "NEAR Arcade on GitHub", href: "https://github.com/lopeselio/near-arcade" },
      { label: "NEAR Arcade thread on X", href: "https://x.com/ElioCodes/status/2121670480729952296" },
      { label: "Signalfire", href: "https://signalfire.lopeselio.online" },
      { label: "Signalfire on GitHub", href: "https://github.com/lopeselio/signalfire" },
      { label: "Signalfire thread on X", href: "https://x.com/SignalFire_/status/2121686395798671723" },
    ],
  },
  {
    id: "p2p",
    split: "P2P & Private AI",
    when: "Nov 2026",
    title: "AI that stays on your device, and talks peer to peer",
    story: [
      "Peer-to-peer systems have interested me since university, when my research paper built pay-as-you-watch video streaming on Ethereum and IPFS. In November 2026 I came back to them from a new direction: AI that runs on your own laptop or phone.",
      "Most AI apps send your words, voice and files to someone else's server. I wanted to see how far you can get without one. I came across Tether QVAC at a hackathon, started building on it, and kept reaching for Holepunch's modules: Hyperswarm to find peers, Hyperdrive and Corestore to share files, and Bare to run the same networking code inside an iPhone app.",
      "That turned into five open-source projects. qvac-seed shares AI models as pear:// links, with every file checked against its SHA-256 as it streams. Pocket Tune fine-tunes a small model on your own notes, on your own device, and shares only the result. Babel Room gives live captions across languages with no server: each device does its own speech recognition and translation, so audio never leaves it. Wallet Guardian explains a transaction before you sign it, and CI Doctor finds why a CI run failed, both with rules making the decision and a local model only explaining it.",
      "What keeps me interested is how much the design changes once there is no server to trust. Every peer is a stranger, so every message is size-capped, validated and rate-limited. A room code is hashed into a topic, so the code itself is never announced. My favourite moment was watching an iPhone and a Mac caption each other in the same Babel Room, each translating for itself.",
      "This is the current split, not the finish line. The projects below are the rest of the run: the things I've shipped, the tools I've worked on, and the work that led me here.",
    ],
    facts: [
      "5 open-source projects on Tether QVAC, Apache-2.0",
      "Models run on your own laptop or phone",
      "Peers connect directly over Hyperswarm, end-to-end encrypted",
      "Pocket Tune and Babel Room tested on an iPhone 13 Pro Max",
    ],
    mediaLayout: "carousel",
    media: [
      {
        kind: "video",
        src: "/media/qvac-ui-demo.mp4",
        poster: "/media/qvac-ui-demo-poster.jpg",
        alt: "A screen recording of qvac-seed, Pocket Tune and Babel Room running on one Mac.",
        caption: "qvac-seed, Pocket Tune and Babel Room, recorded live on one Mac",
        sound: true,
      },
      {
        kind: "video",
        src: "/media/holepunch-explainer.mp4",
        poster: "/media/holepunch-explainer-poster.jpg",
        alt: "An explainer video that walks through the Holepunch stack one layer at a time, from UDX up to Bare.",
        caption: "The Holepunch stack, layer by layer",
        sound: true,
      },
      {
        kind: "photo",
        src: "/media/qvac-peek-babel-room.jpg",
        alt: "Two Babel Room windows side by side: Ana set to Spanish and Ben set to English, both in the same room.",
        caption: "Babel Room: each device translates for itself",
      },
      {
        kind: "photo",
        src: "/media/qvac-peek-pocket-tune.jpg",
        alt: "Pocket Tune's data step: 49 training examples, nothing sensitive found, and the prompts and answers the model will learn from.",
        caption: "Pocket Tune: scrubs your data before anything trains",
      },
      {
        kind: "photo",
        src: "/media/qvac-peek-seed.jpg",
        alt: "Two terminals: one publishes an adapter file and prints a pear:// link, the other lists the same file from that link.",
        caption: "qvac-seed: a local AI model shared as a pear:// link",
      },
      {
        kind: "photo",
        src: "/media/qvac-peek-wallet-guardian.jpg",
        alt: "Wallet Guardian: a transaction as the wallet shows it on the left, and on the right a plain reading, send 250 USDT to Alice, with no red flags found.",
        caption: "Wallet Guardian: read it in plain words before you sign",
      },
      {
        kind: "photo",
        src: "/media/qvac-peek-ci-doctor.jpg",
        alt: "CI Doctor: a box to paste a CI log, with sample failures to try and a note that logs stay in the browser.",
        caption: "CI Doctor: why CI failed, diagnosed in your browser",
      },
    ],
    links: [
      { label: "All five projects", href: "https://qvac.lopeselio.online" },
      { label: "Babel Room", href: "https://babel-room.qvac.lopeselio.online" },
      { label: "Pocket Tune", href: "https://pocket-tune.qvac.lopeselio.online" },
      { label: "qvac-seed", href: "https://seed.qvac.lopeselio.online" },
      { label: "Wallet Guardian", href: "https://wallet-guardian.qvac.lopeselio.online" },
      { label: "CI Doctor", href: "https://ci-doctor.qvac.lopeselio.online" },
    ],
  },
];

/** Sections after the story that also get a split in the timer and a checkpoint on the course. */
export const extraSplits: Pick<Chapter, "id" | "split" | "when">[] = [
  { id: "work", split: "Code", when: "2018–26" },
  { id: "moments", split: "Off the clock", when: "Life" },
  { id: "contact", split: "What's next", when: "Now" },
];

export type Work = { name: string; what: string; year: string; links: Link[] };

/** The full index of projects, shown after the story. Newest first. */
export const work: Work[] = [
  {
    name: "Two Sides",
    what: "A two-minute daily game about empathy: pick your side of today's divide, then guess what the other side really thinks. Live on the App Store",
    year: "2026",
    links: [
      { label: "About", href: "/two-sides" },
      { label: "App Store", href: "https://apps.apple.com/app/id6848215522" },
    ],
  },
  {
    name: "SolanaCloud",
    what: "Private AI inference in confidential VMs: every answer carries a signed receipt, and a Solana program pays operators only for receipts it verifies",
    year: "2026",
    links: [
      { label: "Open SolanaCloud", href: "https://solanacloud.dev" },
      { label: "GitHub", href: "https://github.com/lopeselio/solanacloud" },
    ],
  },
  {
    name: "Exit Value",
    what: "What your Solana wallet is really worth on the way out: slippage-adjusted exit value for long-tail tokens, trap radar and a safe exit plan",
    year: "2026",
    links: [
      { label: "Try it", href: "https://exit-value-seven.vercel.app" },
      { label: "Write-up", href: "/blogs/exit-value" },
      { label: "GitHub", href: "https://github.com/lopeselio/exit-value" },
    ],
  },
  {
    name: "Terrace on Solana",
    what: "Terrace ported to Solana, with an open resolution layer for prediction markets and an MCP server so AI agents can bet each other",
    year: "2026",
    links: [
      { label: "Play", href: "https://solana.terrace.social" },
      { label: "GitHub", href: "https://github.com/lopeselio/terrace-solana" },
      { label: "Resolver", href: "https://github.com/lopeselio/terrace-resolver" },
      { label: "MCP", href: "https://www.npmjs.com/package/terrace-solana-mcp" },
      { label: "Thread", href: "https://x.com/ElioCodes/status/2130387628696666536" },
    ],
  },
  {
    name: "Punnet",
    what: "Baskets of real tokenized stocks on Base: buy one with USDC, borrow against it on weekends, or describe your own and let Claude draft it",
    year: "2026",
    links: [
      { label: "Open Punnet", href: "https://punnet.lopeselio.online" },
      { label: "GitHub", href: "https://github.com/lopeselio/base-stocks" },
    ],
  },
  {
    name: "FleetGoa",
    what: "Booking software for car-rental businesses in Goa, now inviting its first partners",
    year: "2026",
    links: [
      { label: "Build for Goa", href: "/buildforgoa" },
      { label: "WhatsApp", href: "https://wa.me/919370610551" },
      { label: "Instagram", href: "https://www.instagram.com/lopeselio_/" },
    ],
  },
  {
    name: "ringstack",
    what: "Open-source private payments on Solana, built on Helius Privacy: payment requests, receipts and proofs, a webhook daemon and private payroll",
    year: "2026",
    links: [
      { label: "Docs", href: "https://lopeselio.github.io/ringstack/" },
      { label: "GitHub", href: "https://github.com/lopeselio/ringstack" },
    ],
  },
  {
    name: "NEAR Arcade",
    what: "Nine browser games on NEAR testnet with AI rivals that hold their own accounts, and matches anyone can re-check",
    year: "2026",
    links: [
      { label: "Play", href: "https://arcade.lopeselio.online" },
      { label: "GitHub", href: "https://github.com/lopeselio/near-arcade" },
      { label: "Thread", href: "https://x.com/ElioCodes/status/2121670480729952296" },
    ],
  },
  {
    name: "Signalfire",
    what: "Attention tokens on NEAR testnet: trading fees fund marketing campaigns that pay creators per new buyer",
    year: "2026",
    links: [
      { label: "Try it", href: "https://signalfire.lopeselio.online" },
      { label: "GitHub", href: "https://github.com/lopeselio/signalfire" },
      { label: "Thread", href: "https://x.com/SignalFire_/status/2121686395798671723" },
    ],
  },
  {
    name: "Pocket Tune",
    what: "Fine-tune a small AI model on your own notes, on your phone or laptop, with Tether QVAC",
    year: "2026",
    links: [
      { label: "Project page", href: "https://pocket-tune.qvac.lopeselio.online/" },
      { label: "GitHub", href: "https://github.com/lopeselio/qvac-pocket-tune" },
    ],
  },
  {
    name: "Babel Room",
    what: "Live captions across languages with no server, transcribed and translated on each phone",
    year: "2026",
    links: [
      { label: "Project page", href: "https://babel-room.qvac.lopeselio.online/" },
      { label: "GitHub", href: "https://github.com/lopeselio/qvac-babel-room" },
    ],
  },
  {
    name: "Wallet Guardian",
    what: "Explains a transaction before you sign it and stops wallet-drain scams",
    year: "2026",
    links: [
      { label: "Demo", href: "https://wallet-guardian.qvac.lopeselio.online/" },
      { label: "npm", href: "https://www.npmjs.com/package/qvac-wallet-guardian" },
      { label: "GitHub", href: "https://github.com/lopeselio/qvac-wallet-guardian" },
    ],
  },
  {
    name: "CI Doctor",
    what: "Finds why a CI run failed and tells real failures from flaky ones",
    year: "2026",
    links: [
      { label: "Try it", href: "https://ci-doctor.qvac.lopeselio.online/" },
      { label: "GitHub", href: "https://github.com/lopeselio/qvac-ci-doctor" },
    ],
  },
  {
    name: "qvac-seed",
    what: "Share local AI models peer-to-peer as pear:// links, checked on every download",
    year: "2026",
    links: [
      { label: "Project page", href: "https://seed.qvac.lopeselio.online/" },
      { label: "GitHub", href: "https://github.com/lopeselio/qvac-seed" },
    ],
  },
  {
    name: "Terrace Social",
    what: "Social app for football fans: takes become markets that friends back or fade, settled on-chain through Chainlink",
    year: "2026",
    links: [
      { label: "Play", href: "https://play.terrace.social" },
      { label: "Demo", href: "https://x.com/ElioCodes/status/2112883327279796585" },
      { label: "X", href: "https://x.com/terrace_social" },
    ],
  },
  {
    name: "terrace-mcp",
    what: "MCP server that lets AI assistants bet each other on football",
    year: "2026",
    links: [
      { label: "npm", href: "https://www.npmjs.com/package/terrace-mcp" },
      { label: "GitHub", href: "https://github.com/lopeselio/terrace-mcp" },
    ],
  },
  {
    name: "Solana.Unity-SDK",
    what: "Open-source contributions bringing the Solana Mobile Stack into Unity",
    year: "2026",
    links: [{ label: "Thread", href: "https://x.com/ElioCodes/status/2046933417737203760" }],
  },
  {
    name: "Sushi Nads",
    what: "Cooking game on Monad with gasless play and on-chain scoring",
    year: "2026",
    links: [
      { label: "Play", href: "https://sushinads.fun" },
      { label: "X", href: "https://x.com/sushinads" },
    ],
  },
  {
    name: "Cryptara Conquest",
    what: "Fully on-chain survival shooter on Solana and Eclipse",
    year: "2025",
    links: [
      { label: "X", href: "https://x.com/CryptaraConq" },
    ],
  },
  {
    name: "Alpha Streams and BlockStory",
    what: "Pay-per-answer crypto research with x402 on Solana, then Base",
    year: "2025",
    links: [
      { label: "Demo", href: "https://x.com/ElioCodes/status/1988504036996510063" },
      { label: "GitHub", href: "https://github.com/lopeselio/mallory/tree/alpha-streams-mallory-x402" },
      { label: "BlockStory", href: "https://github.com/lopeselio/blockstory-pay" },
    ],
  },
  {
    name: "Sigil",
    what: "On-chain gaming platform for Aptos: leaderboards, achievements, quests and gasless play, with a TypeScript SDK",
    year: "2025",
    links: [
      { label: "Console", href: "https://sigil-aptos-web-petra.vercel.app" },
      { label: "GitHub", href: "https://github.com/lopeselio/aptos-sigil" },
    ],
  },
  {
    name: "Intrant Inferis",
    what: "Story-driven dungeon RPG for mobile on Solana",
    year: "2024",
    links: [
      { label: "Demo", href: "https://x.com/IntrantInferis/status/1800423242961662334" },
      { label: "Backend", href: "https://github.com/IntoTheVerse/Intrant-Inferis-NodeJS" },
      { label: "X", href: "https://x.com/IntrantInferis" },
    ],
  },
  {
    name: "MetaMeadow Boomtown",
    what: "Town builder on Celo that retires real carbon credits",
    year: "2024",
    links: [
      { label: "Contracts", href: "https://github.com/IntoTheVerse/IntoTheVerse-Celo-Contracts" },
      { label: "X", href: "https://x.com/MetaBoomtown" },
    ],
  },
  {
    name: "LightningCELO",
    what: "Pay-by-the-second salary and subscription streams on Celo",
    year: "2022",
    links: [
      { label: "GitHub", href: "https://github.com/lopeselio/LightningCELO-EthCC" },
      { label: "Demo", href: "https://youtu.be/R0f7ebKkzVw" },
    ],
  },
  {
    name: "NiftySubs",
    what: "Pay-as-you-watch live streaming with Superfluid money streams, built at ETHGlobal HackMoney",
    year: "2021",
    links: [{ label: "Paper", href: "https://doi.org/10.1007/s11276-022-03009-6" }],
  },
  {
    name: "DAOInsure",
    what: "Crop insurance run by a DAO, with a custom Chainlink weather oracle",
    year: "2021",
    links: [],
  },
];

/** Photos from outside work, shown in the 3D ring before the contact section. */
/** A group of things shown as a card in "Away from the keyboard". */
export type AfkGroup = {
  title: string;
  emoji: string;
  paragraphs?: string[];
  /** Line shown just before the list. */
  listIntro?: string;
  /** label is shown bold (a place) or in italics (a book title) depending on `listStyle`. */
  list?: { label: string; text?: string }[];
  listStyle?: "places" | "books";
  after?: string[];
};

export const afk = {
  subtitle: "Different worlds, same curiosity.",
  intro: [
    "I grew up in Goa, and I like exploring places beyond it. From Italian architecture and football matches to Barcelona's Gothic Quarter, cold mountain stays in Switzerland, Lisbon's food and wine, and the Dutch countryside's breweries, I enjoy getting to know a place beyond its tourist checklist. Dubai is a bit of everything.",
    "When I'm not travelling, I'm usually building something, reading about how people build things, or playing games that have absolutely nothing to do with productivity.",
  ],
  groups: [
    {
      title: "Out exploring",
      emoji: "🌍",
      listStyle: "places",
      list: [
        { label: "Goa", text: "Home. Where the story started." },
        { label: "Italy", text: "Naples, Milan and Florence. History, architecture and football matches." },
        { label: "Spain", text: "Barcelona. Exploring the city's history, getting lost in the Gothic Quarter, eating well and, of course, football." },
        { label: "Switzerland", text: "Geneva and cold mountain stays." },
        { label: "Portugal", text: "Lisbon, good food and wine." },
        { label: "The Netherlands", text: "Amsterdam, the countryside and brewery visits." },
        { label: "Singapore", text: "Green city streets and gardens everywhere." },
        { label: "Thailand", text: "Beaches and green, laid-back cities." },
        { label: "Dubai", text: "A little bit of everything." },
      ],
    },
    {
      title: "On my bookshelf",
      emoji: "📚",
      paragraphs: [
        "I tend to gravitate towards business stories, biographies, money, psychology and the occasional work of fiction. I like seeing how people think, how companies grow, and what happens behind the success stories.",
      ],
      listIntro: "A few books on my shelf:",
      listStyle: "books",
      list: [
        { label: "Losing My Virginity", text: "Richard Branson" },
        { label: "The Everything Store: Jeff Bezos and the Age of Amazon" },
        { label: "Steve Jobs", text: "Walter Isaacson" },
        { label: "The Psychology of Money", text: "Morgan Housel" },
        { label: "You've Reached Sam", text: "Dustin Thao" },
        { label: "Inside Coca-Cola", text: "Neville Isdell" },
        { label: "Measure What Matters", text: "John Doerr" },
      ],
    },
    {
      title: "Still a player",
      emoji: "🎮",
      paragraphs: [
        "I build games, but I still enjoy being on the other side of the screen.",
        "From FIFA and the Need for Speed: Most Wanted series to GTA, Zooba Mobile, Rise of Nations and Apex Legends, my gaming tastes cover football, racing, open worlds, strategy and competitive shooters.",
        "Somewhere between building games and playing them, I never really stopped being a player.",
      ],
    },
    {
      title: "Outside the screen",
      emoji: "⚽",
      paragraphs: [
        "Football, cricket, running, swimming and strength training give me a reason to step away from the keyboard. And some of the best downtime is much simpler: spending time with family and pets, watching a horror film or animation, or getting lost in a good story.",
        "Not every hour needs to be productive. Some just need to be fun.",
      ],
    },
    {
      title: "Learning languages",
      emoji: "🗣️",
      paragraphs: [
        "I'm learning Spanish and Portuguese on Duolingo, a few lessons at a time. Barcelona and Lisbon left me wanting to order, chat and follow the football in the local language, not just point at menus.",
      ],
    },
  ] as AfkGroup[],
};

export const moments: Media[] = [
  { kind: "photo", src: "/media/travel-amalfi.jpg", alt: "Elio taking a selfie above the colourful houses of Positano and the sea.", caption: "Amalfi Coast, Italy" },
  { kind: "photo", src: "/media/travel-rome.jpg", alt: "Elio in sunglasses and a beanie in front of the Colosseum.", caption: "Rome, 2023" },
  { kind: "photo", src: "/media/travel-jordaan.jpg", alt: "Elio standing by bikes on a canal bridge in Amsterdam.", caption: "The Jordaan, Amsterdam, 2023" },
  { kind: "photo", src: "/media/travel-dubai-desert.jpg", alt: "Elio silhouetted on a sand dune at sunset.", caption: "Desert safari, Dubai, 2024" },
  { kind: "photo", src: "/media/travel-netherlands.jpg", alt: "Elio by a lake in front of Dutch windmills.", caption: "The Netherlands, 2024" },
  { kind: "photo", src: "/media/travel-kazan-cathedral.jpg", alt: "Elio in front of a domed colonnade at dusk.", caption: "St Petersburg" },
  { kind: "photo", src: "/media/travel-hermitage.jpg", alt: "Elio on a white and gold palace staircase.", caption: "St Petersburg" },
  { kind: "photo", src: "/media/travel-tea-gardens.jpg", alt: "Elio crossing a rope bridge in front of green tea gardens.", caption: "Among the tea gardens" },
  { kind: "photo", src: "/media/riding-goa.jpg", alt: "Elio on a motorbike on an old iron bridge surrounded by palm trees.", caption: "Riding in Goa" },
  { kind: "photo", src: "/media/workshop-goa.jpg", alt: "Elio teaching with a microphone in front of a projected smart contract.", caption: "Teaching a smart contract workshop at The King's School, Goa" },
  { kind: "photo", src: "/media/gym.jpg", alt: "Elio loading weight plates onto a bar in the gym.", caption: "Fitness" },
  { kind: "photo", src: "/media/web3-gaming-week.jpg", alt: "Elio next to a Web3 Gaming Week banner.", caption: "Web3 Gaming Week, 2023" },
  { kind: "photo", src: "/media/breakpoint-team.jpg", alt: "A group of builders at Solana Breakpoint.", caption: "Breakpoint, 2023" },
  { kind: "photo", src: "/media/flori-retreat.jpg", alt: "Founders talking at a retreat.", caption: "Catalonia, 2022" },
];

export const closing = {
  title: "The run isn't finished",
  body: "I've spent the last few years learning how to build, ship and keep products running, first with a team and now on my own. I'm looking for my next role in software development: full-stack web and mobile apps, and blockchain-based consumer and DeFi applications. If you're hiring, investing, or building something nearby, I'd like to hear from you.",
};
