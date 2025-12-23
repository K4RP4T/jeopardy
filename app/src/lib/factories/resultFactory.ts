import { type ResultData } from "$lib/classes/result.svelte";

const resultFactory = (): ResultData => ({
    win: '',
    winUrl: '',
    winOnlySound: false,
    winMute: false,
    winLoop: false,
    winIsVideo: false,
    tie: '',
    tieUrl: '',
    tieOnlySound: false,
    tieMute: false,
    tieLoop: false,
    tieIsVideo: false,
    loss: '',
    lossUrl: '',
    lossOnlySound: false,
    lossMute: false,
    lossLoop: false,
    lossIsVideo: false
});

export default resultFactory;