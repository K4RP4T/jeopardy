export interface SelectedQuestionData {
    category: string;
    value: number;
    solved: number;
    q: string;
    qUrl: string;
    qMute: boolean;
    qLoop: boolean;
    qIsVideo: boolean;
    a: string;
    aUrl: string;
    aMute: boolean;
    aLoop: boolean;
    aIsVideo: boolean;
    cId: number;
    qId: number;
    dailyDouble: boolean;
}

export class SelectedQuestion {
    category: string;
    value: number;
    solved: number;
    q: string;
    qUrl: string;
    qMute: boolean;
    qLoop: boolean;
    qIsVideo: boolean;
    a: string;
    aUrl: string;
    aMute: boolean;
    aLoop: boolean;
    aIsVideo: boolean;
    cId: number;
    qId: number;
    dailyDouble: boolean;

    constructor() {
        this.category = $state<string>('');
        this.value = $state<number>(0);
        this.solved = $state<number>(0);
        this.q = $state<string>('');
        this.qUrl = $state<string>('');
        this.qMute = $state<boolean>(false);
        this.qLoop = $state<boolean>(false);
        this.qIsVideo = $state<boolean>(false);
        this.a = $state<string>('');
        this.aUrl = $state<string>('');
        this.aMute = $state<boolean>(false);
        this.aLoop = $state<boolean>(false);
        this.aIsVideo = $state<boolean>(false);
        this.cId = $state<number>(-1);
        this.qId = $state<number>(-1);
        this.dailyDouble = $state<boolean>(false);
    }

    reset(): void {
        this.category = '';
        this.value = 0;
        this.solved = 0;
        this.q = '';
        this.qUrl = '';
        this.qMute = false;
        this.qLoop = false;
        this.qIsVideo = false;
        this.a = '';
        this.aUrl = '';
        this.aMute = false;
        this.aLoop = false;
        this.aIsVideo = false;
        this.cId = -1;
        this.qId = -1;
        this.dailyDouble = false;
    }

    set({ category, value, solved, q, qUrl, qMute, qLoop, qIsVideo, a, aUrl, aMute, aLoop,  aIsVideo, cId, qId, dailyDouble }: SelectedQuestionData): void {
        this.category = category;
        this.value = value;
        this.solved = solved;
        this.q = q;
        this.qUrl = qUrl;
        this.qMute = qMute;
        this.qLoop = qLoop;
        this.qIsVideo = qIsVideo;
        this.a = a;
        this.aUrl = aUrl;
        this.aMute = aMute;
        this.aLoop = aLoop;
        this.aIsVideo = aIsVideo;
        this.cId = cId;
        this.qId = qId;
        this.dailyDouble = dailyDouble;
    }

    get(): SelectedQuestionData {
        return {
            category: this.category,
            value: this.value,
            solved: this.solved,
            q: this.q,
            qUrl: this.qUrl,
            qMute: this.qMute,
            qLoop: this.qLoop,
            qIsVideo: this.qIsVideo,
            a: this.a,
            aUrl: this.aUrl,
            aMute: this.aMute,
            aLoop: this.aLoop,
            aIsVideo: this.aIsVideo,
            cId: this.cId,
            qId: this.qId,
            dailyDouble: this.dailyDouble
        };
    }
}