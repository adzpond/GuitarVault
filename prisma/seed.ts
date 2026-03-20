import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Database...');

  // --- Wipe Data ---
  await prisma.variantColor.deleteMany();
  await prisma.variantPickup.deleteMany();
  await prisma.color.deleteMany();
  await prisma.pickup.deleteMany();
  await prisma.variant.deleteMany();
  await prisma.model.deleteMany();
  await prisma.brand.deleteMany();

  // --- Brands ---
  const brandNames = [
    'Fender', 'Gibson', 'Ibanez', 'PRS', 'Yamaha', 'Epiphone', 'Squier',
    'Taylor', 'Martin', 'Gretsch', 'Rickenbacker', 'Guild', 'Hamer', 'Hagstrom'
  ];
  const brands: Record<string, { id: number, name: string }> = {};
  for (const b of brandNames) {
    brands[b] = await prisma.brand.create({ data: { name: b } });
  }

  // --- Colors ---
  const colorNames = [
    // Universal / Multi-brand
    "2-Color Sunburst", "3-Color Sunburst", "Black", "Olympic White", "Candy Apple Red", "Fiesta Red",
    "Butterscotch Blonde", "Natural", "TV Yellow", "Pelham Blue", "Frost Blue", "Cardinal Red",
    "Gold Mist Poly", "Copper", "Sherwood Green", "Fireglo", "Mapleglo", "Jetglo",
    "Orange Stain", "Cadillac Green",
    // Fender era-specific
    "Daphne Blue", "Surf Green", "Sonic Blue", "Desert Sand", "Inca Silver", "Shoreline Gold",
    "Lake Placid Blue", "Burgundy Mist", "Shell Pink", "Dark Night", "Miami Blue",
    "Vintage White", "Sea Foam Green",
    // Gibson core
    "Goldtop", "Ebony", "Heritage Cherry Sunburst", "Alpine White", "Transparent Cherry",
    // Gibson modern burst palette (missing in original)
    "Wine Red", "Honeyburst", "Tobacco Sunburst", "Vintage Sunburst", "Desert Burst",
    "Faded Cherry Sunburst", "Iced Tea", "Smokehouse Burst", "Tangerine Burst", "Unburst",
    "Blueberry Burst", "Bourbon Burst", "Ocean Blue", "Hot Pink Fade",
    "Honey Amber", "Cobalt Fade", "Mojave Fade", "Seafoam Green Fade",
    "Manhattan Midnight", "Silverburst",
    // Rickenbacker specific
    "Fireglo", "Mapleglo", "Jetglo",
    // Gretsch specific
    "Western Orange", "Anniversary Green", "Jaguar Tan",
    // PRS specific
    "Eriza Verde", "McCarty Tobacco Sunburst", "McCarty Smokeburst",
    // Squier / budget specific
    "Polar White", "Bullet White", "Lake Placid Blue"
  ].filter((v, i, a) => a.indexOf(v) === i); // deduplicate
  
  const colors: Record<string, { id: number, name: string }> = {};
  for (const c of colorNames) {
    colors[c] = await prisma.color.create({ data: { name: c } });
  }

  // --- Pickups ---
  const pickupConfigs = [
    "SSS", "HSS", "HSH", "HH", "HHH", "SS", "SH", "HS", "P90s", "Single Coil", "P-Bass", "J-Bass", "Acoustic",
    "Filter'Tron", "Gold Foil", "Broad'Tron", "FilterTron", "Soapbar", "Mini-Humbuckers", "G-Force Active",
    "Toaster Top", "High Gain", "Fideli'Tron"
  ];
  
  const pickups: Record<string, { id: number, configuration: string }> = {};
  for (const p of pickupConfigs) {
    pickups[p] = await prisma.pickup.create({ data: { configuration: p } });
  }

  // --- Helper ---
  // variants: [name, startYear, endYear, pickupConfigKeys[]]
  async function AddDetailedModel(
    brandId: number,
    name: string,
    variations: Array<[string, number, number | null, string[]]>
  ) {
    const model = await prisma.model.create({ data: { name, brandId } });
    for (const v of variations) {
      const [vname, startYear, endYear, vPickups] = v;
      await prisma.variant.create({
        data: {
          name: vname, startYear, endYear, modelId: model.id,
          colors: { create: colorNames.map(c => ({ colorId: colors[c].id })) },
          pickups: { create: vPickups.filter(p => pickups[p]).map(p => ({ pickupId: pickups[p].id })) },
        }
      });
    }
  }

  // Pickup config shorthand groups
  const strat    = ["SSS", "HSS", "HSH"];
  const tele     = ["SS", "HS", "SH", "HSH"];
  const hh       = ["HH"];
  const p90      = ["P90s"];
  const hhP90    = ["HH", "P90s"];
  const hhSingle = ["HH", "Single Coil"];
  const pBass    = ["P-Bass"];
  const jBass    = ["J-Bass"];
  const acoustic = ["Acoustic"];
  const filterTron   = ["Filter'Tron", "Broad'Tron", "Fideli'Tron"];
  const soakGold     = ["Soapbar", "Gold Foil", "Mini-Humbuckers"];

  // ─── Fender ───────────────────────────────────────────────────────
  const fStrat: Array<[string, number, number | null, string[]]> = [
    ["American Standard (Original)", 1986, 2000, strat],
    ["American Series",              2000, 2008, strat],
    ["American Standard (Update)",   2008, 2012, strat],
    ["American Standard (Final)",    2012, 2016, strat],
    ["American Elite",               2016, 2019, strat],
    ["American Professional",        2017, 2020, strat],
    ["American Professional II",     2020, null, strat],
    ["American Ultra",               2019, 2024, strat],
    ["American Ultra II",            2024, null, strat],
    ["American Ultra Luxe",          2021, null, strat],
    ["American Performer",           2018, null, strat],
    ["American Special",             2010, 2018, strat],
    ["American Deluxe",              1998, 2016, strat],
    ["American Original",            2018, 2022, strat],
    ["American Vintage II",          2022, null, strat],
    ["Highway One",                  2002, 2011, strat],
    ["Player",                       2018, 2024, strat],
    ["Player II",                    2024, null, strat],
    ["Player Plus",                  2021, null, strat],
    ["Vintera",                      2019, 2023, strat],
    ["Vintera II",                   2023, null, strat],
    ["Standard (Mexican)",           1991, 2018, strat],
    ["Classic Player",               2006, 2018, strat],
    ["Classic Series",               1999, 2019, strat],
  ];
  const fTele: Array<[string, number, number | null, string[]]> = fStrat.map(([n,s,e]) => [n,s,e,tele]);
  await AddDetailedModel(brands['Fender'].id, "Stratocaster", fStrat);
  await AddDetailedModel(brands['Fender'].id, "Telecaster", fTele);
  await AddDetailedModel(brands['Fender'].id, "Jazzmaster", [
    ["American Professional",      2017, 2020, strat],
    ["American Professional II",   2020, null, strat],
    ["American Ultra",             2019, null, strat],
    ["Vintera II '50s",            2023, null, strat],
    ["Player",                     2018, null, strat],
    ["American Vintage II '66",    2022, null, strat],
    ["Classic Player Special",     2008, 2018, strat],
  ]);
  await AddDetailedModel(brands['Fender'].id, "Jaguar", [
    ["American Professional",      2017, 2020, strat],
    ["American Professional II",   2020, null, strat],
    ["American Original '60s",     2018, 2022, strat],
    ["Vintera '60s",               2019, 2023, strat],
    ["Vintera II '70s",            2023, null, strat],
    ["Player",                     2018, null, strat],
    ["Classic Player Special",     2008, 2018, strat],
    ["Kurt Cobain Signature",      2011, null, strat],
  ]);
  await AddDetailedModel(brands['Fender'].id, "Mustang", [
    ["American Performer",         2018, null, strat],
    ["Vintera II '70s",            2023, null, strat],
    ["Player",                     2018, null, strat],
    ["Offset Series",              2016, 2018, strat],
  ]);
  const fBassStrat = fStrat.map(([n,s,e]) => [n,s,e,pBass] as [string,number,number|null,string[]]);
  await AddDetailedModel(brands['Fender'].id, "Precision Bass", fBassStrat);
  const fJBass = fStrat.map(([n,s,e]) => [n,s,e,jBass] as [string,number,number|null,string[]]);
  await AddDetailedModel(brands['Fender'].id, "Jazz Bass", fJBass);

  // ─── Gibson ───────────────────────────────────────────────────────
  await AddDetailedModel(brands['Gibson'].id, "Les Paul", [
    ["Standard",                      1952, null, hh],
    ["Standard (Modern Collection)",  2019, null, hh],
    ["Standard '50s",                 2019, null, hh],
    ["Standard '60s",                 2019, null, hh],
    ["Standard High Performance (HP)",2016, 2017, hh],
    ["Standard HP-II",                2018, 2019, hh],
    ["Standard 2015 (G-Force)",       2015, 2015, ["HH", "G-Force Active"]],
    ["Standard 2012-2014",            2012, 2014, hh],
    ["Traditional",                   2008, 2019, hh],
    ["Classic",                       1990, null, hhP90],
    ["Studio",                        1983, null, hh],
    ["Modern",                        2019, null, hh],
    ["Custom",                        1954, null, hh],
    ["Supreme",                       2003, null, hh],
    ["Historic R9 (1959 Reissue)",    1993, null, hh],
    ["Historic R8 (1958 Reissue)",    1993, null, hh],
    ["Historic R7 (1957 Goldtop)",    1993, null, hh],
    ["Historic R0 (1960 Reissue)",    1993, null, hh],
    ["Deluxe",                        1969, null, ["HH", "Mini-Humbuckers"]],
    ["Tribute",                       2010, 2023, hh],
    ["Junior",                        1954, null, p90],
    ["Special",                       1955, null, p90],
  ]);
  await AddDetailedModel(brands['Gibson'].id, "SG", [
    ["Standard",                 1961, null, hh],
    ["Standard '61",             2019, null, hh],
    ["Modern",                   2019, null, hh],
    ["Special",                  1961, null, p90],
    ["Junior",                   1961, null, p90],
    ["High Performance (HP)",    2016, 2019, hh],
    ["Custom",                   1961, null, hh],
    ["Faded",                    2002, null, hh],
  ]);
  await AddDetailedModel(brands['Gibson'].id, "ES-335", [
    ["Standard",                 1958, null, hh],
    ["Figured",                  1958, null, hh],
    ["Satin",                    2018, null, hh],
    ["Studio",                   1986, null, hh],
    ["Dot",                      1981, 2015, hh],
    ["Custom Shop 1959 Reissue", 1999, null, hh],
  ]);
  await AddDetailedModel(brands['Gibson'].id, "ES-339", [
    ["Standard", 2007, null, hh], ["Figured", 2007, null, hh], ["Studio", 2014, null, hh],
  ]);
  await AddDetailedModel(brands['Gibson'].id, "Flying V", [
    ["Standard", 1958, null, hh], ["'70s", 2019, null, hh], ["Custom", 1958, null, hh],
  ]);
  await AddDetailedModel(brands['Gibson'].id, "Explorer", [
    ["Standard", 1958, null, hh], ["'70s", 2019, null, hh], ["Custom", 1958, null, hh],
  ]);
  await AddDetailedModel(brands['Gibson'].id, "Firebird", [
    ["Standard", 1963, null, ["Mini-Humbuckers"]],
    ["Custom",   1963, null, ["Mini-Humbuckers"]],
    ["Non-Reverse", 1965, null, ["Single Coil"]],
    ["Studio",   2004, null, hh],
  ]);

  // ─── Ibanez ───────────────────────────────────────────────────────
  const ibHSH: string[] = ["HH", "HSH", "HSS"];
  await AddDetailedModel(brands['Ibanez'].id, "RG", [
    ["Prestige (Japanese)",  1996, null, ibHSH],
    ["Premium (Indonesian)", 2011, null, ibHSH],
    ["Iron Label",           2013, null, hh],
    ["Axion Label",          2019, null, hh],
    ["Genesis Collection",   2013, null, ibHSH],
    ["J-Custom",             1996, null, ibHSH],
    ["Standard",             1987, null, ibHSH],
    ["GIO",                  1998, null, ibHSH],
  ]);
  await AddDetailedModel(brands['Ibanez'].id, "S Series", [
    ["Prestige", 1996, null, ibHSH], ["Premium", 2011, null, ibHSH],
    ["Iron Label", 2013, null, hh], ["Axion Label", 2019, null, hh], ["Standard", 1987, null, ibHSH],
  ]);
  await AddDetailedModel(brands['Ibanez'].id, "AZ", [
    ["Prestige", 2018, null, strat], ["Premium", 2018, null, strat],
    ["Standard", 2021, null, strat], ["Essentials (AZES)", 2021, null, strat],
  ]);
  await AddDetailedModel(brands['Ibanez'].id, "JEM / PIA", [
    ["JEM7V (Prestige)", 1993, 2019, ["HSH"]], ["JEMJR", 2002, null, ["HSH"]],
    ["JEM Premium", 2010, null, ["HSH"]], ["PIA (Prestige)", 2020, null, ["HSH"]],
  ]);

  // ─── PRS ──────────────────────────────────────────────────────────
  const prsModels: [string, string[]][] = [
    ["Custom 24", hh], ["Custom 22", hh], ["McCarty 594", hh], ["McCarty", hh],
    ["Silver Sky", strat], ["CE 24", hh], ["Hollowbody II", hh], ["Paul's Guitar", hh],
    ["Special Semi-Hollow", hh], ["Santana", hh], ["Mira", hhSingle], ["Starla", hh],
  ];
  for (const [m, pu] of prsModels) {
    const vars: Array<[string, number, number | null, string[]]> = [
      ["Core", 1985, null, pu], ["S2", 2013, null, pu], ["SE", 2001, null, pu],
    ];
    await AddDetailedModel(brands['PRS'].id, m, vars);
  }

  // ─── Yamaha ───────────────────────────────────────────────────────
  await AddDetailedModel(brands['Yamaha'].id, "Revstar", [
    ["Gen 1: RS320",         2015, 2022, hh],   ["Gen 1: RS420",  2015, 2022, hh],
    ["Gen 1: RS502",         2015, 2022, hh],   ["Gen 1: RS502T", 2015, 2022, hh],
    ["Gen 1: RS620",         2015, 2022, hh],   ["Gen 1: RS720B", 2015, 2022, hh],
    ["Gen 1: RS820CR",       2015, 2022, hh],   ["Gen 1: RSP20CR",2015, 2022, hh],
    ["Gen 2: Element (RSE20)",  2022, null, hh],
    ["Gen 2: Standard (RSS20)", 2022, null, hh],
    ["Gen 2: Standard (RSS02T)",2022, null, hh],
    ["Gen 2: Professional (RSP20)", 2022, null, hh],
    ["Gen 2: Professional (RSP02T)",2022, null, hh],
  ]);
  await AddDetailedModel(brands['Yamaha'].id, "Pacifica", [
    ["012", 1990, null, strat], ["112J", 1990, null, strat], ["112V", 1990, null, strat],
    ["212VQM", 1990, null, ["HSH"]], ["311H", 1990, null, hh], ["611VFM", 1990, null, ["HSH"]],
    ["612VIIFM", 1990, null, ["HSH"]], ["Standard Plus", 1990, null, strat],
    ["Professional", 1990, null, ["HSH"]],
  ]);
  await AddDetailedModel(brands['Yamaha'].id, "SA Series", [["SA2200", 1992, null, hh]]);

  // ─── Epiphone ─────────────────────────────────────────────────────
  await AddDetailedModel(brands['Epiphone'].id, "Les Paul", [
    ["Standard '50s (Inspired by Gibson)", 2020, null, hh],
    ["Standard '60s (Inspired by Gibson)", 2020, null, hh],
    ["Custom", 2020, null, hh], ["Studio", 1990, null, hh], ["Modern", 2020, null, hh],
    ["Classic", 2020, null, hhP90], ["Prophecy", 2008, null, hh], ["Muse", 2020, null, hh],
    ["Special", 1995, null, hh], ["Junior", 2020, null, p90],
    ["1959 Standard Outfit", 2020, null, hh],
  ]);
  await AddDetailedModel(brands['Epiphone'].id, "SG", [
    ["Standard", 2020, null, hh], ["Standard '61", 2020, null, hh],
    ["Custom", 2020, null, hh], ["Prophecy", 2020, null, hh], ["Special", 2020, null, p90],
  ]);
  await AddDetailedModel(brands['Epiphone'].id, "Casino", [
    ["Standard", 1961, null, soakGold], ["Coupe", 2014, null, soakGold],
    ["Worn", 2020, null, soakGold], ["USA Collection", 2021, null, soakGold],
  ]);
  await AddDetailedModel(brands['Epiphone'].id, "Sheraton", [
    ["II PRO", 2015, null, hh], ["Standard", 1959, null, hh],
  ]);
  await AddDetailedModel(brands['Epiphone'].id, "Riviera", [
    ["Standard", 1962, null, soakGold], ["Custom P90", 2010, null, p90],
  ]);
  await AddDetailedModel(brands['Epiphone'].id, "Acoustic", [
    ["Masterbilt Texan", 2004, null, acoustic], ["J-45 Inspired by Gibson", 2020, null, acoustic],
    ["Hummingbird Inspired by Gibson", 2020, null, acoustic],
    ["J-200 Inspired by Gibson", 2020, null, acoustic], ["EJ-200SCE", 1990, null, acoustic],
  ]);

  // ─── Squier ───────────────────────────────────────────────────────
  const sq = (pu: string[]) =>
    (["Classic Vibe '50s","Classic Vibe '60s","Classic Vibe '70s","Affinity","Sonic","Bullet",
      "Contemporary","Paranormal Series","Mini","Vintage Modified"] as const).map<[string,number,number|null,string[]]>(
       (n,i) => [n, [2008,2008,2008,1996,2023,1981,2018,2020,2000,2007][i],
                    [null,null,null,null,null,2023,null,null,null,2019][i], pu]);
  await AddDetailedModel(brands['Squier'].id, "Stratocaster", sq(strat));
  await AddDetailedModel(brands['Squier'].id, "Telecaster",   sq(tele));
  await AddDetailedModel(brands['Squier'].id, "Jazzmaster",   sq(strat));
  await AddDetailedModel(brands['Squier'].id, "Jaguar",       sq(strat));
  await AddDetailedModel(brands['Squier'].id, "Mustang",      sq(strat));
  await AddDetailedModel(brands['Squier'].id, "Precision Bass", sq(pBass));
  await AddDetailedModel(brands['Squier'].id, "Jazz Bass",    sq(jBass));

  // ─── Gretsch ──────────────────────────────────────────────────────
  await AddDetailedModel(brands['Gretsch'].id, "Hollow Body", [
    ["Professional Collection (Players Edition)", 2016, null, filterTron],
    ["Professional Collection (Vintage Select)",  2016, null, filterTron],
    ["Electromatic (G5420T)", 2012, null, ["Broad'Tron"]],
    ["Streamliner (G2420T)",  2016, null, ["Broad'Tron"]],
    ["White Falcon",          1954, null, filterTron],
    ["Country Gentleman",     1957, null, filterTron],
    ["Tennessee Rose",        1958, null, filterTron],
  ]);
  await AddDetailedModel(brands['Gretsch'].id, "Center Block", [
    ["Professional Collection (Players Edition)", 2016, null, filterTron],
    ["Electromatic", 2013, null, ["Broad'Tron"]],
    ["Streamliner",  2016, null, ["Broad'Tron"]],
  ]);
  await AddDetailedModel(brands['Gretsch'].id, "Jet", [
    ["Duo Jet",          1953, null, filterTron],
    ["Silver Jet",       1954, null, filterTron],
    ["Pro Jet",          2000, null, filterTron],
    ["Electromatic Jet", 2016, null, ["Broad'Tron"]],
    ["Streamliner Jet",  2020, null, ["Broad'Tron"]],
  ]);

  // ─── Rickenbacker ─────────────────────────────────────────────────
  const ricOpt: Record<string, string[]> = { "4003": jBass, "4001": jBass };
  for (const m of ["330","360","325","350","381V69","620","4003","4001"]) {
    const pu = ricOpt[m] || ["Toaster Top", "High Gain"];
    const vars: Array<[string, number, number | null, string[]]> = [["Standard", 1958, null, pu]];
    if (m === "4003" || m === "4001") vars.push(["Stereo (Ric-O-Sound)", 1960, null, pu]);
    await AddDetailedModel(brands['Rickenbacker'].id, m, vars);
  }

  // ─── Guild ────────────────────────────────────────────────────────
  await AddDetailedModel(brands['Guild'].id, "Starfire", [
    ["I",1960,null,hh],["II",1960,null,hh],["III",1960,null,hh],
    ["IV",1960,null,hh],["V",1960,null,hh],["VI",1960,null,hh],
  ]);
  await AddDetailedModel(brands['Guild'].id, "Acoustic", [
    ["D-55",1968,null,acoustic],["D-40",1963,null,acoustic],["M-20",1958,null,acoustic],
    ["F-512",1968,null,acoustic],["F-412",1968,null,acoustic],
  ]);
  await AddDetailedModel(brands['Guild'].id, "Electric", [
    ["Polara",1963,null,hh],["Aristocrat",1954,null,hh],
    ["Surfliner",2022,null,hh],["S-200 T-Bird",1964,null,hh],
  ]);

  // ─── Hamer ────────────────────────────────────────────────────────
  for (const m of ["Standard","Sunburst","Vector","Studio","Californian"]) {
    await AddDetailedModel(brands['Hamer'].id, m, [
      ["USA Custom Shop", 1973, null, hh], ["XT Series", 2000, 2013, hh],
    ]);
  }

  // ─── Martin ───────────────────────────────────────────────────────
  const martinTiers: Array<[string, number, number | null, string[]]> = [
    ["Standard Series",1920,null,acoustic], ["Modern Deluxe",2019,null,acoustic],
    ["Authentic Series",2005,null,acoustic], ["Vintage Series",1996,2017,acoustic],
    ["15 Series (Mahogany)",1997,null,acoustic], ["16 Series",1986,null,acoustic],
    ["17 Series",2013,null,acoustic], ["Road Series",2001,null,acoustic],
    ["X Series (HPL)",1998,null,acoustic], ["Little Martin",2003,null,acoustic],
    ["Junior Series",2015,null,acoustic],
  ];
  await AddDetailedModel(brands['Martin'].id, "Dreadnought (D)", martinTiers);
  await AddDetailedModel(brands['Martin'].id, "000/OM",           martinTiers);
  await AddDetailedModel(brands['Martin'].id, "00",               martinTiers);
  await AddDetailedModel(brands['Martin'].id, "Grand Performance (GP)", martinTiers);

  // ─── Taylor ───────────────────────────────────────────────────────
  const taylorTiers: Array<[string, number, number | null, string[]]> = [
    ["100 Series",2003,null,acoustic],["200 Series",2003,null,acoustic],
    ["300 Series",1998,null,acoustic],["400 Series",1998,null,acoustic],
    ["500 Series",1994,null,acoustic],["600 Series",1994,null,acoustic],
    ["700 Series",1994,null,acoustic],["800 Series",1994,null,acoustic],
    ["900 Series",1994,null,acoustic],["Builder's Edition",2018,null,acoustic],
    ["Koa Series",1994,null,acoustic],["Presentation Series",1996,null,acoustic],
    ["Academy Series",2017,null,acoustic],["GS Mini",2010,null,acoustic],
    ["Baby Taylor",1996,null,acoustic],
  ];
  await AddDetailedModel(brands['Taylor'].id, "Grand Auditorium", taylorTiers);
  await AddDetailedModel(brands['Taylor'].id, "Grand Concert",    taylorTiers);
  await AddDetailedModel(brands['Taylor'].id, "Grand Symphony",   taylorTiers);
  await AddDetailedModel(brands['Taylor'].id, "Grand Pacific",    taylorTiers);
  await AddDetailedModel(brands['Taylor'].id, "Dreadnought",      taylorTiers);



  // ─── Hagstrom ─────────────────────────────────────────────────────
  // Semi-hollow
  await AddDetailedModel(brands['Hagstrom'].id, 'Viking', [
    ['Original (I)',          1965, 1979, hh],
    ['Reissue (II)',          2002, null, hh],
    ['Ultra Viking',         2007, null, hh],
    ['Viking Deluxe',        2007, null, hh],
    ['Semi-Hollow (Tremar)', 1965, 1979, hh],
  ]);
  await AddDetailedModel(brands['Hagstrom'].id, 'Super Viking', [
    ['Original',  1966, 1980, hh],
    ['Reissue',   2007, null, hh],
  ]);
  // Solid body
  await AddDetailedModel(brands['Hagstrom'].id, 'Swede', [
    ['Original',       1970, 1984, hh],
    ['Reissue',        2006, null, hh],
    ['Ultra Swede',    2007, null, hh],
    ['Swede Deluxe',   2007, null, hh],
  ]);
  await AddDetailedModel(brands['Hagstrom'].id, 'Super Swede', [
    ['Original',  1973, 1980, hh],
    ['Reissue',   2006, null, hh],
  ]);
  await AddDetailedModel(brands['Hagstrom'].id, 'Select Swede', [
    ['Standard', 2012, null, hh],
    ['Select Super Swede', 2012, null, hh],
  ]);
  await AddDetailedModel(brands['Hagstrom'].id, 'Fantomen', [
    ['Standard',  2010, null, hh],
    ['Custom',    2010, null, hh],
  ]);
  await AddDetailedModel(brands['Hagstrom'].id, 'Ultra', [
    ['Ultra Swede',   2007, null, hh],
    ['Ultra Viking',  2007, null, hh],
    ['Ultra Max',     2010, null, ['HSH', 'HH']],
  ]);
  // H-series (Strat-style)
  await AddDetailedModel(brands['Hagstrom'].id, 'HII', [
    ['Original (HII)',      1962, 1976, ['SS', 'Single Coil']],
    ['HII Reissue',         2007, null, ['SS', 'Single Coil']],
  ]);
  await AddDetailedModel(brands['Hagstrom'].id, 'HIII', [
    ['Original (HIII)',     1962, 1976, strat],
    ['HIII Reissue',        2007, null, strat],
    ['Standard',            2014, null, strat],
  ]);
  await AddDetailedModel(brands['Hagstrom'].id, 'Tremar', [
    ['Tremar I',   1965, 1978, strat],
    ['Tremar II',  1965, 1978, strat],
    ['Tremar III', 1965, 1978, strat],
  ]);
  // Vintage / Classic
  await AddDetailedModel(brands['Hagstrom'].id, 'Impala', [
    ['Original',    1963, 1967, ['Single Coil', 'SS']],
    ['Retroscape',  2012, null, ['Single Coil', 'SS']],
  ]);
  await AddDetailedModel(brands['Hagstrom'].id, 'Deluxe', [
    ['Original',    1958, 1975, ['Single Coil', 'SH']],
    ['Reissue',     2006, null, ['Single Coil', 'SH']],
  ]);
  await AddDetailedModel(brands['Hagstrom'].id, 'Futurama', [
    ['Futurama I',   1958, 1967, ['Single Coil']],
    ['Futurama II',  1961, 1965, ['SS']],
    ['Futurama III', 1962, 1967, strat],
  ]);
  await AddDetailedModel(brands['Hagstrom'].id, 'Retroscape', [
    ['Condor',   2012, null, hh],
    ['Monitor',  2012, null, hh],
    ['Impala',   2012, null, ['Single Coil', 'SS']],
    ['Viking',   2012, null, hh],
    ['Swede',    2012, null, hh],
  ]);
  // Bass
  await AddDetailedModel(brands['Hagstrom'].id, 'Bass', [
    ['H8 (8-string)',  1967, 1976, jBass],
    ['F-400',          1976, 1984, jBass],
    ['Super Bass',     1977, 1981, jBass],
    ['Viking Bass',    1966, 1979, jBass],
    ['Swede Bass',     2007, null, jBass],
    ['Standard',       2007, null, jBass],
  ]);
  // Acoustic
  await AddDetailedModel(brands['Hagstrom'].id, 'Acoustic', [
    ['D2F',  1972, 1979, acoustic],
    ['D6F',  1972, 1979, acoustic],
    ['HA-12', 2007, null, acoustic],
    ['Dalacarlia', 2007, null, acoustic],
    ['Elfdalia',   2007, null, acoustic],
  ]);

  console.log('Seeding Complete!');

}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
