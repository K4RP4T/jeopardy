import { type Category, type CategoryData } from './category.svelte';
import { Result } from './result.svelte';
import { Settings } from './settings.svelte';
import categoryFactory from '$lib/factories/categoryFactory';
import questionFactory from '$lib/factories/questionFactory';
import resultFactory from '$lib/factories/resultFactory';
import settingsFactory from '$lib/factories/settingsFactory';
import questionValues from '$lib/utils/questionValues';
import { MIN_CATEGORIES, MAX_CATEGORIES } from '$lib/utils/constants';

export interface GameData {
	categories: Category[];
	result: Result;
	settings: Settings;
}

export class Game {
	categories: Category[];
	result: Result;
	settings: Settings;

	constructor() {
		this.categories = $state<Category[]>([]);
		this.result = $state<Result>(resultFactory());
		this.settings = $state<Settings>(settingsFactory());
	}

	reset(): void {
		this.categories = [];
		this.result = resultFactory();
		this.settings = settingsFactory();
	}

	set({ categories, result, settings }: GameData): void {
		this.categories = categories;
		this.result = result;
		this.settings = settings;
	}

	get(): GameData {
		return {
			categories: this.categories,
			result: this.result,
			settings: this.settings
		}
	}

	addCategory(): boolean {
		if (this.categories.length >= MAX_CATEGORIES) return false;

		this.categories.push(categoryFactory());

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
		this.categories[index].questions = questionValues.map(q => questionFactory(q.value));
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

	moveQuestion(cIndex: number, qIndex: number, shift: number): void {
		const questionsLength = this.categories[cIndex].questions.length;

		const target: number = ((qIndex + shift % questionsLength) + questionsLength) % questionsLength;

		const temp = this.categories[cIndex].questions[target];
		this.categories[cIndex].questions[target] = this.categories[cIndex].questions[qIndex];
		this.categories[cIndex].questions[qIndex] = temp;

		const tempValue = this.categories[cIndex].questions[target].value;
		this.categories[cIndex].questions[target].value = this.categories[cIndex].questions[qIndex].value;
		this.categories[cIndex].questions[qIndex].value = tempValue;
	}

	resetQuestion(cIndex: number, qIndex: number): void {
		this.categories[cIndex].questions[qIndex].solved = 0;
		this.categories[cIndex].questions[qIndex].q = '';
		this.categories[cIndex].questions[qIndex].qUrl = '';
		this.categories[cIndex].questions[qIndex].qIsVideo = false;
		this.categories[cIndex].questions[qIndex].qOnlySound = false;
		this.categories[cIndex].questions[qIndex].qMute = false;
		this.categories[cIndex].questions[qIndex].qLoop = false;
		this.categories[cIndex].questions[qIndex].qStart = 0;
		this.categories[cIndex].questions[qIndex].qEnd = 0;
		this.categories[cIndex].questions[qIndex].a = '';
		this.categories[cIndex].questions[qIndex].aUrl = '';
		this.categories[cIndex].questions[qIndex].aIsVideo = false;
		this.categories[cIndex].questions[qIndex].aOnlySound = false;
		this.categories[cIndex].questions[qIndex].aMute = false;
		this.categories[cIndex].questions[qIndex].aLoop = false;
		this.categories[cIndex].questions[qIndex].aStart = 0;
		this.categories[cIndex].questions[qIndex].aEnd = 0;
		this.categories[cIndex].questions[qIndex].enableTimer = false;
		this.categories[cIndex].questions[qIndex].timerDuration = 0;
	}
}