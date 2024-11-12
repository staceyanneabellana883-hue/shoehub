import { useFonts} from 'expo-font'
import { useEffect } from 'react'
import { Stack,SplashScreen } from 'expo-router'
import React from 'react'

SplashScreen.preventAutoHideAsync();

const layout = () => {
    const [fontsLoaded, error] = useFonts({
        "Poppins-Black": require("../assets/fonts/Poppins-Black.ttf"),
        "Poppins-Regular": require("../assets/fonts/Poppins-Regular.ttf"),
       
      });
      
      useEffect(() => {
        if (error) throw error;
      
        if (fontsLoaded) {
          SplashScreen.hideAsync();
        }
      }, [fontsLoaded, error]);
      
      if (!fontsLoaded && !error) {
        return null;
      }
      
    return (
        <Stack>
            <Stack.Screen name = "index" options={{headerShown:false}}/>
            <Stack.Screen name = "(tabs)/home" options={{headerShown:false}}/>
            <Stack.Screen name = "(tabs)/details" options={{headerShown:false}}/>
            <Stack.Screen name = "(tabs)/recipe" options={{headerShown:false}}/>
            <Stack.Screen name = "(tabs)/search" options={{headerShown:false}}/>
            <Stack.Screen name = "(tabs)/shoplist" options={{headerShown:false}}/>
            <Stack.Screen name = "(tabs)/profile" options={{headerShown:false}}/>

        </Stack>
    )
}

export default layout