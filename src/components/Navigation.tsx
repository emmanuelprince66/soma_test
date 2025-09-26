import React from "react";
// import { NavigationContainer, NavTab, NavTabs } from '../styles/GlobalStyles';
import {
  NavigationContainer,
  NavTab,
  NavTabs,
} from "../styles/NavigationStyles";

const Navigation: React.FC = () => {
  return (
    <NavigationContainer>
      <NavTabs>
        <NavTab active>For you</NavTab>
        <NavTab>Following</NavTab>
      </NavTabs>
    </NavigationContainer>
  );
};

export default Navigation;
