import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createStore, type Store } from 'vuex';
import { authModule } from '@/store/modules/auth';
import type { User } from '@/types/user';
import { authService } from '@/services/authService';
import { userService } from '@/services/userService';
import { ApiError } from '@/utils/apiError';

const account = {
	username : 'emilys',
	password : 'emilyspass'
};

const fakeUser = {
	id : 1,
	username : 'emilys'
} as User;

vi.mock('@/services/authService', () => ({
	authService : {
		login : vi.fn(),
		refresh : vi.fn(),
		logout : vi.fn()
	}
}));

vi.mock('@/services/userService', () => ({
	userService : {
		getCurrentUser : vi.fn()
	}
}));

describe('auth store', () => {
	let store: Store<unknown>;

	beforeEach(() => {
		vi.resetAllMocks();
		store = createStore({
			modules : { auth : authModule }
		});
	});

	describe('auth/isLoggedIn', () => {
		it('checks if user is signed in at first', () => {
			expect(store.getters['auth/isLoggedIn']).toBe(false);
		});
	});

	describe('auth/login', () => {
		it('succeeds sign in', async () => {
			vi.mocked(userService.getCurrentUser).mockResolvedValue(fakeUser);
			expect(store.getters['auth/isLoggedIn']).toBe(false);
			await store.dispatch('auth/login', account);
			const user = store.getters['auth/currentUser'];
			expect(user).toEqual(fakeUser);
		});

		it('fails sign in', async () => {
			vi.mocked(userService.getCurrentUser).mockRejectedValue(new ApiError('Server error', 500));
			expect(store.getters['auth/isLoggedIn']).toBe(false);
			await expect(store.dispatch('auth/login', account)).rejects.toThrow('No user after sign in');
			expect(store.getters['auth/isLoggedIn']).toBe(false);
			expect(store.getters['auth/errorMessage']).toBe('errors.failed');
		});
	});

	describe('auth/fetchUser', () => {
		it('succeeds to fetch user', async () => {
			store.commit('auth/SET_USER', fakeUser);
			vi.mocked(userService.getCurrentUser).mockResolvedValue(fakeUser);
			await store.dispatch('auth/fetchUser');
			expect(store.getters['auth/currentUser']).toEqual(fakeUser);
		});

		it('refreshes the access token which has expired while fetching user', async () => {
			vi.mocked(userService.getCurrentUser)
				.mockRejectedValueOnce(new ApiError('Expired', 401))
				.mockResolvedValueOnce(fakeUser);
			vi.mocked(authService.refresh).mockResolvedValue(undefined);
			await store.dispatch('auth/fetchUser');
			expect(authService.refresh).toHaveBeenCalledOnce();
			expect(userService.getCurrentUser).toHaveBeenCalledTimes(2);
			expect(store.getters['auth/currentUser']).toEqual(fakeUser);
		});

		it('fails fetching user after access token is expired and refresh fails as well', async () => {
			store.commit('auth/SET_USER', fakeUser);
			vi.mocked(userService.getCurrentUser).mockRejectedValue(new ApiError('Expired', 401));
			vi.mocked(authService.refresh).mockRejectedValue(new ApiError('Expired', 401));
			await store.dispatch('auth/fetchUser');
			expect(store.getters['auth/currentUser']).toBeNull();
		});
	});

	describe('auth/logout', () => {
		it('succeeds to logout', async () => {
			store.commit('auth/SET_USER', fakeUser);
			await store.dispatch('auth/logout');
			expect(authService.logout).toHaveBeenCalledOnce();
			expect(store.getters['auth/currentUser']).toBeNull();
		});

		it('fails logout and stays logged in', async () => {
			vi.mocked(authService.logout).mockRejectedValue(new ApiError('Server error', 500));
			store.commit('auth/SET_USER', fakeUser);
			await expect(store.dispatch('auth/logout')).rejects.toThrow('Server error');
			expect(store.getters['auth/currentUser']).toEqual(fakeUser);
		});
	});
});
