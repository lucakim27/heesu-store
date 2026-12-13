import type { DemoAccount, User } from "@/types/user";
import { API_BASE_URL, DEMO_ACCOUNTS_LIMIT } from "@/constants/api";
import { ApiError } from "@/utils/apiError";
import { toUser } from "@/utils/userMapper";

export const userService = {
  async getCurrentUser(): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) {
      throw new ApiError(
        `HTTP error! Status: ${response.status}`,
        response.status,
      );
    }

    return toUser((await response.json()) as User);
  },

  async getDemoAccounts(limit = DEMO_ACCOUNTS_LIMIT): Promise<DemoAccount[]> {
    const fields = "firstName,lastName,username,password,image,role";
    const response = await fetch(
      `${API_BASE_URL}/users?limit=${limit}&select=${fields}`,
    );

    if (!response.ok) {
      throw new ApiError(
        `HTTP error! Status: ${response.status}`,
        response.status,
      );
    }

    const data = (await response.json()) as { users: DemoAccount[] };
    return data.users;
  },
};
