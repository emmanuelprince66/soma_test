import React from "react";
import { MdEdit, MdNotificationsNone } from "react-icons/md";

import {
  Avatar,
  HeaderContainer,
  IconButton,
  LeftSection,
  Logo,
  RightSection,
  SearchContainer,
  SearchIcon,
  SearchInput,
  WriteButton,
} from "../styles/GlobalStyles";

const Header: React.FC = () => {
  return (
    <HeaderContainer>
      <LeftSection>
        <Logo>Medium</Logo>
        <SearchContainer>
          <SearchIcon />
          <SearchInput placeholder="Search" />
        </SearchContainer>
      </LeftSection>

      <RightSection>
        <WriteButton>
          <MdEdit size={16} />
          <span>Write</span>
        </WriteButton>
        <IconButton>
          <MdNotificationsNone size={20} />
        </IconButton>
        <Avatar />
      </RightSection>
    </HeaderContainer>
  );
};

export default Header;
