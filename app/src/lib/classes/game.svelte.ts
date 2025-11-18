import { type Category, type CategoryData } from './category.svelte';
import categoryTemplate from '$lib/utils/categoryTemplate';
import questionTemplate from '$lib/utils/questionTemplate';
import questionValues from '$lib/utils/questionValues';

export const MIN_CATEGORIES = 0;
export const MAX_CATEGORIES = 8;

export interface GameData {
	name: string;
	categories: Category[];
	win: string;
	tie: string;
	loss: string;
	winUrl: string;
	tieUrl: string;
	lossUrl: string;
	winIsVideo: boolean;
	tieIsVideo: boolean;
	lossIsVideo: boolean;
}

export class Game {
	name: string;
	categories: Category[];
	win: string;
	tie: string;
	loss: string;
	winUrl: string;
	tieUrl: string;
	lossUrl: string;
	winIsVideo: boolean;
	tieIsVideo: boolean;
	lossIsVideo: boolean;

	constructor() {
		this.name = $state<string>('');
		this.categories = $state<Category[]>([]);
		this.win = $state<string>('');
		this.tie = $state<string>('');
		this.loss = $state<string>('');
		this.winUrl = $state<string>('');
		this.tieUrl = $state<string>('');
		this.lossUrl = $state<string>('');
		this.winIsVideo = $state<boolean>(false);
		this.tieIsVideo = $state<boolean>(false);
		this.lossIsVideo = $state<boolean>(false);
	}

	reset(): void {
		this.name = '';
		this.categories = [];
		this.win = '';
		this.tie = '';
		this.loss = '';
		this.winUrl = '';
		this.tieUrl = '';
		this.lossUrl = '';
		this.winIsVideo = false;
		this.tieIsVideo = false;
		this.lossIsVideo = false;
	}

	set({ name, categories, win, tie, loss, winUrl, tieUrl, lossUrl, winIsVideo, tieIsVideo, lossIsVideo }: GameData): void {
		this.name = name;
		this.categories = categories;
		this.win = win;
		this.tie = tie;
		this.loss = loss;
		this.winUrl = winUrl;
		this.tieUrl = tieUrl;
		this.lossUrl = lossUrl;
		this.winIsVideo = winIsVideo;
		this.tieIsVideo = tieIsVideo;
		this.lossIsVideo = lossIsVideo;
	}

	get(): GameData {
		return {
			name: this.name,
			categories: this.categories,
			win: this.win,
			tie: this.tie,
			loss: this.loss,
			winUrl: this.winUrl,
			tieUrl: this.tieUrl,
			lossUrl: this.lossUrl,
			winIsVideo: this.winIsVideo,
			tieIsVideo: this.tieIsVideo,
			lossIsVideo: this.lossIsVideo
		}
	}

	addCategory(): boolean {
		if (this.categories.length >= MAX_CATEGORIES) return false;

		this.categories.push(categoryTemplate);

		return true;
	}

	moveCategory(index: number, shift: number): { success: boolean, newIndex: number } {
		const categoriesLength = this.categories.length;
		if (categoriesLength <= MIN_CATEGORIES) return { success: false, newIndex: -1 };

		const target: number = ((index + shift % categoriesLength) + categoriesLength) % categoriesLength;

		const temp = this.categories[target];
		this.categories[target] = this.categories[index];
		this.categories[index] = temp;

		return { success: true, newIndex: target };
	}

	deleteCategory(index: number): boolean {
		if (this.categories.length <= MIN_CATEGORIES) return false;

		this.categories = this.categories.filter((_, i) => i !== index);

		return true;
	}

	resetCategory(index: number): void {
		this.categories[index].title = '';
		this.categories[index].questions = questionValues.map(q => questionTemplate(q.value));
	}

	setCategory(index: number, { title, questions }: CategoryData): void {
		this.categories[index].title = title;
		this.categories[index].questions = questions;
	}

	getCategory(index: number): CategoryData {
		return {
			title: this.categories[index].title,
			questions: this.categories[index].questions
		};
	}

	moveQuestion(categoryIndex: number, questionIndex: number, shift: number): void {
		const questionsLength = this.categories[categoryIndex].questions.length;

		const target: number = ((questionIndex + shift % questionsLength) + questionsLength) % questionsLength;

		const temp = this.categories[categoryIndex].questions[target];
		this.categories[categoryIndex].questions[target] = this.categories[categoryIndex].questions[questionIndex];
		this.categories[categoryIndex].questions[questionIndex] = temp;

		const tempValue = this.categories[categoryIndex].questions[target].value;
		this.categories[categoryIndex].questions[target].value = this.categories[categoryIndex].questions[questionIndex].value;
		this.categories[categoryIndex].questions[questionIndex].value = tempValue;
	}

	resetQuestion(categoryIndex: number, questionIndex: number): void {
		this.categories[categoryIndex].questions[questionIndex].solved = 0;
		this.categories[categoryIndex].questions[questionIndex].q = '';
		this.categories[categoryIndex].questions[questionIndex].a = '';
		this.categories[categoryIndex].questions[questionIndex].qUrl = '';
		this.categories[categoryIndex].questions[questionIndex].aUrl = '';
		this.categories[categoryIndex].questions[questionIndex].qIsVideo = false;
		this.categories[categoryIndex].questions[questionIndex].aIsVideo = false;
	}
}