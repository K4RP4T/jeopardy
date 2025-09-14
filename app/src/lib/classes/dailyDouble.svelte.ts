export class DailyDouble {
    cId: number;
    qId: number;

    constructor() {
        this.cId = $state<number>(-1);
        this.qId = $state<number>(-1);
    }
}