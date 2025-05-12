export class OwtData {
    constructor(
        requestId,
        fromAccount,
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
        supportDoc,
        currencyOne,
        currencyTwo,
        amount,
        fee,
        convertedAmount,
        description
    ) {
        this.requestId = requestId;
        this.fromAccount = fromAccount;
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
        this.supportDoc = supportDoc;
        this.currencyOne = currencyOne;
        this.currencyTwo = currencyTwo;
        this.amount = amount;
        this.fee = fee;
        this.convertedAmount = convertedAmount;
        this.description = description;
    }

    static fromJson(json) {
        return new OwtData(
            json.request_id,
            json.from_account,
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
            json.support_doc,
            json.currency_one,
            json.currency_two,
            json.amount,
            json.fee,
            json.converted_amount,
            json.description
        );
    }
}

export class OwtResponse {
    constructor(success, data, message) {
        this.success = success;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new OwtResponse(
            json.success,
            OwtData.fromJson(json.data),
            json.message
        );
    }
}
