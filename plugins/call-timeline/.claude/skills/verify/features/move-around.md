# Move around

The timeline stays at the newest call while Claude works. When people scroll up, go to an older call or expand one, it stays there until they go back to the end. A filter above the calls shows all of them, only those that run, or only those that failed.

## Sub-features

- `move-follow`: new calls come into view, unless the person is somewhere else in the list.
- `move-filter`: All, Running or Failed.
- `move-keys`: Up, Down, Enter and Esc, in a terminal.
- `move-click`: a click on a call or on the filter.
- `move-resize`: another size of the window keeps the place in the list.

## How to get to it (user POV)

- Turn the wheel over the timeline.
- Click a call or the filter.
- In a terminal, run `/timeline`, and then use the keys.

## Driving it with pnpm run drive

Preconditions: take at least two turns, because the calls of the first one all fit into the window.

- **It goes along.** `pnpm run drive turn turn turn`. The last line of the pane has `↑`, and no `↓`.
- **It stays where the person is.** `pnpm run drive turn turn wheel:up turn wheel:down turn`. After step 4, the last line has `↓`. After step 6, it doesn't.
- **Up, Down, Enter, Esc.** `pnpm run drive turn turn type:/timeline "press:Up Up" press:Enter press:Enter press:Escape`. `┃` goes up by two calls. Enter expands that call, and Enter again collapses it. After Esc, `┃` is gone, and you can write a prompt.
- **Filter with the mouse.** `pnpm run drive turn turn turn "click:All ▾" click:Failed "see:Failed ▾"`. Only the failed calls are left.
- **Only look at the filter.** `pnpm run drive turn turn "click:All ▾" see:Running press:Escape press:Escape turn`. The timeline still goes along: at the end, the last line has no `↓`. Do the same with `wheel:up` before the click, and it stays at the top.
- **Filter with the keys.** `pnpm run drive turn type:/timeline "press:Up Up Up Up Up Up Up Up Up" "press:Down Down" press:Enter "see:▾" press:Tab`. At the filter, its menu opens. Enter chooses, and Tab goes to the first call that is left.
- **Another size.** `pnpm run drive turn turn turn wheel:up "click:seq 1 20000" size:120x44 size:109x44 size:240x60`. The expanded call stays at the top of the list in each size. In the narrowest one, the pane is above the prompt box.
- **The tests.** `pnpm run test:e2e --project=sessions -g "goes along|keys go|filter"`.

## Gotchas

- `/timeline` goes to the end by itself. So don't use it right before you check whether the timeline followed.
- After you used the keys, press Escape before the next `turn`. Otherwise the prompt goes to the timeline.
- At the filter, Up and Down move in its menu, and don't go back to the calls. Enter and then Tab do.
- The keys work only in a terminal. In the desktop app and VS Code, the app decides about the focus and the scrolling, and no test sees that.
- Two quick clicks at the same place select a word, and keys that arrive in the same moment only scroll. A person is never that fast. `pnpm run drive` and the `terminal` of a test avoid both, so use them.
