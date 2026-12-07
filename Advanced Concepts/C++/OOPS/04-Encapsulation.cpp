#include <iostream>
using namespace std;

// Class representing a Bank Account to demonstrate Encapsulation
class BankAccount {
private:
    // Private data members (Data Hiding: Cannot be accessed directly outside this class)
    double balance;
    string accountNumber;

public:
    // Parameterized Constructor: Initializes the bank account with an account number and initial balance
    BankAccount(string accNum, double initialBalance) {
        // Using 'this' pointer to assign the parameter value to the private member variable
        this->accountNumber = accNum;

        // Validation logic to ensure the initial balance is not negative
        if (initialBalance >= 0) {
            this->balance = initialBalance;
        } else {
            this->balance = 0; // Automatically set to 0 if an invalid negative balance is passed
            cout << "Initial balance cannot be negative. Set to 0." << endl;
        }
    }

    // Setter / Action Method: Safely updates the private balance by depositing money with validation
    void deposit(double amount) {
        // Check if the deposit amount is valid (greater than zero)
        if (amount > 0) {
            this->balance += amount; // Add the amount to the current balance
            cout << "Deposited: " << amount << endl; 
        }
        else {
            cout << "Invalid deposit amount!" << endl;
        }
    }

    // Getter Method: Provides safe, read-only access to the private balance variable
    double getBalance() {
        return this->balance;
    }
};

int main() {
    // Creating an object of BankAccount using the parameterized constructor
    BankAccount myAccount("ACC12345", 5000.0);

    // Printing the initial balance using the getter method before any deposit
    cout << "Balance Before Deposit: " << myAccount.getBalance() << endl;
    
    // ERROR NOTE: myAccount.balance = 100000; 
    // This will give a compilation error because 'balance' is private and inaccessible directly.

    // Calling the deposit method (acting as a safe setter/modifier) to increase the account balance
    myAccount.deposit(1500.0); 

    // Using the getter method again to safely check and print the updated bank balance
    cout << "Current Balance: " << myAccount.getBalance() << endl;
    
    return 0;
}