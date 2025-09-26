import React from "react";
import styled from "styled-components";

const ArticleContainer = styled.div`
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;

const Article = styled.article`
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #ddd;

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 768px) {
    margin-bottom: 15px;
    padding-bottom: 15px;
  }
`;

const ArticleTitle = styled.h2`
  font-size: 18px;
  margin: 0 0 10px;
  color: #000;
  font-weight: 600;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const ArticleMeta = styled.div`
  font-size: 12px;
  color: #666;
  margin-bottom: 10px;

  @media (max-width: 768px) {
    font-size: 11px;
  }
`;

const ArticleImage = styled.div`
  height: 150px;
  background-size: cover;
  background-position: center;
  margin-bottom: 10px;

  @media (max-width: 768px) {
    height: 100px;
  }
`;

const Sidebar = styled.aside`
  position: fixed;
  right: 20px;
  top: 100px;
  width: 300px;
  padding: 20px;
  background-color: #f9f9f9;
  border: 1px solid #ddd;

  @media (max-width: 768px) {
    display: none;
  }
`;

const SidebarTitle = styled.h3`
  font-size: 16px;
  margin-bottom: 10px;
`;

const SidebarLink = styled.a`
  display: block;
  color: #000;
  text-decoration: none;
  margin-bottom: 5px;
  &:hover {
    color: #007bff;
  }
`;

const ArticleList: React.FC = () => {
  return (
    <div style={{ display: "flex" }}>
      <ArticleContainer>
        <Article>
          <ArticleImage
            style={{
              backgroundImage: "url(https://via.placeholder.com/300x150)",
            }}
          />
          <ArticleTitle>
            How Knowledge of Languages is More Valuable Than Ever on the Job
            Market
          </ArticleTitle>
          <ArticleMeta>5d ago • 12k views • 45 claps</ArticleMeta>
        </Article>
        <Article>
          <ArticleImage
            style={{
              backgroundImage: "url(https://via.placeholder.com/300x150)",
            }}
          />
          <ArticleTitle>Welcome To Dream-Driven Development</ArticleTitle>
          <ArticleMeta>4d ago • 709 views • 16 claps</ArticleMeta>
        </Article>
        <Article>
          <ArticleImage
            style={{
              backgroundImage: "url(https://via.placeholder.com/300x150)",
            }}
          />
          <ArticleTitle>
            Future-Proof Careers in the Age of AI: What You Should Learn in 2026
          </ArticleTitle>
          <ArticleMeta>Jul 30 • 37k views • 165 claps</ArticleMeta>
        </Article>
        <Article>
          <ArticleImage
            style={{
              backgroundImage: "url(https://via.placeholder.com/300x150)",
            }}
          />
          <ArticleTitle>
            10 Java Collections Tricks Only Seniors Know
          </ArticleTitle>
          <ArticleMeta>3d ago • 50 views • 5 claps</ArticleMeta>
        </Article>
        <Article>
          <ArticleImage
            style={{
              backgroundImage: "url(https://via.placeholder.com/300x150)",
            }}
          />
          <ArticleTitle>
            Want to see how insanely stupid AI really is? Ask ChatGPT to answer
            these riddles in just one word
          </ArticleTitle>
          <ArticleMeta>3d ago • 2k views • 36 claps</ArticleMeta>
        </Article>
      </ArticleContainer>
      <Sidebar>
        <SidebarTitle>Staff Picks</SidebarTitle>
        <SidebarLink href="#">
          In The Medium Handbook by Zulie @ Medium
        </SidebarLink>
        <SidebarLink href="#">
          From 'Have To' to 'I Get To': How One Word Change Rewires Your Brain
        </SidebarLink>
        <SidebarLink href="#">
          Golden Design Lessons from Tokyo Metro
        </SidebarLink>
      </Sidebar>
    </div>
  );
};

export default ArticleList;
