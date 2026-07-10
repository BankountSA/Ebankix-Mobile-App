import axios from 'axios';
import { clearUserData, getUserData, setUserData } from '../utils/storage';
import { UnauthorisedException, NotFoundException, ServerException, FetchDataException, BadRequestException } from '../utils/exception';
import { EnableGoogleErrorResponse } from '../model/google2FA/EnableGoogleErrorModel';
import { EnableEmailErrorResponse } from '../model/email2FA/enableEmailErrorModel';
import { ResetErrorResponse } from '../model/forgotPassword/resetPasswordErrorResponse';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { Platform, ToastAndroid, Alert } from 'react-native';
import { Buffer } from 'buffer';
import { debounce } from 'lodash';
import { TBUErrorData, TBUErrorResponse } from '../model/tbu/tbuErrorModel';
import { navigateToLogin, resetToLogin } from '../components/navigationService';
import { safeApiCall } from '../components/networkCheck';
import NetInfo from '@react-native-community/netinfo';
import { useSessionStore } from '../utils/sessionStore';
import { IWTErrorResponse } from '../model/iwt/iwtBankErrorResponse';
import { RegisterErrorResponse } from '../model/register/registerErrorModel';
import { ProfileValidationErrorResponse } from '../model/myAccount/profileImageUpload/updateProfileErrorModel';
import { FileDetailErrorResponse } from '../model/myAccount/file/fileDetailsErrorModel';
import { AccountListErrorResponse } from '../model/accountList/accountListErrorModel';
import { DeleteOTPErrorResponse } from '../model/deleteUser/deleteUserOTPerrorModel';


// const BASE_URL = 'https://new.demozab.com/ebankix/ebankix-api/public/api/';
const BASE_URL = 'https://api.ebankix.com/api/';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'X-Client-Type': 'mobile',

  },
});

apiClient.interceptors.request.use(
  async (config) => {
    const netState = await NetInfo.fetch();
    if (!netState.isConnected) {
      // Cancel request and throw
      return Promise.reject({ message: 'No internet connection', isNetworkError: true });
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401 && !error.config?.url?.includes('login')) {
      console.log('⚠️ 401 Unauthorized - logging out...');
      await clearUserData();
      useSessionStore.getState().expireSession();
    }
    return Promise.reject(error);
  }
);


export const LoginAPI = {
  login: async (email_or_username, password, device_token, device_id, device_type) => {
    console.log("API call initiated with:", { email_or_username, password, device_token, device_id, device_type });

    try {
      const response = await apiClient.post('login', {
        email_or_username,
        password,
        device_token,
        device_id,
        device_type,
      });
      console.log('response data:', response); // Log full response for troubleshooting

      return response;

    } catch (error) {
      // Network issues
      let statusCode = error.response?.status ?? 408; // 408 (Request Timeout)
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        // NotFoundException
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        // Internal Server Error
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};


export const LoginTwoFAVerifyEmailAPI = {
  verifyLoginEmailOTP: async (otp) => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('emailtfaVerifyotp', {
        otp
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      console.log('response data:', response);


      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408; // ✅ Fix status retrieval

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');
      } else if (statusCode === 400) {
        console.log('Raw Error Data:', error.response?.data);
        const errorData = EnableEmailErrorResponse.fromJson(error.response?.data);
        console.log('Parsed Error Data:', errorData);
        throw new BadRequestException(errorData);
      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};


export const LoginTwoFAGoogleVerifyAPI = {
  verifyLoginGoogleOTP: async (otp) => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('verifygoogle2fa', {
        otp
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      console.log('response data:', response);


      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408; // ✅ Fix status retrieval

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 400) {
        console.log('Raw Error Data:', error.response?.data);
        const errorData = EnableGoogleErrorResponse.fromJson(error.response?.data);
        console.log('Parsed Error Data:', errorData);
        throw new BadRequestException(errorData);
      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};

export const DisableTfaGoogleAPI = {
  disableGoogleTFA: async (tfa) => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('disable2fa', {
        tfa
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      console.log('response data:', response);


      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');
      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};


export const DisableTfaEmailAPI = {
  disableEmailTFA: async (tfa) => {
    try {
      console.log('problem is:', tfa);

      const userData = await getUserData();
      console.log('Fetched userData:', userData);

      console.log('problem is 2:', tfa);
      console.log('problem is 2:', userData?.token);

      const token = userData?.token;
      console.log('problem is 3:', token);

      const response = await apiClient.post('disabletwofa', {
        tfa
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      console.log('response data:', response);


      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const RegisterAPI = {
  register: async (profile_type, name, firstname, lastname, email, confirm_email, password, confirm_password, question, answer, agreeTerms) => {
    try {

      const response = await apiClient.post('register', {
        profile_type,
        name,
        firstname,
        lastname,
        email,
        confirm_email,
        password,
        confirm_password,
        question,
        answer,
        agreeTerms
      });
      console.log('Registered response>>>>:', response);

      return response;

    } catch (error) {
      // Network issues
      let statusCode = error.response?.status ?? 408; // 408 (Request Timeout)
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        // NotFoundException
        throw new NotFoundException('Page Not Found');
      }
      else if (statusCode === 400) {
        const errorData = RegisterErrorResponse.fromJson(error.response?.data);
        throw new BadRequestException(errorData);
      }
      else if (statusCode === 500) {
        // Internal Server Error
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};


export const ForgetPasswordAPI = {
  forgetPassword: async (email) => {
    try {
      const response = await apiClient.post('forgotpassmail', {
        email
      });
      console.log('response data:', response);

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};


export const ResetPasswordAPI = {
  resetPassword: async (email, password, confirm_password, code) => {
    try {
      const response = await apiClient.post('updatepass', {
        email,
        password,
        confirm_password,
        code
      });
      console.log('response data:', response);


      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 400) {
        const errorData = ResetErrorResponse.fromJson(error.response?.data);
        throw new BadRequestException(errorData);
      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};


export const TwofaEMailSendOTPAPI = {
  sendEmailOTP: async (email) => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('enablesendemail2fa', {
        email
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      console.log('response data:', response);


      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');
      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};


export const ResendEmailOTPAPI = {
  resendEmailOTP: async () => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('resendemail2fa', {

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      console.log('response data:', response);


      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const TwoFaEmailEnableAPI = {
  enableEmail: async (otp) => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('enableemail2fa', {
        otp
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408; // ✅ Fix status retrieval

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 400) {
        console.log('Raw Error Data:', error.response?.data);
        const errorData = EnableEmailErrorResponse.fromJson(error.response?.data);
        console.log('Parsed Error Data:', errorData);
        throw new BadRequestException(errorData);
      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};


export const SecurityQuestionListAPI = {
  sendList: async () => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('questions', {

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      // console.log('response data:', response); 


      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const SecurityQuestionCreateAPI = {
  createQuestion: async (question_id, question_answer) => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('create_userquestion', {
        question_id,
        question_answer

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      // console.log('response data:', response); 


      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const LogoutAPI = {
  logout: async () => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('logout', {

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      console.log('response data:', response);


      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');




      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const DashboardAPI = {
  dashboard: async () => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('dashboard', {

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};



export const GenerateSecretKeyAPI = {
  secretKey: async () => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('getgooglesecret', {

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const TwoFAEnableGoogleAPI = {
  enableGoogleTFA: async (otp) => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('enablegoogle2fa', {
        otp
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408; // ✅ Fix status retrieval

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 400) {
        console.log('Raw Error Data:', error.response?.data);
        const errorData = EnableGoogleErrorResponse.fromJson(error.response?.data);
        console.log('Parsed Error Data:', errorData);
        throw new BadRequestException(errorData);
      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};



export const ProfileUpdateAPI = {
  updateProfile: async (values) => {

    try {
      console.log("🛠️ Attempting API Call...");

      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('updateprofile',
        { ...values },
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
      return response;

    } catch (error) {
      console.log("❌ API Request Failed:", error);

      if (error.response) {
        console.log("📩 Server Response Data:", error.response.data);
      }
      let statusCode = error.response?.status ?? 408; // ✅ Fix status retrieval

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');

      } else if (statusCode === 400) {
        const errorData = ProfileValidationErrorResponse.fromJson(error.response?.data);
        throw new BadRequestException(errorData);
      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};

export const ProfileImageUploadAPI = {
  uploadProfileImage: async (formData) => {
    try {
      console.log("Upload Profile Image API Call...");

      const userData = await getUserData();
      const token = userData?.token;

      console.log("sending API request to backend...");
      const response = await apiClient.post("updateprofileimage", formData, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("✅ Profile Image Upload API Response:", response);
      return response;
    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');

      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};



export const FileDetailsAPI = {
  fileDetail: async () => {

    try {
      console.log('handleFileDetails called with: three 12345');

      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('filedetails', {
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response;


    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');

      } else if (statusCode === 400) {
        console.log('Raw Error Data:', error.response?.data);
        const errorData = FileDetailErrorResponse.fromJson(error.response?.data);
        console.log('Parsed Error Data:', errorData);
        throw new BadRequestException(errorData);
      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};


export const FileDeleteConfig = {
  fileDelete: async () => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.get('system-Config-Setting', {
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });

      console.log('response data:', response);

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');

      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        console.log(error);

        throw error;
      }
    }
  },
};


export const FileDeleteAPI = {
  deleteFile: async (fileID) => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('file-delete', {
        fileID
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      // console.log('response data:', response); 


      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const ProofImageUploadAPI = {
  uploadProofImage: async (formData) => {
    try {
      console.log("Upload proof Image API Call...");

      const userData = await getUserData();
      const token = userData?.token;

      console.log("sending API request to backend...");
      const response = await apiClient.post("fileupload", formData, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("✅ file upload API Response:", response);
      return response;
    } catch (error) {
      // console.log("error", error.response.data )
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');

      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const UserDetailsAPI = {
  summary: async () => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('getuserDetails', {

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');

      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const CreateSettingsAPI = {
  createSettings: async (payload) => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('create-user-Settings', payload, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');

      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};



export const GetUserSettingsAPI = {
  getSettings: async () => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.get('get-user-settings', {
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });

      console.log('response data:', response);

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');

      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        console.log(error);

        throw error;
      }
    }
  },
};


export const SupportTicketListAPI = {

  ticketList: async (type) => {
    console.log('API calling....:',);

    try {
      const userData = await getUserData();
      const token = userData?.token;
      console.log('API calling...2........:');
      console.log('API calling...2........:', token);


      const response = await apiClient.post('ticketlist', {
        type
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      console.log('Error Response:', response);


      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');

      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        console.log('Error Response:', error);

        throw error;
      }
    }
  },
};

export const SupportTicketWithFilter = {
  filterTicket: async (type, from_date, to_date) => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('ticketlist', {
        type,
        from_date,
        to_date
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });


      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408; // ✅ Fix status retrieval

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');

      } else if (statusCode === 400) {
        throw new BadRequestException(error);
      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        console.log('ERROR', error);
        throw error;
      }
    }
  },
};

export const ViewTicketAPI = {
  viewChat: async (ticket_id) => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('viewticket', {
        ticket_id
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};

export const OutgoingMessageAPI = {
  sendMessage: async (ticket_id, message) => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('sendmessage', {
        ticket_id, message
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');

      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};

export const ActivityListAPI = {
  activityList: async () => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('deviceactivity', {

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const ChangePasswordAPI = {
  pswdChange: async (current_password, new_password, confirm_password) => {


    try {
      const userData = await getUserData();
      const token = userData?.token;
      console.log("test token", token);
      const response = await apiClient.post('changepassword', {
        current_password,
        new_password,
        confirm_password

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      console.log("test response", response);

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};


export const KycDetailsAPI = {
  kycDetail: async () => {
    try {
      console.log('three called with:');

      const userData = await getUserData();
      const token = userData?.token;
      console.log('three three called with:', token);

      const response = await apiClient.post('kycdetail', {

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      console.log('KycDetailsAPI response:', response);  // Check the structure of the response
      console.log('four called with:');

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const CountryListAPI = {
  getCountryList: async () => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('getCountries', {

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};


export const KycSubmit = {
  updateKYC: async (formData) => {
    try {
      console.log("🚀 Executing KYC API Call...");

      const userData = await getUserData();
      const token = userData?.token;

      console.log("📡 Sending API request to backend...");
      const response = await apiClient.post("kycdetailsupdate", formData, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("✅ KYC API Response:", response);
      return response;
    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};


export const OndatoKYCAPI = {
  kyc: async () => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('ondatoKycTokenData', {

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      console.log('response data:', response);


      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 400) {
        throw new BadRequestException(error);
      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};


export const KYC_Status_CheckAPI = {
  statusCheckKYC: async () => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('get_ondatoKyc_data', {

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      console.log('response data:', response);


      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 400) {
        throw new BadRequestException(error);
      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};

export const CreateTicketAPI = {
  addticket: async (subject, message) => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('addticket', {
        subject,
        message
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      console.log('response data:', response);


      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 400) {
        throw new BadRequestException(error);
      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};

export const AllAccountTransactionAPI = {
  allAccountTrans: async () => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('all_account_transaction', {

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');
      }
      else if (statusCode === 400) {
        console.log('Raw Error Data:', error.response?.data);
        const errorData = AccountListErrorResponse.fromJson(error.response?.data);
        console.log('Parsed Error Data:', errorData);
        throw new BadRequestException(errorData);
      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const AllAccountTransactionWithFilterAPI = {
  allAccountTransFilter: async (from_date, to_date) => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('all_account_transaction', {
        from_date, to_date
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};


export const SpecificTransactionStatementAPI = {
  specificTransactionStatement: async (account_number) => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('getusertransactions', {
        account_number
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');
      }
      else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const SpecificTransactionFilterAPI = {
  specificTransactionFilter: async (account_number, from_date, to_date) => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('get-user-transactions', {
        account_number,
        from_date,
        to_date
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');
      }
      else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export async function DownloadFileAPI(filename) {
  const userData = await getUserData();
  const token = userData?.token;

  if (!token) {
    Alert.alert('Authentication Error', 'User token is missing.');
    return null;
  }

  try {
    const formData = new FormData();
    formData.append('filename', filename);

    const response = await apiClient.post('filedownload', formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
      responseType: 'arraybuffer',
    });

    if (!response || !response.data) {
      throw new Error('Invalid response from the server.');
    }

    const fileExtension = filename.split('.').pop().toLowerCase();
    const validExtensions = ['png', 'jpeg', 'jpg', 'pdf'];
    if (!validExtensions.includes(fileExtension)) {
      throw new Error('Unsupported file type');
    }

    const directory = FileSystem.documentDirectory ?? FileSystem.cacheDirectory;
    const filePath = `${directory}${filename}`;

    const fileData = Buffer.from(response.data).toString('base64');
    await FileSystem.writeAsStringAsync(filePath, fileData, { encoding: FileSystem.EncodingType.Base64 });
    console.log('File downloaded and saved to:', filePath);

    const message = `File downloaded to ${filePath}`;
    if (Platform.OS === 'android') {
      ToastAndroid.show(message, ToastAndroid.LONG);
    } else {
      Alert.alert('Download Complete', message);
    }

    try {
      const canShare = await Sharing.isAvailableAsync();
      if (canShare) {
        await Sharing.shareAsync(filePath);
      }
    } catch (shareError) {
      console.log('Unable to share file automatically:', shareError);
    }

    return filePath;
  } catch (error) {
    Alert.alert('Download Error', error.message);
    return null;
  }
}

export const ViewTransactionAPI = {
  viewTransaction: async (request_id, subject) => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('view_user_transaction', {
        request_id, subject
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');
      } else if (statusCode === 400) {
        throw new BadRequestException(error);
      } else if (statusCode === 404) {
        throw new NotFoundException(error.response?.data?.data?.error || 'Page Not found');
      } else if (statusCode === 500) {
        throw new ServerException(error.response?.data?.data?.error || 'Something went wrong.');
      } else {
        throw error;
      }
    }
  },
};


export const ViewAllTransactionAPI = {
  viewAllTransaction: async (txn_id) => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('viewalltransactions', {
        txn_id
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException(error.response?.data?.data?.error || 'Page Not found');
      } else if (statusCode === 500) {
        throw new ServerException(error.response?.data?.data?.error || 'Something went wrong.');
      } else {
        throw error;
      }
    }
  },
};




export const ViewPendingTransactionAPI = {
  viewPendingTransaction: async (txn_id) => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('view_pending_transactions', {
        txn_id
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException(error.response?.data?.data?.error || 'Page Not found');
      } else if (statusCode === 500) {
        throw new ServerException(error.response?.data?.data?.error || 'Something went wrong.');
      } else {
        throw error;
      }
    }
  },
};


export const AllAccountListAPI = {
  allAccList: async () => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('accountlist', {

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const SendOtpTbaAPI = {
  sendOtpTBA: async () => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('sendTBAOtp', {

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      console.log('response data:', response);


      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};


export const SendOtpTbuAPI = {
  sendOtpTBU: async () => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('sendTBUOtp', {

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      console.log('response data:', response);


      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const SendOtpOwtAPI = {
  sendOtpOWT: async () => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('sendTBUOtp', {

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      console.log('response data:', response);


      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};


export const RequestOtpAPI = {
  reqOtp: async () => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.get('getRequestOtp', {

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const fetchTransactionFee = async (from_account, to_account, amount) => {
  try {
    const userData = await getUserData();
    const token = userData?.token;

    const response = await apiClient.post(
      'get_tba_transferfee',
      { from_account, to_account, amount },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    return response.data.data;

  } catch (error) {
    let statusCode = error.response?.status ?? 408;
    if (statusCode === 401) {
      throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


    } else if (statusCode === 404) {
      throw new NotFoundException('Page Not Found');
    } else if (statusCode === 500) {
      throw new ServerException('Internal Server Error');
    }
    else {
      throw error;
    }
  }
};

export const fetchTransactionFeeTBU = async (from_account, to_account, amount) => {
  try {
    const userData = await getUserData();
    const token = userData?.token;

    const response = await apiClient.post(
      'get_tbu_transferfee',
      { from_account, to_account, amount },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    return response.data.data;

  } catch (error) {
    let statusCode = error.response?.status ?? 408;
    if (statusCode === 401) {
      throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');

    } else if (statusCode === 404) {
      throw new NotFoundException('Page Not Found');
    } else if (statusCode === 500) {
      throw new ServerException('Internal Server Error');
    }
    else {
      throw error;
    }
  }
};



export const TbaRequestAPI = {
  tbaRequest: async (from_account, to_account, amount, description, otp) => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('transfer_accounts_request', {
        from_account, to_account, amount, description, otp
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 400) {
        console.log('Raw Error Data:', error.response?.data);
        const errorData = error.response?.data?.data?.error;
        console.log('Parsed Error Data:', errorData);
        throw new BadRequestException(errorData);
      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};

export const CoinListAPI = {
  coinList: async () => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('coinlist', {
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const RequestWalletAPI = {
  reqWallet: async (symbol) => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('Request_wallet', {
        symbol
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408; // ✅ Fix status retrieval

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 400) {
        console.log('Raw Error Data:', error.response?.data);
        const errorData = error.response?.data?.data?.error;
        console.log('Parsed Error Data:', errorData);
        throw new BadRequestException(errorData);
      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};


export const TbuRequestAPI = {
  tbuRequest: async (formData) => {
    try {
      console.log("Executing TbuRequestAPI API Call...");

      const userData = await getUserData();
      const token = userData?.token;

      console.log("📡 Sending API request to backend...");
      const response = await apiClient.post("transfer_users_request", formData, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
          "Accept": "application/json"

        },
      });

      console.log("✅ transfer users request API Response:", response);
      return response;
    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 400) {
        console.log('Raw Error Data:', error.response?.data);
        const data = TBUErrorResponse.fromJson(error.response?.data ?? {});
        console.log('Parsed Error Data:', data);
        throw new BadRequestException(data);
      } else if (statusCode === 404) {
        console.log('Raw Error Data:', error.response?.data);

        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        console.log('Raw Error Data:', error.response?.data);

        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const IwtAccountListAPI = {
  getIwtAccList: async () => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('get_iwtaccountlist', {

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');

      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};


export const fetchTransactionFeeOWT = async (from_account, currency, amount) => {
  try {
    const userData = await getUserData();
    const token = userData?.token;

    const response = await apiClient.post(
      'get_owt_transferfee',
      { from_account, currency, amount },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    return response.data.data;

  } catch (error) {
    let statusCode = error.response?.status ?? 408;
    if (statusCode === 401) {
      throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


    } else if (statusCode === 404) {
      throw new NotFoundException('Page Not Found');
    } else if (statusCode === 500) {
      throw new ServerException('Internal Server Error');
    }
    else {
      throw error;
    }
  }
};

export const IwtBankDetailAPI = {
  getIwtBank: async (account_number) => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('get_iwt_bank', {
        account_number
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response;

    } catch (error) {
      const statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');

      } else if (statusCode === 400) {
        const errorData = IWTErrorResponse.fromJson(error.response?.data);
        console.log('Parsed Error Data OWT>>>>>>>>>>>:', errorData);
        throw new BadRequestException(errorData);

      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');

      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');

      } else {
        throw error;
      }
    }

  },
};


export const IwtAccBankAPI = {
  accBankAPI: async (account, bank_id) => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('get_iwt_accbank_details', {
        account, bank_id
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');
      }
      else if (statusCode === 400) {
        console.log('Raw Error Data:', error.response?.data);
        const errorData = error.response?.data?.data?.error;
        console.log('Parsed Error Data:', errorData);
        throw new BadRequestException(errorData);
      }

      else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};

export const GenerateUniquePaymentAPI = {
  generatePayment: async (account) => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('generateUniquePayment', {
        account
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      }
      else if (statusCode === 400) {
        console.log('Raw Error Data:', error.response?.data);
        const errorData = error.response?.data?.data?.error;
        console.log('Parsed Error Data:', errorData);
        throw new BadRequestException(errorData);
      }

      else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};



export const OwtRequestAPI = {
  owtRequest: async (formData) => {
    try {
      console.log("Executing OWT Request API Call...");

      const userData = await getUserData();
      const token = userData?.token;

      console.log("📡 Sending API request to backend...");
      const response = await apiClient.post("transfer_owt_request", formData, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
          "Accept": "application/json"

        },
      });

      console.log("✅ owt API Response:", response);
      return response;
    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 400) {
        console.log('Raw Error Data:', error.response?.data);
        const data = error.response?.data;
        console.log('Parsed Error Data:', data);
        throw new BadRequestException(data);
      } else if (statusCode === 404) {
        console.log('Raw Error Data:', error.response?.data);

        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        console.log('Raw Error Data:', error.response?.data);

        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const NewsAPI = {
  news: async () => {
    console.log("NEWS API call initiated with:");

    try {
      const response = await apiClient.get('news', {

      });
      console.log('response data:', response); // Log full response for troubleshooting

      return response;

    } catch (error) {
      // Network issues
      let statusCode = error.response?.status ?? 408; // 408 (Request Timeout)
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const SwapHistoryAPI = {
  swap: async () => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('swap-history', {

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      }
      //  else if (statusCode === 400) {
      //   console.log('Raw Error Data:', error.response?.data);
      //   const errorData = EnableGoogleErrorResponse.fromJson(error.response?.data);
      //   console.log('Parsed Error Data:', errorData);
      //   throw new BadRequestException(errorData);
      // } 
      else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};
export const SwapHistoryFilterAPI
  = {
  swapFilter: async (from_date, to_date, type) => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('swap-history', {
        from_date, to_date, type
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      }
      //  else if (statusCode === 400) {
      //   console.log('Raw Error Data:', error.response?.data);
      //   const errorData = EnableGoogleErrorResponse.fromJson(error.response?.data);
      //   console.log('Parsed Error Data:', errorData);
      //   throw new BadRequestException(errorData);
      // } 
      else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};

export const CardDetailsAPI = {
  cardDetail: async () => {
    console.log("CardDetailsAPI  call initiated with:");

    try {
      const userData = await getUserData();
      const token = userData?.token;


      const response = await apiClient.get('getcard_details', {
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });
      console.log('response data:', response);

      return response;

    } catch (error) {
      // Network issues
      let statusCode = error.response?.status ?? 408; // 408 (Request Timeout)
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        // NotFoundException
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        // Internal Server Error
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};


export const CardListAPI = {
  cardList: async () => {
    try {


      const userData = await getUserData();
      const token = userData?.token;


      const response = await apiClient.get('card_list', {
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {

        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};


export const RequestCardAPI = {
  reqCard: async (cardtype) => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('request_card', {
        cardtype
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};



export const DetailsForReqAccAPI = {
  accDetails: async () => {
    console.log("DetailsForReqAccAPI call initiated with:");

    try {
      const userData = await getUserData();
      const token = userData?.token;


      const response = await apiClient.get('account_details', {
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });
      console.log('response data:', response);

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};


export const reqAccPersonalAPI = {
  personalAcc: async (corporate_account, account_type) => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('request_account', {
        corporate_account, account_type
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};


export const reqAccCorporateAPI = {
  corporateAcc: async (corporate_account, company_name, corporate_acc_type) => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('request_account', {
        corporate_account, company_name, corporate_acc_type
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};

export const BiometricAuthAPI = {
  biometric: async (type) => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('enableBiometric', {
        type
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException(error.response?.data?.data?.error || 'Page Not found');
      } else if (statusCode === 500) {
        throw new ServerException(error.response?.data?.data?.error || 'Something went wrong.');
      } else {
        throw error;
      }
    }
  },
};


export const BiometricAuthDisableAPI = {
  disableBiometric: async (type) => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('disableBiometric', {
        type
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException(error.response?.data?.data?.error || 'Page Not found');
      } else if (statusCode === 500) {
        throw new ServerException(error.response?.data?.data?.error || 'Something went wrong.');
      } else {
        throw error;
      }
    }
  },
};


export const TransferRequestAPI = {
  transferReq: async () => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('transfer_request', {
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};

export const TransferRequestFilterAPI = {
  transferReqFilter: async (from_date, to_date, subject, currency, status) => {
    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('transfer_request', {
        from_date, to_date, subject, currency, status
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;
      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');


      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      }
      else {
        throw error;
      }
    }
  },
};


export const TransferReqPermitAPI = {
  reqPermit: async () => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('ViewTransferReqPermits', {

      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');

      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};

export const DeleteUserAPI = {
  deleteUser: async (email, reason, agreeterms) => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('deleteuser', {
        email, reason, agreeterms
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');

      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};


export const DeleteUserSendOTPAPI = {
  deleteUserSendOTP: async (email, otp) => {

    try {
      const userData = await getUserData();
      const token = userData?.token;
      const response = await apiClient.post('delete_otp_verify', {
        email, otp
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;

    } catch (error) {
      let statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');

      }
      else if (statusCode === 400) {
        console.log('Raw Error Data:', error.response?.data);
        const errorData = DeleteOTPErrorResponse.fromJson(error.response?.data);
        console.log('Parsed Error Data:', errorData);
        throw new BadRequestException(errorData);
      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  },
};


export const UnreadMessageAPI = {
  unreadmessage: async (ticketIds) => {
    try {
      const userData = await getUserData();
      const token = userData?.token;

      const response = await apiClient.post('getunreadmessage', {
        ticket_id: ticketIds 
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response;
    } catch (error) {
      const statusCode = error.response?.status ?? 408;

      if (statusCode === 401) {
        throw new UnauthorisedException(error.response?.data?.message || 'Unauthorized');
      } else if (statusCode === 400) {
        throw new BadRequestException(error.response?.data);
      } else if (statusCode === 404) {
        throw new NotFoundException('Page Not Found');
      } else if (statusCode === 500) {
        throw new ServerException('Internal Server Error');
      } else {
        throw error;
      }
    }
  }
};
