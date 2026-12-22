function makeWallet(start) {
    let money = start;

    return {
        add(x) {
            money = money + x;
        },

        spend(x) {
            if (x > money) {
                console.log("Insufficient balance");
            } else {
                money = money - x;
            }
        },

        balance() {
            return money;
        }
    };
}

const wallet = makeWallet(1000);

wallet.add(500);
console.log(wallet.balance());

wallet.spend(300);
console.log(wallet.balance());

wallet.spend(2000);
console.log(wallet.balance());