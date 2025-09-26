// components/Sidebar/Sidebar.tsx
import React from "react";

import { AuthorAvatar } from "../styles/ArticleCard";
import type { Person, StaffPick } from "../types";

import {
  FollowAvatar,
  FollowButton,
  FollowDescription,
  FollowDetails,
  FollowInfo,
  FollowItem,
  FollowName,
  RecommendedTopics,
  SeeMoreLink,
  SidebarContainer,
  SidebarSection,
  SidebarTitle,
  StaffPickAuthor,
  StaffPickItem,
  StaffPickMeta,
  StaffPickTitle,
  TopicChip,
} from "../styles/SideBar";

interface SidebarProps {
  staffPicks: StaffPick[];
  recommendedTopics: string[];
  whoToFollow: Person[];
}

const Sidebar: React.FC<SidebarProps> = ({
  staffPicks,
  recommendedTopics,
  whoToFollow,
}) => {
  return (
    <SidebarContainer>
      <SidebarSection>
        <SidebarTitle>Staff Picks</SidebarTitle>
        {staffPicks.map((pick) => (
          <StaffPickItem key={pick.id}>
            <StaffPickMeta>
              <AuthorAvatar color="#ddd">M</AuthorAvatar>
              <div>
                {pick.publication && (
                  <StaffPickAuthor>In {pick.publication} by </StaffPickAuthor>
                )}
                <StaffPickAuthor>{pick.author}</StaffPickAuthor>
              </div>
            </StaffPickMeta>
            <StaffPickTitle>{pick.title}</StaffPickTitle>
          </StaffPickItem>
        ))}
        <SeeMoreLink>See the full list</SeeMoreLink>
      </SidebarSection>

      <SidebarSection>
        <SidebarTitle>Recommended topics</SidebarTitle>
        <RecommendedTopics>
          {recommendedTopics.map((topic) => (
            <TopicChip key={topic}>{topic}</TopicChip>
          ))}
        </RecommendedTopics>
        <SeeMoreLink>See more topics</SeeMoreLink>
      </SidebarSection>

      <SidebarSection>
        <SidebarTitle>Who to follow</SidebarTitle>
        {whoToFollow.map((person) => (
          <FollowItem key={person.id}>
            <FollowInfo>
              <FollowAvatar />
              <FollowDetails>
                <FollowName>{person.name}</FollowName>
                <FollowDescription>{person.description}</FollowDescription>
              </FollowDetails>
            </FollowInfo>
            <FollowButton>Follow</FollowButton>
          </FollowItem>
        ))}
        <SeeMoreLink>See more suggestions</SeeMoreLink>
      </SidebarSection>
    </SidebarContainer>
  );
};

export default Sidebar;
