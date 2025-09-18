import { type Category, type CategoryData } from './category.svelte';
import categoryTemplate from '$lib/utils/categoryTemplate';
import questionTemplate from '$lib/utils/questionTemplate';
import questionValues from '$lib/utils/questionValues';

export const MIN_COLUMNS = 1;
export const MAX_COLUMNS = 8;

export interface GameData {
	name: string;
	columns: Category[];
	winUrl: string;
	tieUrl: string;
	lossUrl: string;
	winIsVideo: boolean;
	tieIsVideo: boolean;
	lossIsVideo: boolean;
}

export class Game {
	name: string;
	columns: Category[];
	winUrl: string;
	tieUrl: string;
	lossUrl: string;
	winIsVideo: boolean;
	tieIsVideo: boolean;
	lossIsVideo: boolean;

	constructor() {
		this.name = $state<string>('');
		this.columns = $state<Category[]>([categoryTemplate]);
		this.winUrl = $state<string>('');
		this.tieUrl = $state<string>('');
		this.lossUrl = $state<string>('');
		this.winIsVideo = $state<boolean>(false);
		this.tieIsVideo = $state<boolean>(false);
		this.lossIsVideo = $state<boolean>(false);
	}

	reset(): void {
		this.name = '';
		this.columns = [categoryTemplate];
		this.winUrl = '';
		this.tieUrl = '';
		this.lossUrl = '';
		this.winIsVideo = false;
		this.tieIsVideo = false;
		this.lossIsVideo = false;
	}

	set({ name, columns, winUrl, tieUrl, lossUrl, winIsVideo, tieIsVideo, lossIsVideo }: GameData): void {
		this.name = name;
		this.columns = columns;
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
			columns: this.columns,
			winUrl: this.winUrl,
			tieUrl: this.tieUrl,
			lossUrl: this.lossUrl,
			winIsVideo: this.winIsVideo,
			tieIsVideo: this.tieIsVideo,
			lossIsVideo: this.lossIsVideo
		}
	}

	addColumn(): boolean {
		if (this.columns.length >= MAX_COLUMNS) return false;

		this.columns.push(categoryTemplate);

		return true;
	}

	moveColumn(index: number, shift: number): boolean {
		const columnsLength = this.columns.length;
		if (columnsLength <= MIN_COLUMNS) return false;

		const target: number = ((index + shift % columnsLength) + columnsLength) % columnsLength;

		const temp = this.columns[target];
		this.columns[target] = this.columns[index];
		this.columns[index] = temp;

		return true;
	}

	deleteColumn(index: number): boolean {
		if (this.columns.length <= MIN_COLUMNS) return false;

		this.columns = this.columns.filter((_, i) => i !== index);

		return true;
	}

	resetColumn(index: number): void {
		this.columns[index].category = '';
		this.columns[index].questions = questionValues.map(q => questionTemplate(q.value));
	}

	setColumn(index: number, { category, questions }: CategoryData): void {
		this.columns[index].category = category;
		this.columns[index].questions = questions;
	}

	getColumn(index: number): CategoryData {
		return {
			category: this.columns[index].category,
			questions: this.columns[index].questions
		};
	}

	moveQuestion(columnIndex: number, questionIndex: number, targetIndex: number): number {
		const current = this.columns[columnIndex].questions[questionIndex];
		const target = this.columns[columnIndex].questions[targetIndex];

		this.columns[columnIndex].questions[questionIndex] = {
			...target,
			value: current.value
		};

		this.columns[columnIndex].questions[targetIndex] = {
			...current,
			value: target.value
		};

		return target.value;
	}
}