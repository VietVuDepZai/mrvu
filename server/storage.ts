import {
  regions, positions, branches, users, customers, orders, workTypes, technicianAssignments, assignmentWorkTypes,
  type Region, type Position, type Branch, type User, type Customer, type Order, type WorkType, type TechnicianAssignment, type AssignmentWorkType,
  type InsertRegion, type InsertPosition, type InsertBranch, type InsertUser, type InsertCustomer, type InsertOrder, type InsertWorkType, type InsertTechnicianAssignment, type InsertAssignmentWorkType
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, count, sql } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<InsertUser>): Promise<User>;
  deleteUser(id: string): Promise<void>;
  getUsers(userRegionId?: string): Promise<User[]>;

  // Customer operations  
  getCustomer(id: string): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  updateCustomer(id: string, customer: Partial<InsertCustomer>): Promise<Customer>;
  deleteCustomer(id: string): Promise<void>;
  getCustomers(userRegionId?: string): Promise<Customer[]>;

  // Order operations
  getOrder(id: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrder(id: string, order: Partial<InsertOrder>): Promise<Order>;
  deleteOrder(id: string): Promise<void>;
  getOrders(userRegionId?: string): Promise<Order[]>;

  // Region operations
  getRegion(id: string): Promise<Region | undefined>;
  createRegion(region: InsertRegion): Promise<Region>;
  updateRegion(id: string, region: Partial<InsertRegion>): Promise<Region>;
  deleteRegion(id: string): Promise<void>;
  getRegions(): Promise<Region[]>;

  // Position operations
  getPosition(id: string): Promise<Position | undefined>;
  createPosition(position: InsertPosition): Promise<Position>;
  updatePosition(id: string, position: Partial<InsertPosition>): Promise<Position>;
  deletePosition(id: string): Promise<void>;
  getPositions(): Promise<Position[]>;

  // Branch operations
  getBranch(id: string): Promise<Branch | undefined>;
  createBranch(branch: InsertBranch): Promise<Branch>;
  updateBranch(id: string, branch: Partial<InsertBranch>): Promise<Branch>;
  deleteBranch(id: string): Promise<void>;
  getBranches(): Promise<Branch[]>;

  // Work Type operations
  getWorkType(id: string): Promise<WorkType | undefined>;
  createWorkType(workType: InsertWorkType): Promise<WorkType>;
  updateWorkType(id: string, workType: Partial<InsertWorkType>): Promise<WorkType>;
  deleteWorkType(id: string): Promise<void>;
  getWorkTypes(): Promise<WorkType[]>;

  // Technician Assignment operations
  getTechnicianAssignment(id: string): Promise<TechnicianAssignment | undefined>;
  createTechnicianAssignment(assignment: InsertTechnicianAssignment): Promise<TechnicianAssignment>;
  updateTechnicianAssignment(id: string, assignment: Partial<InsertTechnicianAssignment>): Promise<TechnicianAssignment>;
  deleteTechnicianAssignment(id: string): Promise<void>;
  getTechnicianAssignments(): Promise<TechnicianAssignment[]>;

  // Stats operations
  getStats(): Promise<{
    totalOrders: number;
    activeCustomers: number;
    pendingOrders: number;
    activeTechnicians: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUser(id: string, updateData: Partial<InsertUser>): Promise<User> {
    const [user] = await db.update(users).set(updateData).where(eq(users.id, id)).returning();
    return user;
  }

  async deleteUser(id: string): Promise<void> {
    await db.delete(users).where(eq(users.id, id));
  }

  async getUsers(userRegionId?: string): Promise<User[]> {
    if (userRegionId) {
      return await db.select().from(users).where(eq(users.regionId, userRegionId)).orderBy(desc(users.username));
    }
    return await db.select().from(users).orderBy(desc(users.username));
  }

  // Customer operations
  async getCustomer(id: string): Promise<Customer | undefined> {
    const [customer] = await db.select().from(customers).where(eq(customers.id, id));
    return customer || undefined;
  }

  async createCustomer(insertCustomer: InsertCustomer): Promise<Customer> {
    const [customer] = await db.insert(customers).values(insertCustomer).returning();
    return customer;
  }

  async updateCustomer(id: string, updateData: Partial<InsertCustomer>): Promise<Customer> {
    const [customer] = await db.update(customers).set(updateData).where(eq(customers.id, id)).returning();
    return customer;
  }

  async deleteCustomer(id: string): Promise<void> {
    await db.delete(customers).where(eq(customers.id, id));
  }

  async getCustomers(userRegionId?: string): Promise<Customer[]> {
    if (userRegionId) {
      return await db.select().from(customers).where(eq(customers.regionId, userRegionId)).orderBy(desc(customers.name));
    }
    return await db.select().from(customers).orderBy(desc(customers.name));
  }

  // Order operations
  async getOrder(id: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    return order || undefined;
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const [order] = await db.insert(orders).values(insertOrder).returning();
    return order;
  }

  async updateOrder(id: string, updateData: Partial<InsertOrder>): Promise<Order> {
    const [order] = await db.update(orders).set(updateData).where(eq(orders.id, id)).returning();
    return order;
  }

  async deleteOrder(id: string): Promise<void> {
    await db.delete(orders).where(eq(orders.id, id));
  }

  async getOrders(userRegionId?: string): Promise<Order[]> {
    if (userRegionId) {
      // Filter orders by customer's region
      return await db.select()
        .from(orders)
        .innerJoin(customers, eq(orders.customerId, customers.id))
        .where(eq(customers.regionId, userRegionId))
        .orderBy(desc(orders.date));
    }
    return await db.select().from(orders).orderBy(desc(orders.date));
  }

  // Region operations
  async getRegion(id: string): Promise<Region | undefined> {
    const [region] = await db.select().from(regions).where(eq(regions.id, id));
    return region || undefined;
  }

  async createRegion(insertRegion: InsertRegion): Promise<Region> {
    const [region] = await db.insert(regions).values(insertRegion).returning();
    return region;
  }

  async updateRegion(id: string, updateData: Partial<InsertRegion>): Promise<Region> {
    const [region] = await db.update(regions).set(updateData).where(eq(regions.id, id)).returning();
    return region;
  }

  async deleteRegion(id: string): Promise<void> {
    await db.delete(regions).where(eq(regions.id, id));
  }

  async getRegions(): Promise<Region[]> {
    return await db.select().from(regions).orderBy(regions.name);
  }

  // Position operations
  async getPosition(id: string): Promise<Position | undefined> {
    const [position] = await db.select().from(positions).where(eq(positions.id, id));
    return position || undefined;
  }

  async createPosition(insertPosition: InsertPosition): Promise<Position> {
    const [position] = await db.insert(positions).values(insertPosition).returning();
    return position;
  }

  async updatePosition(id: string, updateData: Partial<InsertPosition>): Promise<Position> {
    const [position] = await db.update(positions).set(updateData).where(eq(positions.id, id)).returning();
    return position;
  }

  async deletePosition(id: string): Promise<void> {
    await db.delete(positions).where(eq(positions.id, id));
  }

  async getPositions(): Promise<Position[]> {
    return await db.select().from(positions).orderBy(positions.code);
  }

  // Branch operations
  async getBranch(id: string): Promise<Branch | undefined> {
    const [branch] = await db.select().from(branches).where(eq(branches.id, id));
    return branch || undefined;
  }

  async createBranch(insertBranch: InsertBranch): Promise<Branch> {
    const [branch] = await db.insert(branches).values(insertBranch).returning();
    return branch;
  }

  async updateBranch(id: string, updateData: Partial<InsertBranch>): Promise<Branch> {
    const [branch] = await db.update(branches).set(updateData).where(eq(branches.id, id)).returning();
    return branch;
  }

  async deleteBranch(id: string): Promise<void> {
    await db.delete(branches).where(eq(branches.id, id));
  }

  async getBranches(): Promise<Branch[]> {
    return await db.select().from(branches).orderBy(branches.name);
  }

  // Work Type operations
  async getWorkType(id: string): Promise<WorkType | undefined> {
    const [workType] = await db.select().from(workTypes).where(eq(workTypes.id, id));
    return workType || undefined;
  }

  async createWorkType(insertWorkType: InsertWorkType): Promise<WorkType> {
    const [workType] = await db.insert(workTypes).values(insertWorkType).returning();
    return workType;
  }

  async updateWorkType(id: string, updateData: Partial<InsertWorkType>): Promise<WorkType> {
    const [workType] = await db.update(workTypes).set(updateData).where(eq(workTypes.id, id)).returning();
    return workType;
  }

  async deleteWorkType(id: string): Promise<void> {
    await db.delete(workTypes).where(eq(workTypes.id, id));
  }

  async getWorkTypes(): Promise<WorkType[]> {
    return await db.select().from(workTypes).orderBy(workTypes.name);
  }

  // Technician Assignment operations
  async getTechnicianAssignment(id: string): Promise<TechnicianAssignment | undefined> {
    const [assignment] = await db.select().from(technicianAssignments).where(eq(technicianAssignments.id, id));
    return assignment || undefined;
  }

  async createTechnicianAssignment(insertAssignment: InsertTechnicianAssignment): Promise<TechnicianAssignment> {
    const [assignment] = await db.insert(technicianAssignments).values(insertAssignment).returning();
    return assignment;
  }

  async updateTechnicianAssignment(id: string, updateData: Partial<InsertTechnicianAssignment>): Promise<TechnicianAssignment> {
    const [assignment] = await db.update(technicianAssignments).set(updateData).where(eq(technicianAssignments.id, id)).returning();
    return assignment;
  }

  async deleteTechnicianAssignment(id: string): Promise<void> {
    await db.delete(technicianAssignments).where(eq(technicianAssignments.id, id));
  }

  async getTechnicianAssignments(): Promise<TechnicianAssignment[]> {
    return await db.select().from(technicianAssignments).orderBy(desc(technicianAssignments.date));
  }

  // Stats operations
  async getStats(): Promise<{
    totalOrders: number;
    activeCustomers: number;
    pendingOrders: number;
    activeTechnicians: number;
  }> {
    const [totalOrdersResult] = await db.select({ count: count() }).from(orders);
    const [activeCustomersResult] = await db.select({ count: count() }).from(customers).where(eq(customers.status, true));
    const [pendingOrdersResult] = await db.select({ count: count() }).from(orders).where(eq(orders.status, 'Pending'));
    const [activeTechniciansResult] = await db.select({ count: count() }).from(users).where(eq(users.isActive, true));

    return {
      totalOrders: totalOrdersResult.count,
      activeCustomers: activeCustomersResult.count,
      pendingOrders: pendingOrdersResult.count,
      activeTechnicians: activeTechniciansResult.count,
    };
  }
}

export const storage = new DatabaseStorage();
