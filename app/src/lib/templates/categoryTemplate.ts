import { type CategoryData } from "$lib/classes/category.svelte";
import questionTemplate from "$lib/templates/questionTemplate";
import questionValues from "./questionValues";

const categoryTemplate: CategoryData = {
    title: '',
    questions: questionValues.map(q => questionTemplate(q.value))
};

export default categoryTemplate;