
// readonly property
class bankAccount {
  readonly accountNo: string;
  holderName: string;
  balance: number;

// static variable & static constant
  static readonly bankCode: string = "PARABANK";
  static defaultCurrency: string = "INR";

// Constructor
  constructor(accountNumber: string, bankHolderName: string, initialBalance: number) {
    this.accountNo = accountNumber;
    this.holderName = bankHolderName;
    this.balance = initialBalance;
  }

// static method
  static formatAmount(amount: number): string {
    return `${bankAccount.defaultCurrency} ${amount.toFixed(2)}`;
  }

// Method overloading
  getStatement(limit: number): string[];
  getStatement(fromDate: string, toDate: string): string[];
  getStatement(limitFromDate: number | string, toDate?: string): string[] {
    const sampleTransactions = [
      "01/12/2026 | Deposit | INR 10000.00",
      "28/11/2026 | Transfer | INR 2500.56",
      "20/11/2026 | Salary Credit | INR 355000.60"
    ];

    if (typeof limitFromDate === "number") {
      return sampleTransactions.slice(0, limitFromDate);
    }

    return sampleTransactions.filter((entry) =>
      toDate ? entry.includes(limitFromDate) || entry.includes(toDate) : entry.includes(limitFromDate)
    );
  }

  deposit(amount: number): string {
    this.balance += amount;
    return `Deposited ${bankAccount.formatAmount(amount)} into ${this.accountNo}, Balance: ${bankAccount.formatAmount(this.balance)}`;
  }
}

// creating an instance using 'new'
const account = new bankAccount("ACC-99887766", "Rohan Kulkarni", 50000);

// accessing static members via the class name
console.log("\nBank code:", bankAccount.bankCode);
console.log("\nDefault currency:", bankAccount.defaultCurrency);

// calling instance method
console.log(account.deposit(5000));

// calling overloaded method with a number (limit)
console.log("\nLast 2 transaction:", account.getStatement(2));

// Calling overloaded method with two strings (date range)
console.log("\nDate Filter transaction:", account.getStatement("01/12/2026", "02/01/2026"));
