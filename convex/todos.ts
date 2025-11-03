// @ts-nocheck
import { mutation, query } from './_generated/server';
import { v } from 'convex/values';

export const list = query(async ({ db }) => {
  const todos = await db.query('todos').withIndex('by_sort').collect();
  return todos;
});

export const createTodo = mutation({
  args: {
    title: v.string(),
    description: v.optional(v.string()),
    dueDate: v.optional(v.string())
  },
  handler: async ({ db }, args) => {
    const now = new Date().toISOString();
    const last = await db
      .query('todos')
      .withIndex('by_sort')
      .order('desc')
      .first();
    const sortIndex = (last?.sortIndex ?? 0) + 1;

    await db.insert('todos', {
      title: args.title,
      description: args.description,
      dueDate: args.dueDate,
      completed: false,
      sortIndex,
      createdAt: now
    });
  }
});

export const updateTodo = mutation({
  args: {
    id: v.id('todos'),
    title: v.string(),
    description: v.optional(v.string()),
    dueDate: v.optional(v.string())
  },
  handler: async ({ db }, { id, title, description, dueDate }) => {
    await db.patch(id, { title, description, dueDate });
  }
});

export const deleteTodo = mutation({
  args: { id: v.id('todos') },
  handler: async ({ db }, { id }) => {
    await db.delete(id);
  }
});

export const toggleComplete = mutation({
  args: { id: v.id('todos'), completed: v.boolean() },
  handler: async ({ db }, { id, completed }) => {
    await db.patch(id, { completed });
  }
});

export const reorderTodos = mutation({
  args: {
    orderedIds: v.array(v.id('todos'))
  },
  handler: async ({ db }, { orderedIds }) => {
    await Promise.all(
      orderedIds.map((id, index) => db.patch(id, { sortIndex: index + 1 }))
    );
  }
});