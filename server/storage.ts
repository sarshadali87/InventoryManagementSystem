// Referenced from Replit Auth and javascript_database blueprints
import {
  users,
  suppliers,
  products,
  purchaseOrders,
  purchaseOrderItems,
  sales,
  salesItems,
  inventoryMovements,
  type User,
  type UpsertUser,
  type Supplier,
  type InsertSupplier,
  type Product,
  type InsertProduct,
  type PurchaseOrder,
  type InsertPurchaseOrder,
  type PurchaseOrderItem,
  type InsertPurchaseOrderItem,
  type Sale,
  type InsertSale,
  type SaleItem,
  type InsertSaleItem,
  type InventoryMovement,
  type InsertInventoryMovement,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, lte, sql, and } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Supplier operations
  getSuppliers(): Promise<Supplier[]>;
  getSupplier(id: string): Promise<Supplier | undefined>;
  createSupplier(supplier: InsertSupplier): Promise<Supplier>;
  updateSupplier(id: string, supplier: InsertSupplier): Promise<Supplier | undefined>;
  deleteSupplier(id: string): Promise<void>;

  // Product operations
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getLowStockProducts(): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: InsertProduct): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<void>;
  updateProductQuantity(id: string, quantity: number): Promise<void>;

  // Purchase Order operations
  getPurchaseOrders(): Promise<PurchaseOrder[]>;
  getPurchaseOrder(id: string): Promise<PurchaseOrder | undefined>;
  createPurchaseOrder(order: InsertPurchaseOrder, items: InsertPurchaseOrderItem[]): Promise<PurchaseOrder>;
  updatePurchaseOrderStatus(id: string, status: string): Promise<void>;

  // Sales operations
  getSales(): Promise<Sale[]>;
  getRecentSales(limit: number): Promise<Sale[]>;
  getSale(id: string): Promise<Sale | undefined>;
  createSale(sale: InsertSale, items: InsertSaleItem[]): Promise<Sale>;

  // Inventory movement operations
  createInventoryMovement(movement: InsertInventoryMovement): Promise<InventoryMovement>;
  getInventoryMovements(productId?: string): Promise<InventoryMovement[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations (required for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Supplier operations
  async getSuppliers(): Promise<Supplier[]> {
    return await db.select().from(suppliers).orderBy(desc(suppliers.createdAt));
  }

  async getSupplier(id: string): Promise<Supplier | undefined> {
    const [supplier] = await db.select().from(suppliers).where(eq(suppliers.id, id));
    return supplier;
  }

  async createSupplier(supplierData: InsertSupplier): Promise<Supplier> {
    const [supplier] = await db.insert(suppliers).values(supplierData).returning();
    return supplier;
  }

  async updateSupplier(id: string, supplierData: InsertSupplier): Promise<Supplier | undefined> {
    const [supplier] = await db
      .update(suppliers)
      .set({ ...supplierData, updatedAt: new Date() })
      .where(eq(suppliers.id, id))
      .returning();
    return supplier;
  }

  async deleteSupplier(id: string): Promise<void> {
    await db.delete(suppliers).where(eq(suppliers.id, id));
  }

  // Product operations
  async getProducts(): Promise<Product[]> {
    return await db.select().from(products).orderBy(desc(products.createdAt));
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async getLowStockProducts(): Promise<Product[]> {
    return await db
      .select()
      .from(products)
      .where(sql`${products.quantity} <= ${products.reorderLevel}`)
      .orderBy(products.quantity);
  }

  async createProduct(productData: InsertProduct): Promise<Product> {
    const [product] = await db.insert(products).values(productData).returning();
    return product;
  }

  async updateProduct(id: string, productData: InsertProduct): Promise<Product | undefined> {
    const [product] = await db
      .update(products)
      .set({ ...productData, updatedAt: new Date() })
      .where(eq(products.id, id))
      .returning();
    return product;
  }

  async deleteProduct(id: string): Promise<void> {
    await db.delete(products).where(eq(products.id, id));
  }

  async updateProductQuantity(id: string, quantity: number): Promise<void> {
    await db
      .update(products)
      .set({ quantity, updatedAt: new Date() })
      .where(eq(products.id, id));
  }

  // Purchase Order operations
  async getPurchaseOrders(): Promise<PurchaseOrder[]> {
    return await db.select().from(purchaseOrders).orderBy(desc(purchaseOrders.orderDate));
  }

  async getPurchaseOrder(id: string): Promise<PurchaseOrder | undefined> {
    const [order] = await db.select().from(purchaseOrders).where(eq(purchaseOrders.id, id));
    return order;
  }

  async createPurchaseOrder(
    orderData: InsertPurchaseOrder,
    items: InsertPurchaseOrderItem[]
  ): Promise<PurchaseOrder> {
    const [order] = await db.insert(purchaseOrders).values(orderData).returning();

    if (items.length > 0) {
      await db.insert(purchaseOrderItems).values(
        items.map((item) => ({
          ...item,
          purchaseOrderId: order.id,
        }))
      );
    }

    return order;
  }

  async updatePurchaseOrderStatus(id: string, status: string): Promise<void> {
    await db
      .update(purchaseOrders)
      .set({ status, updatedAt: new Date() })
      .where(eq(purchaseOrders.id, id));
  }

  // Sales operations
  async getSales(): Promise<Sale[]> {
    return await db.select().from(sales).orderBy(desc(sales.saleDate));
  }

  async getRecentSales(limit: number): Promise<Sale[]> {
    return await db
      .select()
      .from(sales)
      .orderBy(desc(sales.saleDate))
      .limit(limit);
  }

  async getSale(id: string): Promise<Sale | undefined> {
    const [sale] = await db.select().from(sales).where(eq(sales.id, id));
    return sale;
  }

  async createSale(saleData: InsertSale, items: InsertSaleItem[]): Promise<Sale> {
    const [sale] = await db.insert(sales).values(saleData).returning();

    if (items.length > 0) {
      await db.insert(salesItems).values(
        items.map((item) => ({
          ...item,
          saleId: sale.id,
        }))
      );

      // Update product quantities and create inventory movements
      for (const item of items) {
        const [product] = await db
          .select()
          .from(products)
          .where(eq(products.id, item.productId));

        if (product) {
          await this.updateProductQuantity(
            item.productId,
            product.quantity - item.quantity
          );

          await this.createInventoryMovement({
            productId: item.productId,
            movementType: "sale",
            quantity: -item.quantity,
            referenceId: sale.id,
            referenceType: "sale",
            notes: `Sale ${sale.invoiceNumber}`,
            movementDate: new Date().toISOString(),
          });
        }
      }
    }

    return sale;
  }

  // Inventory movement operations
  async createInventoryMovement(
    movementData: InsertInventoryMovement
  ): Promise<InventoryMovement> {
    const [movement] = await db.insert(inventoryMovements).values(movementData).returning();
    return movement;
  }

  async getInventoryMovements(productId?: string): Promise<InventoryMovement[]> {
    if (productId) {
      return await db
        .select()
        .from(inventoryMovements)
        .where(eq(inventoryMovements.productId, productId))
        .orderBy(desc(inventoryMovements.movementDate));
    }
    return await db
      .select()
      .from(inventoryMovements)
      .orderBy(desc(inventoryMovements.movementDate));
  }
}

export const storage = new DatabaseStorage();
