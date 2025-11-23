import { createElement } from 'lwc';
import App from 'x/lifeCycleHookParent';

const elm = createElement('x-lifeCycleHookParent', { is: App });
document.body.appendChild(elm);
