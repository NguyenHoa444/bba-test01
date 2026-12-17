function createCharacters() {
    let characters = [
        { name: "Hoa", level: 1, health: 400 },
        { name: "Mai", level: 2, health: 5000 }
    ];
    let charactersPowerUp = characters.map(item => {
        return {
            name: item.name.toUpperCase(),
            level: item.level * 2,
            health: item.health * 3
        }
    }
    );
    console.log(charactersPowerUp);
    let possibleWinners = characters.filter(item1 => item1.health > 1000)
    console.log(possibleWinners)
}
createCharacters()

function printLeaderboard() {
    const players = [
        { name: "Hoa", score: 2000 },
        { name: "Mai", score: 1000 },
        { name: "Hien", score: 3000 },
        { name: "Ha", score: 5000 },
    ];
    let sortPlayers = players.sort((a, b) => b.score - a.score);
    console.log(sortPlayers)
    for (i = 0; i < sortPlayers.length; i++) {
        let rank;
        if (i === 0) { rank = "🥇" }
        else if (i === 1) { rank = "🥈" }
        else if (i === 2) { rank = "🥉" }
        else { rank = i + 1 };
        console.log(rank + " " + sortPlayers[i].name + "-" + sortPlayers[i].score)
    }
}
printLeaderboard()