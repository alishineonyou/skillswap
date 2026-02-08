import type { EntityId, ISODateString } from '@/entities/base.ts';

export type SkillShareRequestStatus = 'pending' | 'accepted' | 'rejected' | 'cancelled';

export interface SkillShareRequest {
  id: EntityId;
  fromUserId: EntityId;
  skillId: EntityId;
  status: SkillShareRequestStatus;
  createdAt: ISODateString;
}

export type SkillShareRequestsResponse = SkillShareRequest[];
