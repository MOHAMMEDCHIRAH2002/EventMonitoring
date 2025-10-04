
/**
 * @fileoverview This component displays a list of events.
 * @version 1.0.0
 * @license MIT
 */

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { eventsService, StopEvent, EventQuery } from '../../services/api/events';
import { useForm } from 'react-hook-form';
import Table from '../../components/common/Table';
import { createColumnHelper } from '@tanstack/react-table';

const columnHelper = createColumnHelper<StopEvent>();

const columns = [
  columnHelper.accessor('startTime', {
    header: 'Start Time',
  }),
  columnHelper.accessor('endTime', {
    header: 'End Time',
  }),
  columnHelper.accessor('duration', {
    header: 'Duration',
  }),
  columnHelper.accessor('equipment', {
    header: 'Equipment',
  }),
  columnHelper.accessor('isAcknowledged', {
    header: 'Acknowledged',
    cell: (info) => (info.getValue() ? 'Yes' : 'No'),
  }),
  columnHelper.accessor('type', {
    header: 'Type',
  }),
  columnHelper.accessor('cause', {
    header: 'Cause',
  }),
];

const EventsList: React.FC = () => {
  const { data: equipments } = useQuery<any[], Error>({
    queryKey: ['equipments'],
    queryFn: eventsService.getEquipments,
  });

  const { register, handleSubmit, watch } = useForm<EventQuery>({
    defaultValues: {
      startTime: '*-2y',
      endTime: '*',
      equipmentName: 'Broyeur Cru',
      equipmentType: 'Broyeur Cru'
    }
  });

  const query = watch();

  const { data: events, isLoading, isError, refetch } = useQuery<StopEvent[], Error>({
    queryKey: ['events', query],
    queryFn: () => eventsService.findEvents(query),
  });

  const onSubmit = () => {
    refetch();
  };

  return (
    <div>
      <h2>Events List</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="equipmentName">Equipment</label>
          <select id="equipmentName" {...register('equipmentName')}>
            {equipments?.map((equipment) => (
              <option key={equipment.name} value={equipment.name}>
                {equipment.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="startTime">Start Time</label>
          <input type="text" id="startTime" {...register('startTime')} />
        </div>
        <div>
          <label htmlFor="endTime">End Time</label>
          <input type="text" id="endTime" {...register('endTime')} />
        </div>
        <button type="submit">Filter</button>
      </form>

      {isLoading && <div>Loading...</div>}
      {isError && <div>Error fetching events</div>}

      {events && <Table data={events} columns={columns} showPagination={true} />}
    </div>
  );
};

export default EventsList;
