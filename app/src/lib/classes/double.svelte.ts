import doubleFactory from "$lib/factories/doubleFactory";

export interface DoubleData {
    doubles: {
        cId: number;
        qId: number;
    }[];
}

export class Double {
    doubles: {
        cId: number;
        qId: number;
    }[];

    constructor(enabled: boolean, count: number, categories: number) {
        this.doubles = doubleFactory(enabled, count, categories).doubles;
    }

    reset(enabled: boolean, count: number, categories: number): void {
        this.doubles = doubleFactory(enabled, count, categories).doubles;
    }

    set(data: DoubleData): void {
        this.doubles = data.doubles;
    }

    get(): DoubleData {
        return {
            doubles: this.doubles
        };
    }
}