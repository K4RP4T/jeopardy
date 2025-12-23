import { type QuestionData } from "$lib/classes/question.svelte";

const questionFactory = (value: number): QuestionData => ({
    solved: 0,
    value,
    q: '',
    qUrl: '',
    qOnlySound: false,
    qMute: false,
    qLoop: false,
    qIsVideo: false,
    a: '',
    aUrl: '',
    aOnlySound: false,
    aMute: false,
    aLoop: false,
    aIsVideo: false
});

export default questionFactory;