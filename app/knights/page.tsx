"use client"

import Image from "next/image"
import Link from "next/link"
import { Shield, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import SectionDivider from "@/components/section-divider"
import { KnightCard } from "@/components/knight-card"
import JoinCommunity from "@/components/join-community"

// Import the useScrollTop hook
import { useScrollTop } from "@/hooks/use-scroll-top"

// Extended knight type with additional information
type Knight = {
  id: number
  name: string
  role: string
  image: string
  description: string
  twitter?: string
  topGenres?: string[]
  topWeb2Games?: string[]
  topWeb3Games?: string[]
  topMemory?: string
}

export default function KnightsPage() {
  // Use our custom hook to scroll to top on mount
  useScrollTop()

  // Update the knights array with the new images and information
  const knights: Knight[] = [
    {
      id: 1,
      name: "KGlimited",
      role: "Founder",
      image: "/images/knights/knight-1.png",
      description:
        "A veteran in the web3 gaming space with expertise in community building and strategic partnerships.",
      twitter: "https://x.com/kg_limited",
      topGenres: ["Adventure", "RPG", "Shooters"],
      topWeb2Games: ["Oblivion", "Skyrim", "Fallout 3"],
      topWeb3Games: ["Ravenquest", "Off The Grid", "Shatterline"],
      topMemory:
        "Grinding daily in voice chats with the Wardens to defeat the unbeatable raid in Gran Saga: Unlimited, the first team to do so.",
    },
    {
      id: 2,
      name: "tri__",
      role: "Knight",
      image: "/images/knights/knight-2.png",
      description: "Specializes in game mechanics analysis and providing detailed feedback for game improvements.",
    },
    {
      id: 3,
      name: "vpowerv",
      role: "Knight",
      image: "/images/knights/knight-3.png",
      description: "Provides technical insights on blockchain integration and smart contract implementation.",
    },
    {
      id: 4,
      name: "Squid",
      role: "Royal Guard",
      image: "/images/knights/knight-4.png",
      description: "Oversees community engagement and ensures members have a positive and enriching experience.",
      twitter: "https://x.com/S7UID",
      topGenres: ["Shooters", "Survival", "Horror"],
      topWeb2Games: ["Cyberpunk 2077", "Gears of War", "DayZ"],
      topWeb3Games: ["Kuroro Beasts", "Pixels", "The Beacon"],
      topMemory:
        "Back in the day when Black ops 2 was just about a year old I held number 1 in the world for score per minute on TDM for a few days using nothing but a ballista",
    },
    {
      id: 5,
      name: "blitz7622",
      role: "Royal Guard",
      image: "/images/knights/knight-5.png",
      description: "Leads content creation and strategy for game guides, reviews, and social media.",
    },
    {
      id: 6,
      name: "zappzaddy",
      role: "Royal Guard",
      image: "/images/knights/knight-6.png",
      description: "Analyzes and optimizes game economies to ensure sustainability and player satisfaction.",
    },
    {
      id: 7,
      name: "sashin",
      role: "Royal Guard",
      image: "/images/knights/knight-7.png",
      description: "Develops and maintains relationships with game developers, publishers, and industry partners.",
      twitter: "https://x.com/sashinlol",
      topGenres: ["RPG", "Shooters", "Survival"],
      topWeb2Games: ["Fortnite", "Fortnite Battle Royale", "Fortnite Reload"],
      topWeb3Games: ["Legends of Elumia", "Illuvium", "Nyan Heroes"],
      topMemory: "I am a social gamer so I really enjoy co-op games and the late night laughs that come with it.",
    },
    {
      id: 8,
      name: "Vacant Knight",
      role: "Knight",
      image: "/images/knights/knight-8.png",
      description: "Ensures the highest standards of quality in all services and deliverables.",
    },
    {
      id: 9,
      name: "haypon",
      role: "Royal Guard",
      image: "/images/knights/knight-9.png",
      description: "Plans and executes gaming tournaments, AMAs, and community events.",
      twitter: "https://x.com/subito88",
      topGenres: ["Action", "Adventure", "Shooters"],
      topWeb2Games: ["Counter Strike 2", "Prince of Persia", "Valorant"],
      topWeb3Games: ["Off The Grid", "Nyan Heroes", "My Pet Hooligan"],
      topMemory: "Playing more than 10k hours of Counter Strike 1.6 with friends",
    },
    {
      id: 10,
      name: "Vacant Knight",
      role: "Knight",
      image: "/images/knights/knight-10.png",
      description: "Provides expertise on blockchain security, smart contract audits, and safe gaming practices.",
    },
    {
      id: 11,
      name: "Vacant Knight",
      role: "Knight",
      image: "/images/knights/knight-11.png",
      description: "Develops analytics dashboards and provides data-driven insights for game optimization.",
    },
    {
      id: 12,
      name: "0xsixtynine",
      role: "Royal Guard",
      image: "/images/knights/knight-12.png",
      description: "Represents The Wardens in external communities and promotes cross-community collaboration.",
    },
    {
      id: 13,
      name: "Kakashi",
      role: "Knight",
      image: "/images/knights/knight-13.png",
      description: "Organizes and oversees competitive gaming events and tournaments for The Wardens community.",
    },
    {
      id: 14,
      name: "pygod",
      role: "Royal Guard",
      image: "/images/knights/knight-14.png",
      description: "Produces high-quality gaming content including guides, reviews, and gameplay videos.",
    },
    {
      id: 15,
      name: "ArkZero#8091",
      role: "Royal Guard",
      image: "/images/knights/knight-15.png",
      description: "Provides expertise on blockchain technology and its applications in gaming.",
    },
    {
      id: 16,
      name: "dababasam",
      role: "Knight",
      image: "/images/knights/knight-16.png",
      description: "Tests games for bugs, balance issues, and overall quality to ensure the best player experience.",
    },
    {
      id: 17,
      name: "Vacant Knight",
      role: "Knight",
      image: "/images/knights/knight-17.png",
      description: "Develops and implements marketing strategies to promote The Wardens and partner games.",
    },
    {
      id: 18,
      name: "_eren_3121",
      role: "Royal Guard",
      image: "/images/knights/knight-18.png",
      description: "Creates clear and comprehensive documentation for games, services, and community guidelines.",
    },
    {
      id: 19,
      name: "onesexypizza",
      role: "Royal Guard",
      image: "/images/knights/knight-19.png",
      description: "Maintains a positive and welcoming environment in The Wardens community channels.",
    },
    {
      id: 20,
      name: "flyinglamaas",
      role: "Royal Guard",
      image: "/images/knights/knight-20.png",
      description: "Analyzes in-game economies and provides recommendations for sustainability and player engagement.",
    },
    {
      id: 21,
      name: "dnaheed",
      role: "Royal Guard",
      image: "/images/knights/knight-21.png",
      description: "Provides strategic guidance on partnerships, community growth, and long-term planning.",
    },
    {
      id: 22,
      name: "blub_blubski",
      role: "Knight",
      image: "/images/knights/knight-22.png",
      description: "Represents The Wardens in diplomatic missions to other gaming communities and organizations.",
    },
    {
      id: 23,
      name: "ernonnowardens",
      role: "Royal Guard",
      image: "/images/knights/knight-23.png",
      description:
        "Represents The Wardens in competitive gaming tournaments and trains other knights in combat skills.",
    },
    {
      id: 24,
      name: "vitag.jots",
      role: "Royal Guard",
      image: "/images/knights/knight-24.png",
      description: "Explores cutting-edge technologies and their applications in gaming and community building.",
    },
    {
      id: 25,
      name: "Vacant Knight",
      role: "Knight",
      image: "/images/knights/knight-25.png",
      description: "Brings decades of gaming experience and wisdom to The Wardens community and leadership.",
    },
    {
      id: 26,
      name: "Zhi",
      role: "Knight",
      image: "/images/knights/knight-26.png",
      description: "Specializes in combat mechanics and provides expert analysis on competitive gameplay.",
    },
    {
      id: 27,
      name: "Vacant Knight",
      role: "Knight",
      image: "/images/knights/knight-27.png",
      description: "Protects The Wardens community from external threats and ensures a safe gaming environment.",
    },
    {
      id: 28,
      name: "codewatcher",
      role: "Knight",
      image: "/images/knights/knight-28.png",
      description: "Develops strategic approaches to gaming and community challenges with unmatched tactical insight.",
    },
    {
      id: 29,
      name: "bekrikhan",
      role: "Knight",
      image: "/images/knights/knight-29.png",
      description: "Promotes sustainable gaming practices and environmental awareness within The Wardens community.",
    },
    {
      id: 30,
      name: "vexxicornello",
      role: "Knight",
      image: "/images/knights/knight-30.png",
      description: "Analyzes battle tactics and provides strategic guidance for competitive gaming tournaments.",
    },
    {
      id: 31,
      name: "countstrife",
      role: "Knight",
      image: "/images/knights/knight-31.png",
      description: "Preserves the history and traditions of The Wardens while guiding the community with wisdom.",
    },
    {
      id: 32,
      name: "ilias",
      role: "Knight",
      image: "/images/knights/knight-32.png",
      description: "Protects The Wardens' treasury and ensures the fair distribution of resources and rewards.",
    },
    {
      id: 33,
      name: "sovereignjawa",
      role: "Royal Guard",
      image: "/images/knights/knight-33.png",
      description: "Leads The Wardens in strategic gaming campaigns and coordinates multi-team operations.",
    },
    {
      id: 34,
      name: "wetnwildpirateshibselect",
      role: "Royal Guard",
      image: "/images/knights/knight-34.png",
      description: "Forges alliances with other gaming communities and represents The Wardens in official capacities.",
    },
    {
      id: 35,
      name: "abyssthewardens",
      role: "Knight",
      image: "/images/knights/knight-35.png",
      description: "Gathers intelligence on emerging gaming trends and opportunities for The Wardens community.",
    },
    {
      id: 36,
      name: "rp_legend",
      role: "Knight",
      image: "/images/knights/knight-36.png",
      description:
        "Maintains the passion and enthusiasm of The Wardens community through engaging activities and events.",
    },
    {
      id: 37,
      name: "Vacant Knight",
      role: "Knight",
      image: "/images/knights/knight-37.png",
      description: "Specializes in challenging game content and helps members overcome difficult gaming obstacles.",
    },
    {
      id: 38,
      name: "casey.francis",
      role: "Knight",
      image: "/images/knights/knight-38.png",
      description: "Chronicles the adventures and achievements of The Wardens and preserves the community's history.",
    },
    {
      id: 39,
      name: "Vacant Knight",
      role: "Knight",
      image: "/images/knights/knight-39.png",
      description: "Upholds the code of conduct within The Wardens and ensures fair play in all community activities.",
    },
    {
      id: 40,
      name: "anzrad",
      role: "Royal Guard",
      image: "/images/knights/knight-40.png",
      description:
        "Develops advanced gaming strategies and tactics to help The Wardens excel in competitive environments.",
    },
    {
      id: 41,
      name: "Vacant Knight",
      role: "Knight",
      image: "/images/knights/knight-41.png",
      description:
        "Researches game mechanics and systems to provide The Wardens with cutting-edge knowledge and insights.",
    },
    {
      id: 42,
      name: "_edvil",
      role: "Royal Guard",
      image: "/images/knights/knight-42.png",
      description:
        "Protects the royal interests of The Wardens and serves as a liaison between the community and gaming royalty.",
    },
    {
      id: 43,
      name: "Vacant Knight",
      role: "Knight",
      image: "/images/knights/knight-43.png",
      description: "Leads the vanguard in strategic gaming operations and coordinates elite tournament squads.",
    },
    {
      id: 44,
      name: "Soul",
      role: "Knight",
      image: "/images/knights/knight-44.png",
      description: "Combines mystical knowledge with tactical expertise to develop innovative gaming strategies.",
    },
    {
      id: 45,
      name: "martiandementor",
      role: "Knight",
      image: "/images/knights/knight-45.png",
      description:
        "Specializes in tracking down rare gaming opportunities and hunting for hidden gems in the gaming ecosystem.",
    },
    {
      id: 46,
      name: "panda83",
      role: "Knight",
      image: "/images/knights/knight-46.png",
      description:
        "Brings divine insight to gaming strategies and elevates The Wardens' approach to competitive gaming.",
    },
    {
      id: 47,
      name: "zesti_",
      role: "Knight",
      image: "/images/knights/knight-47.png",
      description: "Selects worthy gaming champions and guides them to victory in competitive tournaments.",
    },
    {
      id: 48,
      name: "mywifeboughtthis",
      role: "Knight",
      image: "/images/knights/knight-48.png",
      description: "Coordinates team-based gaming activities and fosters a strong sense of community among members.",
      twitter: "https://x.com/BlakeWaddington",
      topGenres: ["Action", "Adventure", "RPG"],
      topWeb2Games: ["Everquest", "Final Fantasy 3"],
      topWeb3Games: ["Wildcard", "Ravenquest", "Project O"],
      topMemory: "Competing with TRUE professionals in Dota... Don't worry they shit on our team still =)",
    },
    {
      id: 49,
      name: "lightingcrypto",
      role: "Knight",
      image: "/images/knights/knight-49.png",
      description: "Operates in the shadows to gather intelligence on upcoming games and strategic opportunities.",
    },
    {
      id: 50,
      name: "Hegress",
      role: "Knight",
      image: "/images/knights/knight-50.png",
      description:
        "Commands the destructive force of fire in battle and harnesses its transformative power for the betterment of The Wardens.",
    },
    {
      id: 51,
      name: "squiddynft",
      role: "Knight",
      image: "/images/knights/knight-51.png",
      description:
        "Illuminates the path forward for The Wardens with brilliant strategic insights and technological innovation.",
    },
    {
      id: 52,
      name: "Boomumyy",
      role: "Knight",
      image: "/images/knights/knight-52.png",
      description:
        "A veteran of countless battles who draws strength from adversity and inspires courage in the face of overwhelming odds.",
    },
    {
      id: 53,
      name: "himars_gg_",
      role: "Knight",
      image: "/images/knights/knight-53.png",
      description:
        "Upholds the highest standards of honor and excellence, serving as a shining example for all members of The Wardens.",
    },
    {
      id: 54,
      name: "laserriot",
      role: "Royal Guard",
      image: "/images/knights/knight-54.png",
      description:
        "Masters the art of precision and strategy, striking decisive blows from the shadows with unmatched accuracy.",
    },
    {
      id: 55,
      name: "Thunder",
      role: "Knight",
      image: "/images/knights/knight-55.png",
      description:
        "Stands as an immovable force against challenges, protecting The Wardens' interests with steadfast resolve.",
    },
    {
      id: 56,
      name: "micro3133",
      role: "Knight",
      image: "/images/knights/knight-56.png",
      description:
        "Brings the calm clarity of ice to strategic planning and the sharp edge of frost to competitive engagements.",
    },
    {
      id: 57,
      name: "Vacant Knight",
      role: "Knight",
      image: "/images/knights/knight-57.png",
      description:
        "Channels primal instincts and untamed energy to protect The Wardens' territory and hunt for new opportunities.",
    },
    {
      id: 58,
      name: "theoompman69",
      role: "Knight",
      image: "/images/knights/knight-58.png",
      description:
        "Embodies the adaptability and depth of the sea, navigating complex challenges with fluid grace and strategic wisdom.",
    },
    {
      id: 59,
      name: "Selvatoree",
      role: "Knight",
      image: "/images/knights/knight-59.png",
      description:
        "A legendary knight whose armor bears the marks of countless battles. His tactical prowess has secured victories against overwhelming odds.",
    },
    {
      id: 60,
      name: "saintsnft",
      role: "Knight",
      image: "/images/knights/knight-60.png",
      description:
        "Clad in the finest gold-trimmed armor, saintsnft serves as the royal protector and ceremonial knight for special occasions and important diplomatic missions.",
    },
    {
      id: 61,
      name: "Vacant Knight",
      role: "Knight",
      image: "/images/knights/knight-61.png",
      description:
        "A stoic guardian of the mountain passes who uses his knowledge of terrain to strategic advantage in both gaming and community defense.",
    },
    {
      id: 62,
      name: "knight_rio",
      role: "Knight",
      image: "/images/knights/knight-62.png",
      description:
        "Harnessing mystical energies, knight_rio specializes in games with magical elements and serves as an advisor on magical systems and balance.",
    },
    {
      id: 63,
      name: "baker440",
      role: "Knight",
      image: "/images/knights/knight-63.png",
      description:
        "A knight who patrols the boundaries between realms, ensuring that dark forces do not encroach upon The Wardens' territories.",
    },
    {
      id: 64,
      name: "inke3453",
      role: "Knight",
      image: "/images/knights/knight-64.png",
      description:
        "With eyes that pierce the veil between worlds, inke3453 can see threats before they materialize and guides The Wardens through unseen dangers.",
      twitter: "https://x.com/Inke0001",
      topGenres: ["Action", "Shooters", "Fighting"],
      topWeb2Games: ["Black Ops 3", "Fortnite", "Rainbow6 Siege"],
      topWeb3Games: ["Off The Grid", "Nyan Heroes"],
      topMemory: "Top 100 on Fortnite cash cup",
    },
    {
      id: 65,
      name: "Vacant Knight",
      role: "Knight",
      image: "/images/knights/knight-65.png",
      description:
        "Master of water-based strategy games, harnesses the fluid adaptability of water in approach to gaming challenges.",
    },
    {
      id: 66,
      name: "kingtom",
      role: "Knight",
      image: "/images/knights/knight-66.png",
      description:
        "Forged in the fires of competitive gaming, kingtom's strategies burn through opponents' defenses with relentless precision.",
    },
    {
      id: 67,
      name: "nhinestreams",
      role: "Knight",
      image: "/images/knights/knight-67.png",
      description:
        "Known for his magnificent azure armor, nhinestreams leads The Wardens' elite tournament teams and represents the guild in championship events.",
    },
    {
      id: 68,
      name: "Eren Yeageruu",
      role: "Knight",
      image: "/images/knights/knight-68.png",
      description:
        "A knight whose armor is forged from the fires of battle. Eren Yeageruu harnesses the power of flame to illuminate the path forward for The Wardens.",
    },
    {
      id: 69,
      name: "python",
      role: "Knight",
      image: "/images/knights/knight-69.png",
      description:
        "Guardian of the northern realms, python brings the clarity and precision of ice to strategic planning and execution.",
    },
    {
      id: 70,
      name: "Jack",
      role: "Knight",
      image: "/images/knights/knight-70.png",
      description:
        "Wielding ancient knowledge and mystical power, Jack's ornate armor channels arcane energies to defend The Wardens from supernatural threats.",
    },
    {
      id: 71,
      name: "divine_conqueror",
      role: "Knight",
      image: "/images/knights/knight-71.png",
      description:
        "A knight whose spiked armor strikes fear into enemies. divine_conqueror patrols the wild frontiers, ensuring The Wardens' territories remain secure.",
    },
    {
      id: 72,
      name: "Mesh",
      role: "Knight",
      image: "/images/knights/knight-72.png",
      description:
        "With eyes that glow with inner fire, Mesh commands respect through power and strategic brilliance in the darkest gaming battlefields.",
    },
    {
      id: 73,
      name: "northrend25",
      role: "Knight",
      image: "/images/knights/knight-73.png",
      description:
        "Clad in armor that shimmers with ethereal blue light, northrend25 brings otherworldly insight to The Wardens' strategic operations.",
    },
    {
      id: 74,
      name: "Tuggz",
      role: "Knight",
      image: "/images/knights/knight-74.png",
      description:
        "Tuggz's ornate armor channels both fire and arcane energy, making him a formidable guardian of The Wardens' most precious assets.",
    },
    {
      id: 75,
      name: "tphan1345",
      role: "Knight",
      image: "/images/knights/knight-75.png",
      description:
        "Leading from the shadows with tactical precision, tphan1345's glowing eyes pierce through deception to reveal the path to victory.",
    },
    {
      id: 76,
      name: "Seagcz",
      role: "Knight",
      image: "/images/knights/knight-76.png",
      description: "Harnesses the power of storms to overcome obstacles and lead The Wardens through turbulent times.",
    },
    {
      id: 77,
      name: ".MG1",
      role: "Knight",
      image: "/images/knights/knight-77.png",
      description: "Maintains harmony within The Wardens and mediates conflicts with wisdom and compassion.",
    },
    {
      id: 78,
      name: "Vacant Knight",
      role: "Knight",
      image: "/images/knights/knight-78.png",
      description: "Known for his rapid strategic adaptations and ability to create chaos among enemy ranks.",
    },
    {
      id: 79,
      name: "_crypto_phantom",
      role: "Knight",
      image: "/images/knights/knight-79.png",
      description:
        "Unyielding as the black stone he's named for, _crypto_phantom stands as The Wardens' immovable defender.",
    },
    {
      id: 80,
      name: "King",
      role: "Knight",
      image: "/images/knights/knight-80.png",
      description:
        "Reads the stars to guide The Wardens' strategic decisions and foresee challenges before they arise.",
    },
    {
      id: 81,
      name: "virtualsosa",
      role: "Knight",
      image: "/images/knights/knight-81.png",
      description:
        "Clad in unbreakable armor, virtualsosa represents The Wardens' technological advancement and innovation.",
      twitter: "https://x.com/virtualsosa",
      topGenres: ["Adventure", "RPG", "Shooters"],
      topWeb2Games: ["Rust", "Apex Legends", "World of Warcraft"],
      topWeb3Games: ["Archeworld", "Off The Grid", "Ravenquest"],
      topMemory:
        "Getting one of the highest ranks in valorant or running a server on rust with a 4 man group I'm good friends with.",
    },
    {
      id: 82,
      name: "cyberdevilgaming",
      role: "Knight",
      image: "/images/knights/knight-82.png",
      description:
        "Swift as the western wind, cyberdevilgaming excels at reconnaissance and rapid response to emerging threats.",
    },
    {
      id: 83,
      name: "reverbmayo",
      role: "Knight",
      image: "/images/knights/knight-83.png",
      description:
        "Specializes in revitalizing failing projects and bringing new life to abandoned gaming communities.",
    },
    {
      id: 84,
      name: "God Kai",
      role: "Knight",
      image: "/images/knights/knight-84.png",
      description:
        "Explores the boundaries of what's possible in gaming, pushing for innovation beyond conventional limits.",
    },
    {
      id: 85,
      name: "Vacant Knight",
      role: "Knight",
      image: "/images/knights/knight-85.png",
      description: "Develops expansive, universe-spanning strategies that connect multiple gaming ecosystems.",
    },
    {
      id: 86,
      name: "J4",
      role: "Knight",
      image: "/images/knights/knight-86.png",
      description: "Illuminates the path forward for The Wardens with visionary leadership and inspiring presence.",
    },
    {
      id: 87,
      name: "Granger",
      role: "Knight",
      image: "/images/knights/knight-87.png",
      description: "Summons the fury of storms to overwhelm opponents and clear obstacles in The Wardens' path.",
    },
    {
      id: 88,
      name: "Jokerz",
      role: "Knight",
      image: "/images/knights/knight-88.png",
      description:
        "Establishes solid foundations for The Wardens' initiatives, ensuring long-term stability and growth.",
    },
    {
      id: 89,
      name: "sketch",
      role: "Knight",
      image: "/images/knights/knight-89.png",
      description:
        "Maintains the passion and enthusiasm of The Wardens community through engaging activities and events.",
    },
    {
      id: 90,
      name: "vtr3483",
      role: "Knight",
      image: "/images/knights/knight-90.png",
      description: "Provides unwavering guidance and direction to The Wardens, serving as a constant reference point.",
    },
    {
      id: 91,
      name: "grushers",
      role: "Royal Guard",
      image: "/images/knights/knight-91.png",
      description:
        "Brings radiant energy and clarity to The Wardens' operations, illuminating paths to success with ethereal blue flames.",
      twitter: "https://x.com/Grusher3",
      topGenres: ["Action", "RPG", "Shooters"],
      topWeb2Games: ["Rust", "League/TfT", "AoE2", "Warcraft 3"],
      topWeb3Games: ["Off The Grid", "Ravenquest", "Engines of Fury"],
      topMemory: "Playing Off the Grid with Wardens",
    },
    {
      id: 92,
      name: "saphst4r",
      role: "Knight",
      image: "/images/knights/knight-92.png",
      description:
        "Guards The Wardens with ornate golden armor adorned with ram horns, representing divine protection and strength.",
    },
    {
      id: 93,
      name: "Vacant Knight",
      role: "Knight",
      image: "/images/knights/knight-93.png",
      description:
        "Coordinates massive campaigns from the frozen north, with frost-covered armor testament to resilience in harsh conditions.",
    },
    {
      id: 94,
      name: "Vacant Knight",
      role: "Knight",
      image: "/images/knights/knight-94.png",
      description:
        "Ancient spiked armor and crimson scarf mark as a guardian of tradition who ensures The Wardens' operations run with precision.",
    },
    {
      id: 95,
      name: "ratnesh_jod",
      role: "Knight",
      image: "/images/knights/knight-95.png",
      description:
        "His obsidian armor illuminated with molten energy channels the power of creation to nurture The Wardens community.",
    },
    {
      id: 96,
      name: "kewlguy0102",
      role: "Knight",
      image: "/images/knights/knight-96.png",
      description:
        "Clad in ornate blue and gold armor, kewlguy0102 creates powerful tools and strategies that give The Wardens a competitive edge in the gaming world.",
    },
    {
      id: 97,
      name: "Fluffy",
      role: "Knight",
      image: "/images/knights/knight-97.png",
      description:
        "With a brilliant strategic mind and regal blue and gold armor, Fluffy leads The Wardens' forces with wisdom and precision.",
    },
    {
      id: 98,
      name: "April Zoe",
      role: "Knight",
      image: "/images/knights/knight-98.png",
      description:
        "With fierce determination and golden-accented armor symbolizing the ability to connect diverse gaming communities and build powerful alliances.",
    },
    {
      id: 99,
      name: "rudy",
      role: "Knight",
      image: "/images/knights/knight-99.png",
      description: "Shoulders the heaviest responsibilities and ensures The Wardens' foundation remains unshaken.",
    },
    {
      id: 100,
      name: "axolotoi",
      role: "Knight",
      image: "/images/knights/knight-100.png",
      description:
        "The hundredth knight, representing the completion of The Wardens' inner circle and the beginning of a new era.",
    },
  ]

  return (
    <main className="page-transition">
      {/* Website Background - Applied to the entire page */}
      <div className="fixed inset-0 z-[-1]">
        <Image
          src="/images/website-background.png"
          alt="The Wardens Background"
          fill
          className="object-cover object-center"
          priority
        />
      </div>

      <section className="pt-28 pb-16 relative section-pattern">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/80"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-wardens-gold/5 to-black/20"></div>
          <div className="absolute inset-0 bg-[url('/images/medieval-pattern.png')] opacity-5"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 fade-in">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Knights of <span className="text-wardens-gold">The Wardens</span>
            </h1>
            <div className="w-24 h-1 bg-wardens-gold mx-auto mb-6"></div>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Meet our key contributors and members who uphold the values of The Wardens community.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {knights.map((knight, index) => (
              <KnightCard key={knight.id} knight={knight} index={index} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-gray-300 mb-8 max-w-3xl mx-auto">
              The Wardens Knighthood is a community of dedicated members who contribute to the growth and success of The
              Wardens ecosystem. Knights receive exclusive benefits and play a vital role in shaping our services and
              community initiatives.
            </p>
            <Link
              href="https://opensea.io/collection/the-wardens-knighthood-membership"
              target="_blank"
              rel="noopener noreferrer"
              scroll={true}
            >
              <Button className="bg-wardens-gold hover:bg-wardens-gold/90 text-black font-bold pulse">
                <Shield className="mr-2 h-4 w-4" />
                View NFT Collection
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      <SectionDivider />
      <JoinCommunity />
    </main>
  )
}
