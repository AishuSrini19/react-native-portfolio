import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Testimony from "./pages/Testimony";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="About" component={About} />
        <Stack.Screen name="Projects" component={Projects} />
        <Stack.Screen name="Skills" component={Skills} />
        <Stack.Screen name="Testimony" component={Testimony} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
