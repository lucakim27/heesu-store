import type {
	DummyJsonProduct,
	DummyProductsResponse,
	Product,
	ProductsPage,
} from '@/types/product';
import type { InfoGroup, Groups } from '@/types/info-card';
import { translate } from '@/plugin/i18n';

function toImages(item: DummyJsonProduct): Product['images'] {
	if (item.images?.length) return item.images;
	return item.thumbnail ? [item.thumbnail] : [];
}

export function toProduct(item: DummyJsonProduct): Product {
	const tags = item.tags ?? [];

	return {
		id : String(item.id),
		code : item.sku ?? String(item.id),
		name : item.title,
		category : item.category,
		spec : item.brand ?? tags.join(', '),
		price : item.price,
		stock : item.stock ?? 0,
		tagline : tags.join(' · '),
		description : item.description ?? '',
		highlights : [
			{ title : 'warranty', content : item.warrantyInformation },
			{ title : 'shipping', content : item.shippingInformation },
			{ title : 'returns', content : item.returnPolicy },
		],
		brand : item.brand ?? '',
		tags,
		discountPercentage : item.discountPercentage,
		rating : item.rating,
		weight : item.weight,
		dimensions : item.dimensions,
		availabilityStatus : item.availabilityStatus,
		minimumOrderQuantity : item.minimumOrderQuantity,
		reviews : item.reviews ?? [],
		meta : item.meta,
		images : toImages(item),
		thumbnail : item.thumbnail ?? ''
	};
}

export function toProductsPage(json: DummyProductsResponse): ProductsPage {
	return {
		products : json.products.map(toProduct),
		total : json.total,
	};
}

export function toProductDetails(product: Product): InfoGroup[] {
	const groups: Array<Groups> = [
		{
			label : 'groups.physical',
			rows : [
				['rows.weight', product.weight],
				['rows.width', product.dimensions?.width],
				['rows.height', product.dimensions?.height],
				['rows.depth', product.dimensions?.depth],
			],
		},
		{
			label : 'groups.identifiers',
			rows : [
				['rows.brand', product.brand],
				['rows.tags', product.tags.join(', ')]
			],
			image : product.meta?.qrCode,
		},
		{
			label : 'groups.rating',
			rows : [
				[
					'rows.rating',
					product.rating !== undefined ?
						`${product.rating} / 5` :
						undefined
				]
			],
		}
	];

	return groups
		.map((group) => ({
			label : group.label,
			image : group.image,
			rows : group.rows
				.filter(([, value]) => value !== undefined && value !== '')
				.map(([label, value]) => ({
					label : translate('product', label),
					value : String(value)
				}))
		})).filter(
			(group) => group.rows.length > 0
		);
}
