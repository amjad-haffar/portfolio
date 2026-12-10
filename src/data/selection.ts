import type { Gift } from './gifts';

export function selectGift(collection: readonly Gift[], openedIds: readonly string[]) {
  return collection.find((gift) => !openedIds.includes(gift.id));
}

export function giftMessage(opened: number, remaining: number) {
  if (remaining === 0) return 'Well, there goes my entire inventory.';
  if (opened === 1) return "";
  if (opened === 2) return "It's supposed to be one per person, but...";
  if (opened === 3) return "Someone's getting greedy.";
  if (opened === 4) return 'This is becoming a problem.';
  if (opened === 5) return 'At this point, just take the wrapping paper too.';
  if (opened === 6) return 'You do realise there’s an entire website behind this, right?';
  return '';
}
