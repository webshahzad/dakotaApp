import config from '../config';

const {BASE_URL} = config; // REACT_APP_BASE_API_URL_DEV;
export const BASE_URL_ATTACHMENT = BASE_URL;

const endPoints = {
  // common
  add: 'add',
  edit: 'edit',
  getAll: 'getall',

  // Login
  userLogin: 'userlogin',
};

const API_URLS = {
  // login
  USER_LOGIN: `${BASE_URL}/user-login/${endPoints.userLogin}`,
};

export default API_URLS;
