
// Access Modifiers
class BankAccount {
  public readonly accountNumber: string;
  protected balance: number;
  private pinCode: string;

    constructor(accountNumber: string, openingBalance: number, pinCode: string) {
    this.accountNumber = accountNumber;
    this.balance = openingBalance;
    this.pinCode = pinCode;
  }

  public verifyPin(inputPin: string): boolean {
    return this.pinCode === inputPin;
  }

  public getBalance(): number {
    return this.balance;
  }

  // base withdraw method
  public withdraw(amount: number): string {
    if (amount <= 0) {
      return "Invalid withdrawal amount";
    }
    if (amount > this.balance) {
      return "Insufficient balance";
    }
    this.balance -= amount;
    return `Withdrawn Rs. ${amount}, Remaining balance: Rs. ${this.balance}`;
  }
}


// extends keyword
class SavingsAccount extends BankAccount {
  private readonly minBalance: number = 5000;

// super keyword
  constructor(accountNumber: string, openingBalance: number, pinCode: string) {
    super(accountNumber, openingBalance, pinCode);
  }

// Method overriding
  public override withdraw(amount: number): string {
    if (amount > 0 && this.balance - amount < this.minBalance) {            // 'this.balance' is accessible here because it is protected
       return `Cannot withdraw Rs. ${amount} because minimum balance of Rs. ${this.minBalance} is required`;
    }
    
    return super.withdraw(amount);                                          // here reused the parent withdrawal logic via super keyword
  }

  public getAccSummary(): string {
    return `Savings: [${this.accountNumber}] | Balance: Rs. ${this.balance}`;
  }
}


const savingsAccz = new SavingsAccount("ACC-8645345345", 20000, "4321");

console.log("Account No:", savingsAccz.accountNumber);
console.log("PIN Valid:", savingsAccz.verifyPin("4321"));
console.log(savingsAccz.withdraw(17000));
console.log(savingsAccz.withdraw(8000));                    // Succeeds via super.withdraw()
console.log(savingsAccz.getAccSummary());