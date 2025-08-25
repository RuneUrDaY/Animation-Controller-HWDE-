const npc = new GameObject("CustomNPC");

// Create controller
const controller = new AnimationController(npc);

// Add animation clips
controller.addClip(NPCState.Idle, new AnimationClip("Idle", "fbx/idle.fbx"));
controller.addClip(NPCState.Walk, new AnimationClip("Walk", "fbx/walk.fbx"));

// Play idle at start
controller.play(NPCState.Idle);

// Hook into animation complete
controller.onAnimationComplete(NPCState.Walk, () => {
  console.log("Walk animation finished!");
});

// Change animation via FSM
controller.setState(NPCState.Walk);