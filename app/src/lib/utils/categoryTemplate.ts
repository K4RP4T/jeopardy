import { type CategoryData } from "$lib/classes/category.svelte";
import questionTemplate from "$lib/utils/questionTemplate";
import questionValues from "./questionValues";

const categoryTemplate: CategoryData = {
    category: '',
    questions: questionValues.map(q => questionTemplate(q.value))
};

export default categoryTemplate;