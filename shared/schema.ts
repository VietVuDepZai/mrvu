import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, date, foreignKey } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Base Tables
export const regions = pgTable("regions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 100 }).notNull(),
});

export const positions = pgTable("positions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 100 }).notNull(),
  code: integer("code").notNull().unique(), // 0=Admin, 1=Group Admin, 2=Manager, >=3 = Role
});

export const branches = pgTable("branches", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  regionId: varchar("region_id").notNull(),
  name: varchar("name", { length: 100 }).notNull(),
});

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  positionId: varchar("position_id"),
  regionId: varchar("region_id"),
  isActive: boolean("is_active").notNull().default(true),
});

export const customers = pgTable("customers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 100 }).notNull(),
  address: text("address").notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  status: boolean("status").notNull().default(true),
});

export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  code: varchar("code", { length: 50 }).notNull(),
  branchId: varchar("branch_id").notNull(),
  date: date("date").notNull(),
  status: varchar("status", { length: 50 }).notNull(),
  workContent: text("work_content").notNull(),
  workTime: varchar("work_time", { length: 100 }),
  saleId: varchar("sale_id"),
  technicianId: varchar("technician_id"),
  customerId: varchar("customer_id"),
  phone: varchar("phone", { length: 20 }).notNull(),
  address: text("address").notNull(),
  productCode: varchar("product_code", { length: 50 }).notNull(),
  quantity: integer("quantity").notNull(),
  note: text("note"),
  warehouseLink: text("warehouse_link"),
  warehousePlace: varchar("warehouse_place", { length: 100 }),
  option: text("option"),
  paymentMethod: varchar("payment_method", { length: 100 }).notNull(),
});

export const workTypes = pgTable("work_types", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 100 }).notNull(),
});

export const technicianAssignments = pgTable("technician_assignments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: date("date").notNull(),
  technicianId: varchar("technician_id").notNull(),
  overtime: boolean("overtime").notNull().default(false),
  travel: boolean("travel").notNull().default(false),
});

export const assignmentWorkTypes = pgTable("assignment_work_types", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  assignmentId: varchar("assignment_id").notNull(),
  workTypeId: varchar("work_type_id").notNull(),
});

// Relations
export const regionsRelations = relations(regions, ({ many }) => ({
  branches: many(branches),
  users: many(users),
}));

export const positionsRelations = relations(positions, ({ many }) => ({
  users: many(users),
}));

export const branchesRelations = relations(branches, ({ one, many }) => ({
  region: one(regions, {
    fields: [branches.regionId],
    references: [regions.id],
  }),
  orders: many(orders),
}));

export const usersRelations = relations(users, ({ one, many }) => ({
  position: one(positions, {
    fields: [users.positionId],
    references: [positions.id],
  }),
  region: one(regions, {
    fields: [users.regionId],
    references: [regions.id],
  }),
  saleOrders: many(orders, { relationName: "sale" }),
  technicianOrders: many(orders, { relationName: "technician" }),
  assignments: many(technicianAssignments),
}));

export const customersRelations = relations(customers, ({ many }) => ({
  orders: many(orders),
}));

export const ordersRelations = relations(orders, ({ one }) => ({
  branch: one(branches, {
    fields: [orders.branchId],
    references: [branches.id],
  }),
  sale: one(users, {
    fields: [orders.saleId],
    references: [users.id],
    relationName: "sale",
  }),
  technician: one(users, {
    fields: [orders.technicianId],
    references: [users.id],
    relationName: "technician",
  }),
  customer: one(customers, {
    fields: [orders.customerId],
    references: [customers.id],
  }),
}));

export const workTypesRelations = relations(workTypes, ({ many }) => ({
  assignmentWorkTypes: many(assignmentWorkTypes),
}));

export const technicianAssignmentsRelations = relations(technicianAssignments, ({ one, many }) => ({
  technician: one(users, {
    fields: [technicianAssignments.technicianId],
    references: [users.id],
  }),
  workTypes: many(assignmentWorkTypes),
}));

export const assignmentWorkTypesRelations = relations(assignmentWorkTypes, ({ one }) => ({
  assignment: one(technicianAssignments, {
    fields: [assignmentWorkTypes.assignmentId],
    references: [technicianAssignments.id],
  }),
  workType: one(workTypes, {
    fields: [assignmentWorkTypes.workTypeId],
    references: [workTypes.id],
  }),
}));

// Insert Schemas
export const insertRegionSchema = createInsertSchema(regions).omit({ id: true });
export const insertPositionSchema = createInsertSchema(positions).omit({ id: true });
export const insertBranchSchema = createInsertSchema(branches).omit({ id: true });
export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export const insertCustomerSchema = createInsertSchema(customers).omit({ id: true });
export const insertOrderSchema = createInsertSchema(orders).omit({ id: true });
export const insertWorkTypeSchema = createInsertSchema(workTypes).omit({ id: true });
export const insertTechnicianAssignmentSchema = createInsertSchema(technicianAssignments).omit({ id: true });
export const insertAssignmentWorkTypeSchema = createInsertSchema(assignmentWorkTypes).omit({ id: true });

// Types
export type Region = typeof regions.$inferSelect;
export type Position = typeof positions.$inferSelect;
export type Branch = typeof branches.$inferSelect;
export type User = typeof users.$inferSelect;
export type Customer = typeof customers.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type WorkType = typeof workTypes.$inferSelect;
export type TechnicianAssignment = typeof technicianAssignments.$inferSelect;
export type AssignmentWorkType = typeof assignmentWorkTypes.$inferSelect;

export type InsertRegion = z.infer<typeof insertRegionSchema>;
export type InsertPosition = z.infer<typeof insertPositionSchema>;
export type InsertBranch = z.infer<typeof insertBranchSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertCustomer = z.infer<typeof insertCustomerSchema>;
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type InsertWorkType = z.infer<typeof insertWorkTypeSchema>;
export type InsertTechnicianAssignment = z.infer<typeof insertTechnicianAssignmentSchema>;
export type InsertAssignmentWorkType = z.infer<typeof insertAssignmentWorkTypeSchema>;
