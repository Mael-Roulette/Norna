import { spaceRole } from '../constants/roles';

export interface spaceRequest {
  name: string;
}

export interface SpaceResponse {
  spaceId: string;
  name: string;
  members: SpaceMember[];
}

export interface SpaceResponseWithDetails {
  spaceId: string;
  name: string;
  members: SpaceMemberWithDetails[];
}

export interface SpaceMember {
  id: string;
  userId: string;
  role: spaceRole;
}

export interface SpaceMemberWithDetails {
  id: string;
  userId: string;
  username: string;
  email: string;
  role: spaceRole;
}

export interface SpaceMemberRequest {
  userId: string;
  role: spaceRole;
}

export interface RemoveSpaceMemberRequest {
  userId: string;
}
