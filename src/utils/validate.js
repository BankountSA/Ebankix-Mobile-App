import * as Yup from 'yup';


const emailSchema = Yup.string()
  .matches(
    /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
    'Invalid email address format.'
  );

const usernameSchema = Yup.string()
  .matches(
    /^[a-zA-Z._-]+$/,
    'Username can only contain letters, dots (.), underscores (_), and hyphens (-).'
  );

const validateEmailOrUsername = Yup.string()
  .matches(
    // Matches either a valid email or a valid username format
    /^([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z]{2,6}|[a-zA-Z]+)$/,
    'Username or Email Address is Invalid.'
  )
  .test(
    'no-spaces',
    'Username or email address cannot contain spaces.',
    (value) => !/\s/.test(value || '')
  )
  .test(
    'no-special-chars',
    'Username can only contain letters and valid email symbols (e.g., @, . , _ , -).',
    (value) => {
      const isValidEmail = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/.test(value);
      const isValidUsername = /^[a-zA-Z._-]+$/.test(value);
      return isValidEmail || isValidUsername;
    }
  )
  .required('Username or email address is required.');


const validatePassword = Yup.string()
  .required('Password is required.')
  .matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&])[A-Za-z\d!@#$%^&]{8,}$/,
    'Password is Invalid.'
  )
  .test(
    'no-spaces',
    'Password cannot contain spaces.',
    (value) => !/\s/.test(value || '')
  );

const registerValidationSchema = Yup.object().shape({
  firstname: Yup.string()
    .matches(/^[A-Za-z]+$/, 'First name can only contain letters.')
    .required('First name is required.'),

  lastname: Yup.string()
    .matches(/^[A-Za-z]+$/, 'Last name can only contain letters.')
    .required('Last name is required.'),

  name: Yup.string()
    .matches(/^[a-zA-Z._-]+$/, 'Username can only contain letters, dots (.), underscores (_), and hyphens (-).')
    .required('Username is required.'),

  email: emailSchema,

  confirm_email: Yup.string()
    .oneOf([Yup.ref('email')], 'Emails must match')
    .required('Confirm Email is required.'),

  password: validatePassword,
  confirm_password: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Confirm Password is required.'),
  profileType: Yup.string().required('Profile type is required.'),

  questionType: Yup.string().required('Security question is required.'),

  answer: Yup.string().required('Answer is required.'),

  agreeTerms: Yup.boolean()
    .oneOf([true], 'You must agree to the terms and conditions')
    .required('Agreement to terms is required.'),
});


const kycValidationSchema = Yup.object().shape({
  firstname: Yup.string().required('First name is required.'),
  lastname: Yup.string().required('Last name is required.'),
  dob: Yup.date()
    .nullable()
    .required('Date of birth is required.')
    .max(new Date(new Date().setFullYear(new Date().getFullYear() - 18)), "You must be at least 18 years old."),
  countryType: Yup.string().required("Choose a country"),
  address: Yup.string().required('Address is required.'),
  docType: Yup.string().required('Choose ID document type'),
  docNum: Yup.string().required('ID document number is required'),
  expiryDate: Yup.date()
    .nullable()
    .required("Expiry date is required.")
    .min(new Date(), "Expiry date must be in the future."),
  frontDocument: Yup.mixed().required("Document is required"),
  backDocument: Yup.mixed().required("Document is required"),
  addressDocument: Yup.mixed().required("Document is required"),


});


const TBAValidationSchema = Yup.object().shape({
  debitAccount: Yup.string().required('Debit account is required'),
  creditAccount: Yup.string()
    .required('Credit account is required')
    .test(
      'not-same',
      'Debit and Credit accounts cannot be the same',
      function (creditAccount) {
        const { debitAccount } = this.parent;
        return debitAccount !== creditAccount;
      }
    ), amountToTransfer: Yup.number()
      .typeError("Amount must be a number")
      .positive("Amount must be greater than zero")
      .required("Amount is required"),
});


const OWTValidationSchema = Yup.object().shape({
  debitAccount: Yup.string()
    .required('From Account is required')
    .max(100),

  bankSwiftCode: Yup.string()
    .required('Bank Swift Code is required')
    .min(8, 'Bank Swift Code must be at least 8 characters')
    .max(11)
    .matches(/^[a-zA-Z0-9]+$/, 'Bank Swift Code must be alphanumeric'),

  bankName: Yup.string().required('Bank Name is required').max(191),
  bankAddress: Yup.string().required('Bank Address is required').max(191),
  bankLocation: Yup.string()
    .required('Bank Location is required')
    .max(191)
    .matches(/^[a-zA-Z0-9\s,]+$/, 'Bank Location can only contain letters, numbers, spaces, and commas'),


  bankCountry: Yup.string().required('Bank Country is required').max(191),

  bankARSCode: Yup.string()
    .nullable()
    .min(6, 'Sort Code must be at least 6 characters')
    .max(9),

  // bankAccIBAN: Yup.string()
  //   .required('IBAN is required')
  //   .matches(/^[A-Z]{2}[0-9A-Z]{5,34}$/i, 'Invalid IBAN format'),

  customerName: Yup.string()
    .required('Customer Name is required')
    .max(191)
    .matches(/^[a-zA-Z\s]+$/, 'Customer Name can only contain letters and spaces'),

  customerAddressOne: Yup.string().required('Customer Address is required').max(191),
  customerAddressTwo: Yup.string().nullable().max(191),
  customerCity: Yup.string()
    .required('Customer City is required')
    .max(191)
    .matches(/^[a-zA-Z\s\-\'\.]+$/, 'Customer City can only contain letters, spaces, hyphens, apostrophes, and periods'),

  customerState: Yup.string()
    .required('Customer State is required')
    .max(191)
    .matches(/^[a-zA-Z\s\-\'\.]+$/, 'Customer State can only contain letters, spaces, hyphens, apostrophes, and periods'),

  customerCountry: Yup.string().required('Customer Country is required').max(191),

  accIBAN: Yup.string()
    .required('IBAN is required')
    .matches(/^[A-Z]{2}[0-9A-Z]{5,34}$/i, 'Invalid IBAN format'),

  refMessage: Yup.string()
    .required('Reference Message is required')
    .matches(/^[0-9a-zA-Z: ]+$/, 'Reference Message can only contain letters, numbers, spaces, and colons'),

  isIntermediarybank: Yup.boolean(), // Changed to boolean

  intermediarybankSwiftcode: Yup.string()
    .when('is_intermediarybank', {
      is: true,
      then: (schema) =>
        schema
          .required('Intermediary Bank Swift Code is required')
          .min(8, 'Swift Code must be at least 8 characters')
          .max(11)
          .matches(/^[a-zA-Z0-9]+$/, 'Swift Code must be alphanumeric'),
      otherwise: (schema) => schema.notRequired(),
    }),

  intermediarybankName: Yup.string()
    .when('is_intermediarybank', {
      is: true,
      then: (schema) => schema.required('Intermediary Bank Name is required').max(191),
      otherwise: (schema) => schema.notRequired(),
    }),

  intermediarybankAddress: Yup.string()
    .when('is_intermediarybank', {
      is: true,
      then: (schema) => schema.required('Intermediary Bank Address is required').max(191),
      otherwise: (schema) => schema.notRequired(),
    }),

  intermediarybankLocation: Yup.string()
    .when('is_intermediarybank', {
      is: true,
      then: (schema) =>
        schema
          .required('Intermediary Bank Location is required')
          .max(191)
          .matches(/^[a-zA-Z\s\-\'\.]+$/, 'Intermediary Bank Location can only contain letters, spaces, hyphens, apostrophes, and periods'),
      otherwise: (schema) => schema.notRequired(),
    }),

  intermediarybankCountry: Yup.string()
    .when('is_intermediarybank', {
      is: true,
      then: (schema) => schema.required('Intermediary Bank Country is required').max(191),
      otherwise: (schema) => schema.notRequired(),
    }),

  // intermediarybankARSCode: Yup.string()
  //   .nullable()
  //   .min(6, 'Sort Code must be at least 6 characters')
  //   .max(9)
  //   .notOneOf([Yup.ref('bankARSCode')], 'Intermediary Bank Sort Code must be different from Bank Sort Code'),

  intermediarybankAccIBAN: Yup.string()
    .when('is_intermediarybank', {
      is: true,
      then: (schema) =>
        schema
          .required('Intermediary Bank IBAN is required')
          .matches(/^[A-Z]{2}[0-9A-Z]{5,34}$/i, 'Invalid IBAN format')
          .notOneOf([Yup.ref('accIBAN')], 'Intermediary Bank IBAN must be different from Bank IBAN'),
      otherwise: (schema) => schema.notRequired(),
    }),

  amount: Yup.number()
    .required('Amount is required')
    .notOneOf([0], 'Amount cannot be zero'),

  currency: Yup.string().required('Currency is required').max(10),
});


const ReqWallet = Yup.object().shape({
  symbol: Yup.string().required('Choose Symbol'),
});


const IWTValidationSchemaStepOne = Yup.object().shape({
  account: Yup.string().required('Account is required'),
  bank: Yup.string().required('Bank is required'),
});

const ReqAccountPersonal = Yup.object().shape({
  accountType: Yup.string().required('Account Type is required'),
});

const ReqAccountCorporate = Yup.object().shape({
  companyName: Yup.string().required('Company Name is required'),
  corpAccType: Yup.string().required('Corporate Account Type is required'),

});

const TBUValidationSchema = Yup.object().shape({
  debitAccount: Yup.string().required('Debit account is required'),
  creditAccount: Yup.string()
    .required('Credit account is required')
    .test(
      'not-same',
      'Debit and Credit accounts cannot be the same',
      function (creditAccount) {
        const { debitAccount } = this.parent;
        return debitAccount !== creditAccount;
      }
    ),
  amountToTransfer: Yup.number()
    .typeError("Amount must be a number")
    .positive("Amount must be greater than zero")
    .required("Amount is required"),
  username: Yup.string()
    .matches(/^[a-zA-Z._-]+$/, 'Username can only contain letters, dots (.), underscores (_), and hyphens (-).')
    .required('Username is required.'),
});




const profileValidationSchemaStepOne = Yup.object().shape({

  firstname: Yup.string()
    .matches(/^[A-Za-z ]+$/, 'First name must contain only letters and spaces')
    .max(191, 'First name must be at most 191 characters')
    .required('First name is required'),

  lastname: Yup.string()
    .matches(/^[A-Za-z ]+$/, 'Last name must contain only letters and spaces')
    .max(191, 'Last name must be at most 191 characters')
    .required('Last name is required'),

  dob: Yup.date()
    .nullable()
    .required('Date of birth is required.')
    .max(new Date(new Date().setFullYear(new Date().getFullYear() - 18)), "You must be at least 18 years old."),


  phoneNum: Yup.string()
    .matches(/^\d{10,20}$/, 'Phone number must be between 10 to 20 digits')
    .required('Phone number is required'),

  idType: Yup.string().required('ID type is required.'),

  idNum: Yup.string().required('ID number is required.'),

  countryResidence: Yup.string().required("Country of Residence is required."),
  countryCitizenship: Yup.string().required('Country of Citizenship is required.'),

  homePhone: Yup.string()
    .matches(/^\d{10,20}$/, 'Home phone must be between 10 to 20 digits')
    .nullable()
    .notRequired(),

  officePhone: Yup.string()
    .matches(/^\d{10,20}$/, 'Office phone must be between 10 to 20 digits')
    .nullable()
    .notRequired(),


  fax: Yup.string()
    .matches(/^\d{10,20}$/, 'Fax must be between 10 to 20 digits')
    .nullable()
    .notRequired(),


});

const profileValidationSchemaStepTwo = Yup.object().shape({

  ownerFullname: Yup.string()
    .matches(/^[A-Za-z\s]+$/, 'Owner full name must contain only letters and spaces')
    .min(1, 'Owner full name must be at least 1 character')
    .max(191, 'Owner full name must be at most 191 characters')
    .required('Owner full name is required'),

  ownerDob: Yup.date()
    .nullable()
    .required('Date of birth is required.')
    .max(new Date(new Date().setFullYear(new Date().getFullYear() - 18)), "You must be at least 18 years old."),
  ownerIdtype: Yup.string().required('ID type is required.'),
  ownerIdNum: Yup.string().required('ID Number is required.'),
  ownerRelationship: Yup.string()
    .matches(/^[A-Za-z\s]+$/, 'Relationship must contain only letters and spaces')
    .min(1, 'Relationship must be at least 1 character')
    .max(191, 'Relationship must be at most 191 characters')
    .required('Relationship is required'),
  ownerPhoneNum: Yup.string()
    .matches(/^\d{10,20}$/, 'Phone number must be between 10 to 20 digits')
    .required('Phone number is required'),
  ownerAddress: Yup.string()
    .trim()
    .min(2, 'Owner address must be at least 2 characters')
    .max(191, 'Owner address must be at most 191 characters')
    .required('Owner address is required'),
});

const profileValidationSchemaStepThree = Yup.object().shape({

  addressOne: Yup.string()
    .min(2, 'Address line 1 must be at least 2 characters')
    .max(191, 'Address line 1 must be at most 191 characters')
    .required('Address line 1 is required'),

  addressTwo: Yup.string()
    .max(191, 'Address line 2 must be at most 191 characters')
    .nullable(),

  city: Yup.string().required('City is required.'),
  state: Yup.string().required('State/Province/Region is required.'),
  zipcode: Yup.string()
    .matches(/^\d{5,}$/, 'ZIP code must be at least 5 digits')
    .required('ZIP code is required'),
  country: Yup.string().required('Country is required.'),
});


const profileValidationSchemaStepFour = Yup.object().shape({

  mailingName: Yup.string()
  .trim()
  .matches(/^[A-Za-z\s]+$/, 'Mailing name must contain only letters and spaces')
  .min(1, 'Mailing name must be at least 1 character')
  .max(191, 'Mailing name must be at most 191 characters')
  .required('Mailing name is required'),
  mailingPhoneNum: Yup.string()
    .matches(/^\d{10,20}$/, 'Phone number must be between 10 to 20 digits')
    .required('Phone number is required'),
  mailingAddressOne: Yup.string()
    .min(2, 'Mailing address must be at least 2 characters')
    .max(191, 'Mailing address must be at most 191 characters')
    .required('Mailing address is required'),
  mailingAddressTwo: Yup.string()
    .max(191, 'Address line 2 must be at most 191 characters')
    .nullable(),
  mailingCity: Yup.string().required('City is required.'),
  mailingState: Yup.string().required('State/Province/Region is required.'),
  mailingZipcode: Yup.string()
    .matches(/^\d{5,}$/, 'ZIP code must be at least 5 digits')
    .required('ZIP code is required'),
  mailingCountry: Yup.string().required('Country is required.'),
});

const createTicketValidationSchema = Yup.object().shape({
  subject: Yup.string().required('Subject is required.'),

  message: Yup.string().required('Message is required.'),
});

const securityQuestionSchema = Yup.object().shape({

  questionType: Yup.string().required('Question is required.'),
  answer: Yup.string().required('Answer is required.'),

});

const ChangePasswordValidationSchema = Yup.object().shape({
  current_password: Yup.string()
    .required('Current Password is required.')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&])[A-Za-z\d!@#$%^&]{8,}$/,
      'Password is Invalid.'
    )
    .test(
      'no-spaces',
      'Password cannot contain spaces.',
      (value) => !/\s/.test(value || '')
    ),

  password: Yup.string()
    .required('New Password is required.')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&])[A-Za-z\d!@#$%^&]{8,}$/,
      'Password is Invalid.'
    )
    .test(
      'no-spaces',
      'Password cannot contain spaces.',
      (value) => !/\s/.test(value || '')
    )
    .test(
      'not-same-as-current',
      'New Password should not be the same as Current Password.',
      function (value) {
        return value !== this.parent.current_password;
      }
    ),

  confirm_password: Yup.string()
    .oneOf([Yup.ref('password'), null], 'New Password and Confirm New Password must be the same.')
    .required('Confirm New Password is required.')
    .test(
      'not-same-as-current',
      'Confirm New Password should not be the same as Current Password.',
      function (value) {
        return value !== this.parent.current_password;
      }
    ),
});

const loginValidationSchema = Yup.object().shape({
  email: validateEmailOrUsername,
  password: validatePassword,
});

const TwoFAValidationSchema = Yup.object().shape({
  code: Yup.string()
    .matches(/^\d{6}$/, 'Code must be a 6-digit number.')
    .required('Code is required.'),
});

const login2FAValidationSchema = Yup.object().shape({
  code: Yup.string()
    .matches(/^\d{6}$/, 'Code must be a 6-digit number.')
    .required('Code is required.'),
});

const forgetPasswordValidationSchema = Yup.object().shape({
  email: Yup.string()
    .email('Invalid email format')
    .required('Email is required.'),
});

const depositValidationSchema = Yup.object().shape({

});
const withdrawValidationSchema = Yup.object().shape({

});

const resetPasswordValidationSchema = Yup.object().shape({
  email: Yup.string()
    .email('Invalid email format')
    .required('Email is required.'),
  code: Yup.string()
    .matches(/^\d{6}$/, 'Code must be a 6-digit number.')
    .required('Code is required.'),
  password: validatePassword,
  confirm_password: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Confirm Password is required.'),
});



export {
  TBAValidationSchema, TBUValidationSchema, IWTValidationSchemaStepOne, ReqWallet,
  OWTValidationSchema, ReqAccountPersonal, ReqAccountCorporate,
  profileValidationSchemaStepOne, profileValidationSchemaStepTwo, profileValidationSchemaStepThree,
  profileValidationSchemaStepFour, TwoFAValidationSchema, kycValidationSchema, createTicketValidationSchema,
  login2FAValidationSchema, securityQuestionSchema, ChangePasswordValidationSchema, registerValidationSchema,
  loginValidationSchema, forgetPasswordValidationSchema, resetPasswordValidationSchema, depositValidationSchema, withdrawValidationSchema
};
