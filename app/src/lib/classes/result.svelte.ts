export interface ResultData {
    win: string;
    winUrl: string;
    winIsVideo: boolean;
    winOnlySound: boolean;
    winMute: boolean;
    winLoop: boolean;
    winStart: number;
    winEnd: number;
    tie: string;
    tieUrl: string;
    tieIsVideo: boolean;
    tieOnlySound: boolean;
    tieMute: boolean;
    tieLoop: boolean;
    tieStart: number;
    tieEnd: number;
    loss: string;
    lossUrl: string;
    lossIsVideo: boolean;
    lossOnlySound: boolean;
    lossMute: boolean;
    lossLoop: boolean;
    lossStart: number;
    lossEnd: number;
}

export class Result {
    win: string;
    winUrl: string;
    winIsVideo: boolean;
    winOnlySound: boolean;
    winMute: boolean;
    winLoop: boolean;
    winStart: number;
    winEnd: number;
    tie: string;
    tieUrl: string;
    tieIsVideo: boolean;
    tieOnlySound: boolean;
    tieMute: boolean;
    tieLoop: boolean;
    tieStart: number;
    tieEnd: number;
    loss: string;
    lossUrl: string;
    lossIsVideo: boolean;
    lossOnlySound: boolean;
    lossMute: boolean;
    lossLoop: boolean;
    lossStart: number;
    lossEnd: number;

    constructor() {
        this.win = $state<string>('');
        this.winUrl = $state<string>('');
        this.winIsVideo = $state<boolean>(false);
        this.winOnlySound = $state<boolean>(false);
        this.winMute = $state<boolean>(false);
        this.winLoop = $state<boolean>(false);
        this.winStart = $state<number>(0);
        this.winEnd = $state<number>(0);
        this.tie = $state<string>('');
        this.tieUrl = $state<string>('');
        this.tieIsVideo = $state<boolean>(false);
        this.tieOnlySound = $state<boolean>(false);
        this.tieMute = $state<boolean>(false);
        this.tieLoop = $state<boolean>(false);
        this.tieStart = $state<number>(0);
        this.tieEnd = $state<number>(0);
        this.loss = $state<string>('');
        this.lossUrl = $state<string>('');
        this.lossIsVideo = $state<boolean>(false);
        this.lossOnlySound = $state<boolean>(false);
        this.lossMute = $state<boolean>(false);
        this.lossLoop = $state<boolean>(false);
        this.lossStart = $state<number>(0);
        this.lossEnd = $state<number>(0);
    }
}