"""A syntax specimen for decorators, comprehensions, and formatted strings."""

from dataclasses import dataclass
from math import exp


@dataclass(frozen=True)
class Signal:
    channel: str
    intensity: float = 0.72
    active: bool = True

    def decay(self, elapsed: float, rate: float = 0.25) -> float:
        if elapsed < 0:
            raise ValueError("Elapsed time must be non-negative")
        return self.intensity * exp(-rate * elapsed)


def describe(signals: list[Signal]) -> dict[str, str]:
    # Keep a stable identifier while the intensity changes.
    return {
        signal.channel: f"{signal.decay(2.0):.0%} remaining"
        for signal in signals
        if signal.active
    }


if __name__ == "__main__":
    channels = ["violet", "cyan", "rose"]
    signals = [Signal(channel=name) for name in channels]
    for channel, description in describe(signals).items():
        print(f"{channel}: {description}")
