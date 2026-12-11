<script setup lang="ts">
import { ref } from "vue";
import {
  UiChat,
  UiChatMessage,
  UiChatMessageAvatar,
  UiChatMessageBubble,
  UiChatMessageBubbleContent,
  UiChatMessageBubbleReaction,
  UiChatMessageBubbleReactionAvatar,
  UiChatMessageBubbleReactions,
  UiCheckbox,
  UiIcon,
  UiLabel,
} from "@rosalana/ui";

type Person = { name: string; avatar?: string };
type Reaction = { id: number; value: string; icon?: string; person: Person };

const tomas: Person = { name: "Tomáš Dvořák", avatar: "https://i.pravatar.cc/80?img=33" };
const jana: Person = { name: "Jana Malá", avatar: "https://i.pravatar.cc/80?img=47" };
const team = ["Eva Černá", "Petr Svoboda", "Lucie Nová", "Ondřej Král", "Klára Veselá", "Martin Beneš", "Adam Král"];

const withWho = ref(true);

// Many people, many kinds: the most used three, the rest folded, and how many people
const many: Reaction[] = ["🎉", "🎉", "🎉", "👍", "👍", "🚀", "❤️", "👀", "🎉"].map((value, index) => ({
  id: index,
  value,
  person: { name: team[index % team.length] },
}));

// Two people: both reactions and the count, one of them an icon of the app's own
const two: Reaction[] = [
  { id: 1, value: "😂", person: tomas },
  { id: 2, value: "shipped", icon: "lucide:rocket", person: jana },
];

// One person: their avatar, when it's written in
const one: Reaction[] = [{ id: 1, value: "❤️", person: tomas }];
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-3">
    <div class="flex items-center justify-end gap-2">
      <UiCheckbox id="reactions-who" v-model="withWho" />
      <UiLabel for="reactions-who">Show who reacted</UiLabel>
    </div>

    <UiChat>
      <UiChatMessage variant="secondary">
        <UiChatMessageAvatar :src="tomas.avatar" :name="tomas.name" />
        <UiChatMessageBubble>
          <UiChatMessageBubbleContent>We just closed the Acme renewal, 3 more years!</UiChatMessageBubbleContent>
          <UiChatMessageBubbleReactions>
            <UiChatMessageBubbleReaction v-for="reaction in many" :key="reaction.id" :value="reaction.value" />
          </UiChatMessageBubbleReactions>
        </UiChatMessageBubble>
        <UiChatMessageBubble>
          <UiChatMessageBubbleContent>Their new admin asked about SSO again, by the way.</UiChatMessageBubbleContent>
          <UiChatMessageBubbleReactions>
            <UiChatMessageBubbleReaction v-for="reaction in two" :key="reaction.id" :value="reaction.value">
              <UiIcon v-if="reaction.icon" :name="reaction.icon" />
            </UiChatMessageBubbleReaction>
          </UiChatMessageBubbleReactions>
        </UiChatMessageBubble>
      </UiChatMessage>

      <UiChatMessage align="end">
        <UiChatMessageBubble>
          <UiChatMessageBubbleContent>Amazing work, I'll put it in the Friday update.</UiChatMessageBubbleContent>
          <UiChatMessageBubbleReactions>
            <UiChatMessageBubbleReaction v-for="reaction in one" :key="reaction.id" :value="reaction.value">
              <UiChatMessageBubbleReactionAvatar
                v-if="withWho"
                :src="reaction.person.avatar"
                :name="reaction.person.name"
              />
            </UiChatMessageBubbleReaction>
          </UiChatMessageBubbleReactions>
        </UiChatMessageBubble>
      </UiChatMessage>
    </UiChat>
  </div>
</template>
