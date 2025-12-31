export interface SelectedQuestionData {
    category: string;
    value: number;
    solved: number;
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
    cId: number;
    qId: number;
    double: boolean;
    enableTimer: boolean;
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
    cId: number;
    qId: number;
    double: boolean;
    enableTimer: boolean;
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
        this.cId = $state<number>(-1);
        this.qId = $state<number>(-1);
        this.double = $state<boolean>(false);
        this.enableTimer = $state<boolean>(false);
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
        this.qIsVideo = false;
        this.qOnlySound = false;
        this.qMute = false;
        this.qLoop = false;
        this.qStart = 0;
        this.qEnd = 0;
        this.a = '';
        this.aUrl = '';
        this.aIsVideo = false;
        this.aOnlySound = false;
        this.aMute = false;
        this.aLoop = false;
        this.aStart = 0;
        this.aEnd = 0;
        this.cId = -1;
        this.qId = -1;
        this.double = false;
        this.enableTimer = false;
        this.timerDuration = 0;
        this.timerElapsed = 0;
        this.timerRunning = false;
        this.isFinal = false;
    }

    set({ category, value, solved, q, qUrl, qIsVideo, qOnlySound, qMute, qLoop, qStart, qEnd, a, aUrl, aIsVideo, aOnlySound, aMute, aLoop, aStart, aEnd, cId, qId, double, enableTimer, timerDuration, timerElapsed, timerRunning, isFinal }: SelectedQuestionData): void {
        this.category = category;
        this.value = value;
        this.solved = solved;
        this.q = q;
        this.qUrl = qUrl;
        this.qIsVideo = qIsVideo;
        this.qOnlySound = qOnlySound;
        this.qMute = qMute;
        this.qLoop = qLoop;
        this.qStart = qStart;
        this.qEnd = qEnd;
        this.a = a;
        this.aUrl = aUrl;
        this.aIsVideo = aIsVideo;
        this.aOnlySound = aOnlySound;
        this.aMute = aMute;
        this.aLoop = aLoop;
        this.aStart = aStart;
        this.aEnd = aEnd;
        this.cId = cId;
        this.qId = qId;
        this.double = double;
        this.enableTimer = enableTimer;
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
            qIsVideo: this.qIsVideo,
            qOnlySound: this.qOnlySound,
            qMute: this.qMute,
            qLoop: this.qLoop,
            qStart: this.qStart,
            qEnd: this.qEnd,
            a: this.a,
            aUrl: this.aUrl,
            aIsVideo: this.aIsVideo,
            aOnlySound: this.aOnlySound,
            aMute: this.aMute,
            aLoop: this.aLoop,
            aStart: this.aStart,
            aEnd: this.aEnd,
            cId: this.cId,
            qId: this.qId,
            double: this.double,
            enableTimer: this.enableTimer,
            timerDuration: this.timerDuration,
            timerElapsed: this.timerElapsed,
            timerRunning: this.timerRunning,
            isFinal: this.isFinal
        };
    }
}