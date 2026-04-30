import { CardDetailsAPI, CardListAPI, RequestCardAPI } from "../../api_service/service";
import { CardDetailsResponse } from "../../model/card/cardDetailsModel";
import { CardListResponse } from "../../model/card/cardListModel";
import { CardRequestResponse } from "../../model/card/reqCardModel";
import { ServerException, UnauthorisedException, NotFoundException } from "../../utils/exception";
import { setUserData } from "../../utils/storage";


export const handleCardDetails = async (setLoading, setUserDatas, setCardData, toastRef) => {

  console.log('handleCardDetails called with:');
  try {
    console.log('two called with:');

    const response = await CardDetailsAPI.cardDetail();

    console.log('CardDetailsAPI response:', response);

    console.log('Response Data:', response.data);
    console.log('Success here is:', response.data.success);
    setLoading(false);


    if (response.data.success === true) {


      const parsedResponse = CardDetailsResponse.fromJson(response.data);
      const userDetail = parsedResponse.user;
      const cardDetails = parsedResponse.cardTypes;

      setUserDatas(userDetail);


      if (!cardDetails || cardDetails.length === 0) {
        console.log("No card records found.");
        setCardData([]); // ✅ Prevents null errors
      } else {
        setCardData(cardDetails);
      }

    }

    if (response.data.success === false) {

      setCardData([]); // ✅ Prevents null errors

    }



  } catch (error) {
    setLoading(false);

    if (error instanceof UnauthorisedException) {
      return;
     // toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof NotFoundException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof ServerException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {
      toastRef.current?.show(error.message, 'error', 400);
    }
  }
};

export const handleRequestCard = async ({ cardtype }, setLoading, toastRef, navigation) => {

  console.log('handleRequestCard called with:', cardtype);
  setLoading(true);
  try {

    const response = await RequestCardAPI.reqCard(cardtype);

    console.log('handleCardDetails response:', response);

    console.log('Response Data:', response.data);
    console.log('Success here is:', response.data.success);
    setLoading(false);


    if (response.data.success === true) {


      const parsedResponse = CardRequestResponse.fromJson(response.data);
      console.log('entering 1');
      toastRef.current?.show(parsedResponse.message, 'success', 400);



      setTimeout(() => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'MainPage', params: { tab: '0' } }],
        });
      }, 2000);

    }



  } catch (error) {
    setLoading(false);

    if (error instanceof UnauthorisedException) {
     return;
     
      // toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof NotFoundException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof ServerException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {
      toastRef.current?.show(error.message, 'error', 400);
    }
  }
};

export const handleCardList = async (setLoading, setData, toastRef) => {

  console.log('CardListAPI called with:');
  setLoading(true);
  try {
    const response = await CardListAPI.cardList();

    console.log('CardListAPI response:', response);

    console.log('Response Data:', response.data);
    console.log('Success here is:', response.data.success);


    if (response.data.success === true) {


      const parsedResponse = CardListResponse.fromJson(response.data);
      const cardList = parsedResponse.cards;

      if (cardList.length === 0) {
        console.log("No records found.");
        setData([]);
      } else {
        setData(cardList);
        console.log('Card List:', cardList);
      }
      setLoading(false);

    }



  } catch (error) {
    setLoading(false);

    if (error instanceof UnauthorisedException) {
     return;
      // toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof NotFoundException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof ServerException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {
      console.log(error.message);
      toastRef.current?.show(error.message, 'error', 400);
    }
  }
};