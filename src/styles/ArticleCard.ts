// components/ArticleCard/ArticleCard.styles.ts
import styled from "styled-components";

export const Article = styled.article`
  display: flex;
  gap: 16px;
  padding: 24px 0;
  border-bottom: 1px solid #e6e6e6;
  cursor: pointer;

  &:hover {
    background-color: #fafafa;
    margin: 0 -16px;
    padding: 24px 16px;
    border-radius: 4px;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 12px;
    padding: 16px 0;
  }
`;

export const ArticleContent = styled.div`
  flex: 1;
`;

export const ArticleHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
`;

export const AuthorInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const AuthorAvatar = styled.div<{ color: string }>`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: ${(props) => props.color};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: bold;
`;

export const AuthorName = styled.span`
  font-size: 13px;
  color: #000;
  font-weight: 500;
`;

export const PublicationBadge = styled.span`
  font-size: 13px;
  color: #666;
`;

export const ArticleTitle = styled.h2`
  font-size: 20px;
  font-weight: 700;
  line-height: 1.3;
  margin: 8px 0 12px 0;
  color: #000;
  font-family: "Montserrat", serif;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

export const ArticleSubtitle = styled.p`
  font-size: 16px;
  color: #666;
  line-height: 1.4;
  margin-bottom: 12px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  @media (max-width: 768px) {
    font-size: 14px;
    -webkit-line-clamp: 3;
  }
`;

export const ArticleMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
`;

export const MetaInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 13px;
  color: #666;
`;

export const MetaItem = styled.span`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const ActionButtons = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const ActionButton = styled.button`
  background: none;
  border: none;
  color: #666;
  cursor: pointer;
  padding: 4px;
  border-radius: 50%;

  &:hover {
    background-color: #f0f0f0;
  }
`;

export const ArticleImage = styled.div<{ src: string }>`
  width: 160px;
  height: 107px;
  background-image: url(${(props) => props.src});
  background-size: cover;
  background-position: center;
  border-radius: 4px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    width: 100%;
    height: 200px;
  }
`;
