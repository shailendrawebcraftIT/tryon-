// import React, { useEffect, useRef, useState } from 'react';
// import {
//   PermissionsAndroid,
//   Platform,
//   Alert,
//   BackHandler,
//   StatusBar,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { WebView } from 'react-native-webview';

// // Set the background color to any hex value

// const WEB_URL = 'https://tryon.julietailors.in/';

// export default function App() {
//   const webviewRef = useRef<WebView>(null);
//   const [canGoBack, setCanGoBack] = useState(false);

//   useEffect(() => {
//     const backHandler = BackHandler.addEventListener(
//       'hardwareBackPress',
//       () => {
//         if (webviewRef.current && canGoBack) {
//           webviewRef.current.goBack();
//           return true; // Back handled by WebView
//         }
//         return false; // Exit app
//       },
//     );

//     return () => backHandler.remove();
//   }, [canGoBack]);

//   return (
//     <SafeAreaView
//       style={{ flex: 1, paddingBottom: 0, backgroundColor: '#f7f3ed' }}
//     >
//       <StatusBar barStyle="dark-content" backgroundColor="#fdf9f2" />
//       <WebView
//         ref={webviewRef}
//         source={{ uri: WEB_URL }}
//         style={{ flex: 1 }}
//         javaScriptEnabled
//         domStorageEnabled
//         cacheEnabled={false}
//         originWhitelist={['*']}
//         mixedContentMode="always"
//         geolocationEnabled
//         allowsInlineMediaPlayback
//         mediaPlaybackRequiresUserAction={false}
//         allowsFullscreenVideo
//         allowsProtectedMedia
//         allowFileAccess
//         allowFileAccessFromFileURLs
//         allowUniversalAccessFromFileURLs
//         setSupportMultipleWindows={false}
//         androidLayerType="hardware"
//         onNavigationStateChange={(navState: any) => {
//           setCanGoBack(navState.canGoBack);
//         }}
//         injectedJavaScript={`
//         window.isNativeApp = true;
//         true;
//       `}
//         onLoadEnd={() => {
//           console.log('WebView Loaded');
//         }}
//       />
//     </SafeAreaView>
//   );
// }

import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  BackHandler,
  StatusBar,
  View,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

const WEB_URL = 'https://tryon.julietailors.in/';

export default function App() {
  const webviewRef = useRef<WebView>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (webviewRef.current && canGoBack) {
          webviewRef.current.goBack();
          return true;
        }
        return false;
      },
    );

    return () => backHandler.remove();
  }, [canGoBack]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fdf9f2" />

      <WebView
        ref={webviewRef}
        source={{ uri: WEB_URL }}
        style={{ flex: 1 }}
        javaScriptEnabled
        domStorageEnabled
        cacheEnabled={false}
        originWhitelist={['*']}
        mixedContentMode="always"
        geolocationEnabled
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        allowsFullscreenVideo
        allowsProtectedMedia
        allowFileAccess
        allowFileAccessFromFileURLs
        allowUniversalAccessFromFileURLs
        setSupportMultipleWindows={false}
        androidLayerType="hardware"
        injectedJavaScript={`
          window.isNativeApp = true;
          true;
        `}
        onNavigationStateChange={(navState: any) => {
          setCanGoBack(navState.canGoBack);
        }}
        onLoadStart={() => {
          setLoading(true);
        }}
        onLoadEnd={() => {
          setLoading(false);
          console.log('WebView Loaded');
        }}
        onError={() => {
          setLoading(false);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f3ed',
  },
  loaderContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f7f3ed',
    zIndex: 100,
  },
});
