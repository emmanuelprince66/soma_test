import styled from "styled-components";

export const SidebarContainer = styled.aside`
  width: 300px;
  position: sticky;
  top: 120px;
  height: fit-content;

  @media (max-width: 768px) {
    width: 100%;
    position: static;
  }
`;

export const SidebarSection = styled.div`
  margin-bottom: 40px;
`;

export const SidebarTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 16px;
  color: #000;
`;

export const StaffPickItem = styled.div`
  margin-bottom: 16px;
  cursor: pointer;
`;

export const StaffPickMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
`;

export const StaffPickTitle = styled.h4`
  font-size: 16px;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
  color: #000;

  &:hover {
    color: #666;
  }
`;

export const StaffPickAuthor = styled.span`
  font-size: 13px;
  color: #666;
`;

export const RecommendedTopics = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
`;

export const TopicChip = styled.button`
  background-color: #f2f2f2;
  border: none;
  border-radius: 16px;
  padding: 8px 16px;
  font-size: 13px;
  color: #666;
  cursor: pointer;

  &:hover {
    background-color: #e6e6e6;
  }
`;

export const SeeMoreLink = styled.button`
  background: none;
  border: none;
  color: #1a8917;
  font-size: 13px;
  cursor: pointer;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export const FollowItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
`;

export const FollowInfo = styled.div`
  display: flex;
  gap: 12px;
  flex: 1;
`;

export const FollowAvatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #ddd;
`;

export const FollowDetails = styled.div`
  flex: 1;
`;

export const FollowName = styled.h4`
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 4px 0;
  color: #000;
`;

export const FollowDescription = styled.p`
  font-size: 13px;
  color: #666;
  margin: 0;
  line-height: 1.3;
`;

export const FollowButton = styled.button`
  background: none;
  border: 1px solid #1a8917;
  color: #1a8917;
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 13px;
  cursor: pointer;
  font-weight: 500;

  &:hover {
    background-color: #1a8917;
    color: white;
  }
`;
