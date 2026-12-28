import { ASTERISK_START } from '@/constants/review';

export function hideReviewerName(name: string): string {
	let result = "";

	for(let i = 0; i < name.length; i++){
		if (i < ASTERISK_START) {
			result += name[i];
		} else {
			if (name[i] === " ") {
				result += ' ';
			} else {
				result += '*';
			};
		};
	};

	return result;
};
