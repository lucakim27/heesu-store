export const contactService = {
	async send(title: string, content: string): Promise<void> {
		return new Promise(resolve => setTimeout(resolve, 1500))
	}
};
