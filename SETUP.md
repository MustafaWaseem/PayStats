# Sync + Notification setup (Roman Urdu)

Is ke baad ek jagah data badlein to sab phones mein badal jata hai, aur Down/Restored par sab ko notification jata hai.

1. console.firebase.google.com par naya project banayein.
2. Build > Firestore Database > Create database (Production mode).
3. Build > Authentication > Get started > Sign-in method > **Anonymous** ko Enable karein.
4. Project settings > Your apps > **Android** app add karein. Package name bilkul ye likhein: `com.example.channelwatch`. `google-services.json` download karein.
5. Usi jagah **Web** app add karein. Jo config (apiKey, projectId, appId...) aaye wo `www/firebase-config.js` mein `window.FBCFG = {...}` ke andar paste karein.
6. GitHub repo > Settings > Secrets and variables > Actions > New secret. Name: `GOOGLE_SERVICES_JSON`, Value: `google-services.json` ka poora content.
7. Notification bhejne ke liye project ko **Blaze** plan par karein (card lagta hai, is chhote istemal mein aam taur par free quota mein rehta hai; Budget alert zaroor lagayein).
8. Laptop par (Node 20 chahiye):
   npm i -g firebase-tools
   firebase login
   firebase use --add   (apna project chunein)
   cd functions && npm install && cd ..
   firebase deploy --only functions,firestore:rules
9. GitHub par files push karein, Actions se nayi APK banayein, sab phones mein install karein.

Note: abhi koi bhi jis ke paas APK ho wo data badal sakta hai (anonymous login). Admin/viewer roles agla step hai.
