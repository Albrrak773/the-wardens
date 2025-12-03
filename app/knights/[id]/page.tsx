import Image from "next/image"
import Link from "next/link"
import { Twitter, Gamepad2, Trophy, MemoryStickIcon as Memory, ArrowLeft } from "lucide-react"
import SectionDivider from "@/components/section-divider"

// Extended knight type with additional information
type Knight = {
  id: number
  name: string
  role: string
  image: string
  twitter?: string
  topGenres?: string[]
  topWeb2Games?: string[]
  topWeb3Games?: string[]
  topMemory?: string
}

// This would typically come from a database, but for now we'll hardcode it
const knights: Knight[] = [
  {
    id: 1,
    name: "KGlimited",
    role: "Founder",
    image: "/images/knights/knight-1.png",
    twitter: "https://x.com/kg_limited",
    topGenres: ["Adventure", "RPG", "Shooters"],
    topWeb2Games: ["Oblivion", "Skyrim", "Fallout 3"],
    topWeb3Games: ["Ravenquest", "Off The Grid", "Shatterline"],
    topMemory:
      "Grinding daily in voice chats with the Wardens to defeat the unbeatable raid in Gran Saga: Unlimited, the first team to do so.",
  },
  {
    id: 15,
    name: "ArkVoidLord",
    role: "Royal Guard",
    image: "/images/knights/knight-15.png",
    twitter: "https://x.com/arkvoidlord",
    topGenres: ["Adventure", "RPG", "Shooters"],
    topWeb2Games: ["Call of Duty Modern Warfare", "Modern Warfare 2", "GTA V"],
    topWeb3Games: ["Ravenquest", "Off The Grid", "Treeverse"],
    topMemory:
      "I played Star Lancer a lot on the SEGA Dreamcast, I beat it many times, of course, on normal or hard range, that game was a beast.",
  },
  {
    id: 17,
    name: "Vacant Knight",
    role: "Knight",
    image: "/images/knights/knight-17.png",
    topGenres: ["Profile in Development"],
    topWeb2Games: ["Profile in Development"],
    topWeb3Games: ["Profile in Development"],
    topMemory: "Profile in Development",
  },
  {
    id: 27,
    name: "Vacant Knight",
    role: "Knight",
    image: "/images/knights/knight-27.png",
    topGenres: ["Profile in Development"],
    topWeb2Games: ["Profile in Development"],
    topWeb3Games: ["Profile in Development"],
    topMemory: "Profile in Development",
  },
  {
    id: 28,
    name: "Codewatcher",
    role: "Knight",
    image: "/images/knights/knight-28.png",
    twitter: "https://x.com/Codewatcher999",
    topGenres: ["Action", "Adventure", "RPG"],
    topWeb2Games: ["GTA V", "Clash of Clans", "Free Fire"],
    topWeb3Games: ["PirateNation", "Shatterline", "Treeverse"],
    topMemory: "Top 20 in shatterline leaderboard",
  },
  {
    id: 29,
    name: "Bekri Khan",
    role: "Knight",
    image: "/images/knights/knight-29.png",
    twitter: "https://x.com/KhanBekri10178",
    topGenres: ["Action", "Strategy", "Horror"],
    topWeb2Games: ["Age of Empires series", "Assassins Creed/Resident Evil", "Counter Strike"],
    topWeb3Games: ["Ravenquest", "Somnis-rumble Rush", "Hunters on chain"],
    topMemory:
      "Being allowed to play Resident Evil 2(original) by my cousin when I was only 10 years old. I was scared to death 🤣",
  },
  {
    id: 13,
    name: "Kakashi",
    role: "Knight",
    image: "/images/knights/knight-13.png",
    topGenres: ["Profile in Development"],
    topWeb2Games: ["Profile in Development"],
    topWeb3Games: ["Profile in Development"],
    topMemory: "Profile in Development",
  },
  {
    id: 52,
    name: "Boomumyy",
    role: "Knight",
    image: "/images/knights/knight-52.png",
    topGenres: ["Profile in Development"],
    topWeb2Games: ["Profile in Development"],
    topWeb3Games: ["Profile in Development"],
    topMemory: "Profile in Development",
  },
  {
    id: 68,
    name: "Eren Yeageruu",
    role: "Knight",
    image: "/images/knights/knight-68.png",
    topGenres: ["Profile in Development"],
    topWeb2Games: ["Profile in Development"],
    topWeb3Games: ["Profile in Development"],
    topMemory: "Profile in Development",
  },
  {
    id: 72,
    name: "Mesh",
    role: "Knight",
    image: "/images/knights/knight-72.png",
    topGenres: ["Profile in Development"],
    topWeb2Games: ["Profile in Development"],
    topWeb3Games: ["Profile in Development"],
    topMemory: "Profile in Development",
  },
  {
    id: 76,
    name: "Seagcz",
    role: "Knight",
    image: "/images/knights/knight-76.png",
    topGenres: ["Profile in Development"],
    topWeb2Games: ["Profile in Development"],
    topWeb3Games: ["Profile in Development"],
    topMemory: "Profile in Development",
  },
  {
    id: 86,
    name: "J4",
    role: "Knight",
    image: "/images/knights/knight-86.png",
    topGenres: ["Profile in Development"],
    topWeb2Games: ["Profile in Development"],
    topWeb3Games: ["Profile in Development"],
    topMemory: "Profile in Development",
  },
  {
    id: 87,
    name: "Granger",
    role: "Knight",
    image: "/images/knights/knight-87.png",
    topGenres: ["Profile in Development"],
    topWeb2Games: ["Profile in Development"],
    topWeb3Games: ["Profile in Development"],
    topMemory: "Profile in Development",
  },
  {
    id: 88,
    name: "Jokerz",
    role: "Knight",
    image: "/images/knights/knight-88.png",
    topGenres: ["Profile in Development"],
    topWeb2Games: ["Profile in Development"],
    topWeb3Games: ["Profile in Development"],
    topMemory: "Profile in Development",
  },
  {
    id: 63,
    name: "Baker",
    role: "Knight",
    image: "/images/knights/knight-63.png",
    twitter: "https://x.com/baker4409449",
    topGenres: ["RPG", "Shooters", "Other"],
    topWeb2Games: ["Guild Wars 1&2", "Magic The Gathering Arena", "Red Dead Redemption 2"],
    topWeb3Games: ["Off The Grid", "Rumble Kong League", "Battle Derby"],
    topMemory: "Completing Final Fantasy VII for PS1 with all hidden items collected",
  },
  {
    id: 69,
    name: "Python",
    role: "Knight",
    image: "/images/knights/knight-69.png",
    twitter: "https://twitter.com/python888sy",
    topGenres: ["Shooters", "Survival", "Horror"],
    topWeb2Games: ["PUBG", "Valorant", "CSGO"],
    topWeb3Games: ["Shatterline", "My Pet Hooligan", "Ravenquest"],
    topMemory: "Soloing the round when everyone died early in Valorant ranked matches",
  },
  {
    id: 82,
    name: "Cyberdevil",
    role: "Knight",
    image: "/images/knights/knight-82.png",
    twitter: "https://x.com/0xCyberdevil",
    topGenres: ["Adventure", "Shooters", "Strategy"],
    topWeb2Games: ["Dota 2", "Marvel Rivals", "GTA"],
    topWeb3Games: ["Seraph", "Bogx", "Axie"],
    topMemory:
      "Top2 in Kgen Skyweaver Tournament, Top1 in Kgen Bulliverse Tournament, Top1 in Forgotten playland, Top 500 in nyan heroes s1 leaderboard",
  },
  {
    id: 83,
    name: "reverbmayo",
    role: "Knight",
    image: "/images/knights/knight-83.png",
    twitter: "https://x.com/ReverbMayo",
    topGenres: ["Action", "Adventure", "RPG"],
    topWeb2Games: ["Final Fantasy VII", "God of War (reboot)", "Mass Effect 3"],
    topWeb3Games: ["77bit", "Calamity", "Variance"],
    topMemory:
      "I once lent a guy my copy of Final Fantasy VIII. Didn't see him for 4 days because he was too busy playing. Now he's my husband. Games trully connect people!",
  },
  {
    id: 89,
    name: "Sketch",
    role: "Knight",
    image: "/images/knights/knight-89.png",
    twitter: "https://x.com/SkeTchXPDotEth",
    topGenres: ["Action", "Shooters", "Survival"],
    topWeb2Games: ["Valheim", "Valorant", "Red Dead Redemption 2"],
    topWeb3Games: ["Pixels", "Otherside", "Hv-mtl"],
    topMemory: "I was top rank player in multiple games like Pixels, LOTM by yugalabs, hv-mtl, dookey dash.",
  },
  {
    id: 100,
    name: "Axolotoi",
    role: "Knight",
    image: "/images/knights/knight-100.png",
    twitter: "https://x.com/axolotoi",
    topGenres: ["Adventure", "RPG", "Shooters"],
    topWeb2Games: ["No Mans Sky", "Path of Exile 2", "Smash Bros"],
    topWeb3Games: ["Castle of Blackwater", "Treeverse", "Megaweapon"],
    topMemory: "I once bought a piece of web3 architecture and completely build it in No Mans Sky.",
  },
  // Update the knights array to include the new profiles

  // Add these knights after the existing entries and before the default entries
  {
    id: 6,
    name: "ZappZaddy",
    role: "Royal Guard",
    image: "/images/knights/knight-6.png",
    twitter: "https://x.com/zappzaddy",
    topGenres: ["Action", "RPG", "Shooters"],
    topWeb2Games: ["Rocket League", "Marvel Rivals", "COD"],
    topWeb3Games: ["RavenQuest", "Nyan Heroes", "Wanted Supervillain"],
    topMemory: "Worlds first team to take down Old Sally in Champions Ascension",
  },
  {
    id: 19,
    name: "OneSexyPizza",
    role: "Royal Guard",
    image: "/images/knights/knight-19.png",
    twitter: "https://x.com/OneSexyPizza",
    topGenres: ["Adventure", "RPG", "Shooters"],
    topWeb2Games: ["Kalonline", "Counter-Strike: Condition Zero", "GTA V"],
    topWeb3Games: ["Legends of Elumia", "Xociety", "Gran Saga: Unlimited"],
    topMemory: "I was top1 in two different Kalonline private servers",
  },
  {
    id: 36,
    name: "Rp_legend",
    role: "Knight",
    image: "/images/knights/knight-36.png",
    twitter: "https://x.com/Crypto_M3ta_NFT",
    topGenres: ["RPG", "Shooters", "Strategy"],
    topWeb2Games: ["Skyrim", "StarCraft 2", "Bioshock"],
    topWeb3Games: ["Champions Tactics", "Ravenquest", "Champions Ascension"],
    topMemory: "Top 1000 in the world at Battle for middle earth II online. 0.01% BF1",
  },
  {
    id: 56,
    name: "micro3133",
    role: "Knight",
    image: "/images/knights/knight-56.png",
    twitter: "https://x.com/micro3133_CA",
    topGenres: ["RPG", "Racing", "Survival", "Fighting"],
    topWeb2Games: ["Fallout (entire series)", "Civilization (mostly Civ5)", "The Witcher 3"],
    topWeb3Games: ["Champions Ascension", "Ravenquest", "Still exploring"],
    topMemory:
      "My best gaming achievement is from a few years ago when I qualified for the 8-player finals of the Red Bull Ultimate Player competition. The finals took place at an expo in Prague and brought together top players from the Czech Republic and Slovakia. The challenge was to prove who was the most versatile gamer by competing in five very different games: League of Legends, Trackmania, Counter-Strike, Hearthstone, and Red Bull Air Race (mobile).",
  },
  {
    id: 75,
    name: "tphan1345",
    role: "Knight",
    image: "/images/knights/knight-75.png",
    twitter: "https://x.com/tphan025",
    topGenres: ["Adventure", "RPG", "Strategy"],
    topWeb2Games: ["CS:GO", "Dead Cells", "The Witcher 3"],
    topWeb3Games: ["Variance", "Pixel Heroes Adventure", "Raven Quest"],
    topMemory: "Beating Dark Souls 3",
  },
  {
    id: 93,
    name: "Vacant Knight",
    role: "Knight",
    image: "/images/knights/knight-93.png",
    topGenres: ["Profile in Development"],
    topWeb2Games: ["Profile in Development"],
    topWeb3Games: ["Profile in Development"],
    topMemory: "Profile in Development",
  },
  {
    id: 16,
    name: "dababasam",
    role: "Knight",
    image: "/images/knights/knight-16.png",
    twitter: "https://x.com/Babasamg",
    topGenres: ["Adventure", "RPG", "Strategy", "Racing", "Survival", "Horror", "Fighting"],
    topWeb2Games: ["dota 2", "GTA", "assassins creed"],
    topWeb3Games: ["Ravenquest", "pixels", "off the grid"],
    topMemory: "Playing web3 games with the Wardens family",
  },
  {
    id: 20,
    name: "Flyinglamaas",
    role: "Royal Guard",
    image: "/images/knights/knight-20.png",
    twitter: "https://x.com/Flyinglamaaas",
    topGenres: ["Adventure", "Horror", "Other"],
    topWeb2Games: ["Fall Guys", "It Takes 2", "Assasin's Creed"],
    topWeb3Games: ["Waiting on better games!"],
    topMemory: "Some of the best memories are playing Sketchful with fellow Wardens and seeing everyone's creations😂",
  },
  {
    id: 23,
    name: "ernonnowardens",
    role: "Royal Guard",
    image: "/images/knights/knight-23.png",
    twitter: "https://x.com/Ernonno29",
    topGenres: ["RPG", "Shooters", "Racing"],
    topWeb2Games: ["Skyrim", "Need For Speed", "Bioshock"],
    topWeb3Games: ["Off The Grid", "Ravenquest", "Champions Ascension"],
    topMemory:
      "Playing all night NFS Most Wanted at a friend’s home with him jumping on the couch when I was driving like a maniac at 350km/h",
  },
  {
    id: 30,
    name: "vexxicornello",
    role: "Knight",
    image: "/images/knights/knight-30.png",
    twitter: "https://x.com/vexxi_2",
    topGenres: ["RPG", "Shooters", "Survival"],
    topWeb2Games: ["Final Fantasy Series", "The World of Magic", "GTA Series"],
    topWeb3Games: ["OTG", "Cambria", "Nyan Heroes"],
    topMemory:
      "most memorable Gaming experience for me is playing competitively with my squad, (CS, SF, LOL, DOTA2 and etc etc) reaching every peak ranks are the most fun achievement I ever had ( missing those days )",
  },
  {
    id: 32,
    name: "Ilias_xyz",
    role: "Knight",
    image: "/images/knights/knight-32.png",
    twitter: "https://x.com/ilias_xyz",
    topGenres: ["Adventure", "Shooters", "Survival"],
    topWeb2Games: ["Dayz", "escape from tarkov", "Fivem"],
    topWeb3Games: ["Engines of fury", "Ravenquest", "77bit"],
    topMemory: "First time playing RavenQuest with fellow Wardens",
  },
  {
    id: 34,
    name: "shibselect",
    role: "Royal Guard",
    image: "/images/knights/knight-34.png",
    twitter: "https://x.com/shibselect",
    topGenres: ["Action", "Adventure", "RPG"],
    topWeb2Games: ["Cyberpunk", "Witcher 3", "Helldivers"],
    topWeb3Games: ["Nyan Heroes", "Champions Ascension", "Ravenquest"],
    topMemory:
      'My most cherished gaming memories are social, for instance gently teasing Blitz about "always go left" or playing Mortal Kombat with my little cousin, Minecraft with my son, finding the Galloping Ghost arcade with my fam and being able to play paperboy and Mortal Kombat. I have played every Mario and Zelda game, I guess that\'s an accomplishment.',
  },
  {
    id: 35,
    name: "Abyss.ron",
    role: "Knight",
    image: "/images/knights/knight-35.png",
    twitter: "https://x.com/0cAbyss",
    topGenres: ["RPG", "Shooters", "Strategy"],
    topWeb2Games: ["ApexLegends", "OverWatch", "GTA"],
    topWeb3Games: ["AXIE INFINITY", "NYAN Heroes", "XOCIETY"],
    topMemory:
      "Axie infinity Classic top 10 leaderboard year 2021, and Blade Of God top 25 leaderboard year 2024 and METACENE top 100 leaderboard year 2023.",
  },
  {
    id: 38,
    name: "Casey.francis",
    role: "Knight",
    image: "/images/knights/knight-38.png",
    twitter: "https://x.com/casey__francis",
    topGenres: ["Adventure", "RPG", "Strategy"],
    topWeb2Games: ["Legend of Zelda", "GTA"],
    topWeb3Games: ["Bitmates", "Off the Grid"],
    topMemory: "Pokémon Red Nuzlocke",
  },
  {
    id: 46,
    name: "Panda83",
    role: "Knight",
    image: "/images/knights/knight-46.png",
    twitter: "https://x.com/Pavlianito",
    topGenres: ["RPG", "Strategy", "Fighting"],
    topWeb2Games: ["Mario + Rabbids Kingdom Battle", "Mariokart", "Pacman :D"],
    topWeb3Games: ["Swords of Blood", "Champions Tactics", "Champions Ascension (may it rest in peace)"],
    topMemory: "Spending every evening playing CA with fellow Wardens in VC.",
  },
  {
    id: 67,
    name: "nhinestreams",
    role: "Knight",
    image: "/images/knights/knight-67.png",
    twitter: "https://x.com/Nhinestreams",
    topGenres: ["Action", "Adventure", "RPG"],
    topWeb2Games: ["Legend of Dragoon", "World of Warcraft", "Super Mario 3"],
    topWeb3Games: ["Variance", "Knights of the Ether", "Battle Derby"],
    topMemory:
      "Achieving Grand Marshal in the original (and also again in the later revamped)World of Warcraft ranking system. Widely considered best pvp player in Anarchy Online.",
  },
  {
    id: 33,
    name: "Sovereign",
    role: "Royal Guard",
    image: "/images/knights/knight-33.png",
    twitter: "https://x.com/Sovereign_Web3",
    topGenres: ["Adventure", "RPG", "Shooters"],
    topWeb2Games: ["Throne and Liberty", "World of Warcraft", "Apex Legends"],
    topWeb3Games: ["Off the Grid", "Chronoforge", "Wildcard"],
    topMemory: "Top 50 guild worldwide in vanilla WoW and Burning Crusade.",
  },
  {
    id: 77,
    name: "M1MG",
    role: "Knight",
    image: "/images/knights/knight-77.png",
    twitter: "https://x.com/nft1mason?s=21",
    topGenres: ["Action", "Shooters", "Survival"],
    topWeb2Games: ["CSGO", "Rust", "Realm of the mad god"],
    topWeb3Games: ["RavenQuest", "shatterline", "kompete"],
    topMemory:
      "Being a gamer at a young age and still gaming to this day over 15 years. But I've had to much fun gaming to remember but I love laughing with friends at silly times in the morning",
  },
  {
    id: 95,
    name: "ratnesh_jod",
    role: "Knight",
    image: "/images/knights/knight-95.png",
    twitter: "https://x.com/Ratnesh_Jod",
    topGenres: ["Action", "Adventure", "Shooters", "Racing", "Survival", "Fighting", "Other"],
    topWeb2Games: ["Valorant", "CSGO", "PUBG mobile"],
    topWeb3Games: ["MPH", "SHATTERLINE", "BOOMLAND"],
    topMemory: "I won some valorant local tournament with my friends and i played MPH tourney got lost but its too fun",
  },
  {
    id: 61,
    name: "Sanfor.",
    role: "Knight",
    image: "/images/knights/knight-61.png",
    twitter: "https://x.com/zaSanfor",
    topGenres: ["Action", "Adventure", "Shooters"],
    topWeb2Games: ["The Witcher 3", "Delta Force", "Valorant"],
    topWeb3Games: ["Nyan Heroes", "77-bit", "Shatterline"],
    topMemory:
      "When I finished The Witcher 3 I felt an emptiness inside my heart that I had never felt before this was my first experience in the world of games and I will never forget it.",
  },
  {
    id: 42,
    name: "_edvil",
    role: "Royal Guard",
    image: "/images/knights/knight-42.png",
    twitter: "https://x.com/king_unsung",
    topGenres: ["Action", "Adventure", "RPG", "Shooters", "Fighting"],
    topWeb2Games: ["Valorant", "League of Legends"],
    topWeb3Games: ["Off the Grid", "Nyan Heroes", "Fableborne"],
    topMemory: "Top 200 L3e7, Top 100 Fableborne",
  },
  {
    id: 58,
    name: "Theoompman69",
    role: "Knight",
    image: "/images/knights/knight-58.png",
    twitter: "https://x.com/Cypherpunk69",
    topGenres: ["Action", "Shooters", "Survival"],
    topWeb2Games: ["Call of Duty (WZ for an isolated title)", "World of Warcraft", "Dead by Daylight"],
    topWeb3Games: ["Off the Grid", "Nyan Heroes", "Citizen Conflict"],
    topMemory: "Competing in semi-pro Call of Duty League (university series, not the official CDL) for Black Ops 3",
  },
  {
    id: 71,
    name: "divine_conqueror",
    role: "Knight",
    image: "/images/knights/knight-71.png",
    twitter: "https://x.com/Web3Conqueror",
    topGenres: ["RPG", "Shooters", "Strategy"],
    topWeb2Games: ["Guild Wars 2", "Rocket League"],
    topWeb3Games: ["Ravenquest", "Off the Grid", "League of Kingdoms"],
    topMemory: "Running 50+ player PvP Raids in World vs. World vs. World (Guild Wars 2) while being on teamspeak",
  },
  {
    id: 3,
    name: "VpowerV",
    role: "Knight",
    image: "/images/knights/knight-3.png",
    twitter: "https://x.com/VpowerV",
    topGenres: ["RPG", "Shooters", "Strategy", "Fighting"],
    topWeb2Games: ["WoW", "Warcraft", "Blood Bowl", "CoD and Fifa back in the day"],
    topWeb3Games: ["My Pet Hooligan", "Champions Ascension"],
    topMemory: "N64 Golden Eye with the bros",
  },
  {
    id: 73,
    name: "northrend25",
    role: "Knight",
    image: "/images/knights/knight-73.png",
    twitter: "https://x.com/North_web3",
    topGenres: ["Action", "Adventure", "Strategy"],
    topWeb2Games: ["Dark Souls", "LoL", "Age of Mythology"],
    topWeb3Games: ["Variance", "TheLostGlitches", "Fableborne"],
    topMemory: "Achieving challenger rank on League and was able to go Pro for a while(did not win much tought😢)",
  },
  {
    id: 4,
    name: "Squid",
    role: "Royal Guard",
    image: "/images/knights/knight-4.png",
    twitter: "https://x.com/S7UID",
    topGenres: ["Shooters", "Survival", "Horror"],
    topWeb2Games: ["Cyberpunk 2077", "Gears of War", "DayZ"],
    topWeb3Games: ["Kuroro Beasts", "Pixels", "The Beacon"],
    topMemory:
      "Back in the day when Black ops 2 was just about a year old I held number 1 in the world for score per minute on TDM for a few days using nothing but a ballista",
  },
  {
    id: 7,
    name: "sashin",
    role: "Royal Guard",
    image: "/images/knights/knight-7.png",
    twitter: "https://x.com/sashinlol",
    topGenres: ["RPG", "Shooters", "Survival"],
    topWeb2Games: ["Fortnite", "Fortnite Battle Royale", "Fortnite Reload"],
    topWeb3Games: ["Legends of Elumia", "Illuvium", "Nyan Heroes"],
    topMemory: "I am a social gamer so I really enjoy co-op games and the late night laughs that come with it.",
  },
  {
    id: 9,
    name: "haypon",
    role: "Royal Guard",
    image: "/images/knights/knight-9.png",
    twitter: "https://x.com/subito88",
    topGenres: ["Action", "Adventure", "Shooters"],
    topWeb2Games: ["Counter Strike 2", "Prince of Persia", "Valorant"],
    topWeb3Games: ["Off The Grid", "Nyan Heroes", "My Pet Hooligan"],
    topMemory: "Playing more than 10k hours of Counter Strike 1.6 with friends",
  },
  {
    id: 48,
    name: "mywifeboughtthis",
    role: "Knight",
    image: "/images/knights/knight-48.png",
    twitter: "https://x.com/BlakeWaddington",
    topGenres: ["Action", "Adventure", "RPG"],
    topWeb2Games: ["Everquest", "Final Fantasy 3"],
    topWeb3Games: ["Wildcard", "Ravenquest", "Project O"],
    topMemory: "Competing with TRUE professionals in Dota... Don't worry they shit on our team still =)",
  },
  {
    id: 64,
    name: "inke3453",
    role: "Knight",
    image: "/images/knights/knight-64.png",
    twitter: "https://x.com/Inke0001",
    topGenres: ["Action", "Shooters", "Fighting"],
    topWeb2Games: ["Black Ops 3", "Fortnite", "Rainbow6 Siege"],
    topWeb3Games: ["Off The Grid", "Nyan Heroes"],
    topMemory: "Top 100 on Fortnite cash cup",
  },
  {
    id: 81,
    name: "virtualsosa",
    role: "Knight",
    image: "/images/knights/knight-81.png",
    twitter: "https://x.com/virtualsosa",
    topGenres: ["Adventure", "RPG", "Shooters"],
    topWeb2Games: ["Rust", "Apex Legends", "World of Warcraft"],
    topWeb3Games: ["Archeworld", "Off The Grid", "Ravenquest"],
    topMemory:
      "Getting one of the highest ranks in valorant or running a server on rust with a 4 man group I'm good friends with.",
  },
  {
    id: 91,
    name: "grushers",
    role: "Royal Guard",
    image: "/images/knights/knight-91.png",
    twitter: "https://x.com/Grusher3",
    topGenres: ["Action", "RPG", "Shooters"],
    topWeb2Games: ["Rust", "League/TfT", "AoE2", "Warcraft 3"],
    topWeb3Games: ["Off The Grid", "Ravenquest", "Engines of Fury"],
    topMemory: "Playing Off the Grid with Wardens",
  },
  // Knight ID: 40
  {
    id: 40,
    name: "anzrad",
    role: "Royal Guard",
    image: "/images/knights/knight-40.png",
    twitter: "https://x.com/AnzradNate",
    topGenres: ["Action", "Adventure", "RPG"],
    topWeb2Games: ["World of Warcraft", "Battlefield", "Zelda"],
    topWeb3Games: ["Elumia", "Xociety", "Champions Ascension"],
    topMemory: "Taking down Archimonde Mythic (20 man) in Hellfire Citadel after over 800 attempts",
  },

  // Knight ID: 21
  {
    id: 21,
    name: "dnaheed",
    role: "Royal Guard",
    image: "/images/knights/knight-21.png",
    twitter: "https://x.com/NaheednAhsan",
    topGenres: ["Action", "RPG", "Strategy"],
    topWeb2Games: ["Diablo", "Blade of Darkness", "Devil May Cry"],
    topWeb3Games: ["Seraph", "The Treeverse", "Arena Of Faith"],
    topMemory:
      "Blade of Darkness had me shook! It's got some seriously intense and creepy vibes. Taking on those golems? Hands-down the toughest challenge in the game! The spooky sound effects and chilling graphics kept me on edge, and every time a golem landed a hit, I was jumping out of my seat, feeling like I had a mini heart attack! 😂",
  },

  // Knight ID: 12
  {
    id: 12,
    name: "0xsixtynine",
    role: "Royal Guard",
    image: "/images/knights/knight-12.png",
    twitter: "https://x.com/0xSixtyNine_eth",
    topGenres: ["Adventure", "RPG", "Shooters"],
    topWeb2Games: ["World of Warcraft (WotLK)", "Guildwars 1+2", "Fable the Lost Chapters"],
    topWeb3Games: ["Ravenquest", "Golden Tides", "Nyan Heroes"],
    topMemory:
      "Being in the first group of players who ever cleared the 16 player raid during the Gransaga Unlimited playtest and ending up #1 guild with the Wardens.",
  },

  // Knight ID: 18
  {
    id: 18,
    name: "_eren_3121",
    role: "Royal Guard",
    image: "/images/knights/knight-18.png",
    twitter: "https://x.com/b1zzysolnft",
    topGenres: ["Adventure", "Shooters", "Survival"],
    topWeb2Games: ["Marvel Rivals", "Black Myth Wukong", "COD"],
    topWeb3Games: ["Cambria", "Nyan Heroes", "Shatterline"],
    topMemory: "Was top 1000 in Marvel Rivals",
  },

  // Knight ID: 79
  {
    id: 79,
    name: "_crypto_phantom",
    role: "Knight",
    image: "/images/knights/knight-79.png",
    twitter: "https://x.com/Crypto_Phantom_",
    topGenres: ["Action", "Shooters", "Fighting"],
    topWeb2Games: ["FORTNITE", "COD WARZONE", "PUBG"],
    topWeb3Games: ["BADMAD ROBOTS", "BR1 INFINITE", "NYAN HEROES"],
    topMemory: "I played fortnite in highly competivite tournament and end up top 10",
  },
  // Default entries for other knights
  {
    id: 96,
    name: "kewlguy0102",
    role: "Knight",
    image: "/images/knights/knight-96.png",
    twitter: "https://x.com/kewlguy0102",
    topGenres: ["Adventure", "RPG", "Shooters"],
    topWeb2Games: ["The Last of Us", "Bioshock", "Elder Scrolls Online"],
    topWeb3Games: ["Fableborne", "Ravenquest", "treeverse"],
    topMemory: "Exploring Destiny for the first time in alpha",
  },
  {
    id: 97,
    name: "Fluffy",
    role: "Knight",
    image: "/images/knights/knight-97.png",
    topGenres: ["Profile in Development"],
    topWeb2Games: ["Profile in Development"],
    topWeb3Games: ["Profile in Development"],
    topMemory: "Profile in Development",
  },
  {
    id: 98,
    name: "April Zoe",
    role: "Knight",
    image: "/images/knights/knight-98.png",
    topGenres: ["Profile in Development"],
    topWeb2Games: ["Profile in Development"],
    topWeb3Games: ["Profile in Development"],
    topMemory: "Profile in Development",
  },
  {
    id: 99,
    name: "rudy",
    role: "Knight",
    image: "/images/knights/knight-99.png",
    topGenres: ["RPG", "Strategy", "Adventure"],
    topWeb2Games: ["Dark Souls", "Elden Ring", "The Witcher 3"],
    topWeb3Games: ["Gods Unchained", "Axie Infinity", "The Sandbox"],
    topMemory:
      "Organizing The Wardens' first cross-game tournament that brought together players from five different gaming communities.",
  },
]

export default function KnightDetailPage({ params }: { params: { id: string } }) {
  const knightId = Number.parseInt(params.id)
  // Find the knight by ID, or use a default if not found
  const knight = knights.find((k) => k.id === knightId) || {
    id: knightId,
    name: `Knight ${knightId}`,
    role: "Knight",
    image: `/images/knights/knight-${knightId}.png`,
    topGenres: ["Profile in Development"],
    topWeb2Games: ["Profile in Development"],
    topWeb3Games: ["Profile in Development"],
    topMemory: "Profile in Development",
  }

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

      <section className="py-32 relative section-pattern">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/80"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-wardens-gold/5 to-black/20"></div>
          <div className="absolute inset-0 bg-[url('/images/medieval-pattern.png')] opacity-5"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <Link href="/knights" className="inline-flex items-center text-wardens-gold hover:text-wardens-gold/80 mb-8">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Knights
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {/* Knight Image */}
            <div className="relative h-[600px] rounded-lg overflow-hidden glow-effect">
              <Image
                src={knight.image || "/placeholder.svg"}
                alt={knight.name}
                fill
                className="object-contain"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            </div>

            {/* Knight Details */}
            <div className="bg-black/50 backdrop-blur-sm p-8 rounded-lg border border-wardens-gold/20">
              <h1 className="text-4xl font-bold text-white mb-2">{knight.name}</h1>
              <h2 className="text-xl text-wardens-gold mb-6">{knight.role}</h2>

              <div className="space-y-6">
                {/* Social Links */}
                {knight.twitter && (
                  <div className="flex items-center">
                    <Twitter className="h-5 w-5 text-wardens-gold mr-3" />
                    <Link
                      href={knight.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-wardens-gold hover:underline"
                    >
                      @{knight.twitter.split("/").pop()}
                    </Link>
                  </div>
                )}

                {/* Top Genres */}
                {knight.topGenres && (
                  <div className="flex items-start">
                    <Gamepad2 className="h-5 w-5 text-wardens-gold mr-3 mt-1" />
                    <div>
                      <h3 className="text-sm font-semibold text-wardens-gold">TOP GAME GENRES</h3>
                      <p className="text-gray-300">{knight.topGenres.join(", ")}</p>
                    </div>
                  </div>
                )}

                {/* Top Web2 Games */}
                {knight.topWeb2Games && (
                  <div className="flex items-start">
                    <Trophy className="h-5 w-5 text-wardens-gold mr-3 mt-1" />
                    <div>
                      <h3 className="text-sm font-semibold text-wardens-gold">TOP WEB2 GAMES</h3>
                      <p className="text-gray-300">{knight.topWeb2Games.join(", ")}</p>
                    </div>
                  </div>
                )}

                {/* Top Web3 Games */}
                {knight.topWeb3Games && (
                  <div className="flex items-start">
                    <Trophy className="h-5 w-5 text-wardens-gold mr-3 mt-1" />
                    <div>
                      <h3 className="text-sm font-semibold text-wardens-gold">TOP WEB3 GAMES</h3>
                      <p className="text-gray-300">{knight.topWeb3Games.join(", ")}</p>
                    </div>
                  </div>
                )}

                {/* Top Gaming Memory */}
                {knight.topMemory && (
                  <div className="flex items-start">
                    <Memory className="h-5 w-5 text-wardens-gold mr-3 mt-1" />
                    <div>
                      <h3 className="text-sm font-semibold text-wardens-gold">TOP GAMING MEMORY</h3>
                      <p className="text-gray-300">{knight.topMemory}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <SectionDivider />
    </main>
  )
}
