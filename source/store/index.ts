import type { InjectionKey } from "vue";
import { createStore, Store, useStore as baseUseStore } from "vuex";
import modules from "@/store/modules";
import type { RootState } from "@/types/store";

export const storeKey: InjectionKey<Store<RootState>> = Symbol("store");

export const store = createStore<RootState>({
  actions: {
    reset({ dispatch }) {
      return Promise.all(
        Object.keys(modules).map((key) => dispatch(`${key}/resetState`))
      );
    }
  },
  modules
});

export function useStore() {
  return baseUseStore(storeKey);
};
