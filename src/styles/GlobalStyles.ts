import styled from "styled-components";

export const GlobalStyle = styled.div`
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&display=swap");
  font-family: "Montserrat", -apple-system, BlinkMacSystemFont, sans-serif;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  background-color: #fff;
`;

// components/Header/Header.styles.ts

import { MdSearch as Search } from "react-icons/md";
export const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  background-color: #fff;
  border-bottom: 1px solid #e6e6e6;
  position: sticky;
  top: 0;
  z-index: 100;

  @media (max-width: 768px) {
    padding: 8px 16px;
  }
`;

export const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: 32px;

  @media (max-width: 768px) {
    gap: 16px;
  }
`;

export const Logo = styled.h1`
  font-size: 32px;
  font-weight: 400;
  margin: 0;
  color: #000;
  font-family: "Montserrat", serif;
  letter-spacing: -0.5px;
`;

export const SearchContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;

  @media (max-width: 768px) {
    display: none;
  }
`;

export const SearchInput = styled.input`
  background-color: #f7f7f7;
  border: none;
  border-radius: 24px;
  padding: 8px 16px 8px 40px;
  width: 240px;
  font-size: 14px;
  color: #666;
  outline: none;

  &::placeholder {
    color: #999;
  }

  &:focus {
    background-color: #f0f0f0;
  }
`;

export const SearchIcon = styled(Search)`
  position: absolute;
  left: 12px;
  width: 16px;
  height: 16px;
  color: #999;
`;

export const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;

  @media (max-width: 768px) {
    gap: 16px;
  }
`;

export const IconButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;

  &:hover {
    background-color: #f0f0f0;
  }

  @media (max-width: 768px) {
    padding: 6px;
  }
`;

export const WriteButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: none;
  border: none;
  color: #666;
  font-size: 14px;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 20px;
  font-family: "Montserrat", sans-serif;

  &:hover {
    background-color: #f0f0f0;
  }

  @media (max-width: 768px) {
    span {
      display: none;
    }
  }
`;

export const Avatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #000;
  cursor: pointer;
`;
