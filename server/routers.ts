import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { TRPCError } from "@trpc/server";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { storagePut } from "./storage";
import * as db from "./db";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  categories: router({
    list: publicProcedure.query(() => db.getAllCategories()),
  }),

  products: router({
    list: publicProcedure
      .input(z.object({ limit: z.number().optional() }).optional())
      .query(({ input }) => db.getPublishedProducts(input?.limit)),
    
    search: protectedProcedure
      .input(z.object({
        query: z.string().optional(),
        educationLevel: z.string().optional(),
        specificGrade: z.string().optional(),
        subject: z.string().optional(),
        resourceType: z.string().optional(),
        minPrice: z.number().optional(),
        maxPrice: z.number().optional(),
        bnccCompetencies: z.array(z.string()).optional(),
        experienceFields: z.array(z.string()).optional(),
        themes: z.array(z.string()).optional(),
        sortBy: z.enum(["recent", "popular", "price_asc", "price_desc"]).optional(),
        onlyFree: z.boolean().optional(),
        limit: z.number().optional(),
        offset: z.number().optional(),
      }))
      .query(async ({ input, ctx }) => {
        const results = await db.searchProducts(input);
        
        // Save search history
        if (input.query || Object.keys(input).length > 2) {
          const filtersJson = JSON.stringify(input);
          await db.saveSearchHistory(ctx.user.id, input.query || '', filtersJson, results.length);
        }
        
        return results;
      }),
    
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const product = await db.getProductById(input.id);
        if (product) {
          await db.incrementProductView(input.id);
        }
        return product;
      }),
    
    getBySeller: publicProcedure
      .input(z.object({ sellerId: z.number() }))
      .query(({ input }) => db.getProductsBySeller(input.sellerId)),
    
    myProducts: protectedProcedure
      .query(({ ctx }) => db.getProductsBySeller(ctx.user.id)),
    
    create: protectedProcedure
      .input(z.object({
        title: z.string().min(1),
        description: z.string().min(1),
        price: z.number().min(0),
        coverImageUrl: z.string().optional(),
        categoryId: z.number().optional(),
        gradeLevel: z.string().optional(),
        specificGrade: z.string().optional(),
        subject: z.string().optional(),
        resourceType: z.string().optional(),
        pageCount: z.number().optional(),
        fileType: z.string(),
        fileUrl: z.string(),
        fileKey: z.string(),
        fileSize: z.number().optional(),
        previewFileUrl: z.string().optional(),
        previewFileKey: z.string().optional(),
        previewFileSize: z.number().optional(),
        previewUrls: z.string().optional(),
        status: z.enum(["draft", "published", "archived"]).default("draft"),
      }))
      .mutation(async ({ ctx, input }) => {
        const productId = await db.createProduct({
          ...input,
          sellerId: ctx.user.id,
        });
        return { id: productId };
      }),
    
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        description: z.string().optional(),
        price: z.number().optional(),
        coverImageUrl: z.string().optional(),
        categoryId: z.number().optional(),
        gradeLevel: z.string().optional(),
        subject: z.string().optional(),
        pageCount: z.number().optional(),
        status: z.enum(["draft", "published", "archived"]).optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const { id, ...updates } = input;
        const product = await db.getProductById(id);
        if (!product || product.sellerId !== ctx.user.id) {
          throw new Error("Produto não encontrado ou sem permissão");
        }
        await db.updateProduct(id, updates);
        return { success: true };
      }),
  }),

  user: router({
    updateAccountType: protectedProcedure
      .input(z.object({ accountType: z.enum(["buyer", "seller", "both"]) }))
      .mutation(async ({ ctx, input }) => {
        await db.updateUserAccountType(ctx.user.id, input.accountType);
        return { success: true };
      }),
    
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => db.getUserById(input.id)),
    
    getBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(({ input }) => db.getUserBySlug(input.slug)),
  }),

  purchases: router({
    myPurchases: protectedProcedure
      .query(({ ctx }) => db.getPurchasesByBuyer(ctx.user.id)),
    
    checkPurchased: protectedProcedure
      .input(z.object({ productId: z.number() }))
      .query(({ ctx, input }) => db.checkUserPurchased(ctx.user.id, input.productId)),
  }),

  reviews: router({
    getByProduct: publicProcedure
      .input(z.object({ productId: z.number() }))
      .query(({ input }) => db.getReviewsByProduct(input.productId)),

    create: protectedProcedure
      .input(z.object({
        productId: z.number(),
        rating: z.number().min(1).max(5),
        comment: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        // Check if user has purchased this product
        const hasPurchased = await db.checkUserPurchased(ctx.user.id, input.productId);
        if (!hasPurchased) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "Você precisa comprar este produto antes de avaliá-lo",
          });
        }

        // Check if user already reviewed this product
        const existingReview = await db.getUserReviewForProduct(ctx.user.id, input.productId);
        if (existingReview) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "Você já avaliou este produto",
          });
        }

        const reviewId = await db.createReview({
          buyerId: ctx.user.id,
          productId: input.productId,
          rating: input.rating,
          comment: input.comment || null,
        });
        return { success: true, reviewId };
      }),

    getStats: publicProcedure
      .input(z.object({ productId: z.number() }))
      .query(async ({ input }) => {
        const stats = await db.getProductReviewStats(input.productId);
        return stats;
      }),

    canUserReview: protectedProcedure
      .input(z.object({ productId: z.number() }))
      .query(async ({ ctx, input }) => {
        const hasPurchased = await db.checkUserPurchased(ctx.user.id, input.productId);
        if (!hasPurchased) return { canReview: false, reason: "not_purchased" };
        
        const existingReview = await db.getUserReviewForProduct(ctx.user.id, input.productId);
        if (existingReview) return { canReview: false, reason: "already_reviewed" };
        
        return { canReview: true };
      }),

    getSellerReviews: protectedProcedure
      .query(({ ctx }) => db.getReviewsBySellerProducts(ctx.user.id)),

    getSellerStats: protectedProcedure
      .query(({ ctx }) => db.getSellerReviewStats(ctx.user.id)),

    addSellerResponse: protectedProcedure
      .input(z.object({
        reviewId: z.number(),
        response: z.string().min(1).max(1000),
      }))
      .mutation(async ({ ctx, input }) => {
        await db.addSellerResponse(input.reviewId, ctx.user.id, input.response);
        return { success: true };
      }),
  }),

  cart: router({
    getItems: protectedProcedure.query(async ({ ctx }) => {
      return db.getCartItems(ctx.user.id);
    }),

    getCount: protectedProcedure.query(async ({ ctx }) => {
      return { count: await db.getCartCount(ctx.user.id) };
    }),

    addItem: protectedProcedure
      .input(z.object({ productId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        await db.addToCart(ctx.user.id, input.productId);
        return { success: true };
      }),

    removeItem: protectedProcedure
      .input(z.object({ productId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        await db.removeFromCart(ctx.user.id, input.productId);
        return { success: true };
      }),

    clear: protectedProcedure.mutation(async ({ ctx }) => {
      await db.clearCart(ctx.user.id);
      return { success: true };
    }),

    checkout: protectedProcedure.mutation(async ({ ctx }) => {
      const items = await db.getCartItems(ctx.user.id);
      
      if (items.length === 0) {
        throw new Error('Carrinho vazio');
      }

      // Get current commission rate from marketplace settings
      const commissionSetting = await db.getMarketplaceSetting('commissionPercentage');
      const commissionRate = commissionSetting ? parseInt(commissionSetting.value) : 0;

      // Create purchases for all items with commission calculation
      for (const item of items) {
        const amount = item.product.price;
        const commissionAmount = Math.floor((amount * commissionRate) / 100);
        const sellerAmount = amount - commissionAmount;

        await db.createPurchase({
          buyerId: ctx.user.id,
          sellerId: item.product.sellerId,
          productId: item.productId,
          amount,
          commissionRate,
          commissionAmount,
          sellerAmount,
        });
      }

      // Clear cart after checkout
      await db.clearCart(ctx.user.id);

      return { success: true, itemCount: items.length };
    }),
  }),

  notifications: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return db.getUserNotifications(ctx.user.id);
    }),

    unreadCount: protectedProcedure.query(async ({ ctx }) => {
      return { count: await db.getUnreadNotificationCount(ctx.user.id) };
    }),

    markAsRead: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.markNotificationAsRead(input.id);
        return { success: true };
      }),

    markAllAsRead: protectedProcedure.mutation(async ({ ctx }) => {
      await db.markAllNotificationsAsRead(ctx.user.id);
      return { success: true };
    }),

    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteNotification(input.id);
        return { success: true };
      }),
  }),

  favorites: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return db.getUserFavorites(ctx.user.id);
    }),

    count: protectedProcedure.query(async ({ ctx }) => {
      return { count: await db.getFavoritesCount(ctx.user.id) };
    }),

    isFavorited: protectedProcedure
      .input(z.object({ productId: z.number() }))
      .query(async ({ ctx, input }) => {
        return { isFavorited: await db.isFavorited(ctx.user.id, input.productId) };
      }),

    add: protectedProcedure
      .input(z.object({ productId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        await db.addToFavorites(ctx.user.id, input.productId);
        return { success: true };
      }),

    remove: protectedProcedure
      .input(z.object({ productId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        await db.removeFromFavorites(ctx.user.id, input.productId);
        return { success: true };
      }),
  }),

  storefront: router({
    getBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        const seller = await db.getSellerBySlug(input.slug);
        if (!seller) {
          throw new Error('Loja não encontrada');
        }
        return db.getSellerStorefrontData(seller.id);
      }),

    updateSlug: protectedProcedure
      .input(z.object({ slug: z.string().min(3).max(100) }))
      .mutation(async ({ ctx, input }) => {
        // Validate slug format
        const slugRegex = /^[a-z0-9-]+$/;
        if (!slugRegex.test(input.slug)) {
          throw new Error('O slug deve conter apenas letras minúsculas, números e hífens');
        }

        await db.updateSellerStorefrontSlug(ctx.user.id, input.slug);
        return { success: true };
      }),

    generateSlug: protectedProcedure
      .input(z.object({ name: z.string() }))
      .query(({ input }) => {
        return { slug: db.generateSlugFromName(input.name) };
      }),
  }),

  seller: router({
    updateProfile: protectedProcedure
      .input(z.object({
        storeName: z.string().max(200).optional(),
        bio: z.string().max(2000).optional(),
        specialties: z.array(z.string()).optional(),
        profileImageUrl: z.string().url().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        await db.updateSellerProfile(ctx.user.id, input);
        return { success: true };
      }),

    getProfile: protectedProcedure
      .query(({ ctx }) => db.getSellerProfile(ctx.user.id)),

    getPublicProfile: publicProcedure
      .input(z.object({ sellerId: z.number() }))
      .query(({ input }) => db.getSellerProfile(input.sellerId)),

    getAnalytics: protectedProcedure
      .input(z.object({
        period: z.enum(['day', 'week', 'month', 'all']).default('all'),
      }))
      .query(({ ctx, input }) => db.getSellerAnalytics(ctx.user.id, input.period)),
  }),

  bundles: router({
    create: protectedProcedure
      .input(z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        discountPercentage: z.number().min(0).max(100),
        coverImageUrl: z.string().optional(),
        productIds: z.array(z.number()).min(2),
        status: z.enum(['draft', 'published', 'archived']).default('draft'),
      }))
      .mutation(async ({ ctx, input }) => {
        // Verify all products belong to the seller
        const sellerProducts = await db.getProductsBySeller(ctx.user.id);
        const sellerProductIds = sellerProducts.map(p => p.id);
        const invalidProducts = input.productIds.filter(id => !sellerProductIds.includes(id));
        
        if (invalidProducts.length > 0) {
          throw new Error('Você só pode criar bundles com seus próprios produtos');
        }

        const bundleId = await db.createBundle({
          ...input,
          sellerId: ctx.user.id,
        });
        return { id: bundleId };
      }),

    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => db.getBundleById(input.id)),

    myBundles: protectedProcedure
      .query(({ ctx }) => db.getBundlesBySeller(ctx.user.id)),

    list: publicProcedure
      .input(z.object({ limit: z.number().optional() }))
      .query(({ input }) => db.getPublishedBundles(input.limit)),

    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        description: z.string().optional(),
        discountPercentage: z.number().min(0).max(100).optional(),
        coverImageUrl: z.string().optional(),
        productIds: z.array(z.number()).min(2).optional(),
        status: z.enum(['draft', 'published', 'archived']).optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const { id, ...updates } = input;
        const bundle = await db.getBundleById(id);
        
        if (!bundle || bundle.sellerId !== ctx.user.id) {
          throw new Error('Bundle não encontrado ou sem permissão');
        }

        // If updating products, verify they belong to seller
        if (updates.productIds) {
          const sellerProducts = await db.getProductsBySeller(ctx.user.id);
          const sellerProductIds = sellerProducts.map(p => p.id);
          const invalidProducts = updates.productIds.filter(id => !sellerProductIds.includes(id));
          
          if (invalidProducts.length > 0) {
            throw new Error('Você só pode incluir seus próprios produtos no bundle');
          }
        }

        await db.updateBundle(id, updates);
        return { success: true };
      }),

    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        const bundle = await db.getBundleById(input.id);
        
        if (!bundle || bundle.sellerId !== ctx.user.id) {
          throw new Error('Bundle não encontrado ou sem permissão');
        }

        await db.deleteBundle(input.id);
        return { success: true };
      }),
  }),

  search: router({
    suggestions: protectedProcedure
      .input(z.object({ query: z.string() }))
      .query(async ({ input, ctx }) => {
        // Get user's recent searches
        const history = await db.getSearchHistory(ctx.user.id, 5);
        const savedSearches = await db.getSavedSearches(ctx.user.id);
        
        // Filter suggestions based on current query
        const historySuggestions = history
          .filter(h => h.query.toLowerCase().includes(input.query.toLowerCase()))
          .map(h => ({ text: h.query, type: 'history' as const, count: h.resultsCount }));
        
        const savedSuggestions = savedSearches
          .filter(s => s.name.toLowerCase().includes(input.query.toLowerCase()) || 
                      (s.query && s.query.toLowerCase().includes(input.query.toLowerCase())))
          .map(s => ({ text: s.query || s.name, type: 'saved' as const, name: s.name }));
        
        return [...savedSuggestions, ...historySuggestions].slice(0, 5);
      }),
    
    saveSearch: protectedProcedure
      .input(z.object({
        name: z.string(),
        query: z.string().optional(),
        filters: z.string(),
      }))
      .mutation(async ({ input, ctx }) => {
        await db.saveSearch(ctx.user.id, input.name, input.query || '', input.filters);
        return { success: true };
      }),
    
    getSavedSearches: protectedProcedure.query(async ({ ctx }) => {
      return await db.getSavedSearches(ctx.user.id);
    }),
    
    deleteSavedSearch: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input, ctx }) => {
        await db.deleteSavedSearch(input.id, ctx.user.id);
        return { success: true };
      }),
    
    getHistory: protectedProcedure
      .input(z.object({ limit: z.number().default(10) }))
      .query(async ({ input, ctx }) => {
        return await db.getSearchHistory(ctx.user.id, input.limit);
      }),
  }),

  admin: router({
    getPendingProducts: protectedProcedure.use(({ ctx, next }) => {
      if (ctx.user.role !== 'admin') {
        throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
      }
      return next({ ctx });
    }).query(async () => {
      return await db.getPendingProducts();
    }),
    moderateProduct: protectedProcedure.use(({ ctx, next }) => {
      if (ctx.user.role !== 'admin') {
        throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
      }
      return next({ ctx });
    })
      .input(z.object({
        productId: z.number(),
        status: z.enum(["approved", "rejected"]),
        rejectionReason: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        await db.moderateProduct(input.productId, input.status, ctx.user.id, input.rejectionReason);
        return { success: true };
      }),
    getStats: protectedProcedure.use(({ ctx, next }) => {
      if (ctx.user.role !== 'admin') {
        throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
      }
      return next({ ctx });
    }).query(async () => {
      return await db.getMarketplaceStats();
    }),
    getAllUsers: protectedProcedure.use(({ ctx, next }) => {
      if (ctx.user.role !== 'admin') {
        throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
      }
      return next({ ctx });
    })
      .input(z.object({
        limit: z.number().default(100),
        offset: z.number().default(0),
      }))
      .query(async ({ input }) => {
        return await db.getAllUsers(input.limit, input.offset);
      }),
    getCommission: protectedProcedure.use(({ ctx, next }) => {
      if (ctx.user.role !== 'admin') {
        throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
      }
      return next({ ctx });
    }).query(async () => {
      const setting = await db.getMarketplaceSetting('commission_percentage');
      return { percentage: setting ? parseInt(setting.value) : 10 };
    }),
    updateCommission: protectedProcedure.use(({ ctx, next }) => {
      if (ctx.user.role !== 'admin') {
        throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
      }
      return next({ ctx });
    })
      .input(z.object({ percentage: z.number().min(0).max(100) }))
      .mutation(async ({ input, ctx }) => {
        await db.updateMarketplaceSetting('commission_percentage', input.percentage.toString(), ctx.user.id);
        return { success: true };
      }),
    getAllSellers: protectedProcedure.use(({ ctx, next }) => {
      if (ctx.user.role !== 'admin') {
        throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
      }
      return next({ ctx });
    }).query(async () => {
      return await db.getAllSellers();
    }),
    getSalesReport: protectedProcedure.use(({ ctx, next }) => {
      if (ctx.user.role !== 'admin') {
        throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
      }
      return next({ ctx });
    })
      .input(z.object({
        period: z.enum(["day", "week", "month", "all"]).default("month"),
      }))
      .query(async ({ input }) => {
        return await db.getSalesReport(input.period);
      }),
    getTopProducts: protectedProcedure.use(({ ctx, next }) => {
      if (ctx.user.role !== 'admin') {
        throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
      }
      return next({ ctx });
    })
      .input(z.object({
        limit: z.number().default(10),
      }))
      .query(async ({ input }) => {
        return await db.getTopProducts(input.limit);
      }),
    getUserGrowthStats: protectedProcedure.use(({ ctx, next }) => {
      if (ctx.user.role !== 'admin') {
        throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
      }
      return next({ ctx });
    }).query(async () => {
      return await db.getUserGrowthStats();
    }),
  }),

  upload: router({
    file: protectedProcedure
      .input(z.object({
        fileName: z.string(),
        fileData: z.string(), // base64 encoded
        contentType: z.string(),
        folder: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        // Decode base64
        const buffer = Buffer.from(input.fileData, 'base64');
        const fileSize = buffer.length;
        
        // Validate file size (50MB limit)
        const MAX_SIZE = 50 * 1024 * 1024; // 50MB
        if (fileSize > MAX_SIZE) {
          throw new Error('Arquivo muito grande. Tamanho máximo: 50MB');
        }
        
        // Generate unique file key
        const timestamp = Date.now();
        const randomSuffix = Math.random().toString(36).substring(7);
        const folder = input.folder || 'products';
        const fileKey = `${folder}/${ctx.user.id}-${timestamp}-${randomSuffix}-${input.fileName}`;
        
        // Upload to S3
        const { url } = await storagePut(fileKey, buffer, input.contentType);
        
        return {
          url,
          key: fileKey,
          size: fileSize,
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
