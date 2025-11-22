import { type DoubleData } from '$lib/classes/double.svelte';

const doubleFactory = (enabled: boolean, count: number, categories: number): DoubleData => {
    const doubles = [];

    if (enabled) {
        const combinations = [];

        for (let cId = 0; cId < categories; cId++) {
            for (let qId = 0; qId < 5; qId++) {
                combinations.push({ cId, qId });
            }
        }

        while (doubles.length < count && combinations.length > 0) {
            const index = Math.floor(Math.random() * combinations.length);
            doubles.push(combinations.splice(index, 1)[0]);
        }
    }

    return { doubles };
};

export default doubleFactory;