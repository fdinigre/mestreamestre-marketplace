import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { TRPCError } from "@trpc/server";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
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
    
    search: publicProcedure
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
        limit: z.number().optional(),
        offset: z.number().optional(),
      }))
      .query(({ input }) => db.searchProducts(input)),
    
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
        subject: z.string().optional(),
        pageCount: z.number().optional(),
        fileType: z.string(),
        fileUrl: z.string(),
        fileKey: z.string(),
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
});

export type AppRouter = typeof appRouter;
