import { type QuestionData } from "$lib/classes/question.svelte";

const questionFactory = (value: number): QuestionData => ({
    solved: 0,
    value,
    q: '',
    qUrl: '',
    qIsVideo: false,
    qOnlySound: false,
    qMute: false,
    qLoop: false,
    qStart: 0,
    qEnd: 0,
    a: '',
    aUrl: '',
    aIsVideo: false,
    aOnlySound: false,
    aMute: false,
    aLoop: false,
    aStart: 0,
    aEnd: 0,
    enableTimer: false,
    timerDuration: 60
});

export default questionFactory;