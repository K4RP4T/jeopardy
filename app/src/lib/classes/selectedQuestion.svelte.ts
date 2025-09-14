export class SelectedQuestionCreate {
    category: string;
    value: number;
    cId: number;
    qId: number;

    constructor() {
        this.category = $state<string>('');
        this.value = $state<number>(0);
        this.cId = $state<number>(-1);
        this.qId = $state<number>(-1);
    }
}

export class SelectedQuestionGame {
    category: string;
    value: number;
    q: string;
    a: string;
    solved: number;
    qUrl: string;
    aUrl: string;
    qIsVideo: boolean;
    aIsVideo: boolean;
    cId: number;
    qId: number;
    dailyDouble: boolean;

    constructor() {
        this.category = $state<string>('');
        this.value = $state<number>(0);
        this.q = $state<string>('');
        this.a = $state<string>('');
        this.solved = $state<number>(0);
        this.qUrl = $state<string>('');
        this.aUrl = $state<string>('');
        this.qIsVideo = $state<boolean>(false);
        this.aIsVideo = $state<boolean>(false);
        this.cId = $state<number>(-1);
        this.qId = $state<number>(-1);
        this.dailyDouble = $state<boolean>(false);
    }
}