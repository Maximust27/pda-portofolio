// A reversible circular stack: the outgoing front card peels sideways,
// moves behind the other cards, and settles at the back. No click or hover
// is involved in changing the active project.
export function getDeckPose(index: number, progress: number, count: number) {
  const front = Math.floor(progress);
  const phase = progress - front;
  const rank = (index - front + count) % count;
  const depth = Math.min(rank === 0 ? (count - 1) * phase : rank - phase, 4);
  const peel = rank === 0 ? Math.sin(Math.PI * phase) : 0;
  return {
    x: depth * 3.4 + peel * 43,
    y: -depth * 3.2 - peel * 13,
    rotation: depth * 1.8 + peel * 19,
    scale: 1 - depth * .045,
    z: rank === 0 && phase < .55 ? count + 1 : rank === 0 ? 0 : count - rank,
    opacity: 1 - depth * .045,
  };
}
