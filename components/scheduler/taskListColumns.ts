/**
 * Columns are defined once here; the header and every row use `grid-cols-subgrid` to line up with them.
 * Kept in its own module so the server-rendered skeleton can use it without importing dnd-kit.
 *
 * Tablet (< lg), 7 columns: workshop sits under the name, duration under the time range.
 *   drag | id | name + workshop | status | dependencies | time range + duration | details
 * Desktop (lg+), 9 columns:
 *   drag | id | name | workshop | status | dependencies | duration | time range | details
 *
 * Cells that exist in only one layout use `lg:hidden` / `hidden lg:block`;
 * a hidden grid item takes no column, so the rest still line up.
 */
export const taskListColumns =
  "grid grid-cols-[2rem_3rem_minmax(0,1.5fr)_7rem_minmax(0,1fr)_minmax(5.5rem,1fr)_2.5rem] items-center gap-x-3 " +
  "lg:grid-cols-[2rem_3.5rem_minmax(0,1.5fr)_minmax(0,1fr)_7rem_minmax(0,1fr)_3rem_minmax(0,1.5fr)_2.5rem] lg:gap-x-4";
