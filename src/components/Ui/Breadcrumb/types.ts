/** One level of a breadcrumb rendered from data. */
export interface Crumb {
  /** Text of the level. */
  label: string;
  /** Page the level links to, opened with Inertia's Link. Leave it out on levels handled by `@select`. */
  href?: string;
  /** Icon in front of the label (`set:icon`). */
  icon?: string;
}
