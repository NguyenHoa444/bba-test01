function capSoCoTongChiaHetCho17() {
    let count = 0;
    for (let i = 1; i <= 100; i++) {
        for (let j = 1; j <= 100; j++) {
            if ((i + j) % 17 === 0 && (i <= j)) {
                count++;
                console.log(i, j)
            }
        }
    }
    console.log(`Tổng cộng ${count} cặp`)
}
capSoCoTongChiaHetCho17()