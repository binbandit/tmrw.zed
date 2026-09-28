# After midnight

Tomorrow pairs **clear structure** with *quiet surfaces*.
Its spectrum appears in small details: `resolveSignals`, a type, a cursor.

## Working notes

- Keep ordinary variables neutral.
- Make comments readable without competing with the code.
- Give selections enough contrast to remain visible.

> A theme should still feel comfortable when the screen is full of work.

```ts
const signal = { channel: "violet", intensity: 0.72 };
const visible = signal.intensity > 0.08;
```

| State | Meaning |
| --- | --- |
| Active | Ready to receive input |
| Muted | Available, without emphasis |

Read the [design notes](../docs/design.md).
