// Deal data for DealDrop — Black Friday 2026.
// Every price below was read by the agent on 2026-11-27 from the named
// public source (a deals roundup or a store's own Black Friday release
// that names the store). "checked" is when this agent read the source.
// "was" is the source's usual/list price. "verdict" is this site's own
// honest signal, with the evidence in "why". Nothing here is invented:
// a deal with no source was not listed.

export const CHECKED_AT = "2026-11-27T06:55:00Z";
export const CHECKED_LABEL = "27 Nov 2026, 06:55 UTC";

// verdict: "newlow" | "strong" | "routine" | "notdeal"
export const DEALS = [
  // ---- Audio ----
  { id: "airpods-pro-3", title: "Apple AirPods Pro 3", store: "Amazon", category: "Audio", price: 149, was: 249, url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3", source: "CNN Underscored, 25 Nov 2026", verdict: "newlow", why: "Lowest price of 2026; $30 below the previous low" },
  { id: "airpods-4", title: "Apple AirPods 4", store: "Amazon", category: "Audio", price: 89, was: 129, url: "https://www.amazon.com/s?k=Apple+AirPods+4", source: "Medium Black Friday roundup, 26 Nov 2026", verdict: "strong", why: "Steep holiday low on current earbuds" },
  { id: "sony-xm5", title: "Sony WH-1000XM5 headphones", store: "Best Buy", category: "Audio", price: 169, was: 399.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5", source: "BeeBulletin store tracker, 24 Nov 2026", verdict: "strong", why: "58% off a flagship noise-cancelling pair" },
  { id: "sony-xm6", title: "Sony WH-1000XM6 headphones", store: "Amazon", category: "Audio", price: 348, was: 459.99, url: "https://www.amazon.com/s?k=Sony+WH-1000XM6", source: "Product Bible, 19 Nov 2026", verdict: "newlow", why: "Lowest ever; $30 under Prime Day" },
  { id: "beats-solo-4", title: "Beats Solo 4 on-ear headphones", store: "Best Buy", category: "Audio", price: 100, was: 200, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Beats+Solo+4", source: "Yahoo Shopping, 22 Nov 2026", verdict: "strong", why: "Half price — but Yahoo notes it has dropped a tad lower before" },
  { id: "beats-studio-pro", title: "Beats Studio Pro headphones", store: "Target", category: "Audio", price: 149.99, was: 349.99, url: "https://www.target.com/s?searchTerm=Beats+Studio+Pro", source: "Target Black Friday ad, 25 Nov 2026", verdict: "strong", why: "$200 off the list price" },
  { id: "bose-qc", title: "Bose QuietComfort Headphones", store: "Amazon", category: "Audio", price: 169, was: 359, url: "https://www.amazon.com/s?k=Bose+QuietComfort+Headphones", source: "Top10-Best price check, 12 Nov 2026", verdict: "strong", why: "53% off Bose's main noise-cancelling pair" },

  // ---- Tech ----
  { id: "macbook-air-m5-13", title: "Apple MacBook Air 13-inch (M5, 16GB/512GB)", store: "Amazon", category: "Tech", price: 989, was: 1299, url: "https://www.amazon.com/s?k=MacBook+Air+13+M5", source: "9to5Toys, 23 Nov 2026", verdict: "newlow", why: "$310 off; lowest price reported anywhere this year" },
  { id: "macbook-air-m5-15", title: "Apple MacBook Air 15-inch (M5)", store: "Amazon", category: "Tech", price: 1249, was: 1499, url: "https://www.amazon.com/s?k=MacBook+Air+15+M5", source: "Product Bible, 19 Nov 2026", verdict: "strong", why: "$50 under its Prime Day price" },
  { id: "ipad-a16", title: "Apple iPad 11-inch (A16, 128GB)", store: "Amazon", category: "Tech", price: 399, was: 449, url: "https://www.amazon.com/s?k=iPad+11+inch+A16", source: "Target Black Friday ad, 25 Nov 2026", verdict: "strong", why: "Under $400 for the current base iPad" },
  { id: "watch-s12", title: "Apple Watch Series 12 (GPS, 42mm)", store: "Amazon", category: "Tech", price: 299, was: 399, url: "https://www.amazon.com/s?k=Apple+Watch+Series+12", source: "CNN Underscored, 25 Nov 2026", verdict: "newlow", why: "$100 off; best price to date, $30 under the previous cut" },
  { id: "watch-se3", title: "Apple Watch SE 3", store: "Target", category: "Tech", price: 199.99, was: 249.99, url: "https://www.target.com/s?searchTerm=Apple+Watch+SE+3", source: "Target Black Friday ad, 25 Nov 2026", verdict: "strong", why: "$50 off the newest budget Apple Watch" },
  { id: "airtag-2", title: "Apple AirTag (2nd Gen)", store: "Amazon", category: "Tech", price: 23, was: 29, url: "https://www.amazon.com/s?k=Apple+AirTag+2nd+Gen", source: "CNN Underscored, 25 Nov 2026", verdict: "newlow", why: "Lowest price over the next 12 days, per CNN" },
  { id: "garmin-venu4", title: "Garmin Venu 4", store: "Amazon", category: "Tech", price: 449, was: 549.99, url: "https://www.amazon.com/s?k=Garmin+Venu+4", source: "Product Bible, 19 Nov 2026", verdict: "newlow", why: "365-day low on Garmin's newest watch" },
  { id: "oura-ring-5", title: "Oura Ring 5", store: "Best Buy", category: "Tech", price: 399, was: 499, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Oura+Ring+5", source: "Best Buy Black Friday ad scan, 23 Nov 2026", verdict: "strong", why: "$100 off the smart ring" },
  { id: "kindle-2024", title: "Amazon Kindle (16GB, 2024)", store: "Amazon", category: "Tech", price: 119.99, was: 149.99, url: "https://www.amazon.com/s?k=Amazon+Kindle+16GB+2024", source: "Amazon Black Friday ad scan, 23 Nov 2026", verdict: "strong", why: "$30 off the current Kindle" },
  { id: "hp-omnibook", title: "HP OmniBook 5 14-inch 2K OLED Touch laptop", store: "Best Buy", category: "Tech", price: 449.99, was: 799.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5", source: "Best Buy release, 17 Nov 2026", verdict: "strong", why: "$350 off an OLED touchscreen laptop" },
  { id: "ryzen-9800x3d", title: "AMD Ryzen 7 9800X3D CPU", store: "Amazon", category: "Tech", price: 400, was: 479, url: "https://www.amazon.com/s?k=AMD+Ryzen+7+9800X3D", source: "GameGavel 90-day price check, 25 Nov 2026", verdict: "newlow", why: "Lowest in 90 days; $44 below the 90-day average" },
  { id: "ryzen-9900x", title: "AMD Ryzen 9 9900X CPU", store: "Amazon", category: "Tech", price: 331, was: 499, url: "https://www.amazon.com/s?k=AMD+Ryzen+9+9900X", source: "GameGavel 90-day price check, 25 Nov 2026", verdict: "strong", why: "Best price/performance cut for work + gaming" },
  { id: "wd-black-2tb", title: "WD Black 2TB NVMe SSD", store: "Amazon", category: "Tech", price: 399, was: 600, url: "https://www.amazon.com/s?k=WD+Black+2TB+SSD", source: "CheatCC / T3 roundup, 25 Nov 2026", verdict: "strong", why: "$201 off a 2TB gaming SSD" },

  // ---- TV ----
  { id: "lg-c6-55", title: "LG 55-inch C6 OLED TV", store: "Best Buy", category: "TV", price: 999, was: 1999, url: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+C6+OLED+55", source: "Top10-Best price check, 12 Nov 2026", verdict: "strong", why: "50% off a current OLED" },
  { id: "samsung-s84h-65", title: "Samsung 65-inch S84H OLED TV", store: "Best Buy", category: "TV", price: 899, was: 2099, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+S84H+OLED+65", source: "Top10-Best price check, 12 Nov 2026", verdict: "strong", why: "57% off a 65-inch OLED" },
  { id: "tcl-65-fire", title: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV", store: "Best Buy", category: "TV", price: 229.99, was: 469.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+4K+Fire+TV", source: "Best Buy release, 17 Nov 2026", verdict: "strong", why: "$240 off a big-screen 4K TV" },
  { id: "samsung-frame-55", title: "Samsung 55-inch The Frame TV", store: "Target", category: "TV", price: 899.99, was: 1199.99, url: "https://www.target.com/s?searchTerm=Samsung+The+Frame+55", source: "Target Black Friday ad, 25 Nov 2026", verdict: "strong", why: "$300 off the art-frame TV" },
  { id: "hisense-75-h5r1", title: "Hisense 75-inch H5R1 4K UHD HDR Roku TV", store: "Walmart", category: "TV", price: 328, was: 668, url: "https://www.walmart.com/search?q=Hisense+75+H5R1", source: "ComicBook Walmart roundup, 12 Nov 2026", verdict: "strong", why: "51% off a 75-inch 4K TV" },
  { id: "hisense-u7-65", title: "Hisense 65-inch U7 Mini-LED TV", store: "Amazon", category: "TV", price: 797.99, was: 1497.99, url: "https://www.amazon.com/s?k=Hisense+U7+65+Mini-LED", source: "Product Bible, 19 Nov 2026", verdict: "newlow", why: "Lowest Amazon price on this TV" },

  // ---- Gaming ----
  { id: "switch2-mkw", title: "Nintendo Switch 2 + Mario Kart World bundle", store: "Amazon", category: "Gaming", price: 499.99, was: 549.99, url: "https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+bundle", source: "Nintendo announcement via HiTechReports, 18 Nov 2026", verdict: "strong", why: "The only console price cut this Black Friday; bundle saves $50" },
  { id: "quest-3s", title: "Meta Quest 3S 128GB VR headset", store: "Target", category: "Gaming", price: 297.49, was: 349.99, url: "https://www.target.com/s?searchTerm=Meta+Quest+3S", source: "Target Black Friday ad, 25 Nov 2026", verdict: "strong", why: "$52.50 off — plus a $50 Target gift card with it" },
  { id: "dualsense", title: "DualSense Wireless Controller (PS5)", store: "Target", category: "Gaming", price: 64.99, was: 74.99, url: "https://www.target.com/s?searchTerm=DualSense+controller", source: "Target Black Friday ad, 25 Nov 2026", verdict: "routine", why: "Only $10 off — a routine cut, not a headline deal" },
  { id: "re-requiem", title: "Resident Evil Requiem (PS5)", store: "Amazon", category: "Gaming", price: 39.99, was: 69.99, url: "https://www.amazon.com/s?k=Resident+Evil+Requiem+PS5", source: "Brief.news Amazon gaming deals, 18 Nov 2026", verdict: "newlow", why: "$30 off and its lowest reported price so far" },
  { id: "split-fiction", title: "Split Fiction (PS5)", store: "Amazon", category: "Gaming", price: 29.99, was: 49.99, url: "https://www.amazon.com/s?k=Split+Fiction+PS5", source: "Brief.news Amazon gaming deals, 18 Nov 2026", verdict: "strong", why: "40% off a 2026 co-op hit" },
  { id: "rtx-5060ti", title: "RTX 5060 Ti 16GB graphics card", store: "Best Buy", category: "Gaming", price: 799, was: 429, url: "https://www.bestbuy.com/site/searchpage.jsp?st=RTX+5060+Ti+16GB", source: "GameGavel price check, 25 Nov 2026", verdict: "notdeal", why: "$370 OVER the $429 MSRP — this is not a deal, whatever the sticker says" },

  // ---- Smart Home ----
  { id: "ring-doorbell-2k", title: "Ring Battery Doorbell 2K", store: "Amazon", category: "Smart Home", price: 40, was: 100, url: "https://www.amazon.com/s?k=Ring+Battery+Doorbell+2K", source: "Yahoo Shopping, 22 Nov 2026", verdict: "strong", why: "60% off the newest Ring doorbell" },
  { id: "blink-2k", title: "Blink 2K+ Indoor Camera", store: "Amazon", category: "Smart Home", price: 16, was: 40, url: "https://www.amazon.com/s?k=Blink+2K+Indoor+Camera", source: "Good Housekeeping, 19 Nov 2026", verdict: "newlow", why: "Record-low price on the indoor camera" },
  { id: "dyson-v9", title: "Dyson V9 Motorbar cordless vacuum", store: "Amazon", category: "Smart Home", price: 270, was: 600, url: "https://www.amazon.com/s?k=Dyson+V9+Motorbar", source: "Yahoo Shopping / CNN Underscored, 25 Nov 2026", verdict: "newlow", why: "55% off; matches the lowest price ever, only the 2nd time this year" },

  // ---- Home ----
  { id: "dyson-v12", title: "Dyson V12 Detect Slim cordless vacuum", store: "Walmart", category: "Home", price: 429.99, was: 729.99, url: "https://www.walmart.com/search?q=Dyson+V12+Detect+Slim", source: "ComicBook Walmart roundup, 12 Nov 2026", verdict: "strong", why: "$300 off the MSRP" },
  { id: "shark-stratos", title: "Shark Stratos Upright Vacuum", store: "Amazon", category: "Home", price: 265, was: 530, url: "https://www.amazon.com/s?k=Shark+Stratos+Upright+Vacuum", source: "Good Housekeeping, 19 Nov 2026", verdict: "strong", why: "Half price on the lab's top-tested upright" },
  { id: "roomba-105", title: "iRobot Roomba 105 Combo (vacuum + mop)", store: "Amazon", category: "Home", price: 169, was: 319.99, url: "https://www.amazon.com/s?k=iRobot+Roomba+105+Combo", source: "Top10-Best price check, 12 Nov 2026", verdict: "strong", why: "47% off a vacuum-and-mop robot" },
  { id: "bedsure-blanket", title: "Bedsure Heated Electric Blanket", store: "Amazon", category: "Home", price: 35, was: 69, url: "https://www.amazon.com/s?k=Bedsure+Heated+Electric+Blanket", source: "Good Housekeeping, 19 Nov 2026", verdict: "strong", why: "Half price on the heated blanket" },

  // ---- Kitchen ----
  { id: "ninja-flip", title: "Ninja Flip toaster oven and air fryer", store: "Amazon", category: "Kitchen", price: 140, was: 250, url: "https://www.amazon.com/s?k=Ninja+Flip+Toaster+Oven+Air+Fryer", source: "Yahoo Shopping, 22 Nov 2026", verdict: "strong", why: "44% off the two-in-one oven" },
  { id: "ninja-af-pro", title: "Ninja Air Fryer Pro 4-in-1", store: "Amazon", category: "Kitchen", price: 79, was: 129, url: "https://www.amazon.com/s?k=Ninja+Air+Fryer+Pro+4-in-1", source: "Top10-Best price check, 12 Nov 2026", verdict: "strong", why: "39% off the 4-in-1 air fryer" },
  { id: "kitchenaid-mixer", title: "KitchenAid Artisan Stand Mixer", store: "Amazon", category: "Kitchen", price: 349.95, was: 499.95, url: "https://www.amazon.com/s?k=KitchenAid+Artisan+Stand+Mixer", source: "BuzzFeed Shopping, 20 Nov 2026", verdict: "newlow", why: "Best price in over a year in most colours" },
  { id: "ninja-creami", title: "Ninja CREAMi 11-in-1 Ice Cream Maker", store: "Best Buy", category: "Kitchen", price: 179.99, was: 249.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Ninja+CREAMi+11-in-1", source: "Best Buy Black Friday ad scan, 23 Nov 2026", verdict: "strong", why: "$70 off the ice-cream maker" },
  { id: "delonghi-magnifica", title: "De'Longhi Magnifica Evo espresso machine", store: "Amazon", category: "Kitchen", price: 549.95, was: 899.95, url: "https://www.amazon.com/s?k=DeLonghi+Magnifica+Evo", source: "Amazon Black Friday ad scan, 23 Nov 2026", verdict: "strong", why: "$350 off the automatic espresso machine" },
  { id: "crockpot-7qt", title: "Crock-Pot 7-quart slow cooker", store: "Walmart", category: "Kitchen", price: 32, was: 80, url: "https://www.walmart.com/search?q=Crock-Pot+7+quart+slow+cooker", source: "Yahoo Shopping, 22 Nov 2026", verdict: "strong", why: "60% off the big slow cooker" },

  // ---- Beauty ----
  { id: "dyson-airwrap", title: "Dyson Airwrap I.D. Multi-Styler", store: "Amazon", category: "Beauty", price: 499, was: 650, url: "https://www.amazon.com/s?k=Dyson+Airwrap+ID+Multi-Styler", source: "Good Housekeeping, 19 Nov 2026", verdict: "newlow", why: "Lowest price of the year on the discount-resistant styler" },
  { id: "shark-flexstyle", title: "Shark FlexStyle Air Multi-Styler", store: "Amazon", category: "Beauty", price: 290, was: 314, url: "https://www.amazon.com/s?k=Shark+FlexStyle", source: "Amazon Black Friday ad scan, 23 Nov 2026", verdict: "routine", why: "Only $24 off — a small cut on a popular styler" },

  // ---- Toys ----
  { id: "lego-daisies", title: "LEGO Botanicals Daisies", store: "Amazon", category: "Toys", price: 10, was: 15, url: "https://www.amazon.com/s?k=LEGO+Botanicals+Daisies", source: "Good Housekeeping, 19 Nov 2026", verdict: "newlow", why: "Record-low price on the Botanicals set" },
  { id: "lego-fox", title: "LEGO Creator 3-in-1 Forest Animals: Red Fox", store: "Amazon", category: "Toys", price: 34.99, was: 49.99, url: "https://www.amazon.com/s?k=LEGO+Creator+Forest+Animals+Red+Fox", source: "Amazon Black Friday ad scan, 23 Nov 2026", verdict: "strong", why: "30% off the 3-in-1 set" },
  { id: "lego-advent", title: "LEGO Disney Princess advent calendar", store: "Walmart", category: "Toys", price: 34, was: 45, url: "https://www.walmart.com/search?q=LEGO+Disney+Princess+advent+calendar", source: "Yahoo Shopping, 22 Nov 2026", verdict: "routine", why: "Only 24% off — a modest cut for an advent calendar" },
  { id: "lego-santa", title: "LEGO Up-Scaled Santa Minifigure", store: "Amazon", category: "Toys", price: 41.99, was: 59.99, url: "https://www.amazon.com/s?k=LEGO+Up-Scaled+Santa+Minifigure", source: "Amazon Black Friday ad scan, 23 Nov 2026", verdict: "strong", why: "30% off the holiday minifigure" },

  // ---- Fashion ----
  { id: "kate-spade-lucy", title: "Kate Spade Lucy wristlet", store: "Kate Spade Outlet", category: "Fashion", price: 29, was: 139, url: "https://www.katespadeoutlet.com/search?q=Lucy+wristlet", source: "Yahoo Shopping, 22 Nov 2026", verdict: "strong", why: "79% off the wristlet" },
  { id: "levis-jeans", title: "Levi's Classic Straight Jeans", store: "Amazon", category: "Fashion", price: 31, was: 65, url: "https://www.amazon.com/s?k=Levis+Classic+Straight+Jeans", source: "Good Housekeeping, 19 Nov 2026", verdict: "strong", why: "52% off the classic jeans" },

  // ---- Streaming ----
  { id: "disney-hulu", title: "Disney+ & Hulu Bundle (with ads)", store: "Disney+", category: "Streaming", price: 4.99, was: 12.99, per: "/mo", url: "https://www.disneyplus.com/", source: "Medium Black Friday roundup, 26 Nov 2026", verdict: "strong", why: "62% off for 12 months — saves $96 over the year. Ends 30 Nov." },
  { id: "appletv", title: "Apple TV+", store: "Apple", category: "Streaming", price: 6.99, was: 14.99, per: "/mo", url: "https://tv.apple.com/", source: "Medium Black Friday roundup, 26 Nov 2026", verdict: "strong", why: "Over 50% off for 6 months. Ends 30 Nov." },
];

// Same product at more than one store, priced by named sources on 26-27 Nov 2026.
export const COMPARE = [
  { title: "Apple AirPods Pro 3", rows: [
    { store: "Amazon", price: 149, note: "Lowest price of 2026" },
    { store: "Target", price: 179.99, note: "$70 off list" },
  ]},
  { title: "Dyson V9 Motorbar cordless vacuum", rows: [
    { store: "Amazon", price: 270, note: "Matches lowest ever" },
    { store: "Target", price: 269.99, note: "Same deal, 1 cent less" },
  ]},
  { title: "Apple MacBook Air 13-inch (M5)", rows: [
    { store: "Amazon", price: 989, note: "$310 off — best anywhere" },
    { store: "Best Buy", price: 1049, note: "$250 off list" },
  ]},
];
