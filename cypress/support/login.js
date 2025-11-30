import { navigate, fillField, clickElement } from "./driver"

export const loginAs = (username, password) => {
    navigate('/');
    fillField('#user-name',username);
    fillField('#password',password);
    clickElement('#login-button');
}