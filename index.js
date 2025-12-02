const bankAccount = {
    accountNumber: 1234567890,
    balance: 1000,
    owner: "Anna Nowak",
    showText: function() {
        return "Lubię walczyć ze złem";
    }

}

bankAccount.deposit = function(amount) {
bankAccount.balance += amount;
console.log("saldo: " + bankAccount.balance);
};

bankAccount.withdraw = function(amount) {
    bankAccount.balance -= amount;
    console.log("saldo: " + bankAccount.balance);
};

bankAccount.getBalance = function() {
    console.log("saldo: " + bankAccount.balance);
};

bankAccount.deposit(500);
bankAccount.withdraw(300);
bankAccount.getBalance();