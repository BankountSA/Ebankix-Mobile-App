export class Transaction {
    constructor(
        id,
        txnId,
        currencyOne,
        currencyTwo,
        formAccNo,
        description,
        supportDocument,
        bankSwiftCode,
        bankName,
        bankAddress,
        bankLocation,
        bankCountry,
        bankAbaRtnSortCode,
        customerName,
        customerAddress1,
        customerAddress2,
        customerCity,
        customerState,
        customerCountry,
        accIban,
        refMessage,
        isIntermediaryBank,
        intermediaryBankSwiftCode,
        intermediaryBankName,
        intermediaryBankAddress,
        intermediaryBankLocation,
        intermediaryBankCountry,
        intermediaryBankAbaRtnSortCode,
        intermediaryBankAccIban,
        subject,
        amount,
        debitCredit,
        convertedAmt,
        transferFee,
        exchangeRate,
        status,
        createdAt,
        decimalPlaces
    ) {
        this.id = id;
        this.txnId = txnId;
        this.currencyOne = currencyOne;
        this.currencyTwo = currencyTwo;
        this.formAccNo = formAccNo;
        this.description = description;
        this.supportDocument = supportDocument;
        this.bankSwiftCode = bankSwiftCode;
        this.bankName = bankName;
        this.bankAddress = bankAddress;
        this.bankLocation = bankLocation;
        this.bankCountry = bankCountry;
        this.bankAbaRtnSortCode = bankAbaRtnSortCode;
        this.customerName = customerName;
        this.customerAddress1 = customerAddress1;
        this.customerAddress2 = customerAddress2;
        this.customerCity = customerCity;
        this.customerState = customerState;
        this.customerCountry = customerCountry;
        this.accIban = accIban;
        this.refMessage = refMessage;
        this.isIntermediaryBank = isIntermediaryBank;
        this.intermediaryBankSwiftCode = intermediaryBankSwiftCode;
        this.intermediaryBankName = intermediaryBankName;
        this.intermediaryBankAddress = intermediaryBankAddress;
        this.intermediaryBankLocation = intermediaryBankLocation;
        this.intermediaryBankCountry = intermediaryBankCountry;
        this.intermediaryBankAbaRtnSortCode = intermediaryBankAbaRtnSortCode;
        this.intermediaryBankAccIban = intermediaryBankAccIban;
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
            json.description,
            json.support_document,
            json.bank_swift_code,
            json.bank_name,
            json.bank_address,
            json.bank_location,
            json.bank_country,
            json.bank_aba_rtn_sort_code,
            json.customer_name,
            json.customer_address1,
            json.customer_address2,
            json.customer_city,
            json.customer_state,
            json.customer_country,
            json.acc_iban,
            json.ref_message,
            json.is_intermediarybank,
            json.intermediarybank_swiftcode,
            json.intermediarybank_name,
            json.intermediarybank_address,
            json.intermediarybank_location,
            json.intermediarybank_country,
            json.intermediarybank_aba_rtn_sort_code,
            json.intermediarybank_acc_iban,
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

export class FromAccount {
    constructor(id, accountType, currency, accountNumber) {
        this.id = id;
        this.accountType = accountType;
        this.currency = currency;
        this.accountNumber = accountNumber;
    }

    static fromJson(json) {
        return new FromAccount(
            json.id,
            json.account_type,
            json.currency,
            json.account_number
        );
    }
}

export class FromUser {
    constructor(id, name, companyName, firstName, lastName) {
        this.id = id;
        this.name = name;
        this.companyName = companyName;
        this.firstName = firstName;
        this.lastName = lastName;
    }

    static fromJson(json) {
        return new FromUser(
            json.id,
            json.name,
            json.companyname,
            json.firstname,
            json.lastname
        );
    }
}

export class TransactionDataItem {
    constructor(transaction, fromAccount, fromUser) {
        this.transaction = transaction;
        this.fromAccount = fromAccount;
        this.fromUser = fromUser;
    }

    static fromJson(json) {
        return new TransactionDataItem(
            Transaction.fromJson(json.transaction),
            FromAccount.fromJson(json.from_account),
            FromUser.fromJson(json.from_user)
        );
    }
}

export class OwtTransactionResponse {
    constructor(success, data, message) {
        this.success = success;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new OwtTransactionResponse(
            json.success,
            json.data ? json.data.map(item => TransactionDataItem.fromJson(item)) : [],
            json.message
        );
    }
}
