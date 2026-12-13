import { ref, watch, onUnmounted, type Ref } from "vue";
import { SEARCH_DEBOUNCE_MS } from "@/constants/search";

export function useDebouncedInput(committed: Ref<string>, commit: (text: string) => void) {
    const searchInput = ref(committed.value);

    let timer: ReturnType<typeof setTimeout>;
    let lastCommitted = searchInput.value.trim();

    watch(searchInput, (value) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            const text = value.trim();
            if (text === committed.value) return;
            lastCommitted = text;
            commit(text);
        }, SEARCH_DEBOUNCE_MS);
    });

    watch(committed, (text) => {
        if (text !== lastCommitted) {
            searchInput.value = text;
        };
    });

    onUnmounted(
        () => clearTimeout(timer)
    );

    function resetSearchInput() {
        clearTimeout(timer);
        lastCommitted = "";
        searchInput.value = "";
    };

    return { searchInput, resetSearchInput };
};
