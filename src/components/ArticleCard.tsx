import React from "react";
// import { Article as ArticleType } from '../../types';
import type { Article as ArticleType } from "../types";

import {
  ActionButton,
  ActionButtons,
  Article,
  ArticleContent,
  ArticleHeader,
  ArticleImage,
  ArticleMeta,
  ArticleSubtitle,
  ArticleTitle,
  AuthorAvatar,
  AuthorInfo,
  AuthorName,
  MetaInfo,
  MetaItem,
  PublicationBadge,
} from "../styles/ArticleCard";

interface ArticleCardProps {
  article: ArticleType;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  return (
    <Article>
      <ArticleContent>
        <ArticleHeader>
          <AuthorInfo>
            <AuthorAvatar color={article.authorColor}>
              {article.author.charAt(0)}
            </AuthorAvatar>
            <AuthorName>{article.author}</AuthorName>
            {article.publication && (
              <>
                <span style={{ color: "#666" }}>in</span>
                <PublicationBadge>{article.publication}</PublicationBadge>
              </>
            )}
          </AuthorInfo>
        </ArticleHeader>

        <ArticleTitle>{article.title}</ArticleTitle>
        <ArticleSubtitle>{article.subtitle}</ArticleSubtitle>

        <ArticleMeta>
          <MetaInfo>
            <MetaItem>{article.date}</MetaItem>
            <MetaItem>·</MetaItem>
            <MetaItem>{article.views} views</MetaItem>
            <MetaItem>·</MetaItem>
            <MetaItem>👏 {article.claps}</MetaItem>
          </MetaInfo>

          <ActionButtons>
            <ActionButton>📖</ActionButton>
            <ActionButton>⋯</ActionButton>
          </ActionButtons>
        </ArticleMeta>
      </ArticleContent>

      <ArticleImage src={article.image} />
    </Article>
  );
};

export default ArticleCard;
