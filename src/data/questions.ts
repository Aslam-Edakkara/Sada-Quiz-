export type Question = {
  id: string;
  question: string;
  options: string[]; // 4
  correct: number; // index 0-3
  category?: string;
};

// Question bank: Sports & Current Affairs (Vol. 5) + Global Affairs & Geopolitics (Vol. 7)
// 100 questions covering 2023-2026
export const DEFAULT_QUESTIONS: Question[] = [
  // ===== SPORTS & CURRENT AFFAIRS (50) =====
  { id: "s1", question: "Who won the 2024 ICC Men's T20 World Cup title?", options: ["South Africa", "India", "Australia", "England"], correct: 1, category: "Sports" },
  { id: "s2", question: "Which country won the 2024 UEFA Euro Cup?", options: ["England", "Spain", "France", "Germany"], correct: 1, category: "Sports" },
  { id: "s3", question: "Who is the first Indian shooter to win two medals in a single Olympic edition (Paris 2024)?", options: ["Abhinav Bindra", "Manu Bhaker", "Rajyavardhan Rathore", "Gagan Narang"], correct: 1, category: "Sports" },
  { id: "s4", question: "Which team won the 2023-24 Santosh Trophy?", options: ["Services", "Goa", "Kerala", "West Bengal"], correct: 0, category: "Sports" },
  { id: "s5", question: "Who is the captain of the Indian Men's Football Team as of early 2026?", options: ["Sunil Chhetri", "Gurpreet Singh Sandhu", "Sandesh Jhingan", "Lallianzuala Chhangte"], correct: 1, category: "Sports" },
  { id: "s6", question: "Which stadium hosted the final of the 2023 ICC Men's Cricket World Cup?", options: ["Wankhede Stadium", "Narendra Modi Stadium", "Eden Gardens", "M. Chinnaswamy Stadium"], correct: 1, category: "Sports" },
  { id: "s7", question: "Who won the 2024 Australian Open Men's Singles title?", options: ["Novak Djokovic", "Jannik Sinner", "Daniil Medvedev", "Carlos Alcaraz"], correct: 1, category: "Sports" },
  { id: "s8", question: "Which Indian athlete won the silver medal in Javelin Throw at the 2024 Paris Olympics?", options: ["Kishore Jena", "Neeraj Chopra", "Arshad Nadeem", "DP Manu"], correct: 1, category: "Sports" },
  { id: "s9", question: "Who was awarded the 2023 Ballon d'Or (Men's)?", options: ["Erling Haaland", "Lionel Messi", "Kylian Mbappé", "Rodri"], correct: 1, category: "Sports" },
  { id: "s10", question: "Which country won the 2024 Copa América title?", options: ["Colombia", "Argentina", "Brazil", "Uruguay"], correct: 1, category: "Sports" },
  { id: "s11", question: "Who won the 2024 Wimbledon Men's Singles title?", options: ["Novak Djokovic", "Carlos Alcaraz", "Jannik Sinner", "Daniil Medvedev"], correct: 1, category: "Sports" },
  { id: "s12", question: "Which Indian Grandmaster became the world number 1 Indian in early 2024?", options: ["Viswanathan Anand", "D Gukesh", "R Praggnanandhaa", "Vidit Gujrathi"], correct: 1, category: "Sports" },
  { id: "s13", question: "Who won the 2023 FIFA Women's World Cup?", options: ["England", "Spain", "USA", "Sweden"], correct: 1, category: "Sports" },
  { id: "s14", question: "Which state hosted the 2024 Khelo India Youth Games?", options: ["Haryana", "Tamil Nadu", "Madhya Pradesh", "Karnataka"], correct: 1, category: "Sports" },
  { id: "s15", question: "Who is the first Indian table tennis player to reach the pre-quarterfinals of the Olympics (Paris 2024)?", options: ["Sharath Kamal", "Manika Batra", "Sreeja Akula", "Sathiyan Gnanasekaran"], correct: 2, category: "Sports" },
  { id: "s16", question: "Which countries will host the 2026 FIFA World Cup?", options: ["Qatar", "USA, Canada, & Mexico", "Argentina & Uruguay", "Morocco, Spain, & Portugal"], correct: 1, category: "Sports" },
  { id: "s17", question: "Who won the 2024 IPL (Indian Premier League) title?", options: ["Sunrisers Hyderabad", "Kolkata Knight Riders", "Chennai Super Kings", "Mumbai Indians"], correct: 1, category: "Sports" },
  { id: "s18", question: "Who won the Orange Cap in IPL 2024?", options: ["Travis Head", "Virat Kohli", "Ruturaj Gaikwad", "Abhishek Sharma"], correct: 1, category: "Sports" },
  { id: "s19", question: "Which country won the 2024 ICC Under-19 Men's Cricket World Cup?", options: ["India", "Australia", "South Africa", "Pakistan"], correct: 1, category: "Sports" },
  { id: "s20", question: "Who won the Major Dhyan Chand Khel Ratna Award for the year 2023?", options: ["Neeraj Chopra", "Satwiksairaj Rankireddy & Chirag Shetty", "Mohammed Shami", "Sheetal Devi"], correct: 1, category: "Sports" },
  { id: "s21", question: "Which Indian cricketer was awarded the Arjuna Award in 2024?", options: ["Shubman Gill", "Mohammed Shami", "Suryakumar Yadav", "Rishabh Pant"], correct: 1, category: "Sports" },
  { id: "s22", question: "Which country is the venue for the 2025 ICC Champions Trophy?", options: ["India", "Pakistan", "Sri Lanka", "UAE"], correct: 1, category: "Sports" },
  { id: "s23", question: "Who won the 2024 Women's Premier League (WPL) title?", options: ["Delhi Capitals", "Royal Challengers Bangalore", "Mumbai Indians", "UP Warriorz"], correct: 1, category: "Sports" },
  { id: "s24", question: "Who won the Men's Singles title at the 2024 All England Open Badminton Championships?", options: ["Viktor Axelsen", "Jonatan Christie", "Anthony Ginting", "Lakshya Sen"], correct: 1, category: "Sports" },
  { id: "s25", question: "Which Indian wrestler won a bronze medal at the 2024 Paris Olympics?", options: ["Bajrang Punia", "Aman Sehrawat", "Ravi Kumar Dahiya", "Vinesh Phogat"], correct: 1, category: "Sports" },
  { id: "s26", question: "Who is the President of the Indian Olympic Association (IOA) as of 2025?", options: ["Narinder Batra", "PT Usha", "Rajeev Mehta", "Sourav Ganguly"], correct: 1, category: "Sports" },
  { id: "s27", question: "Which state hosted the 37th National Games in late 2023?", options: ["Gujarat", "Goa", "Kerala", "Uttarakhand"], correct: 1, category: "Sports" },
  { id: "s28", question: "Who holds the record for most centuries in ODI cricket history as of 2025?", options: ["Sachin Tendulkar", "Virat Kohli", "Rohit Sharma", "Babar Azam"], correct: 1, category: "Sports" },
  { id: "s29", question: "Which club won the 2023-24 Indian Super League (ISL) Cup (Final)?", options: ["Mohun Bagan SG", "Mumbai City FC", "Kerala Blasters", "FC Goa"], correct: 1, category: "Sports" },
  { id: "s30", question: "Who won the 2024 Laureus World Sportsman of the Year award?", options: ["Lionel Messi", "Novak Djokovic", "Max Verstappen", "Erling Haaland"], correct: 1, category: "Sports" },
  { id: "s31", question: "Which country won the Sultan Azlan Shah Cup 2024 (Hockey)?", options: ["Pakistan", "Japan", "Malaysia", "South Korea"], correct: 1, category: "Sports" },
  { id: "s32", question: "Who is the head coach of the Indian Men's Cricket Team as of 2025?", options: ["Rahul Dravid", "Gautam Gambhir", "VVS Laxman", "Justin Langer"], correct: 1, category: "Sports" },
  { id: "s33", question: "Where were the 1st Khelo India Para Games held in late 2023?", options: ["Mumbai", "New Delhi", "Bengaluru", "Chennai"], correct: 1, category: "Sports" },
  { id: "s34", question: "Which university won the overall title at the 4th Khelo India University Games (2024)?", options: ["Panjab University", "Chandigarh University", "Guru Nanak Dev University", "Jain University"], correct: 1, category: "Sports" },
  { id: "s35", question: "Who won the 2024 French Open Women's Singles title?", options: ["Aryna Sabalenka", "Iga Swiatek", "Coco Gauff", "Elena Rybakina"], correct: 1, category: "Sports" },
  { id: "s36", question: "Which country officially withdrew from the 'Treaty on Conventional Armed Forces in Europe' in late 2023?", options: ["USA", "Russia", "China", "France"], correct: 1, category: "Current Affairs" },
  { id: "s37", question: "Who was appointed as the 51st Chief Justice of India in November 2024?", options: ["Justice D.Y. Chandrachud", "Justice Sanjiv Khanna", "Justice B.R. Gavai", "Justice Hima Kohli"], correct: 1, category: "Current Affairs" },
  { id: "s38", question: "Which Indian state became the first to implement a Uniform Civil Code (UCC) in 2024?", options: ["Goa", "Uttarakhand", "Gujarat", "Assam"], correct: 1, category: "Current Affairs" },
  { id: "s39", question: "Who was elected as the President of Sri Lanka in September 2024?", options: ["Ranil Wickremesinghe", "Anura Kumara Dissanayake", "Sajith Premadasa", "Mahinda Rajapaksa"], correct: 1, category: "Current Affairs" },
  { id: "s40", question: "What is the theme for the 2026 World Environment Day?", options: ["Beat Plastic Pollution", "Land Restoration, Desertification and Drought Resilience", "Ecosystem Restoration", "Only One Earth"], correct: 1, category: "Current Affairs" },
  { id: "s41", question: "Which city hosted the 4th India-Africa Forum Summit in May 2026?", options: ["New Delhi", "Mumbai", "Addis Ababa", "Nairobi"], correct: 0, category: "Current Affairs" },
  { id: "s42", question: "Who is the Secretary-General of the United Nations as of 2026?", options: ["Ban Ki-moon", "António Guterres", "Amina J. Mohammed", "Tedros Adhanom"], correct: 1, category: "Current Affairs" },
  { id: "s43", question: "Which country officially joined NATO as its 32nd member in 2024?", options: ["Finland", "Sweden", "Ukraine", "Georgia"], correct: 1, category: "Current Affairs" },
  { id: "s44", question: "Who won the Nobel Peace Prize in 2024?", options: ["Narges Mohammadi", "Nihon Hidankyo", "World Food Programme", "Maria Ressa"], correct: 1, category: "Current Affairs" },
  { id: "s45", question: "Which Indian city was recognized as the first 'City of Literature' by UNESCO in 2023?", options: ["Gwalior", "Kozhikode", "Varanasi", "Jaipur"], correct: 1, category: "Current Affairs" },
  { id: "s46", question: "What is the rank of India in the 2024 World Press Freedom Index?", options: ["150", "159", "161", "142"], correct: 1, category: "Current Affairs" },
  { id: "s47", question: "Who won the 2024 Booker Prize for the novel 'Orbital'?", options: ["Paul Lynch", "Samantha Harvey", "Shehan Karunatilaka", "Douglas Stuart"], correct: 1, category: "Current Affairs" },
  { id: "s48", question: "Which Indian state launched the 'K-Smart' application for local body services?", options: ["Karnataka", "Kerala", "Tamil Nadu", "Andhra Pradesh"], correct: 1, category: "Current Affairs" },
  { id: "s49", question: "Who was appointed as the first woman Director General of the Forest Service in India in 2024?", options: ["Nina Singh", "Kanchan Devi", "Rashmi Shukla", "Aruna Sharma"], correct: 1, category: "Current Affairs" },
  { id: "s50", question: "Which country won the 2024 Thomas Cup (Badminton)?", options: ["Indonesia", "China", "India", "Japan"], correct: 1, category: "Sports" },

  // ===== GLOBAL AFFAIRS & GEOPOLITICS (50) =====
  { id: "p1", question: "As of early 2026, which country continues to be a primary mediator in the Gaza ceasefire negotiations between Israel and Hamas?", options: ["Egypt", "Qatar", "USA", "All of the above"], correct: 3, category: "Geopolitics" },
  { id: "p2", question: "In 2024, which two countries signed a landmark mutual defense pact, pledging immediate military assistance if either is attacked?", options: ["Russia and North Korea", "China and Russia", "USA and Ukraine", "Iran and Syria"], correct: 0, category: "Geopolitics" },
  { id: "p3", question: "What is the name of the security partnership between Australia, the UK, and the USA focused on nuclear-powered submarines?", options: ["QUAD", "AUKUS", "NATO", "FIVE EYES"], correct: 1, category: "Geopolitics" },
  { id: "p4", question: "Which country officially withdrew from the Treaty on Conventional Armed Forces in Europe (CFE) in November 2023?", options: ["USA", "Russia", "Germany", "Ukraine"], correct: 1, category: "Geopolitics" },
  { id: "p5", question: "In early 2024, unsealed court documents related to which high-profile figure (often called the 'Epstein Files') named various global personalities?", options: ["Harvey Weinstein", "Jeffrey Epstein", "Sam Bankman-Fried", "Sean Diddy Combs"], correct: 1, category: "Geopolitics" },
  { id: "p6", question: "Which group of islands in the South China Sea is a major point of geopolitical tension between China and the Philippines as of 2025-26?", options: ["Spratly Islands", "Senkaku Islands", "Kuril Islands", "Andaman Islands"], correct: 0, category: "Geopolitics" },
  { id: "p7", question: "In 2024, which international body issued an arrest warrant for Israeli PM Benjamin Netanyahu over alleged war crimes in Gaza?", options: ["ICJ", "ICC", "UN Security Council", "Interpol"], correct: 1, category: "Geopolitics" },
  { id: "p8", question: "Which African country experienced a major civil war starting in 2023 between the national army and the Rapid Support Forces (RSF)?", options: ["Ethiopia", "Sudan", "Niger", "Mali"], correct: 1, category: "Geopolitics" },
  { id: "p9", question: "The 'Abraham Accords' refers to the normalization of ties between Israel and which group of countries?", options: ["Arab Nations", "European Nations", "BRICS Nations", "NATO Nations"], correct: 0, category: "Geopolitics" },
  { id: "p10", question: "Who is the President of Ukraine during the ongoing conflict with Russia (as of 2026)?", options: ["Petro Poroshenko", "Volodymyr Zelenskyy", "Vitali Klitschko", "Denys Shmyhal"], correct: 1, category: "Geopolitics" },
  { id: "p11", question: "Which country hosted the 2024 NATO Summit, marking the 75th anniversary of the alliance?", options: ["Belgium", "USA", "Lithuania", "UK"], correct: 1, category: "Geopolitics" },
  { id: "p12", question: "In 2024, which country's parliament voted to join NATO, ending decades of military non-alignment?", options: ["Finland", "Sweden", "Switzerland", "Austria"], correct: 1, category: "Geopolitics" },
  { id: "p13", question: "The 'Red Sea Crisis' (2023-present) involves attacks on commercial ships by which rebel group?", options: ["Houthis", "Hezbollah", "Al-Shabaab", "Boko Haram"], correct: 0, category: "Geopolitics" },
  { id: "p14", question: "Which nation hosted the BRICS Plus summit in October 2024?", options: ["South Africa", "Russia", "Brazil", "China"], correct: 1, category: "Geopolitics" },
  { id: "p15", question: "What is the primary cause of tension between Guyana and Venezuela that intensified in late 2023?", options: ["Essequibo region dispute", "Gold mining rights", "Fishing zones", "Refugee crisis"], correct: 0, category: "Geopolitics" },
  { id: "p16", question: "In 2024, which world leader survived an assassination attempt during an election rally in Pennsylvania?", options: ["Joe Biden", "Donald Trump", "Justin Trudeau", "Emmanuel Macron"], correct: 1, category: "Geopolitics" },
  { id: "p17", question: "Which country's President died in a helicopter crash in May 2024, leading to sudden geopolitical uncertainty in the Middle East?", options: ["Iraq", "Iran", "Syria", "Lebanon"], correct: 1, category: "Geopolitics" },
  { id: "p18", question: "The 'Maldives-India' diplomatic row in 2024 was primarily triggered by comments regarding which Indian territory?", options: ["Lakshadweep", "Andaman Islands", "Kashmir", "Goa"], correct: 0, category: "Geopolitics" },
  { id: "p19", question: "Which treaty aims to prevent the spread of nuclear weapons and was a topic of intense discussion at the UN in 2025?", options: ["CTBT", "NPT", "START", "INF Treaty"], correct: 1, category: "Geopolitics" },
  { id: "p20", question: "Who became the Prime Minister of the United Kingdom in July 2024?", options: ["Rishi Sunak", "Keir Starmer", "Boris Johnson", "Liz Truss"], correct: 1, category: "Geopolitics" },
  { id: "p21", question: "What is the name of the operation launched by Israel against Hezbollah in Lebanon in late 2024?", options: ["Operation Northern Arrows", "Operation Iron Swords", "Operation Protective Edge", "Operation Peace for Galilee"], correct: 0, category: "Geopolitics" },
  { id: "p22", question: "Which country left the Economic Community of West African States (ECOWAS) in early 2024?", options: ["Niger", "Mali", "Burkina Faso", "All of the above"], correct: 3, category: "Geopolitics" },
  { id: "p23", question: "The 'Quad' security dialogue includes India, USA, Japan, and which other country?", options: ["Australia", "South Korea", "United Kingdom", "France"], correct: 0, category: "Geopolitics" },
  { id: "p24", question: "Which international agreement, focused on climate change, saw its first 'Global Stocktake' concluded at COP28?", options: ["Kyoto Protocol", "Paris Agreement", "Montreal Protocol", "Geneva Convention"], correct: 1, category: "Geopolitics" },
  { id: "p25", question: "In the context of the Ukraine war, what are 'Leopard 2' and 'Abrams'?", options: ["Fighter Jets", "Main Battle Tanks", "Drones", "Missile Systems"], correct: 1, category: "Geopolitics" },
  { id: "p26", question: "Which country hosted the G7 Summit in June 2024?", options: ["Germany", "Italy", "Japan", "France"], correct: 1, category: "Geopolitics" },
  { id: "p27", question: "Who is the Supreme Leader of Iran as of 2026?", options: ["Ali Khamenei", "Ebrahim Raisi", "Mohammad Mokhber", "Hassan Rouhani"], correct: 0, category: "Geopolitics" },
  { id: "p28", question: "The term 'Grey Zone Warfare' is frequently used in 2024-26 to describe the tactics of which country in the South China Sea?", options: ["USA", "China", "Vietnam", "Taiwan"], correct: 1, category: "Geopolitics" },
  { id: "p29", question: "Which global tech CEO was arrested in France in August 2024 regarding platform moderation issues?", options: ["Elon Musk", "Pavel Durov (Telegram)", "Mark Zuckerberg", "Sundar Pichai"], correct: 1, category: "Geopolitics" },
  { id: "p30", question: "What is the 'I2U2' group often referred to as in geopolitical discussions?", options: ["West Asian Quad", "European Union 2.0", "Asian NATO", "African Union"], correct: 0, category: "Geopolitics" },
  { id: "p31", question: "Which country expelled Indian diplomats in 2023-24 following allegations related to Hardeep Singh Nijjar?", options: ["USA", "Canada", "UK", "Australia"], correct: 1, category: "Geopolitics" },
  { id: "p32", question: "The 'Indo-Pacific Economic Framework' (IPEF) is a trade initiative led by which country?", options: ["India", "China", "USA", "Japan"], correct: 2, category: "Geopolitics" },
  { id: "p33", question: "Which country saw the return of Donald Tusk as Prime Minister in late 2023, shifting its stance towards the EU?", options: ["Hungary", "Poland", "Slovakia", "Czech Republic"], correct: 1, category: "Geopolitics" },
  { id: "p34", question: "Which nation's membership in the African Union was suspended following a coup in 2023?", options: ["Niger", "Kenya", "Egypt", "South Africa"], correct: 0, category: "Geopolitics" },
  { id: "p35", question: "The 'Wagner Group' is a private military company associated with which country?", options: ["Ukraine", "Russia", "USA", "Israel"], correct: 1, category: "Geopolitics" },
  { id: "p36", question: "Who won the presidential election in Taiwan in January 2024, a result closely watched by China?", options: ["Tsai Ing-wen", "Lai Ching-te", "Hou Yu-ih", "Ko Wen-je"], correct: 1, category: "Geopolitics" },
  { id: "p37", question: "Which city hosted the COP28 climate summit in late 2023?", options: ["Dubai", "Sharm El-Sheikh", "Glasgow", "Baku"], correct: 0, category: "Geopolitics" },
  { id: "p38", question: "The 'Grain Deal' (Black Sea Grain Initiative) was mediated by the UN and which other country?", options: ["Turkey", "Egypt", "Poland", "Romania"], correct: 0, category: "Geopolitics" },
  { id: "p39", question: "In 2024, South Africa filed a case against Israel at the ICJ alleging what?", options: ["Genocide", "Economic fraud", "Illegal occupation", "Maritime piracy"], correct: 0, category: "Geopolitics" },
  { id: "p40", question: "Which country's economy officially entered a recession in early 2024, losing its spot as the world's 3rd largest economy to Germany?", options: ["UK", "Japan", "France", "China"], correct: 1, category: "Geopolitics" },
  { id: "p41", question: "Who was elected as the Prime Minister of Pakistan following the February 2024 elections?", options: ["Imran Khan", "Shehbaz Sharif", "Nawaz Sharif", "Bilawal Bhutto"], correct: 1, category: "Geopolitics" },
  { id: "p42", question: "The 'Belt and Road Initiative' (BRI) is a massive infrastructure project by which country?", options: ["USA", "India", "China", "Russia"], correct: 2, category: "Geopolitics" },
  { id: "p43", question: "Which organization celebrated its 75th anniversary in 2024?", options: ["UN", "NATO", "WHO", "WTO"], correct: 1, category: "Geopolitics" },
  { id: "p44", question: "Which country hosted the G20 Summit in 2023?", options: ["Indonesia", "India", "Brazil", "South Africa"], correct: 1, category: "Geopolitics" },
  { id: "p45", question: "Who is the Crown Prince and Prime Minister of Saudi Arabia?", options: ["Mohammed bin Salman", "Salman bin Abdulaziz", "Nayef bin Abdulaziz", "Abdullah bin Abdulaziz"], correct: 0, category: "Geopolitics" },
  { id: "p46", question: "Which war began on October 7, 2023?", options: ["Russia-Ukraine War", "Israel-Hamas War", "Sudan Conflict", "Yemen Civil War"], correct: 1, category: "Geopolitics" },
  { id: "p47", question: "What is the name of the SpaceX program aimed at sending humans to Mars, which saw major test flights in 2024-25?", options: ["Starship", "Falcon 9", "Dragon", "Orion"], correct: 0, category: "Geopolitics" },
  { id: "p48", question: "Which country hosted the 2024 SCO (Shanghai Cooperation Organization) summit?", options: ["India", "Kazakhstan", "Uzbekistan", "China"], correct: 1, category: "Geopolitics" },
  { id: "p49", question: "Who is the Chancellor of Germany as of 2026?", options: ["Angela Merkel", "Olaf Scholz", "Friedrich Merz", "Annalena Baerbock"], correct: 1, category: "Geopolitics" },
  { id: "p50", question: "Which international court is based in The Hague and deals with legal disputes between states?", options: ["ICC", "ICJ", "ECJ", "PCA"], correct: 1, category: "Geopolitics" },
];

export const PRIZE_LADDER = [
  1000, 2000, 3000, 5000, 10000,
  20000, 40000, 80000, 160000, 320000,
  640000, 1250000, 2500000, 5000000, 10000000,
];

export const SAFE_LEVELS = [4, 9]; // ₹10,000 and ₹3,20,000

export function formatINR(n: number): string {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(n % 10000000 === 0 ? 0 : 2)} Crore`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(n % 100000 === 0 ? 0 : 2)} Lakh`;
  return `₹${n.toLocaleString("en-IN")}`;
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
