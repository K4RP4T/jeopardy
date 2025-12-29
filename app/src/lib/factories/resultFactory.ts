import { type ResultData } from "$lib/classes/result.svelte";

const resultFactory = (): ResultData => ({
    win: '',
    winUrl: '',
    winIsVideo: false,
    winOnlySound: false,
    winMute: false,
    winLoop: false,
    winStart: 0,
    winEnd: 0,
    tie: '',
    tieUrl: '',
    tieIsVideo: false,
    tieOnlySound: false,
    tieMute: false,
    tieLoop: false,
    tieStart: 0,
    tieEnd: 0,
    loss: '',
    lossUrl: '',
    lossIsVideo: false,
    lossOnlySound: false,
    lossMute: false,
    lossLoop: false,
    lossStart: 0,
    lossEnd: 0,
});

export default resultFactory;