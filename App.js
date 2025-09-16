import "./global.css";
import { Text, View } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import Homescreen from "./screens/Homescreen";
import Moviescreen from "./screens/Moviescreen";
import Personscreen from "./screens/Personscreen";
import Seacrhscreen from "./screens/Seacrhscreen";
import SeeAllscreen from "./screens/SeeAllscreen";
const Stack = createNativeStackNavigator();
export default function App() {
  return (
   
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Homescreen} options={{headerShown : false}} />
        <Stack.Screen name="Movie" component={Moviescreen} options={{headerShown : false}} />
        <Stack.Screen name="Person" component={Personscreen} options={{headerShown : false}} />
        <Stack.Screen name="Search" component={Seacrhscreen} options={{headerShown : false}} />
        <Stack.Screen name="SeeAll" component={SeeAllscreen} options={{headerShown : false}} />
      </Stack.Navigator>
    </NavigationContainer>
    
  );
}
