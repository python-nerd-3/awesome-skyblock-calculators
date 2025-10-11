// intermediate powers unlock at level 
// wow thats so real

let bonusMods = {
    "intelligence": 1.5,
    "health": 1.4,
    "strength": 1,
    "defense": 1,
    "critDamage": 1,
    "speed": 0.5,
    "critChance": 0.4,
    "vitality": 0.333,
    "bas": 0.3,
    "trueDefense": 0.27,
    "mending": 0.25
}

let statColors = {
    "intelligence": "cyan",
    "health": "red",
    "strength": "red",
    "defense": "green",
    "critDamage": "blue",
    "critChance": "blue",
    "speed": "white",
    "vitality": "crimson",
    "bas": "yellow",
    "trueDefense": "white",
    "mending": "green",
    "ferocity": "red",
    "combatWisdom": "teal",
    "abilityDamage": "red"
}

let swordBrackets = {
    "5": 10/10, // readability TM
    "17": 10/9,
    "33": 10/8,
    "53": 10/7,
    "81": 10/6,
    "101": 10/5
}

let shortbowBrackets = {
    "11": 10/10,
    "24": 10/9,
    "42": 10/8,
    "66": 10/7,
    "99": 10/6,
    "101": 10/5
}

let powers = [
    {
        "name": "Fortuitous",
        "stone": "NONE",
        "stoneDisplay": "diamond", 
        "combatLevel": 0,
        "stats": {
            "strength": 20,
            "defense": 5,
            "health": 10,
            "critChance": 45,
            "critDamage": 20
        },
        "flat": {}
    },
    {
        "name": "Pretty",
        "stone": "NONE",
        "stoneDisplay": "oxeyeDaisy",
        "combatLevel": 0,
        "stats": {
            "strength": 20,
            "defense": 5,
            "speed": 5,
            "health": 5,
            "critChance": 15,
            "critDamage": 20,
            "intelligence": 30
        },
        "flat": {}
    },
    {
        "name": "Protected",
        "stone": "NONE",
        "stoneDisplay": "ironChestplate",
        "combatLevel": 0,
        "stats": {
            "strength": 10,
            "defense": 45,
            "health": 35,
            "critChance": 5,
            "critDamage": 5
        },
        "flat": {}
    },
    {
        "name": "Simple",
        "stone": "NONE",
        "stoneDisplay": "stone",
        "combatLevel": 0,
        "stats": {
            "strength": 15,
            "defense": 15,
            "speed": 10,
            "health": 15,
            "critChance": 15,
            "critDamage": 15,
            "intelligence": 15
        },
        "flat": {}
    },
    {
        "name": "Warrior",
        "stone": "NONE",
        "stoneDisplay": "diamond",
        "combatLevel": 0,
        "stats": {
            "strength": 35,
            "defense": 5,
            "health": 10,
            "critChance": 25,
            "critDamage": 25
        },
        "flat": {}
    },
    {
        "name": "Commando",
        "stone": "NONE",
        "stoneDisplay": "stick",
        "combatLevel": 15,
        "stats": {
            "strength": 35,
            "defense": 10,
            "health": 15,
            "critChance": 5,
            "critDamage": 35
        },
        "flat": {}
    },
    {
        "name": "Disciplined",
        "stone": "NONE",
        "stoneDisplay": "ironSword",
        "combatLevel": 15,
        "stats": {
            "strength": 30,
            "defense": 10,
            "health": 15,
            "critChance": 15,
            "critDamage": 30
        },
        "flat": {}
    },
    {
        "name": "Inspired",
        "stone": "NONE",
        "stoneDisplay": "lapisLazuli",
        "combatLevel": 15,
        "stats": {
            "strength": 20,
            "defense": 5,
            "health": 5,
            "critChance": 10,
            "critDamage": 15,
            "intelligence": 45
        },
        "flat": {}
    },
    {
        "name": "Ominous",
        "stone": "NONE",
        "stoneDisplay": "prismarineCrystals",
        "combatLevel": 15,
        "stats": {
            "strength": 15,
            "speed": 8,
            "health": 15,
            "critChance": 15,
            "critDamage": 15,
            "intelligence": 12,
            "bas": 20
        },
        "flat": {}
    },
    {
        "name": "Prepared",
        "stone": "NONE",
        "stoneDisplay": "bread",
        "combatLevel": 15,
        "stats": {
            "strength": 8,
            "defense": 47,
            "health": 37,
            "critChance": 4,
            "critDamage": 4
        },
        "flat": {}
    },
    {
        "name": "Silky",
        "stone": "LUXURIOUS_SPOOL",
        "stoneDisplay": "luxuriousSpool",
        "combatLevel": 0,
        "stats": {
            "speed": 5,
            "critDamage": 95
        },
        "flat": {}
    },
    {
        "name": "Sweet",
        "stone": "ROCK_CANDY",
        "stoneDisplay": "rockCandy",
        "combatLevel": 15,
        "stats": {
            "defense": 45,
            "speed": 10,
            "health": 45
        },
        "flat": {
            "speed": 5
        }
    },
    {
        "name": "Adept",
        "stone": "END_STONE_SHULKER",
        "stoneDisplay": "endStoneShulker",
        "combatLevel": 20,
        "stats": {
            "defense": 40,
            "health": 50,
            "intelligence": 10
        },
        "flat": {
            "health": 100,
            "defense": 50
        }
    },
    {
        "name": "Bloody",
        "stone": "BEATING_HEART",
        "stoneDisplay": "beatingHeart",
        "combatLevel": 20,
        "stats": {
            "strength": 45,
            "critDamage": 45,
            "intelligence": 10
        },
        "flat": {
            "bas": 10
        }
    },
    {
        "name": "Forceful",
        "stone": "ACACIA_BIRDHOUSE",
        "stoneDisplay": "acaciaBirdhouse",
        "combatLevel": 20,
        "stats": {
            "strength": 75,
            "health": 5,
            "critDamage": 20
        },
        "flat": {
            "ferocity": 4
        }
    },
    {
        "name": "Itchy",
        "stone": "FURBALL",
        "stoneDisplay": "furball",
        "combatLevel": 20,
        "stats": {
            "strength": 30,
            "speed": 5,
            "critDamage": 35,
            "bas": 30
        },
        "flat": {
            "strength": 15,
            "critDamage": 15
        }
    },
    {
        "name": "Mythical",
        "stone": "OBSIDIAN_TABLET",
        "stoneDisplay": "obsidianTablet",
        "combatLevel": 20,
        "stats": {
            "strength": 17,
            "defense": 17,
            "speed": 8,
            "health": 17,
            "critChance": 17,
            "critDamage": 17,
            "intelligence": 17
        },
        "flat": {
            "health": 150,
            "strength": 40
        }
    },
    {
        "name": "Sighted",
        "stone": "ENDER_MONOCLE",
        "stoneDisplay": "enderMonocle",
        "combatLevel": 15,
        "stats": {
            "intelligence": 100
        },
        "flat": {
            "abilityDamage": 3
        }
    },
    {
        "name": "Bizzare",
        "stone": "ECCENTRIC_PAINTING",
        "stoneDisplay": "eccentricPainting",
        "combatLevel": 25,
        "stats": {
            "strength": -10,
            "critDamage": -10,
            "intelligence": 120
        },
        "flat": {
            "abilityDamage": 5
        }
    },
    {
        "name": "Demonic",
        "stone": "HORNS_OF_TORMENT",
        "stoneDisplay": "hornsOfTorment",
        "combatLevel": 25,
        "stats": {
            "strength": 23,
            "intelligence": 77
        },
        "flat": {
            "critDamage": 50
        }
    },
    {
        "name": "Hurtful",
        "stone": "MAGMA_URCHIN",
        "stoneDisplay": "magmaUrchin",
        "combatLevel": 25,
        "stats": {
            "strength": 20,
            "critDamage": 80
        },
        "flat": {
            "bas": 15
        }
    },
    {
        "name": "Pleasant",
        "stone": "PRECIOUS_PEARL",
        "stoneDisplay": "preciousPearl",
        "combatLevel": 25,
        "stats": {
            "defense": 60,
            "health": 40
        },
        "flat": {}
    },
    {
        "name": "Sanguisuge",
        "stone": "DISPLACED_LEECH",
        "stoneDisplay": "displacedLeech",
        "combatLevel": 10,
        "stats": {
            "strength": 50,
            "health": 15,
            "critDamage": 20,
            "vitality": 15
        },
        "flat": {
            "intelligence": 100
        }
    },
    {
        "name": "Frozen",
        "stone": "GLACITE_SHARD",
        "stoneDisplay": "glaciteShard",
        "combatLevel": 20,
        "stats": {
            "strength": 25,
            "defense": 60,
            "speed": -15,
            "critDamage": 50
        },
        "flat": {
            "trueDefense": 10,
            "strength": 25,
            "critDamage": 25
        }
    },
    {
        "name": "Healthy",
        "stone": "VITAMIN_DEATH",
        "stoneDisplay": "vitaminDeath",
        "combatLevel": 30,
        "stats": {
            "health": 100
        },
        "flat": {
            "health": 200
        }
    },
    {
        "name": "Slender",
        "stone": "HAZMAT_ENDERMAN",
        "stoneDisplay": "hazmatEnderman",
        "combatLevel": 30,
        "stats": {
            "strength": 25,
            "defense": 25,
            "speed": 5,
            "health": 25,
            "critDamage": 25,
            "intelligence": 25,
            "bas": 15
        },
        "flat": {
            "defense": 100,
            "strength": 50
        }
    },
    {
        "name": "Strong",
        "stone": "MANDRAA",
        "stoneDisplay": "mandraa",
        "combatLevel": 30,
        "stats": {
            "strength": 50,
            "critDamage": 50
        },
        "flat": {
            "strength": 25,
            "critDamage": 25
        }
    },
    {
        "name": "Bubba",
        "stone": "BUBBA_BLISTER",
        "stoneDisplay": "bubbaBlister",
        "combatLevel": 25,
        "stats": {
            "strength": 25,
            "defense": -40,
            "health": 15,
            "critChance": 10,
            "critDamage": 45,
            "bas": 25,
            "trueDefense": 20
        },
        "flat": {
            "combatWisdom": 2
        }
    },
    {
        "name": "Crumbly",
        "stone": "CHOCOLATE_CHIP",
        "stoneDisplay": "fang-TasticChocolateChip",
        "combatLevel": 20,
        "stats": {
            "health": 30,
            "intelligence": 15,
            "trueDefense": 10,
            "mending": 30,
            "vitality": 30
        }
    },
    {
        "name": "Scorching",
        "stone": "SCHORCHED_BOOKS",
        "stoneDisplay": "scorchedBooks",
        "combatLevel": 35,
        "stats": {
            "strength": 35,
            "critDamage": 40,
            "bas": 25
        },
        "flat": {
            "ferocity": 7
        }
    },
    {
        "name": "Shaded",
        "stone": "DARK_ORB",
        "stoneDisplay": "darkOrb",
        "combatLevel": 20,
        "stats": {
            "strength": 20,
            "speed": 5,
            "critDamage": 75
        },
        "flat": {
            "ferocity": 3,
            "bas": 3
        }
    }
]