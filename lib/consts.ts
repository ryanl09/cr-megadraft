import { Card } from "./types";

const CARDS: Card[] = [
    { 
        id: 1,
        name: 'Skeletons',
        cost: 1,
        tags: ['cycle', 'ground_unit'],
        vs: {
            good: { single_target: 0.6, building_targeter: 0.4, mini_tank: 0.2, tank: 0.2, siege: 0.2, wincon: 0.1 },
            bad: { spell_light: 0.9, splash: 0.9 }
        },
        bias: 0.7
    },
    {
        id: 2,
        name: 'Fire Spirit',
        cost: 1,
        tags: ['splash', 'cycle', 'ground_unit'],
        vs: {
            good: { swarm: 0.9, air_unit: 0.3, ground_unit: 0.2 },
            bad: { mini_tank: 0.3, tank: 0.3, wincon: 0.1 }
        },
        bias: 0.6
    },
    { 
        id: 3,
        name: 'Electro Spirit',
        cost: 1,
        tags: ['splash', 'cycle', 'reset', 'ground_unit'],
        vs: {
            good: { swarm: 0.6, air_unit: 0.3, reset: 0.3, single_target: 0.2, wincon: 0.1 },
            bad: { mini_tank: 0.1, tank: 0.1, }
        },
        bias: 0.7
    },
    { 
        id: 4,
        name: 'Ice Spirit',
        cost: 1,
        tags: ['splash', 'cycle', 'reset', 'ground_unit'],
        vs: {
            good: { building_targeter: 0.3, wincon: 0.2, single_target: 0.2, air_unit: 0.2, mini_tank: 0.2 },
        },
        bias: 0.8
    },
    { 
        id: 5,
        name: 'Heal Spirit',
        cost: 1,
        tags: ['splash', 'cycle', 'ground_unit'],
        vs: {
            good: { spell_control: 0.2 },
            bad: { splash: 0.3, spell_light: 0.2, wincon: 0.1, tank: 0.1, mini_tank: 0.1 }
        },
        bias: 0.4
    },
    { 
        id: 6,
        name: 'Mirror',
        cost: 0,
        tags: [] ,
        bias: 0.1,
    },
    { 
        id: 7,
        name: 'Goblins',
        cost: 2,
        tags: ['ground_unit', 'single_target', 'cycle'],
        vs: {
            good: { building_targeter: 0.4, single_target: 0.2, tank: 0.4, wincon: 0.4, mini_tank: 0.6 },
            bad: { splash: 0.8, spell_light: 0.8, air_unit: 0.8 }
        },
        bias: 0.6
    },
    { 
        id: 8,
        name: 'Spear Goblins',
        cost: 2,
        tags: ['ground_unit', 'single_target', 'cycle'],
        vs: {
            good: { air_unit: 0.4, building_targeter: 0.2, tank: 0.2, wincon: 0.1, mini_tank: 0.1, single_target: 0.1, swarm: 0.1 },
            bad: { splash: 0.7, spell_light: 0.8 }
        },
        bias: 0.4
    },
    { 
        id: 9,
        name: 'Bomber',
        cost: 2,
        tags: ['splash', 'ground_unit', 'cycle'],
        vs: {
            good: { swarm: 0.9, ground_unit: 0.2, building_targeter: 0.2, tank: 0.1, wincon: 0.1, mini_tank: 0.2 },
            bad: { air_unit: 0.8, tank: 0.1 }
        },
        bias: 0.7
    },
    { 
        id: 10,
        name: 'Bats',
        cost: 2,
        tags: ['air_unit', 'air_counter', 'single_target', 'cycle'],
        vs: {
            good: { single_target: 0.4, building_targeter: 0.3, mini_tank: 0.4, ground_unit: 0.4, tank: 0.6, wincon: 0.7 },
            bad: { spell_light: 0.9, splash: 0.7, air_counter: 0.7, }
        },
        bias: 0.6
    },
    { 
        id: 11,
        name: 'Zap',
        cost: 2,
        tags: ['splash', 'reset', 'spell', 'spell_light', 'cycle'],
        vs: {
            good: { reset: 0.3, spell_light: 0.3, splash: 0.3, cycle: 0.3, wincon: 0.1, tank: 0.1, mini_tank: 0.1 },
            bad: { mini_tank: 0.1, single_target: 0.1 }
        },
        bias: 0.7
    },
    { 
        id: 12,
        name: 'Snowball',
        cost: 2,
        tags: ['splash', 'reset', 'spell', 'spell_light', 'cycle'],
        vs: {
            good: { swarm: 0.7, air_unit: 0.4, building_targeter: 0.1, tank: 0.1, wincon: 0.3, mini_tank: 0.2 },
        },
        bias: 0.6
    },
    { 
        id: 13,
        name: 'Ice Golem',
        cost: 2,
        tags: ['mini_tank', 'splash', 'single_target', 'cycle', 'building_targeter'],
        vs: {
            good: { swarm: 0.4, single_target: 0.1, air_unit: 0.1 },
            bad: { air_unit: 0.3 }
        },
        bias: 0.4
    },
    { 
        id: 14,
        name: 'Berserker',
        cost: 2,
        tags: ['mini_tank', 'single_target', 'cycle'],
        vs: {
            good: { building_targeter: 0.3, swarm: 0.1, ground_unit: 0.2, tank: 0.2, wincon: 0.3, mini_tank: 0.4 },
            bad: { air_unit: 0.6 }
        },
        bias: 0.5
    },
    { 
        id: 15,
        name: 'Barbarian Barrel',
        cost: 2,
        tags: ['splash', 'spell_light', 'spell', 'cycle'],
        vs: {
            good: { swarm: 0.7, ground_unit: 0.2, single_target: 0.5 },
            bad: { air_unit: 0.8 }
        },
        bias: 0.9
    },
    { 
        id: 16,
        name: 'The Log',
        cost: 2,
        tags: ['splash', 'spell_light', 'spell', 'cycle'],
        vs: {
            good: { swarm: 0.8, ground_unit: 0.2, single_target: 0.3 },
            bad: { air_unit: 1 }
        },
        bias: 0.9
    },
    { 
        id: 17,
        name: 'Wall Breakers',
        cost: 2,
        tags: ['secondary_wincon', 'building_targeter', 'single_target', 'cycle'],
        vs: {
            good: { single_target: 0.1, air_unit: 0.1 },
            bad: { splash: 0.4, spell_light: 0.8, swarm: 0.8, air_unit: 0.1 }
        },
        bias: 0.5
    },
    { 
        id: 18,
        name: 'Suspiscious Bush',
        cost: 2,
        tags: ['secondary_wincon', 'single_target', 'cycle'],
        vs: {
            bad: { splash: 0.4, spell_light: 0.7 }
        },
        bias: 0.3
    },
    { 
        id: 19,
        name: 'Rage',
        cost: 2,
        tags: ['splash', 'spell', 'spell_light', 'cycle'],
        vs: {
            good: { swarm: 0.5, ground_unit: 0.2, air_unit: 0.1 },
        },
        bias: 0.5
    },
    { 
        id: 20,
        name: 'Goblin Curse',
        cost: 2,
        tags: ['splash', 'ground_unit', 'cycle'], 
        vs: {
            good: { swarm: 0.3, ground_unit: 0.1 },
            bad: { spell_light: 0.2 }
        },
        bias: 0.2
    },
    { 
        id: 21,
        name: 'Knight',
        cost: 3,
        tags: ['mini_tank', 'ground_unit', 'single_target'],
        vs: {
            good: { building_targeter: 0.5, swarm: 0.1, single_target: 0.7, mini_tank: 0.6 },
            bad: { air_unit: 0.4, splash: 0.2, tank: 0.1 }
        },
        bias: 0.5
    },
    { 
        id: 22,
        name: 'Archers',
        cost: 3,
        tags: ['air_counter', 'ground_unit', 'single_target', 'ranged'],
        vs: {
            good: { air_unit: 0.5, building_targeter: 0.2, tank: 0.2, wincon: 0.1, mini_tank: 0.4 },
            bad: { spell_light: 0.4, splash: 0.5 }
        },
        bias: 0.6
    },
    { 
        id: 23,
        name: 'Minions',
        cost: 3,
        tags: ['air_counter', 'air_unit', 'single_target', 'ranged'],
        vs: {
            good: { single_target: 0.5, building_targeter: 0.5, tank: 0.5, wincon: 0.2 },
            bad: { spell_light: 0.6, splash: 0.5, air_counter: 0.7 }
        },
        bias: 0.7
    },
    { 
        id: 24,
        name: 'Arrows',
        cost: 3,
        tags: ['splash', 'spell', 'spell_light'],
        vs: {
            good: { swarm: 1.0, air_unit: 0.5, ground_unit: 0.1 },
            bad: { tank: 0.9, mini_tank: 0.5 }
        },
        bias: 0.6
    },
    { 
        id: 25,
        name: 'Tombstone',
        cost: 3,
        tags: ['building', 'ground_unit', 'single_target'],
        vs: {
            good: { building_targeter: 0.6, tank: 0.3, wincon: 0.5 },
            bad: { splash: 0.6, spell_light: 0.4 }
        },
        bias: 0.5
    },
    { 
        id: 26,
        name: 'Cannon',
        cost: 3,
        tags: ['building', 'ground_unit', 'single_target'],
        vs: {
            good: { building_targeter: 0.6, tank: 0.5, wincon: 0.5 },
            bad: { spell_heavy: 0.5, spell_light: 0.3 }
        },
        bias: 0.5
    },
    { 
        id: 27,
        name: 'Mega Minion',
        cost: 3,
        tags: ['air_counter', 'air_unit', 'single_target', 'ranged'],
        vs: {
            good: { air_unit: 0.5, single_target: 0.1, building_targeter: 0.8 },
            bad: { air_counter: 0.6, spell_light: 0.4, splash: 0.3 }
        },
        bias: 0.6
    },
    { 
        id: 28,
        name: 'Skeleton Army',
        cost: 3,
        tags: ['swarm', 'ground_unit', 'single_target'],
        vs: {
            good: { swarm: 0.3, ground_unit: 0.3, single_target: 0.7, tank: 0.5, mini_tank: 0.5 },
            bad: { spell_light: 0.9, splash: 0.9 }
        },
        bias: 0.5
    },
    { 
        id: 29,
        name: 'Guards',
        cost: 3,
        tags: ['tank_counter', 'ground_unit', 'single_target'],
        vs: {
            good: { single_target: 0.7, building_targeter: 0.5, mini_tank: 0.4, tank: 0.6 },
            bad: { splash: 0.8, spell_light: 0.6 }
        },
        bias: 0.7
    },
    { 
        id: 30,
        name: 'Goblin Barrel',
        cost: 3,
        tags: ['ground_unit', 'single_target', 'spell'],
        vs: {
            good: { spell_heavy: 0.5 },
            bad: { splash: 0.6, spell_light: 0.9 }
        },
        bias: 0.3
    },
    { 
        id: 31,
        name: 'Vines',
        cost: 3,
        tags: ['single_target', 'spell', 'spell_light'],
        vs: {
            good: { single_target: 0.5, building_targeter: 0.2, mini_tank: 0.2, tank: 0.2 },
        },
        bias: 0.6
    }, 
    { 
        id: 32,
        name: 'Skeleton Barrel',
        cost: 3,
        tags: ['air_unit', 'single_target', 'building_targeter'],
        vs: {
            good: { ground_unit: 0.1, building_targeter: 0.3 },
            bad: { spell_light: 0.7, splash: 0.7, air_counter: 0.6, air_unit: 0.2 }
        },
        bias: 0.3
    },
    { 
        id: 33,
        name: 'Dart Goblin',
        cost: 3,
        tags: ['ground_unit', 'single_target', 'air_counter', 'ranged'],
        vs: {
            good: { air_unit: 0.5, building_targeter: 0.3, swarm: 0.2 },
            bad: { spell_light: 0.8, splash: 0.6 }
        },
        bias: 0.5
    },
    { 
        id: 34,
        name: 'Princess',
        cost: 3,
        tags: ['ground_unit', 'single_target', 'splash', 'air_counter'],
        vs: {
            good: { swarm: 0.7, air_unit: 0.4, mini_tank: 0.1 },
            bad: { spell_light: 0.9, spell_heavy: 0.3, tank: 0.3, wincon: 0.1}
        },
        bias: 0.4
    },
    { 
        id: 35,
        name: 'Miner',
        cost: 3,
        tags: ['wincon', 'single_target', 'single_target'],
        vs: {
            good: { building: 0.5, siege: 0.4, spell_control: 0.4, single_target: 0.1, splash: 0.1 },
            bad: { swarm: 0.5, mini_tank: 0.7, tank: 0.2, wincon: 0.2 }
        },
        bias: 0.6
    },
    { 
        id: 36,
        name: 'Firecracker',
        cost: 3,
        tags: ['splash', 'ground_unit', 'air_counter', 'ranged'],
        vs: {
            good: { swarm: 0.7, air_unit: 0.5, mini_tank: 0.1 },
            bad: { spell_light: 0.9, splash: 0.3, single_target: 0.4, mini_tank: 0.1 }
        },
        bias: 0.5
    },
    { 
        id: 37,
        name: 'Earthquake',
        cost: 3,
        tags: ['splash', 'ground_unit', 'building_targeter'],
        vs: {
            good: { building: 1, swarm: 0.5 },
            bad: { spell_light: 0.9, splash: 0.3, air_unit: 1, tank: 0.9, mini_tank: 0.7 }
        },
        bias: 0.3
    },
    { 
        id: 38,
        name: 'Ice Wizard',
        cost: 3,
        tags: ['ground_unit', 'air_counter', 'splash', 'ranged'],
        vs: {
            good: { air_unit: 0.3, building_targeter: 0.3, swarm: 0.6, tank: 0.2, wincon: 0.4 },
            bad: { spell_heavy: 0.6, single_target: 0.6, mini_tank: 0.1 }
        },
        bias: 0.5
    },
    { 
        id: 39,
        name: 'Royal Ghost',
        cost: 3,
        tags: ['wincon', 'tank', 'ground_unit', 'single_target', 'building_targeter'],
        vs: {
            good: { swarm: 0.4, ground_unit: 0.4, mini_tank: 0.4, tank: 0.2, ranged: 0.2, },
            bad: { air_unit: 0.9, mini_tank: 0.1 }
        },
        bias: 0.7
    },
    { 
        id: 40,
        name: 'Bandit',
        cost: 3,
        tags: ['secondary_wincon', 'single_target', 'ground_unit'],
        vs: {
            good: { single_target: 0.5, building_targeter: 0.4, tank: 0.2, ranged: 0.1 },
            bad: { swarm: 0.8, air_unit: 0.4 }
        },
        bias: 0.4
    },
    { 
        id: 41,
        name: 'Royal Delivery',
        cost: 3,
        tags: ['splash', 'ground_unit', 'spell', 'spell_light'],
        vs: {
            good: { swarm: 0.8, ground_unit: 0.4, single_target: 0.6, ranged: 0.1 },
            bad: { spell_light: 0.9, tank: 0.1, wincon: 0.1 }
        },
        bias: 0.3
    },
    { 
        id: 42,
        name: 'Elixir Golem',
        cost: 3,
        tags: ['wincon', 'single_target', 'building_targeter'],
        vs: {
            good: { spell_heavy: 0.7 },
            bad: { building: 0.4, tank_counter: 0.8, swarm: 0.5, spell_light: 0.1, ranged: 0.2 }
        },
        bias: 0.2
    },
    { 
        id: 43,
        name: 'Clone',
        cost: 3,
        tags: [],
        vs: {
            good: { single_target: 0.3 },
            bad: { spell_light: 1, splash: 0.9 }
        },
        bias: 0.1
    },
    { 
        id: 44,
        name: 'Void',
        cost: 3,
        tags: ['single_target', 'spell', 'spell_light'],
        vs: {
            good: { mini_tank: 0.2, single_target: 0.2, ranged: 0.3 },
            bad: { spell_light: 0.2, swarm: 0.9 }
        },
        bias: 0.4
    },
    { 
        id: 45,
        name: 'Fisherman',
        cost: 3,
        tags: ['ground_unit', 'single_target', 'tank_counter'],
        vs: {
            good: { building_targeter: 0.6, tank: 0.5, wincon: 0.4, mini_tank: 0.5, air_unit: 0.1 },
            bad: { swarm: 0.4, air_unit: 0.3 }
        },
        bias: 0.8
    },
    { 
        id: 46,
        name: 'Little Prince',
        cost: 3,
        tags: ['ground_unit', 'mini_tank','single_target', 'tank_counter', 'ranged'],
        vs: {
            good: { air_unit: 0.6, building_targeter: 0.7, tank: 0.6, mini_tank: 0.6, swarm: 0.1 },
            bad: { spell_light: 0.2, spell_heavy: 0.6, splash: 0.2, ranged: 0.2 }
        },
        bias: 0.6,
        isChamp: true,
    }, 
    { 
        id: 47,
        name: 'Musketeer',
        cost: 4,
        tags: ['air_counter', 'ground_unit', 'single_target', 'ranged'],
        vs: {
            good: { air_unit: 0.8, building_targeter: 0.5, ranged: 0.1, wincon: 0.2, tank: 0.4 },
            bad: { spell_heavy: 0.7, spell_light: 0.5, mini_tank: 0.4 }
        },
        bias: 0.6
    },
    { 
        id: 48,
        name: 'Mini P.E.K.K.A',
        cost: 4,
        tags: ['ground_unit', 'tank_counter', 'mini_tank'],
        vs: {
            good: { building_targeter: 0.6, tank: 0.7, wincon: 0.6, mini_tank: 0.6 },
            bad: { spell_light: 0.2, splash: 0.2, ranged: 0.4, swarm: 1, air_unit: 0.7 }
        },
        bias: 0.6
    },
    { 
        id: 49,
        name: 'Goblin Hut',
        cost: 4,
        tags: ['building', 'ground_unit', 'single_target', 'tank_counter'],
        vs: {
            good: { building_targeter: 0.6, swarm: 0.2, air_unit: 0.1, tank: 0.6, mini_tank: 0.2, wincon: 0.6 },
            bad: { spell_heavy: 0.9, spell_light: 0.3, splash: 0.4 }
        },
        bias: 0.5
    },
    { 
        id: 50,
        name: 'Goblin Cage',
        cost: 4,
        tags: ['ground_unit', 'single_target', 'building'],
        vs: {
            good: { building_targeter: 0.6, tank: 0.7, mini_tank: 0.1, wincon: 0.6 },
            bad: { spell_heavy: 0.8, splash: 0.4, mini_tank: 0.6, swarm: 0.6, air_unit: 0.5, single_target: 0.1 }
        },
        bias: 0.5
    },
    { 
        id: 51,
        name: 'Fireball',
        cost: 4,
        tags: ['splash', 'spell', 'spell_control', 'air_counter', 'ranged'],
        vs: {
            good: { swarm: 0.4, air_unit: 0.2, building: 0.8, mini_tank: 0.1, single_target: 0.5, },
            bad: { tank: 0.3 }
        },
        bias: 0.8,
    },
    { 
        id: 52,
        name: 'Valkyrie',
        cost: 4,
        tags: ['ground_unit', 'splash', 'mini_tank', 'single_target'],
        vs: {
            good: { swarm: 0.9, building_targeter: 0.4, mini_tank: 0.6, single_target: 0.3, ground_unit: 0.3 },
            bad: { air_unit: 0.7, air_counter: 0.4, spell_heavy: 0.4, ranged: 0.2 }
        },
        bias: 0.6
    },
    { 
        id: 53,
        name: 'Battle Ram',
        cost: 4,
        tags: ['wincon', 'ground_unit', 'mini_tank', 'single_target', 'building_targeter'],
        vs: {
            good: { single_target: 0.3, wincon: 0.2, ground_unit: 0.2 },
            bad: { building: 0.8, swarm: 0.6, tank_counter: 0.6, spell_light: 0.4, splash: 0., spell_control: 0.5 }
        },
        bias: 0.4
    },
    { 
        id: 54,
        name: 'Skeleton Dragons',
        cost: 4,
        tags: ['air_counter', 'air_unit', 'single_target', 'splash', 'ranged'],
        vs: {
            good: { swarm: 0.7, ground_unit: 0.5, air_unit: 0.3 },
            bad: { air_counter: 0.7, spell_light: 0.4, single_target: 0.3, splash: 0.3 }
        },
        bias: 0.5
    },
    { 
        id: 55,
        name: 'Bomb Tower',
        cost: 4,
        tags: ['building', 'splash', 'ground_unit', 'single_target', 'tank_counter', 'ranged'],
        vs: {
            good: { building_targeter: 0.7, swarm: 0.8, mini_tank: 0.4, tank: 0.5, wincon: 0.3 },
            bad: { spell_heavy: 0.7, spell_control: 0.5, air_unit: 0.5, ranged: 0.3 }
        },
        bias: 0.4
    },
    { 
        id: 56,
        name: 'Mortar',
        cost: 4,
        tags: ['wincon', 'building', 'splash', 'ground_unit', 'single_target', 'siege', 'ranged'],
        vs: {
            good: { siege: 0.2, ground_unit: 0.3, building: 0.2 },
            bad: { tank: 0.3, building: 0.5, spell_control: 0.6, swarm: 0.3, air_unit: 0.7 }
        },
        bias: 0.4
    },
    { 
        id: 57,
        name: 'Hog Rider',
        cost: 4,
        tags: ['wincon','ground_unit', 'mini_tank', 'single_target', 'building_targeter'],
        vs: {
            good: { single_target: 0.4, ranged: 0.6 },
            bad: { building: 0.9, cycle: 0.1, tank_counter: 0.6, swarm: 0.5, mini_tank: 0.4, splash: 0.1, air_unit: 0.2 }
        },
        bias: 0.5,
    },
    { 
        id: 58,
        name: 'Flying Machine',
        cost: 4,
        tags: ['air_unit', 'air_counter', 'single_target', 'ranged'],
        vs: {
            good: { ground_unit: 0.6, swarm: 0.1, wincon: 0.3, tank: 0.4, mini_tank: 0.5 },
            bad: { air_counter: 0.9, spell_light: 0.2, spell_heavy: 0.4, spell_control: 1 }
        },
        bias: 0.6
    },
    { 
        id: 59,
        name: 'Dark Prince',
        cost: 4,
        tags: ['ground_unit', 'mini_tank', 'single_target', 'splash'],
        vs: {
            good: { swarm: 0.8, building_targeter: 0.3, mini_tank: 0.3, ground_unit: 0.3 },
            bad: { air_unit: 0.6, tank: 0.2, spell_heavy: 0.3, spell_control: 0.1 }
        },
        bias: 0.4
    },
    { 
        id: 60,
        name: 'Battle Healer',
        cost: 4,
        tags: ['ground_unit', 'mini_tank', 'single_target'],
        vs: {
            good: { ground_unit: 0.3, wincon: 0.2, mini_tank: 0.2 },
            bad: { tank_counter: 0.6, spell_control: 0.1, spell_heavy: 0.4, air_unit: 0.8, splash: 0.3 }
        },
        bias: 0.2
    },
    { 
        id: 61,
        name: 'Freeze',
        cost: 4,
        tags: ['spell', 'spell_control', 'splash'],
        vs: {
            good: { wincon: 0.2, tank: 0.1, air_unit: 0.2 },
            bad: { cycle: 0.3, spell_light: 0.1, mini_tank: 0.1}
        },
        bias: 0.1,
    },
    { 
        id: 62,
        name: 'Rune Giant',
        cost: 4,
        tags: ['secondary_wincon', 'ground_unit', 'tank', 'single_target', 'building_targeter'],
        vs: {
            good: { single_target: 0.3, spell_light: 0.2 },
            bad: { building: 0.8, tank_counter: 0.9, swarm: 0.7, spell_heavy: 0.2 }
        },
        bias: 0.2
    },
    { 
        id: 63,
        name: 'Poison',
        cost: 4,
        tags: ['splash', 'spell', 'spell_control'],
        vs: {
            good: { swarm: 0.8, ranged: 0.6, building: 0.3, ground_unit: 0.2 },
            bad: { tank: 0.2, building_targeter: 0.2, wincon: 0.1 }
        },
        bias: 0.5
    },
    { 
        id: 64,
        name: 'Tesla',
        cost: 4,
        tags: ['building', 'air_counter', 'ground_unit', 'single_target'],
        vs: {
            good: { air_unit: 0.8, building_targeter: 0.5, wincon: 0.6, tank: 0.4 },
            bad: { spell_heavy: 0.6, spell_control: 0.5, tank: 0.1, swarm: 0.5 }
        },
        bias: 0.5
    },
    { 
        id: 65,
        name: 'Zappies',
        cost: 4,
        tags: ['ground_unit', 'reset', 'air_counter'],
        vs: {
            good: { building_targeter: 0.2, wincon: 0.5, mini_tank: 0.4, tank: 0.5, ground_unit: 0.2, air_unit: 0.5 },
            bad: { splash: 0.7, spell_light: 0.3, spell_control: 0.9, spell_heavy: 0.3, ranged: 0.3, swarm: 0.4 }
        },
        bias: 0.5
    },
    { 
        id: 66,
        name: 'Furnace',
        cost: 4,
        tags: ['ground_unit', 'splash', 'air_counter', 'ranged'],
        vs: {
            good: { swarm: 0.6, building_targeter: 0.3, ground_unit: 0.2, air_unit: 0.5 },
            bad: { spell_heavy: 0.4, spell_control: 0.9, single_target:0.5, ranged: 0.4, building: 0.2 }
        },
        bias: 0.7
    },
    { 
        id: 67,
        name: 'Hunter',
        cost: 4,
        tags: ['ground_unit', 'splash', 'single_target', 'tank_counter', 'air_counter', 'ranged'],
        vs: {
            good: { tank: 0.7, building_targeter: 0.5, air_unit: 0.6, wincon: 0.6, spell_heavy: 0.2},
            bad: { spell_light: 0.2, spell_control: 0.8, spell_heavy: 0.1, ranged: 0.3, swarm: 0.2 }
        },
        bias: 0.7
    },
    { 
        id: 68,
        name: 'Inferno Dragon',
        cost: 4,
        tags: ['air_unit', 'air_counter', 'single_target', 'tank_counter'],
        vs: {
            good: { tank: 0.9, building_targeter: 0.6, mini_tank: 0.4, wincon: 0.5 },
            bad: { reset: 1, air_counter: 0.7, swarm: 1 }
        },
        bias: 0.3
    },
    { 
        id: 69,
        name: 'Electro Wizard',
        cost: 4,
        tags: ['ground_unit', 'air_counter', 'reset'],
        vs: {
            good: { reset: 0.4, air_unit: 0.5, swarm: 0.4, building_targeter: 0.3, tank: 0.2, wincon: 0.5 },
            bad: { spell_heavy: 0.6, tank: 0.2, mini_tank: 0.2 }
        },
        bias: 0.5
    },
    { 
        id: 70,
        name: 'Goblin Demolisher',
        cost: 4,
        tags: ['secondary_wincon', 'ground_unit', 'single_target', 'splash', 'building_targeter', 'ranged'],
        vs: {
            good: { swarm: 0.6, single_target: 0.3, tank: 0.2, building_targeter: 0.2, mini_tank: 0.4 },
            bad: { spell_heavy: 0.3, spell_control: 0.8, tank: 0.1, air_unit: 0.2, ranged: 0.4 },
        },
        bias: 0.4
    },
    { 
        id: 71,
        name: 'Phoenix',
        cost: 4,
        tags: ['air_unit', 'air_counter', 'single_target'],
        vs: {
            good: { air_unit: 0.5, building_targeter: 0.4, wincon: 0.5, tank: 0.6, mini_tank: 0.8 },
            bad: { air_counter: 0.7, air_unit: 0.1, spell_heavy: 0.5 }
        },
        bias: 0.5
    },
    { 
        id: 72,
        name: 'Magic Archer',
        cost: 4,
        tags: ['secondary_wincon','air_counter', 'ground_unit', 'single_target', 'splash', 'ranged'],
        vs: {
            good: { swarm: 0.6, building_targeter: 0.2, air_unit: 0.2, ground_unit: 0. },
            bad: { spell_light: 0.5, spell_control: 1, spell_heavy: 0.2, mini_tank: 0.3, ranged: 0.3, single_target: 0.1 }
        },
        bias: 0.5
    },
    { 
        id: 73,
        name: 'Goblin Drill',
        cost: 4,
        tags: ['wincon', 'ground_unit', 'single_target', 'building'],
        vs: {
            good: { building: 0.7, single_target: 0.2 },
            bad: { mini_tank: 0.7, swarm: 0.7, splash: 0.9, spell_light: 0.6 }
        },
        bias: 0.4
    },
    { 
        id: 74,
        name: 'Lumberjack',
        cost: 4,
        tags: ['secondary_wincon','ground_unit', 'single_target', 'tank_counter'],
        vs: {
            good: { building_targeter: 0.4, single_target: 0.2, wincon: 0.2, tank: 0.2, mini_tank: 0.2, swarm: 0.1 },
            bad: { swarm: 0.3, air_unit: 0.7, spell_heavy: 0.3 }
        },
        bias: 0.5
    },
    { 
        id: 75,
        name: 'Night Witch',
        cost: 4,
        tags: ['ground_unit', 'air_counter', 'single_target', 'tank_counter'],
        vs: {
            good: { tank: 0.3, building_targeter: 0.3, ground_unit: 0.3, wincon: 0.2, mini_tank: 0.2, air_unit: 0.1 },
            bad: { splash: 0.5, tank_counter: 0.5, air_counter: 0.3, spell_light: 0.6, spell_control: 0.7, spell_heavy: 0.3, air_unit: 0.1 }
        },
        bias: 0.3
    },
    { 
        id: 76,
        name: 'Mother Witch',
        cost: 4,
        tags: ['ground_unit', 'air_counter', 'single_target', 'ranged'],
        vs: {
            good: { swarm: 1.0, building_targeter: 0.2, ground_unit: 0.2, tank: 0.1, mini_tank: 0.1, air_unit: 0.3 },
            bad: { spell_heavy: 0.5, spell_control: 1, spell_light: 0.2, mini_tank: 0.3, tank: 0.2 }
        },
        bias: 0.6,
    },
    { 
        id: 77,
        name: 'Skeleton King',
        cost: 4,
        tags: ['secondary_wincon', 'tank', 'splash', 'single_target', 'tank_counter'],
        vs: {
            good: { swarm: 0.9, mini_tank: 0.3, building_targeter: 0.3, ground_unit: 0.3, tank: 0.3, wincon: 0.1 },
            bad: { air_unit: 0.5, tank_counter: 0.6, spell_light: 0.7, ranged: 0.1}
        },
        bias: 0.5,
        isChamp: true,
    },
    { 
        id: 78,
        name: 'Golden Knight',
        cost: 4,
        tags: ['secondary_wincon', 'ground_unit', 'mini_tank', 'single_target'],
        vs: {
            good: { swarm: 0.6, building_targeter: 0.3, ground_unit: 0.3, mini_tank: 0.2, tank: 0.1, wincon: 0.1 },
            bad: { air_unit: 0.5, spell_heavy: 0.3, ranged: 0.3, tank_counter: 0.5 }
        },
        bias: 0.5,
        isChamp: true,
    },
    { 
        id: 79,
        name: 'Mighty Miner',
        cost: 4,
        tags: ['secondary_wincon', 'ground_unit', 'single_target', 'tank_counter', 'splash'],
        vs: {
            good: { tank: 0.8, building_targeter: 0.5, wincon: 0.3, mini_tank: 0.3, air_unit: 0.1, swarm: 0.4 },
            bad: { swarm: 0.2, reset: 0.9, air_unit: 0.1 }
        },
        bias: 0.5,
        isChamp: true,
    },
    { 
        id: 80,
        name: 'Giant',
        cost: 5,
        tags: ['wincon', 'tank', 'ground_unit', 'single_target', 'building_targeter'],
        vs: {
            good: { spell_light: 0.2, single_target: 0.2 },
            bad: { building: 0.9, tank_counter: 0.8, swarm: 0.6, mini_tank: 0.4, ranged: 0.2, air_unit: 0.5 }
        },
        bias: 0.4
    },
    { 
        id: 81,
        name: 'Barbarians',
        cost: 5,
        tags: ['swarm', 'mini_tank', 'single_target', 'tank_counter'],
        vs: {
            good: { building_targeter: 0.6, mini_tank: 0.4, tank: 0.4, ground_unit: 0.3, spell_heavy: 0.3, wincon: 0.8 },
            bad: { splash: 1.0, spell_light: 0.8, spell_control: 0.9 }
        },
        bias: 0.4
    },
    { 
        id: 82,
        name: 'Wizard',
        cost: 5,
        tags: ['ground_unit', 'air_counter', 'single_target', 'splash', 'ranged'],
        vs: {
            good: { swarm: 1.0, air_unit: 0.4, ground_unit: 0.3, building_targeter: 0.2, spell_light: 0.2 },
            bad: { spell_heavy: 0.5, spell_control: 0.9, tank: 0.2, ranged: 0.2, mini_tank: 0.2 }
        },
        bias: 0.7,
    },
    { 
        id: 83,
        name: 'Inferno Tower',
        cost: 5,
        tags: ['building', 'ground_unit', 'single_target', 'tank_counter'],
        vs: {
            good: { tank: 1.0, building_targeter: 0.7, wincon: 0.4 },
            bad: { reset: 1.0, spell_heavy: 0.6, spell_control: 0.5, swarm: 0.4 }
        },
        bias: 0.4
    },
    { 
        id: 84,
        name: 'Witch',
        cost: 5,
        tags: ['splash', 'air_counter', 'single_target', 'splash', 'ground_unit', 'ranged'],
        vs: {
            good: { swarm: 0.5, single_target: 0.3, building_targeter: 0.2, ground_unit: 0.3, tank: 0.2, mini_tank: 0.3, air_unit: 0.4 },
            bad: { spell_light: 0.3, spell_control: 0.7, spell_heavy: 0.7, splash: 0.7, ranged: 0.1 }
        },
        bias: 0.5
    },
    { 
        id: 85,
        name: 'Royal Hogs',
        cost: 5,
        tags: ['wincon', 'ground_unit', 'mini_tank', 'single_target', 'building_targeter', 'swarm'],
        vs: {
            good: { single_target: 0.3, ground_unit: 0.2, wincon: 0.2 },
            bad: { splash: 0.9, swarm: 0.8, building: 0.7 }
        },
        bias: 0.6
    },
    { 
        id: 86,
        name: 'Prince',
        cost: 5,
        tags: ['ground_unit', 'mini_tank', 'single_target', 'tank_counter'],
        vs: {
            good: { mini_tank: 0.6, tank: 0.8, building_targeter: 0.7, wincon: 0.5 },
            bad: { swarm: 0.9, splash: 0.6, air_unit: 0.3 }
        },
        bias: 0.,
    },
    { 
        id: 87,
        name: 'Minion Horde',
        cost: 5,
        tags: ['swarm', 'air_unit', 'single_target', 'tank_counter', 'ranged'],
        vs: {
            good: { single_target: 0.5, building_targeter: 0.4, tank: 0.6, wincon: 0.7, spell_heavy: 0.2 },
            bad: { spell_light: 0.6, spell_control: 1, splash: 0.9, air_counter: 0.8 }
        },
        bias: 0.4,
    },
    { 
        id: 88,
        name: 'Ram Rider',
        cost: 5,
        tags: ['wincon', 'ground_unit', 'mini_tank', 'single_target', 'building_targeter'],
        vs: {
            good: { building_targeter: 0.5, wincon: 0.4, air_unit: 0.1},
            bad: { building: 0.8, swarm: 0.6, tank_counter: 0.6, ranged: 0.1 }
        },
        bias: 0.5,
    },
    { 
        id: 89,
        name: 'Electro Dragon',
        cost: 5,
        tags: ['air_unit', 'air_counter', 'single_target', 'tank_counter', 'reset'],
        vs: {
            good: { swarm: 0.7, air_unit: 0.4, building_targeter: 0.3, reset: 0.5, tank_counter: 0.2 },
            bad: { spell_heavy: 1, air_counter: 0.8, spell_control: 0.5, air_unit: 0.1 }
        },
        bias: 0.3,
    },
    { 
        id: 90,
        name: 'Graveyard',
        cost: 5,
        tags: ['wincon', 'ground_unit', 'single_target', 'swarm'],
        vs: {
            good: { single_target: 0.6, building: 0.6, ground_unit: 0.3, wincon: 0.4, tank: 0.4 },
            bad: { splash: 1.0, swarm: 0.9, mini_tank: 0.6, spell_light: 0.7, single_target: 0.1, ranged: 0.2, air_unit: 0.1, air_counter: 0.5 }
        },
        bias: 0.5,
    },
    { 
        id: 91,
        name: 'Rascals',
        cost: 5,
        tags: ['ground_unit', 'mini_tank', 'tank_counter', 'air_counter', 'ranged'],
        vs: {
            good: { air_unit: 0.4, building_targeter: 0.3, swarm: 0.4, ground_unit: 0.4 },
            bad: { spell_light: 0.7, splash: 0.7, spell_heavy: 0.5, ranged: 0.1 }
        },
        bias: 0.5,
    },
    { 
        id: 92,
        name: 'Bowler',
        cost: 5,
        tags: ['splash', 'ground_unit', 'single_target', 'tank', 'ranged'],
        vs: {
            good: { building_targeter: 0.7, swarm: 0.6, mini_tank: 0.4, ground_unit: 0.3 },
            bad: { air_unit: 0.8, spell_heavy: 0.5 }
        },
        bias: 0.4,
    },
    { 
        id: 93,
        name: 'Executioner',
        cost: 5,
        tags: ['splash', 'ground_unit', 'single_target', 'air_counter', 'ranged'],
        vs: {
            good: { building_targeter: 0.7, swarm: 0.6, mini_tank: 0.4, ground_unit: 0.3, wincon: 0.2 },
            bad: { tank_counter: 0.6, spell_heavy: 0.6 }
        },
        bias: 0.5,
    },
    { 
        id: 94,
        name: 'Cannon Cart',
        cost: 5,
        tags: ['building', 'ground_unit', 'single_target', 'tank_counter', 'siege', 'ranged'],
        vs: {
            good: { building_targeter: 0.5, tank: 0.4, siege: 0.4, ground_unit: 0.3 },
            bad: { spell_heavy: 0.6, swarm: 0.5, ranged: 0.1, tank_counter: 0.4 }
        },
        bias: 0.5,
    },
    { 
        id: 95,
        name: 'Goblin Machine',
        cost: 5,
        tags: ['secondary_wincon', 'ground_unit', 'single_target', 'tank'],
        vs: {
            good: { swarm: 0.1, building_targeter: 0.4, ground_unit: 0.3, spell_light: 0.4, tank: 0.2, wincon: 0.3 },
            bad: { swarm: 0.6, tank_counter: 0.6, spell_heavy: 0.1, building: 0.3 }
        },
        bias: 0.3,
    },
    { 
        id: 96,
        name: 'Archer Queen',
        cost: 5,
        tags: ['ground_unit', 'air_counter', 'single_target', 'tank_counter', 'ranged'],
        vs: {
            good: { air_unit: 0.8, building_targeter: 0.6, swarm: 0.1, wincon: 0.2, mini_tank: 0.3, tank: 0.5},
            bad: { spell_heavy: 0.7, spell_light: 0.7, mini_tank: 0.3, swarm: 0.2 }
        },
        bias: 0.6,
        isChamp: true,
    },
    { 
        id: 97,
        name: 'Monk',
        cost: 5,
        tags: ['ground_unit', 'mini_tank', 'single_target', 'tank_counter'],
        vs: {
            good: { spell: 0.6, single_target: 0.4, building_targeter: 0.6, wincon: 0.5, mini_tank: 0.6, tank: 0.7, air_unit: 0.4, ranged: 0.9 },
            bad: { swarm: 0.9, air_unit: 0.2 }
        },
        bias: 0.8,
        isChamp: true,
    },
    { 
        id: 98,
        name: 'Goblinstein',
        cost: 5,
        tags: ['ground_unit', 'mini_tank', 'single_target', 'ranged', 'reset'],
        vs: {
            good: { building_targeter: 0.3, swarm: 0.4, ground_unit: 0.3, air_unit: 0.2 },
            bad: { tank_counter: 0.6, swarm: 0.1, spell_control: 0.7, spell_heavy: 0.3, air_unit: 0.3, ranged: 0.7 }
        },
        bias: 0.5,
        isChamp: true,
    },
    { 
        id: 99,
        name: 'Rocket',
        cost: 6,
        tags: ['splash', 'spell', 'spell_heavy', 'air_counter', 'ranged'],
        vs: {
            good: { swarm: 0.1, mini_tank: 0.3, air_unit: 0.5, siege: 0.6, wincon: 0.2 },
            bad: { swarm: 0.7, tank: 0.5, cycle: 0.1 }
        },
        bias: 0.3,
    },
    { 
        id: 100,
        name: 'Royal Giant',
        cost: 6,
        tags: ['wincon', 'tank', 'ground_unit', 'single_target', 'building_targeter', 'ranged'],
        vs: {
            good: { single_target: 0.3, spell_light: 0.3, ground_unit: 0.2 },
            bad: { mini_tank: 0.2, tank_counter: 0.7, building: 0.8, swarm: 0.6, air_unit: 0.2, ranged: 0.1, }
        },
        bias: 0.7,
    },
    { 
        id: 101,
        name: 'Giant Skeleton',
        cost: 6,
        tags: ['secondary_wincon', 'ground_unit', 'tank', 'single_target', 'splash'],
        vs: {
            good: { swarm: 0.1, mini_tank: 0.5, building_targeter: 0.5, ground_unit: 0.3, wincon: 0.3, tank: 0.3 },
            bad: { air_unit: 0.8, tank: 0.1, mini_tank: 0.3, swarm: 0.1 }
        },
        bias: 0.4,
    },
    { 
        id: 102,
        name: 'Lightning',
        cost: 6,
        tags: ['spell', 'spell_heavy', 'air_counter'],
        vs: {
            good: { building: 0.8, reset: 0.1, tank: 0.1, air_unit: 0.4, ranged: 0.5 },
            bad: { swarm: 0.1, tank: 0.1, mini_tank: 0.4 }
        },
        bias: 0.5,
    },
    { 
        id: 103,
        name: 'Barbarian Hut',
        cost: 6,
        tags: ['building', 'ground_unit', 'tank_counter'],
        vs: {
            good: { building_targeter: 0.6, mini_tank: 0.2, tank: 0.4, wincon: 0.4 },
            bad: { spell_control: 0.6, spell_heavy: 0.8, swarm: 0., air_unit: 0.1 }
        },
        bias: 0.3,
    },
    { 
        id: 104,
        name: 'Goblin Giant',
        cost: 6,
        tags: ['wincon', 'ground_unit', 'tank', 'single_target', 'tank_counter'],
        vs: {
            good: { building_targeter: 0.3, mini_tank: 0.3, single_target: 0.2 },
            bad: { building: 0.8, tank_counter: 0.7, swarm: 0.6, mini_tank: 0.5, ranged: 0.4, air_unit: 0.1 }
        },
        bias: 0.4,
    },
    { 
        id: 105,
        name: 'Elite Barbarians',
        cost: 6,
        tags: ['ground_unit', 'mini_tank', 'single_target', 'tank_counter'],
        vs: {
            good: { tank: 0.8, building_targeter: 0.6, wincon: 0.7, mini_tank: 0.4 },
            bad: { swarm: 0.9, splash: 0.7, spell_heavy: 0.6, ranged: 0.1, spell_control: 0.1, }
        },
        bias: 0.3
    },
    { 
        id: 106,
        name: 'X-Bow',
        cost: 6,
        tags: ['wincon', 'building', 'ground_unit', 'single_target', 'siege', 'ranged'],
        vs: {
            good: { building_targeter: 0.3, },
            bad: { tank_counter: 0.6, tank: 1, spell_heavy: 0.6, swarm: 0.3 }
        },
        bias: 0.4
    },
    { 
        id: 107,
        name: 'Sparky',
        cost: 6,
        tags: ['secondary_wincon', 'ground_unit', 'mini_tank', 'single_target', 'tank_counter', 'splash'],
        vs: {
            good: { mini_tank: 0.6, building_targeter: 0.5, wincon: 0.8, tank: 0.9 },
            bad: { reset: 0.9, swarm: 0.6, spell_light: 0.4, spell_heavy: 0.9 }
        },
        bias: 0.3,
    },
    { 
        id: 108,
        name: 'Elixir Collector',
        cost: 6,
        tags: ['building', 'ground_unit'],
        vs: {
            bad: { spell_control: 0.5, spell_heavy: 0.8, building_targeter: 0.1, }
        },
        bias: 0.3,
    },
    { 
        id: 109,
        name: 'Spirit Empress',
        cost: 6,
        tags: ['air_unit','ground_unit', 'air_counter', 'single_target', 'ranged', 'mini_tank'],
        vs: {
            good: { ground_unit: 0.7, building_targeter: 0.5, mini_tank: 0.8, air_unit: 0.5, spell_control: 0.3 },
            bad: { swarm: 0.8, spell_heavy: 0.6, air_counter: 0.7, air_unit: 0.1, ranged: 0.5 }
        },
        bias: 0.4
    },
    { 
        id: 110,
        name: 'Boss Bandit',
        cost: 6,
        tags: ['secondary_wincon', 'ground_unit', 'single_target', 'mini_tank'],
        vs: {
            good: { single_target: 0.4, building_targeter: 0.5, wincon: 0.5, ranged: 0.2, },
            bad: { swarm: 0.8, mini_tank: 0.4, air_unit: 0.2 }
        },
        bias: 0.3,
    },
    { 
        id: 111,
        name: 'P.E.K.K.A',
        cost: 7,
        tags: ['secondary_wincon', 'ground_unit', 'single_target', 'tank_counter'],
        vs: {
            good: { tank: 1.0, building_targeter: 0.6, mini_tank: 0.9, wincon: 0.6 },
            bad: { swarm: 0.9, air_unit: 0.9, tank_counter: 0.6 }
        },
        bias: 0.5,
    },
    { 
        id: 112,
        name: 'Royal Recruits',
        cost: 7,
        tags: ['secondary_wincon','ground_unit', 'mini_tank', 'single_target', 'tank_counter'],
        vs: {
            good: { building_targeter: 0.6, mini_tank: 0.7, tank: 0.5, ground_unit: 0.4, wincon: 0.6 },
            bad: { splash: 1.0, spell_heavy: 0.2, spell_control: 0.7, spell_light: 0.2 }
        },
        bias: 0.3,
    },
    { 
        id: 113,
        name: 'Mega Knight',
        cost: 7,
        tags: ['secondary_wincon', 'ground_unit','tank', 'single_target', 'splash'],
        vs: {
            good: { swarm: 0.5, mini_tank: 0.7, building_targeter: 0.5, ground_unit: 0.5, wincon: 0.3, tank: 0.1 },
            bad: { tank_counter: 0.8, building: 0.5, air_unit: 0.8, tank: 0.2 }
        },
        bias: 0.4,
    },
    { 
        id: 114,
        name: 'Electro Giant',
        cost: 7,
        tags: ['wincon', 'ground_unit', 'tank', 'single_target', 'building_targeter'],
        vs: {
            good: { swarm: 0.9, mini_tank: 0.1, air_unit: 0.2 },
            bad: { building: 1.0, tank_counter: 0.8, building_targeter: 0.4 }
        },
        bias: 0.4,
    },
    { 
        id: 115,
        name: 'Lava Hound',
        cost: 7,
        tags: ['wincon', 'air_unit', 'tank', 'single_target'],
        vs: {
            good: { ground_unit: 0.1, tank: 0.1},
            bad: { air_counter: 1, building: 0.8, spell_control: 0.8 }
        },
        bias: 0.4,
    },
    { 
        id: 116,
        name: 'Golem',
        cost: 8,
        tags: ['wincon', 'tank', 'ground_unit', 'single_target', 'building_targeter', 'splash'],
        vs: {
            good: { building_targeter: 0.1, spell_light: 0.2 },
            bad: { tank_counter: 1, building: 0.8, air_unit: 0.8, swarm: 0.5, }
        },
        bias: 0.3,
    },
    { 
        id: 117,
        name: 'Three Musketeers',
        cost: 9,
        tags: ['wincon', 'ground_unit', 'air_counter', 'single_target', 'tank_counter', 'ranged'],
        vs: {
            good: { spell_light: 0.2 },
            bad: { spell_heavy: 1, spell_control: 1, swarm: 0.6, }
        },
        bias: 0.3,
    },
    { 
        id: 118,
        name: 'Baby Dragon',
        cost: 4,
        tags: ['air_unit', 'air_counter', 'single_target', 'splash', 'ranged'],
        vs: {
            good: { swarm: 0.8, ground_unit: 0.4, building_targeter: 0.3, wincon: 0.1, tank: 0.1, air_unit: 0.2, spell_light: 0.2 },
            bad: { air_counter: 1, air_unit: 0.5, spell_heavy: 0.6, spell_control: 0.1, }
        },
        bias: 0.4,
    },
    { 
        id: 119,
        name: 'Balloon',
        cost: 5,
        tags: ['air_unit', 'wincon', 'single_target'],
        vs: {
            good: { ground_unit: 0.4 },
            bad: { air_counter: 1, building: 0.8, spell_light: 0.2, spell_control: 0.5, spell_heavy: 0.5, air_unit: 0.9 }
        },
        bias: 0.5
    },
    { 
        id: 120,
        name: 'Tornado',
        cost: 3,
        tags: ['spell', 'spell_control', 'air_counter', 'splash'],
        vs: {
            good: { swarm: 0.9, building_targeter: 0.5, wincon: 0.5, mini_tank: 0.1, air_unit: 0.1 },
            bad: { tank: 0.3 },
        },
        bias: 0.4,
    },
]