export function createLatestRequestGuard() {
	let latestId = 0;

	return () => {
		const requestId = ++latestId;
		return () => requestId === latestId;
	};
}
