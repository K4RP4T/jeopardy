import { type CategoryData } from "$lib/classes/category.svelte";
import questionFactory from "$lib/factories/questionFactory";
import questionValues from "$lib/utils/questionValues";

const categoryFactory = (): CategoryData => ({
    title: '',
    questions: questionValues.map(q => questionFactory(q.value))
});

export default categoryFactory;