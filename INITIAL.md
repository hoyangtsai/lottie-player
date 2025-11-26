## Task Overview:

The goal is to create a single-page application that integrates and synchronizes
multiple Lottie players and versions, including but not limited to:

1. DotLottieWeb
2. Skottie
3. LottieWeb

The application should load a .lottie animation file and play it simultaneously
across all players. Users should be able to control the animation (play, pause,
seek, stop, loop) and apply these controls to all players in a synchronized manner
or individually.

Here is a sample UI for inspiration.
![Sample UI](./UI.png)

## FEATURE:

### Requirements

1. UI Features:
	- A control panel to load a .lottie animation file.
	- Stretch goal: Find a clean UX to load multiple .lotties and their versions simultaneously
	- Global playback controls (e.g., Play, Pause, Stop, Seek, Zoom) that apply to all players simultaneously.
	- Individual controls for each player.
	- A visual indicator showing the current playback time for each player.
	- Allow the user to adjust playback controls globally OR individually for each player.
2. State Management:
	- Use XState to manage the state of the application and synchronization across all players.
	- Ensure proper handling of asynchronous events, such as file loading or seeking.
	- Demonstrate how state machines or statecharts are used to model the synchronization of multiple independent players.
	- Users should be able to undo and redo any actions they’ve taken on the browser, taking them back to the previous state.
3. Player Integration:
	- Implement and configure the four specified Lottie players.
	- Ensure seamless integration and consistent behavior across all players.
	- Handle edge cases, such as mismatched player capabilities or unsupported features.
4. Rendering and Performance:
	- Demonstrate strategies for optimizing rendering performance with multiple players.
	- Discuss how your solution scales with additional players.
5. Code Quality and Best Practices:
	- Use React and TypeScript.
	- Apply modern state management practices.
	- Style the application with Tailwind CSS.
	- Include linting, testing, and adherence to web development best practices.

## DOCUMENTATION:

xState documentation: https://xstate.js.org/docs/
Lottie web documentation: https://lottie.airbnb.tech/#/web

## OTHER CONSIDERATIONS:

- Include the project structure in the README.
