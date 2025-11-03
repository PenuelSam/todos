// @ts-nocheck
import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  todos: defineTable({
    title: v.string(),
    description: v.optional(v.string()),
    dueDate: v.optional(v.string()),
    completed: v.boolean(),
    sortIndex: v.number(),
    createdAt: v.string()
  }).index('by_sort', ['sortIndex'])
});