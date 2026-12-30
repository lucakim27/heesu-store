export const API_BASE_URL = '/api';

// only download the fields the cards need (the full product is heavy because of reviews)
export const LIST_FIELDS =
  'id,title,price,sku,category,brand,tags,thumbnail,discountPercentage,rating,availabilityStatus,stock,description';

// short-lived access token: if it leaks, it is only useful for a few minutes
export const ACCESS_TOKEN_MINUTES = 15;

// how many demo accounts the sign-in page lists
export const DEMO_ACCOUNTS_LIMIT = 10;
