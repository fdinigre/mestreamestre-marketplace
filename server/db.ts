import { eq, desc, asc, and, or, like, gte, lte, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { bundles, bundleProducts, carts, cartItems, categories, favorites, notifications, InsertProduct, InsertPurchase, InsertReview, InsertUser, products, purchases, reviews, users, marketplaceSettings, searchHistory, savedSearches } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Categories
export async function getAllCategories() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(categories).orderBy(categories.name);
}

export async function getCategoryBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(categories).where(eq(categories.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Products
export async function getPublishedProducts(limit?: number) {
  const db = await getDb();
  if (!db) return [];
  
  // Get published products
  let query = db
    .select()
    .from(products)
    .where(eq(products.status, 'published'))
    .orderBy(desc(products.createdAt));
  
  const productList = limit ? await query.limit(limit) : await query;
  
  // Fetch seller info for each product
  const productsWithSellers = await Promise.all(
    productList.map(async (product) => {
      if (!product.sellerId) {
        return { ...product, seller_name: null, seller_storeName: null, seller_profileImageUrl: null, seller_storefrontSlug: null };
      }
      
      const seller = await getUserById(product.sellerId);
      return {
        ...product,
        seller_name: seller?.name || null,
        seller_storeName: seller?.storeName || null,
        seller_profileImageUrl: seller?.profileImageUrl || null,
        seller_storefrontSlug: seller?.storefrontSlug || null,
      };
    })
  );
  
  return productsWithSellers;
}

export async function getProductById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// getProductsBySeller moved below with ratings support

export async function createProduct(product: InsertProduct) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(products).values(product);
  return Number(result[0].insertId);
}

export async function updateProduct(id: number, updates: Partial<InsertProduct>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(products).set(updates).where(eq(products.id, id));
}

export async function incrementProductView(productId: number): Promise<void> {
  const db = await getDb();
  if (!db) return;

  await db
    .update(products)
    .set({ viewCount: sql`${products.viewCount} + 1` })
    .where(eq(products.id, productId));
}

export async function searchProducts(filters: {
  query?: string;
  educationLevel?: string;
  specificGrade?: string;
  subject?: string;
  resourceType?: string;
  minPrice?: number;
  maxPrice?: number;
  bnccCompetencies?: string[];
  experienceFields?: string[];
  themes?: string[];
  sortBy?: "recent" | "popular" | "price_asc" | "price_desc";
  onlyFree?: boolean;
  limit?: number;
  offset?: number;
}) {
  const db = await getDb();
  if (!db) return [];

  const conditions = [eq(products.status, "published")];

  // Text search in title and description
  if (filters.query) {
    const searchTerm = `%${filters.query}%`;
    conditions.push(
      sql`${products.title} LIKE ${searchTerm} OR ${products.description} LIKE ${searchTerm}`
    );
  }

  // Education level filter (supports comma-separated values)
  if (filters.educationLevel) {
    conditions.push(
      sql`FIND_IN_SET(${filters.educationLevel}, ${products.gradeLevel}) > 0`
    );
  }

  // Specific grade filter (supports comma-separated values)
  if (filters.specificGrade) {
    conditions.push(
      sql`FIND_IN_SET(${filters.specificGrade}, ${products.specificGrade}) > 0`
    );
  }

  // Subject filter (supports comma-separated values)
  if (filters.subject) {
    conditions.push(
      sql`FIND_IN_SET(${filters.subject}, ${products.subject}) > 0`
    );
  }

  // Resource type filter
  if (filters.resourceType) {
    conditions.push(eq(products.resourceType, filters.resourceType));
  }

  // Price range filters
  if (filters.minPrice !== undefined) {
    conditions.push(sql`${products.price} >= ${filters.minPrice * 100}`);
  }
  if (filters.maxPrice !== undefined) {
    conditions.push(sql`${products.price} <= ${filters.maxPrice * 100}`);
  }

  // Only free products filter
  if (filters.onlyFree) {
    conditions.push(eq(products.price, 0));
  }

  // BNCC competencies filter (JSON contains)
  if (filters.bnccCompetencies && filters.bnccCompetencies.length > 0) {
    for (const competency of filters.bnccCompetencies) {
      conditions.push(sql`JSON_CONTAINS(${products.bnccCompetencies}, ${JSON.stringify([competency])})`);
    }
  }

  // Experience fields filter (JSON contains)
  if (filters.experienceFields && filters.experienceFields.length > 0) {
    for (const field of filters.experienceFields) {
      conditions.push(sql`JSON_CONTAINS(${products.experienceFields}, ${JSON.stringify([field])})`);
    }
  }

  // Themes filter (JSON contains)
  if (filters.themes && filters.themes.length > 0) {
    for (const theme of filters.themes) {
      conditions.push(sql`JSON_CONTAINS(${products.themes}, ${JSON.stringify([theme])})`);
    }
  }

  // Build the query
  const baseQuery = db.select().from(products).where(and(...conditions));

  // Determine sorting order
  let orderByClause;
  switch (filters.sortBy) {
    case "recent":
      orderByClause = desc(products.createdAt);
      break;
    case "popular":
      orderByClause = desc(products.salesCount);
      break;
    case "price_asc":
      orderByClause = asc(products.price);
      break;
    case "price_desc":
      orderByClause = desc(products.price);
      break;
    default:
      orderByClause = desc(products.createdAt);
  }

  // Apply sorting
  const sortedQuery = baseQuery.orderBy(orderByClause);
  
  // Apply pagination if specified
  const limit = filters.limit || 50;
  const offset = filters.offset || 0;

  return await sortedQuery.limit(limit).offset(offset);
}

export async function createPurchase(purchase: InsertPurchase) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(purchases).values(purchase);
  
  // Get product info for notifications
  const product = await db.select().from(products).where(eq(products.id, purchase.productId)).limit(1);
  
  if (product.length > 0 && purchase.buyerId && purchase.sellerId) {
    // Notify seller about new sale
    await createNotification({
      userId: purchase.sellerId,
      type: "new_sale",
      title: "Nova Venda!",
      message: `Você vendeu "${product[0].title}" por R$ ${(purchase.amount / 100).toFixed(2)}`,
      relatedId: purchase.productId,
    });

    // Notify buyer about purchase confirmation
    await createNotification({
      userId: purchase.buyerId,
      type: "purchase_confirmation",
      title: "Compra Confirmada!",
      message: `Sua compra de "${product[0].title}" foi confirmada. Acesse seus downloads em Minhas Compras.`,
      relatedId: purchase.productId,
    });
  }
  
  return Number(result[0].insertId);
}

export async function getPurchasesByBuyer(buyerId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(purchases).where(eq(purchases.buyerId, buyerId)).orderBy(desc(purchases.purchasedAt));
}

export async function checkUserPurchased(buyerId: number, productId: number) {
  const db = await getDb();
  if (!db) return false;
  const result = await db.select().from(purchases).where(
    and(eq(purchases.buyerId, buyerId), eq(purchases.productId, productId), eq(purchases.status, "completed"))
  ).limit(1);
  return result.length > 0;
}

// Reviews
export async function getReviewsByProduct(productId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(reviews).where(eq(reviews.productId, productId)).orderBy(desc(reviews.createdAt));
}

export async function createReview(review: InsertReview) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(reviews).values(review);
  
  // Get product and seller info for notification
  const product = await db.select().from(products).where(eq(products.id, review.productId)).limit(1);
  
  if (product.length > 0) {
    // Notify seller about new review
    await createNotification({
      userId: product[0].sellerId,
      type: "new_review",
      title: "Nova Avaliação!",
      message: `Seu produto "${product[0].title}" recebeu uma avaliação de ${review.rating} estrelas`,
      relatedId: review.productId,
    });
  }
  
  return Number(result[0].insertId);
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getUserBySlug(slug: string) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(users).where(eq(users.storefrontSlug, slug)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getProductsBySeller(sellerId: number) {
  const db = await getDb();
  if (!db) return [];
  
  const query = `
    SELECT 
      p.*,
      COALESCE(AVG(r.rating), 0) as averageRating,
      COUNT(r.id) as reviewCount
    FROM products p
    LEFT JOIN reviews r ON p.id = r.productId
    WHERE p.sellerId = ${sellerId} AND p.status = 'published'
    GROUP BY p.id
    ORDER BY p.createdAt DESC
  `;
  
  const rows = await db.execute(sql.raw(query));
  return rows[0] as any[];
}

export async function updateUserAccountType(userId: number, accountType: "buyer" | "seller" | "both") {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(users).set({ accountType }).where(eq(users.id, userId));
}

export async function getUserReviewForProduct(userId: number, productId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(reviews)
    .where(and(eq(reviews.buyerId, userId), eq(reviews.productId, productId)))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getProductReviewStats(productId: number) {
  const db = await getDb();
  if (!db) return { averageRating: 0, totalReviews: 0 };
  
  const result = await db
    .select({
      averageRating: sql<number>`AVG(${reviews.rating})`,
      totalReviews: sql<number>`COUNT(*)`,
    })
    .from(reviews)
    .where(eq(reviews.productId, productId));
  
  if (result.length === 0 || result[0].totalReviews === 0) {
    return { averageRating: 0, totalReviews: 0 };
  }
  
  return {
    averageRating: Number(result[0].averageRating.toFixed(1)),
    totalReviews: Number(result[0].totalReviews),
  };
}

export async function getReviewsBySellerProducts(sellerId: number) {
  const db = await getDb();
  if (!db) return [];
  
  // Get all reviews for products owned by this seller
  const result = await db
    .select({
      review: reviews,
      product: products,
      buyer: users,
    })
    .from(reviews)
    .innerJoin(products, eq(reviews.productId, products.id))
    .leftJoin(users, eq(reviews.buyerId, users.id))
    .where(eq(products.sellerId, sellerId))
    .orderBy(desc(reviews.createdAt));
  
  return result;
}

export async function addSellerResponse(reviewId: number, sellerId: number, response: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // First verify that this review belongs to a product owned by this seller
  const reviewData = await db
    .select({
      review: reviews,
      product: products,
    })
    .from(reviews)
    .innerJoin(products, eq(reviews.productId, products.id))
    .where(eq(reviews.id, reviewId))
    .limit(1);
  
  if (reviewData.length === 0) {
    throw new Error("Review not found");
  }
  
  if (reviewData[0].product.sellerId !== sellerId) {
    throw new Error("You can only respond to reviews of your own products");
  }
  
  await db
    .update(reviews)
    .set({
      sellerResponse: response,
      sellerRespondedAt: new Date(),
    })
    .where(eq(reviews.id, reviewId));
  
  // Notify buyer about seller response
  await createNotification({
    userId: reviewData[0].review.buyerId,
    type: "seller_response",
    title: "O vendedor respondeu sua avaliação!",
    message: `O vendedor respondeu sua avaliação do produto "${reviewData[0].product.title}"`,
    relatedId: reviewData[0].product.id,
  });
}

export async function getSellerReviewStats(sellerId: number) {
  const db = await getDb();
  if (!db) return { totalReviews: 0, averageRating: 0, unansweredReviews: 0 };
  
  const result = await db
    .select({
      totalReviews: sql<number>`COUNT(*)`,
      averageRating: sql<number>`AVG(${reviews.rating})`,
      unansweredReviews: sql<number>`SUM(CASE WHEN ${reviews.sellerResponse} IS NULL THEN 1 ELSE 0 END)`,
    })
    .from(reviews)
    .innerJoin(products, eq(reviews.productId, products.id))
    .where(eq(products.sellerId, sellerId));
  
  if (result.length === 0 || result[0].totalReviews === 0) {
    return { totalReviews: 0, averageRating: 0, unansweredReviews: 0 };
  }
  
  return {
    totalReviews: Number(result[0].totalReviews),
    averageRating: Number(result[0].averageRating.toFixed(1)),
    unansweredReviews: Number(result[0].unansweredReviews),
  };
}

export async function updateSellerProfile(userId: number, data: {
  storeName?: string;
  bio?: string;
  specialties?: string[];
  profileImageUrl?: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const updateData: any = {};
  if (data.storeName !== undefined) updateData.storeName = data.storeName;
  if (data.bio !== undefined) updateData.bio = data.bio;
  if (data.specialties !== undefined) updateData.specialties = JSON.stringify(data.specialties);
  if (data.profileImageUrl !== undefined) updateData.profileImageUrl = data.profileImageUrl;
  
  await db.update(users).set(updateData).where(eq(users.id, userId));
}

export async function getSellerProfile(userId: number) {
  const db = await getDb();
  if (!db) return null;
  
  const result = await db.select().from(users).where(eq(users.id, userId)).limit(1);
  if (result.length === 0) return null;
  
  const user = result[0];
  return {
    ...user,
    specialties: user.specialties ? JSON.parse(user.specialties) : [],
  };
}

export async function getSellerAnalytics(sellerId: number, period: 'day' | 'week' | 'month' | 'all' = 'all') {
  const db = await getDb();
  if (!db) return null;
  
  let dateFilter = sql`1=1`;
  const now = new Date();
  
  if (period === 'day') {
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    dateFilter = sql`${purchases.purchasedAt} >= ${yesterday}`;
  } else if (period === 'week') {
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    dateFilter = sql`${purchases.purchasedAt} >= ${weekAgo}`;
  } else if (period === 'month') {
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    dateFilter = sql`${purchases.purchasedAt} >= ${monthAgo}`;
  }
  
  // Total sales and revenue
  const totals = await db
    .select({
      totalSales: sql<number>`COUNT(*)`,
      totalRevenue: sql<number>`SUM(${purchases.amount})`,
    })
    .from(purchases)
    .where(and(eq(purchases.sellerId, sellerId), eq(purchases.status, 'completed'), dateFilter));
  
  // Sales by product
  const byProduct = await db
    .select({
      productId: purchases.productId,
      productTitle: products.title,
      salesCount: sql<number>`COUNT(*)`,
      revenue: sql<number>`SUM(${purchases.amount})`,
    })
    .from(purchases)
    .innerJoin(products, eq(purchases.productId, products.id))
    .where(and(eq(purchases.sellerId, sellerId), eq(purchases.status, 'completed'), dateFilter))
    .groupBy(purchases.productId, products.title)
    .orderBy(desc(sql`COUNT(*)`));
  
  // Sales over time (last 30 days)
  const salesOverTime = await db
    .select({
      date: sql<string>`DATE(${purchases.purchasedAt})`,
      count: sql<number>`COUNT(*)`,
      revenue: sql<number>`SUM(${purchases.amount})`,
    })
    .from(purchases)
    .where(
      and(
        eq(purchases.sellerId, sellerId),
        eq(purchases.status, 'completed'),
        sql`${purchases.purchasedAt} >= DATE_SUB(NOW(), INTERVAL 30 DAY)`
      )
    )
    .groupBy(sql`DATE(${purchases.purchasedAt})`)
    .orderBy(sql`DATE(${purchases.purchasedAt})`);
  
  // Product views vs sales (conversion rate)
  const conversionData = await db
    .select({
      productId: products.id,
      productTitle: products.title,
      viewCount: products.viewCount,
      salesCount: products.salesCount,
      conversionRate: sql<number>`CASE WHEN ${products.viewCount} > 0 THEN (${products.salesCount} * 100.0 / ${products.viewCount}) ELSE 0 END`,
    })
    .from(products)
    .where(eq(products.sellerId, sellerId))
    .orderBy(desc(products.salesCount));
  
  return {
    totals: totals[0] || { totalSales: 0, totalRevenue: 0 },
    byProduct: byProduct.map(p => ({
      ...p,
      salesCount: Number(p.salesCount),
      revenue: Number(p.revenue),
    })),
    salesOverTime: salesOverTime.map(s => ({
      date: s.date,
      count: Number(s.count),
      revenue: Number(s.revenue),
    })),
    conversionData: conversionData.map(c => ({
      ...c,
      conversionRate: Number(c.conversionRate.toFixed(2)),
    })),
  };
}


// ========== BUNDLES ==========

export async function createBundle(data: {
  sellerId: number;
  title: string;
  description?: string;
  discountPercentage: number;
  coverImageUrl?: string;
  productIds: number[];
  status?: 'draft' | 'published' | 'archived';
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const { productIds, ...bundleData } = data;

  // Create bundle
  const result = await db.insert(bundles).values(bundleData);
  const bundleId = Number(result[0].insertId);

  // Add products to bundle
  for (const productId of productIds) {
    await db.insert(bundleProducts).values({
      bundleId,
      productId,
    });
  }

  return bundleId;
}

export async function getBundleById(id: number) {
  const db = await getDb();
  if (!db) return null;

  const bundleResult = await db.select().from(bundles).where(eq(bundles.id, id)).limit(1);
  if (bundleResult.length === 0) return null;

  const bundle = bundleResult[0];

  // Get products in bundle
  const bundleProductsResult = await db
    .select({
      product: products,
    })
    .from(bundleProducts)
    .innerJoin(products, eq(bundleProducts.productId, products.id))
    .where(eq(bundleProducts.bundleId, id));

  const bundleProductsList = bundleProductsResult.map(bp => bp.product);

  // Calculate total price and discounted price
  const totalPrice = bundleProductsList.reduce((sum, p) => sum + p.price, 0);
  const discountedPrice = Math.round(totalPrice * (1 - bundle.discountPercentage / 100));

  return {
    ...bundle,
    products: bundleProductsList,
    totalPrice,
    discountedPrice,
    savings: totalPrice - discountedPrice,
  };
}

export async function getBundlesBySeller(sellerId: number) {
  const db = await getDb();
  if (!db) return [];

  const sellerBundles = await db.select().from(bundles).where(eq(bundles.sellerId, sellerId));

  const bundlesWithProducts = await Promise.all(
    sellerBundles.map(async (bundle) => {
      const bundleData = await getBundleById(bundle.id);
      return bundleData;
    })
  );

  return bundlesWithProducts.filter(b => b !== null);
}

export async function getPublishedBundles(limit = 20) {
  const db = await getDb();
  if (!db) return [];

  const publishedBundles = await db
    .select()
    .from(bundles)
    .where(eq(bundles.status, 'published'))
    .limit(limit);

  const bundlesWithProducts = await Promise.all(
    publishedBundles.map(async (bundle) => {
      const bundleData = await getBundleById(bundle.id);
      return bundleData;
    })
  );

  return bundlesWithProducts.filter(b => b !== null);
}

export async function updateBundle(id: number, data: {
  title?: string;
  description?: string;
  discountPercentage?: number;
  coverImageUrl?: string;
  status?: 'draft' | 'published' | 'archived';
  productIds?: number[];
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const { productIds, ...updateData } = data;

  // Update bundle
  if (Object.keys(updateData).length > 0) {
    await db.update(bundles).set(updateData).where(eq(bundles.id, id));
  }

  // Update products if provided
  if (productIds) {
    // Remove all existing products
    await db.delete(bundleProducts).where(eq(bundleProducts.bundleId, id));

    // Add new products
    for (const productId of productIds) {
      await db.insert(bundleProducts).values({
        bundleId: id,
        productId,
      });
    }
  }
}

export async function deleteBundle(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Delete bundle products first
  await db.delete(bundleProducts).where(eq(bundleProducts.bundleId, id));

  // Delete bundle
  await db.delete(bundles).where(eq(bundles.id, id));
}


// ========== SELLER STOREFRONT ==========

export async function getSellerBySlug(slug: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(users).where(eq(users.storefrontSlug, slug)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getSellerStorefrontData(sellerId: number) {
  const db = await getDb();
  if (!db) return null;

  // Get seller info
  const seller = await getUserById(sellerId);
  if (!seller) return null;

  // Get seller's published products
  const sellerProducts = await db
    .select()
    .from(products)
    .where(and(eq(products.sellerId, sellerId), eq(products.status, 'published')))
    .orderBy(desc(products.createdAt));

  // Calculate total sales
  const totalSales = sellerProducts.reduce((sum, p) => sum + p.salesCount, 0);

  // Calculate average rating across all seller's products
  const reviewsResult = await db
    .select({
      avgRating: sql<number>`AVG(${reviews.rating})`,
      totalReviews: sql<number>`COUNT(${reviews.id})`,
    })
    .from(reviews)
    .innerJoin(products, eq(reviews.productId, products.id))
    .where(eq(products.sellerId, sellerId));

  const avgRating = reviewsResult[0]?.avgRating || 0;
  const totalReviews = reviewsResult[0]?.totalReviews || 0;

  return {
    seller,
    products: sellerProducts,
    stats: {
      totalSales,
      totalProducts: sellerProducts.length,
      averageRating: Number(avgRating),
      totalReviews: Number(totalReviews),
    },
  };
}

export async function updateSellerStorefrontSlug(userId: number, slug: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Check if slug is already taken
  const existing = await db.select().from(users).where(eq(users.storefrontSlug, slug)).limit(1);
  if (existing.length > 0 && existing[0].id !== userId) {
    throw new Error("Este slug já está em uso. Por favor, escolha outro.");
  }

  await db.update(users).set({ storefrontSlug: slug }).where(eq(users.id, userId));
}

export function generateSlugFromName(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD') // Decompose accented characters
    .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
    .replace(/[^a-z0-9]+/g, '-') // Replace non-alphanumeric with hyphens
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
}


// ========== SHOPPING CART ==========

export async function getOrCreateCart(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const existing = await db.select().from(carts).where(eq(carts.userId, userId)).limit(1);
  
  if (existing.length > 0) {
    return existing[0];
  }

  const [newCart] = await db.insert(carts).values({ userId });
  return { id: newCart.insertId, userId, createdAt: new Date(), updatedAt: new Date() };
}

export async function addToCart(userId: number, productId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const cart = await getOrCreateCart(userId);

  // Check if item already in cart
  const existing = await db
    .select()
    .from(cartItems)
    .where(and(eq(cartItems.cartId, cart.id), eq(cartItems.productId, productId)))
    .limit(1);

  if (existing.length > 0) {
    // Update quantity
    await db
      .update(cartItems)
      .set({ quantity: existing[0].quantity + 1 })
      .where(eq(cartItems.id, existing[0].id));
  } else {
    // Add new item
    await db.insert(cartItems).values({
      cartId: cart.id,
      productId,
      quantity: 1,
    });
  }
}

export async function removeFromCart(userId: number, productId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const cart = await getOrCreateCart(userId);

  await db
    .delete(cartItems)
    .where(and(eq(cartItems.cartId, cart.id), eq(cartItems.productId, productId)));
}

export async function getCartItems(userId: number) {
  const db = await getDb();
  if (!db) return [];

  const cart = await getOrCreateCart(userId);

  const items = await db
    .select({
      id: cartItems.id,
      productId: cartItems.productId,
      quantity: cartItems.quantity,
      product: products,
    })
    .from(cartItems)
    .innerJoin(products, eq(cartItems.productId, products.id))
    .where(eq(cartItems.cartId, cart.id));

  return items;
}

export async function clearCart(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const cart = await getOrCreateCart(userId);
  await db.delete(cartItems).where(eq(cartItems.cartId, cart.id));
}

export async function getCartCount(userId: number) {
  const db = await getDb();
  if (!db) return 0;

  const cart = await getOrCreateCart(userId);
  const result = await db
    .select({ count: sql<number>`COUNT(*)` })
    .from(cartItems)
    .where(eq(cartItems.cartId, cart.id));

  return Number(result[0]?.count || 0);
}


// ========== NOTIFICATIONS ==========

export async function createNotification(notification: {
  userId: number;
  type: "new_sale" | "new_review" | "seller_response" | "purchase_confirmation";
  title: string;
  message: string;
  relatedId?: number;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(notifications).values(notification);
}

export async function getUserNotifications(userId: number, limit = 50) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(notifications)
    .where(eq(notifications.userId, userId))
    .orderBy(desc(notifications.createdAt))
    .limit(limit);
}

export async function getUnreadNotificationCount(userId: number) {
  const db = await getDb();
  if (!db) return 0;

  const result = await db
    .select({ count: sql<number>`COUNT(*)` })
    .from(notifications)
    .where(and(eq(notifications.userId, userId), eq(notifications.isRead, 0)));

  return Number(result[0]?.count || 0);
}

export async function markNotificationAsRead(notificationId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .update(notifications)
    .set({ isRead: 1 })
    .where(eq(notifications.id, notificationId));
}

export async function markAllNotificationsAsRead(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .update(notifications)
    .set({ isRead: 1 })
    .where(and(eq(notifications.userId, userId), eq(notifications.isRead, 0)));
}

export async function deleteNotification(notificationId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(notifications).where(eq(notifications.id, notificationId));
}

// ========== FAVORITES/WISHLIST ==========

export async function addToFavorites(userId: number, productId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Check if already favorited
  const existing = await db
    .select()
    .from(favorites)
    .where(and(eq(favorites.userId, userId), eq(favorites.productId, productId)))
    .limit(1);

  if (existing.length > 0) {
    throw new Error("Produto já está nos favoritos");
  }

  await db.insert(favorites).values({ userId, productId });
}

export async function removeFromFavorites(userId: number, productId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .delete(favorites)
    .where(and(eq(favorites.userId, userId), eq(favorites.productId, productId)));
}

export async function getUserFavorites(userId: number) {
  const db = await getDb();
  if (!db) return [];

  const result = await db
    .select({
      id: favorites.id,
      productId: favorites.productId,
      createdAt: favorites.createdAt,
      product: products,
    })
    .from(favorites)
    .innerJoin(products, eq(favorites.productId, products.id))
    .where(eq(favorites.userId, userId))
    .orderBy(desc(favorites.createdAt));

  return result;
}

export async function isFavorited(userId: number, productId: number) {
  const db = await getDb();
  if (!db) return false;

  const result = await db
    .select()
    .from(favorites)
    .where(and(eq(favorites.userId, userId), eq(favorites.productId, productId)))
    .limit(1);

  return result.length > 0;
}

export async function getFavoritesCount(userId: number) {
  const db = await getDb();
  if (!db) return 0;

  const result = await db
    .select({ count: sql<number>`COUNT(*)` })
    .from(favorites)
    .where(eq(favorites.userId, userId));

  return Number(result[0]?.count || 0);
}


// ===== ADMIN FUNCTIONS =====

export async function getPendingProducts() {
  const db = await getDb();
  if (!db) return [];
  
  const results = await db
    .select()
    .from(products)
    .where(eq(products.moderationStatus, "pending"))
    .orderBy(desc(products.createdAt));
  
  return results;
}

export async function moderateProduct(productId: number, status: "approved" | "rejected", moderatorId: number, rejectionReason?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db
    .update(products)
    .set({
      moderationStatus: status,
      moderatedBy: moderatorId,
      moderatedAt: new Date(),
      rejectionReason: rejectionReason || null,
    })
    .where(eq(products.id, productId));
}

export async function getAllUsers(limit: number = 100, offset: number = 0) {
  const db = await getDb();
  if (!db) return [];
  
  const results = await db
    .select()
    .from(users)
    .limit(limit)
    .offset(offset)
    .orderBy(desc(users.createdAt));
  
  return results;
}

export async function getMarketplaceStats() {
  const db = await getDb();
  if (!db) return null;
  
  const [totalUsers] = await db.select({ count: sql<number>`count(*)` }).from(users);
  const [totalProducts] = await db.select({ count: sql<number>`count(*)` }).from(products);
  const [totalSales] = await db.select({ count: sql<number>`count(*)` }).from(purchases);
  const [totalRevenue] = await db.select({ sum: sql<number>`sum(${purchases.amount})` }).from(purchases);
  const [pendingModeration] = await db
    .select({ count: sql<number>`count(*)` })
    .from(products)
    .where(eq(products.moderationStatus, "pending"));
  
  return {
    totalUsers: totalUsers.count,
    totalProducts: totalProducts.count,
    totalSales: totalSales.count,
    totalRevenue: totalRevenue.sum || 0,
    pendingModeration: pendingModeration.count,
  };
}

export async function getMarketplaceSetting(key: string) {
  const db = await getDb();
  if (!db) return null;
  
  const [result] = await db
    .select()
    .from(marketplaceSettings)
    .where(eq(marketplaceSettings.key, key))
    .limit(1);
  
  return result;
}

export async function updateMarketplaceSetting(key: string, value: string, updatedBy: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const existing = await getMarketplaceSetting(key);
  
  if (existing) {
    await db
      .update(marketplaceSettings)
      .set({ value, updatedBy, updatedAt: new Date() })
      .where(eq(marketplaceSettings.key, key));
  } else {
    await db.insert(marketplaceSettings).values({ key, value, updatedBy });
  }
}

// ===== SEARCH FUNCTIONS =====

export async function saveSearchHistory(userId: number, query: string, filters: string, resultsCount: number) {
  const db = await getDb();
  if (!db) return;
  
  await db.insert(searchHistory).values({
    userId,
    query,
    filters,
    resultsCount,
  });
}

export async function getSearchHistory(userId: number, limit: number = 10) {
  const db = await getDb();
  if (!db) return [];
  
  const results = await db
    .select()
    .from(searchHistory)
    .where(eq(searchHistory.userId, userId))
    .orderBy(desc(searchHistory.createdAt))
    .limit(limit);
  
  return results;
}

export async function saveSearch(userId: number, name: string, query: string, filters: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(savedSearches).values({
    userId,
    name,
    query,
    filters,
  });
}

export async function getSavedSearches(userId: number) {
  const db = await getDb();
  if (!db) return [];
  
  const results = await db
    .select()
    .from(savedSearches)
    .where(eq(savedSearches.userId, userId))
    .orderBy(desc(savedSearches.createdAt));
  
  return results;
}

export async function deleteSavedSearch(id: number, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db
    .delete(savedSearches)
    .where(and(eq(savedSearches.id, id), eq(savedSearches.userId, userId)));
}


// Admin - Seller Management
export async function getAllSellers() {
  const db = await getDb();
  if (!db) return [];
  
  const sellers = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      storefrontSlug: users.storefrontSlug,
      storeName: users.storeName,
      createdAt: users.createdAt,
    })
    .from(users)
    .where(or(eq(users.accountType, "seller"), eq(users.accountType, "both")));
  
  // Get product count and total sales for each seller
  const sellersWithStats = await Promise.all(
    sellers.map(async (seller) => {
      const productCount = await db
        .select({ count: sql<number>`count(*)` })
        .from(products)
        .where(eq(products.sellerId, seller.id));
      
      const salesData = await db
        .select({
          totalSales: sql<number>`count(*)`,
          totalRevenue: sql<number>`sum(${purchases.amount})`,
        })
        .from(purchases)
        .where(eq(purchases.sellerId, seller.id));
      
      return {
        ...seller,
        productCount: productCount[0]?.count || 0,
        totalSales: salesData[0]?.totalSales || 0,
        totalRevenue: salesData[0]?.totalRevenue || 0,
      };
    })
  );
  
  return sellersWithStats;
}

// Admin - Sales Reports
export async function getSalesReport(period: "day" | "week" | "month" | "all") {
  const db = await getDb();
  if (!db) return { sales: [], totalRevenue: 0, totalSales: 0 };
  
  let dateFilter;
  const now = new Date();
  
  switch (period) {
    case "day":
      dateFilter = sql`${purchases.purchasedAt} >= DATE_SUB(NOW(), INTERVAL 1 DAY)`;
      break;
    case "week":
      dateFilter = sql`${purchases.purchasedAt} >= DATE_SUB(NOW(), INTERVAL 7 DAY)`;
      break;
    case "month":
      dateFilter = sql`${purchases.purchasedAt} >= DATE_SUB(NOW(), INTERVAL 30 DAY)`;
      break;
    default:
      dateFilter = sql`1=1`;
  }
  
  const sales = await db
    .select({
      date: sql<string>`DATE(${purchases.purchasedAt})`,
      count: sql<number>`count(*)`,
      revenue: sql<number>`sum(${purchases.amount})`,
    })
    .from(purchases)
    .where(dateFilter)
    .groupBy(sql`DATE(${purchases.purchasedAt})`)
    .orderBy(sql`DATE(${purchases.purchasedAt}) DESC`);
  
  const totals = await db
    .select({
      totalSales: sql<number>`count(*)`,
      totalRevenue: sql<number>`sum(${purchases.amount})`,
      totalCommission: sql<number>`sum(${purchases.commissionAmount})`,
      totalSellerAmount: sql<number>`sum(${purchases.sellerAmount})`,
    })
    .from(purchases)
    .where(dateFilter);
  
  return {
    sales,
    totalRevenue: totals[0]?.totalRevenue || 0,
    totalSales: totals[0]?.totalSales || 0,
    totalCommission: totals[0]?.totalCommission || 0,
    totalSellerAmount: totals[0]?.totalSellerAmount || 0,
  };
}

// Admin - Top Products
export async function getTopProducts(limit: number = 10) {
  const db = await getDb();
  if (!db) return [];
  
  const topProducts = await db
    .select({
      id: products.id,
      title: products.title,
      coverImageUrl: products.coverImageUrl,
      price: products.price,
      sellerId: products.sellerId,
      salesCount: sql<number>`count(${purchases.id})`,
      revenue: sql<number>`sum(${purchases.amount})`,
    })
    .from(products)
    .leftJoin(purchases, eq(purchases.productId, products.id))
    .groupBy(products.id)
    .orderBy(sql`count(${purchases.id}) DESC`)
    .limit(limit);
  
  return topProducts;
}

// Admin - User Growth Stats
export async function getUserGrowthStats() {
  const db = await getDb();
  if (!db) return [];
  
  const growth = await db
    .select({
      date: sql<string>`DATE(${users.createdAt})`,
      count: sql<number>`count(*)`,
    })
    .from(users)
    .where(sql`${users.createdAt} >= DATE_SUB(NOW(), INTERVAL 30 DAY)`)
    .groupBy(sql`DATE(${users.createdAt})`)
    .orderBy(sql`DATE(${users.createdAt}) ASC`);
  
  return growth;
}
