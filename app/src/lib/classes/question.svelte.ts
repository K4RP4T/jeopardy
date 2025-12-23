export interface QuestionData {
    solved: number;
    value: number;
    q: string;
    qUrl: string;
    qOnlySound: boolean;
    qMute: boolean;
    qLoop: boolean;
    qIsVideo: boolean;
    a: string;
    aUrl: string;
    aOnlySound: boolean;
    aMute: boolean;
    aLoop: boolean;
    aIsVideo: boolean;
}

export class Question {
    solved: number;
    value: number;
    q: string;
    qUrl: string;
    qOnlySound: boolean;
    qMute: boolean;
    qLoop: boolean;
    qIsVideo: boolean;
    a: string;
    aUrl: string;
    aOnlySound: boolean;
    aMute: boolean;
    aLoop: boolean;
    aIsVideo: boolean;

    constructor(value: number) {
        this.solved = $state<number>(0);
        this.value = $state<number>(value);
        this.q = $state<string>('');
        this.qUrl = $state<string>('');
        this.qOnlySound = $state<boolean>(false);
        this.qMute = $state<boolean>(false);
        this.qLoop = $state<boolean>(false);
        this.qIsVideo = $state<boolean>(false);
        this.a = $state<string>('');
        this.aUrl = $state<string>('');
        this.aOnlySound = $state<boolean>(false);
        this.aMute = $state<boolean>(false);
        this.aLoop = $state<boolean>(false);
        this.aIsVideo = $state<boolean>(false);
    }
}