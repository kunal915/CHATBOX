import {StyleSheet, Dimensions} from 'react-native';
const {width, height} = Dimensions.get('window');

export const METHODS = {
  POST: 'POST',
  GET: 'GET',
  PUT: 'PUT',
  DELETE: 'DELETE',
  PATCH: 'PATCH',
};

export const HEADERS = {
  Accept: 'applicaiton/json',
  'Content-Type': 'multipart/form-data',
};

export const Colors = {
  BLACK: '#000000',
  WHITE: '#ffffff',
  BACKGROUND: '#1a1a1a',
  TEXTINPUTBACKGROUND: '#292c35',
  BUTTON: '#0677e8',
  SMALLLOGIN: '#0c4786',
  BLURBLUE: '#0f2e53',
  BORDER: '#D0D0D0',
};

export const screenSize = {
  width: width,
  height: height,
};
export const FONT_FAMILY = {
  Montserrat_Bold: 'Montserrat-Bold', //700
  Montserrat_Medium: 'Montserrat-Medium', //400
  Montserrat_Regular: 'Montserrat-Regular', //500
  Montserrat_SemiBold: 'Montserrat-SemiBold', //600
  RobotoBold: 'Roboto-Bold', //700
  RobotoMedium: 'Roboto-Medium', //500
  RobotoRegular: 'Roboto-Regular', //400
};
export const FontSize = {
  OnboardingHeading: 18,
  BodyHeading: 16,
  BodyMedium: 14,
  BodySmall: 12,
  BodyLabel: 10,
  ExtraLarge: 24,
  Large: 20,
};
export const CardSpaces = {
  SpaceOne: 2,
  SpaceTwo: 4,
  SpaceThree: 8,
  SpaceFourth: 12,
  SpaceFifth: 16,
  SpaceSixth: 20,
  SpaceSeventh: 24,
  SpaceEigth: 32,
};

export const getDays = day => {
  const d = new Date(day);

  const weekday = new Array(7);
  weekday[0] = 'Sun';
  weekday[1] = 'Mon';
  weekday[2] = 'Tue';
  weekday[3] = 'Wed';
  weekday[4] = 'Thu';
  weekday[5] = 'Fri';
  weekday[6] = 'Sat';

  return weekday[d.getDay()];
};
export const getMonth = months => {
  const month = new Array();
  month[0] = 'Jan';
  month[1] = 'Feb';
  month[2] = 'Mar';
  month[3] = 'Apr';
  month[4] = 'May';
  month[5] = 'Jun';
  month[6] = 'Jul';
  month[7] = 'Aug';
  month[8] = 'Sept';
  month[9] = 'Oct';
  month[10] = 'Nov';
  month[11] = 'Dec';

  const d = new Date(months);
  return month[d.getMonth()];
};
export const getAge = dateString => {
  var ageInMilliseconds = new Date() - new Date(dateString);
  return Math.floor(ageInMilliseconds / 1000 / 60 / 60 / 24 / 365); // convert to years
};

export const GlobalStyle = StyleSheet.create({
  INPUTCONTANER: {
    height: screenSize.height * 0.06,
    borderWidth: 1,
    backgroundColor: Colors.BGCOLOR,
    borderColor: Colors.BORDER,
    width: screenSize.width * 0.9,
    alignSelf: 'center',
    marginTop: 4,
    fontSize: 16,
  },
  labelText: {
    fontSize: FontSize.BodyHeading,
    color: Colors.BLACK,
    marginLeft: 30,
    marginTop: 10,
    fontFamily: FONT_FAMILY.RobotoMedium,
  },
  labelformtext: {
    fontSize: FontSize.BodyHeading,
    color: Colors.BLACK,
    marginLeft: 22,
    marginTop: 10,
    fontFamily: FONT_FAMILY.RobotoMedium,
  },
  touchableText: {
    color: Colors.PLACEHOLDERTEXT,
    alignSelf: 'center',
    marginLeft: 10,
    fontSize: FontSize.BodyHeading,
    fontFamily: FONT_FAMILY.RobotoRegular,
  },
  touchableopacity: {
    height: screenSize.height * 0.06,
    borderWidth: 1,
    backgroundColor: Colors.BGCOLOR,
    borderColor: Colors.BORDER,
    width: screenSize.width * 0.9,
    alignSelf: 'center',
    marginTop: 4,
    color: Colors.PLACEHOLDERTEXT,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textinput: {
    height: screenSize.height * 0.06,
    borderWidth: 1,
    width: screenSize.width * 0.9,
    alignSelf: 'center',
    marginTop: 4,
    backgroundColor: Colors.BGCOLOR,
    borderColor: Colors.BORDER,
    fontSize: FontSize.BodyHeading,
    fontFamily: FONT_FAMILY.RobotoRegular,
    paddingLeft: 10,
    textAlignVertical: 'top',
  },
});
export function capitalizeFirstLetter(string) {
  let stringfimal;
  string.split(' ').map(item => {
    stringfimal =
      stringfimal != undefined
        ? stringfimal + ' ' + item.charAt(0).toUpperCase() + item.slice(1)
        : item.charAt(0).toUpperCase() + item.slice(1);
  });

  return stringfimal;
}

//bompzqcmaxkjjhpx  app password for email
//dev
// export const URLs = {
//   domain: "http://localhost:5000/api",
//   images: "http://localhost:5000/uploads/",
// };

//production
export const RouteName = {
  LOGIN: '/login',
  SIDEBAR: '/',
  DASHBOARD: '/',
  STAFF: '/staff',
  ADD_STAFF: '/add-staff',
  EDIT_STAFF: '/edit-staff/:id',
  COMPANY_INFO: '/company-info',
  ADD_COMPANY_INFO: '/add-company-info',
  EDIT_COMPANY_INFO: '/edit-company-info/:id',

  EXPENSES: '/expenses',
  ADD_EXPENSES: '/add-expenses',
  EDIT_EXPENSES: '/edit-expenses/:id',
  CUSTOMERS: '/customers',
  ADD_CUSTOMERS: '/add-customers',
  EDIT_CUSTOMERS: '/edit-customers/:id',
  VENDOR: '/vendor',
  ADD_VENDOR: '/add-vendor',
  EDIT_VENDOR: '/edit-vendor/:id',
  PROJECTS: '/projects',
  ADD_PROJECTS: '/add-projects',
  EDIT_PROJECTS: '/edit-projects/:id',
  TASK: '/task',
  TEAMFORUM: '/eam-forum',
  DISCUSSION: '/discussion/:id',
  PAYMENTS: '/payments',
  INVOICES: '/invoices',
  ADD_INVOICES: '/add-invoices',
  EDIT_INVOICES: '/edit-invoices/:id',
  E_INVOICES: '/e-invoices',
  INVOICES_DETAIL: '/invoices-detail/:id',
  CREDIT_NOTE: '/creditnote',
  ADD_CREDIT_NOTE: '/add-creditnote',
  EDIT_CREDIT_NOTE: '/edit-creditnote/:id',
  CREDIT_NOTE_DETAIL: '/credit-detail/:id',
  DEBIT_NOTE: '/debitnote',
  ADD_DEBIT_NOTE: '/add-debitnote',
  EDIT_DEBIT_NOTE: '/edit-debitnote/:id',
  DEBIT_NOTE_DETAIL: '/debitnote-detail/:id',
  SALES_ORDER: '/salesorder',
  ADD_SALES_ORDER: '/add-salesorder',
  EDIT_SALES_ORDER: '/edit-salesorder/:id',
  SALES_ORDER_DETAIL: '/salesorder-detail/:id',
  PURCHASE_ORDER: '/purchaseorder',
  ADD_PURCHASE_ORDER: '/add-purchaseorder',
  EDIT_PURCHASE_ORDER: '/edit-purchaseorder/:id',
  PURCHASE_ORDER_DETAIL: '/purchaseorder-detail/:id',

  COUNTRY: '/country',
  STATE: '/state',
  CITIES: '/cities',
  CURRENCY: '/currency',
  PAYMENTS_TERMS: '/payment-term',

  CUSTOM_SCREEN: '/custom-list',
  GRAPHS: '/graphs',
};

export const RoutesPages = [
  {
    page: 'Task',
    read: false,
    write: false,
    update: false,
    delete: false,
    path: RouteName.TASK,
    pathWrite: RouteName.TASK,
    pathUpdate: RouteName.TASK,
  },
  {
    page: 'Company Info',
    read: false,
    write: false,
    update: false,
    delete: false,
    path: RouteName.COMPANY_INFO,
    pathWrite: RouteName.ADD_COMPANY_INFO,
    pathUpdate: RouteName.EDIT_COMPANY_INFO,
  },
  {
    page: 'Projects',
    read: false,
    write: false,
    update: false,
    delete: false,
    path: RouteName.PROJECTS,
    pathWrite: RouteName.ADD_PROJECTS,
    pathUpdate: RouteName.EDIT_PROJECTS,
  },
  {
    page: 'Staff',
    read: false,
    write: false,
    update: false,
    delete: false,
    path: RouteName.STAFF,
    pathWrite: RouteName.ADD_STAFF,
    pathUpdate: RouteName.EDIT_STAFF,
  },
  {
    page: 'Customer',
    read: false,
    write: false,
    update: false,
    delete: false,
    path: RouteName.CUSTOMERS,
    pathWrite: RouteName.ADD_CUSTOMERS,
    pathUpdate: RouteName.EDIT_CUSTOMERS,
  },
  {
    page: 'Vendor',
    read: false,
    write: false,
    update: false,
    delete: false,
    path: RouteName.VENDOR,
    pathWrite: RouteName.ADD_VENDOR,
    pathUpdate: RouteName.EDIT_VENDOR,
  },
  {
    page: 'Invoices',
    read: false,
    write: false,
    update: false,
    delete: false,
    path: RouteName.INVOICES,
    pathWrite: RouteName.ADD_INVOICES,
    pathUpdate: RouteName.EDIT_INVOICES,
  },
  {
    page: 'Payments',
    read: false,
    write: false,
    update: false,
    delete: false,
    path: RouteName.PAYMENTS,
    pathWrite: RouteName.PAYMENTS,
    pathUpdate: RouteName.PAYMENTS,
  },
  {
    page: 'Custom Dropdown',
    read: false,
    write: false,
    update: false,
    delete: false,
    path: RouteName.CUSTOM_SCREEN,
    pathWrite: RouteName.CUSTOM_SCREEN,
    pathUpdate: RouteName.CUSTOM_SCREEN,
  },
  {
    page: 'Expenses',
    read: false,
    write: false,
    update: false,
    delete: false,
    path: RouteName.EXPENSES,
    pathWrite: RouteName.ADD_EXPENSES,
    pathUpdate: RouteName.EDIT_EXPENSES,
  },

  {
    page: 'Credit Note',
    read: false,
    write: false,
    update: false,
    delete: false,
    path: RouteName.CREDIT_NOTE,
    pathWrite: RouteName.ADD_CREDIT_NOTE,
    pathUpdate: RouteName.EDIT_CREDIT_NOTE,
  },
  {
    page: 'Debit Note',
    read: false,
    write: false,
    update: false,
    delete: false,
    path: RouteName.DEBIT_NOTE,
    pathWrite: RouteName.ADD_DEBIT_NOTE,
    pathUpdate: RouteName.EDIT_DEBIT_NOTE,
  },
  {
    page: 'Team Forum',
    read: false,
    write: false,
    update: false,
    delete: false,
    path: RouteName.TEAMFORUM,
    pathWrite: RouteName.TEAMFORUM,
    pathUpdate: RouteName.TEAMFORUM,
  },
  {
    page: 'Purchase Order',
    read: false,
    write: false,
    update: false,
    delete: false,
    path: RouteName.PURCHASE_ORDER,
    pathWrite: RouteName.ADD_PURCHASE_ORDER,
    pathUpdate: RouteName.EDIT_PURCHASE_ORDER,
  },
  {
    page: 'Sales Order',
    read: false,
    write: false,
    update: false,
    delete: false,
    path: RouteName.SALES_ORDER,
    pathWrite: RouteName.ADD_SALES_ORDER,
    pathUpdate: RouteName.EDIT_SALES_ORDER,
  },

  {
    page: 'Reports',
    read: false,
    write: false,
    update: false,
    delete: false,
    path: RouteName.GRAPHS,
    pathWrite: RouteName.GRAPHS,
    pathUpdate: RouteName.GRAPHS,
  },
];
export const GSTPrice = [
  {percentage: '0', value: '0', id: 1},
  {percentage: '0.1', value: '0.1', id: 2},
  {percentage: '0.25', value: '0.25', id: 3},
  {percentage: '1', value: '1', id: 4},
  {percentage: '1.5', value: '1.5', id: 5},
  {percentage: '3', value: '3', id: 6},
  {percentage: '5', value: '5', id: 7},
  {percentage: '6', value: '6', id: 8},
  {percentage: '7.5', value: '7.5', id: 9},
  {percentage: '12', value: '12', id: 10},
  {percentage: '18', value: '18', id: 11},
  {percentage: '28', value: '28', id: 12},
];
export const GSTTreatment = [
  {
    value: 'Registered Business',
    label: 'Registered Business',
  },
  {
    value: 'Unregistered business',
    label: 'Unregistered business',
  },
  {
    value: 'Overseas',
    label: 'Overseas',
  },
  {
    value: 'SEZ/Deemed export',
    label: 'SEZ/Deemed export',
  },
];
export const StatusArray = [
  {
    value: 'Planning',
    label: 'Planning',
  },
  {
    value: 'Paused',
    label: 'Paused',
  },
  {
    value: 'Active',
    label: 'Active',
  },
  {
    value: 'Inactive',
    label: 'Inactive',
  },
  {
    value: 'Complete',
    label: 'Complete',
  },
];
export const CampaignArray = [
  {
    value: 'BE global ',
    label: 'BE global',
  },
  {
    value: 'BE digitech ',
    label: 'BE digitech ',
  },
];
export const TypeArray = [
  {
    value: 'Direct',
    label: 'Direct',
  },
  {
    value: 'Indirect',
    label: 'Indirect',
  },
  {
    value: 'Non-Direct',
    label: 'Non-Direct',
  },
];
export const PhoneType = [
  {
    value: 'Work Phone',
    label: 'Work Phone',
  },
  {
    value: 'Mobile',
    label: 'Mobile',
  },
];
