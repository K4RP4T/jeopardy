export type Game = {
    name: string;
    columns: {
        category: string;
        questions: { value: number; q: string; a: string; qImage: string; aImage: string }[];
    }[];
};
