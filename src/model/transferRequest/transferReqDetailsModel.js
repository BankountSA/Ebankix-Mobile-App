export class TransactionDetails {
    constructor(
        id,
        txnId,
        formAccNo,
        subject,
        currencyOne,
        debitCreditAmt,
        status,
        createdAt,
        companyName,
        name,
        decimalPlaces
    ) {
        this.id = id;
        this.txnId = txnId;
        this.formAccNo = formAccNo;
        this.subject = subject;
        this.currencyOne = currencyOne;
        this.debitCreditAmt = debitCreditAmt;
        this.status = status;
        this.createdAt = createdAt;
        this.companyName = companyName;
        this.name = name;
        this.decimalPlaces = decimalPlaces;
    }

    static fromJson(json) {
        return new TransactionDetails(
            json.id,
            json.txn_id,
            json.form_acc_no,
            json.subject,
            json.currency_one,
            json.debit_credit_amt,
            json.status,
            json.created_at,
            json.company_name,
            json.name,
            json.decimal_places
        );
    }
}

export class TransactionListResponse {
    constructor(success, data, message) {
        this.success = success;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new TransactionListResponse(
            json.success,
            json.data ? json.data.map(TransactionDetails.fromJson) : [],
            json.message
        );
    }
}
