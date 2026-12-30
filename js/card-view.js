
// Builds the HTML for a card or a pack, so every screen draws them the same way.
class CardView {
    static card(card, options = {}) {
        const { isFaceDown = false, isFlipping = false, tag = "", index = 0 } = options;
        const rarity = GameData.RARITIES[card.rarity];
        const isBig = card.rarity === "epic" || card.rarity === "legendary";

        const classes = ["card", `card--${card.rarity}`];
        if (isFaceDown) {
            classes.push("card--face-down");
        }
        if (isFlipping) {
            classes.push(isBig ? "flip-in--big" : "flip-in");
        }

        // The label must not give away a card that's still face down
        const label = isFaceDown ? "Face-down card, click to flip" : `${card.name}, ${rarity.name}. ${card.quote}`;

        return `
            <button type="button" class="${classes.join(" ")}" data-index="${index}" aria-label="${CardView.escape(label)}">
                ${tag ? `<span class="card__tag ${tag === "Extra" ? "card__tag--extra" : ""}">${tag}</span>` : ""}
                <span class="card__front">
                    <span class="card__top">
                        <span>${card.rarityLabel || `${rarity.name} ${rarity.mark}`}</span>
                        <span>${card.number || `${card.id + 1}/${GameData.CARDS.length}`}</span>
                    </span>
                    ${CardView.picture(card)}
                    <span class="card__name">${card.name}</span>
                    <span class="card__quote">${card.quote}</span>
                </span>
                <span class="card__back">
                    <svg viewBox="0 0 120 110" aria-hidden="true"><use href="#face"></use></svg>
                </span>
            </button>`;
    }

    static picture(card) {
        const file = GameData.fileName(card.name);
        return `<span class="picture picture--module-${card.module + 1}" style="background-image: url('images/cards/${file}.svg')"></span>`;
    }

    static pack() {
        return `
            <span class="pack">
                <svg class="pack__top" viewBox="0 0 300 60" aria-hidden="true"><use href="#pack-top"></use></svg>
                <svg class="pack__body" viewBox="0 0 300 370" aria-hidden="true"><use href="#pack-body"></use></svg>
            </span>`;
    }

    static badgeImage(index) {
        return `images/badges/${GameData.fileName(GameData.BADGES[index].name)}.svg`;
    }

    static rankImage(index) {
        return `images/ranks/${GameData.fileName(GameData.RANKS[index].name)}.svg`;
    }

    // Some quotes have double quotes in them, which would end an attribute early
    static escape(text) {
        return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
    }
}



