// ===== STATE DATA =====
const STATES = {
  HI:{abbr:"HI",name:"Hawaii",price:43.00,rank:1,market:"Regulated",genPrimary:"Petroleum & Coal",genMix:"Oil 62%, Coal 14%, Solar 12%, Wind 5%, Other 7%",cities:["Honolulu","East Honolulu","Pearl City"],regulations:"Public Utilities Commission regulates vertically integrated monopoly utilities. No retail choice. High reliance on imported oil drives cost.",utilityType:"Investor-Owned (HECO, MECO, HELCO)",annualBill:203,history:{1980:6.24,1985:9.29,1990:11.92,1995:12.80,2000:15.01,2005:21.43,2010:27.59,2015:32.72,2020:33.41,2025:43.00}},
  CA:{abbr:"CA",name:"California",price:33.75,rank:2,market:"Deregulated (C&I)",genPrimary:"Natural Gas & Renewables",genMix:"NG 37%, Solar 20%, Hydro 11%, Nuclear 9%, Wind 8%, Other 15%",cities:["Los Angeles","San Diego","San Jose"],regulations:"Deregulated for C&I; residential choice suspended 2001. CPUC regulates IOUs. Strict environmental regs increase costs.",utilityType:"IOU (PG&E, SCE, SDG&E) + CCAs",annualBill:162,history:{1980:5.82,1985:8.54,1990:11.30,1995:12.86,2000:14.28,2005:16.73,2010:20.43,2015:25.86,2020:28.62,2025:33.75}},
  ME:{abbr:"ME",name:"Maine",price:32.17,rank:3,market:"Deregulated",genPrimary:"NG & Renewables",genMix:"NG 36%, Hydro 20%, Biomass 18%, Wind 15%, Solar 5%, Other 6%",cities:["Portland","Lewiston","Bangor"],regulations:"Full retail choice. High RPS requirements increase costs.",utilityType:"IOU (CMP, Versant Power)",annualBill:178,history:{1980:4.32,1985:7.56,1990:10.44,1995:12.01,2000:14.88,2005:18.67,2010:22.91,2015:25.84,2020:27.12,2025:32.17}},
  MA:{abbr:"MA",name:"Massachusetts",price:31.16,rank:4,market:"Deregulated",genPrimary:"Natural Gas",genMix:"NG 60%, Nuclear 12%, Renewables 15%, Hydro 8%, Other 5%",cities:["Boston","Worcester","Springfield"],regulations:"Full retail choice. High policy costs flow through to rates.",utilityType:"IOU (Eversource, National Grid, Unitil)",annualBill:149,history:{1980:5.24,1985:8.01,1990:11.38,1995:12.51,2000:14.33,2005:18.72,2010:22.85,2015:25.90,2020:26.93,2025:31.16}},
  CT:{abbr:"CT",name:"Connecticut",price:30.77,rank:5,market:"Deregulated",genPrimary:"NG & Nuclear",genMix:"NG 50%, Nuclear 30%, Renewables 10%, Oil 5%, Other 5%",cities:["Bridgeport","New Haven","Hartford"],regulations:"Full retail choice. High transmission costs and surcharges.",utilityType:"IOU (Eversource, UI)",annualBill:193,history:{1980:4.92,1985:7.68,1990:11.02,1995:12.99,2000:14.78,2005:19.55,2010:23.77,2015:26.90,2020:27.63,2025:30.77}},
  RI:{abbr:"RI",name:"Rhode Island",price:29.45,rank:6,market:"Deregulated",genPrimary:"Natural Gas",genMix:"NG 85%, Renewables 8%, Oil 4%, Other 3%",cities:["Providence","Cranston","Warwick"],regulations:"Full retail choice. High NG price volatility.",utilityType:"IOU (National Grid)",annualBill:164,history:{1980:5.48,1985:8.12,1990:11.03,1995:12.47,2000:14.02,2005:18.81,2010:22.47,2015:25.01,2020:26.55,2025:29.45}},
  NY:{abbr:"NY",name:"New York",price:28.37,rank:7,market:"Deregulated",genPrimary:"NG & Hydro",genMix:"NG 46%, Hydro 18%, Nuclear 15%, Renewables 12%, Other 9%",cities:["New York City","Buffalo","Rochester"],regulations:"Full retail choice. Downstate congestion drives high costs.",utilityType:"IOU (ConEd, National Grid, NYSEG, RG&E)",annualBill:155,history:{1980:5.38,1985:8.22,1990:11.89,1995:13.05,2000:15.33,2005:20.14,2010:24.56,2015:26.99,2020:28.00,2025:28.37}},
  AK:{abbr:"AK",name:"Alaska",price:26.57,rank:8,market:"Regulated",genPrimary:"NG & Oil & Hydro",genMix:"NG 45%, Oil 16%, Hydro 22%, Coal 10%, Renewables 7%",cities:["Anchorage","Fairbanks","Juneau"],regulations:"Remote communities with diesel generation = extreme costs.",utilityType:"Mixed (municipal, co-op, IOU)",annualBill:185,history:{1980:7.10,1985:10.34,1990:13.71,1995:15.23,2000:16.44,2005:20.87,2010:24.56,2015:25.90,2020:26.10,2025:26.57}},
  NH:{abbr:"NH",name:"New Hampshire",price:26.05,rank:9,market:"Deregulated",genPrimary:"NG & Nuclear",genMix:"NG 38%, Nuclear 32%, Renewables 15%, Hydro 10%, Other 5%",cities:["Manchester","Nashua","Concord"],regulations:"Full retail choice. ISO-NE market pricing.",utilityType:"IOU (Eversource, Unitil, Liberty)",annualBill:140,history:{1980:5.18,1985:7.99,1990:11.39,1995:12.72,2000:14.45,2005:18.56,2010:22.30,2015:24.78,2020:25.61,2025:26.05}},
  VT:{abbr:"VT",name:"Vermont",price:23.29,rank:10,market:"Regulated",genPrimary:"Hydro & Nuclear",genMix:"Hydro 36%, Nuclear 24%, Biomass 12%, NG 10%, Renewables 18%",cities:["Burlington","South Burlington","Rutland"],regulations:"No retail choice. High renewable mandates increase costs.",utilityType:"Mixed (GMP, municipals, co-ops)",annualBill:115,history:{1980:4.88,1985:7.13,1990:10.19,1995:11.44,2000:13.14,2005:16.74,2010:20.21,2015:22.53,2020:22.95,2025:23.29}},
  DC:{abbr:"DC",name:"District of Columbia",price:24.03,rank:11,market:"Deregulated",genPrimary:"NG & Imports",genMix:"NG 48%, Imports 35%, Renewables 12%, Other 5%",cities:["Washington","—","—"],regulations:"Full retail choice. PJM market. High urban distribution costs.",utilityType:"IOU (Pepco)",annualBill:107,history:{1980:5.46,1985:8.11,1990:11.45,1995:12.84,2000:14.04,2005:17.79,2010:20.92,2015:22.48,2020:22.79,2025:24.03}},
  NJ:{abbr:"NJ",name:"New Jersey",price:23.13,rank:12,market:"Deregulated",genPrimary:"NG & Nuclear",genMix:"NG 48%, Nuclear 35%, Renewables 10%, Other 7%",cities:["Newark","Jersey City","Paterson"],regulations:"Full retail choice. PJM market. High property taxes flow through.",utilityType:"IOU (PSE&G, JCP&L, Atlantic City Electric)",annualBill:122,history:{1980:5.06,1985:8.21,1990:11.50,1995:12.80,2000:14.29,2005:19.21,2010:22.45,2015:23.95,2020:23.57,2025:23.13}},
  MD:{abbr:"MD",name:"Maryland",price:19.12,rank:13,market:"Deregulated",genPrimary:"NG & Coal & Nuclear",genMix:"NG 34%, Coal 22%, Nuclear 26%, Renewables 12%, Other 6%",cities:["Baltimore","Frederick","Rockville"],regulations:"Full retail choice. PJM market.",utilityType:"IOU (BGE, Pepco, Delmarva, SMECO)",annualBill:128,history:{1980:4.96,1985:7.62,1990:10.44,1995:11.73,2000:13.68,2005:17.12,2010:19.62,2015:18.80,2020:18.60,2025:19.12}},
  PA:{abbr:"PA",name:"Pennsylvania",price:20.19,rank:14,market:"Deregulated",genPrimary:"NG & Coal & Nuclear",genMix:"NG 32%, Coal 24%, Nuclear 20%, Renewables 12%, Other 12%",cities:["Philadelphia","Pittsburgh","Allentown"],regulations:"Full retail choice since 1999. PJM market.",utilityType:"IOU (PECO, Duquesne, PPL, FirstEnergy, UGI)",annualBill:138,history:{1980:4.54,1985:7.06,1990:9.29,1995:10.94,2000:12.02,2005:15.85,2010:18.51,2015:17.65,2020:17.18,2025:20.19}},
  DE:{abbr:"DE",name:"Delaware",price:18.39,rank:15,market:"Deregulated",genPrimary:"NG & Imports",genMix:"NG 42%, Imports 38%, Renewables 12%, Coal 5%, Other 3%",cities:["Wilmington","Dover","Newark (DE)"],regulations:"Full retail choice. PJM. Limited indigenous generation.",utilityType:"IOU (Delmarva Power)",annualBill:118,history:{1980:4.80,1985:7.35,1990:10.12,1995:11.18,2000:12.66,2005:16.55,2010:19.01,2015:17.93,2020:17.49,2025:18.39}},
  IL:{abbr:"IL",name:"Illinois",price:16.36,rank:16,market:"Deregulated",genPrimary:"Nuclear & NG",genMix:"Nuclear 50%, NG 14%, Renewables 22%, Coal 8%, Other 6%",cities:["Chicago","Aurora","Naperville"],regulations:"Full retail choice. ICC. PJM market. Strong RPS.",utilityType:"IOU (ComEd, Ameren Illinois)",annualBill:107,history:{1980:5.00,1985:7.23,1990:9.96,1995:10.86,2000:12.20,2005:14.60,2010:17.22,2015:16.15,2020:15.43,2025:16.36}},
  OH:{abbr:"OH",name:"Ohio",price:17.59,rank:17,market:"Deregulated",genPrimary:"NG & Coal",genMix:"NG 36%, Coal 30%, Nuclear 12%, Renewables 14%, Other 8%",cities:["Columbus","Cleveland","Cincinnati"],regulations:"Full retail choice. PUCO. PJM market.",utilityType:"IOU (AEP, FirstEnergy, Duke, Dayton)",annualBill:126,history:{1980:4.28,1985:6.91,1990:9.42,1995:10.38,2000:11.48,2005:14.01,2010:16.42,2015:15.76,2020:15.11,2025:17.59}},
  MI:{abbr:"MI",name:"Michigan",price:19.52,rank:18,market:"Dereg (C&I)",genPrimary:"Coal & NG",genMix:"Coal 30%, NG 29%, Nuclear 18%, Renewables 15%, Other 8%",cities:["Detroit","Grand Rapids","Warren"],regulations:"Partial: residential choice capped at 10%.",utilityType:"IOU (DTE, Consumers Energy)",annualBill:143,history:{1980:4.36,1985:6.88,1990:9.33,1995:10.72,2000:12.11,2005:15.43,2010:18.22,2015:17.55,2020:16.90,2025:19.52}},
  VA:{abbr:"VA",name:"Virginia",price:15.10,rank:19,market:"Dereg (C&I)",genPrimary:"NG & Nuclear",genMix:"NG 44%, Nuclear 22%, Coal 12%, Renewables 14%, Other 8%",cities:["Virginia Beach","Norfolk","Chesapeake"],regulations:"Partial: residential restricted. Dominion dominant.",utilityType:"IOU (Dominion, Appalachian Power)",annualBill:145,history:{1980:4.13,1985:6.60,1990:9.27,1995:10.52,2000:11.22,2005:14.82,2010:16.88,2015:15.85,2020:14.72,2025:15.10}},
  WV:{abbr:"WV",name:"West Virginia",price:14.33,rank:20,market:"Regulated",genPrimary:"Coal",genMix:"Coal 86%, NG 5%, Renewables 5%, Other 4%",cities:["Charleston","Huntington","Morgantown"],regulations:"Traditional regulated monopoly. Coal-dominant.",utilityType:"IOU (Appalachian Power, Mon Power)",annualBill:122,history:{1980:3.09,1985:5.32,1990:7.38,1995:8.41,2000:9.31,2005:11.76,2010:14.12,2015:13.87,2020:13.26,2025:14.33}},
  FL:{abbr:"FL",name:"Florida",price:15.77,rank:21,market:"Regulated",genPrimary:"Natural Gas",genMix:"NG 65%, Coal 12%, Nuclear 8%, Solar 10%, Other 5%",cities:["Jacksonville","Miami","Tampa"],regulations:"Traditional regulated. PSC. No retail choice.",utilityType:"IOU (FPL, Duke FL, Tampa Electric)",annualBill:161,history:{1980:4.11,1985:7.17,1990:9.85,1995:10.58,2000:11.48,2005:14.02,2010:17.07,2015:15.55,2020:14.24,2025:15.77}},
  GA:{abbr:"GA",name:"Georgia",price:14.67,rank:22,market:"Dereg (NG only)",genPrimary:"NG & Nuclear & Coal",genMix:"NG 36%, Nuclear 25%, Coal 22%, Renewables 12%, Other 5%",cities:["Atlanta","Augusta","Columbus"],regulations:"Electricity regulated. PSC. Vogtle costs increasing rates.",utilityType:"IOU (Georgia Power, MEAG)",annualBill:157,history:{1980:3.95,1985:6.37,1990:8.53,1995:10.19,2000:11.32,2005:13.10,2010:15.86,2015:14.55,2020:13.70,2025:14.67}},
  NV:{abbr:"NV",name:"Nevada",price:14.38,rank:23,market:"Regulated",genPrimary:"NG & Solar",genMix:"NG 51%, Solar 30%, Geothermal 8%, Coal 6%, Other 5%",cities:["Las Vegas","Henderson","Reno"],regulations:"Regulated monopoly. PUCN. NV Energy dominant.",utilityType:"IOU (NV Energy)",annualBill:123,history:{1980:3.30,1985:6.42,1990:9.11,1995:10.42,2000:11.78,2005:14.42,2010:17.24,2015:14.94,2020:13.64,2025:14.38}},
  AZ:{abbr:"AZ",name:"Arizona",price:15.32,rank:24,market:"Regulated",genPrimary:"NG & Nuclear",genMix:"NG 42%, Nuclear 26%, Coal 14%, Solar 13%, Other 5%",cities:["Phoenix","Tucson","Mesa"],regulations:"Regulated. ACC. APS & TEP dominant.",utilityType:"IOU (APS, Tucson Electric)",annualBill:137,history:{1980:4.38,1985:7.02,1990:9.56,1995:10.65,2000:11.17,2005:13.85,2010:16.10,2015:14.96,2020:14.23,2025:15.32}},
  AL:{abbr:"AL",name:"Alabama",price:16.65,rank:25,market:"Regulated",genPrimary:"Coal & NG & Nuclear",genMix:"Coal 33%, NG 28%, Nuclear 24%, Hydro 7%, Other 8%",cities:["Birmingham","Montgomery","Mobile"],regulations:"Traditional regulated. PSC. Alabama Power dominant.",utilityType:"IOU (Alabama Power) + TVA",annualBill:184,history:{1980:3.92,1985:6.71,1990:7.50,1995:8.90,2000:9.95,2005:12.28,2010:14.36,2015:13.95,2020:15.06,2025:16.65}},
  SC:{abbr:"SC",name:"South Carolina",price:16.15,rank:26,market:"Regulated",genPrimary:"Coal & NG & Nuclear",genMix:"Coal 30%, NG 30%, Nuclear 24%, Renewables 10%, Other 6%",cities:["Charleston","Columbia","North Charleston"],regulations:"Traditional regulated. VC Summer abandonment costs.",utilityType:"IOU (Duke, Dominion SC, Santee Cooper)",annualBill:165,history:{1980:3.94,1985:5.89,1990:7.69,1995:8.68,2000:10.06,2005:12.76,2010:15.48,2015:15.10,2020:14.99,2025:16.15}},
  IN:{abbr:"IN",name:"Indiana",price:16.19,rank:27,market:"Regulated",genPrimary:"Coal & NG",genMix:"Coal 48%, NG 30%, Renewables 15%, Other 7%",cities:["Indianapolis","Fort Wayne","Evansville"],regulations:"Traditional regulated. IURC. Duke, AES, NIPSCO.",utilityType:"IOU (Duke IN, AES, NIPSCO, Vectren)",annualBill:130,history:{1980:3.86,1985:5.79,1990:7.36,1995:8.66,2000:9.55,2005:11.82,2010:14.29,2015:14.79,2020:14.47,2025:16.19}},
  MN:{abbr:"MN",name:"Minnesota",price:14.24,rank:28,market:"Regulated",genPrimary:"Coal & Nuclear & Wind",genMix:"Coal 28%, Nuclear 22%, NG 18%, Wind 20%, Solar 6%, Other 6%",cities:["Minneapolis","Saint Paul","Rochester"],regulations:"Regulated. PUC. Carbon-free by 2040 law.",utilityType:"IOU (Xcel, MN Power, Otter Tail)",annualBill:116,history:{1980:4.04,1985:6.34,1990:8.29,1995:9.51,2000:10.32,2005:12.76,2010:14.98,2015:15.11,2020:13.87,2025:14.24}},
  WI:{abbr:"WI",name:"Wisconsin",price:16.50,rank:29,market:"Regulated",genPrimary:"Coal & NG",genMix:"Coal 37%, NG 30%, Nuclear 14%, Renewables 14%, Other 5%",cities:["Milwaukee","Madison","Green Bay"],regulations:"Traditional regulated. PSCW. No retail choice.",utilityType:"IOU (We Energies, Xcel, MGE)",annualBill:106,history:{1980:3.85,1985:6.02,1990:8.18,1995:9.36,2000:10.44,2005:13.13,2010:15.54,2015:16.27,2020:15.73,2025:16.50}},
  CO:{abbr:"CO",name:"Colorado",price:15.92,rank:30,market:"Regulated",genPrimary:"Coal & NG & Wind",genMix:"Coal 35%, NG 29%, Wind 22%, Solar 7%, Other 7%",cities:["Denver","Colorado Springs","Aurora"],regulations:"Regulated monopoly. PUC. Xcel dominant.",utilityType:"IOU (Xcel, Black Hills)",annualBill:102,history:{1980:4.11,1985:7.00,1990:9.39,1995:10.42,2000:11.97,2005:13.56,2010:16.40,2015:15.85,2020:15.16,2025:15.92}},
  MS:{abbr:"MS",name:"Mississippi",price:15.88,rank:31,market:"Regulated",genPrimary:"Coal & NG",genMix:"Coal 28%, NG 48%, Nuclear 14%, Renewables 7%, Other 3%",cities:["Jackson","Gulfport","Southaven"],regulations:"Traditional regulated. PSC.",utilityType:"IOU (MS Power, Entergy MS, TVA)",annualBill:172,history:{1980:3.128,1985:5.99,1990:7.60,1995:8.00,2000:9.04,2005:11.32,2010:14.94,2015:14.11,2020:14.25,2025:15.88}},
  NC:{abbr:"NC",name:"North Carolina",price:15.36,rank:32,market:"Regulated",genPrimary:"Coal & NG & Nuclear",genMix:"Coal 22%, NG 35%, Nuclear 25%, Renewables 12%, Solar 6%",cities:["Charlotte","Raleigh","Greensboro"],regulations:"Traditional regulated. NCUC. Duke dominant.",utilityType:"IOU (Duke, Dominion NC)",annualBill:139,history:{1980:3.45,1985:5.55,1990:7.86,1995:8.86,2000:9.98,2005:12.37,2010:14.64,2015:14.28,2020:14.02,2025:15.36}},
  TN:{abbr:"TN",name:"Tennessee",price:12.82,rank:33,market:"Regulated",genPrimary:"Nuclear & Hydro",genMix:"Nuclear 36%, Hydro 14%, Coal 25%, NG 17%, Renewables 8%",cities:["Nashville","Memphis","Knoxville"],regulations:"TVA serves most. No retail choice. Federal.",utilityType:"Federal (TVA) + co-ops & munis",annualBill:148,history:{1980:3.04,1985:4.86,1990:6.38,1995:7.46,2000:8.24,2005:10.46,2010:12.67,2015:12.38,2020:12.16,2025:12.82}},
  MO:{abbr:"MO",name:"Missouri",price:12.54,rank:34,market:"Regulated",genPrimary:"Coal & Nuclear",genMix:"Coal 58%, NG 16%, Nuclear 12%, Renewables 11%, Other 3%",cities:["Kansas City","St. Louis","Springfield"],regulations:"Traditional regulated. PSC. No retail choice.",utilityType:"IOU (Ameren, Evergy, Liberty)",annualBill:121,history:{1980:3.75,1985:6.03,1990:7.52,1995:8.46,2000:9.72,2005:11.88,2010:14.53,2015:13.58,2020:12.58,2025:12.54}},
  MT:{abbr:"MT",name:"Montana",price:13.26,rank:35,market:"Dereg (C&I)",genPrimary:"Hydro & Coal",genMix:"Hydro 38%, Coal 28%, Wind 18%, NG 10%, Other 6%",cities:["Billings","Missoula","Great Falls"],regulations:"Generation deregulated; distribution regulated.",utilityType:"IOU (NorthWestern Energy, MDU)",annualBill:111,history:{1980:2.59,1985:4.97,1990:6.50,1995:7.41,2000:8.42,2005:10.83,2010:13.47,2015:13.35,2020:12.88,2025:13.26}},
  WY:{abbr:"WY",name:"Wyoming",price:13.04,rank:36,market:"Regulated",genPrimary:"Coal & Wind",genMix:"Coal 60%, Wind 24%, Hydro 9%, Other 7%",cities:["Cheyenne","Casper","Laramie"],regulations:"Regulated. PSC. Net energy exporter.",utilityType:"IOU (Rocky Mountain Power, Black Hills)",annualBill:97,history:{1980:2.17,1985:3.30,1990:5.10,1995:6.34,2000:7.28,2005:9.60,2010:13.09,2015:12.89,2020:12.15,2025:13.04}},
  NE:{abbr:"NE",name:"Nebraska",price:12.46,rank:39,market:"Regulated",genPrimary:"Coal & Nuclear & Wind",genMix:"Coal 33%, Nuclear 22%, Wind 24%, NG 12%, Hydro 9%",cities:["Omaha","Lincoln","Bellevue"],regulations:"All public power districts/co-ops. No IOUs.",utilityType:"Public Power (OPPD, NPPD, LES)",annualBill:106,history:{1980:3.37,1985:5.62,1990:7.49,1995:8.29,2000:8.69,2005:10.44,2010:13.62,2015:13.27,2020:12.57,2025:12.46}},
  SD:{abbr:"SD",name:"South Dakota",price:13.26,rank:40,market:"Regulated",genPrimary:"Hydro & Wind",genMix:"Hydro 35%, Wind 28%, Coal 16%, NG 15%, Other 6%",cities:["Sioux Falls","Rapid City","Aberdeen"],regulations:"Regulated. PUC. Missouri River hydro.",utilityType:"IOU (Xcel, NorthWestern, Black Hills)",annualBill:125,history:{1980:2.64,1985:4.42,1990:6.23,1995:7.52,2000:8.32,2005:10.16,2010:12.91,2015:13.42,2020:12.71,2025:13.26}},
  OR:{abbr:"OR",name:"Oregon",price:13.55,rank:41,market:"Dereg (NG only)",genPrimary:"Hydro & NG",genMix:"Hydro 38%, NG 28%, Wind 15%, Solar 6%, Coal 8%, Other 5%",cities:["Portland","Salem","Eugene"],regulations:"Electricity regulated. BPA federal hydro keeps rates low.",utilityType:"IOU (PGE, Pacific Power) + munis",annualBill:107,history:{1980:2.68,1985:4.75,1990:6.88,1995:7.94,2000:9.58,2005:10.49,2010:12.90,2015:12.64,2020:12.57,2025:13.55}},
  IA:{abbr:"IA",name:"Iowa",price:12.50,rank:42,market:"Regulated",genPrimary:"Wind & Coal",genMix:"Wind 50%, Coal 37%, NG 8%, Other 5%",cities:["Des Moines","Cedar Rapids","Davenport"],regulations:"Regulated. IUB. Wind over 50% of generation.",utilityType:"IOU (MidAmerican, Alliant)",annualBill:118,history:{1980:3.48,1985:5.57,1990:7.39,1995:8.42,2000:9.33,2005:11.42,2010:13.96,2015:13.53,2020:12.69,2025:12.50}},
  ND:{abbr:"ND",name:"North Dakota",price:11.34,rank:43,market:"Regulated",genPrimary:"Coal & Wind",genMix:"Coal 52%, Wind 40%, NG 5%, Oil 3%",cities:["Fargo","Bismarck","Grand Forks"],regulations:"Regulated. PSC. Net energy exporter.",utilityType:"IOU (Xcel, MDU) + co-ops",annualBill:110,history:{1980:2.09,1985:3.98,1990:5.25,1995:6.40,2000:7.31,2005:9.59,2010:12.24,2015:11.97,2020:11.46,2025:11.34}},
  AR:{abbr:"AR",name:"Arkansas",price:13.32,rank:44,market:"Regulated",genPrimary:"Coal & NG & Nuclear",genMix:"Coal 34%, NG 30%, Nuclear 24%, Renewables 8%, Other 4%",cities:["Little Rock","Fayetteville","Fort Smith"],regulations:"Regulated. PSC. Entergy, SWEPCO, OG&E.",utilityType:"IOU (Entergy AR, SWEPCO, OG&E)",annualBill:128,history:{1980:3.01,1985:5.12,1990:7.56,1995:8.57,2000:9.48,2005:11.02,2010:13.31,2015:13.44,2020:12.68,2025:13.32}},
  NM:{abbr:"NM",name:"New Mexico",price:14.12,rank:45,market:"Regulated",genPrimary:"Coal & NG & Solar",genMix:"Coal 30%, NG 28%, Solar 23%, Wind 12%, Other 7%",cities:["Albuquerque","Las Cruces","Santa Fe"],regulations:"Regulated. PRC. Energy Transition Act.",utilityType:"IOU (PNM, El Paso Electric, Xcel/SPS)",annualBill:95,history:{1980:3.76,1985:5.94,1990:7.63,1995:8.23,2000:9.78,2005:12.23,2010:14.82,2015:14.04,2020:13.48,2025:14.12}},
  TX:{abbr:"TX",name:"Texas",price:14.58,rank:46,market:"Dereg (ERCOT)",genPrimary:"NG & Wind & Solar",genMix:"NG 44%, Wind 22%, Coal 14%, Solar 9%, Nuclear 7%, Other 4%",cities:["Houston","San Antonio","Dallas"],regulations:"Deregulated 87% (ERCOT). PUCT. 100+ REPs.",utilityType:"IOU (Oncor, CenterPoint, AEP TX) + REPs",annualBill:150,history:{1980:4.255,1985:7.18,1990:9.35,1995:10.85,2000:11.78,2005:14.92,2010:16.13,2015:14.88,2020:14.13,2025:14.58}},
  KS:{abbr:"KS",name:"Kansas",price:13.35,rank:47,market:"Regulated",genPrimary:"Wind & Coal",genMix:"Wind 34%, Coal 35%, NG 22%, Nuclear 3%, Other 6%",cities:["Wichita","Overland Park","Kansas City"],regulations:"Regulated. KCC. Evergy. Strong wind.",utilityType:"IOU (Evergy, Midwest) + co-ops",annualBill:117,history:{1980:3.32,1985:5.89,1990:7.87,1995:9.16,2000:10.24,2005:12.76,2010:14.81,2015:14.00,2020:12.94,2025:13.35}},
  LA:{abbr:"LA",name:"Louisiana",price:12.98,rank:48,market:"Regulated",genPrimary:"NG & Nuclear",genMix:"NG 50%, Coal 14%, Nuclear 15%, Renewables 18%, Other 3%",cities:["New Orleans","Baton Rouge","Shreveport"],regulations:"Regulated. LPSC. Industrial-heavy load.",utilityType:"IOU (Entergy LA, Cleco, SWEPCO)",annualBill:126,history:{1980:3.39,1985:5.74,1990:8.25,1995:9.01,2000:9.40,2005:11.16,2010:13.59,2015:12.30,2020:11.63,2025:12.98}},
  OK:{abbr:"OK",name:"Oklahoma",price:12.72,rank:49,market:"Regulated",genPrimary:"NG & Wind",genMix:"NG 44%, Wind 34%, Coal 14%, Solar 4%, Other 4%",cities:["Oklahoma City","Tulsa","Norman"],regulations:"Regulated. OCC. OG&E, PSO. NG & wind abundant.",utilityType:"IOU (OG&E, PSO/AEP) + GRDA",annualBill:135,history:{1980:3.225,1985:5.75,1990:7.35,1995:8.42,2000:8.98,2005:11.38,2010:13.93,2015:12.23,2020:11.72,2025:12.72}},
  ID:{abbr:"ID",name:"Idaho",price:12.00,rank:50,market:"Regulated",genPrimary:"Hydro & NG",genMix:"Hydro 44%, NG 18%, Wind 16%, Solar 10%, Geothermal 5%, Other 7%",cities:["Boise","Meridian","Nampa"],regulations:"Regulated. PUC. Cheap hydro from Snake River.",utilityType:"IOU (Idaho Power, Avista, Rocky Mountain Power)",annualBill:106,history:{1980:2.52,1985:4.12,1990:5.38,1995:6.47,2000:7.10,2005:9.637,2010:11.54,2015:11.43,2020:11.89,2025:12.00}},
  UT:{abbr:"UT",name:"Utah",price:12.10,rank:51,market:"Regulated",genPrimary:"Coal & Solar",genMix:"Coal 42%, NG 22%, Solar 20%, Wind 10%, Other 6%",cities:["Salt Lake City","West Valley City","Provo"],regulations:"Regulated. PSC. Rocky Mountain Power. Coal low-cost.",utilityType:"IOU (Rocky Mountain Power/PacifiCorp)",annualBill:98,history:{1980:2.78,1985:4.84,1990:6.91,1995:7.65,2000:8.31,2005:9.84,2010:12.26,2015:11.77,2020:11.44,2025:12.10}},
  WA:{abbr:"WA",name:"Washington",price:10.98,rank:52,market:"Regulated",genPrimary:"Hydro",genMix:"Hydro 62%, NG 9%, Nuclear 6%, Wind 12%, Solar 3%, Other 8%",cities:["Seattle","Spokane","Tacoma"],regulations:"Regulated. UTC. Cheap federal Columbia River hydro.",utilityType:"Public Power (Seattle City Light, Chelan PUD) + IOU",annualBill:98,history:{1980:2.07,1985:3.27,1990:5.25,1995:6.22,2000:7.64,2005:9.30,2010:11.83,2015:11.45,2020:10.83,2025:10.98}},
  KY:{abbr:"KY",name:"Kentucky",price:11.10,rank:53,market:"Regulated",genPrimary:"Coal",genMix:"Coal 65%, NG 18%, Renewables 10%, Other 7%",cities:["Louisville","Lexington","Bowling Green"],regulations:"Regulated. PSC. LG&E/KU. Coal keeps costs low.",utilityType:"IOU (LG&E/KU, Kentucky Utilities, Big Rivers)",annualBill:143,history:{1980:2.57,1985:4.45,1990:6.19,1995:7.02,2000:7.915,2005:9.77,2010:12.09,2015:11.65,2020:11.48,2025:11.10}}
};

// ===== MAP LAYOUT =====
const MAP_LAYOUT = [
  ["AK",0,0,2],
  ["WA",1,0,1],["OR",1,1,1],["ID",1,2,1],["MT",1,3,1],["ND",1,4,1],["MN",1,5,1],["WI",1,6,1],["MI",1,7,2],
  ["CA",2,0,1],["NV",2,1,1],["UT",2,2,1],["WY",2,3,1],["SD",2,4,1],["IA",2,5,1],["IL",2,6,1],["IN",2,7,1],["OH",2,8,1],["PA",2,9,1],["NJ",2,10,1],["CT",2,11,1],["RI",2,12,1],["MA",2,13,1],["NH",2,14,1],["ME",2,15,1],
  ["AZ",3,0,1],["NM",3,1,1],["CO",3,2,1],["NE",3,3,1],["KS",3,4,1],["MO",3,5,1],["KY",3,6,1],["WV",3,7,1],["VA",3,8,2],["MD",3,10,1],["DE",3,11,1],["DC",3,12,1],["VT",3,13,1],["NY",3,14,2],
  ["TX",4,0,2],["OK",4,2,1],["AR",4,3,1],["LA",4,4,1],["MS",4,5,1],["AL",4,6,1],["TN",4,7,1],["NC",4,8,1],["SC",4,9,1],["GA",4,10,2],
  ["FL",5,8,2],["HI",5,1,1]
];

// ===== BUILD MAP =====
function buildMap() {
  const root = document.getElementById("root");
  const sorted = Object.values(STATES).sort((a,b) => b.price - a.price);
  const top10 = new Set(sorted.slice(0,10).map(s => s.abbr));
  const bottom10 = new Set(sorted.slice(-10).map(s => s.abbr));

  let html = '<div class="map-container" style="background:#fff;border-radius:16px;box-shadow:0 4px 24px rgba(0,0,0,0.08);padding:1rem;overflow-x:auto">';
  html += '<h2 style="text-align:center;font-size:1.2rem;font-weight:600;color:#334155;margin-bottom:0.8rem">&#128205; Click a State for Detailed Data</h2>';
  html += '<div class="state-grid" style="grid-template-columns:repeat(18,1fr);max-width:100%">';

  for (const [abbr, row, col, span] of MAP_LAYOUT) {
    const s = STATES[abbr];
    if (!s) continue;
    const tier = top10.has(abbr) ? "high" : bottom10.has(abbr) ? "low" : "mid";
    html += `<div class="state-tile ${tier}" style="grid-row:${row+1};grid-column:${col+1}/span ${span||1}" data-abbr="${abbr}" tabindex="0" role="button" aria-label="${s.name}: ${s.price} cents per kWh">`;
    html += `<span class="abbr">${abbr}</span><span class="price">${s.price.toFixed(1)}&#162;</span></div>`;
  }

  html += '</div></div>';
  
  // Infographics
  html += '<div class="infographics">';
  html += '<div class="infographic-card"><div class="icon">&#128200;</div><div class="stat">3.9x</div><div class="desc">Highest vs lowest cost state</div><div class="footnote">HI ($0.43) vs WA ($0.11)</div></div>';
  html += '<div class="infographic-card"><div class="icon">&#127919;</div><div class="stat">18</div><div class="desc">Deregulated electricity states</div><div class="footnote">Avg price 21% higher than regulated</div></div>';
  html += '<div class="infographic-card"><div class="icon">&#9889;</div><div class="stat">33</div><div class="desc">Regulated monopoly states</div><div class="footnote">Lower avg cost with local governance</div></div>';
  html += '<div class="infographic-card"><div class="icon">&#127758;</div><div class="stat">$203</div><div class="desc">Highest monthly bill: Hawaii</div><div class="footnote">Imported oil adds severe cost burden</div></div>';
  html += '<div class="infographic-card"><div class="icon">&#127746;</div><div class="stat">22%</div><div class="desc">Avg price increase since 2020</div><div class="footnote">Inflation & fuel costs driving increases</div></div>';
  html += '<div class="infographic-card"><div class="icon">&#9889;</div><div class="stat">3.9M</div><div class="desc">US households behind on bills</div><div class="footnote">Energy affordability crisis (Q1 2026)</div></div>';
  html += '</div>';

  // Smith section
  html += '<div class="smith-section">';
  html += '<div class="smith-card">';
  html += '<h2><span>&#9997;</span> On Regulation, Monopoly &amp; the Price of Energy</h2>';
  html += '<div class="smith-quote">&ldquo;People of the same trade seldom meet together, even for merriment and diversion, but the conversation ends in a conspiracy against the public, or in some contrivance to raise prices.&rdquo;<span class="attribution">&mdash; Adam Smith, <em>The Wealth of Nations</em> (1776), Book I, Chapter X</span></div>';
  html += '<div class="smith-quote">&ldquo;The price of monopoly is upon every occasion the highest which can be got. The natural price, or the price of free competition, on the contrary, is the lowest which can be taken&hellip;&rdquo;<span class="attribution">&mdash; Adam Smith, <em>The Wealth of Nations</em> (1776), Book I, Chapter VII</span></div>';
  html += '<div class="smith-quote">&ldquo;To widen the market and to narrow the competition, is always the interest of the dealers&hellip; The proposal of any new law or regulation of commerce which comes from this order, ought always to be listened to with great precaution.&rdquo;<span class="attribution">&mdash; Adam Smith, <em>The Wealth of Nations</em> (1776), Book I, Chapter XI</span></div>';
  html += '<div class="smith-insight"><strong>Modern Application:</strong> In the electricity sector, regulated utility monopolies and complex state-level regulations often limit competition. States with competitive retail markets (like Texas) see more plan options, yet prices are still heavily influenced by generation fuel mix, infrastructure age, and regulatory overhead. Smith&rsquo;s warnings about dealers conspiring to narrow competition ring true wherever utilities face little market pressure &mdash; the result is consistently higher prices for consumers. States with publicly-owned utilities and abundant low-cost generation (hydro, coal) consistently deliver the lowest rates.</div>';
  html += '</div></div>';

  // Table
  html += '<div class="table-section"><h2>&#128203; Complete State-by-State Data</h2><div class="table-wrap"><table><thead><tr><th>State</th><th>Rate (&#162;/kWh)</th><th>Rank</th><th>Market</th><th>Generation</th><th>Largest City</th><th>2nd Largest</th><th>3rd Largest</th></tr></thead><tbody>';
  const sortedByName = Object.values(STATES).sort((a,b) => b.price - a.price);
  sortedByName.forEach((s, i) => {
    const cls = i < 10 ? "td-red" : i >= sortedByName.length - 10 ? "td-green" : "";
    html += `<tr class="state-row" data-abbr="${s.abbr}" style="cursor:pointer"><td><strong>${s.name}</strong> (${s.abbr})</td><td class="${cls}">${s.price.toFixed(2)}&#162;</td><td>#${s.rank}</td><td>${s.market}</td><td>${s.genPrimary}</td><td>${s.cities[0]}</td><td>${s.cities[1]||"&mdash;"}</td><td>${s.cities[2]||"&mdash;"}</td></tr>`;
  });
  html += '</tbody></table></div></div>';

  root.innerHTML = html;

  // Add click handlers
  document.querySelectorAll('.state-tile, .state-row').forEach(el => {
    el.addEventListener('click', () => openModal(el.dataset.abbr));
    el.addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' ') { e.preventDefault(); openModal(el.dataset.abbr); } });
  });
}

// ===== MODAL =====
function openModal(abbr) {
  const s = STATES[abbr];
  if (!s) return;
  
  const sorted = Object.values(STATES).sort((a,b) => b.price - a.price);
  const idx = sorted.findIndex(st => st.abbr === abbr);
  const tierLabel = idx < 10 ? "Highest 10" : idx >= sorted.length - 10 ? "Lowest 10" : "Middle 30";

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay active';
  overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.6);z-index:100;display:flex;justify-content:center;align-items:flex-start;padding:2rem 1rem;overflow-y:auto;backdrop-filter:blur(3px)';
  
  overlay.innerHTML = `<div class="modal" style="background:#fff;border-radius:20px;max-width:820px;width:100%;max-height:90vh;overflow-y:auto;box-shadow:0 20px 60px rgba(0,0,0,0.3);animation:modalIn 0.3s ease">
    <div class="modal-header" style="position:sticky;top:0;background:#fff;z-index:5;display:flex;justify-content:space-between;align-items:center;padding:1.2rem 1.5rem;border-bottom:1px solid #e2e8f0">
      <h2 style="font-size:1.5rem;font-weight:700">${s.name} (${s.abbr})</h2>
      <button class="close-btn" style="background:#f1f5f9;border:none;width:36px;height:36px;border-radius:50%;font-size:1.3rem;cursor:pointer">&times;</button>
    </div>
    <div class="modal-body" style="padding:1.5rem">
      <div class="price-hero"><span class="big-price" style="font-size:2.5rem;font-weight:800;color:#1e293b">${s.price.toFixed(1)}&#162;</span><span class="unit" style="font-size:1rem;color:#64748b">per kWh</span><span class="rank-badge" style="font-size:0.8rem;background:#f1f5f9;padding:0.2rem 0.7rem;border-radius:20px;color:#475569;font-weight:500">Rank #${s.rank} of 53 &middot; ${tierLabel}</span></div>
      <div class="modal-info-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin:1.2rem 0">
        <div class="info-card" style="background:#f8fafc;border-radius:12px;padding:0.9rem;border:1px solid #e2e8f0"><h4 style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.8px;color:#64748b;margin-bottom:0.3rem">Market Structure</h4><p style="font-size:0.95rem;font-weight:500;color:#1e293b">${s.market}</p><div style="font-size:0.8rem;color:#64748b">${s.utilityType}</div></div>
        <div class="info-card" style="background:#f8fafc;border-radius:12px;padding:0.9rem;border:1px solid #e2e8f0"><h4 style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.8px;color:#64748b;margin-bottom:0.3rem">Generation Mix</h4><p style="font-size:0.95rem;font-weight:500;color:#1e293b">${s.genPrimary}</p><div style="font-size:0.8rem;color:#64748b">${s.genMix}</div></div>
        <div class="info-card" style="background:#f8fafc;border-radius:12px;padding:0.9rem;border:1px solid #e2e8f0"><h4 style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.8px;color:#64748b;margin-bottom:0.3rem">Largest Cities</h4><p style="font-size:0.95rem;font-weight:500;color:#1e293b">${s.cities[0]}</p><div style="font-size:0.8rem;color:#64748b">${s.cities[1]||""}${s.cities[1]&&s.cities[2]?" / ":""}${s.cities[2]||""}</div></div>
        <div class="info-card" style="background:#f8fafc;border-radius:12px;padding:0.9rem;border:1px solid #e2e8f0"><h4 style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.8px;color:#64748b;margin-bottom:0.3rem">Typical Monthly Bill</h4><p style="font-size:0.95rem;font-weight:500;color:#1e293b">$${s.annualBill||(s.price*886/100).toFixed(0)}/mo</p><div style="font-size:0.8rem;color:#64748b">Estimated at 886 kWh/month</div></div>
      </div>
      <div class="section-title" style="font-size:1rem;font-weight:600;color:#334155;margin:1.2rem 0 0.5rem;border-left:3px solid #3b82f6;padding-left:0.6rem">Regulatory Environment</div>
      <p style="font-size:0.9rem;color:#475569;line-height:1.6">${s.regulations}</p>
      <div class="section-title" style="font-size:1rem;font-weight:600;color:#334155;margin:1.2rem 0 0.5rem;border-left:3px solid #3b82f6;padding-left:0.6rem">Historical Prices</div>
      <div class="chart-container" style="background:#f8fafc;border-radius:12px;padding:1rem;margin:1rem 0;border:1px solid #e2e8f0">
        <h4 style="font-size:0.8rem;color:#64748b;margin-bottom:0.5rem">Historical Residential Price Trend (cents/kWh)</h4>
        <canvas id="histChart" width="600" height="200" style="width:100%;max-height:200px"></canvas>
      </div>
      <div class="section-title" style="font-size:1rem;font-weight:600;color:#334155;margin:1.2rem 0 0.5rem;border-left:3px solid #3b82f6;padding-left:0.6rem">Infrastructure Overview</div>
      <p style="font-size:0.9rem;color:#475569;line-height:1.6"><strong>Primary generation:</strong> ${s.genPrimary}. <strong>Generation mix:</strong> ${s.genMix}. <strong>Market type:</strong> ${s.market}. <strong>Utility structure:</strong> ${s.utilityType}.</p>
    </div>
  </div>`;

  document.body.appendChild(overlay花生);
  document.body.style.overflow = 'hidden';

  // Chart
  setTimeout(() => {
    const canvas = overlay.querySelector('#histChart');
    if (canvas && s.history) drawChart(canvas, s.history);
  }, 50);

  // Close handlers
  overlay.querySelector('.close-btn').addEventListener('click', () => { overlay.remove(); document.body.style.overflow = ''; });
  overlay.addEventListener('click', e => { if (e.target === overlay) { overlay.remove(); document.body.style.overflow = ''; } });
  document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { overlay.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', esc); } });
}

// ===== CHART =====
function drawChart(canvas, history) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 600;
  const h = 200;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);

  const years = Object.keys(history).map(Number).sort((a,b) => a-b);
  const values = years.map(y => history[y]);
  const min = Math.min(...values) * 0.85;
  const max = Math.max(...values) * 1.08;
  const pad = {top: 20, bottom: 28, left: 45, right: 15};
  const cw = w - pad.left - pad.right;
  const ch = h - pad.top - pad.bottom;

  ctx.clearRect(0, 0, w, h);

  // Grid
  ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 0.5;
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + (ch / 4) * i;
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(w - pad.right, y); ctx.stroke();
    const val = max - ((max - min) / 4) * i;
    ctx.fillStyle = "#94a3b8"; ctx.font = "10px sans-serif"; ctx.textAlign = "right";
    ctx.fillText(val.toFixed(1) + "¢", pad.left - 5, y + 3);
  }

  // Line
  ctx.beginPath(); ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 2.5; ctx.lineJoin = "round";
  years.forEach((y, i) => {
    const x = pad.left + (i / (years.length - 1)) * cw;
    const vy = pad.top + ch - ((history[y] - min) / (max - min)) * ch;
    i === 0 ? ctx.moveTo(x, vy) : ctx.lineTo(x, vy);
  });
  ctx.stroke();

  // Fill
  const lastX = pad.left + cw;
  ctx.lineTo(lastX, pad.top + ch); ctx.lineTo(pad.left, pad.top + ch); ctx.closePath();
  const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + ch);
  grad.addColorStop(0, "rgba(37,99,235,0.2)"); grad.addColorStop(1, "rgba(37,99,235,0)");
  ctx.fillStyle = grad; ctx.fill();

  // Dots
  years.forEach((y, i) => {
    const x = pad.left + (i / (years.length - 1)) * cw;
    const vy = pad.top + ch - ((history[y] - min) / (max - min)) * ch;
    ctx.beginPath(); ctx.arc(x, vy, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = i === years.length - 1 ? "#dc2626" : "#2563eb"; ctx.fill();
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5; ctx.stroke();
  });

  // X labels
  ctx.fillStyle = "#94a3b8"; ctx.font = "10px sans-serif"; ctx.textAlign = "center";
  [1980, 1990, 2000, 2010, 2020, 2025].forEach(ly => {
    const idx = years.indexOf(ly);
    if (idx >= 0) { const x = pad.left + (idx / (years.length - 1)) * cw; ctx.fillText(ly, x, h - 5); }
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', buildMap);
