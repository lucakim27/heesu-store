export function getValidProductId(productId: string | string[] | undefined): string | null {
    return typeof productId === "string" && productId.trim() ? productId : null;
};
