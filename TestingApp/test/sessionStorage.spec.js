import { Headers, Response } from "node-fetch";
import SuperTokens from "supertokens-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import MockStorage from "./asyncStorage";
import "./setup";

describe("session storage", () => {
    it("persists and clears a header session through the configured adapter", async () => {
        const storage = new MockStorage();
        const frontToken = Buffer.from(JSON.stringify({ uid: "user", ate: Date.now() + 60000, up: {} })).toString(
            "base64"
        );
        global.Headers = Headers;
        global.__supertokensOriginalFetch = undefined;
        global.fetch = jest
            .fn()
            .mockResolvedValueOnce(
                new Response("ok", {
                    headers: {
                        "front-token": frontToken,
                        "anti-csrf": "csrf",
                        "st-access-token": "access",
                        "st-refresh-token": "refresh"
                    }
                })
            )
            .mockResolvedValueOnce(new Response("ok", { headers: { "front-token": "remove" } }));

        SuperTokens.init({ apiDomain: "https://example.com", storage });
        await fetch("https://example.com/start");
        expect(await SuperTokens.getAccessToken()).toBe("access");
        expect(storage.storageCache).toMatchObject({
            "supertokens-rn-front-token-key": frontToken,
            "supertokens-rn-anticsrf-key": "csrf",
            "st-storage-item-st-access-token": "access",
            "st-storage-item-st-refresh-token": "refresh"
        });
        expect(storage.storageCache["st-storage-item-st-last-access-token-update"]).toBeDefined();
        await fetch("https://example.com/end");
        expect(await SuperTokens.doesSessionExist()).toBe(false);
        expect(Object.keys(storage.storageCache)).toEqual(["st-storage-item-st-last-access-token-update"]);
        expect(AsyncStorage.setItem).not.toHaveBeenCalled();
    });

    it("reads an existing session from the default store when no adapter is supplied", async () => {
        const frontToken = Buffer.from(JSON.stringify({ uid: "existing", ate: Date.now() + 60000, up: {} })).toString(
            "base64"
        );
        await AsyncStorage.setItem("supertokens-rn-front-token-key", frontToken);
        await AsyncStorage.setItem("st-storage-item-st-last-access-token-update", String(Date.now()));
        await AsyncStorage.setItem("st-storage-item-st-access-token", "saved");
        SuperTokens.init({ apiDomain: "https://example.com" });
        expect(await SuperTokens.getUserId()).toBe("existing");
        expect(await SuperTokens.getAccessToken()).toBe("saved");
    });
});
