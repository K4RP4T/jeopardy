export interface QuestionData {
    solved: number;
    value: number;
    q: string;
    qUrl: string;
    qIsVideo: boolean;
    qOnlySound: boolean;
    qMute: boolean;
    qLoop: boolean;
    qStart: number;
    qEnd: number;
    a: string;
    aUrl: string;
    aIsVideo: boolean;
    aOnlySound: boolean;
    aMute: boolean;
    aLoop: boolean;
    aStart: number;
    aEnd: number;
    enableTimer: boolean;
    timerDuration: number;
}

export class Question {
    solved: number;
    value: number;
    q: string;
    qUrl: string;
    qIsVideo: boolean;
    qOnlySound: boolean;
    qMute: boolean;
    qLoop: boolean;
    qStart: number;
    qEnd: number;
    a: string;
    aUrl: string;
    aIsVideo: boolean;
    aOnlySound: boolean;
    aMute: boolean;
    aLoop: boolean;
    aStart: number;
    aEnd: number;
    enableTimer: boolean;
    timerDuration: number;

    constructor(value: number) {
        this.solved = $state<number>(0);
        this.value = $state<number>(value);
        this.q = $state<string>('');
        this.qUrl = $state<string>('');
        this.qIsVideo = $state<boolean>(false);
        this.qOnlySound = $state<boolean>(false);
        this.qMute = $state<boolean>(false);
        this.qLoop = $state<boolean>(false);
        this.qStart = $state<number>(0);
        this.qEnd = $state<number>(0);
        this.a = $state<string>('');
        this.aUrl = $state<string>('');
        this.aIsVideo = $state<boolean>(false);
        this.aOnlySound = $state<boolean>(false);
        this.aMute = $state<boolean>(false);
        this.aLoop = $state<boolean>(false);
        this.aStart = $state<number>(0);
        this.aEnd = $state<number>(0);
        this.enableTimer = $state<boolean>(false);
        this.timerDuration = $state<number>(0);
    }
}