export const FORUM_THREAD_SLUGS = [
  'thread-detection',
  'thread-compat-a',
  'thread-compat-b',
  'thread-accounts',
] as const;

export type ForumThreadSlug = (typeof FORUM_THREAD_SLUGS)[number];