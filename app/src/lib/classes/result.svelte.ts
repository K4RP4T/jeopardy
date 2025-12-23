export interface ResultData {
    win: string;
    winUrl: string;
    winOnlySound: boolean;
    winMute: boolean;
    winLoop: boolean;
    winIsVideo: boolean;
    tie: string;
    tieUrl: string;
    tieOnlySound: boolean;
    tieMute: boolean;
    tieLoop: boolean;
    tieIsVideo: boolean;
    loss: string;
    lossUrl: string;
    lossOnlySound: boolean;
    lossMute: boolean;
    lossLoop: boolean;
    lossIsVideo: boolean;
}

export class Result {
    win: string;
    winUrl: string;
    winOnlySound: boolean;
    winMute: boolean;
    winLoop: boolean;
    winIsVideo: boolean;
    tie: string;
    tieUrl: string;
    tieOnlySound: boolean;
    tieMute: boolean;
    tieLoop: boolean;
    tieIsVideo: boolean;
    loss: string;
    lossUrl: string;
    lossOnlySound: boolean;
    lossMute: boolean;
    lossLoop: boolean;
    lossIsVideo: boolean;

    constructor() {
        this.win = $state<string>('');
        this.winUrl = $state<string>('');
        this.winOnlySound = $state<boolean>(false);
        this.winMute = $state<boolean>(false);
        this.winLoop = $state<boolean>(false);
        this.winIsVideo = $state<boolean>(false);
        this.tie = $state<string>('');
        this.tieUrl = $state<string>('');
        this.tieOnlySound = $state<boolean>(false);
        this.tieMute = $state<boolean>(false);
        this.tieLoop = $state<boolean>(false);
        this.tieIsVideo = $state<boolean>(false);
        this.loss = $state<string>('');
        this.lossUrl = $state<string>('');
        this.lossOnlySound = $state<boolean>(false);
        this.lossMute = $state<boolean>(false);
        this.lossLoop = $state<boolean>(false);
        this.lossIsVideo = $state<boolean>(false);
    }
}