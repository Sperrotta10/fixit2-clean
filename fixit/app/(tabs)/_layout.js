import { Stack, Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabsLayout() {   
    const insets = useSafeAreaInsets();  
    
    return (
        <>
            <Stack.Screen options={{headerBackVisible:false}}/>
            
            <Tabs

                
                sceneContainerStyle={{paddingBottom: insets.bottom, backgroundColor: 'white'}}
                screenOptions={
                    {
                        
                        headerShown: false,
                        tabBarStyle: {paddingBottom:10, marginBottom: insets.bottom,height: 60, backgroundColor: 'white'},
                        tabBarLabelStyle: {fontSize: 16, fontFamily: 'MadimiOne', color: '#162855'},
                        
                    }
                }
            >
                
                <Tabs.Screen 
                    name="Home"
                    options={{tabBarLabel: 'Inicio'}}
                />

                <Tabs.Screen 
                    name="Services"
                    options={{tabBarLabel: 'Servicios'}}
                
                />

            </Tabs>
            </>
    );
};