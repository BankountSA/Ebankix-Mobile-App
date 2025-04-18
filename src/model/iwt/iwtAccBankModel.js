export class IWTAccountBank {
    constructor(
        id,
        enableIwt,
        currency,
        bankSwiftCode,
        bankName,
        bankAddress,
        bankLocation,
        bankCountry,
        bankSortCode,
        custAccName,
        custAddress1,
        custAddress2,
        custCity,
        custState,
        custCountry,
        custIban,
        intermediaryBank,
        interSwiftCode,
        interBankName,
        interBankAddress,
        interBankLocation,
        interBankCountry,
        interBankSortCode,
        interBankIban,
        additionalInstructions,
        status,
        createdAt,
        updatedAt
    ) {
        this.id = id;
        this.enableIwt = enableIwt;
        this.currency = currency;
        this.bankSwiftCode = bankSwiftCode;
        this.bankName = bankName;
        this.bankAddress = bankAddress;
        this.bankLocation = bankLocation;
        this.bankCountry = bankCountry;
        this.bankSortCode = bankSortCode;
        this.custAccName = custAccName;
        this.custAddress1 = custAddress1;
        this.custAddress2 = custAddress2;
        this.custCity = custCity;
        this.custState = custState;
        this.custCountry = custCountry;
        this.custIban = custIban;
        this.intermediaryBank = intermediaryBank;
        this.interSwiftCode = interSwiftCode;
        this.interBankName = interBankName;
        this.interBankAddress = interBankAddress;
        this.interBankLocation = interBankLocation;
        this.interBankCountry = interBankCountry;
        this.interBankSortCode = interBankSortCode;
        this.interBankIban = interBankIban;
        this.additionalInstructions = additionalInstructions;
        this.status = status;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    static fromJson(json) {
        return new IWTAccountBank(
            json.id,
            json.enable_iwt,
            json.currency,
            json.bank_swift_code,
            json.bank_name,
            json.bank_address,
            json.bank_location,
            json.bank_country,
            json.bank_sort_code,
            json.cust_acc_name,
            json.cust_address1,
            json.cust_address2,
            json.cust_city,
            json.cust_state,
            json.cust_country,
            json.cust_iban,
            json.intermediary_bank,
            json.inter_swift_code,
            json.inter_bank_name,
            json.inter_bank_address,
            json.inter_bank_location,
            json.inter_bank_country,
            json.inter_bank_sort_code,
            json.inter_bank_iban,
            json.additional_instructions,
            json.status,
            json.created_at,
            json.updated_at
        );
    }
}

export class IWTAccountBankResponse {
    constructor(success, bank, message) {
        this.success = success;
        this.bank = bank;
        this.message = message;
    }

    static fromJson(json) {
        return new IWTAccountBankResponse(
            json.success,
            IWTAccountBank.fromJson(json.data),
            json.message
        );
    }
}
