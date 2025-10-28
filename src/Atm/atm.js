const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout,
});

const correctPIN = 1234;
let balance = 15000;

function askPIN() {
  readline.question("Enter PIN: ", (pin) => {
    if (parseInt(pin) === correctPIN) {
      console.log("✅ PIN verified successfully!\n");
      atmMenu();
    } else {
      console.log("❌ Incorrect PIN. Please try again.\n");
      askPIN(); // ask again if wrong
    }
  });
}

function atmMenu() {
  readline.question("Enter withdrawal amount (or type 'exit' to quit): ", (amount) => {
    if (amount.toLowerCase() === "exit") {
      console.log("💳 Thank you for using our ATM!");
      readline.close();
      return;
    }

    amount = parseInt(amount);

    // Check if amount is a valid number
    if (isNaN(amount)) {
      console.log("❌ Invalid input. Please enter a number.\n");
      return atmMenu();
    }

    // Condition 1: Multiple of 500
    if (amount % 500 !== 0) {
      console.log("⚠️ Invalid amount. Must be a multiple of 500.\n");
      return atmMenu();
    }

    // Condition 2: Sufficient balance
    if (amount > balance) {
      console.log("🚫 Insufficient balance.\n");
      return atmMenu();
    }

    // Valid transaction
    balance -= amount;
    console.log(`✅ Transaction successful! New balance: ${balance}\n`);

    // Loop again
    atmMenu();
  });
}

// Start ATM program
askPIN();
