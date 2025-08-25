// src/AnimationController.ts

export enum NPCState {
  Idle = "Idle",
  Walk = "Walk",
  Run = "Run",
  Jump = "Jump",
}

type AnimationCallback = () => void;

export class AnimationController {
  private animator: Animator;
  private currentState: NPCState;
  private clips: Map<NPCState, AnimationClip>;
  private onCompleteCallbacks: Map<NPCState, AnimationCallback[]>;

  constructor(private npc: GameObject) {
    this.animator = this.npc.addComponent(Animator);
    this.clips = new Map();
    this.onCompleteCallbacks = new Map();
    this.currentState = NPCState.Idle;
  }

  /**
   * Add an animation clip for a specific state
   */
  public addClip(state: NPCState, clip: AnimationClip) {
    this.clips.set(state, clip);
    this.onCompleteCallbacks.set(state, []);
  }

  /**
   * Play the animation for a given state
   */
  public play(state: NPCState) {
    if (this.currentState !== state) {
      this.currentState = state;
      const clip = this.clips.get(state);
      if (clip) {
        this.animator.play(clip, () => this.triggerComplete(state));
      }
    }
  }

  /**
   * Add a callback for when a specific animation finishes
   */
  public onAnimationComplete(state: NPCState, callback: AnimationCallback) {
    const callbacks = this.onCompleteCallbacks.get(state);
    if (callbacks) {
      callbacks.push(callback);
    }
  }

  /**
   * Returns the current animation state
   */
  public getState(): NPCState {
    return this.currentState;
  }

  /**
   * Internal: triggers callbacks for a finished animation
   */
  private triggerComplete(state: NPCState) {
    const callbacks = this.onCompleteCallbacks.get(state);
    if (callbacks) {
      callbacks.forEach((cb) => cb());
    }
  }

  /**
   * Simple FSM helper: change state based on input
   */
  public setState(state: NPCState) {
    if (state !== this.currentState) {
      this.play(state);
    }
  }
}