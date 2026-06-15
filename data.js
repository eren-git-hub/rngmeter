// Hypixel Skyblock RNG Meter Database
// Contains selectable items, drop chances (decimals), default chest costs, and API parameters.

const METERS_DATABASE = {
  "slayers": {
    "name": "Slayer RNG Meters",
    "description": "Slayer boss pity drop systems",
    "meters": [
      {
        "id": "zombie",
        "name": "Zombie Slayer (Revenant Horror)",
        "drops": [
          {
            "name": "Matcha Dye",
            "id": "MATCHA_DYE",
            "chance": 8e-06,
            "requiredScore": 75000000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Foul Flesh",
            "id": "FOUL_FLESH",
            "chance": 0.161616,
            "requiredScore": 3093,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Revenant Shard",
            "id": "REVENANT_SHARD",
            "chance": 0.013608,
            "requiredScore": 36742,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "\u25c6 Pestilence Rune I",
            "id": "_PESTILENCE_RUNE_1",
            "chance": 0.062679,
            "requiredScore": 7977,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Undead Catalyst",
            "id": "UNDEAD_CATALYST",
            "chance": 0.020202,
            "requiredScore": 24750,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Smite VI)",
            "id": "ENCHANTMENT_SMITE_6",
            "chance": 0.00402,
            "requiredScore": 124370,
            "chestCost": 0,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Beheaded Horror",
            "id": "BEHEADED_HORROR",
            "chance": 0.001608,
            "requiredScore": 310925,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Revenant Catalyst",
            "id": "REVENANT_CATALYST",
            "chance": 0.010101,
            "requiredScore": 49500,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "\u25c6 Snake Rune I",
            "id": "_SNAKE_RUNE_1",
            "chance": 0.001505,
            "requiredScore": 332250,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Festering Maggot",
            "id": "FESTERING_MAGGOT",
            "chance": 0.001361,
            "requiredScore": 367424,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Revenant Viscera",
            "id": "REVENANT_VISCERA",
            "chance": 0.136082,
            "requiredScore": 3674,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Scythe Blade",
            "id": "SCYTHE_BLADE",
            "chance": 0.001021,
            "requiredScore": 489900,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Severed Hand",
            "id": "SEVERED_HAND",
            "chance": 0.000476,
            "requiredScore": 1049785,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Shredded Sinew",
            "id": "SHREDDED_SINEW",
            "chance": 0.000544,
            "requiredScore": 918562,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Warden Heart",
            "id": "WARDEN_HEART",
            "chance": 0.000186,
            "requiredScore": 3674250,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          }
        ]
      },
      {
        "id": "spider",
        "name": "Spider Slayer (Tarantula)",
        "drops": [
          {
            "name": "Brick Red Dye",
            "id": "BRICK_RED_DYE",
            "chance": 4e-06,
            "requiredScore": 75000000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Toxic Arrow Poison",
            "id": "TOXIC_ARROW_POISON",
            "chance": 0.152542,
            "requiredScore": 3277,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "\u25c6 Bite Rune I",
            "id": "_BITE_RUNE_1",
            "chance": 0.065292,
            "requiredScore": 7657,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "\u25c6 Darkness Within Rune I",
            "id": "_DARKNESS_WITHIN_RUNE_1",
            "chance": 0.006673,
            "requiredScore": 74930,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Spider Catalyst",
            "id": "SPIDER_CATALYST",
            "chance": 0.020619000000000002,
            "requiredScore": 24250,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Bane of Arthropods VI)",
            "id": "ENCHANTMENT_BANE_OF_ARTHROPODS_6",
            "chance": 0.004157,
            "requiredScore": 120269,
            "chestCost": 0,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Tarantula Catalyst",
            "id": "TARANTULA_CATALYST",
            "chance": 0.0042699999999999995,
            "requiredScore": 117108,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Fly Swatter",
            "id": "FLY_SWATTER",
            "chance": 0.0021349999999999997,
            "requiredScore": 234216,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Vial of Venom",
            "id": "VIAL_OF_VENOM",
            "chance": 0.001423,
            "requiredScore": 351325,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Tarantula Talisman",
            "id": "TARANTULA_TALISMAN",
            "chance": 0.0021349999999999997,
            "requiredScore": 234216,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Digested Mosquito",
            "id": "DIGESTED_MOSQUITO",
            "chance": 0.000712,
            "requiredScore": 702650,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Tarantula Silk",
            "id": "TARANTULA_SILK",
            "chance": 0.142318,
            "requiredScore": 3513,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Shriveled Wasp",
            "id": "SHRIVELED_WASP",
            "chance": 0.001423,
            "requiredScore": 351325,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Ensnared Snail",
            "id": "ENSNARED_SNAIL",
            "chance": 0.000427,
            "requiredScore": 1171083,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Primordial Eye",
            "id": "PRIMORDIAL_EYE",
            "chance": 0.000142,
            "requiredScore": 3513250,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          }
        ]
      },
      {
        "id": "wolf",
        "name": "Wolf Slayer (Sven Packmaster)",
        "drops": [
          {
            "name": "Celeste Dye",
            "id": "CELESTE_DYE",
            "chance": 2e-06,
            "requiredScore": 75000000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Hamster Wheel",
            "id": "HAMSTER_WHEEL",
            "chance": 0.16666699999999998,
            "requiredScore": 3000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "\u25c6 Spirit Rune I",
            "id": "_SPIRIT_RUNE_1",
            "chance": 0.063154,
            "requiredScore": 7917,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Critical VI)",
            "id": "ENCHANTMENT_CRITICAL_6",
            "chance": 0.008112000000000001,
            "requiredScore": 61634,
            "chestCost": 0,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Furball",
            "id": "FURBALL",
            "chance": 0.016319999999999998,
            "requiredScore": 30637,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Red Claw Egg",
            "id": "RED_CLAW_EGG",
            "chance": 0.001217,
            "requiredScore": 410900,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "\u25c6 Couture Rune I",
            "id": "_COUTURE_RUNE_1",
            "chance": 0.002274,
            "requiredScore": 219833,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Overflux Capacitor",
            "id": "OVERFLUX_CAPACITOR",
            "chance": 0.00040599999999999995,
            "requiredScore": 1232700,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Grizzly Salmon",
            "id": "GRIZZLY_SALMON",
            "chance": 0.000568,
            "requiredScore": 880500,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          }
        ]
      },
      {
        "id": "enderman",
        "name": "Enderman Slayer (Voidgloom Seraph)",
        "drops": [
          {
            "name": "Byzantium Dye",
            "id": "BYZANTIUM_DYE",
            "chance": 2e-06,
            "requiredScore": 75000000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Twilight Arrow Poison",
            "id": "TWILIGHT_ARROW_POISON",
            "chance": 0.151515,
            "requiredScore": 3300,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "\u25c6 Endersnake Rune I",
            "id": "_ENDERSNAKE_RUNE_1",
            "chance": 0.052976999999999996,
            "requiredScore": 9438,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Summoning Eye",
            "id": "SUMMONING_EYE",
            "chance": 0.006734,
            "requiredScore": 74250,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Mana Steal I)",
            "id": "ENCHANTMENT_MANA_STEAL_1",
            "chance": 0.044709000000000006,
            "requiredScore": 11183,
            "chestCost": 0,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Transmission Tuner",
            "id": "TRANSMISSION_TUNER",
            "chance": 0.022355,
            "requiredScore": 22366,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Null Atom",
            "id": "NULL_ATOM",
            "chance": 0.049404,
            "requiredScore": 10120,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Hazmat Enderman",
            "id": "HAZMAT_ENDERMAN",
            "chance": 0.015527,
            "requiredScore": 32202,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Pocket Espresso Machine",
            "id": "POCKET_ESPRESSO_MACHINE",
            "chance": 0.003882,
            "requiredScore": 128809,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Smarty Pants I)",
            "id": "ENCHANTMENT_SMARTY_PANTS_1",
            "chance": 0.017644,
            "requiredScore": 28338,
            "chestCost": 0,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "\u25c6 End Rune I",
            "id": "_END_RUNE_1",
            "chance": 0.006622,
            "requiredScore": 75505,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Handy Blood Chalice",
            "id": "HANDY_BLOOD_CHALICE",
            "chance": 0.001764,
            "requiredScore": 283380,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Sinful Dice",
            "id": "SINFUL_DICE",
            "chance": 0.004587,
            "requiredScore": 108992,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Exceedingly Rare Ender Artifact Upgrade",
            "id": "ENDER_ARTIFACT_UPGRADE",
            "chance": 0.00028199999999999997,
            "requiredScore": 1771125,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Void Conqueror Enderman Skin",
            "id": "VOID_CONQUEROR_ENDERMAN_SKIN",
            "chance": 0.001656,
            "requiredScore": 302020,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Etherwarp Merger",
            "id": "ETHERWARP_MERGER",
            "chance": 0.004235,
            "requiredScore": 118075,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Judgement Core",
            "id": "JUDGEMENT_CORE",
            "chance": 0.000565,
            "requiredScore": 885562,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "\u25c6 Enchant Rune I",
            "id": "_ENCHANT_RUNE_1",
            "chance": 0.00046399999999999995,
            "requiredScore": 1078642,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "End Stone Idol",
            "id": "END_STONE_IDOL",
            "chance": 0.00014099999999999998,
            "requiredScore": 3542250,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          }
        ]
      },
      {
        "id": "vampire",
        "name": "Vampire Slayer (Riftstalker Bloodfiend)",
        "drops": [
          {
            "name": "Sangria Dye",
            "id": "SANGRIA_DYE",
            "chance": 0.0001,
            "requiredScore": 1687,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book Bundle",
            "id": "ENCHANTED_BOOK_BUNDLE",
            "chance": 0.133333,
            "requiredScore": 1687,
            "chestCost": 0,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "\u25c6 Soultwist Rune I",
            "id": "_SOULTWIST_RUNE_1",
            "chance": 0.117647,
            "requiredScore": 1912,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Bubba Blister",
            "id": "BUBBA_BLISTER",
            "chance": 0.1,
            "requiredScore": 2250,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Fang-tastic Chocolate Chip",
            "id": "FANG_TASTIC_CHOCOLATE_CHIP",
            "chance": 0.1,
            "requiredScore": 2250,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Guardian Lucky Block",
            "id": "GUARDIAN_LUCKY_BLOCK",
            "chance": 0.0625,
            "requiredScore": 3600,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "McGrubber's Burger",
            "id": "MCGRUBBER_BURGER",
            "chance": 0.012195000000000001,
            "requiredScore": 18450,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Unfanged Vampire Part",
            "id": "UNFANGED_VAMPIRE_PART",
            "chance": 0.012195000000000001,
            "requiredScore": 18450,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          }
        ]
      },
      {
        "id": "blaze",
        "name": "Blaze Slayer (Inferno Demonlord)",
        "drops": [
          {
            "name": "Flame Dye",
            "id": "FLAME_DYE",
            "chance": 2e-06,
            "requiredScore": 75000000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Blaze Powder",
            "id": "ENCHANTED_BLAZE_POWDER",
            "chance": 0.21259799999999998,
            "requiredScore": 2351,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "\u25c6 Lavatears Rune I",
            "id": "_LAVATEARS_RUNE_1",
            "chance": 0.023083999999999997,
            "requiredScore": 21660,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Wisp's Ice-Flavored Water I Splash Potion",
            "id": "WISPS_ICE_FLAVORED_WATER_I_SPLASH_POTION",
            "chance": 0.035039,
            "requiredScore": 14270,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Bundle of Magma Arrows",
            "id": "BUNDLE_OF_MAGMA_ARROWS",
            "chance": 0.105116,
            "requiredScore": 4756,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Mana Disintegrator",
            "id": "MANA_DISINTEGRATOR",
            "chance": 0.049054,
            "requiredScore": 10192,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Scorched Books",
            "id": "SCORCHED_BOOKS",
            "chance": 0.028031,
            "requiredScore": 17837,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Kelvin Inverter",
            "id": "KELVIN_INVERTER",
            "chance": 0.035039,
            "requiredScore": 14270,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Gabagool Distillate",
            "id": "GABAGOOL_DISTILLATE",
            "chance": 0.046952,
            "requiredScore": 10649,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Scorched Power Crystal",
            "id": "SCORCHED_POWER_CRYSTAL",
            "chance": 0.039813999999999995,
            "requiredScore": 12558,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Archfiend Dice",
            "id": "ARCHFIEND_DICE",
            "chance": 0.013271,
            "requiredScore": 37675,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Fire Aspect III)",
            "id": "ENCHANTMENT_FIRE_ASPECT_3",
            "chance": 0.015381,
            "requiredScore": 32508,
            "chestCost": 0,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "\u25c6 Fiery Burst Rune I",
            "id": "_FIERY_BURST_RUNE_1",
            "chance": 0.002052,
            "requiredScore": 243675,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "\u2742 Flawed Opal Gemstone",
            "id": "_FLAWED_OPAL_GEMSTONE",
            "chance": 0.033838,
            "requiredScore": 14776,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Duplex I)",
            "id": "ENCHANTMENT_ULTIMATE_DUPLEX_1",
            "chance": 0.021533000000000004,
            "requiredScore": 23220,
            "chestCost": 0,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "High Class Archfiend Dice",
            "id": "HIGH_CLASS_ARCHFIEND_DICE",
            "chance": 0.0,
            "requiredScore": 194939,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Wilson's Engineering Plans",
            "id": "WILSONS_ENGINEERING_PLANS",
            "chance": 0.001046,
            "requiredScore": 478058,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Subzero Inverter",
            "id": "SUBZERO_INVERTER",
            "chance": 0.001046,
            "requiredScore": 478058,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          }
        ]
      }
    ]
  },
  "catacombs": {
    "name": "Catacombs RNG Meters",
    "description": "Dungeon Reward Chest pity drop systems (F1-F7, M1-M7)",
    "meters": [
      {
        "id": "f1",
        "name": "Catacombs Floor 1 (F1)",
        "drops": [
          {
            "name": "Enchanted Book (Rejuvenate I)",
            "id": "ENCHANTMENT_REJUVENATE_1",
            "chance": 0.235849,
            "requiredScore": 1272,
            "chestCost": 250000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Combo I)",
            "id": "ENCHANTMENT_ULTIMATE_COMBO_1",
            "chance": 0.141509,
            "requiredScore": 2120,
            "chestCost": 250000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (No Pain No Gain I)",
            "id": "ENCHANTMENT_ULTIMATE_NO_PAIN_NO_GAIN_1",
            "chance": 0.141509,
            "requiredScore": 2120,
            "chestCost": 250000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Necromancer's Brooch",
            "id": "NECROMANCER_BROOCH",
            "chance": 0.09434,
            "requiredScore": 3180,
            "chestCost": 250000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Infinite Quiver VI)",
            "id": "ENCHANTMENT_INFINITE_QUIVER_6",
            "chance": 0.075472,
            "requiredScore": 3975,
            "chestCost": 250000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Feather Falling VI)",
            "id": "ENCHANTMENT_FEATHER_FALLING_6",
            "chance": 0.075472,
            "requiredScore": 3975,
            "chestCost": 250000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Hot Potato Book",
            "id": "HOT_POTATO_BOOK",
            "chance": 0.04717,
            "requiredScore": 6360,
            "chestCost": 250000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Balloon Snake",
            "id": "BALLOON_SNAKE",
            "chance": 0.037736,
            "requiredScore": 7950,
            "chestCost": 250000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Recombobulator 3000",
            "id": "RECOMBOBULATOR_3000",
            "chance": 0.028302,
            "requiredScore": 10599,
            "chestCost": 5250000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Bonzo's Mask",
            "id": "BONZO_MASK",
            "chance": 0.028302,
            "requiredScore": 10599,
            "chestCost": 1250000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Red Nose",
            "id": "RED_NOSE",
            "chance": 0.028302,
            "requiredScore": 10599,
            "chestCost": 250000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Fuming Potato Book",
            "id": "FUMING_POTATO_BOOK",
            "chance": 0.018868,
            "requiredScore": 15900,
            "chestCost": 1250000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Bank I)",
            "id": "ENCHANTMENT_ULTIMATE_BANK_1",
            "chance": 0.018868,
            "requiredScore": 15900,
            "chestCost": 250000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Bonzo's Staff",
            "id": "BONZO_STAFF",
            "chance": 0.009434,
            "requiredScore": 31800,
            "chestCost": 2250000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Ultimate Jerry I)",
            "id": "ENCHANTMENT_ULTIMATE_JERRY_1",
            "chance": 0.009434,
            "requiredScore": 31800,
            "chestCost": 250000,
            "isAh": false,
            "recombEligible": false
          }
        ]
      },
      {
        "id": "f2",
        "name": "Catacombs Floor 2 (F2)",
        "drops": [
          {
            "name": "Enchanted Book (Rejuvenate I)",
            "id": "ENCHANTMENT_REJUVENATE_1",
            "chance": 0.238095,
            "requiredScore": 1260,
            "chestCost": 500000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Ultimate Wise I)",
            "id": "ENCHANTMENT_ULTIMATE_WISE_1",
            "chance": 0.15872999999999998,
            "requiredScore": 1890,
            "chestCost": 500000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Hot Potato Book",
            "id": "HOT_POTATO_BOOK",
            "chance": 0.07936499999999999,
            "requiredScore": 3780,
            "chestCost": 500000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Combo I)",
            "id": "ENCHANTMENT_ULTIMATE_COMBO_1",
            "chance": 0.07936499999999999,
            "requiredScore": 3780,
            "chestCost": 500000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (No Pain No Gain I)",
            "id": "ENCHANTMENT_ULTIMATE_NO_PAIN_NO_GAIN_1",
            "chance": 0.07936499999999999,
            "requiredScore": 3780,
            "chestCost": 500000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Necromancer's Brooch",
            "id": "NECROMANCER_BROOCH",
            "chance": 0.07936499999999999,
            "requiredScore": 3780,
            "chestCost": 500000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Scarf's Studies",
            "id": "SCARF_STUDIES",
            "chance": 0.06349199999999999,
            "requiredScore": 4725,
            "chestCost": 500000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Adaptive Belt",
            "id": "ADAPTIVE_BELT",
            "chance": 0.047618999999999995,
            "requiredScore": 6300,
            "chestCost": 500000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Fuming Potato Book",
            "id": "FUMING_POTATO_BOOK",
            "chance": 0.047618999999999995,
            "requiredScore": 6300,
            "chestCost": 1250000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Recombobulator 3000",
            "id": "RECOMBOBULATOR_3000",
            "chance": 0.031745999999999996,
            "requiredScore": 9450,
            "chestCost": 5500000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Adaptive Blade",
            "id": "STONE_BLADE",
            "chance": 0.031745999999999996,
            "requiredScore": 9450,
            "chestCost": 1500000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Bank I)",
            "id": "ENCHANTMENT_ULTIMATE_BANK_1",
            "chance": 0.031745999999999996,
            "requiredScore": 9450,
            "chestCost": 500000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Red Scarf",
            "id": "RED_SCARF",
            "chance": 0.015872999999999998,
            "requiredScore": 18900,
            "chestCost": 500000,
            "isAh": true,
            "recombEligible": true
          }
        ]
      },
      {
        "id": "f3",
        "name": "Catacombs Floor 3 (F3)",
        "drops": [
          {
            "name": "Enchanted Book (Last Stand I)",
            "id": "ENCHANTMENT_ULTIMATE_LAST_STAND_1",
            "chance": 0.137931,
            "requiredScore": 2175,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Rejuvenate II)",
            "id": "ENCHANTMENT_REJUVENATE_2",
            "chance": 0.137931,
            "requiredScore": 2175,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Ultimate Wise I)",
            "id": "ENCHANTMENT_ULTIMATE_WISE_1",
            "chance": 0.091954,
            "requiredScore": 3262,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Bank II)",
            "id": "ENCHANTMENT_ULTIMATE_BANK_2",
            "chance": 0.091954,
            "requiredScore": 3262,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Wisdom I)",
            "id": "ENCHANTMENT_ULTIMATE_WISDOM_1",
            "chance": 0.091954,
            "requiredScore": 3262,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Hot Potato Book",
            "id": "HOT_POTATO_BOOK",
            "chance": 0.057470999999999994,
            "requiredScore": 5220,
            "chestCost": 1000000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Suspicious Vial",
            "id": "SUSPICIOUS_VIAL",
            "chance": 0.057470999999999994,
            "requiredScore": 5220,
            "chestCost": 1000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Combo I)",
            "id": "ENCHANTMENT_ULTIMATE_COMBO_1",
            "chance": 0.057470999999999994,
            "requiredScore": 5220,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (No Pain No Gain I)",
            "id": "ENCHANTMENT_ULTIMATE_NO_PAIN_NO_GAIN_1",
            "chance": 0.057470999999999994,
            "requiredScore": 5220,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Recombobulator 3000",
            "id": "RECOMBOBULATOR_3000",
            "chance": 0.045977,
            "requiredScore": 6525,
            "chestCost": 6000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Necromancer's Brooch",
            "id": "NECROMANCER_BROOCH",
            "chance": 0.045977,
            "requiredScore": 6525,
            "chestCost": 1000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Fuming Potato Book",
            "id": "FUMING_POTATO_BOOK",
            "chance": 0.034483,
            "requiredScore": 8700,
            "chestCost": 1500000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Adaptive Helmet",
            "id": "ADAPTIVE_HELMET",
            "chance": 0.022989000000000002,
            "requiredScore": 13050,
            "chestCost": 1000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Adaptive Boots",
            "id": "ADAPTIVE_BOOTS",
            "chance": 0.022989000000000002,
            "requiredScore": 13050,
            "chestCost": 1000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Adaptive Chestplate",
            "id": "ADAPTIVE_CHESTPLATE",
            "chance": 0.011493999999999999,
            "requiredScore": 26100,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Adaptive Leggings",
            "id": "ADAPTIVE_LEGGINGS",
            "chance": 0.011493999999999999,
            "requiredScore": 26100,
            "chestCost": 1000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Ultimate Jerry II)",
            "id": "ENCHANTMENT_ULTIMATE_JERRY_2",
            "chance": 0.011493999999999999,
            "requiredScore": 26100,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          }
        ]
      },
      {
        "id": "f4",
        "name": "Catacombs Floor 4 (F4)",
        "drops": [
          {
            "name": "Enchanted Book (Last Stand I)",
            "id": "ENCHANTMENT_ULTIMATE_LAST_STAND_1",
            "chance": 0.144578,
            "requiredScore": 2075,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Rejuvenate II)",
            "id": "ENCHANTMENT_REJUVENATE_2",
            "chance": 0.144578,
            "requiredScore": 2075,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Ultimate Wise I)",
            "id": "ENCHANTMENT_ULTIMATE_WISE_1",
            "chance": 0.096386,
            "requiredScore": 3112,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Bank II)",
            "id": "ENCHANTMENT_ULTIMATE_BANK_2",
            "chance": 0.096386,
            "requiredScore": 3112,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Wisdom I)",
            "id": "ENCHANTMENT_ULTIMATE_WISDOM_1",
            "chance": 0.096386,
            "requiredScore": 3112,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Hot Potato Book",
            "id": "HOT_POTATO_BOOK",
            "chance": 0.060240999999999996,
            "requiredScore": 4979,
            "chestCost": 1000000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Combo I)",
            "id": "ENCHANTMENT_ULTIMATE_COMBO_1",
            "chance": 0.060240999999999996,
            "requiredScore": 4979,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (No Pain No Gain I)",
            "id": "ENCHANTMENT_ULTIMATE_NO_PAIN_NO_GAIN_1",
            "chance": 0.060240999999999996,
            "requiredScore": 4979,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Recombobulator 3000",
            "id": "RECOMBOBULATOR_3000",
            "chance": 0.036145000000000004,
            "requiredScore": 8300,
            "chestCost": 6000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Fuming Potato Book",
            "id": "FUMING_POTATO_BOOK",
            "chance": 0.036145000000000004,
            "requiredScore": 8300,
            "chestCost": 1500000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Spirit Wing",
            "id": "SPIRIT_WING",
            "chance": 0.024096000000000003,
            "requiredScore": 12449,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Spirit Bone",
            "id": "SPIRIT_BONE",
            "chance": 0.024096000000000003,
            "requiredScore": 12449,
            "chestCost": 1500000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Spirit Stone",
            "id": "SPIRIT_DECOY",
            "chance": 0.024096000000000003,
            "requiredScore": 12449,
            "chestCost": 1500000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Rend II)",
            "id": "ENCHANTMENT_ULTIMATE_REND_2",
            "chance": 0.024096000000000003,
            "requiredScore": 12449,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Spirit Sword",
            "id": "SPIRIT_SWORD",
            "chance": 0.012048000000000001,
            "requiredScore": 24899,
            "chestCost": 3000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Spirit Shortbow",
            "id": "ITEM_SPIRIT_BOW",
            "chance": 0.012048000000000001,
            "requiredScore": 24899,
            "chestCost": 4000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Spirit Boots",
            "id": "THORNS_BOOTS",
            "chance": 0.012048000000000001,
            "requiredScore": 24899,
            "chestCost": 4000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "[Lvl 1] Spirit",
            "id": "PET_SPIRIT",
            "chance": 0.012048000000000001,
            "requiredScore": 24899,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Ultimate Jerry II)",
            "id": "ENCHANTMENT_ULTIMATE_JERRY_2",
            "chance": 0.012048000000000001,
            "requiredScore": 24899,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          }
        ]
      },
      {
        "id": "f5",
        "name": "Catacombs Floor 5 (F5)",
        "drops": [
          {
            "name": "Enchanted Book (Rejuvenate III)",
            "id": "ENCHANTMENT_REJUVENATE_3",
            "chance": 0.11810999999999999,
            "requiredScore": 2540,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Last Stand II)",
            "id": "ENCHANTMENT_ULTIMATE_LAST_STAND_2",
            "chance": 0.11810999999999999,
            "requiredScore": 2540,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Ultimate Wise II)",
            "id": "ENCHANTMENT_ULTIMATE_WISE_2",
            "chance": 0.104987,
            "requiredScore": 2857,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Dark Orb",
            "id": "DARK_ORB",
            "chance": 0.07873999999999999,
            "requiredScore": 3810,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Wisdom II)",
            "id": "ENCHANTMENT_ULTIMATE_WISDOM_2",
            "chance": 0.065617,
            "requiredScore": 4572,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Fuming Potato Book",
            "id": "FUMING_POTATO_BOOK",
            "chance": 0.052493,
            "requiredScore": 5715,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Overload I)",
            "id": "ENCHANTMENT_OVERLOAD_1",
            "chance": 0.052493,
            "requiredScore": 5715,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Legion I)",
            "id": "ENCHANTMENT_ULTIMATE_LEGION_1",
            "chance": 0.052493,
            "requiredScore": 5715,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Lethality VI)",
            "id": "ENCHANTMENT_LETHALITY_6",
            "chance": 0.052493,
            "requiredScore": 5715,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Combo II)",
            "id": "ENCHANTMENT_ULTIMATE_COMBO_2",
            "chance": 0.052493,
            "requiredScore": 5715,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (No Pain No Gain II)",
            "id": "ENCHANTMENT_ULTIMATE_NO_PAIN_NO_GAIN_2",
            "chance": 0.052493,
            "requiredScore": 5715,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Bank III)",
            "id": "ENCHANTMENT_ULTIMATE_BANK_3",
            "chance": 0.052493,
            "requiredScore": 5715,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Shadow Assassin Boots",
            "id": "SHADOW_ASSASSIN_BOOTS",
            "chance": 0.039369999999999995,
            "requiredScore": 7620,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Shadow Assassin Helmet",
            "id": "SHADOW_ASSASSIN_HELMET",
            "chance": 0.026247,
            "requiredScore": 11430,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Recombobulator 3000",
            "id": "RECOMBOBULATOR_3000",
            "chance": 0.015747999999999998,
            "requiredScore": 19050,
            "chestCost": 6000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Shadow Assassin Leggings",
            "id": "SHADOW_ASSASSIN_LEGGINGS",
            "chance": 0.013123000000000001,
            "requiredScore": 22860,
            "chestCost": 4000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Shadow Assassin Cloak",
            "id": "SHADOW_ASSASSIN_CLOAK",
            "chance": 0.013123000000000001,
            "requiredScore": 22860,
            "chestCost": 2500000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Livid Dagger",
            "id": "LIVID_DAGGER",
            "chance": 0.010499000000000001,
            "requiredScore": 28575,
            "chestCost": 7000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Ultimate Jerry III)",
            "id": "ENCHANTMENT_ULTIMATE_JERRY_3",
            "chance": 0.010499000000000001,
            "requiredScore": 28575,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Shadow Assassin Chestplate",
            "id": "SHADOW_ASSASSIN_CHESTPLATE",
            "chance": 0.005249,
            "requiredScore": 57150,
            "chestCost": 6000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Warped Stone",
            "id": "WARPED_STONE",
            "chance": 0.005249,
            "requiredScore": 57150,
            "chestCost": 5000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Shadow Fury",
            "id": "SHADOW_FURY",
            "chance": 0.002625,
            "requiredScore": 114300,
            "chestCost": 15000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Last Breath",
            "id": "LAST_BREATH",
            "chance": 0.002625,
            "requiredScore": 114300,
            "chestCost": 7000000,
            "isAh": true,
            "recombEligible": true
          }
        ]
      },
      {
        "id": "f6",
        "name": "Catacombs Floor 6 (F6)",
        "drops": [
          {
            "name": "Enchanted Book (Rejuvenate III)",
            "id": "ENCHANTMENT_REJUVENATE_3",
            "chance": 0.142482,
            "requiredScore": 2105,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Last Stand II)",
            "id": "ENCHANTMENT_ULTIMATE_LAST_STAND_2",
            "chance": 0.142482,
            "requiredScore": 2105,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Ultimate Wise II)",
            "id": "ENCHANTMENT_ULTIMATE_WISE_2",
            "chance": 0.123735,
            "requiredScore": 2424,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Wisdom II)",
            "id": "ENCHANTMENT_ULTIMATE_WISDOM_2",
            "chance": 0.08436400000000001,
            "requiredScore": 3556,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Fuming Potato Book",
            "id": "FUMING_POTATO_BOOK",
            "chance": 0.074991,
            "requiredScore": 4000,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Combo II)",
            "id": "ENCHANTMENT_ULTIMATE_COMBO_2",
            "chance": 0.074991,
            "requiredScore": 4000,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (No Pain No Gain II)",
            "id": "ENCHANTMENT_ULTIMATE_NO_PAIN_NO_GAIN_2",
            "chance": 0.065617,
            "requiredScore": 4572,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Bank III)",
            "id": "ENCHANTMENT_ULTIMATE_BANK_3",
            "chance": 0.065617,
            "requiredScore": 4572,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Swarm I)",
            "id": "ENCHANTMENT_ULTIMATE_SWARM_1",
            "chance": 0.056243,
            "requiredScore": 5334,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Recombobulator 3000",
            "id": "RECOMBOBULATOR_3000",
            "chance": 0.037495,
            "requiredScore": 8000,
            "chestCost": 6000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Necromancer Lord Boots",
            "id": "NECROMANCER_LORD_BOOTS",
            "chance": 0.022497,
            "requiredScore": 13334,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Giant Tooth",
            "id": "GIANT_TOOTH",
            "chance": 0.018748,
            "requiredScore": 16001,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Necromancer Lord Helmet",
            "id": "NECROMANCER_LORD_HELMET",
            "chance": 0.014998000000000001,
            "requiredScore": 20002,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Sadan's Brooch",
            "id": "SADAN_BROOCH",
            "chance": 0.014998000000000001,
            "requiredScore": 20002,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Ultimate Jerry III)",
            "id": "ENCHANTMENT_ULTIMATE_JERRY_3",
            "chance": 0.014998000000000001,
            "requiredScore": 20002,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Necromancer Lord Leggings",
            "id": "NECROMANCER_LORD_LEGGINGS",
            "chance": 0.011249,
            "requiredScore": 26669,
            "chestCost": 4000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Soulweaver Gloves",
            "id": "SOULWEAVER_GLOVES",
            "chance": 0.011249,
            "requiredScore": 26669,
            "chestCost": 5000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Necromancer Sword",
            "id": "NECROMANCER_SWORD",
            "chance": 0.0074990000000000005,
            "requiredScore": 40005,
            "chestCost": 10000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Fel Skull",
            "id": "FEL_SKULL",
            "chance": 0.0056240000000000005,
            "requiredScore": 53339,
            "chestCost": 6000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Summoning Ring",
            "id": "SUMMONING_RING",
            "chance": 0.00375,
            "requiredScore": 80010,
            "chestCost": 12000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Necromancer Lord Chestplate",
            "id": "NECROMANCER_LORD_CHESTPLATE",
            "chance": 0.003,
            "requiredScore": 100012,
            "chestCost": 10000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Giant's Sword",
            "id": "GIANTS_SWORD",
            "chance": 0.001875,
            "requiredScore": 160020,
            "chestCost": 25000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Precursor Eye",
            "id": "PRECURSOR_EYE",
            "chance": 0.0011250000000000001,
            "requiredScore": 266699,
            "chestCost": 30000000,
            "isAh": true,
            "recombEligible": true
          }
        ]
      },
      {
        "id": "f7",
        "name": "Catacombs Floor 7 (F7)",
        "drops": [
          {
            "name": "Precursor Gear",
            "id": "PRECURSOR_GEAR",
            "chance": 0.085373,
            "requiredScore": 3514,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Combo II)",
            "id": "ENCHANTMENT_ULTIMATE_COMBO_2",
            "chance": 0.071144,
            "requiredScore": 4216,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Rejuvenate III)",
            "id": "ENCHANTMENT_REJUVENATE_3",
            "chance": 0.071144,
            "requiredScore": 4216,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Last Stand II)",
            "id": "ENCHANTMENT_ULTIMATE_LAST_STAND_2",
            "chance": 0.071144,
            "requiredScore": 4216,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Infinite Quiver VII)",
            "id": "ENCHANTMENT_INFINITE_QUIVER_7",
            "chance": 0.071144,
            "requiredScore": 4216,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Soul Eater I)",
            "id": "ENCHANTMENT_ULTIMATE_SOUL_EATER_1",
            "chance": 0.05691499999999999,
            "requiredScore": 5271,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Hot Potato Book",
            "id": "HOT_POTATO_BOOK",
            "chance": 0.05691499999999999,
            "requiredScore": 5271,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Ultimate Wise II)",
            "id": "ENCHANTMENT_ULTIMATE_WISE_2",
            "chance": 0.05691499999999999,
            "requiredScore": 5271,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Ultimate Jerry III)",
            "id": "ENCHANTMENT_ULTIMATE_JERRY_3",
            "chance": 0.042686,
            "requiredScore": 7028,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Bank III)",
            "id": "ENCHANTMENT_ULTIMATE_BANK_3",
            "chance": 0.035572,
            "requiredScore": 8433,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Wisdom II)",
            "id": "ENCHANTMENT_ULTIMATE_WISDOM_2",
            "chance": 0.035572,
            "requiredScore": 8433,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Wither Cloak Sword",
            "id": "WITHER_CLOAK",
            "chance": 0.034149,
            "requiredScore": 8785,
            "chestCost": 4500000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Wither Helmet",
            "id": "WITHER_HELMET",
            "chance": 0.034149,
            "requiredScore": 8785,
            "chestCost": 4000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Wither Blood",
            "id": "WITHER_BLOOD",
            "chance": 0.034149,
            "requiredScore": 8785,
            "chestCost": 3000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Wither Boots",
            "id": "WITHER_BOOTS",
            "chance": 0.034149,
            "requiredScore": 8785,
            "chestCost": 2500000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Recombobulator 3000",
            "id": "RECOMBOBULATOR_3000",
            "chance": 0.028458,
            "requiredScore": 10542,
            "chestCost": 6000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Fuming Potato Book",
            "id": "FUMING_POTATO_BOOK",
            "chance": 0.028458,
            "requiredScore": 10542,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Wither Catalyst",
            "id": "WITHER_CATALYST",
            "chance": 0.028458,
            "requiredScore": 10542,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (No Pain No Gain II)",
            "id": "ENCHANTMENT_ULTIMATE_NO_PAIN_NO_GAIN_2",
            "chance": 0.028458,
            "requiredScore": 10542,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Wither Leggings",
            "id": "WITHER_LEGGINGS",
            "chance": 0.022766,
            "requiredScore": 13177,
            "chestCost": 6000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Feather Falling VII)",
            "id": "ENCHANTMENT_FEATHER_FALLING_7",
            "chance": 0.022766,
            "requiredScore": 13177,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Auto Recombobulator",
            "id": "AUTO_RECOMBOBULATOR",
            "chance": 0.005692,
            "requiredScore": 52710,
            "chestCost": 10000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Wither Chestplate",
            "id": "WITHER_CHESTPLATE",
            "chance": 0.005692,
            "requiredScore": 52710,
            "chestCost": 10000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (One For All I)",
            "id": "ENCHANTMENT_ULTIMATE_ONE_FOR_ALL_1",
            "chance": 0.005692,
            "requiredScore": 52710,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Shadow Warp",
            "id": "SHADOW_WARP_SCROLL",
            "chance": 0.001423,
            "requiredScore": 210840,
            "chestCost": 50000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Wither Shield",
            "id": "WITHER_SHIELD_SCROLL",
            "chance": 0.001423,
            "requiredScore": 210840,
            "chestCost": 50000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Implosion",
            "id": "IMPLOSION_SCROLL",
            "chance": 0.001423,
            "requiredScore": 210840,
            "chestCost": 50000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Necron's Handle",
            "id": "NECRON_HANDLE",
            "chance": 0.001067,
            "requiredScore": 281120,
            "chestCost": 100000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Storm the Fish",
            "id": "STORM_THE_FISH",
            "chance": 0.0007109999999999999,
            "requiredScore": 421680,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Maxor the Fish",
            "id": "MAXOR_THE_FISH",
            "chance": 0.0007109999999999999,
            "requiredScore": 421680,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Goldor the Fish",
            "id": "GOLDOR_THE_FISH",
            "chance": 0.0007109999999999999,
            "requiredScore": 421680,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          }
        ]
      },
      {
        "id": "m1",
        "name": "Master Mode Floor 1 (M1)",
        "drops": [
          {
            "name": "Enchanted Book (Rejuvenate I)",
            "id": "ENCHANTMENT_REJUVENATE_1",
            "chance": 0.174419,
            "requiredScore": 1720,
            "chestCost": 250000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Combo I)",
            "id": "ENCHANTMENT_ULTIMATE_COMBO_1",
            "chance": 0.11627900000000001,
            "requiredScore": 2580,
            "chestCost": 250000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (No Pain No Gain I)",
            "id": "ENCHANTMENT_ULTIMATE_NO_PAIN_NO_GAIN_1",
            "chance": 0.11627900000000001,
            "requiredScore": 2580,
            "chestCost": 250000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Necromancer's Brooch",
            "id": "NECROMANCER_BROOCH",
            "chance": 0.11627900000000001,
            "requiredScore": 2580,
            "chestCost": 250000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Infinite Quiver VI)",
            "id": "ENCHANTMENT_INFINITE_QUIVER_6",
            "chance": 0.069767,
            "requiredScore": 4300,
            "chestCost": 250000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Feather Falling VI)",
            "id": "ENCHANTMENT_FEATHER_FALLING_6",
            "chance": 0.069767,
            "requiredScore": 4300,
            "chestCost": 250000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Hot Potato Book",
            "id": "HOT_POTATO_BOOK",
            "chance": 0.05814,
            "requiredScore": 5160,
            "chestCost": 250000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Recombobulator 3000",
            "id": "RECOMBOBULATOR_3000",
            "chance": 0.046512000000000005,
            "requiredScore": 6450,
            "chestCost": 5250000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Red Nose",
            "id": "RED_NOSE",
            "chance": 0.046512000000000005,
            "requiredScore": 6450,
            "chestCost": 250000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Master Skull Tier 1",
            "id": "MASTER_SKULL_TIER_1",
            "chance": 0.034884,
            "requiredScore": 8600,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Bonzo's Mask",
            "id": "BONZO_MASK",
            "chance": 0.034884,
            "requiredScore": 8600,
            "chestCost": 1250000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Balloon Snake",
            "id": "BALLOON_SNAKE",
            "chance": 0.034884,
            "requiredScore": 8600,
            "chestCost": 250000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Fuming Potato Book",
            "id": "FUMING_POTATO_BOOK",
            "chance": 0.023256000000000002,
            "requiredScore": 12900,
            "chestCost": 1250000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Bank I)",
            "id": "ENCHANTMENT_ULTIMATE_BANK_1",
            "chance": 0.023256000000000002,
            "requiredScore": 12900,
            "chestCost": 250000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Bonzo's Staff",
            "id": "BONZO_STAFF",
            "chance": 0.011628000000000001,
            "requiredScore": 25800,
            "chestCost": 2250000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Ultimate Jerry I)",
            "id": "ENCHANTMENT_ULTIMATE_JERRY_1",
            "chance": 0.011628000000000001,
            "requiredScore": 25800,
            "chestCost": 250000,
            "isAh": false,
            "recombEligible": false
          }
        ]
      },
      {
        "id": "m2",
        "name": "Master Mode Floor 2 (M2)",
        "drops": [
          {
            "name": "Enchanted Book (Ultimate Wise I)",
            "id": "ENCHANTMENT_ULTIMATE_WISE_1",
            "chance": 0.16129000000000002,
            "requiredScore": 1860,
            "chestCost": 500000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Rejuvenate I)",
            "id": "ENCHANTMENT_REJUVENATE_1",
            "chance": 0.16129000000000002,
            "requiredScore": 1860,
            "chestCost": 500000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Hot Potato Book",
            "id": "HOT_POTATO_BOOK",
            "chance": 0.08064500000000001,
            "requiredScore": 3720,
            "chestCost": 500000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Combo I)",
            "id": "ENCHANTMENT_ULTIMATE_COMBO_1",
            "chance": 0.08064500000000001,
            "requiredScore": 3720,
            "chestCost": 500000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (No Pain No Gain I)",
            "id": "ENCHANTMENT_ULTIMATE_NO_PAIN_NO_GAIN_1",
            "chance": 0.08064500000000001,
            "requiredScore": 3720,
            "chestCost": 500000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Necromancer's Brooch",
            "id": "NECROMANCER_BROOCH",
            "chance": 0.08064500000000001,
            "requiredScore": 3720,
            "chestCost": 500000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Scarf's Studies",
            "id": "SCARF_STUDIES",
            "chance": 0.064516,
            "requiredScore": 4650,
            "chestCost": 500000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Recombobulator 3000",
            "id": "RECOMBOBULATOR_3000",
            "chance": 0.048387,
            "requiredScore": 6199,
            "chestCost": 5500000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Master Skull Tier 2",
            "id": "MASTER_SKULL_TIER_2",
            "chance": 0.048387,
            "requiredScore": 6199,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Adaptive Belt",
            "id": "ADAPTIVE_BELT",
            "chance": 0.048387,
            "requiredScore": 6199,
            "chestCost": 500000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Fuming Potato Book",
            "id": "FUMING_POTATO_BOOK",
            "chance": 0.048387,
            "requiredScore": 6199,
            "chestCost": 1250000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Adaptive Blade",
            "id": "STONE_BLADE",
            "chance": 0.032258,
            "requiredScore": 9300,
            "chestCost": 1500000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Bank I)",
            "id": "ENCHANTMENT_ULTIMATE_BANK_1",
            "chance": 0.032258,
            "requiredScore": 9300,
            "chestCost": 500000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Red Scarf",
            "id": "RED_SCARF",
            "chance": 0.016129,
            "requiredScore": 18600,
            "chestCost": 500000,
            "isAh": true,
            "recombEligible": true
          }
        ]
      },
      {
        "id": "m3",
        "name": "Master Mode Floor 3 (M3)",
        "drops": [
          {
            "name": "Enchanted Book (Last Stand I)",
            "id": "ENCHANTMENT_ULTIMATE_LAST_STAND_1",
            "chance": 0.101266,
            "requiredScore": 2962,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Rejuvenate II)",
            "id": "ENCHANTMENT_REJUVENATE_2",
            "chance": 0.101266,
            "requiredScore": 2962,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Ultimate Wise I)",
            "id": "ENCHANTMENT_ULTIMATE_WISE_1",
            "chance": 0.075949,
            "requiredScore": 3950,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Bank II)",
            "id": "ENCHANTMENT_ULTIMATE_BANK_2",
            "chance": 0.075949,
            "requiredScore": 3950,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Wisdom I)",
            "id": "ENCHANTMENT_ULTIMATE_WISDOM_1",
            "chance": 0.075949,
            "requiredScore": 3950,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Hot Potato Book",
            "id": "HOT_POTATO_BOOK",
            "chance": 0.063291,
            "requiredScore": 4740,
            "chestCost": 1000000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Suspicious Vial",
            "id": "SUSPICIOUS_VIAL",
            "chance": 0.063291,
            "requiredScore": 4740,
            "chestCost": 1000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Combo I)",
            "id": "ENCHANTMENT_ULTIMATE_COMBO_1",
            "chance": 0.063291,
            "requiredScore": 4740,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (No Pain No Gain I)",
            "id": "ENCHANTMENT_ULTIMATE_NO_PAIN_NO_GAIN_1",
            "chance": 0.063291,
            "requiredScore": 4740,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Recombobulator 3000",
            "id": "RECOMBOBULATOR_3000",
            "chance": 0.050633,
            "requiredScore": 5925,
            "chestCost": 6000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Master Skull Tier 3",
            "id": "MASTER_SKULL_TIER_3",
            "chance": 0.050633,
            "requiredScore": 5925,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Necromancer's Brooch",
            "id": "NECROMANCER_BROOCH",
            "chance": 0.050633,
            "requiredScore": 5925,
            "chestCost": 1000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Fuming Potato Book",
            "id": "FUMING_POTATO_BOOK",
            "chance": 0.037975,
            "requiredScore": 7900,
            "chestCost": 1500000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "First Master Star",
            "id": "FIRST_MASTER_STAR",
            "chance": 0.025316,
            "requiredScore": 11850,
            "chestCost": 5000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Adaptive Helmet",
            "id": "ADAPTIVE_HELMET",
            "chance": 0.025316,
            "requiredScore": 11850,
            "chestCost": 1000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Adaptive Boots",
            "id": "ADAPTIVE_BOOTS",
            "chance": 0.025316,
            "requiredScore": 11850,
            "chestCost": 1000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Adaptive Chestplate",
            "id": "ADAPTIVE_CHESTPLATE",
            "chance": 0.012658,
            "requiredScore": 23700,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Adaptive Leggings",
            "id": "ADAPTIVE_LEGGINGS",
            "chance": 0.012658,
            "requiredScore": 23700,
            "chestCost": 1000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Ultimate Jerry II)",
            "id": "ENCHANTMENT_ULTIMATE_JERRY_2",
            "chance": 0.012658,
            "requiredScore": 23700,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          }
        ]
      },
      {
        "id": "m4",
        "name": "Master Mode Floor 4 (M4)",
        "drops": [
          {
            "name": "Enchanted Book (Last Stand I)",
            "id": "ENCHANTMENT_ULTIMATE_LAST_STAND_1",
            "chance": 0.10958899999999999,
            "requiredScore": 2737,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Rejuvenate II)",
            "id": "ENCHANTMENT_REJUVENATE_2",
            "chance": 0.10958899999999999,
            "requiredScore": 2737,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Ultimate Wise I)",
            "id": "ENCHANTMENT_ULTIMATE_WISE_1",
            "chance": 0.082192,
            "requiredScore": 3650,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Bank II)",
            "id": "ENCHANTMENT_ULTIMATE_BANK_2",
            "chance": 0.082192,
            "requiredScore": 3650,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Wisdom I)",
            "id": "ENCHANTMENT_ULTIMATE_WISDOM_1",
            "chance": 0.082192,
            "requiredScore": 3650,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Hot Potato Book",
            "id": "HOT_POTATO_BOOK",
            "chance": 0.068493,
            "requiredScore": 4380,
            "chestCost": 1000000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Combo I)",
            "id": "ENCHANTMENT_ULTIMATE_COMBO_1",
            "chance": 0.068493,
            "requiredScore": 4380,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (No Pain No Gain I)",
            "id": "ENCHANTMENT_ULTIMATE_NO_PAIN_NO_GAIN_1",
            "chance": 0.054794999999999996,
            "requiredScore": 5475,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Recombobulator 3000",
            "id": "RECOMBOBULATOR_3000",
            "chance": 0.041096,
            "requiredScore": 7300,
            "chestCost": 6000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Master Skull Tier 3",
            "id": "MASTER_SKULL_TIER_3",
            "chance": 0.041096,
            "requiredScore": 7300,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Fuming Potato Book",
            "id": "FUMING_POTATO_BOOK",
            "chance": 0.041096,
            "requiredScore": 7300,
            "chestCost": 1500000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Second Master Star",
            "id": "SECOND_MASTER_STAR",
            "chance": 0.027304,
            "requiredScore": 10987,
            "chestCost": 6000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Spirit Wing",
            "id": "SPIRIT_WING",
            "chance": 0.027397,
            "requiredScore": 10950,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Spirit Bone",
            "id": "SPIRIT_BONE",
            "chance": 0.027397,
            "requiredScore": 10950,
            "chestCost": 1500000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Spirit Stone",
            "id": "SPIRIT_DECOY",
            "chance": 0.027397,
            "requiredScore": 10950,
            "chestCost": 1500000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Rend II)",
            "id": "ENCHANTMENT_ULTIMATE_REND_2",
            "chance": 0.027397,
            "requiredScore": 10950,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Spirit Sword",
            "id": "SPIRIT_SWORD",
            "chance": 0.013699,
            "requiredScore": 21900,
            "chestCost": 3000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Spirit Shortbow",
            "id": "ITEM_SPIRIT_BOW",
            "chance": 0.013699,
            "requiredScore": 21900,
            "chestCost": 4000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Spirit Boots",
            "id": "THORNS_BOOTS",
            "chance": 0.013699,
            "requiredScore": 21900,
            "chestCost": 4000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "[Lvl 1] Spirit",
            "id": "PET_SPIRIT",
            "chance": 0.013699,
            "requiredScore": 21900,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Ultimate Jerry II)",
            "id": "ENCHANTMENT_ULTIMATE_JERRY_2",
            "chance": 0.013699,
            "requiredScore": 21900,
            "chestCost": 1000000,
            "isAh": false,
            "recombEligible": false
          }
        ]
      },
      {
        "id": "m5",
        "name": "Master Mode Floor 5 (M5)",
        "drops": [
          {
            "name": "Enchanted Book (Rejuvenate III)",
            "id": "ENCHANTMENT_REJUVENATE_3",
            "chance": 0.107362,
            "requiredScore": 2794,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Last Stand II)",
            "id": "ENCHANTMENT_ULTIMATE_LAST_STAND_2",
            "chance": 0.107362,
            "requiredScore": 2794,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Dark Orb",
            "id": "DARK_ORB",
            "chance": 0.09202500000000001,
            "requiredScore": 3260,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Ultimate Wise II)",
            "id": "ENCHANTMENT_ULTIMATE_WISE_2",
            "chance": 0.09202500000000001,
            "requiredScore": 3260,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Fuming Potato Book",
            "id": "FUMING_POTATO_BOOK",
            "chance": 0.061349999999999995,
            "requiredScore": 4890,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Overload I)",
            "id": "ENCHANTMENT_OVERLOAD_1",
            "chance": 0.061349999999999995,
            "requiredScore": 4890,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Legion I)",
            "id": "ENCHANTMENT_ULTIMATE_LEGION_1",
            "chance": 0.061349999999999995,
            "requiredScore": 4890,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Lethality VI)",
            "id": "ENCHANTMENT_LETHALITY_6",
            "chance": 0.061349999999999995,
            "requiredScore": 4890,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Shadow Assassin Boots",
            "id": "SHADOW_ASSASSIN_BOOTS",
            "chance": 0.046012000000000004,
            "requiredScore": 6520,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Combo II)",
            "id": "ENCHANTMENT_ULTIMATE_COMBO_2",
            "chance": 0.046012000000000004,
            "requiredScore": 6520,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (No Pain No Gain II)",
            "id": "ENCHANTMENT_ULTIMATE_NO_PAIN_NO_GAIN_2",
            "chance": 0.046012000000000004,
            "requiredScore": 6520,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Wisdom II)",
            "id": "ENCHANTMENT_ULTIMATE_WISDOM_2",
            "chance": 0.03681,
            "requiredScore": 8150,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Shadow Assassin Helmet",
            "id": "SHADOW_ASSASSIN_HELMET",
            "chance": 0.030674999999999997,
            "requiredScore": 9780,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Bank III)",
            "id": "ENCHANTMENT_ULTIMATE_BANK_3",
            "chance": 0.030674999999999997,
            "requiredScore": 9780,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Recombobulator 3000",
            "id": "RECOMBOBULATOR_3000",
            "chance": 0.018405,
            "requiredScore": 16300,
            "chestCost": 6000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Shadow Assassin Leggings",
            "id": "SHADOW_ASSASSIN_LEGGINGS",
            "chance": 0.015337,
            "requiredScore": 19560,
            "chestCost": 4000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Shadow Assassin Cloak",
            "id": "SHADOW_ASSASSIN_CLOAK",
            "chance": 0.015337,
            "requiredScore": 19560,
            "chestCost": 2500000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Master Skull Tier 4",
            "id": "MASTER_SKULL_TIER_4",
            "chance": 0.015337,
            "requiredScore": 19560,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Livid Dagger",
            "id": "LIVID_DAGGER",
            "chance": 0.012270000000000001,
            "requiredScore": 24450,
            "chestCost": 7000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Ultimate Jerry III)",
            "id": "ENCHANTMENT_ULTIMATE_JERRY_3",
            "chance": 0.012270000000000001,
            "requiredScore": 24450,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Shadow Assassin Chestplate",
            "id": "SHADOW_ASSASSIN_CHESTPLATE",
            "chance": 0.006135000000000001,
            "requiredScore": 48900,
            "chestCost": 6000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Third Master Star",
            "id": "THIRD_MASTER_STAR",
            "chance": 0.006135000000000001,
            "requiredScore": 48900,
            "chestCost": 7000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Warped Stone",
            "id": "WARPED_STONE",
            "chance": 0.006135000000000001,
            "requiredScore": 48900,
            "chestCost": 5000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Shadow Fury",
            "id": "SHADOW_FURY",
            "chance": 0.003067,
            "requiredScore": 97800,
            "chestCost": 15000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Last Breath",
            "id": "LAST_BREATH",
            "chance": 0.003067,
            "requiredScore": 97800,
            "chestCost": 7000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Livid Dye",
            "id": "LIVID_DYE",
            "chance": 0.0002,
            "requiredScore": 1000000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          }
        ]
      },
      {
        "id": "m6",
        "name": "Master Mode Floor 6 (M6)",
        "drops": [
          {
            "name": "Enchanted Book (Rejuvenate III)",
            "id": "ENCHANTMENT_REJUVENATE_3",
            "chance": 0.140325,
            "requiredScore": 2137,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Last Stand II)",
            "id": "ENCHANTMENT_ULTIMATE_LAST_STAND_2",
            "chance": 0.140325,
            "requiredScore": 2137,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Ultimate Wise II)",
            "id": "ENCHANTMENT_ULTIMATE_WISE_2",
            "chance": 0.121861,
            "requiredScore": 2461,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Wisdom II)",
            "id": "ENCHANTMENT_ULTIMATE_WISDOM_2",
            "chance": 0.083087,
            "requiredScore": 3610,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Fuming Potato Book",
            "id": "FUMING_POTATO_BOOK",
            "chance": 0.073855,
            "requiredScore": 4061,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Combo II)",
            "id": "ENCHANTMENT_ULTIMATE_COMBO_2",
            "chance": 0.073855,
            "requiredScore": 4061,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (No Pain No Gain II)",
            "id": "ENCHANTMENT_ULTIMATE_NO_PAIN_NO_GAIN_2",
            "chance": 0.064623,
            "requiredScore": 4642,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Bank III)",
            "id": "ENCHANTMENT_ULTIMATE_BANK_3",
            "chance": 0.064623,
            "requiredScore": 4642,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Swarm I)",
            "id": "ENCHANTMENT_ULTIMATE_SWARM_1",
            "chance": 0.055391,
            "requiredScore": 5415,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Recombobulator 3000",
            "id": "RECOMBOBULATOR_3000",
            "chance": 0.044313000000000005,
            "requiredScore": 6770,
            "chestCost": 6000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Necromancer Lord Boots",
            "id": "NECROMANCER_LORD_BOOTS",
            "chance": 0.022157,
            "requiredScore": 13540,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Giant Tooth",
            "id": "GIANT_TOOTH",
            "chance": 0.018464,
            "requiredScore": 16247,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Necromancer Lord Helmet",
            "id": "NECROMANCER_LORD_HELMET",
            "chance": 0.014771000000000001,
            "requiredScore": 20310,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Sadan's Brooch",
            "id": "SADAN_BROOCH",
            "chance": 0.014771000000000001,
            "requiredScore": 20310,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Ultimate Jerry III)",
            "id": "ENCHANTMENT_ULTIMATE_JERRY_3",
            "chance": 0.014771000000000001,
            "requiredScore": 20310,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Necromancer Lord Leggings",
            "id": "NECROMANCER_LORD_LEGGINGS",
            "chance": 0.011078,
            "requiredScore": 27080,
            "chestCost": 4000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Soulweaver Gloves",
            "id": "SOULWEAVER_GLOVES",
            "chance": 0.011078,
            "requiredScore": 27080,
            "chestCost": 5000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Necromancer Sword",
            "id": "NECROMANCER_SWORD",
            "chance": 0.007386,
            "requiredScore": 40620,
            "chestCost": 10000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Fel Skull",
            "id": "FEL_SKULL",
            "chance": 0.005539,
            "requiredScore": 54160,
            "chestCost": 6000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Fourth Master Star",
            "id": "FOURTH_MASTER_STAR",
            "chance": 0.003693,
            "requiredScore": 81240,
            "chestCost": 8000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Summoning Ring",
            "id": "SUMMONING_RING",
            "chance": 0.003693,
            "requiredScore": 81240,
            "chestCost": 12000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Master Skull Tier 4",
            "id": "MASTER_SKULL_TIER_4",
            "chance": 0.003693,
            "requiredScore": 81240,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Necromancer Lord Chestplate",
            "id": "NECROMANCER_LORD_CHESTPLATE",
            "chance": 0.002954,
            "requiredScore": 101550,
            "chestCost": 10000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Giant's Sword",
            "id": "GIANTS_SWORD",
            "chance": 0.002216,
            "requiredScore": 135400,
            "chestCost": 25000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Precursor Eye",
            "id": "PRECURSOR_EYE",
            "chance": 0.001108,
            "requiredScore": 270800,
            "chestCost": 30000000,
            "isAh": true,
            "recombEligible": true
          }
        ]
      },
      {
        "id": "m7",
        "name": "Master Mode Floor 7 (M7)",
        "drops": [
          {
            "name": "Precursor Gear",
            "id": "PRECURSOR_GEAR",
            "chance": 0.08636799999999999,
            "requiredScore": 3473,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Combo II)",
            "id": "ENCHANTMENT_ULTIMATE_COMBO_2",
            "chance": 0.071974,
            "requiredScore": 4168,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Rejuvenate III)",
            "id": "ENCHANTMENT_REJUVENATE_3",
            "chance": 0.071974,
            "requiredScore": 4168,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Last Stand II)",
            "id": "ENCHANTMENT_ULTIMATE_LAST_STAND_2",
            "chance": 0.071974,
            "requiredScore": 4168,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Infinite Quiver VII)",
            "id": "ENCHANTMENT_INFINITE_QUIVER_7",
            "chance": 0.071974,
            "requiredScore": 4168,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Soul Eater I)",
            "id": "ENCHANTMENT_ULTIMATE_SOUL_EATER_1",
            "chance": 0.057579000000000005,
            "requiredScore": 5210,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Hot Potato Book",
            "id": "HOT_POTATO_BOOK",
            "chance": 0.057579000000000005,
            "requiredScore": 5210,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Ultimate Wise II)",
            "id": "ENCHANTMENT_ULTIMATE_WISE_2",
            "chance": 0.057579000000000005,
            "requiredScore": 5210,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Ultimate Jerry III)",
            "id": "ENCHANTMENT_ULTIMATE_JERRY_3",
            "chance": 0.04318399999999999,
            "requiredScore": 6947,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Recombobulator 3000",
            "id": "RECOMBOBULATOR_3000",
            "chance": 0.035987,
            "requiredScore": 8336,
            "chestCost": 6000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Bank III)",
            "id": "ENCHANTMENT_ULTIMATE_BANK_3",
            "chance": 0.035987,
            "requiredScore": 8336,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (Wisdom II)",
            "id": "ENCHANTMENT_ULTIMATE_WISDOM_2",
            "chance": 0.035987,
            "requiredScore": 8336,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Wither Cloak Sword",
            "id": "WITHER_CLOAK",
            "chance": 0.034547,
            "requiredScore": 8683,
            "chestCost": 4500000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Wither Helmet",
            "id": "WITHER_HELMET",
            "chance": 0.034547,
            "requiredScore": 8683,
            "chestCost": 4000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Wither Blood",
            "id": "WITHER_BLOOD",
            "chance": 0.034547,
            "requiredScore": 8683,
            "chestCost": 3000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Wither Boots",
            "id": "WITHER_BOOTS",
            "chance": 0.034547,
            "requiredScore": 8683,
            "chestCost": 2500000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Fuming Potato Book",
            "id": "FUMING_POTATO_BOOK",
            "chance": 0.028789,
            "requiredScore": 10420,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Wither Catalyst",
            "id": "WITHER_CATALYST",
            "chance": 0.028789,
            "requiredScore": 10420,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": false
          },
          {
            "name": "Enchanted Book (No Pain No Gain II)",
            "id": "ENCHANTMENT_ULTIMATE_NO_PAIN_NO_GAIN_2",
            "chance": 0.028789,
            "requiredScore": 10420,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Wither Leggings",
            "id": "WITHER_LEGGINGS",
            "chance": 0.023032,
            "requiredScore": 13025,
            "chestCost": 6000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Feather Falling VII)",
            "id": "ENCHANTMENT_FEATHER_FALLING_7",
            "chance": 0.023032,
            "requiredScore": 13025,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Auto Recombobulator",
            "id": "AUTO_RECOMBOBULATOR",
            "chance": 0.005758,
            "requiredScore": 52102,
            "chestCost": 10000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Wither Chestplate",
            "id": "WITHER_CHESTPLATE",
            "chance": 0.005758,
            "requiredScore": 52102,
            "chestCost": 10000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (One For All I)",
            "id": "ENCHANTMENT_ULTIMATE_ONE_FOR_ALL_1",
            "chance": 0.005758,
            "requiredScore": 52102,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Fifth Master Star",
            "id": "FIFTH_MASTER_STAR",
            "chance": 0.002159,
            "requiredScore": 138940,
            "chestCost": 9000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Shadow Warp",
            "id": "SHADOW_WARP_SCROLL",
            "chance": 0.001799,
            "requiredScore": 166728,
            "chestCost": 50000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Wither Shield",
            "id": "WITHER_SHIELD_SCROLL",
            "chance": 0.001799,
            "requiredScore": 166728,
            "chestCost": 50000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Implosion",
            "id": "IMPLOSION_SCROLL",
            "chance": 0.001799,
            "requiredScore": 166728,
            "chestCost": 50000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Master Skull Tier 5",
            "id": "MASTER_SKULL_TIER_5",
            "chance": 0.001727,
            "requiredScore": 173675,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Thunderlord VII)",
            "id": "ENCHANTMENT_THUNDERLORD_7",
            "chance": 0.001439,
            "requiredScore": 208410,
            "chestCost": 2000000,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Necron's Handle",
            "id": "NECRON_HANDLE",
            "chance": 0.0012959999999999998,
            "requiredScore": 231566,
            "chestCost": 100000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Dark Claymore",
            "id": "DARK_CLAYMORE",
            "chance": 0.0007199999999999999,
            "requiredScore": 416820,
            "chestCost": 150000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Storm the Fish",
            "id": "STORM_THE_FISH",
            "chance": 0.00035999999999999997,
            "requiredScore": 833640,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Maxor the Fish",
            "id": "MAXOR_THE_FISH",
            "chance": 0.00035999999999999997,
            "requiredScore": 833640,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Goldor the Fish",
            "id": "GOLDOR_THE_FISH",
            "chance": 0.00035999999999999997,
            "requiredScore": 833640,
            "chestCost": 2000000,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Necron Dye",
            "id": "NECRON_DYE",
            "chance": 0.0004,
            "requiredScore": 1000000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          }
        ]
      }
    ]
  },
  "nucleus": {
    "name": "Crystal Nucleus RNG Meter",
    "description": "Crystal Nucleus Bundle completion pity drop system",
    "meters": [
      {
        "id": "nucleus",
        "name": "Crystal Nucleus RNG Meter",
        "drops": [
          {
            "name": "Divan's Alloy",
            "id": "DIVAN_ALLOY",
            "chance": 5.4999999999999995e-05,
            "requiredScore": 1000000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Quick Claw",
            "id": "PET_ITEM_QUICK_CLAW",
            "chance": 0.00016299999999999998,
            "requiredScore": 450000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Recall Potion",
            "id": "RECALL_POTION",
            "chance": 0.000814,
            "requiredScore": 100000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Precious Pearl",
            "id": "PRECIOUS_PEARL",
            "chance": 0.001628,
            "requiredScore": 50000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Claw Fossil",
            "id": "CLAW_FOSSIL",
            "chance": 0.001628,
            "requiredScore": 50000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Fortune IV)",
            "id": "ENCHANTMENT_FORTUNE_4",
            "chance": 0.0022789999999999998,
            "requiredScore": 35000,
            "chestCost": 0,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Gemstone Mixture",
            "id": "GEMSTONE_MIXTURE",
            "chance": 0.0022789999999999998,
            "requiredScore": 35000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Dwarven O's Gemstone Grahams",
            "id": "DWARVEN_OS_GEMSTONE_GRAHAMS",
            "chance": 0.004719999999999999,
            "requiredScore": 20000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Jaderald",
            "id": "JADERALD",
            "chance": 0.004719999999999999,
            "requiredScore": 20000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Jasper Crystal",
            "id": "JASPER_CRYSTAL",
            "chance": 0.008138,
            "requiredScore": 10000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Ruby Crystal",
            "id": "RUBY_CRYSTAL",
            "chance": 0.008138,
            "requiredScore": 8000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Enchanted Book (Lapidary I)",
            "id": "ENCHANTMENT_LAPIDARY_1",
            "chance": 0.01302,
            "requiredScore": 10000,
            "chestCost": 0,
            "isAh": false,
            "recombEligible": false
          },
          {
            "name": "Prehistoric Egg",
            "id": "PREHISTORIC_EGG",
            "chance": 0.016274999999999998,
            "requiredScore": 8000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Helix Fossil",
            "id": "HELIX",
            "chance": 0.01302,
            "requiredScore": 10000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Divan Fragment",
            "id": "DIVAN_FRAGMENT",
            "chance": 0.019530000000000002,
            "requiredScore": 8000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Pickonimbus 2000",
            "id": "PICKONIMBUS_2000",
            "chance": 0.032551000000000004,
            "requiredScore": 4000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Jade Dye",
            "id": "JADE_DYE",
            "chance": 2e-06,
            "requiredScore": 5000000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          }
        ]
      }
    ]
  },
  "experiments": {
    "name": "Experimentation Table RNG Meter",
    "description": "Superpairs game pity drop system",
    "meters": [
      {
        "id": "experiments",
        "name": "Experimentation Table",
        "drops": [
          {
            "name": "RNG Meter",
            "id": "RNG_METER",
            "chance": 0.0,
            "requiredScore": 0,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Titanic Experience Bottle",
            "id": "TITANIC_EXPERIENCE_BOTTLE",
            "chance": 0.011236,
            "requiredScore": 15000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Experiment the Fish",
            "id": "EXPERIMENT_THE_FISH",
            "chance": 0.011236,
            "requiredScore": 50000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Metaphysical Serum",
            "id": "METAPHYSICAL_SERUM",
            "chance": 0.011236,
            "requiredScore": 50000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Scavenger V",
            "id": "ENCHANTMENT_SCAVENGER_5",
            "chance": 0.05618,
            "requiredScore": 150000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Sharpness VI",
            "id": "ENCHANTMENT_SHARPNESS_6",
            "chance": 0.05618,
            "requiredScore": 150000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Life Steal IV",
            "id": "ENCHANTMENT_LIFE_STEAL_4",
            "chance": 0.05618,
            "requiredScore": 150000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Power VI",
            "id": "ENCHANTMENT_POWER_6",
            "chance": 0.05618,
            "requiredScore": 150000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Ender Slayer VI",
            "id": "ENCHANTMENT_ENDER_SLAYER_6",
            "chance": 0.05618,
            "requiredScore": 150000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Thunderbolt VI",
            "id": "ENCHANTMENT_THUNDERBOLT_6",
            "chance": 0.05618,
            "requiredScore": 150000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Growth VI",
            "id": "ENCHANTMENT_GROWTH_6",
            "chance": 0.05618,
            "requiredScore": 150000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Chance IV",
            "id": "ENCHANTMENT_CHANCE_4",
            "chance": 0.05618,
            "requiredScore": 150000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Blast Protection VI",
            "id": "ENCHANTMENT_BLAST_PROTECTION_6",
            "chance": 0.05618,
            "requiredScore": 150000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Respite III",
            "id": "ENCHANTMENT_RESPITE_3",
            "chance": 0.05618,
            "requiredScore": 150000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Projectile Protection VI",
            "id": "ENCHANTMENT_PROJECTILE_PROTECTION_6",
            "chance": 0.05618,
            "requiredScore": 150000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "[Lvl 1] Guardian",
            "id": "PET_GUARDIAN",
            "chance": 0.00027,
            "requiredScore": 150000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Fire Protection VI",
            "id": "ENCHANTMENT_FIRE_PROTECTION_6",
            "chance": 0.05618,
            "requiredScore": 150000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Woodsplitter VI",
            "id": "ENCHANTMENT_WOODSPLITTER_6",
            "chance": 0.05618,
            "requiredScore": 150000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Giant Killer VI",
            "id": "ENCHANTMENT_GIANT_KILLER_6",
            "chance": 0.05618,
            "requiredScore": 150000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Drain IV",
            "id": "ENCHANTMENT_DRAIN_4",
            "chance": 0.05618,
            "requiredScore": 150000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Protection VI",
            "id": "ENCHANTMENT_PROTECTION_6",
            "chance": 0.05618,
            "requiredScore": 150000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Titan Killer VI",
            "id": "ENCHANTMENT_TITAN_KILLER_6",
            "chance": 0.05618,
            "requiredScore": 150000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "A Beginner's Guide to Pesthunting",
            "id": "A_BEGINNERS_GUIDE_TO_PESTHUNTING",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Severed Pincer",
            "id": "SEVERED_PINCER",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Chance V",
            "id": "ENCHANTMENT_CHANCE_5",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Thunderlord VII",
            "id": "ENCHANTMENT_THUNDERLORD_7",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Ensnared Snail",
            "id": "ENSNARED_SNAIL",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Giant Killer VII",
            "id": "ENCHANTMENT_GIANT_KILLER_7",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Gravity VI",
            "id": "ENCHANTMENT_GRAVITY_6",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Golden Bounty",
            "id": "GOLDEN_BOUNTY",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Severed Hand",
            "id": "SEVERED_HAND",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Critical VII",
            "id": "ENCHANTMENT_CRITICAL_7",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Snipe IV",
            "id": "ENCHANTMENT_SNIPE_4",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Life Steal V",
            "id": "ENCHANTMENT_LIFE_STEAL_5",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Gold Bottle Cap",
            "id": "GOLD_BOTTLE_CAP",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Looting V",
            "id": "ENCHANTMENT_LOOTING_5",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "First Strike V",
            "id": "ENCHANTMENT_FIRST_STRIKE_5",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Fire Protection VII",
            "id": "ENCHANTMENT_FIRE_PROTECTION_7",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Thunderbolt VII",
            "id": "ENCHANTMENT_THUNDERBOLT_7",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Cubism VI",
            "id": "ENCHANTMENT_CUBISM_6",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Triple-Strike V",
            "id": "ENCHANTMENT_TRIPLE_STRIKE_5",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Chain of the End Times",
            "id": "CHAIN_OF_THE_END_TIMES",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Drain V",
            "id": "ENCHANTMENT_DRAIN_5",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Blast Protection VII",
            "id": "ENCHANTMENT_BLAST_PROTECTION_7",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Cleave VI",
            "id": "ENCHANTMENT_CLEAVE_6",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Octopus Tendril",
            "id": "OCTOPUS_TENDRIL",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Titan Killer VII",
            "id": "ENCHANTMENT_TITAN_KILLER_7",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Luck VII",
            "id": "ENCHANTMENT_LUCK_7",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "End Stone Idol",
            "id": "END_STONE_IDOL",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Execute VI",
            "id": "ENCHANTMENT_EXECUTE_6",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Power VII",
            "id": "ENCHANTMENT_POWER_7",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Troubled Bubble",
            "id": "TROUBLED_BUBBLE",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Projectile Protection VII",
            "id": "ENCHANTMENT_PROJECTILE_PROTECTION_7",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Growth VII",
            "id": "ENCHANTMENT_GROWTH_7",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Sharpness VII",
            "id": "ENCHANTMENT_SHARPNESS_7",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Venomous VI",
            "id": "ENCHANTMENT_VENOMOUS_6",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Protection VII",
            "id": "ENCHANTMENT_PROTECTION_7",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Prosecute VI",
            "id": "ENCHANTMENT_PROSECUTE_6",
            "chance": 0.00027,
            "requiredScore": 500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          },
          {
            "name": "Nadeshiko Dye",
            "id": "NADESHIKO_DYE",
            "chance": 0.00012,
            "requiredScore": 2500000,
            "chestCost": 0,
            "isAh": true,
            "recombEligible": true
          }
        ]
      }
    ]
  },
  "frozen_corpses": {
    "name": "Frozen Corpses RNG Meter",
    "description": "Glacite Mineshafts pity drop system",
    "meters": []
  }
};

// Export database for browser usage
window.METERS_DATABASE = METERS_DATABASE;
