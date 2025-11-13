import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  accountType: mysqlEnum("accountType", ["buyer", "seller", "both"]),
  // Seller profile fields
  profileImageUrl: varchar("profileImageUrl", { length: 500 }),
  followerCount: int("followerCount").default(0).notNull(),
  bio: text("bio"),
  specialties: text("specialties"), // JSON array of specialties
  storeName: varchar("storeName", { length: 200 }),
  storefrontSlug: varchar("storefrontSlug", { length: 100 }).unique(), // URL-friendly slug for public storefront
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Categories for educational resources
export const categories = mysqlTable("categories", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Category = typeof categories.$inferSelect;
export type InsertCategory = typeof categories.$inferInsert;

// Products/Resources sold by teachers
export const products = mysqlTable("products", {
  id: int("id").autoincrement().primaryKey(),
  sellerId: int("sellerId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  price: int("price").notNull(),
  coverImageUrl: varchar("coverImageUrl", { length: 500 }), // Primary cover image (backward compatibility)
  coverImages: text("coverImages"), // JSON array of multiple cover image URLs
  categoryId: int("categoryId"),
  
  // Classificação educacional
  educationLevel: mysqlEnum("educationLevel", [
    "educacao_infantil",
    "fundamental_anos_iniciais",
    "fundamental_anos_finais",
    "ensino_medio",
    "eja",
    "educacao_especial"
  ]),
  specificGrade: varchar("specificGrade", { length: 50 }), // "1_ano", "2_ano", etc.
  subject: varchar("subject", { length: 100 }),
  
  // Competências BNCC (JSON array de IDs)
  bnccCompetencies: text("bnccCompetencies"), // JSON: ["conhecimento", "pensamento_critico", ...]
  
  // Campos de Experiência (Educação Infantil)
  experienceFields: text("experienceFields"), // JSON: ["o_eu_o_outro", "corpo_gestos", ...]
  
  // Tipo de recurso
  resourceType: varchar("resourceType", { length: 100 }), // "atividades", "planos_aula", "jogos", etc.
  
  // Temas transversais
  themes: text("themes"), // JSON: ["alfabetizacao", "meio_ambiente", ...]
  
  // Informações do arquivo
  gradeLevel: varchar("gradeLevel", { length: 100 }), // Mantido para compatibilidade
  pageCount: int("pageCount"),
  fileType: varchar("fileType", { length: 50 }).notNull(),
  fileUrl: varchar("fileUrl", { length: 500 }).notNull(),
  fileKey: varchar("fileKey", { length: 500 }).notNull(),
  fileSize: int("fileSize"), // Size in bytes
  
  // Preview file (free download)
  previewFileUrl: varchar("previewFileUrl", { length: 500 }),
  previewFileKey: varchar("previewFileKey", { length: 500 }),
  previewFileSize: int("previewFileSize"),
  
  previewUrls: text("previewUrls"),
  
  // Additional product metadata
  tags: text("tags"), // JSON array of tags
  hasAnswerKey: int("hasAnswerKey").default(0), // 0 = no, 1 = yes
  mainImageIndex: int("mainImageIndex").default(0), // Index of main image in coverImages array
  
  status: mysqlEnum("status", ["draft", "published", "archived"]).default("draft").notNull(),
  moderationStatus: mysqlEnum("moderationStatus", ["pending", "approved", "rejected"]).notNull().default("pending"),
  moderatedBy: int("moderatedBy"),
  moderatedAt: timestamp("moderatedAt"),
  rejectionReason: text("rejectionReason"),
  salesCount: int("salesCount").default(0).notNull(),
  viewCount: int("viewCount").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert;

// Purchases/Orders
export const purchases = mysqlTable("purchases", {
  id: int("id").autoincrement().primaryKey(),
  buyerId: int("buyerId").notNull(),
  productId: int("productId").notNull(),
  sellerId: int("sellerId").notNull(),
  amount: int("amount").notNull(), // Amount paid in cents
  commissionRate: int("commissionRate").notNull().default(0), // Commission percentage (e.g., 15 for 15%)
  commissionAmount: int("commissionAmount").notNull().default(0), // Commission in cents
  sellerAmount: int("sellerAmount").notNull().default(0), // Amount seller receives in cents
  status: mysqlEnum("status", ["pending", "completed", "refunded"]).default("pending").notNull(),
  purchasedAt: timestamp("purchasedAt").defaultNow().notNull(),
});

export type Purchase = typeof purchases.$inferSelect;
export type InsertPurchase = typeof purchases.$inferInsert;

// Reviews for products
export const reviews = mysqlTable("reviews", {
  id: int("id").autoincrement().primaryKey(),
  productId: int("productId").notNull(),
  buyerId: int("buyerId").notNull(),
  rating: int("rating").notNull(), // 1-5 stars
  comment: text("comment"),
  sellerResponse: text("sellerResponse"),
  sellerRespondedAt: timestamp("sellerRespondedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Review = typeof reviews.$inferSelect;
export type InsertReview = typeof reviews.$inferInsert;

// Bundles - groups of products sold together with discount
export const bundles = mysqlTable("bundles", {
  id: int("id").autoincrement().primaryKey(),
  sellerId: int("sellerId").notNull(),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description"),
  discountPercentage: int("discountPercentage").notNull(), // 0-100
  coverImageUrl: varchar("coverImageUrl", { length: 500 }),
  status: mysqlEnum("status", ["draft", "published", "archived"]).notNull().default("draft"),
  moderationStatus: mysqlEnum("moderationStatus", ["pending", "approved", "rejected"]).notNull().default("pending"),
  moderatedBy: int("moderatedBy"),
  moderatedAt: timestamp("moderatedAt"),
  rejectionReason: text("rejectionReason"),
  salesCount: int("salesCount").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Bundle = typeof bundles.$inferSelect;
export type InsertBundle = typeof bundles.$inferInsert;

// Bundle Products - relationship between bundles and products
export const bundleProducts = mysqlTable("bundle_products", {
  id: int("id").autoincrement().primaryKey(),
  bundleId: int("bundleId").notNull(),
  productId: int("productId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type BundleProduct = typeof bundleProducts.$inferSelect;
export type InsertBundleProduct = typeof bundleProducts.$inferInsert;

// Shopping cart
export const carts = mysqlTable("carts", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Cart = typeof carts.$inferSelect;
export type InsertCart = typeof carts.$inferInsert;

export const cartItems = mysqlTable("cart_items", {
  id: int("id").autoincrement().primaryKey(),
  cartId: int("cartId").notNull(),
  productId: int("productId").notNull(),
  quantity: int("quantity").notNull().default(1),
  addedAt: timestamp("addedAt").defaultNow().notNull(),
});

export type CartItem = typeof cartItems.$inferSelect;
export type InsertCartItem = typeof cartItems.$inferInsert;

// Notifications
export const notifications = mysqlTable("notifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  type: mysqlEnum("type", ["new_sale", "new_review", "seller_response", "purchase_confirmation"]).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message").notNull(),
  relatedId: int("relatedId"), // productId, reviewId, etc
  isRead: int("isRead").notNull().default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;

// Favorites/Wishlist
export const favorites = mysqlTable("favorites", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  productId: int("productId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Favorite = typeof favorites.$inferSelect;
export type InsertFavorite = typeof favorites.$inferInsert;


// Marketplace Settings - global configuration
export const marketplaceSettings = mysqlTable("marketplace_settings", {
  id: int("id").autoincrement().primaryKey(),
  key: varchar("key", { length: 100 }).notNull().unique(),
  value: text("value").notNull(),
  description: text("description"),
  updatedBy: int("updatedBy"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type MarketplaceSetting = typeof marketplaceSettings.$inferSelect;
export type InsertMarketplaceSetting = typeof marketplaceSettings.$inferInsert;

// Search History - track user searches
export const searchHistory = mysqlTable("search_history", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  query: varchar("query", { length: 500 }).notNull(),
  filters: text("filters"), // JSON of applied filters
  resultsCount: int("resultsCount").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SearchHistory = typeof searchHistory.$inferSelect;
export type InsertSearchHistory = typeof searchHistory.$inferInsert;

// Saved Searches - user-saved search filters
export const savedSearches = mysqlTable("saved_searches", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  name: varchar("name", { length: 200 }).notNull(),
  query: varchar("query", { length: 500 }),
  filters: text("filters").notNull(), // JSON of saved filters
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SavedSearch = typeof savedSearches.$inferSelect;
export type InsertSavedSearch = typeof savedSearches.$inferInsert;

// Follows - users following sellers
export const follows = mysqlTable("follows", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(), // follower
  sellerId: int("sellerId").notNull(), // seller being followed
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Follow = typeof follows.$inferSelect;
export type InsertFollow = typeof follows.$inferInsert;
