import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { buildProductsQuery, queryParamToString, queryParamToPage } from "@/utils/normalization";
import type { ProductsQuery } from "@/types/product";
import { useDebouncedInput } from "@/composables/useDebouncedInput";

export function useProductsQuery() {
    // route.query is reactive so they will be detected change inside computed
    const route = useRoute();
    const router = useRouter();

    const selectedCategory = computed(
        () => queryParamToString(route.query.category)
    );

    const activeQuery = computed(
        () => queryParamToString(route.query.q).trim()
    );

    const currentPage = computed(
        () => queryParamToPage(route.query.page)
    );

    function updateQuery(searchText: ProductsQuery, replace = false) {
        const query = buildProductsQuery(searchText);
        return replace ? router.replace({ query }) : router.push({ query });
    };

    const { searchInput, resetSearchInput } = useDebouncedInput(
        activeQuery,
        (searchText) => updateQuery({ searchText }, true)
    );

    function setCategory(slug: string) {
        resetSearchInput();
        updateQuery({ category: slug });
    };

    function setPage(page: number, replace = false) {
        updateQuery(
            { category: selectedCategory.value, searchText: activeQuery.value, page },
            replace
        );
    };

    return { 
        searchInput, 
        selectedCategory, 
        activeQuery, 
        currentPage, 
        setCategory, 
        setPage 
    };
};
