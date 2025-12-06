import { ichingData, type IchingItem } from '../data/iching';
import { godsData, type GodItem } from '../data/gods';

export type DivinationResult =
    | { type: 'GOD', god: GodItem, roll: number }
    | { type: 'ICHING', iching: IchingItem, roll: number }
    | { type: 'OVERRIDE', iching: IchingItem, god: GodItem, roll: number };

export function divinate(): DivinationResult {
    // 1. Primary Roll (1-81)
    const primaryRoll = Math.floor(Math.random() * 81) + 1;

    if (primaryRoll > 64) {
        // God's Exclusive Stage (65-81)
        const godIndex = primaryRoll - 65;
        // Safety check just in case
        const god = godsData[godIndex] || godsData[0];
        return { type: 'GOD', god, roll: primaryRoll };
    } else {
        // I Ching (1-64)
        const ichingIndex = primaryRoll - 1;
        const iching = ichingData[ichingIndex] || ichingData[0];

        // Override Check
        const overrideRoll = Math.floor(Math.random() * 64) + 1;

        if (overrideRoll <= 17) {
            // Override Event (God intervenes)
            const godIndex = Math.floor(Math.random() * 17);
            const god = godsData[godIndex];
            return { type: 'OVERRIDE', iching, god, roll: primaryRoll };
        } else {
            // Normal I Ching
            return { type: 'ICHING', iching, roll: primaryRoll };
        }
    }
}
