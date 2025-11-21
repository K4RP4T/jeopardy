import { type QuestionData } from "$lib/classes/question.svelte";

const questionTemplate = (value: number): QuestionData => ({
    solved: 0,
    value,
    q: '',
    qUrl: '',
    qMute: false,
    qLoop: false,
    qIsVideo: false,
    a: '',
    aUrl: '',
    aMute: false,
    aLoop: false,
    aIsVideo: false
});

export default questionTemplate;