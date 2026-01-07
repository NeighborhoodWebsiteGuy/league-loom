---
name: box-score-editor
description: Patterns for building hover-to-edit box score tables with real-time updates. Use when implementing the gamekeeper dashboard.
allowed-tools: Read, Write, Edit
---

# Box Score Editor Patterns

This skill provides patterns for building the hover-to-edit box score functionality in the gamekeeper dashboard.

## Component Architecture

### BoxScoreTable
```tsx
// Main table component
interface BoxScoreTableProps {
  gameId: string;
  teamId: string;
  players: Player[];
  stats: PlayerGameStats[];
  onStatUpdate: (playerId: string, stat: StatType, value: number) => void;
}
```

### EditableStatCell
```tsx
// Individual stat cell with hover-to-edit
interface EditableStatCellProps {
  value: number;
  playerId: string;
  statType: StatType;
  onUpdate: (value: number) => void;
}
```

## Hover-Edit Implementation

### Using Radix UI Popover
```tsx
import * as Popover from '@radix-ui/react-popover';

function EditableStatCell({ value, onUpdate }) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState(value);

  return (
    <Popover.Root open={isOpen} onOpenChange={setIsOpen}>
      <Popover.Trigger asChild>
        <td className="cursor-pointer hover:bg-muted/50 transition-colors">
          {value}
        </td>
      </Popover.Trigger>
      <Popover.Content>
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(Number(e.target.value))}
          onBlur={() => {
            onUpdate(inputValue);
            setIsOpen(false);
          }}
          autoFocus
        />
      </Popover.Content>
    </Popover.Root>
  );
}
```

## State Management with Zustand

```tsx
import { create } from 'zustand';

interface GameState {
  events: GameEvent[];
  stats: Record<string, PlayerStats>;
  undoStack: GameEvent[];
  redoStack: GameEvent[];

  addEvent: (event: GameEvent) => void;
  undo: () => void;
  redo: () => void;
  updateStat: (playerId: string, stat: StatType, value: number) => void;
}

const useGameStore = create<GameState>((set, get) => ({
  events: [],
  stats: {},
  undoStack: [],
  redoStack: [],

  addEvent: (event) => {
    set((state) => ({
      events: [...state.events, event],
      undoStack: [...state.undoStack, event],
      redoStack: [], // Clear redo on new action
      stats: recalculateStats([...state.events, event]),
    }));
  },

  undo: () => {
    const { events, undoStack } = get();
    if (undoStack.length === 0) return;

    const lastEvent = undoStack[undoStack.length - 1];
    set((state) => ({
      events: state.events.filter(e => e.id !== lastEvent.id),
      undoStack: state.undoStack.slice(0, -1),
      redoStack: [...state.redoStack, lastEvent],
      stats: recalculateStats(state.events.filter(e => e.id !== lastEvent.id)),
    }));
  },

  redo: () => {
    const { redoStack } = get();
    if (redoStack.length === 0) return;

    const event = redoStack[redoStack.length - 1];
    set((state) => ({
      events: [...state.events, event],
      undoStack: [...state.undoStack, event],
      redoStack: state.redoStack.slice(0, -1),
      stats: recalculateStats([...state.events, event]),
    }));
  },
}));
```

## Debounced Updates

```tsx
import { useDebouncedCallback } from 'use-debounce';

function useStatUpdate(playerId: string) {
  const updateStat = useGameStore((state) => state.updateStat);

  const debouncedUpdate = useDebouncedCallback(
    (stat: StatType, value: number) => {
      updateStat(playerId, stat, value);
    },
    300 // 300ms debounce
  );

  return debouncedUpdate;
}
```

## Keyboard Navigation

```tsx
function useKeyboardNavigation() {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;

      switch (e.key) {
        case 'ArrowUp':
          // Move to cell above
          break;
        case 'ArrowDown':
          // Move to cell below
          break;
        case 'ArrowLeft':
          // Move to cell left
          break;
        case 'ArrowRight':
          // Move to cell right
          break;
        case 'Enter':
          // Open edit popover for focused cell
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);
}
```

## Optimistic UI with Rollback

```tsx
async function updateStatOptimistically(
  playerId: string,
  stat: StatType,
  newValue: number
) {
  const previousValue = getStatValue(playerId, stat);

  // 1. Update UI immediately
  setLocalStat(playerId, stat, newValue);

  // 2. Send to server
  const { error } = await supabase
    .from('game_stats')
    .update({ [stat]: newValue })
    .eq('player_id', playerId);

  // 3. Rollback on error
  if (error) {
    setLocalStat(playerId, stat, previousValue);
    toast.error('Failed to update stat');
  }
}
```

## Box Score Layout

```
┌────────────────────────────────────────────────────────────────┐
│ PLAYER        MIN  PTS  REB  AST  STL  BLK  TO   FG    3PT  FT │
├────────────────────────────────────────────────────────────────┤
│ J. Smith       32   24    8    5    2    1   3  8-15  4-8  4-5 │
│ M. Johnson     28   18    4    7    1    0   2  6-12  2-4  4-4 │
│ (hover any cell to edit)                                       │
└────────────────────────────────────────────────────────────────┘
```
