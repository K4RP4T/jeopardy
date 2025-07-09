export type Game = {
    name: string;
    columns: {
        category: string;
        questions: { solved: number; value: number; q: string; a: string; qUrl: string; aUrl: string; qIsVideo: boolean; aIsVideo: boolean }[];
    }[];
    winUrl: string;
    lossUrl: string;
    winIsVideo: boolean;
    lossIsVideo: boolean;
};
