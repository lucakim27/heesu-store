import type {
  DummyJsonProduct,
  DummyProductsResponse,
  Product,
  ProductsPage,
} from "@/types/product";
import type { InfoGroup, Groups } from "@/types/info-card";
import { formatDate, getDiscountedPrice } from "@/utils/normalization";

export function toProduct(item: DummyJsonProduct): Product {
  const tags = item.tags ?? [];

  return {
    id: String(item.id),
    code: item.sku ?? String(item.id),
    name: item.title,
    category: item.category,
    spec: item.brand ?? tags.join(", "),
    price: item.price,
    stock: item.stock ?? 0,
    tagline: tags.join(" · "),
    description: item.description ?? "",
    highlights: [
      { title: "Warranty", content: item.warrantyInformation },
      { title: "Shipping", content: item.shippingInformation },
      { title: "Returns", content: item.returnPolicy },
    ],
    brand: item.brand ?? "",
    tags,
    discountPercentage: item.discountPercentage,
    rating: item.rating,
    weight: item.weight,
    dimensions: item.dimensions,
    availabilityStatus: item.availabilityStatus,
    minimumOrderQuantity: item.minimumOrderQuantity,
    reviews: item.reviews ?? [],
    meta: item.meta,
    images: item.images?.length
      ? item.images
      : item.thumbnail
        ? [item.thumbnail]
        : [],
  };
};

export function toProductsPage(json: DummyProductsResponse): ProductsPage {
    return {
        products: json.products.map(toProduct),
        total: json.total
    }
};

export function toProductDetails(product: Product): InfoGroup[] {
  const discountedPrice = getDiscountedPrice(
    product.price,
    product.discountPercentage
  );

  const groups: Array<Groups> = [
    {
      label: "PRICING",
      rows: [
        [
            "Price", 
            `$${product.price}`
        ],
        [
            "Discount",
            product.discountPercentage !== undefined ? `${product.discountPercentage}%` : undefined
        ],
        [
            "After discount", 
            discountedPrice ? `$${discountedPrice}` : undefined
        ]
      ],
    },
    {
      label: "INVENTORY",
      rows: [
        [
            "Availability", 
            product.availabilityStatus
        ],
        [
            "Units in stock", 
            product.stock
        ],
        [
            "Minimum order", 
            product.minimumOrderQuantity
        ]
      ],
    },
    {
      label: "PHYSICAL",
      rows: [
        [
            "Weight", 
            product.weight
        ],
        [
            "Width", 
            product.dimensions?.width
        ],
        [
            "Height", 
            product.dimensions?.height
        ],
        [
            "Depth", 
            product.dimensions?.depth
        ]
      ],
    },
    {
      label: "IDENTIFIERS",
      rows: [
        [
            "SKU", 
            product.code
        ],
        [
            "Brand", 
            product.brand
        ],
        [
            "Barcode", 
            product.meta?.barcode
        ],
        [
            "Tags", 
            product.tags.join(", ")
        ]
      ],
      image: product.meta?.qrCode
    },
    {
      label: "RATING",
      rows: [
        [
            "Rating",
            product.rating !== undefined ? `${product.rating} / 5` : undefined,
        ],
        [
            "Reviews", 
            product.reviews.length
        ]
      ],
    },
    {
      label: "LISTING",
      rows: [
        [
            "Created", 
            formatDate(product.meta?.createdAt)
        ],
        [
            "Last updated",
            formatDate(product.meta?.updatedAt)
        ],
      ]
    }
  ];

    return groups.map((group) => ({
        label: group.label,
        image: group.image,
        rows: group.rows.filter( 
            // filter out undefined or empty string value in rows
            ([label, value]) => value !== undefined && value !== ""
        ).map(
            // convert value to type string each row
            ([label, value]) => ({ label, value: String(value) })
        )
    })).filter(
        // filter out rows where length > 0 in groups
        (group) => group.rows.length > 0
    );
};
