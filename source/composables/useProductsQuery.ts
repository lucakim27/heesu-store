import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { buildProductsQuery, queryParamToString, queryParamToPage, queryParamToSort } from "@/utils/normalization";
import type { ProductSort, ProductsQuery } from "@/types/product";
import { useDebouncedInput } from "@/composables/useDebouncedInput";

export function useProductsQuery() {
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

    const selectedSort = computed(
        () => queryParamToSort(route.query.sort)
    );

    function updateQuery(searchText: ProductsQuery, replace = false) {
        const query = buildProductsQuery(searchText);
        return replace ? router.replace({ query }) : router.push({ query });
    };

    const { searchInput, resetSearchInput } = useDebouncedInput(
        activeQuery,
        (searchText) => updateQuery({ searchText, sort: selectedSort.value }, true)
    );

    function setCategory(slug: string) {
        resetSearchInput();
        updateQuery({ category: slug, sort: selectedSort.value });
    };

    function setPage(page: number, replace = false) {
        updateQuery(
            { category: selectedCategory.value, searchText: activeQuery.value, page, sort: selectedSort.value },
            replace
        );
    };

    function setSort(sort: ProductSort) {
        updateQuery({ category: selectedCategory.value, searchText: activeQuery.value, sort });
    };

    return {
        searchInput,
        selectedCategory,
        activeQuery,
        currentPage,
        selectedSort,
        setCategory,
        setPage,
        setSort
    };
};
