import { useMutation, useQuery } from "@tanstack/react-query";
import { api, type WaitlistInput, buildUrl } from "@shared/routes";
import type { UpdateBusinessType, UpdateMessagesPerDay } from "@shared/schema";

export function useWaitlistCount() {
  return useQuery({
    queryKey: [api.waitlist.count.path],
    queryFn: async () => {
      const res = await fetch(api.waitlist.count.path);
      if (!res.ok) throw new Error("Failed to fetch count");
      return api.waitlist.count.responses[200].parse(await res.json());
    },
  });
}

export function useJoinWaitlist() {
  return useMutation({
    mutationFn: async (data: WaitlistInput) => {
      const res = await fetch(api.waitlist.create.path, {
        method: api.waitlist.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        if (res.status === 409) {
          const error = api.waitlist.create.responses[409].parse(await res.json());
          throw new Error(error.message);
        }
        if (res.status === 400) {
          const error = api.waitlist.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to join waitlist");
      }

      return api.waitlist.create.responses[201].parse(await res.json());
    },
  });
}

export function useUpdateBusinessType() {
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: UpdateBusinessType }) => {
      const url = buildUrl(api.waitlist.updateBusinessType.path, { id });
      const res = await fetch(url, {
        method: api.waitlist.updateBusinessType.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        if (res.status === 404) {
          throw new Error("Entry not found");
        }
        if (res.status === 400) {
          const error = api.waitlist.updateBusinessType.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to update business type");
      }

      return api.waitlist.updateBusinessType.responses[200].parse(await res.json());
    },
  });
}

export function useUpdateMessagesPerDay() {
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: UpdateMessagesPerDay }) => {
      const url = buildUrl(api.waitlist.updateMessagesPerDay.path, { id });
      const res = await fetch(url, {
        method: api.waitlist.updateMessagesPerDay.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        if (res.status === 404) {
          throw new Error("Entry not found");
        }
        if (res.status === 400) {
          const error = api.waitlist.updateMessagesPerDay.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to update messages per day");
      }

      return api.waitlist.updateMessagesPerDay.responses[200].parse(await res.json());
    },
  });
}
