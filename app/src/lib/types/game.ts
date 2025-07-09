export type Game = {
    name: string;
    columns: {
        category: string;
        questions: { solved: number; value: number; q: string; a: string; qImage: string; aImage: string }[];
    }[];
    winImage: string;
    lossImage: string;
};
