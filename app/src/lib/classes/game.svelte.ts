import { type Category } from './category.svelte';

export class Game {
	name: string;
	columns: Category[];
	winUrl: string;
	tieUrl: string;
	lossUrl: string;
	winIsVideo: boolean;
	tieIsVideo: boolean;
	lossIsVideo: boolean;

	constructor(columns: Category[]) {
		this.name = $state<string>('');
		this.columns = $state<Category[]>(columns);
		this.winUrl = $state<string>('');
		this.tieUrl = $state<string>('');
		this.lossUrl = $state<string>('');
		this.winIsVideo = $state<boolean>(false);
		this.tieIsVideo = $state<boolean>(false);
		this.lossIsVideo = $state<boolean>(false);
	}
}

