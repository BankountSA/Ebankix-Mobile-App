class SwapTransaction {
    constructor(
        id,
        txnId,
        coinOne,
        coinTwo,
        coinOneNetwork,
        coinTwoNetwork,
        sendAmt,
        receiveAmt,
        swapType,
        livePrice,
        serviceFee,
        networkFee,
        destinationAddress,
        refundAddress,
        step1,
        step2,
        step3,
        status,
        createdAt
    ) {
        this.id = id;
        this.txnId = txnId;
        this.coinOne = coinOne;
        this.coinTwo = coinTwo;
        this.coinOneNetwork = coinOneNetwork;
        this.coinTwoNetwork = coinTwoNetwork;
        this.sendAmt = sendAmt;
        this.receiveAmt = receiveAmt;
        this.swapType = swapType;
        this.livePrice = livePrice;
        this.serviceFee = serviceFee;
        this.networkFee = networkFee;
        this.destinationAddress = destinationAddress;
        this.refundAddress = refundAddress;
        this.step1 = step1;
        this.step2 = step2;
        this.step3 = step3;
        this.status = status;
        this.createdAt = createdAt;
    }

    static fromJson(json) {
        return new SwapTransaction(
            json.id,
            json.txn_id,
            json.coinone,
            json.cointwo,
            json.coinone_network,
            json.cointwo_network,
            json.send_amt,
            json.receive_amt,
            json.swap_type,
            json.live_price,
            json.service_fee,
            json.network_fee,
            json.destination_address,
            json.refund_address,
            json.step1,
            json.step2,
            json.step3,
            json.status,
            json.created_at
        );
    }
}

class SwapHistoryResponse {
    constructor(success, data, message) {
        this.success = success;
        this.data = data;
        this.message = message;
    }

    static fromJson(json) {
        return new SwapHistoryResponse(
            json.success,
            json.data ? json.data.map(item => SwapTransaction.fromJson(item)) : [],
            json.message
        );
    }


}

export { SwapTransaction, SwapHistoryResponse };
