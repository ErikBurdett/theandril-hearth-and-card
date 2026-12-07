import { skillNames } from "../content/wording";
import {
  cardById,
  effectText,
  type Card,
  type Effect,
} from "../content/catalog";
import {
  stackTarget,
  triggerNames,
  type Battle,
  type Target,
} from "../sim/battle";

export function battleTargetName(b: Battle, target: Target) {
  const side = target.side === "player" ? "Your" : "Opposing";
  if (target.kind === "hearth") return `${side} hearth`;
  const entry =
    target.kind === "stack"
      ? b.stack.find((item) => item.uid === target.uid)
      : b[target.side].board.find((permanent) => permanent.uid === target.uid);
  return entry
    ? `${side} ${cardById[entry.cardId].name} #${entry.uid}`
    : "Target has left play";
}

export function spellDescription(card: Card) {
  if (card.type === "Instant" || card.type === "Sorcery")
    return effectText(card.effect, card.amount);

  if (card.type === "Creature") {
    const skills = card.keywords.map((keyword) => skillNames[keyword]);
    if (card.trigger !== "none") skills.push(triggerNames[card.trigger]);
    const body = [`${card.attack}/${card.health} companion`, ...skills].join(
      " · ",
    );
    return card.effect === "none"
      ? body
      : `${body}. On arrival: ${effectText(card.effect, card.amount)}`;
  }
  if (card.type === "Hero") return `Enters with ${card.loyalty} devotion.`;
  return card.rules;
}

export function stackDescription(b: Battle, item: Battle["stack"][number]) {
  if (item.trigger) {
    const live =
      item.sources?.filter((uid) =>
        b[item.owner].board.some((p) => p.uid === uid),
      ).length ?? 0;
    if (!live) return "No sources remain. This trigger will fade.";
    switch (item.trigger) {
      case "gather":
      case "lifegain":
      case "spellcraft":
        return "Each remaining source gains a +1/+1 counter.";
      case "welcome":
        return `Gain ${live} life.`;
      case "recordwork":
        return effectText("draw", live);
      case "mourning":
        return `Deal ${live * item.amount} damage to the opposing hearth.`;
    }
  }
  const card = cardById[item.cardId],
    effect = item.effect as Effect;
  const text =
    !item.ability && card.type !== "Instant" && card.type !== "Sorcery"
      ? spellDescription(card)
      : (effectText(effect, item.amount) ?? "");
  const target = stackTarget(item);
  return target ? `${text} → ${battleTargetName(b, target)}` : text;
}
