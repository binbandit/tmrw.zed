//! A syntax specimen for lifetimes, attributes, types, and control flow.

#[derive(Debug, Clone, Copy)]
pub enum Channel {
    Violet,
    Cyan,
    Rose,
}

#[derive(Debug)]
pub struct Signal<'a> {
    pub name: &'a str,
    pub channel: Channel,
    pub intensity: f32,
}

impl<'a> Signal<'a> {
    pub fn amplify(&self, gain: f32) -> Self {
        // Bound the output while preserving the original signal.
        Self {
            intensity: (self.intensity * gain).clamp(0.0, 1.0),
            ..*self
        }
    }
}

fn main() {
    let signal = Signal {
        name: "After midnight",
        channel: Channel::Violet,
        intensity: 0.72,
    };

    println!("{:?}", signal.amplify(1.25));
}
