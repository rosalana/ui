import { section, type Article } from "../schema";

export default {
  title: "useColorBehind",
  description: "Get the color behind an element.",
  sections: [
    section(
      "usage",
      "Usage",
      "Pass a ref to an element and color is the color behind it: the backgrounds around the element, translucent ones mixed with what's under them, as a solid rgb(). The element itself needs no background.",
      `import { ref } from 'vue';
import { useColorBehind } from '@rosalana/ui';

const avatar = ref<HTMLElement | null>(null);
const { color } = useColorBehind(avatar);`,
    ),
    section(
      "reacting",
      "When it reads again",
      "It reads after mount, when the element changes and when the theme changes. When the background changes some other way, pass the ref that changes it as the second argument and it reads again with every change. process reads on demand.",
      `const surface = ref("#e0e7ff");
const { color } = useColorBehind(avatar, surface);`,
    ),
    section(
      "server",
      "On the server",
      "It reads the DOM, so color is undefined on the server and until mount. Background images and gradients are not read, and a background in the middle of a CSS transition is read as it is at that moment.",
    ),
  ],
  examples: [
    {
      file: "Cutout",
      title: "The color behind an avatar",
      description: "The status dot is cut out with the color behind the avatar, whatever the background is.",
    },
  ],
} satisfies Article;
