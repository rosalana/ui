import { cloneVNode, Comment, Fragment, type ComputedRef, type InjectionKey, type Ref, type VNode } from "vue";

export type ChatMessageAlign = "start" | "end";
export type ChatMessageVariant = "default" | "secondary" | "outline" | "destructive";
/** Where a message is on its way to the others. `UiChatMessageStatus` shows `delivered`, `read` and `failed`. */
export type ChatMessageState = "sending" | "sent" | "delivered" | "read" | "failed";

export interface ChatMessageContext {
  /** The side of the conversation the message sits on. */
  align: ComputedRef<ChatMessageAlign>;
  variant: ComputedRef<ChatMessageVariant>;
  /** It's the newest message in the chat, nothing came after it, not even someone typing. */
  last: ComputedRef<boolean>;
}

export interface ChatContext {
  /** Older messages are on their way, `UiChatLoading` shows. */
  loading: ComputedRef<boolean>;
  /** There's nothing older to load, `UiChatBeginning` shows. */
  oldestLoaded: ComputedRef<boolean>;
  /** The chat has mounted. Bubbles there before it are history and come without an animation. */
  ready: Ref<boolean>;
  /** The scrolled content, where the newest message is the last one. */
  content: Ref<HTMLElement | null>;
  /** Every message in the chat. */
  messages: Set<HTMLElement>;
  /** The newest message, the last in the chat. */
  lastMessage: ComputedRef<HTMLElement | undefined>;
}

export const CHAT_MESSAGE_CONTEXT: InjectionKey<ChatMessageContext> = Symbol("ChatMessageContext");
export const CHAT_CONTEXT: InjectionKey<ChatContext> = Symbol("ChatContext");

/**
 * The nodes of a slot, `v-for` and `v-if` fragments flattened, comments left out. The parts of a
 * keyed `<template v-for>`, like a separator and a message, take the key of their fragment.
 */
export function slotNodes(nodes: VNode[] = []): VNode[] {
  return nodes
    .flatMap((node) => {
      if (node.type !== Fragment || !Array.isArray(node.children)) return [node];
      const parts = slotNodes(node.children as VNode[]);
      if (node.key == null) return parts;
      return parts.map((part, index) =>
        cloneVNode(part, { key: `${String(node.key)}:${part.key == null ? index : String(part.key)}` }),
      );
    })
    .filter((node) => node.type !== Comment);
}

/**
 * AnimatePresence animates out only children with a key. A `v-for` has its keys, the parts written
 * one by one get theirs from their kind and their turn among those of that kind, so they keep it as
 * parts of other kinds come and go around them.
 */
export function keyed(nodes: VNode[], prefix: string): VNode[] {
  const counts = new Map<unknown, number>();
  return nodes.map((node) => {
    if (node.key != null) return node;
    const count = counts.get(node.type) ?? 0;
    counts.set(node.type, count + 1);
    const kind = typeof node.type === "string" ? node.type : ((node.type as { __name?: string }).__name ?? "part");
    return cloneVNode(node, { key: `${prefix}-${kind}-${count}` });
  });
}

/** Where an element is laid out in a box, apart from any animation. */
export function offsetIn(node: HTMLElement, box: HTMLElement) {
  let top = 0;
  for (let at: HTMLElement | null = node; at && at !== box; at = at.offsetParent as HTMLElement | null) top += at.offsetTop;
  return top;
}
