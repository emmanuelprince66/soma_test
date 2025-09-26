import styled from "styled-components";

export const MainContainer = styled.div`
  display: flex;
  max-width: 1200px;
  margin: 0 auto;
  gap: 40px;
  padding: 32px 24px;

  @media (max-width: 768px) {
    flex-direction: column;
    padding: 16px;
    gap: 24px;
  }
`;

export const ArticlesContainer = styled.div`
  flex: 1;
`;
