![SuperTokens banner](https://raw.githubusercontent.com/supertokens/supertokens-logo/master/images/Artboard%20%E2%80%93%2027%402x.png)

# SuperTokens React Native SDK

<a href="https://supertokens.io/discord">
<img src="https://img.shields.io/discord/603466164219281420.svg?logo=discord"
    alt="chat on Discord"></a>
    
## About
This is a react native SDK that is responsible for maintaining a SuperTokens session for mobile apps.

Learn more at https://supertokens.io

## Documentation
To see documentation, please click [here](https://supertokens.io/docs/community/introduction).

### Custom session storage

Pass a storage adapter to `SuperTokens.init({ apiDomain, storage })` to keep session data in your app's chosen store. The adapter implements `getItem(key)`, `setItem(key, value)`, and `removeItem(key)`. Values are strings, a missing key returns `null`, and each method can return a promise. Use persistent storage appropriate for session tokens. Omitting the adapter uses React Native AsyncStorage. When switching an existing installation to another store, migrate its session data or have the user sign in again.

## Contributing
Please refer to the [CONTRIBUTING.md](https://github.com/supertokens/supertokens-react-native/blob/master/CONTRIBUTING.md) file in this repo.

## Contact us
For any queries, or support requests, please email us at team@supertokens.io, or join our [Discord](supertokens.io/discord) server.

## Authors
Created with :heart: by the folks at SuperTokens.io.