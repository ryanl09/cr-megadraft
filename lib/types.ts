export type Card = {
    id: number;
    name: string;
    cost: number;

    tags: CardTag[];
}

export type CardTag = 
| 'wincon' | 'secondary_wincon'
| 'tank' | 'mini_tank' | 'ranged'
| 'building'
| 'splash' | 'cycle' | 'swarm'
| 'spell_light' | 'spell_heavy' | 'spell_control' | 'reset'
| 'building_targeter' | 'siege'
| 'single_target' | 'air_counter' | 'tank_counter'
| 'ground_unit' | 'air_unit' | 'spell'