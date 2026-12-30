import { API_BASE_URL, ACCESS_TOKEN_MINUTES } from '@/constants/api';
import { ApiError } from '@/utils/apiError';

export const authService = {
	async login(username: string, password: string): Promise<void> {
		const response = await fetch(`${API_BASE_URL}/auth/login`, {
			method : 'POST',
			headers : { 'Content-Type' : 'application/json' },
			credentials : 'include',
			body : JSON.stringify({
				username,
				password,
				expiresInMins : ACCESS_TOKEN_MINUTES,
			}),
		});

		if (!response.ok) {
			throw new ApiError(
				`HTTP error! Status: ${response.status}`,
				response.status,
			);
		}
	},

	async refresh(): Promise<void> {
		const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
			method : 'POST',
			headers : { 'Content-Type' : 'application/json' },
			credentials : 'include',
			body : JSON.stringify({
				expiresInMins : ACCESS_TOKEN_MINUTES, // refreshed access token expires minutes
			}),
		});

		if (!response.ok) {
			throw new ApiError(
				`HTTP error! Status: ${response.status}`,
				response.status,
			);
		}
	},

	async logout(): Promise<void> {
		const response = await fetch(`${API_BASE_URL}/auth/logout`, {
			method : 'POST',
			credentials : 'include'
		});

		if (!response.ok) {
			throw new ApiError(
				`HTTP error! Status: ${response.status}`,
				response.status
			);
		}
	}
};
