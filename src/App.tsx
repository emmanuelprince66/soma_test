import React from "react";

import ArticleCard from "./components/ArticleCard";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import Sidebar from "./components/SideBar";
import {
  articlesData,
  recommendedTopics,
  staffPicks,
  whoToFollow,
} from "./data/mockData";
import { GlobalStyle } from "./styles/GlobalStyles";
import { ArticlesContainer, MainContainer } from "./styles/Layout";

const App: React.FC = () => {
  return (
    <GlobalStyle>
      <Header />
      <Navigation />

      <MainContainer>
        <ArticlesContainer>
          {articlesData.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </ArticlesContainer>

        <Sidebar
          staffPicks={staffPicks}
          recommendedTopics={recommendedTopics}
          whoToFollow={whoToFollow}
        />
      </MainContainer>
    </GlobalStyle>
  );
};

export default App;
