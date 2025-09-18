import { type CategoryData } from "$lib/classes/category.svelte";
import questionTemplate from "$lib/utils/questionTemplate";

const categoryTemplate: CategoryData = {
    category: '',
    questions: Array.from([200, 400, 600, 800, 1000]).map(value => questionTemplate(value))
};

export default categoryTemplate;