import { assetUrl } from "../content/artwork";
import { useEffect, useRef } from "react";
import {
  cards,
  cardById,
  setById,
  buyback,
  manaNames,
} from "../content/catalog";
import { skillNames, skillReminders } from "../content/wording";
import { cardLore } from "../content/lore";
import type { Game } from "../sim/game";
import { CardView } from "./CardView";
import { CardInspectContext } from "./CardInspectContext";
export function CardDetail({
  id,
  game,
  onClose,
}: {
  id: string;
  game: Game;
  onClose: () => void;
}) {
  const box = useRef<HTMLDivElement>(null),
    close = useRef<HTMLButtonElement>(null),
    card = cardById[id],
    set = setById[card.setId],
    lore = cardLore(card),
    n = game.collection[id] ?? 0,
    d = game.deck.filter((x) => x === id).length;
  useEffect(() => {
    close.current?.focus();
  }, []);
  return (
    <div
      ref={box}
      className="card-detail-scrim"
      role="dialog"
      aria-modal="true"
      aria-label={`Inspect ${card.name}`}
      onClick={onClose}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          onClose();
        }
        if (e.key === "Tab") {
          const controls = Array.from(
            box.current!.querySelectorAll<HTMLElement>(
              'button, a, input, select, [tabindex="0"]',
            ),
          ).filter((el) => !el.hasAttribute("disabled"));
          const first = controls[0],
            last = controls.at(-1);
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last?.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first?.focus();
          }
        }
      }}
    >
      <button
        ref={close}
        className="detail-close"
        onClick={onClose}
        aria-label="Close card inspection"
      >
        ×
      </button>
      <div className="card-detail" onClick={(e) => e.stopPropagation()}>
        <div className="detail-card">
          <CardInspectContext.Provider value={null}>
            <CardView
              card={card}
              showcase
              illuminated={(game.illuminated[id] ?? 0) > 0}
              foil={!(game.illuminated[id] ?? 0) && (game.foils[id] ?? 0) > 0}
            />
          </CardInspectContext.Provider>
          <span className="eyebrow">
            {set.code} · {String(card.number).padStart(3, "0")} /{" "}
            {String(cards.filter((c) => c.setId === set.id).length).padStart(
              3,
              "0",
            )}{" "}
            · {card.rarity}
          </span>
        </div>
        <div className="detail-record">
          <div className="eyebrow">FROM ERILIAN’S PRIVATE GRIMOIRE</div>
          <h2>{card.name}</h2>
          <p className="detail-subtitle">
            {card.type} · {card.tradition} · {manaNames[card.color]}
          </p>
          {card.keywords.length > 0 && (
            <section aria-label="Combat skills">
              <h3>Combat skills</h3>
              {card.keywords.map((key) => (
                <p key={key}>
                  <strong>{skillNames[key]}</strong> · {skillReminders[key]}
                </p>
              ))}
            </section>
          )}
          {card.type === "Hero" && (
            <section aria-label="Hero abilities">
              <h3>Using devotion</h3>
              <p>
                Choose one ability per turn during your main phase with an empty
                stack. Devotion changes on activation. The ability can still
                resolve if the Hero leaves the table.
              </p>
            </section>
          )}
          <blockquote>{lore.flavor}</blockquote>
          <div className="detail-inventory">
            <span>
              <b>{n}</b> owned
            </span>
            <span>
              <b>{d}</b> in your deck
            </span>
            <span>
              <b>{game.foils[id] ?? 0}</b> foil ·{" "}
              <b>{game.illuminated[id] ?? 0}</b> illuminated
            </span>
            <span>
              <b>{Math.max(0, n - d)}</b> spare
            </span>
          </div>
          <section>
            <h3>{set.name}</h3>
            <small>
              {set.era} · {lore.place}
            </small>
            <p>{lore.account}</p>
            {card.id === "ashfall.16" && (
              <p>
                Ilthen is the chronicler known as Ledgerbone. Erilian, your
                tavern’s keeper, is a different lich.
              </p>
            )}
            <p className="uncertain-record">{lore.uncertainty}</p>
          </section>
          {lore.collectorNote && (
            <section className="collector-marginalia">
              <h3>A closer reading</h3>
              <p>{lore.collectorNote}</p>
            </section>
          )}
          {lore.factions.length > 0 && (
            <section className="collector-marginalia">
              <h3>Faction connections</h3>
              <small>Collector comparisons · RR 2447</small>
              {lore.factions.map((f) => (
                <div key={f.id}>
                  <h4>{f.name}</h4>
                  <p>{f.lens}</p>
                  <p>{f.tension}</p>
                </div>
              ))}
            </section>
          )}
          <details>
            <summary>History and present-day continuity</summary>
            <p>{lore.continuity}</p>
            <small>
              Book of Broken Roads and Faction Bible · {lore.revision}. Faction
              comparisons do not change this card’s era, rules or original
              illustration.
            </small>
          </details>
          <div className="keeper-note">
            <img
              src={assetUrl("/art/animation/player.erilian-idle.png")}
              alt=""
            />
            <div>
              <small>ERILIAN’S MARGIN NOTE</small>
              <p>“{lore.keeperNote}”</p>
            </div>
          </div>
          <footer>
            <span>
              {set.folio
                ? lore.chapter
                : `The Book of Broken Roads · ${lore.chapter}`}
            </span>
            <small>
              Collector’s retelling · spare-copy value {buyback(card)} crowns
            </small>
          </footer>
        </div>
      </div>
    </div>
  );
}
