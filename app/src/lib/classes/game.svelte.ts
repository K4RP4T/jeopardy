import { Category } from './category.svelte';
import categoryTemplate from '$lib/utils/categoryTemplate';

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

	reset() {
		this.name = '';
		this.columns = [categoryTemplate];
		this.winUrl = '';
		this.tieUrl = '';
		this.lossUrl = '';
		this.winIsVideo = false;
		this.tieIsVideo = false;
		this.lossIsVideo = false;
	}

	set({ name, columns, winUrl, tieUrl, lossUrl, winIsVideo, tieIsVideo, lossIsVideo }: Game) {
		this.name = name;
		this.columns = columns;
		this.winUrl = winUrl;
		this.tieUrl = tieUrl;
		this.lossUrl = lossUrl;
		this.winIsVideo = winIsVideo;
		this.tieIsVideo = tieIsVideo;
		this.lossIsVideo = lossIsVideo;
	}

	get() {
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

	addColumn() {
		this.columns.push(categoryTemplate);
	}
}
