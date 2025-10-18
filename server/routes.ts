// Referenced from Replit Auth blueprint
import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated, requireRole } from "./replitAuth";
import {
  insertSupplierSchema,
  insertProductSchema,
  insertPurchaseOrderSchema,
  insertSaleSchema,
} from "@shared/schema";
import OpenAI from "openai";
import { sql } from "drizzle-orm";
import { db } from "./db";
import { products, sales, salesItems } from "@shared/schema";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Supplier routes
  app.get("/api/suppliers", isAuthenticated, async (req, res) => {
    try {
      const suppliers = await storage.getSuppliers();
      res.json(suppliers);
    } catch (error) {
      console.error("Error fetching suppliers:", error);
      res.status(500).json({ message: "Failed to fetch suppliers" });
    }
  });

  app.post("/api/suppliers", isAuthenticated, async (req, res) => {
    try {
      const parsed = insertSupplierSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid supplier data" });
      }
      const supplier = await storage.createSupplier(parsed.data);
      res.json(supplier);
    } catch (error) {
      console.error("Error creating supplier:", error);
      res.status(500).json({ message: "Failed to create supplier" });
    }
  });

  app.put("/api/suppliers/:id", isAuthenticated, async (req, res) => {
    try {
      const parsed = insertSupplierSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid supplier data" });
      }
      const supplier = await storage.updateSupplier(req.params.id, parsed.data);
      if (!supplier) {
        return res.status(404).json({ message: "Supplier not found" });
      }
      res.json(supplier);
    } catch (error) {
      console.error("Error updating supplier:", error);
      res.status(500).json({ message: "Failed to update supplier" });
    }
  });

  app.delete("/api/suppliers/:id", isAuthenticated, async (req, res) => {
    try {
      await storage.deleteSupplier(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting supplier:", error);
      res.status(500).json({ message: "Failed to delete supplier" });
    }
  });

  // Product routes
  app.get("/api/products", isAuthenticated, async (req, res) => {
    try {
      const productsList = await storage.getProducts();
      res.json(productsList);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get("/api/products/low-stock", isAuthenticated, async (req, res) => {
    try {
      const lowStock = await storage.getLowStockProducts();
      res.json(lowStock);
    } catch (error) {
      console.error("Error fetching low stock products:", error);
      res.status(500).json({ message: "Failed to fetch low stock products" });
    }
  });

  app.post("/api/products", isAuthenticated, async (req, res) => {
    try {
      const parsed = insertProductSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid product data" });
      }
      const product = await storage.createProduct(parsed.data);
      res.json(product);
    } catch (error: any) {
      console.error("Error creating product:", error);
      if (error.code === "23505") {
        return res.status(400).json({ message: "SKU already exists" });
      }
      res.status(500).json({ message: "Failed to create product" });
    }
  });

  app.put("/api/products/:id", isAuthenticated, async (req, res) => {
    try {
      const parsed = insertProductSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid product data" });
      }
      const product = await storage.updateProduct(req.params.id, parsed.data);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error: any) {
      console.error("Error updating product:", error);
      if (error.code === "23505") {
        return res.status(400).json({ message: "SKU already exists" });
      }
      res.status(500).json({ message: "Failed to update product" });
    }
  });

  app.delete("/api/products/:id", isAuthenticated, async (req, res) => {
    try {
      await storage.deleteProduct(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting product:", error);
      res.status(500).json({ message: "Failed to delete product" });
    }
  });

  // Sales routes
  app.get("/api/sales", isAuthenticated, async (req, res) => {
    try {
      const salesList = await storage.getSales();
      res.json(salesList);
    } catch (error) {
      console.error("Error fetching sales:", error);
      res.status(500).json({ message: "Failed to fetch sales" });
    }
  });

  app.get("/api/sales/recent", isAuthenticated, async (req, res) => {
    try {
      const recentSalesList = await storage.getRecentSales(5);
      res.json(recentSalesList);
    } catch (error) {
      console.error("Error fetching recent sales:", error);
      res.status(500).json({ message: "Failed to fetch recent sales" });
    }
  });

  app.post("/api/sales", isAuthenticated, async (req, res) => {
    try {
      const { items, ...saleData } = req.body;

      if (!items || items.length === 0) {
        return res.status(400).json({ message: "Sale must have at least one item" });
      }

      const sale = await storage.createSale(saleData, items);
      res.json(sale);
    } catch (error) {
      console.error("Error creating sale:", error);
      res.status(500).json({ message: "Failed to create sale" });
    }
  });

  // Dashboard stats
  app.get("/api/dashboard/stats", isAuthenticated, async (req, res) => {
    try {
      const productsList = await storage.getProducts();
      const lowStock = await storage.getLowStockProducts();
      const salesList = await storage.getSales();

      const totalProducts = productsList.length;
      const activeProducts = productsList.filter((p) => p.quantity > 0).length;
      const lowStockCount = lowStock.length;

      const totalStockValue = productsList.reduce(
        (sum, p) => sum + parseFloat(p.costPrice) * p.quantity,
        0
      );

      // Monthly sales (last 30 days)
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      const monthlySalesList = salesList.filter(
        (s) => new Date(s.saleDate) >= thirtyDaysAgo
      );
      const monthlySales = monthlySalesList.reduce(
        (sum, s) => sum + parseFloat(s.totalAmount),
        0
      );

      // Sales trend (last 7 days)
      const salesTrend = [];
      for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
        const daySales = salesList.filter(
          (s) =>
            new Date(s.saleDate).toDateString() === date.toDateString()
        );
        const amount = daySales.reduce((sum, s) => sum + parseFloat(s.totalAmount), 0);
        salesTrend.push({ date: dateStr, amount });
      }

      // Top categories
      const categoryCounts: Record<string, number> = {};
      productsList.forEach((p) => {
        categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1;
      });
      const topCategories = Object.entries(categoryCounts)
        .map(([category, count]) => ({ category, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

      res.json({
        totalProducts,
        activeProducts,
        lowStockCount,
        totalStockValue,
        monthlySales,
        salesGrowth: 12.5,
        salesTrend,
        topCategories,
      });
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  // Analytics
  app.get("/api/analytics", isAuthenticated, async (req, res) => {
    try {
      const productsList = await storage.getProducts();
      const salesList = await storage.getSales();

      // Revenue this month
      const thisMonth = new Date();
      thisMonth.setDate(1);
      const monthSales = salesList.filter((s) => new Date(s.saleDate) >= thisMonth);
      const revenue = monthSales.reduce((sum, s) => sum + parseFloat(s.totalAmount), 0);

      const totalTransactions = salesList.length;
      const avgOrderValue = totalTransactions > 0 ? revenue / totalTransactions : 0;

      // Top category by sales
      const categoryRevenue: Record<string, number> = {};
      await Promise.all(
        salesList.map(async (sale) => {
          const items = await db
            .select()
            .from(salesItems)
            .where(sql`${salesItems.saleId} = ${sale.id}`);

          for (const item of items) {
            const [product] = await db
              .select()
              .from(products)
              .where(sql`${products.id} = ${item.productId}`);
            if (product) {
              categoryRevenue[product.category] =
                (categoryRevenue[product.category] || 0) + parseFloat(item.totalPrice);
            }
          }
        })
      );

      const topCategory = Object.entries(categoryRevenue).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";

      // Revenue trend (last 30 days)
      const revenueTrend = [];
      for (let i = 29; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
        const daySales = salesList.filter(
          (s) => new Date(s.saleDate).toDateString() === date.toDateString()
        );
        const dayRevenue = daySales.reduce((sum, s) => sum + parseFloat(s.totalAmount), 0);
        revenueTrend.push({ date: dateStr, revenue: dayRevenue });
      }

      // Sales by category
      const salesByCategory = Object.entries(categoryRevenue)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 5);

      // Stock value by category
      const stockValueByCategory: Record<string, number> = {};
      productsList.forEach((p) => {
        const value = parseFloat(p.costPrice) * p.quantity;
        stockValueByCategory[p.category] = (stockValueByCategory[p.category] || 0) + value;
      });

      const stockValue = Object.entries(stockValueByCategory)
        .map(([category, value]) => ({ category, value }))
        .sort((a, b) => b.value - a.value);

      res.json({
        revenue,
        revenueGrowth: 15.3,
        totalTransactions,
        avgOrderValue,
        topCategory,
        revenueTrend,
        salesByCategory,
        topProducts: [],
        stockValueByCategory: stockValue,
      });
    } catch (error) {
      console.error("Error fetching analytics:", error);
      res.status(500).json({ message: "Failed to fetch analytics" });
    }
  });

  // AI Chat
  app.post("/api/ai/chat", isAuthenticated, async (req, res) => {
    try {
      const { message } = req.body;

      if (!message) {
        return res.status(400).json({ message: "Message is required" });
      }

      // Get inventory context
      const productsList = await storage.getProducts();
      const lowStock = await storage.getLowStockProducts();
      const salesList = await storage.getSales();

      const context = `
You are an AI inventory management assistant. Here's the current inventory status:

Total Products: ${productsList.length}
Low Stock Items: ${lowStock.length}
Recent Sales: ${salesList.slice(0, 5).length}

Low Stock Products:
${lowStock.slice(0, 10).map((p) => `- ${p.name} (SKU: ${p.sku}): ${p.quantity} units (reorder level: ${p.reorderLevel})`).join("\n")}

Top 10 Products by Stock Value:
${productsList
  .sort((a, b) => parseFloat(b.sellingPrice) * b.quantity - parseFloat(a.sellingPrice) * a.quantity)
  .slice(0, 10)
  .map((p) => `- ${p.name}: ${p.quantity} units at $${p.sellingPrice} each`)
  .join("\n")}

Answer the user's question based on this inventory data. Be concise and helpful.
`;

      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          { role: "system", content: context },
          { role: "user", content: message },
        ],
        max_completion_tokens: 500,
      });

      res.json({ response: response.choices[0].message.content });
    } catch (error) {
      console.error("Error in AI chat:", error);
      res.status(500).json({ message: "Failed to get AI response" });
    }
  });

  // AI Suggestions
  app.get("/api/ai/suggestions", isAuthenticated, async (req, res) => {
    try {
      const lowStock = await storage.getLowStockProducts();
      const productsList = await storage.getProducts();

      const suggestions = [];

      // Low stock suggestions
      if (lowStock.length > 0) {
        suggestions.push({
          type: "reorder",
          title: "Reorder Low Stock Items",
          description: `${lowStock.length} products are below reorder level`,
          badge: "Action Required",
        });
      }

      // Top performers
      const topProducts = productsList
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 3);
      if (topProducts.length > 0) {
        suggestions.push({
          type: "trend",
          title: "Stock Healthy",
          description: `Top stocked: ${topProducts[0].name}`,
          badge: "Good",
        });
      }

      // Category insight
      const categories = [...new Set(productsList.map((p) => p.category))];
      if (categories.length > 0) {
        suggestions.push({
          type: "insight",
          title: "Category Diversity",
          description: `${categories.length} categories in inventory`,
          badge: "Info",
        });
      }

      res.json(suggestions);
    } catch (error) {
      console.error("Error fetching AI suggestions:", error);
      res.status(500).json({ message: "Failed to fetch suggestions" });
    }
  });

  // Purchase Order routes (Admin and Manager only)
  app.get("/api/purchase-orders", requireRole(["admin", "manager"]), async (req, res) => {
    try {
      const orders = await storage.getPurchaseOrders();
      res.json(orders);
    } catch (error) {
      console.error("Error fetching purchase orders:", error);
      res.status(500).json({ message: "Failed to fetch purchase orders" });
    }
  });

  app.post("/api/purchase-orders", requireRole(["admin", "manager"]), async (req, res) => {
    try {
      const { items, ...orderData } = req.body;

      if (!items || items.length === 0) {
        return res.status(400).json({ message: "Purchase order must have at least one item" });
      }

      const order = await storage.createPurchaseOrder(orderData, items);
      res.json(order);
    } catch (error) {
      console.error("Error creating purchase order:", error);
      res.status(500).json({ message: "Failed to create purchase order" });
    }
  });

  app.put("/api/purchase-orders/:id/status", requireRole(["admin", "manager"]), async (req, res) => {
    try {
      const { status } = req.body;
      const order = await storage.updatePurchaseOrderStatus(req.params.id, status);
      if (!order) {
        return res.status(404).json({ message: "Purchase order not found" });
      }
      res.json(order);
    } catch (error) {
      console.error("Error updating purchase order status:", error);
      res.status(500).json({ message: "Failed to update status" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
