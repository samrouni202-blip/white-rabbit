
// Everything the player owns and has finished. No page code in here.
class Player {
    static PACK_PRICE = 200;
    static PACK_SIZE = 5;
    static STEPS_PER_MODULE = 4;
    static LESSON_XP = 20;
    static GAME_XP = 80;

    // Chance of each rarity, best first. The last card in a pack uses the better odds.
    static ODDS = [["legendary", 0.02], ["epic", 0.07], ["rare", 0.21], ["common", 0.7]];
    static LAST_CARD_ODDS = [["legendary", 0.07], ["epic", 0.23], ["rare", 0.7]];

    constructor() {
        this.step = 9;
        this.earnedXp = 300;
        this.xp = 100;
        this.freePacks = 1;
        this.background = 0;
        this.badgeWorn = 1;
        this.spentExtras = 0;
        this.pack = null;
        this.packsOpened = 0;

        // Card id, then how many copies
        this.cards = new Map([[0, 2], [1, 1], [2, 1], [4, 1], [5, 2], [8, 1], [9, 1], [10, 1]]);
    }

    // Progress

    get moduleIndex() {
        return Math.floor(this.step / Player.STEPS_PER_MODULE);
    }

    get isFinished() {
        return this.step >= GameData.OPEN_MODULES * Player.STEPS_PER_MODULE;
    }

    get stepsDone() {
        return this.isFinished ? Player.STEPS_PER_MODULE : this.step % Player.STEPS_PER_MODULE;
    }

    moduleState(index) {
        if (index < this.moduleIndex) {
            return "done";
        }
        if (index === this.moduleIndex && !this.isFinished) {
            return "current";
        }
        return index >= GameData.OPEN_MODULES ? "soon" : "locked";
    }

    hasBadge(index) {
        const isFinalBadge = index === GameData.MODULES.length;
        return isFinalBadge ? this.moduleIndex >= GameData.MODULES.length : this.moduleState(index) === "done";
    }

    get badgeCount() {
        return GameData.BADGES.filter((badge, index) => this.hasBadge(index)).length;
    }

    // Finishes one lesson or game and says what it earned
    finishStep() {
        const module = this.moduleIndex;
        const isGame = this.stepsDone === Player.STEPS_PER_MODULE - 1;
        const oldRank = this.rank;
        const xp = isGame ? Player.GAME_XP : Player.LESSON_XP;

        this.step += 1;
        this.xp += xp;
        this.earnedXp += xp;

        const isRankUp = this.rank > oldRank;
        if (isRankUp) {
            this.freePacks += 1;
        }

        return { module, xp, badge: isGame ? module : null, rank: isRankUp ? this.rank : null };
    }

    // Rank only looks at XP earned, so spending never lowers it

    get rank() {
        return GameData.RANKS.findLastIndex((rank) => this.earnedXp >= rank.xp);
    }

    get nextRank() {
        return GameData.RANKS[this.rank + 1] || null;
    }

    get rankSummary() {
        return this.nextRank ? `${this.nextRank.xp - this.earnedXp} XP to ${this.nextRank.name}` : "Top rank";
    }

    get rankProgress() {
        if (!this.nextRank) {
            return 100;
        }
        const start = GameData.RANKS[this.rank].xp;
        return Math.max(4, ((this.earnedXp - start) / (this.nextRank.xp - start)) * 100);
    }

    // Packs

    get canOpenPack() {
        return this.freePacks > 0 || this.xp >= Player.PACK_PRICE;
    }

    openPack() {
        if (!this.canOpenPack) {
            return false;
        }
        if (this.freePacks > 0) {
            this.freePacks -= 1;
        } else {
            this.xp -= Player.PACK_PRICE;
        }

        const finishedBefore = this.finishedSets();
        const cards = this.drawPack().map((card) => ({ card, isNew: !this.cards.has(card.id) }));
        cards.forEach(({ card }) => this.cards.set(card.id, this.copiesOf(card) + 1));

        this.pack = { cards, finishedBefore, flipped: new Set() };
        this.packsOpened += 1;
        return true;
    }

    closePack() {
        this.pack = null;
    }

    get isPackFlipped() {
        return this.pack !== null && this.pack.flipped.size === Player.PACK_SIZE;
    }

    // The module this pack finished, if it finished one
    get newlyFinishedSet() {
        return this.finishedSets().find((index) => !this.pack.finishedBefore.includes(index));
    }

    drawPack() {
        const drawn = [];
        for (let slot = 0; slot < Player.PACK_SIZE; slot += 1) {
            const isLast = slot === Player.PACK_SIZE - 1;
            drawn.push(this.drawCard(isLast ? Player.LAST_CARD_ODDS : Player.ODDS, drawn));
        }

        // Every pack has something new until nothing is missing
        const missing = GameData.CARDS.filter((card) => !this.cards.has(card.id));
        if (missing.length > 0 && !drawn.some((card) => missing.includes(card))) {
            drawn[0] = Player.pickRandom(missing);
        }

        const order = Object.keys(GameData.RARITIES);
        return drawn.sort((first, second) => order.indexOf(first.rarity) - order.indexOf(second.rarity));
    }

    drawCard(odds, drawn) {
        // There are only two legendaries, so a rarity can run out. Roll again if it does.
        let choices = [];
        while (choices.length === 0) {
            const rarity = Player.rollRarity(odds);
            choices = GameData.CARDS.filter((card) => card.rarity === rarity && !drawn.includes(card));
        }
        return Player.pickRandom(choices);
    }

    static rollRarity(odds) {
        let roll = Math.random();
        for (const [rarity, chance] of odds) {
            roll -= chance;
            if (roll < 0) {
                return rarity;
            }
        }
        return odds[odds.length - 1][0];
    }

    static pickRandom(list) {
        return list[Math.floor(Math.random() * list.length)];
    }

    // Cards

    copiesOf(card) {
        return this.cards.get(card.id) || 0;
    }

    // Still face down in the open pack
    isWaiting(card) {
        return this.pack !== null && this.pack.cards.some((item, index) => item.card === card && !this.pack.flipped.has(index));
    }

    isNewInPack(card) {
        return this.pack !== null && this.pack.cards.some((item) => item.card === card && item.isNew);
    }

    // Owned, and not a surprise that's still face down
    knows(card) {
        return this.cards.has(card.id) && !(this.isWaiting(card) && this.isNewInPack(card));
    }

    get knownCount() {
        return GameData.CARDS.filter((card) => this.knows(card)).length;
    }

    finishedSets() {
        return GameData.MODULES
            .map((module, index) => index)
            .filter((index) => GameData.CARDS.filter((card) => card.module === index).every((card) => this.cards.has(card.id)));
    }

    get hasVisibleSet() {
        return this.finishedSets().some((index) => GameData.CARDS.every((card) => card.module !== index || !this.isWaiting(card)));
    }

    get extras() {
        const copies = [...this.cards.values()].reduce((total, count) => total + count - 1, 0);
        const unseen = this.pack ? this.pack.cards.filter((item, index) => !item.isNew && !this.pack.flipped.has(index)).length : 0;
        return copies - this.spentExtras - unseen;
    }

    swapFor(card) {
        const price = GameData.RARITIES[card.rarity].swapPrice;
        if (this.cards.has(card.id) || this.extras < price) {
            return false;
        }
        this.cards.set(card.id, 1);
        this.spentExtras += price;
        return true;
    }
}



