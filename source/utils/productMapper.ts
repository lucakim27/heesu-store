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
      { title: "warranty", content: item.warrantyInformation },
      { title: "shipping", content: item.shippingInformation },
      { title: "returns", content: item.returnPolicy },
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

export function toProductDetails(product: Product, lang = "en"): InfoGroup[] {
  const discountedPrice = getDiscountedPrice(
    product.price,
    product.discountPercentage
  );

  const groups: Array<Groups> = [
    // {
    //   label: "groups.pricing",
    //   rows: [
    //     [
    //         "rows.price",
    //         `$${product.price}`
    //     ],
    //     [
    //         "rows.discount",
    //         product.discountPercentage !== undefined ? `${product.discountPercentage}%` : undefined
    //     ],
    //     [
    //         "rows.afterDiscount",
    //         discountedPrice ? `$${discountedPrice}` : undefined
    //     ]
    //   ],
    // },
    // {
    //   label: "groups.inventory",
    //   rows: [
    //     [
    //         "rows.availability",
    //         product.availabilityStatus
    //     ],
    //     [
    //         "rows.unitsInStock",
    //         product.stock
    //     ],
    //     [
    //         "rows.minimumOrder",
    //         product.minimumOrderQuantity
    //     ]
    //   ],
    // },
    {
      label: "groups.physical",
      rows: [
        [
            "rows.weight",
            product.weight
        ],
        [
            "rows.width",
            product.dimensions?.width
        ],
        [
            "rows.height",
            product.dimensions?.height
        ],
        [
            "rows.depth",
            product.dimensions?.depth
        ]
      ],
    },
    {
      label: "groups.identifiers",
      rows: [
        // [
        //     "rows.sku",
        //     product.code
        // ],
        [
            "rows.brand",
            product.brand
        ],
        // [
        //     "rows.barcode",
        //     product.meta?.barcode
        // ],
        [
            "rows.tags",
            product.tags.join(", ")
        ]
      ],
      image: product.meta?.qrCode
    },
    {
      label: "groups.rating",
      rows: [
        [
            "rows.rating",
            product.rating !== undefined ? `${product.rating} / 5` : undefined,
        ],
        // [
        //     "rows.reviews",
        //     product.reviews.length
        // ]
      ],
    },
    // {
    //   label: "groups.listing",
    //   rows: [
    //     [
    //         "rows.created",
    //         formatDate(product.meta?.createdAt, lang)
    //     ],
    //     [
    //         "rows.lastUpdated",
    //         formatDate(product.meta?.updatedAt, lang)
    //     ],
    //   ]
    // }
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
