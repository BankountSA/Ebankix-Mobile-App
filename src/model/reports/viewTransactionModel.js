export class Transaction {
    constructor(id, txnId, currencyOne, currencyTwo, fromAccNo, toAccNo, description, supportDocument, subject, amount, debitCredit, convertedAmt, transferFee, exchangeRate, status, createdAt, decimalPlaces) {
        this.id = id;
        this.txnId = txnId;
        this.currencyOne = currencyOne;
        this.currencyTwo = currencyTwo;
        this.fromAccNo = fromAccNo;
        this.toAccNo = toAccNo;
        this.description = description;
        this.supportDocument = supportDocument;

        this.subject = subject;
        this.amount = amount;
        this.debitCredit = debitCredit;
        this.convertedAmt = convertedAmt;
        this.transferFee = transferFee;
        this.exchangeRate = exchangeRate;
        this.status = status;
        this.createdAt = createdAt;
        this.decimalPlaces = decimalPlaces;
    }

    static fromJson(json) {
        return new Transaction(
            json.id,
            json.txn_id,
            json.currency_one,
            json.currency_two,
            json.form_acc_no,
            json.to_acc_no,
            json.description,
            json.support_document,
            json.subject,
            json.amount,
            json.debit_credit,
            json.converted_amt,
            json.transfer_fee,
            json.exchange_rate,
            json.status,
            json.created_at,
            json.decimal_places
        );
    }
}

export class Account {
    constructor(id, accountType, currency, accountNumber) {
        this.id = id;
        this.accountType = accountType;
        this.currency = currency;
        this.accountNumber = accountNumber;
    }

    static fromJson(json) {
        return new Account(
            json.id,
            json.account_type,
            json.currency,
            json.account_number
        );
    }
}

export class User {
    constructor(id, name, companyName, firstName, lastName) {
        this.id = id;
        this.name = name;
        this.companyName = companyName;
        this.firstName = firstName;
        this.lastName = lastName;
    }

    static fromJson(json) {
        return new User(
            json.id,
            json.name,
            json.companyname,
            json.firstname,
            json.lastname
        );
    }
}

export class TransactionData {
    constructor(transaction, fromAccount, toAccount, fromUser, toUser) {
        this.transaction = transaction;
        this.fromAccount = fromAccount;
        this.toAccount = toAccount;
        this.fromUser = fromUser;
        this.toUser = toUser;
    }

    static fromJson(json) {
        return new TransactionData(
            Transaction.fromJson(json.transaction),
            Account.fromJson(json.from_account),
            Account.fromJson(json.to_account),
            User.fromJson(json.from_user),
            User.fromJson(json.to_user)
            
        );
    }
}

export class TransactionResponse {
    constructor(success, data, message) {
        this.success = success;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new TransactionResponse(
            json.success,
            json.data ? json.data.map(item => TransactionData.fromJson(item)) : [],
            json.message
        );
    }
}
