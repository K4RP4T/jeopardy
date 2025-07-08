export type Game = {
    name: string;
    columns: {
        category: string;
        questions: { value: number; text: string; answer: string; image: string }[];
    }[];
};
