import { cloneVNode, Comment, Fragment, type ComputedRef, type InjectionKey, type Ref, type VNode } from "vue";

export type ChatMessageAlign = "start" | "end";
export type ChatMessageVariant = "default" | "secondary" | "outline" | "destructive";

export interface ChatMessageContext {
  /** The side of the conversation the message sits on. */
  align: ComputedRef<ChatMessageAlign>;
  variant: ComputedRef<ChatMessageVariant>;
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
}

export const CHAT_MESSAGE_CONTEXT: InjectionKey<ChatMessageContext> = Symbol("ChatMessageContext");
export const CHAT_CONTEXT: InjectionKey<ChatContext> = Symbol("ChatContext");

/** The nodes of a slot, `v-for` and `v-if` fragments flattened, comments left out. */
export function slotNodes(nodes: VNode[] = []): VNode[] {
  return nodes
    .flatMap((node) =>
      node.type === Fragment && Array.isArray(node.children) ? slotNodes(node.children as VNode[]) : [node],
    )
    .filter((node) => node.type !== Comment);
}

/**
 * AnimatePresence animates out only children with a key. A `v-for` has its keys, the parts written
 * one by one get theirs from their place.
 */
export function keyed(nodes: VNode[], prefix: string): VNode[] {
  return nodes.map((node, index) => (node.key == null ? cloneVNode(node, { key: `${prefix}-${index}` }) : node));
}

/** Where an element is laid out in a box, apart from any animation. */
export function offsetIn(node: HTMLElement, box: HTMLElement) {
  let top = 0;
  for (let at: HTMLElement | null = node; at && at !== box; at = at.offsetParent as HTMLElement | null) top += at.offsetTop;
  return top;
}
