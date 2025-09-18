export interface QuestionData {
    solved: number;
    value: number;
    q: string;
    a: string;
    qUrl: string;
    aUrl: string;
    qIsVideo: boolean;
    aIsVideo: boolean;
}

export class Question {
    solved: number;
    value: number;
    q: string;
    a: string;
    qUrl: string;
    aUrl: string;
    qIsVideo: boolean;
    aIsVideo: boolean;

    constructor(value: number) {
        this.solved = $state<number>(0);
        this.value = $state<number>(value);
        this.q = $state<string>('');
        this.a = $state<string>('');
        this.qUrl = $state<string>('');
        this.aUrl = $state<string>('');
        this.qIsVideo = $state<boolean>(false);
        this.aIsVideo = $state<boolean>(false);
    }
}