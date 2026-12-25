import type { AuthState } from "@/types/auth";
import type { CartState } from "@/types/cart";

export interface RootState {
  auth?: AuthState;
  cart?: CartState;
}
