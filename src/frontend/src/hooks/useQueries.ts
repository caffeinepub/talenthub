import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { ResumeFile } from '../backend';

interface ApplicationFormData {
  name: string;
  email: string;
  mobile: string;
  education: string;
  industry: string;
  jobRole: string;
  experienceYears: bigint;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  resume: ResumeFile;
}

export function useSubmitApplication() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: ApplicationFormData) => {
      if (!actor) throw new Error('Actor not initialized');

      return actor.submitApplication(
        data.name,
        data.email,
        data.mobile,
        data.address,
        data.city,
        data.state,
        data.postalCode,
        data.education,
        data.industry,
        data.jobRole,
        data.experienceYears,
        data.resume
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
    },
  });
}
