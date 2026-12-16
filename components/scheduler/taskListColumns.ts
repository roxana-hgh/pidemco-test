/**
 * Columns are defined once here; the header and every row use `grid-cols-subgrid` to line up with them.
 * drag | id | name | workshop | status | dependencies | duration | time range | details
 * Kept in its own module so the server-rendered skeleton can use it without importing dnd-kit.
 */
export const taskListColumns =
  "grid grid-cols-[2rem_3.5rem_minmax(0,1.5fr)_minmax(0,1fr)_7rem_minmax(0,1fr)_3rem_minmax(0,1.5fr)_2.5rem] items-center gap-x-4";
