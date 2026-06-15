const fetch_data = async () => {
    const res = await fetch("https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1");
    const data = await res.json();
    return data.deck_id;
}

const deck_id = await fetch_data();
const draw_card = async (deck_id) => {
    const draw_res = await fetch(`https://deckofcardsapi.com/api/deck/${deck_id}/draw/?deck_count=1`);
    const draw_data = await draw_res.json();
    return draw_data.cards;
}

// const red_cards = []
// const draw_Reds = async (deck_id) => {
//     for (let i = 0; red_cards.length < 10; i++) {
//         const card = await draw_card(deck_id);
//         console.log(card);
//         if (card[0].suit === "HEARTS" || card[0].suit === "DIAMONDS") {
//             console.log("Red card drawn: ", card);
//             red_cards.push(card[0]);
//         }
//         }
//     }
let card_sum = 0;
const facecard_value = {
    ACE: 1,
    JACK: 10,
    QUEEN: 10,
    KING: 10,
};

const draw_until_30 = async (deck_id) => {
    let card;
    for (let i = 0; i <= 10; i++) {
        card = await draw_card(deck_id);
        console.log(card);
        // if (card_sum <= 30) {
        //     card_sum += facecard_value[card[0].value] ?? Number(card[0].value) || 0;
        //     console.log("Card value added: ", card_sum);
        // }

        // else {
        //     console.log("Card sum exceeded 30. Stopping the draw.");
        // }
    }
}

 
console.log(await draw_until_30(deck_id));
console.log("Final card sum: ", card_sum);