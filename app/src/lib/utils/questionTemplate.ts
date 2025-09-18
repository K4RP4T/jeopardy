import { type QuestionData } from "$lib/classes/question.svelte";

const questionTemplate = (value: number): QuestionData => ({
    solved: 0,
    value,
    q: '',
    a: '',
    qUrl: '',
    aUrl: '',
    qIsVideo: false,
    aIsVideo: false
});

export default questionTemplate;