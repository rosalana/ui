import type { ComponentArticle } from "../schema";

export default {
  category: "Data display",
  description: "A conversation: turns of message bubbles with reactions and typing, following the newest message.",
  guidance:
    "UiChat is the root: it scrolls and follows the newest message. The window around it is yours. Inside, a UiChatMessage is one sender's turn on a side of the conversation set by align, in its own variant: an optional UiChatMessageAvatar and one UiChatMessageBubble per message, joined into one block. Every bubble holds a UiChatMessageBubbleContent, and UiChatMessageBubbleReactions with one UiChatMessageBubbleReaction per person's reaction when there are any.",
  examples: [
    {
      file: "Conversation",
      title: "Conversation",
      description: "Here align=\"end\" puts the current user's messages on the right, in default; the others' are secondary. Pick another variant for yours.",
    },
    {
      file: "Reactions",
      title: "Reactions",
      description: "Cut into the bubble in its variant: reactions of the same value counted together, the most used first, the rest folded into +2, and how many people reacted from two up. A value shows as text, an emoji, unless the reaction holds its own look, like a UiIcon. UiChatMessageBubbleReactionAvatar inside shows in place of the count while it's the only one.",
    },
    {
      file: "Avatars",
      title: "Avatars",
      description: "UiChatMessageAvatar is optional: written in, it sits by the last bubble of the turn; left out, the bubbles take its place.",
    },
    {
      file: "Status",
      title: "Status",
      description: "UiChatMessageStatus goes after the bubbles, on every message that has one; it shows only under the newest message of the chat, gone once someone else answers or types, and only once it's delivered, read or failed. While sending or sent it shows nothing. What's in it, like when it was read, follows the status in a normal weight.",
    },
    {
      file: "Live",
      title: "Sending and typing",
      description: "New messages pop in and the chat follows them; typing shows the dots until the answer springs in, or they go away when the typing stops.",
    },
    {
      file: "History",
      title: "Older messages",
      description: "Close to the top, the chat asks for older messages with top, again while it's still close, until oldest-loaded says the first message of the conversation is there; then UiChatBeginning shows above it. UiChatLoading shows above the oldest message while loading is on and the view stays in place. UiChatSeparator before every turn shows the time only after a pause of interval hours or more.",
    },
  ],
} satisfies ComponentArticle;
