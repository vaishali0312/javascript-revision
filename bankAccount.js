// bankAccount.js
function createBankAccount(initialBalance = 0) {
  let balance = initialBalance;
  const history = [];

  function deposit(amount) {
    if (amount <= 0) {
      return "Deposit amount must be positive";
    }
    balance += amount;
    history.push({ type: "DEPOSIT", amount, balance });
    return balance;
  }

  function withdraw(amount) {
    if (amount <= 0) {
      return "Withdrawal amount must be positive";
    }
    if (amount > balance) {
      return "Insufficient funds";
    }
    balance -= amount;
    history.push({ type: "WITHDRAW", amount, balance });
    return balance;
  }

  function getBalance() {
    return balance;
  }

  function getTransactionHistory() {
    return [...history];
  }

  return { deposit, withdraw, getBalance, getTransactionHistory };
}

// Example
const acc = createBankAccount(100);
console.log(acc.deposit(50));
console.log(acc.withdraw(30));
console.log(acc.getTransactionHistory());