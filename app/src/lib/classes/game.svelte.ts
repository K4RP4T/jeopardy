import { type Category } from './category.svelte';

export class Game {
	name: string;
	columns: Category[];
	winUrl: string;
	lossUrl: string;
	winIsVideo: boolean;
	lossIsVideo: boolean;

	constructor(columns?: Category[]) {
		this.name = $state<string>('');
		this.columns = $state<Category[]>(columns || []);
		this.winUrl = $state<string>('');
		this.lossUrl = $state<string>('');
		this.winIsVideo = $state<boolean>(false);
		this.lossIsVideo = $state<boolean>(false);
	}
}

