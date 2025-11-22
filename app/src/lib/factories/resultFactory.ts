import { type ResultData } from "$lib/classes/result.svelte";

const resultFactory = (): ResultData => ({
    win: '',
    winUrl: '',
    winMute: false,
    winLoop: false,
    winIsVideo: false,
    tie: '',
    tieUrl: '',
    tieMute: false,
    tieLoop: false,
    tieIsVideo: false,
    loss: '',
    lossUrl: '',
    lossMute: false,
    lossLoop: false,
    lossIsVideo: false
});

export default resultFactory;