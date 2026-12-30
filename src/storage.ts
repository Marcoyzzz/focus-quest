import AsyncStorage from "@react-native-async-storage/async-storage";
import {initialSave,Save} from "./game";
const KEY="focus-quest-save-v1";
export async function loadSave():Promise<Save>{try{const raw=await AsyncStorage.getItem(KEY);return raw?{...initialSave,...JSON.parse(raw)}:initialSave;}catch{return initialSave;}}
export async function storeSave(save:Save):Promise<void>{await AsyncStorage.setItem(KEY,JSON.stringify(save));}
