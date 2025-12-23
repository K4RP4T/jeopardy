export interface SelectedQuestionData {
    category: string;
    value: number;
    solved: number;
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
    cId: number;
    qId: number;
    double: boolean;
    timerDuration: number;
    timerElapsed: number;
    timerRunning: boolean;
    isFinal: boolean;
}

export class SelectedQuestion {
    category: string;
    value: number;
    solved: number;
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
    cId: number;
    qId: number;
    double: boolean;
    timerDuration: number;
    timerElapsed: number;
    timerRunning: boolean;
    isFinal: boolean;

    constructor() {
        this.category = $state<string>('');
        this.value = $state<number>(0);
        this.solved = $state<number>(0);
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
        this.cId = $state<number>(-1);
        this.qId = $state<number>(-1);
        this.double = $state<boolean>(false);
        this.timerDuration = $state<number>(0);
        this.timerElapsed = $state<number>(0);
        this.timerRunning = $state<boolean>(false);
        this.isFinal = $state<boolean>(false);
    }

    reset(): void {
        this.category = '';
        this.value = 0;
        this.solved = 0;
        this.q = '';
        this.qUrl = '';
        this.qOnlySound = false;
        this.qMute = false;
        this.qLoop = false;
        this.qIsVideo = false;
        this.a = '';
        this.aUrl = '';
        this.aOnlySound = false;
        this.aMute = false;
        this.aLoop = false;
        this.aIsVideo = false;
        this.cId = -1;
        this.qId = -1;
        this.double = false;
        this.timerDuration = 0;
        this.timerElapsed = 0;
        this.timerRunning = false;
        this.isFinal = false;
    }

    set({ category, value, solved, q, qUrl, qOnlySound, qMute, qLoop, qIsVideo, a, aUrl, aOnlySound, aMute, aLoop, aIsVideo, cId, qId, double, timerDuration, timerElapsed, timerRunning, isFinal }: SelectedQuestionData): void {
        this.category = category;
        this.value = value;
        this.solved = solved;
        this.q = q;
        this.qUrl = qUrl;
        this.qOnlySound = qOnlySound;
        this.qMute = qMute;
        this.qLoop = qLoop;
        this.qIsVideo = qIsVideo;
        this.a = a;
        this.aUrl = aUrl;
        this.aOnlySound = aOnlySound;
        this.aMute = aMute;
        this.aLoop = aLoop;
        this.aIsVideo = aIsVideo;
        this.cId = cId;
        this.qId = qId;
        this.double = double;
        this.timerDuration = timerDuration;
        this.timerElapsed = timerElapsed;
        this.timerRunning = timerRunning;
        this.isFinal = isFinal;
    }

    get(): SelectedQuestionData {
        return {
            category: this.category,
            value: this.value,
            solved: this.solved,
            q: this.q,
            qUrl: this.qUrl,
            qOnlySound: this.qOnlySound,
            qMute: this.qMute,
            qLoop: this.qLoop,
            qIsVideo: this.qIsVideo,
            a: this.a,
            aUrl: this.aUrl,
            aOnlySound: this.aOnlySound,
            aMute: this.aMute,
            aLoop: this.aLoop,
            aIsVideo: this.aIsVideo,
            cId: this.cId,
            qId: this.qId,
            double: this.double,
            timerDuration: this.timerDuration,
            timerElapsed: this.timerElapsed,
            timerRunning: this.timerRunning,
            isFinal: this.isFinal
        };
    }
}