export interface SelectedQuestionData {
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
}

export class SelectedQuestion {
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

    reset(): void {
        this.category = '';
        this.value = 0;
        this.q = '';
        this.a = '';
        this.solved = 0;
        this.qUrl = '';
        this.aUrl = '';
        this.qIsVideo = false;
        this.aIsVideo = false;
        this.cId = -1;
        this.qId = -1;
        this.dailyDouble = false;
    }

    set({ category, value, q, a, solved, qUrl, aUrl, qIsVideo, aIsVideo, cId, qId, dailyDouble }: SelectedQuestionData): void {
        this.category = category;
        this.value = value;
        this.q = q;
        this.a = a;
        this.solved = solved;
        this.qUrl = qUrl;
        this.aUrl = aUrl;
        this.qIsVideo = qIsVideo;
        this.aIsVideo = aIsVideo;
        this.cId = cId;
        this.qId = qId;
        this.dailyDouble = dailyDouble;
    }

    get(): SelectedQuestionData {
        return {
            category: this.category,
            value: this.value,
            q: this.q,
            a: this.a,
            solved: this.solved,
            qUrl: this.qUrl,
            aUrl: this.aUrl,
            qIsVideo: this.qIsVideo,
            aIsVideo: this.aIsVideo,
            cId: this.cId,
            qId: this.qId,
            dailyDouble: this.dailyDouble
        };
    }
}