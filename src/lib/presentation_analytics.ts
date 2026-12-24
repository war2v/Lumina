import { getAccount } from "./queries/client/getAccount";
import { v4 as uuidv4 } from 'uuid';

export const getUnifiedIdentity = async () => {
    if (typeof window === 'undefined') return null;

    const user = await getAccount()

    if (user) {
        return {
            id: user.id,
            username: user.username,
            isAnon: false,
        }
    }
    

    let anonId = localStorage.getItem('anon_presentation_id');

    if (!anonId) {
        anonId = uuidv4();
        localStorage.setItem('anon_presentation_id', anonId);
    }

    return {
        id: anonId,
        username: `Guest-${anonId.slice(0, 4)}`,
        isAnon: true,
    }
}