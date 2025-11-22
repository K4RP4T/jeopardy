import { type Category, type CategoryData } from './category.svelte';
import { Result } from './result.svelte';
import { Settings } from './settings.svelte';
import categoryTemplate from '$lib/templates/categoryTemplate';
import questionTemplate from '$lib/templates/questionTemplate';
import questionValues from '$lib/templates/questionValues';
import resultTemplate from '$lib/templates/resultTemplate';
import settingsTemplate from '$lib/templates/settingsTemplate';

export const MIN_CATEGORIES = 0;
export const MAX_CATEGORIES = 8;

export interface GameData {
	name: string;
	categories: Category[];
	result: Result;
	settings: Settings;
}

export class Game {
	name: string;
	categories: Category[];
	result: Result;
	settings: Settings;

	constructor() {
		this.name = $state<string>('');
		this.categories = $state<Category[]>([]);
		this.result = $state<Result>(resultTemplate);
		this.settings = $state<Settings>(settingsTemplate);
	}

	reset(): void {
		this.name = '';
		this.categories = [];
		this.result = resultTemplate;
		this.settings = settingsTemplate;
	}

	set({ name, categories, result, settings }: GameData): void {
		this.name = name;
		this.categories = categories;
		this.result = result;
		this.settings = settings;
	}

	get(): GameData {
		return {
			name: this.name,
			categories: this.categories,
			result: this.result,
			settings: this.settings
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
		this.categories[cIndex].questions[qIndex].qMute = false;
		this.categories[cIndex].questions[qIndex].qLoop = false;
		this.categories[cIndex].questions[qIndex].qIsVideo = false;
		this.categories[cIndex].questions[qIndex].a = '';
		this.categories[cIndex].questions[qIndex].aUrl = '';
		this.categories[cIndex].questions[qIndex].aMute = false;
		this.categories[cIndex].questions[qIndex].aLoop = false;
		this.categories[cIndex].questions[qIndex].aIsVideo = false;
	}
}