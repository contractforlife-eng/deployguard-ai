import Resolver from '@forge/resolver';
import {assess} from './risk';
const resolver=new Resolver();
resolver.define('assess',({payload})=>assess(payload));
export const handler=resolver.getDefinitions();
