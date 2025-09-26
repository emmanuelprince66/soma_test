import styled from "styled-components";

export const NavigationContainer = styled.div`
  padding: 0 24px;
  border-bottom: 1px solid #e6e6e6;
  background-color: #fff;

  @media (max-width: 768px) {
    padding: 0 16px;
  }
`;

export const NavTabs = styled.div`
  display: flex;
  gap: 40px;

  @media (max-width: 768px) {
    gap: 24px;
  }
`;

export const NavTab = styled.button<{ active?: boolean }>`
  background: none;
  border: none;
  padding: 16px 0;
  font-size: 14px;
  color: ${(props) => (props.active ? "#000" : "#666")};
  cursor: pointer;
  border-bottom: ${(props) =>
    props.active ? "2px solid #000" : "2px solid transparent"};
  font-family: "Montserrat", sans-serif;
  font-weight: ${(props) => (props.active ? "500" : "400")};

  &:hover {
    color: #000;
  }
`;
