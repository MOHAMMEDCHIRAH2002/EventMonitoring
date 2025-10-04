
/**
 * @fileoverview This file contains the events service.
 * @version 1.0.0
 * @license MIT
 */

import http from './http';

export interface StopEvent {
  id: string;
  startTime: string;
  endTime: string;
  duration: string;
  equipment: string;
  isAcknowledged: boolean;
  type: string;
  cause: string;
  otherCause: string;
}

export interface EventQuery {
  startTime: string;
  endTime: string;
  equipmentName: string;
  equipmentType: string;
}

export const eventsService = {
  findEvents: async (query: EventQuery): Promise<StopEvent[]> => {
    const response = await http.post('/api/events/find', query);
    return response.data;
  },
  getEquipments: async (): Promise<any[]> => {
    const response = await http.get('/api/equipments');
    return response.data;
  },
};
