export interface DailyDoubleData {
    cId: number;
    qId: number;
}

export class DailyDouble {
    cId: number;
    qId: number;

    constructor() {
        this.cId = $state<number>(-1);
        this.qId = $state<number>(-1);
    }

    reset(): void {
        this.cId = -1;
        this.qId = -1;
    }

    set({ cId, qId }: DailyDoubleData): void {
        this.cId = cId;
        this.qId = qId;
    }
    
    get(): DailyDoubleData {
        return {
            cId: this.cId,
            qId: this.qId
        };
    }

}