# Becoming

Becoming is an interactive generative forest made of sound, weather, and time. Trees appear on their own or by hand, grow into chords, gather into shifting harmonies, and eventually wilt, shed, break apart, and fade. As the forest thickens, dissonance rises and begins to shape the wind, visual tension, rain, and the lifespan of every tree in the scene.

## Running Locally

- Open `index.html` directly in a browser, or
- Run `npm run dev` and open the local server

## Controls

| Control | Action |
|---|---|
| Click | Start the piece. In sound mode, clicking the field also sends a struck tone into the space. |
| `M` or Music button | Toggle sound on or off |
| `P` or Plant button | Toggle planting mode |
| Click-drag / hold in planting mode | Plant a tree and set trunk width |
| Pause button or `Pause` / media play-pause key | Pause or resume the simulation |
| Controls button | Open the control panel for evolve, harmony, effects, atmosphere, forest, and interaction controls |

## Control Panel

### Evolve

When evolve is on, the piece slowly drifts on its own. It changes harmony over time and also nudges reverb, delay, filter, resonance, wind, spawn rate, growth rate, linger time, tree volume, and season toward new targets that respond to the current dissonance level. At slow settings, those changes can take minutes to fully pass through the forest.

If you move a control while evolve is running, evolve keeps going from that new position. It does not snap back to an older target.

### Harmony

- Choose the active scale and key
- Switch between manual harmony and evolving harmony
- Set how quickly evolving harmony moves

### Effects

- Reverb mix and reverb on/off
- Delay time, feedback, and delay on/off
- Main filter cutoff and resonance

### Atmosphere

- Wind amount and wind on/off
- Season buttons with a gradual fade between winter, spring, summer, and autumn

### Forest

- Spawn density
- Tree growth rate
- Linger time
- Tree volume

### Interaction

- Sound toggle
- Plant toggle

## How The Piece Works

### Trees

Each tree moves through five states:

| State | What happens |
|---|---|
| Growing | Branches extend gradually and leaves appear at the tips. Sound fades in with the growth. |
| Resting | The tree is fully grown and sustaining. Its lifespan is affected by the linger setting and by dissonance. |
| Breaking | The tree starts to wilt. Branches sag, pull inward, thin out, and lose leaves at uneven rates. Some limbs can break free and fall. |
| Fading | The dead form lingers as opacity drains away. Remaining leaves and debris continue to fall. |
| Dead | The tree is removed from the scene. |

Trees do not all die the same way. Each tree gets its own decay profile, so some hold their trunk longer, some droop harder, some lose leaves sooner, and some drop more wood.

### Harmony And Dissonance

Each tree is assigned a chord drawn from the current scale. The exact voicing depends on the tree's structure, size, spread, depth, and brightness. As more trees sound together, the forest mixes itself to avoid overload while still feeling full.

Dissonance is a blend of three things:

- Harmonic motion tension from chord and scale changes
- Roughness across active synthesized voices
- Live analysis of the output signal

That combined dissonance value drives both sound and image.

### Weather And Tension

As dissonance rises:

- Wind becomes more active
- Leaf shedding increases
- Storm shake begins
- Rain fades in
- A ground drone grows in
- Older trees reach breakdown sooner

The weather is not decorative. It is part of the same feedback loop as the harmony and the forest density.

### Leaf Color And Season

Leaf color follows a seasonal map that you can steer directly with the season buttons, with harmony acting as a smaller nudge inside that season:

- The chosen season sets the main position of the forest on the year wheel
- Season changes fade gradually instead of switching instantly
- Under slow evolve settings, a full seasonal turn can take minutes rather than flipping quickly
- Spring keeps leaves in the canopy, but they stay lighter and fresher than the denser summer greens
- The current key and scale only nudge that position, so the harmony still colors the field without overriding the chosen season
- In autumn, trees do not all shift to the same tone: some stay more yellow, some turn orange, and some deepen into red before dropping leaves
- Rising tension pushes leaf drop and desaturation more than hue, so the forest passes through autumn color before it reaches bare branches
- Each tree carries its own seasonal offset, tint, and deciduous behavior, so budding and shedding stay staggered instead of flipping all at once
- Seasonal color changes are smoothed over time so the palette drifts instead of snapping

That means the forest can move through fresh greens, deep summer greens, yellow and rust tones, and periods of near-bare branches, all while staying tied to the same harmony system that drives the sound.

### Sound Layers

The piece combines several kinds of sound:

- Tree chords, generated from each tree's form
- Planting and growth sounds
- Wind bed, high rustle, and gust whooshes
- Rain at higher tension
- A low ground drone that tracks the lowest active tree register
- Click-triggered struck tones in sound mode

### Visual Behavior

- Trees are placed in depth using a perspective field plus a layout profile that changes the overall forest shape from run to run
- Near trees appear larger, darker, and more physically present
- Wind builds through a smoothed directional field so gusts travel across the forest instead of bending every tree in sync
- New growth keeps appearing in the background as well as the foreground, so distant saplings continue to fill in the scene
- Leaf color and leaf density track the season-led cycle with harmony nudges layered into it
- During decay, branches deform downward and inward before fading
- Fallen leaves and wood keep their source depth so distant debris stays smaller and fainter

## Settings

The piece stores its current settings locally in the browser, including:

- Sound mute state
- Plant mode state
- Sidebar width and open/closed state
- Harmony, effect, and atmosphere settings
- Forest and season settings

## Notes

- The title of the piece is **Becoming**
- This repository is for the browser-based artwork, not an npm package
- A small debug HUD still exists in the code for development use
