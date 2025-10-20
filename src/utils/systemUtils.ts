import { Platform } from "react-native";

const isIos = Platform.OS == "ios"

export const debugPrint = (data: any, header?: string) => {
    header && isIos ?
        console.log(JSON.stringify(`======= ${header} =======`, getCircularReplacer))
        :
        console.log(JSON.stringify(`======= ${header} =======`, undefined, 2));
    isIos ?
        console.log(JSON.stringify(data, getCircularReplacer))
        :
        console.log(JSON.stringify(data, undefined, 2));
}

const getCircularReplacer = () => {
    const seen = new WeakSet();
    return (key: any, value: any) => {
        if (typeof value === "object" && value !== null) {
            if (seen.has(value)) {
                return;
            }
            seen.add(value);
        }
        return value;
    };
};