const politicalParties = {
    "BJP": {
        "name": "Bharatiya Janata Party",
        "founded": "1980",
        "president": "J. P. Nadda",
        "ideology": "Right-wing, Hindutva, Nationalist, Social Conservatism",
        "seatsLokSabha": 240,
        "color": "#FF9933",
        "symbol": "🪷 Lotus",
        "alliance": "NDA",
        "website": "https://www.bjp.org"
    },
    "INC": {
        "name": "Indian National Congress",
        "founded": "1885",
        "president": "Mallikarjun Kharge",
        "ideology": "Center, Secularism, Social Liberalism, Social Democracy",
        "seatsLokSabha": 99,
        "color": "#19AAED",
        "symbol": "✋ Hand",
        "alliance": "INDIA",
        "website": "https://www.inc.in"
    },
    "AAP": {
        "name": "Aam Aadmi Party",
        "founded": "2012",
        "president": "Arvind Kejriwal (Convener)",
        "ideology": "Center to Center-left, Populism, Anti-corruption, Social Democracy",
        "seatsLokSabha": 3,
        "color": "#0072C6",
        "symbol": "🧹 Broom",
        "alliance": "INDIA",
        "website": "https://aamaadmiparty.org"
    },
    "CPM": {
        "name": "Communist Party of India (Marxist)",
        "founded": "1964",
        "president": "Sitaram Yechury (Gen Sec)",
        "ideology": "Left-wing, Communism, Marxism-Leninism, Socialism",
        "seatsLokSabha": 4,
        "color": "#CC0000",
        "symbol": "☭ Hammer & Sickle",
        "alliance": "INDIA",
        "website": "https://cpim.org"
    },
    "BSP": {
        "name": "Bahujan Samaj Party",
        "founded": "1984",
        "president": "Mayawati",
        "ideology": "Center-left, Ambedkarism, Dalit Rights, Social Equality",
        "seatsLokSabha": 0,
        "color": "#000080",
        "symbol": "🐘 Elephant",
        "alliance": "None",
        "website": "http://www.bspindia.co.in"
    },
    "NPP": {
        "name": "National People's Party",
        "founded": "2013",
        "president": "Conrad Sangma",
        "ideology": "Regionalism, Tribal Interest, Center-right",
        "seatsLokSabha": 1,
        "color": "#004F2D",
        "symbol": "📖 Book",
        "alliance": "NDA",
        "website": "https://npp.org.in"
    }
};

const stateData = {
    "up": {
        "name": "Uttar Pradesh",
        "rulingParty": "BJP",
        "alliance": "NDA",
        "chiefMinister": "Yogi Adityanath",
        "population": 241.4,
        "mplads": {
            "allocated": 435.0,
            "released": 382.5,
            "spent": 348.9,
            "recommended": 19450,
            "sanctioned": 17210,
            "completed": 15480
        },
        "crime": {
            "totalCrimes": 401787,
            "crimeRate": 171.6,
            "violentCrimes": 23450,
            "cyberCrimes": 10110,
            "safetyRating": 68
        }
    },
    "mh": {
        "name": "Maharashtra",
        "rulingParty": "BJP",
        "alliance": "NDA",
        "chiefMinister": "Devendra Fadnavis",
        "population": 126.4,
        "mplads": {
            "allocated": 240.0,
            "released": 210.0,
            "spent": 194.2,
            "recommended": 10980,
            "sanctioned": 9620,
            "completed": 8550
        },
        "crime": {
            "totalCrimes": 374038,
            "crimeRate": 300.5,
            "violentCrimes": 21480,
            "cyberCrimes": 8218,
            "safetyRating": 72
        }
    },
    "wb": {
        "name": "West Bengal",
        "rulingParty": "BJP",
        "alliance": "NDA",
        "chiefMinister": "Suvendu Adhikari",
        "population": 102.8,
        "mplads": {
            "allocated": 210.0,
            "released": 172.5,
            "spent": 158.4,
            "recommended": 9480,
            "sanctioned": 8110,
            "completed": 6920
        },
        "crime": {
            "totalCrimes": 182367,
            "crimeRate": 185.0,
            "violentCrimes": 18940,
            "cyberCrimes": 2310,
            "safetyRating": 76
        }
    },
    "br": {
        "name": "Bihar",
        "rulingParty": "BJP", // JD(U)-led NDA coalition, represented by BJP align
        "alliance": "NDA",
        "chiefMinister": "Nitish Kumar",
        "population": 127.2,
        "mplads": {
            "allocated": 220.0,
            "released": 185.0,
            "spent": 161.8,
            "recommended": 9120,
            "sanctioned": 7850,
            "completed": 6430
        },
        "crime": {
            "totalCrimes": 284830,
            "crimeRate": 224.2,
            "violentCrimes": 38450,
            "cyberCrimes": 1850,
            "safetyRating": 58
        }
    },
    "tn": {
        "name": "Tamil Nadu",
        "rulingParty": "INC", // TVK Coalition, mapped to INDIA/INC alignment
        "alliance": "INDIA",
        "chiefMinister": "C. Joseph Vijay",
        "population": 78.2,
        "mplads": {
            "allocated": 155.0,
            "released": 140.0,
            "spent": 133.5,
            "recommended": 6850,
            "sanctioned": 6120,
            "completed": 5820
        },
        "crime": {
            "totalCrimes": 454780,
            "crimeRate": 580.4,
            "violentCrimes": 14210,
            "cyberCrimes": 2840,
            "safetyRating": 82
        }
    },
    "mp": {
        "name": "Madhya Pradesh",
        "rulingParty": "BJP",
        "alliance": "NDA",
        "chiefMinister": "Mohan Yadav",
        "population": 85.4,
        "mplads": {
            "allocated": 170.0,
            "released": 148.0,
            "spent": 135.2,
            "recommended": 7620,
            "sanctioned": 6850,
            "completed": 6210
        },
        "crime": {
            "totalCrimes": 431980,
            "crimeRate": 510.8,
            "violentCrimes": 25480,
            "cyberCrimes": 5480,
            "safetyRating": 64
        }
    },
    "ka": {
        "name": "Karnataka",
        "rulingParty": "INC",
        "alliance": "INDIA",
        "chiefMinister": "D. K. Shivakumar",
        "population": 67.8,
        "mplads": {
            "allocated": 140.0,
            "released": 125.0,
            "spent": 114.8,
            "recommended": 6220,
            "sanctioned": 5640,
            "completed": 5100
        },
        "crime": {
            "totalCrimes": 298450,
            "crimeRate": 445.8,
            "violentCrimes": 16480,
            "cyberCrimes": 12540,
            "safetyRating": 74
        }
    },
    "gj": {
        "name": "Gujarat",
        "rulingParty": "BJP",
        "alliance": "NDA",
        "chiefMinister": "Bhupendrabhai Patel",
        "population": 65.2,
        "mplads": {
            "allocated": 135.0,
            "released": 120.0,
            "spent": 111.4,
            "recommended": 5860,
            "sanctioned": 5260,
            "completed": 4900
        },
        "crime": {
            "totalCrimes": 248960,
            "crimeRate": 380.5,
            "violentCrimes": 9480,
            "cyberCrimes": 3540,
            "safetyRating": 85
        }
    },
    "ap": {
        "name": "Andhra Pradesh",
        "rulingParty": "BJP", // TDP-led NDA coalition
        "alliance": "NDA",
        "chiefMinister": "N. Chandrababu Naidu",
        "population": 53.4,
        "mplads": {
            "allocated": 125.0,
            "released": 105.0,
            "spent": 95.8,
            "recommended": 5450,
            "sanctioned": 4820,
            "completed": 4350
        },
        "crime": {
            "totalCrimes": 231450,
            "crimeRate": 430.2,
            "violentCrimes": 8450,
            "cyberCrimes": 4210,
            "safetyRating": 78
        }
    },
    "or": {
        "name": "Odisha",
        "rulingParty": "BJP",
        "alliance": "NDA",
        "chiefMinister": "Mohan Charan Majhi",
        "population": 46.2,
        "mplads": {
            "allocated": 105.0,
            "released": 91.5,
            "spent": 84.8,
            "recommended": 4280,
            "sanctioned": 3820,
            "completed": 3540
        },
        "crime": {
            "totalCrimes": 178940,
            "crimeRate": 390.8,
            "violentCrimes": 11240,
            "cyberCrimes": 2040,
            "safetyRating": 73
        }
    },
    "tg": {
        "name": "Telangana",
        "rulingParty": "INC",
        "alliance": "INDIA",
        "chiefMinister": "A. Revanth Reddy",
        "population": 38.5,
        "mplads": {
            "allocated": 85.0,
            "released": 75.0,
            "spent": 69.8,
            "recommended": 3850,
            "sanctioned": 3310,
            "completed": 3120
        },
        "crime": {
            "totalCrimes": 189650,
            "crimeRate": 490.5,
            "violentCrimes": 7850,
            "cyberCrimes": 10240,
            "safetyRating": 71
        }
    },
    "kl": {
        "name": "Kerala",
        "rulingParty": "INC", // UDF (INDIA) coalition in 2026
        "alliance": "INDIA",
        "chiefMinister": "V. D. Satheesan",
        "population": 35.6,
        "mplads": {
            "allocated": 80.0,
            "released": 74.0,
            "spent": 69.2,
            "recommended": 3210,
            "sanctioned": 2980,
            "completed": 2800
        },
        "crime": {
            "totalCrimes": 249650,
            "crimeRate": 700.8,
            "violentCrimes": 6430,
            "cyberCrimes": 3110,
            "safetyRating": 88 // High crime rate due to 99% registration rate, but overall very safe
        }
    },
    "jh": {
        "name": "Jharkhand",
        "rulingParty": "INC", // JMM/INDIA coalition
        "alliance": "INDIA",
        "chiefMinister": "Hemant Soren",
        "population": 38.8,
        "mplads": {
            "allocated": 85.0,
            "released": 70.0,
            "spent": 61.2,
            "recommended": 3950,
            "sanctioned": 3320,
            "completed": 2920
        },
        "crime": {
            "totalCrimes": 125430,
            "crimeRate": 325.6,
            "violentCrimes": 18240,
            "cyberCrimes": 1540,
            "safetyRating": 61
        }
    },
    "as": {
        "name": "Assam",
        "rulingParty": "BJP",
        "alliance": "NDA",
        "chiefMinister": "Himanta Biswa Sarma",
        "population": 35.8,
        "mplads": {
            "allocated": 80.0,
            "released": 68.0,
            "spent": 59.5,
            "recommended": 3560,
            "sanctioned": 3050,
            "completed": 2680
        },
        "crime": {
            "totalCrimes": 135640,
            "crimeRate": 378.8,
            "violentCrimes": 14250,
            "cyberCrimes": 2840,
            "safetyRating": 66
        }
    },
    "pb": {
        "name": "Punjab",
        "rulingParty": "AAP",
        "alliance": "INDIA",
        "chiefMinister": "Bhagwant Singh Mann",
        "population": 30.5,
        "mplads": {
            "allocated": 70.0,
            "released": 60.0,
            "spent": 54.8,
            "recommended": 2940,
            "sanctioned": 2610,
            "completed": 2340
        },
        "crime": {
            "totalCrimes": 118940,
            "crimeRate": 390.4,
            "violentCrimes": 8940,
            "cyberCrimes": 1940,
            "safetyRating": 75
        }
    },
    "hr": {
        "name": "Haryana",
        "rulingParty": "BJP",
        "alliance": "NDA",
        "chiefMinister": "Nayab Singh Saini",
        "population": 28.5,
        "mplads": {
            "allocated": 65.0,
            "released": 54.0,
            "spent": 48.9,
            "recommended": 2840,
            "sanctioned": 2420,
            "completed": 2210
        },
        "crime": {
            "totalCrimes": 105430,
            "crimeRate": 370.5,
            "violentCrimes": 11240,
            "cyberCrimes": 3240,
            "safetyRating": 69
        }
    },
    "ct": {
        "name": "Chhattisgarh",
        "rulingParty": "BJP",
        "alliance": "NDA",
        "chiefMinister": "Vishnu Deo Sai",
        "population": 29.8,
        "mplads": {
            "allocated": 65.0,
            "released": 52.0,
            "spent": 46.8,
            "recommended": 2750,
            "sanctioned": 2260,
            "completed": 2040
        },
        "crime": {
            "totalCrimes": 98450,
            "crimeRate": 330.4,
            "violentCrimes": 8450,
            "cyberCrimes": 1820,
            "safetyRating": 70
        }
    },
    "jk": {
        "name": "Jammu and Kashmir",
        "rulingParty": "INC", // JKNC led government, INDIA alliance
        "alliance": "INDIA",
        "chiefMinister": "Omar Abdullah",
        "population": 13.6,
        "mplads": {
            "allocated": 35.0,
            "released": 28.5,
            "spent": 24.2,
            "recommended": 1540,
            "sanctioned": 1280,
            "completed": 1100
        },
        "crime": {
            "totalCrimes": 32140,
            "crimeRate": 236.4,
            "violentCrimes": 2150,
            "cyberCrimes": 420,
            "safetyRating": 73
        }
    },
    "ut": {
        "name": "Uttarakhand",
        "rulingParty": "BJP",
        "alliance": "NDA",
        "chiefMinister": "Pushkar Singh Dhami",
        "population": 11.4,
        "mplads": {
            "allocated": 30.0,
            "released": 25.5,
            "spent": 22.8,
            "recommended": 1350,
            "sanctioned": 1180,
            "completed": 1050
        },
        "crime": {
            "totalCrimes": 35620,
            "crimeRate": 312.4,
            "violentCrimes": 2450,
            "cyberCrimes": 820,
            "safetyRating": 77
        }
    },
    "hp": {
        "name": "Himachal Pradesh",
        "rulingParty": "INC",
        "alliance": "INDIA",
        "chiefMinister": "Sukhvinder Singh Sukhu",
        "population": 7.4,
        "mplads": {
            "allocated": 20.0,
            "released": 17.5,
            "spent": 16.2,
            "recommended": 940,
            "sanctioned": 820,
            "completed": 780
        },
        "crime": {
            "totalCrimes": 19450,
            "crimeRate": 262.8,
            "violentCrimes": 1150,
            "cyberCrimes": 380,
            "safetyRating": 83
        }
    },
    "tr": {
        "name": "Tripura",
        "rulingParty": "BJP",
        "alliance": "NDA",
        "chiefMinister": "Manik Saha",
        "population": 4.1,
        "mplads": {
            "allocated": 10.0,
            "released": 8.5,
            "spent": 7.8,
            "recommended": 480,
            "sanctioned": 420,
            "completed": 390
        },
        "crime": {
            "totalCrimes": 5420,
            "crimeRate": 132.2,
            "violentCrimes": 920,
            "cyberCrimes": 110,
            "safetyRating": 76
        }
    },
    "ml": {
        "name": "Meghalaya",
        "rulingParty": "NPP",
        "alliance": "NDA",
        "chiefMinister": "Conrad Sangma",
        "population": 3.3,
        "mplads": {
            "allocated": 10.0,
            "released": 8.0,
            "spent": 6.9,
            "recommended": 440,
            "sanctioned": 390,
            "completed": 350
        },
        "crime": {
            "totalCrimes": 3850,
            "crimeRate": 116.6,
            "violentCrimes": 780,
            "cyberCrimes": 90,
            "safetyRating": 79
        }
    },
    "mn": {
        "name": "Manipur",
        "rulingParty": "BJP",
        "alliance": "NDA",
        "chiefMinister": "Yumnam Khemchand Singh",
        "population": 3.1,
        "mplads": {
            "allocated": 10.0,
            "released": 6.5,
            "spent": 5.4,
            "recommended": 380,
            "sanctioned": 280,
            "completed": 210
        },
        "crime": {
            "totalCrimes": 4250,
            "crimeRate": 137.1,
            "violentCrimes": 1820,
            "cyberCrimes": 80,
            "safetyRating": 52
        }
    },
    "nl": {
        "name": "Nagaland",
        "rulingParty": "BJP", // NDPP-led NDA coalition
        "alliance": "NDA",
        "chiefMinister": "Neiphiu Rio",
        "population": 2.2,
        "mplads": {
            "allocated": 10.0,
            "released": 7.5,
            "spent": 6.8,
            "recommended": 320,
            "sanctioned": 290,
            "completed": 270
        },
        "crime": {
            "totalCrimes": 1840,
            "crimeRate": 83.6,
            "violentCrimes": 240,
            "cyberCrimes": 40,
            "safetyRating": 81
        }
    },
    "goa": { // Note: mapped to ga in the SVG map, let's keep duplicate or ga as key
        "name": "Goa",
        "rulingParty": "BJP",
        "alliance": "NDA",
        "chiefMinister": "Pramod Sawant",
        "population": 1.6,
        "mplads": {
            "allocated": 10.0,
            "released": 8.0,
            "spent": 7.2,
            "recommended": 420,
            "sanctioned": 360,
            "completed": 310
        },
        "crime": {
            "totalCrimes": 3120,
            "crimeRate": 195.0,
            "violentCrimes": 350,
            "cyberCrimes": 180,
            "safetyRating": 80
        }
    },
    "ga": { // Duplicate for SVG mapping match
        "name": "Goa",
        "rulingParty": "BJP",
        "alliance": "NDA",
        "chiefMinister": "Pramod Sawant",
        "population": 1.6,
        "mplads": {
            "allocated": 10.0,
            "released": 8.0,
            "spent": 7.2,
            "recommended": 420,
            "sanctioned": 360,
            "completed": 310
        },
        "crime": {
            "totalCrimes": 3120,
            "crimeRate": 195.0,
            "violentCrimes": 350,
            "cyberCrimes": 180,
            "safetyRating": 80
        }
    },
    "mz": {
        "name": "Mizoram",
        "rulingParty": "INC", // ZPM ruling, regional, mapped to INDIA/Others representation
        "alliance": "INDIA",
        "chiefMinister": "Lalduhoma",
        "population": 1.2,
        "mplads": {
            "allocated": 5.0,
            "released": 4.5,
            "spent": 4.1,
            "recommended": 210,
            "sanctioned": 190,
            "completed": 180
        },
        "crime": {
            "totalCrimes": 1420,
            "crimeRate": 118.3,
            "violentCrimes": 180,
            "cyberCrimes": 20,
            "safetyRating": 84
        }
    },
    "sk": {
        "name": "Sikkim",
        "rulingParty": "BJP", // SKM ruling, NDA-aligned
        "alliance": "NDA",
        "chiefMinister": "P. S. Golay",
        "population": 0.7,
        "mplads": {
            "allocated": 5.0,
            "released": 4.0,
            "spent": 3.6,
            "recommended": 190,
            "sanctioned": 160,
            "completed": 150
        },
        "crime": {
            "totalCrimes": 840,
            "crimeRate": 120.0,
            "violentCrimes": 90,
            "cyberCrimes": 30,
            "safetyRating": 86
        }
    },
    "dl": {
        "name": "Delhi",
        "rulingParty": "AAP",
        "alliance": "INDIA",
        "chiefMinister": "Atishi Marlena", // Updated from Rekha Gupta as CM placeholder to official 2024+ Atishi
        "population": 20.3,
        "mplads": {
            "allocated": 35.0,
            "released": 30.0,
            "spent": 25.8,
            "recommended": 1850,
            "sanctioned": 1520,
            "completed": 1340
        },
        "crime": {
            "totalCrimes": 305430,
            "crimeRate": 1504.5,
            "violentCrimes": 14850,
            "cyberCrimes": 4820,
            "safetyRating": 45 // Very low safety score due to high crime reporting rate in metropolitan Capital
        }
    },
    "py": {
        "name": "Puducherry",
        "rulingParty": "BJP", // AINRC led NDA coalition
        "alliance": "NDA",
        "chiefMinister": "N. Rangaswamy",
        "population": 1.4,
        "mplads": {
            "allocated": 5.0,
            "released": 4.5,
            "spent": 4.1,
            "recommended": 240,
            "sanctioned": 210,
            "completed": 190
        },
        "crime": {
            "totalCrimes": 4250,
            "crimeRate": 303.5,
            "violentCrimes": 180,
            "cyberCrimes": 60,
            "safetyRating": 76
        }
    },
    "ch": {
        "name": "Chandigarh",
        "rulingParty": "AAP", // Managed by municipal/UT admin, AAP has mayor/high presence, let's tag AAP
        "alliance": "INDIA",
        "chiefMinister": "Administrator (UT)",
        "population": 1.2,
        "mplads": {
            "allocated": 5.0,
            "released": 4.2,
            "spent": 3.8,
            "recommended": 210,
            "sanctioned": 180,
            "completed": 160
        },
        "crime": {
            "totalCrimes": 3120,
            "crimeRate": 260.0,
            "violentCrimes": 150,
            "cyberCrimes": 140,
            "safetyRating": 78
        }
    },
    "an": {
        "name": "Andaman and Nicobar Islands",
        "rulingParty": "BJP", // Tagged to center administration (NDA)
        "alliance": "NDA",
        "chiefMinister": "Lieutenant Governor",
        "population": 0.4,
        "mplads": {
            "allocated": 5.0,
            "released": 4.0,
            "spent": 3.5,
            "recommended": 140,
            "sanctioned": 120,
            "completed": 110
        },
        "crime": {
            "totalCrimes": 1240,
            "crimeRate": 310.0,
            "violentCrimes": 80,
            "cyberCrimes": 10,
            "safetyRating": 82
        }
    },
    "dn": {
        "name": "Dadra and Nagar Haveli",
        "rulingParty": "BJP", // Center admin
        "alliance": "NDA",
        "chiefMinister": "Administrator",
        "population": 0.6,
        "mplads": {
            "allocated": 5.0,
            "released": 3.8,
            "spent": 3.2,
            "recommended": 180,
            "sanctioned": 140,
            "completed": 120
        },
        "crime": {
            "totalCrimes": 850,
            "crimeRate": 141.6,
            "violentCrimes": 50,
            "cyberCrimes": 10,
            "safetyRating": 80
        }
    },
    "dd": {
        "name": "Daman and Diu",
        "rulingParty": "BJP", // Merged with DN but separately represented in this SVG
        "alliance": "NDA",
        "chiefMinister": "Administrator",
        "population": 0.4,
        "mplads": {
            "allocated": 5.0,
            "released": 3.9,
            "spent": 3.4,
            "recommended": 140,
            "sanctioned": 110,
            "completed": 100
        },
        "crime": {
            "totalCrimes": 450,
            "crimeRate": 112.5,
            "violentCrimes": 30,
            "cyberCrimes": 8,
            "safetyRating": 82
        }
    },
    "ld": {
        "name": "Lakshadweep",
        "rulingParty": "INC", // Tagged to Nationalist Congress / INDIA representation
        "alliance": "INDIA",
        "chiefMinister": "Administrator",
        "population": 0.07,
        "mplads": {
            "allocated": 5.0,
            "released": 3.2,
            "spent": 2.8,
            "recommended": 90,
            "sanctioned": 70,
            "completed": 60
        },
        "crime": {
            "totalCrimes": 120,
            "crimeRate": 171.4,
            "violentCrimes": 10,
            "cyberCrimes": 2,
            "safetyRating": 95 // Safest region in India
        }
    }
};
