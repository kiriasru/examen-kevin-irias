import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Inicio from "../pages/Inicio";
import Transferencias from "../pages/Transferencia";
import Historico from "../pages/Historico";

const Tab = createBottomTabNavigator();

export default function Navegacion() {
    return(
        <NavigationContainer>
            <Tab.Navigator>
                <Tab.Screen name="Inicio" component={Inicio} />
                <Tab.Screen name="Transferencias" component={Transferencias} />
                <Tab.Screen name="Historico" component={Historico} />
            </Tab.Navigator>
        </NavigationContainer>
    );
}