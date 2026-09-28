package main

import (
	"fmt"
	"math"
)

type Signal struct {
	Channel   string
	Intensity float64
	Active    bool
}

// Amplify keeps the output within the visible range.
func (s Signal) Amplify(gain float64) Signal {
	s.Intensity = math.Min(1, math.Max(0, s.Intensity*gain))
	return s
}

func (s Signal) String() string {
	if !s.Active {
		return "No signal"
	}
	return fmt.Sprintf("%s / %.0f%%", s.Channel, s.Intensity*100)
}

func main() {
	signal := Signal{Channel: "violet", Intensity: 0.72, Active: true}
	fmt.Println(signal.Amplify(1.25))
}
