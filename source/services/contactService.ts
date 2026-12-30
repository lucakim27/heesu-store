interface ContactService {
	send(title: string, content: string): Promise<void>;
}

// Placeholder until there is a real endpoint: the title and content are not sent anywhere.
export const contactService: ContactService = {
	async send(): Promise<void> {
		return new Promise((resolve) => setTimeout(resolve, 1500));
	}
};
